import{_t as e,i as t,vt as n,yt as r}from"./index-ZjMttUcu.js";import{C as i,Ct as a,Jt as o,Lt as s,S as c,W as l,Xt as u,Yt as d,jt as f,lt as p,nt as m,ot as h,w as g,wt as _}from"./three-T-_DvsWN.js";var v=`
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
`,y=`
  varying vec3 vP;
  // 包む球の奥が far より遠いと切れて穴が開く（太陽のそばで包む球の中に入った時）。色は画素ごとに球と交わる計算で出すので、深さは far の手前へ寄せてよい
  void main(){ vP = position * OUTER; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position.z = min(gl_Position.z, gl_Position.w * 0.99999); }
`,b=`
  precision highp float;
  uniform vec3 uCam; uniform vec3 uSun; uniform float uSunI; uniform float uPix; uniform float uTime; uniform float uLowQ;   // uLowQ：低画質（1）
  varying vec3 vP;
  ${v}
`,x=`
  ${b}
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
    vec3 sea = mix(vec3(0.004, 0.025, 0.075), vec3(0.01, 0.075, 0.12), coast);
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
    return smoothstep(0.57, 0.75, c + more + eye);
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
      float fp = hp.x * uPix;
      float cover = cloudAt(p, fp, uLowQ > 0.5 ? 6 : 9);
      float shadow = uLowQ > 0.5 ? cover : cloudAt(normalize(p + uSun * 0.006), fp, 5);
      float shade = max(ndl, 0.0);
      // 昼と夜の境目：日の光が空気を長く通って赤い（地面も雲も）
      vec3 dusk = mix(vec3(1.0), vec3(1.0, 0.5, 0.26), smoothstep(0.22, 0.0, ndl));
      vec3 lit = alb * (shade * uSunI * dusk * (1.0 - shadow * 0.55) + 0.015);
      vec3 h = normalize(uSun - d);
      float nh = max(dot(p, h), 0.0);
      // 海の照り返し：鋭い光とまわりのにじみ（波で広がる）
      lit += vec3(1.0, 0.9, 0.75) * (pow(nh, 90.0) * 1.6 + pow(nh, 14.0) * 0.07) * spec * day * uSunI * (1.0 - cover);
      // 夜の町の灯り（雲の下では薄い）
      float night = 1.0 - smoothstep(-0.12, 0.05, ndl);
      lit += mix(vec3(1.0, 0.6, 0.25), vec3(1.0, 0.85, 0.6), gTown) * gTown * 1.3 * night * (1.0 - cover * 0.75);
      // 雲：厚い所ほど白い。境目は赤く、夜の側はかすかに青い
      vec3 cloudCol = vec3(0.92, 0.94, 0.98) * (shade * uSunI * 0.95 * dusk + 0.01) * (0.8 + 0.2 * cover);
      lit = mix(lit, cloudCol, cover);
      col = lit * exp(-tau * 45.0);
    }
    // 大気：通る長さで青く光る（日の当たる側だけ。夕方の縁は赤み）
    float aT = 1.0 - exp(-tau * 140.0);
    float sunA = smoothstep(-0.28, 0.3, sunMid);
    // 夕方の赤みは縁（空気を長く通る所）だけ。円盤の中の昼と夜の境目は青いまま暗くなる
    vec3 sky = mix(vec3(0.28, 0.55, 1.0), vec3(1.0, 0.45, 0.2), (1.0 - smoothstep(-0.05, 0.35, sunMid)) * smoothstep(0.45, 0.95, aT));
    col += sky * aT * sunA * uSunI * 0.42;
    // 縁の青い輪：見た目のために厚め（高さのスケール 約 50 km）のうすい光を足す。遠くからでも地球のまわりに青い輪が見える
    float rim = 1.0 - exp(-tau2 * 12.0);
    col += vec3(0.3, 0.58, 1.0) * rim * smoothstep(-0.2, 0.25, sunMid) * uSunI * 0.3;
    gl_FragColor = vec4(min(col, vec3(30.0)), hit ? 1.0 : 0.0);
  }
`,S=`
  ${b}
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
      float bowl = smoothstep(1.0, 0.0, r);
      float rim = smoothstep(0.8, 1.0, r) * smoothstep(1.35, 1.05, r);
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
        base = mix(vec3(0.44), vec3(0.17, 0.17, 0.18), smoothstep(0.48, 0.6, big));   // 海（暗い所）を少し濃く
        base *= 0.88 + 0.24 * fbm(p * 8.0, 6, fp * 8.0);
        // 新しいクレーターから伸びる明るい筋（光条。2026-12-05）：2 つの大きなクレーターから放射状に
        // 地球の方の面（行くと見える面）に置く。南寄りの大きなもの（ティコのつもり）と北東の小さなもの
        vec3 f1 = normalize(cross(uFace, vec3(0.0, 1.0, 0.0001))), f2 = cross(f1, uFace);
        for (int k = 0; k < 2; k++) {
          vec3 rc = normalize(k == 0 ? uFace - f2 * 0.62 - f1 * 0.1 : uFace + f2 * 0.35 + f1 * 0.45);
          float rd = acos(clamp(dot(p, rc), -1.0, 1.0));
          vec3 t1 = normalize(cross(rc, vec3(0.0, 1.0, 0.01))), t2 = cross(rc, t1);
          float ang = atan(dot(p, t2), dot(p, t1));
          // 円の上のノイズで、太さも長さもばらばらの筋（規則正しいとくもの巣に見えた）
          vec3 cs = vec3(cos(ang), sin(ang), float(k) * 3.0);
          float rays = smoothstep(0.55, 0.85, vnoise(cs * 16.0)) * (0.6 + 0.4 * vnoise(cs * 40.0 + rd * 30.0));
          float len = 0.06 + 0.3 * vnoise(cs * 4.0 + 2.0);
          base += vec3(0.11) * rays * exp(-rd / len) * smoothstep(0.01, 0.04, rd) + vec3(0.12) * exp(-rd * rd / 0.0006);
        }
      }
      // 大きなクレーターはまばらに 2 段（前は 4 段・升の 45% で、小さな丸い穴がびっしり並んだ）。細かい所はなめらかな起伏
      vec3 tilt = craters(p, 6.0, fp, 0.3, alb) + craters(p, 19.0, fp, 0.06, alb) * 0.5;
      if (uLowQ < 0.5) tilt += ridges(p, fp);
      if (uMars > 0.5) tilt *= 0.5;
      if (uKind > 2.5) tilt *= 0.3;
      vec3 n = normalize(p + tilt * 0.6);
      float ndl = max(dot(n, uSun), 0.0) * smoothstep(-0.05, 0.05, dot(p, uSun));
      // 夜の側も真っ黒にしない（地球の照り返しのつもり。凹凸が少し見える）。そばを回る時に半分は夜の側なので
      float night = 0.05 * (0.45 + 0.55 * max(dot(n, -d), 0.0));
      col = base * uTint * alb * (ndl * uSunI + night);
      col *= exp(-L * 4.0);
    }
    if (uMars > 0.5) col += vec3(1.0, 0.55, 0.38) * (1.0 - exp(-L * 9.0)) * smoothstep(-0.2, 0.3, sunMid) * uSunI * 0.25;
    gl_FragColor = vec4(min(col, vec3(30.0)), hit ? 1.0 : 0.0);
  }
`,C=`
  ${b}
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
  float ringDens(float r){
    if (r < uRing.x || r > uRing.y) return 0.0;
    float u = (r - uRing.x) / (uRing.y - uRing.x);
    float d = mix(0.18, 0.95, smoothstep(0.24, 0.32, u));          // 内側の薄い C 環 → 濃い B 環
    d *= 1.0 - 0.92 * (smoothstep(0.66, 0.68, u) - smoothstep(0.74, 0.76, u));   // カッシーニの間
    d *= mix(1.0, 0.62, smoothstep(0.75, 0.78, u));                  // 外側の A 環は少し薄い
    d *= 1.0 - 0.8 * (smoothstep(0.925, 0.932, u) - smoothstep(0.942, 0.95, u)); // エンケの間
    d *= 0.82 + 0.18 * sin(r * 260.0) * sin(r * 71.0);               // 細い筋
    return d * smoothstep(0.0, 0.02, u) * (1.0 - smoothstep(0.985, 1.0, u));
  }
  void main(){
    vec3 o = uCam, d = normalize(vP - uCam);
    vec2 hp = sphere(o, d, 1.0), ha = sphere(o, d, uAtm);
    bool hit = hp.x < hp.y && hp.x > 0.0;
    // 輪と光線
    float dn = dot(d, uPole), tr = abs(dn) > 1e-5 ? -dot(o, uPole) / dn : -1.0;
    vec3 rp = o + d * tr;
    float rd = (uRing.y > 0.0 && tr > 0.0) ? ringDens(length(rp)) : 0.0;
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
      float lon = atan(dot(p, e2), dot(p, e1));
      // 縞：緯度に、横へ流れる渦のずれを足す
      vec3 q = vec3(cos(lat) * cos(lon + uTime * 0.004), sin(lat) * 3.0, cos(lat) * sin(lon + uTime * 0.004));
      float w = fbm(q * 2.4 + 3.0, 7, fp * 4.0);
      float y = lat * uBands / 3.14159 + (w - 0.5) * uTurb;
      float band = clamp(0.5 + 0.4 * sin(y * 6.2832) + 0.22 * sin(y * 17.0 + w * 4.0) + 0.1 * sin(y * 41.0 + w * 9.0), 0.0, 1.0);
      float fine = fbm(vec3(lat * 40.0, lon * 3.0, 1.0) + w * 2.0, 5, fp * 40.0);
      vec3 base = mix(uC1, uC0, smoothstep(0.35, 0.65, band));
      base = mix(base, uC2, smoothstep(0.62, 0.9, fine) * uContrast * 0.7);
      base = mix(mix(uC0, uC1, 0.5), base, uContrast);
      // 小さな白い渦と暗い渦（縞の境目に格子でぽつぽつ）は 2026-12-05 にやめた（丸い点が並ぶと集合体恐怖症の人が苦手）
      // 斑点（大赤斑など）：地球の方の面の、決めた緯度
      if (uSpot.w > 0.5) {
        vec3 f = normalize(uFace - uPole * dot(uFace, uPole));
        vec3 sc = normalize(f * cos(uSpot.x) + uPole * sin(uSpot.x));
        vec3 sv = p - sc;
        float sx = dot(sv, normalize(cross(uPole, sc))) / (uSpot.y * 1.6), sy = dot(sv, uPole) / uSpot.y;
        float sr = sx * sx + sy * sy;
        float swirl = fbm(vec3(sx * 3.0, sy * 3.0, 2.0), 4, fp * 6.0);
        base = mix(base, uSpotCol * (0.85 + 0.3 * swirl), (1.0 - smoothstep(0.6, 1.0, sr)) * uSpot.z);
      }
      float ndl = dot(p, uSun);
      float lit = max(ndl, 0.0);
      // 輪の影
      if (uRing.y > 0.0) { float t2 = -dot(p, uPole) / dot(uSun, uPole); if (t2 > 0.0) lit *= 1.0 - 0.75 * ringDens(length(p + uSun * t2)); }
      float mu = max(dot(p, -d), 0.0);
      col = base * 0.36 * (lit * uSunI * (0.55 + 0.45 * pow(mu, 0.4)) + 0.004);   // 0.36：明るい色のままだと白く飛んだ
      col *= exp(-L * 3.0);
      alpha = 1.0;
    }
    if (atm) col += uAtmCol * (1.0 - exp(-L * 14.0)) * smoothstep(-0.25, 0.3, sunMid) * uSunI * 0.3;
    // 輪：星より手前なら重ねる
    if (rd > 0.0 && (!hit || tr < hp.x)) {
      float rr = length(rp);
      vec3 rc = mix(vec3(0.72, 0.64, 0.52), vec3(0.93, 0.87, 0.74), smoothstep(0.3, 0.7, fract(rr * 7.3) * 0.5 + 0.25 + 0.5 * sin(rr * 19.0) * 0.5));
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
`,w=`
  ${b}
  void main(){
    vec3 o = uCam, d = normalize(vP - uCam);
    vec2 hp = sphere(o, d, 1.0);
    bool hit = hp.x < hp.y && hp.x > 0.0;
    vec3 col;
    // 近くで画面いっぱいになったら明るさを下げる（遠くでは小さく強く光り、そばでは表面の粒と黒点が見える）
    float near = smoothstep(0.04, 0.4, 1.0 / length(o));
    if (hit) {
      vec3 p = normalize(o + d * hp.x);
      float mu = clamp(dot(p, -d), 0.0, 1.0);
      float fp = hp.x * uPix;
      float g = fbm(p * 26.0 + vec3(0.0, uTime * 0.05, 0.0), 7, fp * 26.0);
      float spots = smoothstep(0.7, 0.76, fbm(p * 3.0 + 9.0, 4, fp * 3.0));
      col = mix(vec3(1.0, 0.42, 0.12), vec3(1.0, 0.82, 0.5), mu) * (0.45 + 0.55 * pow(mu, 0.5)) * (0.75 + 0.5 * g) * (1.0 - 0.7 * spots) * mix(14.0, 1.6, near);
    } else {
      // コロナ：光線が中心にいちばん近づく距離 m（半径 = 1）で弱まる
      float b = dot(o, d);
      if (b > 0.0) discard;
      float m = sqrt(max(dot(o, o) - b * b, 1.0));
      float k = pow(1.0 / m, 5.0) * 3.5 + pow(1.0 / m, 2.0) * 0.25;
      float ang = atan(dot(cross(normalize(o), d), vec3(0.0, 1.0, 0.0)), dot(d, vec3(0.0, 1.0, 0.0)));
      k *= 0.85 + 0.15 * sin(ang * 9.0 + uTime * 0.1);
      col = vec3(1.0, 0.7, 0.38) * k * smoothstep(3.1, 2.4, m) * mix(1.0, 0.35, near);
    }
    gl_FragColor = vec4(min(col, vec3(40.0)), hit ? 1.0 : 0.0);
  }
`,T=new d(...r(...e.pole)).normalize(),E=new d(...r(...e.center)).normalize(),D=e=>`vec3(${e.x.toFixed(5)}, ${e.y.toFixed(5)}, ${e.z.toFixed(5)})`,O=D(T),k=D(E),A=`
  varying vec3 vDir;
  void main(){
    vDir = position;
    vec4 v = viewMatrix * vec4(position * 2.0e6, 0.0);
    gl_Position = projectionMatrix * vec4(v.xyz, 1.0);
    gl_Position.z = gl_Position.w * 0.99999;
  }
`,j=`
  precision highp float;
  varying vec3 vDir;
  uniform vec3 uSun; uniform float uGlare; uniform float uLow;
  ${v}
  // 細かい星（1 画素ほど）：格子ごとに 1 つ。暗い
  float tiny(vec3 dir, float scale, float th){
    vec3 sp = dir * scale, cell = floor(sp);
    float h = hash3(cell);
    if (h < th) return 0.0;
    vec3 c = cell + 0.5 + 0.35 * (vec3(hash3(cell + 2.1), hash3(cell + 5.3), hash3(cell + 7.7)) - 0.5);
    return smoothstep(0.5, 0.0, length(sp - c)) * (0.3 + 0.7 * fract(h * 377.0));
  }
  void main(){
    vec3 dir = normalize(vDir);
    vec3 gn = ${O}, gc = ${k};
    float lat = asin(clamp(dot(dir, gn), -1.0, 1.0));
    vec3 inPlane = normalize(dir - gn * dot(dir, gn) + 1e-5);
    float lon = acos(clamp(dot(inPlane, gc), -1.0, 1.0));            // 中心からの角度 0〜π
    int oct = uLow > 0.5 ? 4 : 6;
    float clump = fbm(dir * 9.0, oct, 0.0);
    float wav = 0.035 * sin(lon * 5.0 + 1.3) + 0.02 * sin(lon * 13.0);
    // 帯（中心ほど太く明るい）＋中心のふくらみ
    float width = mix(0.09, 0.2, exp(-lon * lon / 0.8));
    float band = exp(-pow((lat - wav * 0.5) / width, 2.0)) * (0.35 + 0.65 * exp(-lon * lon / 1.4));
    float bulge = exp(-pow(lat / 0.17, 2.0) - pow(lon / 0.42, 2.0));
    float glow = band * (0.45 + 0.9 * smoothstep(0.35, 0.8, clump)) + bulge * 0.9;
    // 暗い筋（ちりの川）：帯の真ん中を通り、ちぎれている
    float rift = exp(-pow((lat - wav) / (0.022 + 0.03 * exp(-lon * lon / 0.6)), 2.0));
    float tear = smoothstep(0.38, 0.62, fbm(dir * 16.0 + 4.0, oct, 0.0));
    glow *= 1.0 - 0.78 * rift * tear * smoothstep(1.9, 0.2, lon);
    vec3 mw = mix(vec3(0.55, 0.66, 1.0), vec3(1.0, 0.9, 0.76), exp(-lon * lon / 0.7));
    vec3 col = mw * glow * 0.12;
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
`,M=`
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
`,N=`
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
`;function P(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function F(e){let t=P(20261204),i=n(),a=e+i.length,o=new Float32Array(a*3),s=new Float32Array(a),c=new Float32Array(a*3),l=T,u=[[.14,.5,.66,1],[.2,.8,.88,1],[.26,1,.95,.82],[.24,1,.72,.42],[.16,1,.5,.3]],f=new d,p=new d,m=new d;p.copy(E),m.crossVectors(l,p);let h=1.03,g=6.6,_=(e,t,n)=>{let r=10**(-.4*(t-g)),i=Math.min(4,.32*r**.38);s[e]=1.6+7.5*Math.min(1,i/4)**.7;let a=.75+.25*Math.min(1,i);c.set([(1+(n[1]-1)*a)*i,(1+(n[2]-1)*a)*i,(1+(n[3]-1)*a)*i],e*3)};for(let n=0;n<e;n++){if(t()<.5){let e=(t()-.5)*Math.PI*2*Math.sqrt(t()),n=(t()+t()+t()-1.5)*.12;f.copy(p).multiplyScalar(Math.cos(e)*Math.cos(n)).addScaledVector(m,Math.sin(e)*Math.cos(n)).addScaledVector(l,Math.sin(n))}else{let e=t()*2-1,n=t()*Math.PI*2,r=Math.sqrt(1-e*e);f.set(r*Math.cos(n),e,r*Math.sin(n))}o.set([f.x,f.y,f.z],n*3);let e=t(),r=g+Math.log(e+Math.exp(h*-3.0999999999999996)*(1-e))/h,i=t(),a=u[0];for(let e of u){if(i<e[0]){a=e;break}i-=e[0]}_(n,r,a)}let v={b:0,w:1,y:2,o:3,r:4};return i.forEach(([t,n,i,a],s)=>{let c=e+s;o.set(r(t,n),c*3),_(c,i-1,u[v[a??`w`]])}),{pos:o,size:s,col:c}}var I={earth:1.035,moon:1.02,mercury:1.02,venus:1.04,mars:1.03,jupiter:1.03,saturn:2.3,uranus:1.03,neptune:1.03,pluto:1.02,sun:3.2},L={earth:[.5,.75,1.6],moon:[1.4,1.38,1.3],mercury:[1.2,1.1,1],venus:[2.2,2,1.5],mars:[1.6,.6,.35],jupiter:[1.8,1.5,1.1],saturn:[1.8,1.6,1.1],uranus:[.9,1.5,1.6],neptune:[.6,.9,2],pluto:[1.1,.95,.8],sun:[8,6,3]},R=(e,t,n)=>({value:new d(e,t,n)});function z(e){return{uC0:R(e.c0[0],e.c0[1],e.c0[2]),uC1:R(e.c1[0],e.c1[1],e.c1[2]),uC2:R(e.c2[0],e.c2[1],e.c2[2]),uBands:{value:e.bands},uContrast:{value:e.contrast},uTurb:{value:e.turb},uPole:{value:e.pole.clone().normalize()},uSpot:{value:new u(...e.spot??[0,0,0,0])},uSpotCol:R(...e.spotCol??[1,1,1]),uAtmCol:R(...e.atm??[0,0,0]),uAtm:{value:e.atmR??1},uRing:{value:new o(...e.ring??[0,0])},uFace:R(0,0,1)}}var B=class{group=new l;meshes=new Map;stars;starPts;points;pointPos;pointCol;dust;dustPos;dustBase;tmp=new d;order=[];constructor(e=!1){this.group.visible=!1;let t=new f({vertexShader:A,fragmentShader:j,side:1,depthWrite:!1,transparent:!0,fog:!1,uniforms:{uSun:{value:new d(0,1,0)},uGlare:{value:1},uLow:{value:+!!e}}});this.stars=new p(new s(1,48,24),t),this.stars.frustumCulled=!1,this.stars.renderOrder=-40,this.group.add(this.stars);let n=F(e?7e3:14e3),r=new i;r.setAttribute(`position`,new c(n.pos,3)),r.setAttribute(`aSize`,new c(n.size,1)),r.setAttribute(`aCol`,new c(n.col,3)),this.starPts=new a(r,new f({vertexShader:M,fragmentShader:N,transparent:!0,depthWrite:!1,fog:!1,blending:2,uniforms:{uDpr:{value:1},uSun:{value:new d(0,1,0)},uGlare:{value:1}}})),this.starPts.frustumCulled=!1,this.starPts.renderOrder=-39,this.starPts.onBeforeRender=e=>{this.starPts.material.uniforms.uDpr.value=e.getPixelRatio()},this.group.add(this.starPts);let o=e?48:72,l=new s(1,o,o/2),u=(t,n,r={})=>{let i=new f({vertexShader:y.replace(`OUTER`,I[t].toFixed(3)),fragmentShader:n,uniforms:{uCam:{value:new d},uSun:{value:new d(0,1,0)},uSunI:{value:3},uPix:{value:.001},uTime:{value:0},uLowQ:{value:+!!e},...r},side:1,transparent:!0,depthWrite:!1,fog:!1,blending:5,blendSrc:201,blendDst:205}),a=new p(l,i);a.frustumCulled=!1,a.onBeforeRender=(e,t,n)=>{i.uniforms.uCam.value.copy(n.position).sub(a.position).divideScalar(a.userData.rad||1)},this.meshes.set(t,a),this.group.add(a)};u(`earth`,x,{uPole:{value:new d(0,Math.sin(Math.PI/6),-Math.cos(Math.PI/6))}}),u(`moon`,S,{uTint:{value:new d(1,1,1)},uMars:{value:0},uKind:{value:0},uFace:R(0,0,1)}),u(`mars`,S,{uTint:{value:new d(1,1,1)},uMars:{value:1},uKind:{value:1},uFace:R(0,0,1)}),u(`mercury`,S,{uTint:{value:new d(1,1,1)},uMars:{value:0},uKind:{value:2},uFace:R(0,0,1)}),u(`pluto`,S,{uTint:{value:new d(1,1,1)},uMars:{value:0},uKind:{value:3},uFace:R(0,0,1)}),u(`venus`,C,z({c0:[.96,.9,.72],c1:[.86,.76,.52],c2:[.98,.95,.85],bands:3,contrast:.35,turb:1.6,pole:new d(.1,1,.2),atm:[1,.92,.7],atmR:1.035})),u(`jupiter`,C,z({c0:[.95,.86,.68],c1:[.62,.3,.12],c2:[.32,.15,.07],bands:9,contrast:1,turb:.5,pole:new d(.05,1,.1),spot:[-.38,.13,1,1],spotCol:[.85,.32,.16],atm:[.9,.8,.65],atmR:1.012})),u(`saturn`,C,z({c0:[.96,.85,.58],c1:[.8,.64,.38],c2:[.66,.5,.3],bands:8,contrast:.7,turb:.25,pole:new d(.45,1,.35),atm:[.95,.88,.7],atmR:1.012,ring:[1.24,2.27]})),u(`uranus`,C,z({c0:[.3,.74,.84],c1:[.24,.64,.76],c2:[.46,.84,.9],bands:5,contrast:.25,turb:.2,pole:new d(1,.15,.2),atm:[.6,.9,1],atmR:1.02})),u(`neptune`,C,z({c0:[.12,.27,.9],c1:[.07,.17,.66],c2:[.62,.74,1],bands:6,contrast:.6,turb:.6,pole:new d(.3,1,.1),spot:[-.35,.09,.85,1],spotCol:[.1,.16,.42],atm:[.3,.5,1],atmR:1.02})),u(`sun`,w);let h=this.meshes.size;this.pointPos=new Float32Array(h*3),this.pointCol=new Float32Array(h*3);let v=new i;v.setAttribute(`position`,new c(this.pointPos,3)),v.setAttribute(`color`,new c(this.pointCol,3));let b=document.createElement(`canvas`);b.width=b.height=32;let T=b.getContext(`2d`),E=T.createRadialGradient(16,16,0,16,16,16);E.addColorStop(0,`rgba(255,255,255,1)`),E.addColorStop(.35,`rgba(255,255,255,0.6)`),E.addColorStop(1,`rgba(255,255,255,0)`),T.fillStyle=E,T.fillRect(0,0,32,32),this.points=new a(v,new _({size:9,sizeAttenuation:!1,vertexColors:!0,map:new g(b),transparent:!0,depthWrite:!1,blending:2,fog:!1})),this.points.frustumCulled=!1,this.points.renderOrder=-2,this.group.add(this.points);let D=e?140:260;this.dustBase=new Float32Array(D*3);for(let e=0;e<D*3;e++)this.dustBase[e]=(Math.random()-.5)*700;this.dustPos=new Float32Array(D*6);let O=new i;O.setAttribute(`position`,new c(this.dustPos,3));let k=new Float32Array(D*2);for(let e=0;e<D;e++)k[e*2]=.55,k[e*2+1]=0;O.setAttribute(`alpha`,new c(k,1));let P=new f({vertexShader:`attribute float alpha; varying float vA; void main(){ vA = alpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform float uK; varying float vA; void main(){ gl_FragColor = vec4(vec3(0.7, 0.8, 1.0) * vA * uK, 1.0); }`,uniforms:{uK:{value:0}},transparent:!0,depthWrite:!1,blending:2,fog:!1});this.dust=new m(O,P),this.dust.frustumCulled=!1,this.group.add(this.dust)}update(e,n,r,i,a,o,s,c,l,u){let d=e.find(e=>e.key===`sun`),f=2*Math.tan(i.fov*Math.PI/360)/Math.max(1,u);this.order=e.slice().sort((e,t)=>t.pos.distanceToSquared(n)-e.pos.distanceToSquared(n)),this.order.forEach((e,i)=>{let o=this.meshes.get(e.key),s=this.tmp.copy(e.pos).sub(n),c=s.length(),u=t(c),p=e.r*u;o.position.copy(r).addScaledVector(s,u),o.scale.setScalar(p*I[e.key]),o.renderOrder=-30+i*2;let m=o.material.uniforms;if(o.userData.rad=p,m.uSun.value.copy(d.pos).sub(e.pos).normalize(),m.uFace&&m.uFace.value.copy(e.pos).negate().normalize(),e.key===`saturn`){let e=m.uFace.value;m.uPole.value.set(0,1,0).addScaledVector(e,-e.y).normalize().applyAxisAngle(e,.26).multiplyScalar(Math.cos(.47)).addScaledVector(e,Math.sin(.47)).normalize()}m.uSunI.value=l*3,m.uPix.value=f,m.uTime.value=a;let g=Math.atan2(e.r,Math.max(c,1))/f,_=1-h.smoothstep(g,1.2,4),v=this.tmp.copy(e.pos).sub(n).normalize().multiplyScalar(Math.min(c*u,14e5)).add(r);this.pointPos.set([v.x,v.y,v.z],i*3);let y=L[e.key];this.pointCol.set([y[0]*_,y[1]*_,y[2]*_],i*3)});let p=this.tmp.copy(d.pos).sub(n).normalize();this.stars.material.uniforms.uSun.value.copy(p),this.starPts.material.uniforms.uSun.value.copy(p);let m=Math.min(1,l);this.stars.material.uniforms.uGlare.value=m,this.starPts.material.uniforms.uGlare.value=m,this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.color.needsUpdate=!0;let g=60+90*Math.log10(1+c/300),_=Math.min(60,g*.06),v=this.dustBase,y=this.dustPos;for(let e=0;e<v.length;e+=3){for(let t=0;t<3;t++)v[e+t]-=s.getComponent(t)*g*o,v[e+t]>350?v[e+t]-=700:v[e+t]<-350&&(v[e+t]+=700);let t=e/3*6;y[t]=r.x+v[e],y[t+1]=r.y+v[e+1],y[t+2]=r.z+v[e+2],y[t+3]=y[t]+s.x*_,y[t+4]=y[t+1]+s.y*_,y[t+5]=y[t+2]+s.z*_}this.dust.geometry.attributes.position.needsUpdate=!0,this.dust.material.uniforms.uK.value=h.smoothstep(c,200,3e3)*.28}};export{B as SpaceView,F as makeStarField};