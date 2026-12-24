import{$ as e,At as t,Bt as n,E as r,Jt as i,O as a,T as o,V as s,Vt as c,W as l,cn as u,et as d,gt as f,kt as p,ln as m,lt as h,pt as g,sn as _}from"./three-CcNGZX1e.js";import{t as v}from"./visibleGroup-jX89VrMD.js";import{A as y,D as b,j as x,k as S,w as C}from"./stars-BCPZ87Hr.js";var w=e=>({uDay:{value:e.day},uNight:{value:e.night},uCloud:{value:e.cloud}}),T=`
  uniform sampler2D uCells, uCoast;
  uniform bool uHasCoast;
  uniform bool uShowClouds, uHasNorth, uHasJapan;
  uniform sampler2D uNorth, uJapan;
  vec3 summerLand(vec3 land) {
    // 元の 8 月の写真は海底の地形も含む。海岸の境目で冬の雪を戻さず、暗い地面の色で補う。
    float ocean = smoothstep(0.28, 0.72, (land.b - land.r) / (land.b + land.r + 0.001));
    return mix(land * vec3(1.20, 1.38, 1.02), vec3(0.022, 0.039, 0.012), ocean);
  }
  void northernLand(inout vec3 alb, float water, vec2 uv, vec2 dx, vec2 dy) {
    if (water >= 1.0 || uv.y > 0.39 || (!uHasNorth && !uHasJapan)) return;
    // 日本の周囲（東経 120〜148、北緯 20〜48）だけ解像度を上げ、端の約 2 度は広域の写真に溶かす。
    vec2 scale = vec2(360.0, 180.0) / 28.0;
    vec2 jp = (vec2(fract(uv.x), uv.y) * vec2(360.0, 180.0) - vec2(300.0, 42.0)) / 28.0;
    vec2 d = abs(jp - 0.5);
    float detail = uHasJapan ? 1.0 - smoothstep(0.415, 0.495, max(d.x, d.y)) : 0.0;
    float k = smoothstep(0.035, 0.10, uv.y) * (1.0 - smoothstep(0.29, 0.37, uv.y));
    vec3 summer = alb;
    if (uHasNorth && k > 0.0 && detail < 1.0) {
      vec2 north = vec2(1.0, 2700.0 / 1012.0);
      summer = mix(alb, summerLand(textureGrad(uNorth, uv * north, dx * north, dy * north).rgb), k);
    }
    if (detail > 0.0) summer = mix(summer, summerLand(textureGrad(uJapan, jp, dx * scale, dy * scale).rgb), detail);
    alb = mix(summer, alb, water);
  }
  float landAt(vec2 uv) {
    vec2 xy = vec2(fract(uv.x), clamp(uv.y, 0.0, 0.999999)) * vec2(textureSize(uCells, 0));
    vec2 tile = floor(texelFetch(uCells, ivec2(xy), 0).rg * 255.0 + 0.5);
    return textureLod(uCoast, (tile * 18.0 + 1.0 + fract(xy) * 16.0) / vec2(textureSize(uCoast, 0)), 0.0).r;
  }
  void coastDetail(inout vec3 alb, inout float water, vec2 uv, float fp) {
    float close = 1.0 - smoothstep(0.0006, 0.0026, fp);
    // 北極海の海氷は元の写真を保つ。
    close *= smoothstep(0.065, 0.14, uv.y) * (1.0 - smoothstep(0.86, 0.94, uv.y));
    if (!uHasCoast || close < 0.001) return;
    float land = landAt(uv);
    vec3 beach = vec3(0.004, 0.032, 0.060);
    vec3 sea = mix(beach, alb, water);
    vec3 ground = mix(alb, vec3(0.038, 0.059, 0.024), water);
    // 細い半島と島にも陸の色を戻す。写真と海岸線の解像度の差で海に陸の色がにじむ所は浅瀬に。
    ground = ground * vec3(1.09, 1.17, 1.0) + vec3(0.003, 0.006, 0.001);
    alb = mix(alb, mix(sea, ground, land), close);
    water = mix(water, 1.0 - land, close);
  }
`,E=(e,t=!1)=>`
  ${e}
  uniform vec3 uPole; uniform sampler2D uDay, uNight, uCloud;
  ${t?T:``}
  const float ATM = 1.025, PI = 3.14159265;
  vec2 earthUV(vec3 p){
    vec3 m = vec3(0.0, -uPole.z, uPole.y);   // 家の経度の、赤道の点
    return vec2(atan(p.x, dot(p, m)) / (2.0 * PI) + ${(150/360+.5).toFixed(6)}, 0.5 - asin(clamp(dot(p, uPole), -1.0, 1.0)) / PI);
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
      ${t?`northernLand(alb, water, uv, gx, gy); coastDetail(alb, water, uv, fp);`:``}
      // 絵の 1 画素（約 10 km）より近づいたら、地面に細かい濃淡を足す
      float near = 1.0 - smoothstep(0.0006, 0.003, fp);
      if (near > 0.0) alb *= 1.0 + (1.0 - water) * near * (fbm(p * 420.0, uLowQ > 0.5 ? 3 : 5, fp * 420.0) - 0.5) * 0.9;
      // 家の北の架空の大陸（半径 約 150 km。形は飛ぶ時の大陸の大きさだけを合わせた）
      if (${t?`false`:`homeA < 0.08`}) {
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
      float calm = ${t?`mix(0.24, 0.46, smoothstep(0.0004, 0.0025, fp))`:`mix(0.35, 1.0, smoothstep(0.03, 0.12, homeA))`};
      float cv = ${t?`uShowClouds ? cloudMap(uv) : 0.0`:`cloudMap(uv)`}, cs = cv, relief = 0.0;
      if (${t?`uShowClouds && `:``}uLowQ < 0.5) {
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
      ${t?`// 夜も海岸線が読めるよう、月光に照らされた海に青み、陸に淡い起伏を残す。
      lit += night * mix(vec3(0.035, 0.057, 0.097) + alb * 0.06, vec3(0.009, 0.026, 0.069), water);`:``}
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
    ${t?`col += vec3(0.044, 0.20, 0.53) * rim * rim * (1.0 - sunA);`:``}
    gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(30.0)), hit ? 1.0 : 0.0);
  }
`,D=`
  float hash3(vec3 p){ p = fract(p * 0.3183099 + vec3(0.71, 0.113, 0.419)); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float vnoise(vec3 x){
    vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x), mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x), mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  // fp：1 画素の大きさ（ノイズの 1 倍の細かさで）。細かすぎる段は平均（0.5）へ寄せる（遠くでちらつかない）
  float fbm(vec3 p, int oct, float fp){
    float s = 0.0, a = 0.5, f = 1.0;
    for (int i = 0; i < 11; i++) {
      if (i >= oct) break;
      float w = clamp(1.6 - f * fp * 2.2, 0.0, 1.0);
      s += a * mix(0.5, vnoise(p * f + float(i) * 7.31), w);
      a *= 0.5; f *= 2.03;
    }
    return s / (1.0 - pow(0.5, float(oct)));
  }
  // 光線と球（中心 0・半径 r）。x = 近い方、y = 遠い方。当たらなければ x > y
  vec2 sphere(vec3 o, vec3 d, float r){
    float b = dot(o, d), c = dot(o, o) - r * r, h = b * b - c;
    if (h < 0.0) return vec2(1.0, -1.0);
    h = sqrt(h);
    return vec2(-b - h, -b + h);
  }
`,O=`
  varying vec3 vP;
  // 包む球の奥が far より遠いと切れて穴が開く（太陽のそばで包む球の中に入った時）。色は画素ごとに球と交わる計算で出すので、深さは far の手前へ寄せてよい
  void main(){ vP = position * OUTER; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position.z = min(gl_Position.z, gl_Position.w * 0.99999); }
`,k=`
  precision highp float;
  uniform vec3 uCam; uniform vec3 uSun; uniform float uSunI; uniform float uPix; uniform float uTime; uniform float uLowQ;   // uLowQ：低画質（1）
  varying vec3 vP;
  ${D}
`,A=`
  ${k}
  uniform vec3 uPole;
  const float ATM = 1.025;
  float gTown = 0.0;   // earthColor が書く夜の町の明るさ
  vec3 earthColor(vec3 p, vec3 d, float t, out float spec){
    float fp = t * uPix;
    // 家（+Y）のまわりは海。北（-Z）に大陸。ほかはノイズの大陸
    float homeA = acos(clamp(p.y, -1.0, 1.0));
    float nN = fbm(p * 1.7 + vec3(3.1, 1.7, 5.3), 9, fp * 1.7);
    float land = nN - 0.535;
    land -= 0.2 * (1.0 - smoothstep(0.05, 0.16, homeA));
    vec3 cN = normalize(vec3(0.0, 1.0, -0.033));
    float ca = acos(clamp(dot(p, cN), -1.0, 1.0));
    land = max(land, 0.03 - ca * 1.3 + (fbm(p * 140.0, 5, fp * 140.0) - 0.5) * 0.04);
    if (homeA < 0.012) land = min(land, -0.02);
    float lat = asin(clamp(dot(p, uPole), -1.0, 1.0));
    float al = abs(lat);
    float mask = smoothstep(0.0, 0.004 + fp * 2.0, land);
    float dry = fbm(p * 4.0 + 11.0, 5, fp * 4.0);
    vec3 green = mix(vec3(0.045, 0.11, 0.03), vec3(0.09, 0.13, 0.05), fbm(p * 22.0, 6, fp * 22.0));
    vec3 desert = vec3(0.33, 0.25, 0.13);
    float dz = smoothstep(0.55, 0.7, dry) * (1.0 - smoothstep(0.5, 0.75, abs(al - 0.42) * 3.0));
    vec3 ground = mix(green, desert, dz);
    float mtn = smoothstep(0.62, 0.8, fbm(p * 9.0 + 2.0, 7, fp * 9.0));
    ground = mix(ground, vec3(0.2, 0.17, 0.14), mtn * 0.7);
    ground = mix(ground, vec3(0.8, 0.83, 0.88), mtn * smoothstep(0.75, 0.86, fbm(p * 30.0, 5, fp * 30.0) + mtn * 0.3) * 0.8);
    float coast = 1.0 - smoothstep(0.0, 0.05, -land);
    vec3 sea = mix(vec3(0.003, 0.018, 0.061), vec3(0.009, 0.104, 0.128), coast * coast);
    ground *= 0.89 + 0.25 * dry;
    vec3 col = mix(sea, ground, mask);
    float ice = smoothstep(1.13, 1.2, al + (nN - 0.5) * 0.25);
    col = mix(col, vec3(0.82, 0.86, 0.92), ice);
    spec = (1.0 - mask) * (1.0 - ice);
    // 夜の町（2026-12-05）：海岸のそばほど多く、大きな町の固まりと細かい灯り。氷と砂漠と山には少ない
    float nearCoast = 1.0 - smoothstep(0.0, 0.09, land);
    float metro = smoothstep(0.52, 0.7, fbm(p * 11.0 + 5.0, 4, fp * 11.0)) * (0.35 + 0.65 * nearCoast);
    float speck = smoothstep(0.6, 0.72, fbm(p * 95.0, 5, fp * 95.0));
    float metro2 = metro * metro;
    gTown = mask * (1.0 - ice) * (1.0 - dz * 0.8) * (1.0 - mtn) * (speck * (0.04 + metro * (0.6 + nearCoast * 1.2)) + metro2 * (0.05 + 0.12 * nearCoast));
    return col;
  }
  // 雲（2026-12-05）：流れでゆがませた模様と、渦を巻く低気圧 2 つ。緯度で量を変える（赤道の帯・中緯度の嵐の通り道は多く、亜熱帯は少ない）
  vec3 swirl(vec3 p, vec3 c, float k){
    float d = acos(clamp(dot(p, c), -1.0, 1.0));
    float a = k * exp(-d / 0.05);
    return p * cos(a) + cross(c, p) * sin(a) + c * dot(c, p) * (1.0 - cos(a));
  }
  float cloudAt(vec3 p, float fp, int oct){
    float lat = asin(clamp(dot(p, uPole), -1.0, 1.0)), al = abs(lat);
    vec3 c1 = normalize(vec3(0.62, 0.55, -0.56)), c2 = normalize(vec3(-0.7, -0.35, 0.62));
    vec3 q = swirl(swirl(p, c1, 9.0), c2, -9.0);
    q = q * 2.6 + vec3(uTime * 0.0015, 0.0, uTime * 0.001);
    vec3 w = vec3(vnoise(q * 1.3 + 1.7), vnoise(q * 1.3 + 9.2), vnoise(q * 1.3 + 4.4)) - 0.5;
    float c = fbm(q * 1.35 + w * 1.4, oct, fp * 3.5);
    float more = 0.16 * exp(-lat * lat / 0.012) + 0.1 * exp(-(al - 0.85) * (al - 0.85) / 0.03) - 0.1 * exp(-(al - 0.45) * (al - 0.45) / 0.012);
    float eye = 0.0;
    for (int i = 0; i < 2; i++) {
      float dd = acos(clamp(dot(p, i == 0 ? c1 : c2), -1.0, 1.0));
      eye += 0.1 * exp(-dd / 0.03) - 0.5 * exp(-dd * dd / 0.00002);
    }
    // 渦と一緒に流れる細い雲。雲と影で同じ関数を使い、画素より小さい成分は先に消す。
    if (uLowQ < 0.5 && fp < 0.014) {
      vec3 streak = q * 19.0 + w * 1.9;
      float fine = vnoise(streak) - 0.5;
      c += fine * 0.117 * (1.0 - smoothstep(0.003, 0.014, fp));
      if (fp < 0.006) c += (vnoise(streak * 2.7 + 5.0) - 0.5) * 0.068 * (1.0 - smoothstep(0.001, 0.006, fp));
    }
    return smoothstep(0.553, 0.782, c + more + eye);
  }
  void main(){
    vec3 o = uCam, d = normalize(vP - uCam);
    vec2 hp = sphere(o, d, 1.0), ha = sphere(o, d, ATM);
    bool hit = hp.x < hp.y && hp.x > 0.0;
    if (!(ha.x < ha.y) || ha.y < 0.0) discard;
    float a0 = max(ha.x, 0.0), a1 = hit ? hp.x : ha.y;
    float L = max(a1 - a0, 0.0);
    // 空気は高さで薄くなる（高さのスケール 約 10 km）。視線に沿って 16 か所で足す。宇宙の入口（33〜60 km）から見上げると黒い空、水平線だけ青い
    float tau = 0.0, tau2 = 0.0, sdt = L / 16.0;
    for (int i = 0; i < 16; i++) { float r = length(o + d * (a0 + (float(i) + 0.5) * sdt)); tau += exp(-(r - 1.0) / 0.0016) * sdt; tau2 += exp(-(r - 1.0) / 0.008) * sdt; }
    vec3 mid = o + d * (a0 + a1) * 0.5;
    float ml = length(mid);
    float sunMid = dot(mid / max(ml, 1e-4), uSun);
    vec3 col = vec3(0.0);
    if (hit) {
      vec3 p = normalize(o + d * hp.x);
      float spec;
      vec3 alb = earthColor(p, d, hp.x, spec);
      float ndl = dot(p, uSun);
      float day = smoothstep(-0.06, 0.14, ndl);
      // 雲（ゆっくり流れる）。雲の影は日の来る向きへずらした所の雲（地面に落ちる）
      // 地平線に近いほど同じ1画素が広い範囲を占める。
      float fp = hp.x * uPix / max(0.22, sqrt(max(0.0, dot(p, -d))));
      float cover = cloudAt(p, fp, uLowQ > 0.5 ? 6 : 9);
      float shadow = uLowQ > 0.5 ? cover : cloudAt(normalize(p + uSun * 0.006), fp, 5);
      float shade = max(ndl, 0.0);
      // 昼と夜の境目：日の光が空気を長く通って赤い（地面も雲も）
      vec3 dusk = mix(vec3(1.0), vec3(1.0, 0.5, 0.26), (1.0 - smoothstep(0.0, 0.22, ndl)));
      vec3 lit = alb * (shade * uSunI * dusk * (1.0 - shadow * 0.55) + 0.015);
      vec3 h = (uSun - d) / max(1e-5, length(uSun - d));
      float nh = clamp(dot(p, h), 0.0, 1.0);
      // 海の照り返し：鋭い光とまわりのにじみ（波で広がる）
      lit += vec3(1.0, 0.9, 0.75) * (pow(nh, 165.0) * 0.63 + pow(nh, 23.0) * 0.045) * spec * day * uSunI * (1.0 - cover);
      // 夜の町の灯り（雲の下では薄い）
      float night = 1.0 - smoothstep(-0.12, 0.05, ndl);
      // 都市の広い発光を小さな明暗に分け、夜の海にはごく薄く青を残す。
      if (uLowQ < 0.5 && night > 0.0 && fp < 0.004) {
        float lamps = smoothstep(0.35, 0.69, vnoise(p * 260.0));
        gTown *= mix(0.32 + 1.04 * lamps, 1.0, smoothstep(0.0009, 0.004, fp));
      }
      lit += vec3(0.0006, 0.0022, 0.0050) * night;
      lit += mix(vec3(1.0, 0.6, 0.25), vec3(1.0, 0.85, 0.6), gTown) * gTown * 1.3 * night * (1.0 - cover * 0.75);
      // 雲：厚い所ほど白い。境目は赤く、夜の側はかすかに青い
      vec3 cloudCol = vec3(0.92, 0.94, 0.98) * (shade * uSunI * 0.95 * dusk + 0.01) * (0.56 + 0.35 * cover);
      lit = mix(lit, cloudCol, cover);
      col = lit * exp(-tau * 45.0);
    }
    // 大気：通る長さで青く光る（日の当たる側だけ。夕方の縁は赤み）
    float aT = 1.0 - exp(-tau * 140.0);
    float sunA = smoothstep(-0.28, 0.3, sunMid);
    // 夕方の赤みは縁（空気を長く通る所）だけ。円盤の中の昼と夜の境目は青いまま暗くなる
    vec3 sky = mix(vec3(0.28, 0.55, 1.0), vec3(1.0, 0.45, 0.2), (1.0 - smoothstep(-0.05, 0.35, sunMid)) * smoothstep(0.45, 0.95, aT));
    // 円盤中央の青いかすみを控えめにし、斜めに長く通る縁へ光を集める。
    col += sky * aT * sunA * uSunI * mix(0.25, 0.46, smoothstep(0.28, 0.94, aT));
    float sunset = exp(-abs(sunMid + 0.018) * 13.0);
    col += vec3(1.0, 0.30, 0.085) * sunset * smoothstep(0.31, 0.98, aT) * uSunI * 0.11;
    // 縁の青い輪：見た目のために厚め（高さのスケール 約 50 km）のうすい光を足す。遠くからでも地球のまわりに青い輪が見える
    float rim = 1.0 - exp(-tau2 * 12.0);
    col += vec3(0.3, 0.58, 1.0) * rim * smoothstep(-0.2, 0.25, sunMid) * uSunI * 0.3;
    gl_FragColor = vec4(min(col, vec3(30.0)), hit ? 1.0 : 0.0);
  }
`,j=`
  ${k}
  uniform vec3 uTint; uniform float uMars; uniform float uKind; uniform vec3 uFace;   // uKind：0 月・2 水星・3 冥王星（火星は uMars）。uFace：地球の方の面（行くと見える面）
  // クレーター：3 次元の格子ごとに 1 つ。鉢の内側は法線を中へ、縁は外へ傾ける（日の当たり方で凹んで見える）
  // keep：その升にクレーターを置く割合（2026-12-05 本人「惑星がブツブツが多くて集合体恐怖症の人が苦手な感じ」で、細かい段をやめて数を減らした。
  //       同じ大きさの丸い穴がすき間なく並ぶのが苦手の元なので、細かい凹凸はなめらかな起伏（ridges）にする）
  vec3 craters(vec3 p, float freq, float fp, float keep, inout float alb){
    vec3 q = p * freq, i = floor(q);
    vec3 tilt = vec3(0.0);
    if (fp * freq > 0.6) return tilt;
    for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) {
      vec3 c = i + vec3(float(x), float(y), float(z));
      float h = hash3(c);
      if (h < 1.0 - keep) continue;
      vec3 cp = c + 0.5 + 0.4 * (vec3(hash3(c + 1.3), hash3(c + 4.7), hash3(c + 9.1)) - 0.5);
      float rc = 0.18 + 0.32 * fract(h * 13.7);
      vec3 v = q - cp;
      float r = length(v) / rc;
      if (r > 1.35) continue;
      vec3 dir = v / max(length(v), 1e-4);
      float bowl = 1.0 - smoothstep(0.0, 1.0, r);
      float rim = smoothstep(0.8, 1.0, r) * (1.0 - smoothstep(1.05, 1.35, r));
      tilt += dir * (-0.5 * bowl * r + 0.32 * rim);
      alb *= 1.0 - 0.12 * bowl + 0.08 * rim;   // 縁を明るくしすぎると輪の線が並んで見えた
    }
    return tilt * clamp(1.2 - fp * freq * 1.6, 0.0, 1.0);
  }
  // なめらかな起伏：ノイズの坂を法線の傾きにする（丘と谷。丸い穴にはならない）
  vec3 ridges(vec3 p, float fp){
    float e = 0.004;
    float h0 = fbm(p * 30.0, 5, fp * 30.0);
    vec3 g = vec3(fbm((p + vec3(e, 0.0, 0.0)) * 30.0, 5, fp * 30.0), fbm((p + vec3(0.0, e, 0.0)) * 30.0, 5, fp * 30.0), fbm((p + vec3(0.0, 0.0, e)) * 30.0, 5, fp * 30.0)) - h0;
    g = g / e - p * dot(g / e, p);   // 球の面に沿った坂だけ
    return -g * 0.004 * clamp(1.2 - fp * 30.0 * 1.6, 0.0, 1.0);
  }
  void main(){
    vec3 o = uCam, d = normalize(vP - uCam);
    float atm = uMars > 0.5 ? 1.012 : 1.0;
    vec2 hp = sphere(o, d, 1.0), ha = sphere(o, d, atm);
    bool hit = hp.x < hp.y && hp.x > 0.0;
    if (!hit && (uMars < 0.5 || !(ha.x < ha.y) || ha.y < 0.0)) discard;
    vec3 col = vec3(0.0);
    float L = 0.0, sunMid = 0.0;
    if (uMars > 0.5 && ha.x < ha.y) {
      float a0 = max(ha.x, 0.0), a1 = hit ? hp.x : ha.y;
      L = max(a1 - a0, 0.0);
      vec3 mid = o + d * (a0 + a1) * 0.5;
      sunMid = dot(mid / max(length(mid), 1e-4), uSun);
    }
    if (hit) {
      vec3 p = normalize(o + d * hp.x);
      float fp = hp.x * uPix;
      float big = fbm(p * 1.6 + 5.0, 6, fp * 1.6);
      float alb = 1.0;
      vec3 base;
      if (uMars > 0.5) {
        base = mix(vec3(0.5, 0.2, 0.08), vec3(0.22, 0.1, 0.06), smoothstep(0.48, 0.62, big));
        base = mix(base, vec3(0.62, 0.32, 0.16), smoothstep(0.6, 0.8, fbm(p * 7.0, 7, fp * 7.0)) * 0.6);
        float pol = abs(p.y * 0.4 + p.z * 0.92);
        base = mix(base, vec3(0.85, 0.82, 0.8), smoothstep(0.9, 0.95, pol + (big - 0.5) * 0.1));
      } else if (uKind > 2.5) {
        // 冥王星：赤茶けた地に、地球の方の面へ白いハート（トンボー領域）
        base = mix(vec3(0.6, 0.47, 0.36), vec3(0.3, 0.18, 0.12), smoothstep(0.42, 0.62, big));
        vec3 e1 = normalize(cross(uFace, vec3(0.0, 1.0, 0.0001))), e2 = cross(e1, uFace);
        float hx = dot(p, e1) / 0.34 + 0.25, hy = dot(p, e2) / 0.34 + 0.15;
        float hq = hx * hx + hy * hy - 1.0;
        float heart = dot(p, uFace) > 0.0 ? 1.0 - smoothstep(-0.08, 0.06, hq * hq * hq - hx * hx * hy * hy * hy) : 0.0;
        heart *= 0.75 + 0.25 * fbm(p * 9.0, 5, fp * 9.0);
        base = mix(base, vec3(0.8, 0.77, 0.72), heart);   // 真っ白だと光って飛んだ
      } else if (uKind > 1.5) {
        // 水星：月より茶色がかった灰色、クレーターが多い
        base = mix(vec3(0.45, 0.41, 0.37), vec3(0.24, 0.22, 0.21), smoothstep(0.5, 0.64, big));
        base *= 0.85 + 0.3 * fbm(p * 9.0, 6, fp * 9.0);
      } else {
        base = mix(vec3(0.37, 0.366, 0.36), vec3(0.105, 0.11, 0.126), smoothstep(0.435, 0.595, big));   // 海（暗い所）を少し濃く
        base *= 0.63 + 0.64 * fbm(p * 8.0, 6, fp * 8.0);
        // 新しいクレーターから伸びる明るい筋（光条。2026-12-05）：2 つの大きなクレーターから放射状に
        // 地球の方の面（行くと見える面）に置く。南寄りの大きなもの（ティコのつもり）と北東の小さなもの
        vec3 f1 = normalize(cross(uFace, vec3(0.0, 1.0, 0.0001))), f2 = cross(f1, uFace);
        for (int k = 0; k < 2; k++) {
          vec3 rc = normalize(k == 0 ? uFace - f2 * 0.62 - f1 * 0.1 : uFace + f2 * 0.35 + f1 * 0.45);
          float rd = acos(clamp(dot(p, rc), -1.0, 1.0));
          vec3 t1 = normalize(cross(rc, vec3(0.0, 1.0, 0.01))), t2 = cross(rc, t1);
          vec2 az = vec2(dot(p, t1), dot(p, t2));
          az /= max(length(az), 1e-6);
          // 円の上のノイズで、太さも長さもばらばらの筋（規則正しいとくもの巣に見えた）
          vec3 cs = vec3(az, float(k) * 3.0);
          float rays = smoothstep(0.55, 0.85, vnoise(cs * 16.0)) * (0.6 + 0.4 * vnoise(cs * 40.0 + rd * 30.0));
          float len = 0.06 + 0.3 * vnoise(cs * 4.0 + 2.0);
          base += vec3(0.11) * rays * exp(-rd / len) * smoothstep(0.01, 0.04, rd) + vec3(0.12) * exp(-rd * rd / 0.0006);
        }
      }
      // 大きなクレーターはまばらに 2 段（前は 4 段・升の 45% で、小さな丸い穴がびっしり並んだ）。細かい所はなめらかな起伏
      vec3 tilt = craters(p, 6.0, fp, 0.3, alb);
      tilt += craters(p, 19.0, fp, 0.06, alb) * 0.5;
      if (uLowQ < 0.5) tilt += ridges(p, fp);
      if (uMars > 0.5) tilt *= 0.5;
      if (uKind > 2.5) tilt *= 0.3;
      vec3 n = normalize(p + tilt * 0.6);
      float ndl = max(dot(n, uSun), 0.0) * smoothstep(-0.05, 0.05, dot(p, uSun));
      // 夜の側も真っ黒にしない（地球の照り返しのつもり。凹凸が少し見える）。そばを回る時に半分は夜の側なので
      float night = 0.05 * (0.45 + 0.55 * max(dot(n, -d), 0.0));
      // 穴は増やさず、明るい側の地層と広い地形の違いを残す。
      if (uLowQ < 0.5) {
        float strata = fbm(p * 15.0 + big * 3.0, 3, fp * 15.0);
        base *= 0.78 + 0.44 * strata;
      }
      vec3 tint = uMars > 0.5 ? vec3(0.91, 0.75, 0.68) : vec3(0.93);
      float sunlit = ndl * uSunI;
      col = base * uTint * alb * (tint * (sunlit / (1.0 + 0.115 * sunlit)) + night);
      col *= exp(-L * 4.0);
    }
    if (uMars > 0.5) col += vec3(1.0, 0.55, 0.38) * (1.0 - exp(-L * 9.0)) * smoothstep(-0.2, 0.3, sunMid) * uSunI * 0.25;
    gl_FragColor = vec4(min(col, vec3(30.0)), hit ? 1.0 : 0.0);
  }
`,M=`
  ${k}
  uniform vec3 uPole;                 // 自転の軸
  uniform vec3 uFace;                 // 地球の方の面（大きな斑点をここに）
  uniform vec3 uC0; uniform vec3 uC1; uniform vec3 uC2;   // 縞の色（明るい帯・暗い帯・濃い所）
  uniform float uBands;               // 縞の数（北極から南極まで）
  uniform float uContrast;            // 縞の濃さ
  uniform float uTurb;                // 渦の強さ
  uniform vec4 uSpot;                 // 斑点：緯度（rad）・大きさ（rad）・濃さ・0（無し）/1
  uniform vec3 uSpotCol;
  uniform vec3 uAtmCol; uniform float uAtm;   // 縁の大気（半径の倍率。1 なら無し）
  uniform vec2 uRing;                 // 輪の内と外（半径の倍率。0 なら無し）
  float ringDens(float r, float footprint){
    if (r < uRing.x || r > uRing.y) return 0.0;
    float u = (r - uRing.x) / (uRing.y - uRing.x);
    float d = mix(0.18, 0.95, smoothstep(0.24, 0.32, u));          // 内側の薄い C 環 → 濃い B 環
    d *= 1.0 - 0.92 * (smoothstep(0.66, 0.68, u) - smoothstep(0.74, 0.76, u));   // カッシーニの間
    d *= mix(1.0, 0.62, smoothstep(0.75, 0.78, u));                  // 外側の A 環は少し薄い
    d *= 1.0 - 0.8 * (smoothstep(0.925, 0.932, u) - smoothstep(0.942, 0.95, u)); // エンケの間
    // 環の細い筋は画面に収まる分だけ残す。斜めから見るときは先に弱める。
    float fine = 1.0 - smoothstep(0.004, 0.015, footprint);
    float mid = 1.0 - smoothstep(0.014, 0.033, footprint);
    d *= 0.84 + 0.11 * fine * sin(r * 260.0) * sin(r * 71.0)
              + 0.09 * mid * sin(r * 98.0 + 1.9 * sin(r * 18.0));
    return d * smoothstep(0.0, 0.02, u) * (1.0 - smoothstep(0.985, 1.0, u));
  }
  void main(){
    vec3 o = uCam, d = normalize(vP - uCam);
    vec2 hp = sphere(o, d, 1.0), ha = sphere(o, d, uAtm);
    bool hit = hp.x < hp.y && hp.x > 0.0;
    // 輪と光線
    float dn = dot(d, uPole), tr = abs(dn) > 1e-5 ? -dot(o, uPole) / dn : -1.0;
    vec3 rp = o + d * tr;
    // ほぼ横から見たときも、長軸側の筋は残す。半径方向の縮みだけを反映。
    float slope = abs(dot(d, rp)) / max(0.001, length(rp) * abs(dn));
    float ringPix = max(tr, 0.0) * uPix * sqrt(1.0 + slope * slope);
    float rd = (uRing.y > 0.0 && tr > 0.0) ? ringDens(length(rp), ringPix) : 0.0;
    bool atm = uAtm > 1.0001 && ha.x < ha.y && ha.y > 0.0;
    if (!hit && rd <= 0.0 && !atm) discard;
    vec3 col = vec3(0.0); float alpha = 0.0;
    float L = 0.0, sunMid = 0.0;
    if (atm) {
      float a0 = max(ha.x, 0.0), a1 = hit ? hp.x : ha.y;
      L = max(a1 - a0, 0.0);
      vec3 mid = o + d * (a0 + a1) * 0.5;
      sunMid = dot(mid / max(length(mid), 1e-4), uSun);
    }
    if (hit) {
      vec3 p = normalize(o + d * hp.x);
      float fp = hp.x * uPix;
      float lat = asin(clamp(dot(p, uPole), -1.0, 1.0));
      vec3 e1 = normalize(cross(uPole, abs(uPole.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0))), e2 = cross(uPole, e1);
      // 経度の角度を介さずに回す。極で atan(0, 0) にならず、日付変更線にも継ぎ目ができない。
      float a = uTime * 0.004;
      vec2 along = mat2(cos(a), sin(a), -sin(a), cos(a)) * vec2(dot(p, e1), dot(p, e2));
      vec3 q = vec3(along.x, dot(p, uPole) * 3.0, along.y);
      float w = fbm(q * 2.4 + 3.0, 7, fp * 4.0);
      // 雲の帯を斑点の上と下へ回り込ませる。裏側には斑点を写さない。
      float y = lat * uBands / 3.14159 + (w - 0.5) * uTurb;
      // 斑点（大赤斑など）：地球の方の面の、決めた緯度
      vec2 spot = vec2(4.0);
      if (uSpot.w > 0.5) {
        vec3 f = normalize(uFace - uPole * dot(uFace, uPole));
        vec3 sc = f * cos(uSpot.x) + uPole * sin(uSpot.x);
        if (dot(p, sc) > 0.0) {
          spot = vec2(dot(p, cross(uPole, f)) / 1.58, lat - uSpot.x) / uSpot.y;
          y -= 0.40 * spot.y * exp(-0.73 * dot(spot, spot));
        }
      }
      // 球の座標を使い、経度が一周するところでも模様をつなぐ。
      vec3 flow = vec3(q.x * 5.0, lat * 38.0, q.z * 5.0) + w * 2.7;
      float fine = fbm(flow, 5, fp * 40.0);
      float detail = (fine - 0.5) * uTurb;
      y += detail * 0.42;
      float band = clamp(0.5 + 0.4 * sin(y * 6.2832) + 0.22 * sin(y * 17.0 + w * 4.0) + 0.1 * sin(y * 41.0 + w * 9.0), 0.0, 1.0);
      vec3 base = mix(uC1, uC0, smoothstep(0.20, 0.80, band));
      base = mix(base, uC2, smoothstep(0.56, 0.87, fine) * uContrast * 0.70);
      base = mix(mix(uC0, uC1, 0.5), base, uContrast);
      base *= 1.0 + clamp(detail * 0.78, -0.32, 0.32);
      base *= 1.0 + (w - 0.5) * (0.32 + 0.26 * uTurb);
      // 小さな白い渦と暗い渦（縞の境目に格子でぽつぽつ）は 2026-12-05 にやめた（丸い点が並ぶと集合体恐怖症の人が苦手）
      float sr = dot(spot, spot);
      if (sr < 2.25) {
        float twist = 2.9 * exp(-sr) + uTime * 0.014;
        vec2 v = mat2(cos(twist), sin(twist), -sin(twist), cos(twist)) * spot;
        float swirl = fbm(vec3(v * 4.0, 2.0), 4, fp * 4.0 / uSpot.y);
        float edge = sr + (swirl - 0.5) * 0.34 + detail * 0.25;
        float collar = 1.0 - smoothstep(0.0, 0.39, abs(edge - 1.0));
        base = mix(base, uC0 * 1.12, (0.22 + 0.24 * swirl) * collar);
        base = mix(base, uSpotCol * (0.46 + 0.74 * swirl), (1.0 - smoothstep(0.50, 0.98, edge)) * uSpot.z);
      }
      float ndl = dot(p, uSun);
      float lit = max(ndl, 0.0);
      // 輪の影
      float sa = dot(uSun, uPole);
      if (uRing.y > 0.0 && abs(sa) > 1e-5) {
        float t2 = -dot(p, uPole) / sa;
        if (t2 > 0.0) lit *= 1.0 - 0.75 * ringDens(length(p + uSun * t2), fp / abs(sa));
      }
      float mu = max(dot(p, -d), 0.0);
      col = base * 0.36 * (lit * uSunI * (0.39 + 0.61 * sqrt(mu)) + 0.004);   // 0.36：明るい色のままだと白く飛んだ
      col *= exp(-L * 3.0);
      alpha = 1.0;
    }
    if (atm) col += uAtmCol * (1.0 - exp(-L * 14.0)) * smoothstep(-0.25, 0.3, sunMid) * uSunI * 0.3;
    // 輪：星より手前なら重ねる
    if (rd > 0.0 && (!hit || tr < hp.x)) {
      float rr = length(rp);
      float stripe = 0.5 + (0.22 * sin(rr * 46.0) + 0.27 * sin(rr * 17.0 + 1.7)) * (1.0 - smoothstep(0.025, 0.085, ringPix));
      vec3 rc = mix(vec3(0.60, 0.51, 0.44), vec3(0.98, 0.91, 0.83), stripe);
      float sh = 1.0;
      vec2 hs = sphere(rp, uSun, 1.0);
      if (hs.x < hs.y && hs.y > 0.0) sh = 0.06;             // 星の影
      float ra = clamp(rd, 0.0, 1.0) * 0.92;
      vec3 rcol = rc * uSunI * (0.25 + 0.75 * abs(dot(uPole, uSun))) * sh * 0.5 + rc * 0.003;
      col = rcol * ra + col * (1.0 - ra);
      alpha = ra + alpha * (1.0 - ra);
    }
    gl_FragColor = vec4(min(col, vec3(30.0)), alpha);
  }
`,N=`
  ${k}
  void main(){
    vec3 o = uCam, d = normalize(vP - uCam);
    vec2 hp = sphere(o, d, 1.0);
    bool hit = hp.x < hp.y && hp.x > 0.0;
    vec3 col;
    // 近くで画面いっぱいになったら明るさを下げる（遠くでは小さく強く光り、そばでは表面の粒と黒点が見える）
    float near = smoothstep(0.035, 0.18, 1.0 / length(o));
    if (hit) {
      vec3 p = normalize(o + d * hp.x);
      float mu = clamp(dot(p, -d), 0.0, 1.0);
      float fp = hp.x * uPix;
      float g = fbm(p * 26.0 + vec3(0.0, uTime * 0.05, 0.0), 7, fp * 26.0);
      float spots = smoothstep(0.7, 0.76, fbm(p * 3.0 + 9.0, 4, fp * 3.0));
      // 近くでは中央の白に濃淡を残し、縁は金色に。遠景は目印になる明るさを維持。
      vec3 disk = mix(vec3(1.0, 0.36, 0.08), vec3(1.0, 0.80, 0.46), sqrt(mu));
      float granules = mix(1.0, 0.46 + 1.08 * g, near);
      col = disk * (0.58 + 0.42 * sqrt(mu)) * granules * (1.0 - 0.68 * spots) * mix(14.0, 1.89, near);
    } else {
      // コロナ：光線が中心にいちばん近づく距離 m（半径 = 1）で弱まる
      float b = dot(o, d);
      if (b > 0.0) discard;
      // 光線と中心の距離は外積の長さ。中心から光線への垂線を使い、上下から見ても筋の軸をずらさない。
      vec3 side = cross(o, d);
      float m = max(length(side), 1.0);
      if (m >= 3.1) discard;
      vec3 radial = cross(d, side) / m;
      float k = 3.5 * pow(1.0 / m, 5.0) + 0.25 / (m * m);
      float rays = vnoise(radial * 6.0 + uTime * 0.021);
      if (uLowQ < 0.5 && near > 0.0) {
        rays += 0.43 * near * (vnoise(radial * 24.0 - uTime * 0.046) - 0.5);
      }
      k *= 0.95 + (rays - 0.5) * (0.22 + 0.65 * smoothstep(1.0, 1.65, m));
      col = vec3(1.0, 0.62, 0.28) * k * (1.0 - smoothstep(2.4, 3.1, m)) * mix(1.0, 0.39, near);
    }
    gl_FragColor = vec4(min(col, vec3(40.0)), hit ? 1.0 : 0.0);
  }
`,P=new u(...y(...b.pole)).normalize(),F=new u(...y(...b.center)).normalize(),I=e=>`vec3(${e.x.toFixed(5)}, ${e.y.toFixed(5)}, ${e.z.toFixed(5)})`,L=I(P),R=I(F),z=`
  varying vec3 vDir;
  void main(){
    vDir = position;
    vec4 v = viewMatrix * vec4(position * 2.0e6, 0.0);
    gl_Position = projectionMatrix * vec4(v.xyz, 1.0);
    gl_Position.z = gl_Position.w * 0.99999;
  }
`,B=`
  precision highp float;
  varying vec3 vDir;
  uniform vec3 uSun; uniform float uGlare; uniform float uLow;
  ${D}
  // 細かい星（1 画素ほど）：格子ごとに 1 つ。暗い
  float tiny(vec3 dir, float scale, float th){
    vec3 sp = dir * scale, cell = floor(sp);
    float h = hash3(cell);
    if (h < th) return 0.0;
    vec3 c = cell + 0.5 + 0.35 * (vec3(hash3(cell + 2.1), hash3(cell + 5.3), hash3(cell + 7.7)) - 0.5);
    return (1.0 - smoothstep(0.0, 0.5, length(sp - c))) * (0.3 + 0.7 * fract(h * 377.0));
  }
  void main(){
    vec3 dir = normalize(vDir);
    vec3 gn = ${L}, gc = ${R};
    float lat = asin(clamp(dot(dir, gn), -1.0, 1.0));
    vec3 inPlane = normalize(dir - gn * dot(dir, gn) + 1e-5);
    float lon = acos(clamp(dot(inPlane, gc), -1.0, 1.0));            // 中心からの角度 0〜π
    int oct = uLow > 0.5 ? 4 : 6;
    float clump = fbm(dir * 9.0, oct, 0.0);
    float wav = 0.035 * sin(lon * 5.0 + 1.3) + 0.02 * sin(lon * 13.0);
    // 帯（中心ほど太く明るい）＋中心のふくらみ
    float width = mix(0.09, 0.2, exp(-lon * lon / 0.8));
    float across = (lat - wav * 0.5) / width;
    float band = exp(-across * across) * (0.35 + 0.65 * exp(-lon * lon / 1.4));
    float bulge = exp(-lat * lat / 0.0289 - lon * lon / 0.1764);
    float glow = band * (0.45 + 0.9 * smoothstep(0.35, 0.8, clump)) + bulge * 0.9;
    // 暗い筋（ちりの川）：帯の真ん中を通り、ちぎれている
    float dist = (lat - wav - (clump - 0.5) * 0.10) / (0.022 + 0.03 * exp(-lon * lon / 0.6));
    float rift = exp(-dist * dist);
    float tear = smoothstep(0.38, 0.62, fbm(dir * 16.0 + 4.0, oct, 0.0));
    glow *= 1.0 - 0.78 * rift * tear * (1.0 - smoothstep(0.2, 1.9, lon));
    vec3 mw = mix(vec3(0.55, 0.66, 1.0), vec3(1.0, 0.9, 0.76), exp(-lon * lon / 0.7));
    // 銀河の中心は暖かく、暗黒帯の外縁に青紫を少し残す。星の位置は変えない。
    float core = smoothstep(0.3, 0.77, clump + 0.16 * tear) * bulge;
    vec3 col = mw * glow * (0.104 + 0.092 * tear);
    col += vec3(0.054, 0.027, 0.014) * core * (1.0 - rift);
    col += vec3(0.014, 0.012, 0.039) * band * (1.0 - tear) * (1.0 - rift);
    // 数えきれない細かい星：天の川に多い
    float dens = band * (0.5 + smoothstep(0.35, 0.8, clump)) + bulge;
    float t = tiny(dir, 520.0, 0.93 - 0.2 * min(dens, 1.0)) * (0.5 + 1.2 * dens);
    if (uLow < 0.5) t += tiny(dir, 1100.0, 0.97 - 0.3 * min(dens, 1.0)) * (0.25 + 1.5 * dens) * 0.6;
    col += vec3(0.86, 0.9, 1.0) * t * 0.55;
    // 太陽の側：星を弱く、太陽のまわりににじみ
    float sd = max(dot(dir, uSun), 0.0);
    col *= 1.0 - 0.85 * smoothstep(0.55, 0.97, sd) * uGlare;
    col += vec3(1.0, 0.86, 0.66) * (pow(sd, 400.0) * 1.2 + pow(sd, 40.0) * 0.08 + pow(sd, 6.0) * 0.012) * uGlare;
    gl_FragColor = vec4(col, 1.0);
  }
`,V=`
  attribute float aSize; attribute vec3 aCol;
  uniform float uDpr; uniform vec3 uSun; uniform float uGlare;
  varying vec3 vCol; varying float vHalo;
  void main(){
    vec4 v = viewMatrix * vec4(position * 1.9e6, 0.0);
    gl_Position = projectionMatrix * vec4(v.xyz, 1.0);
    gl_Position.z = gl_Position.w * 0.99998;
    float sd = max(dot(normalize(position), uSun), 0.0);
    float fade = 1.0 - 0.9 * smoothstep(0.55, 0.97, sd) * uGlare;
    vCol = aCol * fade;
    vHalo = smoothstep(3.0, 7.0, aSize);
    gl_PointSize = aSize * uDpr;
  }
`,H=`
  precision highp float;
  varying vec3 vCol; varying float vHalo;
  void main(){
    vec2 c = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(c, c);
    if (r2 > 1.0) discard;
    float core = exp(-r2 * 9.0);
    float halo = exp(-sqrt(r2) * 3.5) * 0.3 * vHalo;
    // 明るい星だけ、ごく細い十字の光（写真の星のように）
    float cross = (exp(-abs(c.x) * 40.0) + exp(-abs(c.y) * 40.0)) * (1.0 - sqrt(r2)) * 0.18 * vHalo;
    gl_FragColor = vec4(vCol * (core + halo + cross), 1.0);
  }
`;function U(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function W(e){let t=U(20261204),n=S(),r=e+n.length,i=new Float32Array(r*3),a=new Float32Array(r),o=new Float32Array(r*3),s=P,c=[[.14,.5,.66,1],[.2,.8,.88,1],[.26,1,.95,.82],[.24,1,.72,.42],[.16,1,.5,.3]],l=new u,d=new u,f=new u;d.copy(F),f.crossVectors(s,d);let p=1.03,m=6.6,h=(e,t,n)=>{let r=10**(-.4*(t-m)),i=Math.min(4,.32*r**.38);a[e]=1.6+7.5*Math.min(1,i/4)**.7;let s=.75+.25*Math.min(1,i);o.set([(1+(n[1]-1)*s)*i,(1+(n[2]-1)*s)*i,(1+(n[3]-1)*s)*i],e*3)};for(let n=0;n<e;n++){if(t()<.5){let e=(t()-.5)*Math.PI*2*Math.sqrt(t()),n=(t()+t()+t()-1.5)*.12;l.copy(d).multiplyScalar(Math.cos(e)*Math.cos(n)).addScaledVector(f,Math.sin(e)*Math.cos(n)).addScaledVector(s,Math.sin(n))}else{let e=t()*2-1,n=t()*Math.PI*2,r=Math.sqrt(1-e*e);l.set(r*Math.cos(n),e,r*Math.sin(n))}i.set([l.x,l.y,l.z],n*3);let e=t(),r=m+Math.log(e+Math.exp(p*-3.0999999999999996)*(1-e))/p,a=t(),o=c[0];for(let e of c){if(a<e[0]){o=e;break}a-=e[0]}h(n,r,o)}let g={b:0,w:1,y:2,o:3,r:4};return n.forEach(([t,n,r,a],o)=>{let s=e+o;i.set(y(t,n),s*3),h(s,r-1,c[g[a??`w`]])}),{pos:i,size:a,col:o}}var G={earth:1.035,moon:1.02,mercury:1.02,venus:1.04,mars:1.03,jupiter:1.03,saturn:2.3,uranus:1.03,neptune:1.03,pluto:1.02,sun:3.2},K={earth:[.5,.75,1.6],moon:[1.4,1.38,1.3],mercury:[1.2,1.1,1],venus:[2.2,2,1.5],mars:[1.6,.6,.35],jupiter:[1.8,1.5,1.1],saturn:[1.8,1.6,1.1],uranus:[.9,1.5,1.6],neptune:[.6,.9,2],pluto:[1.1,.95,.8],sun:[8,6,3]},q=(e,t,n)=>({value:new u(e,t,n)});function J(e){return{uC0:q(e.c0[0],e.c0[1],e.c0[2]),uC1:q(e.c1[0],e.c1[1],e.c1[2]),uC2:q(e.c2[0],e.c2[1],e.c2[2]),uBands:{value:e.bands},uContrast:{value:e.contrast},uTurb:{value:e.turb},uPole:{value:e.pole.clone().normalize()},uSpot:{value:new m(...e.spot??[0,0,0,0])},uSpotCol:q(...e.spotCol??[1,1,1]),uAtmCol:q(...e.atm??[0,0,0]),uAtm:{value:e.atmR??1},uRing:{value:new _(...e.ring??[0,0])},uFace:q(0,0,1)}}function Y(e,t){let n=new c({vertexShader:z,fragmentShader:B,side:1,depthWrite:!1,transparent:!0,fog:!1,uniforms:{uSun:{value:new u(0,1,0)},uGlare:{value:1},uLow:{value:+!!t}}}),a=new f(new i(1,48,24),n);a.frustumCulled=!1,a.renderOrder=-40,e.add(a);let s=W(t?7e3:14e3),l=new r;l.setAttribute(`position`,new o(s.pos,3)),l.setAttribute(`aSize`,new o(s.size,1)),l.setAttribute(`aCol`,new o(s.col,3));let d=new p(l,new c({vertexShader:V,fragmentShader:H,transparent:!0,depthWrite:!1,fog:!1,blending:2,uniforms:{uDpr:{value:1},uSun:{value:new u(0,1,0)},uGlare:{value:1}}}));return d.frustumCulled=!1,d.renderOrder=-39,d.onBeforeRender=e=>{d.material.uniforms.uDpr.value=e.getPixelRatio()},e.add(d),{stars:a,starPts:d}}function X(e,t){let r=new n,{stars:a,starPts:o}=Y(r,t),s={uCam:q(0,0,0),uSun:q(0,1,0),uSunI:{value:3.45},uTime:{value:0},uNorth:{value:null},uHasNorth:{value:!1},uJapan:{value:null},uHasJapan:{value:!1},uShowClouds:{value:!1},uHasCoast:{value:!1},uCells:{value:null},uCoast:{value:null},uPix:{value:.001},uLowQ:{value:+!!t},uPole:q(0,.5,-Math.sqrt(.75)),...w(e)},l=new c({vertexShader:O.replace(`OUTER`,G.earth.toFixed(3)),fragmentShader:E(k,!0),uniforms:s,side:1,transparent:!0,depthWrite:!1,fog:!1,blending:5,blendSrc:201,blendDst:205}),u=new f(new i(1,64,32),l);return u.scale.setScalar(G.earth),r.add(u),{scene:r,setLandPhoto(e,t){e===`japan`?(s.uJapan.value=t,s.uHasJapan.value=!0):(s.uNorth.value=t,s.uHasNorth.value=!0)},showClouds(e){s.uShowClouds.value=e},setCoast(e,t){s.uHasCoast.value=!0,s.uCells.value=e,s.uCoast.value=t},update(e,t,n,r){s.uCam.value.copy(e.position),s.uPix.value=2*Math.tan(e.fov*Math.PI/360)/Math.max(1,n),s.uLowQ.value=a.material.uniforms.uLow.value=+!!r,s.uSun.value.copy(t);for(let e of[a,o])e.material.uniforms.uSun.value.copy(t),e.material.uniforms.uGlare.value=.18},dispose(){s.uNorth.value?.dispose(),s.uJapan.value?.dispose(),s.uCells.value?.dispose(),s.uCoast.value?.dispose();for(let e of[a,o,u])e.geometry.dispose(),e.material.dispose()}}}var Z=class{constructor(n=!1,m=null){x(this,`group`,new v),x(this,`meshes`,new Map),x(this,`stars`,void 0),x(this,`starPts`,void 0),x(this,`points`,void 0),x(this,`pointPos`,void 0),x(this,`pointCol`,void 0),x(this,`dust`,void 0),x(this,`dustPos`,void 0),x(this,`dustBase`,void 0),x(this,`tmp`,new u),x(this,`order`,[]),x(this,`earth`,null),this.group.visible=!1,{stars:this.stars,starPts:this.starPts}=Y(this.group,n);let g=n?48:72,_=new i(1,g,g/2),y=(e,t,r={})=>{let i=new c({vertexShader:O.replace(`OUTER`,G[e].toFixed(3)),fragmentShader:t,uniforms:{uCam:{value:new u},uSun:{value:new u(0,1,0)},uSunI:{value:3},uPix:{value:.001},uTime:{value:0},uLowQ:{value:+!!n},...r},side:1,transparent:!0,depthWrite:!1,fog:!1,blending:5,blendSrc:201,blendDst:205}),a=new f(_,i);a.frustumCulled=!1,a.onBeforeRender=(e,t,n)=>{i.uniforms.uCam.value.copy(n.position).sub(a.position).divideScalar(a.userData.rad||1)},this.meshes.set(e,a),this.group.add(a)};y(`earth`,A,{uPole:{value:new u(0,Math.sin(Math.PI/6),-Math.cos(Math.PI/6))}}),this.setEarth(m),y(`moon`,j,{uTint:{value:new u(1,1,1)},uMars:{value:0},uKind:{value:0},uFace:q(0,0,1)}),y(`mars`,j,{uTint:{value:new u(1,1,1)},uMars:{value:1},uKind:{value:1},uFace:q(0,0,1)}),y(`mercury`,j,{uTint:{value:new u(1,1,1)},uMars:{value:0},uKind:{value:2},uFace:q(0,0,1)}),y(`pluto`,j,{uTint:{value:new u(1,1,1)},uMars:{value:0},uKind:{value:3},uFace:q(0,0,1)}),y(`venus`,M,J({c0:[.96,.9,.72],c1:[.86,.76,.52],c2:[.98,.95,.85],bands:3,contrast:.35,turb:1.6,pole:new u(.1,1,.2),atm:[1,.92,.7],atmR:1.035})),y(`jupiter`,M,J({c0:[.95,.86,.68],c1:[.62,.3,.12],c2:[.32,.15,.07],bands:9,contrast:1,turb:.5,pole:new u(.05,1,.1),spot:[-.38,.13,1,1],spotCol:[.85,.32,.16],atm:[.9,.8,.65],atmR:1.012})),y(`saturn`,M,J({c0:[.96,.85,.58],c1:[.8,.64,.38],c2:[.66,.5,.3],bands:8,contrast:.7,turb:.25,pole:new u(.45,1,.35),atm:[.95,.88,.7],atmR:1.012,ring:[1.24,2.27]})),y(`uranus`,M,J({c0:[.3,.74,.84],c1:[.24,.64,.76],c2:[.46,.84,.9],bands:5,contrast:.25,turb:.2,pole:new u(1,.15,.2),atm:[.6,.9,1],atmR:1.02})),y(`neptune`,M,J({c0:[.12,.27,.9],c1:[.07,.17,.66],c2:[.62,.74,1],bands:6,contrast:.6,turb:.6,pole:new u(.3,1,.1),spot:[-.35,.09,.85,1],spotCol:[.1,.16,.42],atm:[.3,.5,1],atmR:1.02})),y(`sun`,N);let b=this.meshes.size;this.pointPos=new Float32Array(b*3),this.pointCol=new Float32Array(b*3);let S=new r;S.setAttribute(`position`,new o(this.pointPos,3)),S.setAttribute(`color`,new o(this.pointCol,3));let C=document.createElement(`canvas`);C.width=C.height=32;let w=C.getContext(`2d`),T=w.createRadialGradient(16,16,0,16,16,16);T.addColorStop(0,`rgba(255,255,255,1)`),T.addColorStop(.35,`rgba(255,255,255,0.6)`),T.addColorStop(1,`rgba(255,255,255,0)`),w.fillStyle=T,w.fillRect(0,0,32,32),this.points=new p(S,new t({size:9,sizeAttenuation:!1,vertexColors:!0,map:new a(C),transparent:!0,depthWrite:!1,blending:2,fog:!1})),this.points.frustumCulled=!1,this.points.renderOrder=-2,this.group.add(this.points);let E=n?140:260;this.dustBase=new Float32Array(E*3);for(let e=0;e<E*3;e++)this.dustBase[e]=(Math.random()-.5)*700;this.dustPos=new Float32Array(E*3);let D=new d;D.instanceCount=E,D.setAttribute(`position`,new l([0,0,0,1,0,0],3)),D.setAttribute(`origin`,new e(this.dustPos,3).setUsage(s));let k=new c({vertexShader:`attribute vec3 origin; uniform vec3 tail; varying float vA;
        void main(){
          vA = 0.55 * (1.0 - position.x);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(origin + position.x * tail, 1.0);
        }`,fragmentShader:`uniform float uK; varying float vA; void main(){ gl_FragColor = vec4(vec3(0.7, 0.8, 1.0) * vA * uK, 1.0); }`,uniforms:{uK:{value:0},tail:{value:new u}},transparent:!0,depthWrite:!1,blending:2,fog:!1});this.dust=new h(D,k),this.dust.frustumCulled=!1,this.group.add(this.dust)}setEarth(e){if(!e||this.earth)return!1;let t=this.meshes.get(`earth`).material;return this.earth=e,t.fragmentShader=E(k),Object.assign(t.uniforms,w(e)),t.needsUpdate=!0,!0}park(){if(this.earth)for(let e of Object.values(this.earth))e.dispose()}update(e,t,n,r,i,a,o,s,c,l){let u=e.find(e=>e.key===`sun`),d=2*Math.tan(r.fov*Math.PI/360)/Math.max(1,l);this.order.length=e.length;for(let t=0;t<e.length;t++)this.order[t]=e[t];this.order.sort((e,n)=>n.pos.distanceToSquared(t)-e.pos.distanceToSquared(t)),this.order.forEach((e,r)=>{let a=this.meshes.get(e.key),o=this.tmp.copy(e.pos).sub(t),s=o.length(),l=C(s),f=e.r*l;a.position.copy(n).addScaledVector(o,l),a.scale.setScalar(f*G[e.key]),a.renderOrder=-30+r*2;let p=a.material.uniforms;if(a.userData.rad=f,p.uSun.value.copy(u.pos).sub(e.pos).normalize(),p.uFace&&p.uFace.value.copy(e.pos).negate().normalize(),e.key===`saturn`){let e=p.uFace.value;p.uPole.value.set(0,1,0).addScaledVector(e,-e.y).normalize().applyAxisAngle(e,.26).multiplyScalar(Math.cos(.47)).addScaledVector(e,Math.sin(.47)).normalize()}p.uSunI.value=c*3,p.uPix.value=d,p.uTime.value=i;let m=Math.atan2(e.r,Math.max(s,1))/d,h=1-g.smoothstep(m,1.2,4),_=this.tmp.copy(e.pos).sub(t).normalize().multiplyScalar(Math.min(s*l,14e5)).add(n),v=r*3;this.pointPos[v]=_.x,this.pointPos[v+1]=_.y,this.pointPos[v+2]=_.z;let y=K[e.key];this.pointCol[v]=y[0]*h,this.pointCol[v+1]=y[1]*h,this.pointCol[v+2]=y[2]*h});let f=this.tmp.copy(u.pos).sub(t).normalize();this.stars.material.uniforms.uSun.value.copy(f),this.starPts.material.uniforms.uSun.value.copy(f);let p=Math.min(1,c);this.stars.material.uniforms.uGlare.value=p,this.starPts.material.uniforms.uGlare.value=p,this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.color.needsUpdate=!0;let m=60+90*Math.log10(1+s/300),h=Math.min(60,m*.06),_=this.dustBase,v=this.dustPos,y=this.dust.material.uniforms;y.uK.value=g.smoothstep(s,200,3e3)*.28,this.dust.visible=y.uK.value>0;let b=o.x*m*a,x=o.y*m*a,S=o.z*m*a;for(let e=0;e<_.length;e+=3){_[e]-=b,_[e+1]-=x,_[e+2]-=S;for(let t=e;t<e+3;t++)_[t]>350?_[t]-=700:_[t]<-350&&(_[t]+=700);this.dust.visible&&(v[e]=n.x+_[e],v[e+1]=n.y+_[e+1],v[e+2]=n.z+_[e+2])}this.dust.visible&&(y.tail.value.copy(o).multiplyScalar(h),this.dust.geometry.attributes.origin.needsUpdate=!0)}};export{Z as SpaceView,X as makeEarthSky,W as makeStarField};