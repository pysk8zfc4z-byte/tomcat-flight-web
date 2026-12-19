import{Qt as e,ct as t}from"./three-BMEwJAW3.js";function n(n,r,i=new e){let a=t.degToRad(n),o=t.degToRad(r-150),s=Math.sin(a),c=Math.cos(a),l=Math.sqrt(.75);return i.set(c*Math.sin(o),s*.5+c*Math.cos(o)*l,-s*l+c*Math.cos(o)*.5)}var r=e=>({uDay:{value:e.day},uNight:{value:e.night},uCloud:{value:e.cloud}}),i=e=>`
  ${e}
  uniform vec3 uPole; uniform sampler2D uDay, uNight, uCloud;
  const float ATM = 1.025, PI = 3.14159265;
  vec2 earthUV(vec3 p){
    vec3 m = vec3(0.0, -uPole.z, uPole.y);   // 家の経度の、赤道の点
    return vec2(atan(p.x, dot(p, m)) / (2.0 * PI) + ${.9166666666666667.toFixed(6)}, 0.5 - asin(clamp(dot(p, uPole), -1.0, 1.0)) / PI);
  }
  vec2 gx, gy;   // 1 画素ごとの絵の変化（つなぎ目を直した後）
  float cloudMap(vec2 uv){ return textureGrad(uCloud, uv + vec2(uTime * 0.000006, 0.0), gx, gy).r; }
  void main(){
    vec3 o = uCam, d = normalize(vP - uCam);
    vec2 hp = sphere(o, d, 1.0), ha = sphere(o, d, ATM);
    bool hit = hp.x < hp.y && hp.x > 0.0;
    // 地面の点（外れた画素は、いちばん近づく所。縁で絵の変化がとばない）
    float tp = hit ? hp.x : max(-dot(o, d), 0.0);
    vec3 p = normalize(o + d * tp);
    vec2 uv = earthUV(p);
    gx = dFdx(uv); gy = dFdy(uv);
    gx.x -= floor(gx.x + 0.5); gy.x -= floor(gy.x + 0.5);
    if (!(ha.x < ha.y) || ha.y < 0.0) discard;
    float a0 = max(ha.x, 0.0), a1 = hit ? hp.x : ha.y;
    float L = max(a1 - a0, 0.0);
    // 空気は高さで薄くなる（高さのスケール 約 10 km。tau2 は見た目のために厚い 50 km）。視線に沿って 16 か所で足す
    float tau = 0.0, tau2 = 0.0, sdt = L / 16.0;
    for (int i = 0; i < 16; i++) { float r = length(o + d * (a0 + (float(i) + 0.5) * sdt)); tau += exp(-(r - 1.0) / 0.0016) * sdt; tau2 += exp(-(r - 1.0) / 0.008) * sdt; }
    vec3 mid = o + d * (a0 + a1) * 0.5;
    float sunMid = dot(mid / max(length(mid), 1e-4), uSun);
    vec3 col = vec3(0.0);
    if (hit) {
      float ndl = dot(p, uSun), nv = clamp(dot(p, -d), 0.0, 1.0);
      float fp = tp * uPix / max(0.22, sqrt(nv));
      float homeA = acos(clamp(p.y, -1.0, 1.0));
      vec3 alb = textureGrad(uDay, uv, gx, gy).rgb;
      float water = smoothstep(0.45, 0.78, (alb.b - alb.r) / (alb.b + alb.r + 0.0015));
      // 絵の 1 画素（約 10 km）より近づいたら、地面に細かい濃淡を足す
      float near = 1.0 - smoothstep(0.0006, 0.003, fp);
      if (near > 0.0) alb *= 1.0 + (1.0 - water) * near * (fbm(p * 420.0, uLowQ > 0.5 ? 3 : 5, fp * 420.0) - 0.5) * 0.9;
      // 家の北の架空の大陸（半径 約 150 km。形は飛ぶ時の大陸の大きさだけを合わせた）
      if (homeA < 0.08) {
        float ca = acos(clamp(dot(p, normalize(vec3(0.0, 1.0, -0.033))), -1.0, 1.0));
        float land = 0.022 - ca + (fbm(p * 62.0 + 2.0, 8, fp * 62.0) - 0.5) * 0.085;
        land = min(land, (homeA - 0.0115) * 1.2 + (fbm(p * 300.0 + 4.0, 4, fp * 300.0) - 0.5) * 0.006);   // 家のまわりは海
        float coast = smoothstep(-0.007, 0.0, land), mask = smoothstep(-fp * 0.6, fp * 0.6 + 0.0002, land);
        float hill = fbm(p * 210.0 + 8.0, 6, fp * 210.0);
        vec3 g = mix(vec3(0.030, 0.062, 0.016), vec3(0.105, 0.100, 0.045), smoothstep(0.42, 0.66, hill));
        g = mix(g, vec3(0.16, 0.14, 0.11), smoothstep(0.55, 0.72, hill + land * 3.0) * 0.8);
        g = mix(g, vec3(0.55, 0.58, 0.63), smoothstep(0.72, 0.84, hill + land * 4.0) * 0.8);
        alb = mix(mix(alb, vec3(0.006, 0.055, 0.075), coast * coast * 0.6), g, mask);
        water *= 1.0 - mask;
      }
      // 雲。日の側の雲と比べて、日の当たる側を明るく・反対側を暗く（厚みが見える）。地面には影が落ちる
      float calm = mix(0.35, 1.0, smoothstep(0.03, 0.12, homeA));   // 家の上は薄く（飛んでいた海と島が見えるように）
      float cv = cloudMap(uv), cs = cv, relief = 0.0;
      if (uLowQ < 0.5) {
        vec2 us = earthUV(normalize(p + uSun * 0.005));
        us.x = uv.x + (us.x - uv.x - floor(us.x - uv.x + 0.5));
        cs = cloudMap(us);
        relief = clamp(cv - cs, -0.5, 0.5);
        // 近くでは、雲のふちを細かくちぎる
        float nc = 1.0 - smoothstep(0.0008, 0.004, fp);
        if (nc > 0.0) { float e = (fbm(p * 260.0 + 3.0, 5, fp * 260.0) - 0.5) * nc; cv = clamp(cv + e * 1.5 * smoothstep(0.02, 0.35, cv) * (1.15 - cv), 0.0, 1.0); }
      }
      cv *= calm; cs *= calm;
      float cover = smoothstep(0.02, 0.95, cv);
      float shade = max(ndl, 0.0);
      vec3 dusk = mix(vec3(1.0), vec3(1.0, 0.52, 0.28), 1.0 - smoothstep(0.0, 0.22, ndl));   // 昼と夜の境目：日の光が空気を長く通って赤い
      vec3 sunC = uSunI * dusk;
      vec3 lit = alb * 0.92 * shade * sunC * (1.0 - smoothstep(0.05, 0.85, cs) * 0.55);
      // 海の照り返し：太陽の映る所の鋭い光と、波で広がるにじみ。斜めに見る海は空を映して明るい
      vec3 h = (uSun - d) / max(1e-5, length(uSun - d));
      float nh = clamp(dot(p, h), 0.0, 1.0), day = smoothstep(-0.04, 0.16, ndl);
      float fres = 0.03 + 0.97 * pow(1.0 - nv, 5.0);
      lit += vec3(1.0, 0.90, 0.74) * (pow(nh, 520.0) * 0.30 + pow(nh, 90.0) * 0.050 + pow(nh, 16.0) * 0.010) * (1.0 + fres * 3.0) * water * day * uSunI * (1.0 - cover);
      // 夜の町の灯り（雲の下ではにじんで弱い）と、月と星の明かりでかすかに見える地面
      float night = 1.0 - smoothstep(-0.14, 0.04, ndl);
      if (night > 0.0) {
        float lamp = textureGrad(uNight, uv, gx, gy).r;
        if (near > 0.0) lamp *= mix(1.0, 0.45 + 1.5 * smoothstep(0.38, 0.72, vnoise(p * 1500.0)), near * (1.0 - smoothstep(0.0002, 0.0007, fp)));
        lit += (mix(vec3(1.0, 0.50, 0.16), vec3(1.0, 0.82, 0.55), lamp) * (lamp * lamp * 2.6 + lamp * 0.34)) * night * (1.0 - cover * 0.72);
        lit += (alb * 0.030 + vec3(0.0006, 0.0018, 0.0046)) * night;
      }
      // 雲の色：厚い所ほど白い。夜の側はかすかに青い
      vec3 cloudCol = vec3(0.95, 0.965, 1.0) * sunC * (shade * (0.30 + 0.34 * cv) * (1.0 + relief * 1.8) + 0.015 * day) + vec3(0.004, 0.006, 0.011);
      lit = mix(lit, cloudCol, cover * 0.96);
      col = lit * exp(-tau * vec3(22.0, 48.0, 105.0));   // 空気を長く通るほど青い光から散って、地面が赤みを帯びる
    }
    // 大気：散った光。まん中は薄い青のかすみ、縁へ行くほど明るい水色から白へ。夕方の縁だけ赤い
    float sunA = smoothstep(-0.26, 0.30, sunMid);
    vec3 sc = 1.0 - exp(-tau * vec3(26.0, 66.0, 165.0));
    float aT = 1.0 - exp(-tau * 140.0);
    sc *= mix(vec3(1.0), vec3(1.9, 0.72, 0.30), (1.0 - smoothstep(-0.05, 0.32, sunMid)) * smoothstep(0.45, 0.95, aT));
    col += sc * sunA * uSunI * mix(0.17, 0.34, smoothstep(0.30, 0.95, aT));
    col += vec3(1.0, 0.30, 0.085) * exp(-abs(sunMid + 0.018) * 13.0) * smoothstep(0.31, 0.98, aT) * uSunI * 0.11;
    // 縁の青い輪（見た目のために厚め）。遠くからでも地球のまわりに青い輪が見える
    float rim = 1.0 - exp(-tau2 * 12.0);
    col += vec3(0.20, 0.50, 1.0) * rim * rim * smoothstep(-0.2, 0.25, sunMid) * uSunI * 0.24;
    gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(30.0)), hit ? 1.0 : 0.0);
  }
`;export{i as n,r,n as t};