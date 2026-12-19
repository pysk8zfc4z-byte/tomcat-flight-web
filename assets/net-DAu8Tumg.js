import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";import{t}from"./visibleGroup-DZQc9YAo.js";import{$t as n,C as r,Ct as i,D as a,Dt as o,E as s,Et as c,F as l,G as u,H as d,I as f,J as p,K as m,L as h,Lt as g,M as _,Mt as v,Nt as y,Ot as b,P as x,Q as S,Qt as C,T as w,Tt as T,U as ee,W as te,X as E,Xt as D,Y as ne,Yt as re,Z as ie,Zt as O,at as ae,bt as oe,c as se,ct as k,d as ce,dt as A,f as le,ft as ue,g as de,h as fe,ht as j,jt as pe,kt as me,l as he,m as ge,o as _e,ot as ve,p as ye,q as be,u as xe,ut as Se,v as Ce,vt as we,w as M,wt as Te,x as Ee,xt as N,y as De,z as Oe}from"./three-EVobA4pL.js";import{E as ke,k as Ae}from"./stars-Dz3l1wfM.js";function je(e){if(!e.isMesh||e.children.length||!e.castShadow||!e.visible||e.layers.mask!==1||e.customDepthMaterial||e.morphTargetInfluences||e instanceof g||e instanceof ie||e instanceof Ee)return!1;let t=e.material;if(!(t instanceof j)||!t.visible||t.transparent||t.alphaTest||t.displacementMap||t.alphaMap||t.wireframe||t.shadowSide!==null||t.clippingPlanes||t.alphaHash||t.polygonOffset)return!1;let n=e.geometry,r=n.getAttribute(`position`);return!r||!n.index||n.drawRange.start!==0||n.drawRange.count!==1/0||!(r.array instanceof Float32Array)||r.itemSize!==3||(r instanceof S?r.data:r).usage!==35044?!1:e.position.lengthSq()===0&&e.quaternion.w===1&&e.scale.x===1&&e.scale.y===1&&e.scale.z===1&&e.matrixAutoUpdate}function Me(e){let t=0,n=0;for(let r of e)t+=r.geometry.getAttribute(`position`).count,n+=r.geometry.index.count;if(t>=65535)return;let r=new w(new Float32Array(t*3),3),i=new Uint16Array(n),a=0,o=0;for(let t of e){let e=t.geometry.getAttribute(`position`),n=t.geometry.index;for(let t=0;t<e.count;t++)r.setXYZ(a+t,e.getX(t),e.getY(t),e.getZ(t));for(let e=0;e<n.count;e++)i[o++]=a+n.getX(e);a+=e.count}let c=new s;return c.setAttribute(`position`,r),c.setIndex(new w(i,1)),c.computeBoundingSphere(),c}function Ne(e,t,n,r){if(n.length<2)return;let i=r?n.map(e=>e.geometry.id).join(`/`):``,a=r?.get(i)??Me(n);if(!a)return;r?.set(i,a);let o=new A(a,new ue({side:t}));o.name=`ShadowBatch`,o.layers.set(30),o.castShadow=!0,o.matrixAutoUpdate=!1;for(let e of n)e.updateMatrix(),e.matrixAutoUpdate=!1,e.castShadow=!1;e.add(o)}function Pe(e,t,n){let r=[];e.traverse(e=>{e instanceof u&&t.test(e.name)&&r.push(e)});for(let e of r){let t=new Map;for(let n of e.children){if(!(n instanceof A)||!je(n))continue;let e=n.material.side;t.has(e)||t.set(e,[]),t.get(e).push(n)}for(let[r,i]of t)Ne(e,r,i,n)}}function Fe(e){Pe(e,/^(Body|Pilot|Gear(Nose|L|R)|WingOut[LR]|Door[MNO][LR]|Flap[LR]|Slat[IO][LR]|Ail[LR]|Spoiler[LR]|Stab[LR]|Rud[LR]|Stores|Hook)$/)}var Ie=class{hold=2;frames=0;elapsed=0;slow=0;reset(e=2){this.hold=e,this.frames=this.elapsed=this.slow=0}step(e){return e>0?e>.5?(this.reset(1),!1):this.hold>0?(this.hold-=e,!1):(this.elapsed+=Math.min(e,.15),this.frames++,this.elapsed<3||(this.slow=this.frames+1e-8<38*this.elapsed?this.slow+1:0,this.frames=this.elapsed=0,this.slow<2)?!1:(this.reset(3),!0)):!1}},P={x0:-175e3,x1:175e3,z0:-385e3,z1:-36e3};function Le(e,t,n){let r=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n,982451653)|0;return r=Math.imul(r^r>>>13,0x4bf19f61),((r^r>>>16)>>>0)/0xffffffff}function Re(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*(3-2*a),c=o*o*(3-2*o),l=Le(r,i,n),u=Le(r+1,i,n),d=Le(r,i+1,n),f=Le(r+1,i+1,n);return l+(u-l)*s+(d-l)*c+(l-u-d+f)*s*c}function ze(e,t,n,r){let i=0,a=.5,o=1,s=0;for(let c=0;c<r;c++)i+=a*Re(e*o,t*o,n+c*17),s+=a,a*=.5,o*=2.03;return i/s}function Be(e,t,n,r){let i=0,a=.5,o=1,s=1,c=0;for(let l=0;l<r;l++){let r=1-Math.abs(Re(e*o,t*o,n+l*31)*2-1);r*=r,r*=s,s=Math.min(1,Math.max(0,r*1.7)),i+=r*a,c+=a,a*=.5,o*=2.1}return i/c}var Ve=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function He(e,t){let n=-50+9*Math.sin(e/37+.4)+5*Math.sin(e/13+1.3),r=1-e/150*(e/150)-(t+215)/172*((t+215)/172),i=Math.min((n-t)/28,r*1.5),a=ze(e/70,t/70,101,4)-.5,o=ze(e/17,t/17,202,4)-.5;return i+a*2.3+o*.75}function F(e,t){if(e<P.x0||e>P.x1||t<P.z0||t>P.z1)return{h:-300,land:-5,mtn:0,river:0};let n=e/1e3,r=t/1e3,i=He(n,r);if(i<=0)return{h:Math.max(i*320,-300)-2,land:i,mtn:0,river:0};let a=Ve(0,.3,i),o=Ve(.46,.64,ze(n/85,r/85,303,4)+Math.min(i,3)*.04)*Ve(.3,.9,i),s=Be(n/24,r/24,404,5),c=ze(n/6,r/6,505,4),l=Ve(1,3,i)*ze(n/30,r/30,707,3),u=-2+Math.min(i,2)*28+a*(25+190*c*c)+l*260+o*(s**1.4*3600+150),d=Math.abs(ze(n/46,r/46,606,3)*2-1),f=(1-Ve(0,.07,d))*(1-o*.75),p=(1-Ve(.004,.011,d))*(1-Ve(.3,.8,o))*Ve(.04,.12,i);return u+=(Math.min(u,4+Math.min(i,2)*40)-u)*f,{h:u,land:i,mtn:o,river:p}}function Ue(e,t){return F(e,t).h}var We=`
  float cHash(int ix, int iy, int s){
    uint h = uint(ix) * 374761393u + uint(iy) * 668265263u + uint(s) * 982451653u;
    h = (h ^ (h >> 13u)) * 1274126177u;
    h = h ^ (h >> 16u);
    return float(h) / 4294967295.0;
  }
  float cNoise(vec2 p, int s){
    vec2 i = floor(p); vec2 f = p - i;
    vec2 w = f * f * (3.0 - 2.0 * f);
    int xi = int(i.x), yi = int(i.y);
    float a = cHash(xi, yi, s), b = cHash(xi + 1, yi, s), c = cHash(xi, yi + 1, s), d = cHash(xi + 1, yi + 1, s);
    return a + (b - a) * w.x + (c - a) * w.y + (a - b - c + d) * w.x * w.y;
  }
  float cFbm(vec2 p, int s, int oct){
    float f = 0.0, a = 0.5, fr = 1.0, tot = 0.0;
    for (int i = 0; i < 6; i++) { if (i >= oct) break; f += a * cNoise(p * fr, s + i * 17); tot += a; a *= 0.5; fr *= 2.03; }
    return f / tot;
  }
  float cRidged(vec2 p, int s, int oct){
    float f = 0.0, a = 0.5, fr = 1.0, w = 1.0, tot = 0.0;
    for (int i = 0; i < 6; i++) {
      if (i >= oct) break;
      float n = 1.0 - abs(cNoise(p * fr, s + i * 31) * 2.0 - 1.0);
      n *= n; n *= w;
      w = clamp(n * 1.7, 0.0, 1.0);
      f += n * a; tot += a; a *= 0.5; fr *= 2.1;
    }
    return f / tot;
  }
  float cLand(vec2 uv){
    float coast = -50.0 + 9.0 * sin(uv.x / 37.0 + 0.4) + 5.0 * sin(uv.x / 13.0 + 1.3);
    float e = 1.0 - (uv.x / 150.0) * (uv.x / 150.0) - ((uv.y + 215.0) / 172.0) * ((uv.y + 215.0) / 172.0);
    float b = min((coast - uv.y) / 28.0, e * 1.5);
    float n1 = cFbm(uv / 70.0, 101, 4) - 0.5;
    float n2 = cFbm(uv / 17.0, 202, 4) - 0.5;
    return b + n1 * 2.3 + n2 * 0.75;
  }
  // x = 高さ（m）、y = 陸らしさ、z = 山、w = 川
  vec4 contSample(vec2 xz){
    if (xz.x < ${P.x0.toFixed(1)} || xz.x > ${P.x1.toFixed(1)} || xz.y < ${P.z0.toFixed(1)} || xz.y > ${P.z1.toFixed(1)}) return vec4(-300.0, -5.0, 0.0, 0.0);
    vec2 uv = xz / 1000.0;
    float m = cLand(uv);
    if (m <= 0.0) return vec4(max(m * 320.0, -300.0) - 2.0, m, 0.0, 0.0);
    float coastRise = smoothstep(0.0, 0.3, m);
    float mtn = smoothstep(0.46, 0.64, cFbm(uv / 85.0, 303, 4) + min(m, 3.0) * 0.04) * smoothstep(0.3, 0.9, m);
    float r = cRidged(uv / 24.0, 404, 5);
    float hills = cFbm(uv / 6.0, 505, 4);
    float plateau = smoothstep(1.0, 3.0, m) * cFbm(uv / 30.0, 707, 3);
    float h = -2.0 + min(m, 2.0) * 28.0 + coastRise * (25.0 + 190.0 * hills * hills) + plateau * 260.0 + mtn * (pow(r, 1.4) * 3600.0 + 150.0);
    float rv = abs(cFbm(uv / 46.0, 606, 3) * 2.0 - 1.0);
    float valley = (1.0 - smoothstep(0.0, 0.07, rv)) * (1.0 - mtn * 0.75);
    float river = (1.0 - smoothstep(0.004, 0.011, rv)) * (1.0 - smoothstep(0.3, 0.8, mtn)) * smoothstep(0.04, 0.12, m);
    h = h + (min(h, 4.0 + min(m, 2.0) * 40.0) - h) * valley;
    return vec4(h, m, mtn, river);
  }

  // ---- 3 点まとめて（2026-12-04 重さの見直し）。地面の法線は p・p+(ce,0)・p+(0,ce) の 3 点の高さから出すので、
  // 上の contSample を 3 回呼ぶのと同じ式を 3 点ぶん並べて計算する。近い 3 点はたいてい同じ格子の升に入るので、
  // 升の角の乱数（cHash）を使い回す（同じ整数から同じ乱数が出るので値は変わらない）。重さの大半は cHash だった
  float cLerpN(float a, float b, float c, float d, vec2 p){
    vec2 f = p - floor(p);
    vec2 w = f * f * (3.0 - 2.0 * f);
    return a + (b - a) * w.x + (c - a) * w.y + (a - b - c + d) * w.x * w.y;
  }
  vec3 cNoise3(vec2 p0, vec2 p1, vec2 p2, int s){
    ivec2 i0 = ivec2(floor(p0)), i1 = ivec2(floor(p1)), i2 = ivec2(floor(p2));
    float a = cHash(i0.x, i0.y, s), b = cHash(i0.x + 1, i0.y, s), c = cHash(i0.x, i0.y + 1, s), d = cHash(i0.x + 1, i0.y + 1, s);
    // p1 は x だけ先（同じ升か、右の升）
    float a1 = a, b1 = b, c1 = c, d1 = d;
    if (i1 != i0) {
      if (i1 == i0 + ivec2(1, 0)) { a1 = b; c1 = d; }
      else { a1 = cHash(i1.x, i1.y, s); c1 = cHash(i1.x, i1.y + 1, s); }
      b1 = cHash(i1.x + 1, i1.y, s); d1 = cHash(i1.x + 1, i1.y + 1, s);
    }
    // p2 は z だけ先（同じ升か、下の升）
    float a2 = a, b2 = b, c2 = c, d2 = d;
    if (i2 != i0) {
      if (i2 == i0 + ivec2(0, 1)) { a2 = c; b2 = d; }
      else { a2 = cHash(i2.x, i2.y, s); b2 = cHash(i2.x + 1, i2.y, s); }
      c2 = cHash(i2.x, i2.y + 1, s); d2 = cHash(i2.x + 1, i2.y + 1, s);
    }
    return vec3(cLerpN(a, b, c, d, p0), cLerpN(a1, b1, c1, d1, p1), cLerpN(a2, b2, c2, d2, p2));
  }
  vec3 cFbm3(vec2 p0, vec2 p1, vec2 p2, int s, int oct){
    vec3 f = vec3(0.0); float a = 0.5, fr = 1.0, tot = 0.0;
    for (int i = 0; i < 6; i++) { if (i >= oct) break; f += a * cNoise3(p0 * fr, p1 * fr, p2 * fr, s + i * 17); tot += a; a *= 0.5; fr *= 2.03; }
    return f / tot;
  }
  vec3 cRidged3(vec2 p0, vec2 p1, vec2 p2, int s, int oct){
    vec3 f = vec3(0.0), w = vec3(1.0); float a = 0.5, fr = 1.0, tot = 0.0;
    for (int i = 0; i < 6; i++) {
      if (i >= oct) break;
      vec3 n = 1.0 - abs(cNoise3(p0 * fr, p1 * fr, p2 * fr, s + i * 31) * 2.0 - 1.0);
      n *= n; n *= w;
      w = clamp(n * 1.7, 0.0, 1.0);
      f += n * a; tot += a; a *= 0.5; fr *= 2.1;
    }
    return f / tot;
  }
  /** contSample(xz) を返し、hx・hz に contSample(xz+(ce,0)).x・contSample(xz+(0,ce)).x を入れる */
  vec4 contSample3(vec2 xz, float ce, out float hx, out float hz){
    vec2 x1 = xz + vec2(ce, 0.0), x2 = xz + vec2(0.0, ce);
    vec3 X = vec3(xz.x, x1.x, x2.x), Z = vec3(xz.y, x1.y, x2.y);
    bvec3 outside = bvec3(
      xz.x < ${P.x0.toFixed(1)} || xz.x > ${P.x1.toFixed(1)} || xz.y < ${P.z0.toFixed(1)} || xz.y > ${P.z1.toFixed(1)},
      x1.x < ${P.x0.toFixed(1)} || x1.x > ${P.x1.toFixed(1)} || x1.y < ${P.z0.toFixed(1)} || x1.y > ${P.z1.toFixed(1)},
      x2.x < ${P.x0.toFixed(1)} || x2.x > ${P.x1.toFixed(1)} || x2.y < ${P.z0.toFixed(1)} || x2.y > ${P.z1.toFixed(1)});
    if (all(outside)) { hx = -300.0; hz = -300.0; return vec4(-300.0, -5.0, 0.0, 0.0); }
    vec2 u0 = xz / 1000.0, u1 = x1 / 1000.0, u2 = x2 / 1000.0;
    vec3 U = X / 1000.0, V = Z / 1000.0;
    // cLand
    vec3 coast = -50.0 + 9.0 * sin(U / 37.0 + 0.4) + 5.0 * sin(U / 13.0 + 1.3);
    vec3 e = 1.0 - (U / 150.0) * (U / 150.0) - ((V + 215.0) / 172.0) * ((V + 215.0) / 172.0);
    vec3 bb = min((coast - V) / 28.0, e * 1.5);
    vec3 n1 = cFbm3(u0 / 70.0, u1 / 70.0, u2 / 70.0, 101, 4) - 0.5;
    vec3 n2 = cFbm3(u0 / 17.0, u1 / 17.0, u2 / 17.0, 202, 4) - 0.5;
    vec3 m = bb + n1 * 2.3 + n2 * 0.75;
    vec3 sea = max(m * 320.0, -300.0) - 2.0;
    bvec3 land = bvec3(!outside.x && m.x > 0.0, !outside.y && m.y > 0.0, !outside.z && m.z > 0.0);
    vec3 h = sea;
    float mtn0 = 0.0, river0 = 0.0;
    if (any(land)) {
      vec3 coastRise = smoothstep(0.0, 0.3, m);
      vec3 mtn = smoothstep(0.46, 0.64, cFbm3(u0 / 85.0, u1 / 85.0, u2 / 85.0, 303, 4) + min(m, 3.0) * 0.04) * smoothstep(0.3, 0.9, m);
      vec3 r = cRidged3(u0 / 24.0, u1 / 24.0, u2 / 24.0, 404, 5);
      vec3 hills = cFbm3(u0 / 6.0, u1 / 6.0, u2 / 6.0, 505, 4);
      vec3 plateau = smoothstep(1.0, 3.0, m) * cFbm3(u0 / 30.0, u1 / 30.0, u2 / 30.0, 707, 3);
      vec3 hl = -2.0 + min(m, 2.0) * 28.0 + coastRise * (25.0 + 190.0 * hills * hills) + plateau * 260.0 + mtn * (pow(r, vec3(1.4)) * 3600.0 + 150.0);
      vec3 rv = abs(cFbm3(u0 / 46.0, u1 / 46.0, u2 / 46.0, 606, 3) * 2.0 - 1.0);
      vec3 valley = (1.0 - smoothstep(0.0, 0.07, rv)) * (1.0 - mtn * 0.75);
      hl = hl + (min(hl, 4.0 + min(m, 2.0) * 40.0) - hl) * valley;
      h = mix(sea, hl, land);
      if (land.x) { mtn0 = mtn.x; river0 = (1.0 - smoothstep(0.004, 0.011, rv.x)) * (1.0 - smoothstep(0.3, 0.8, mtn.x)) * smoothstep(0.04, 0.12, m.x); }
    }
    h = mix(h, vec3(-300.0), outside);
    hx = h.y; hz = h.z;
    return outside.x ? vec4(-300.0, -5.0, 0.0, 0.0) : vec4(h.x, m.x, mtn0, river0);
  }
`;function Ge(e,t,n){let r=e*374761393+t*668265263+n*982451653|0;return r=Math.imul(r^r>>>13,0x4bf19f61),((r^r>>>16)>>>0)/0xffffffff}function Ke(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*(3-2*a),c=o*o*(3-2*o),l=Ge(r,i,n),u=Ge(r+1,i,n),d=Ge(r,i+1,n),f=Ge(r+1,i+1,n);return l+(u-l)*s+(d-l)*c+(l-u-d+f)*s*c}function I(e,t,n,r=5){let i=0,a=.5,o=1;for(let s=0;s<r;s++)i+=a*Ke(e*o,t*o,n+s*17),a*=.5,o*=2.03;return i}var qe=Math.PI/180,L={name:`松島基地`,x:13e3,z:3500,hdg:238,len:2700,wid:45,shoulder:7.5,overrun:150,yStart:1.2,yEnd:2.1,papiStart:239,papiEnd:268,papiDeg:3,papiOff:15.5,twyT:190,twyW:23,numEnd:`07`,numStart:`25`},Je=Math.sin(L.hdg*qe),Ye=Math.cos(L.hdg*qe),Xe=Math.sin((L.hdg+90)*qe),Ze=Math.cos((L.hdg+90)*qe),Qe={x:Je,z:-Ye},$e=Math.atan2(-Je,Ye),R=L.len/2;function et(e,t,n={s:0,t:0}){let r=e-L.x,i=L.z-t;return n.s=r*Je+i*Ye,n.t=r*Xe+i*Ze,n}function z(e,t,n={x:0,z:0}){return n.x=L.x+e*Je+t*Xe,n.z=L.z-(e*Ye+t*Ze),n}function tt(e){let t=Math.min(1,Math.max(0,(e+R)/L.len));return L.yStart+(L.yEnd-L.yStart)*t}var B=e=>tt(e),V=(()=>{let e=-692.5,t=472.5,n=Math.hypot(209,1465),r=209/n,i=1465/n;return{a:{s:e+r*750,t:t+i*750},b:{s:e-r*750,t:t-i*750},us:r,ut:i,len:1500,wid:45,numA:`15`,numB:`33`}})();function nt(e,t){let n=e-V.b.s,r=t-V.b.t;return{u:n*V.us+r*V.ut,v:n*V.ut-r*V.us}}function rt(e,t){let n=et(e,t,mt);if(Math.abs(n.t)<=L.wid/2+L.shoulder&&Math.abs(n.s)<=R+L.overrun)return!0;let r=nt(n.s,n.t);return r.u>=0&&r.u<=V.len&&Math.abs(r.v)<=V.wid/2}var it={s:-R+50,slots:[[-9,10],[9,10],[-17,20],[17,20]]},at=[[-3400,-2250],[-2e3,-1700],[-800,-1250],[500,-850],[1800,-520],[3200,-250],[4600,-80],[6e3,0]],ot=[...at,[6400,900],[6600,2600],[6200,4400],[5200,5800],[3400,6600],[1e3,6900],[-1500,6800],[-3800,6200],[-5600,4900],[-6500,3e3],[-6700,900],[-6600,-1200],[-6400,-3200],[-5600,-4600],[-4300,-5e3],[-3300,-4300],[-3e3,-3200]],st=[[-3400,-2250],[-3480,-1200],[-3700,0],[-3600,1500],[-3900,3e3],[-4100,4500],[-4400,6e3]],ct=e=>(140-60*Math.min(1,e/.4))*(1-.8*H(.85,1,e)),lt=[[4300,-80],[4250,900],[4050,2100],[4150,3300],[3900,4600]],ut=Math.max(...ot.map(([e,t])=>Math.hypot(e,t)))+400;function dt(e,t){return Math.abs(e-L.x)<ut&&Math.abs(t-L.z)<ut}function ft(e,t,n,r){let i=1/0,a=0,o=0,s=0,c=0;for(let e=1;e<n.length;e++)c+=Math.hypot(n[e][0]-n[e-1][0],n[e][1]-n[e-1][1]);for(let r=1;r<n.length;r++){let[l,u]=n[r-1],[d,f]=n[r],p=d-l,m=f-u,h=p*p+m*m,g=Math.sqrt(h),_=Math.min(1,Math.max(0,((e-l)*p+(t-u)*m)/h)),v=Math.hypot(e-l-p*_,t-u-m*_);v<i&&(i=v,a=(s+_*g)/c,o=r),s+=g}return r.d=i,r.u=a,r.i=o,r}function pt(e,t,n){let r=!1,i=1/0;for(let a=0,o=n.length-1;a<n.length;o=a++){let[s,c]=n[a],[l,u]=n[o];c>t!=u>t&&e<(l-s)*(t-c)/(u-c)+s&&(r=!r);let d=s-l,f=c-u,p=d*d+f*f,m=Math.min(1,Math.max(0,((e-l)*d+(t-u)*f)/p));i=Math.min(i,Math.hypot(e-l-d*m,t-u-f*m))}return r?i:-i}var H=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},mt={s:0,t:0},ht={d:0,u:0,i:0};function gt(e,t){let n=(n,r,i,a)=>{let o=Math.max(n-e,0,e-r),s=Math.max(i-t,0,t-a);return Math.hypot(o,s)},r=nt(e,t),i=Math.hypot(Math.max(-60-r.u,0,r.u-V.len-60),Math.max(0,Math.abs(r.v)-100));return 1-H(0,220,Math.min(n(-R-300,R+300,-225,225),n(-600,720,150,700),n(-1230,-1120,-510,-390),i))}function _t(e,t){let n=(n,r,i,a)=>1-H(.7,1,Math.hypot((e-n)/i,(t-r)/a)),r=I(e/260,t/260,77,3),i=Math.max(n(200,2350,1500,850),n(2900,1700,650,520),n(4900,800,520,420),n(-4500,-1500,520,380),n(-1900,4300,700,500));return i*H(.32,.5,r+i*.25)}function vt(e,t){let n=(n,r,i)=>Math.max(0,1-Math.hypot(e-n,t-r)/i),r=1-Math.abs(I(e/1300,t/1300,61)*2-1),i=n(-5200,-3500,1900)**1.3*125,a=n(-2600,6200,1500)**1.4*95,o=n(4700,5e3,1600)**1.4*120;return(i+a+o)*(.55+.6*r)}var yt={h:0,coast:0,shore:0,river:0,town:0,plateau:0,hill:0};function bt(e,t,n=yt){let r=e-L.x,i=L.z-t,a=(I(r/900,i/900,41,3)-.5)*2,o=ft(r,i,at,ht).d,s=1-H(300,1500,o),c=pt(r,i,ot)+a*(20*s+140*(1-s));n.coast=c,n.shore=o;let l;if(n.hill=0,c<0)l=-Math.min(30,.8+-c*.03+c*c*12e-6);else{let e=.3+Math.min(c,60)*.03,t=H(50,300,c)*(1.9+Math.min(c,6e3)*5e-4+.9*(I(r/1500,i/1500,47,3)-.5)),a=s*H(25,70,c)*(1-H(130,220,c))*(2.2+1.8*I(r/200,i/200,52,3));l=e+Math.max(a,t),n.hill=vt(r,i)*H(100,600,c),l+=n.hill}n.river=0;let u=(e,t,a)=>{let o=ft(r,i,e,ht),s=t(o.u);if(n.river=Math.max(n.river,1-H(s*.85,s,o.d)),o.d<s+80){let e=-3.5*(1-(o.d/s)**2);if(o.d<s)l=Math.min(l,e);else{let e=1-H(8,80,o.d-s);l=Math.max(l,a*e)}}};u(st,ct,5),u(lt,()=>22,3);let d=et(e,t,mt),f=gt(d.s,d.t);if(c>0&&r>-3300&&r<4300&&f<.01){let e=Math.abs(c-240);e<13&&(l=Math.min(l,-2.5*(1-(e/13)**2)),n.river=Math.max(n.river,1-H(10,13,e)))}return n.town=c>80?_t(r,i)*(1-n.river):0,n.town>0&&l>0&&(l+=(Math.max(2.4,Math.min(l,8))-l)*n.town*.7),n.plateau=f,f>0&&(l+=(B(d.s)-l)*f),n.h=l,n}function xt(e,t){return dt(e,t)?bt(e,t).h:-40}var St=[{kind:`hangar`,s:-480,t:470,w:76,d:64,h:19,name:`ブルーインパルスの格納庫`},{kind:`hangar`,s:-380,t:470,w:76,d:64,h:19},{kind:`hangar`,s:-170,t:470,w:82,d:66,h:21},{kind:`hangar`,s:-65,t:470,w:82,d:66,h:21},{kind:`hangar`,s:150,t:465,w:72,d:58,h:17},{kind:`ops`,s:290,t:440,w:90,d:26,h:11,name:`運航の建物`},{kind:`fire`,s:470,t:262,w:40,d:24,h:9,name:`消防`},{kind:`tower`,s:600,t:400,w:9,d:9,h:33,name:`管制塔`},{kind:`block`,s:-230,t:610,w:70,d:18,h:13},{kind:`block`,s:-90,t:640,w:70,d:18,h:13},{kind:`block`,s:60,t:610,w:60,d:18,h:10},{kind:`block`,s:430,t:620,w:60,d:20,h:12},{kind:`tank`,s:-520,t:640,w:16,d:16,h:10},{kind:`tank`,s:-490,t:660,w:16,d:16,h:10},{kind:`tank`,s:-1178,t:-452,w:7,d:7,h:9,name:`TACAN`}],Ct={s:-1550,t:955,h:18};function wt(e,t,n){if(n>60||!dt(e,t))return!1;let r=et(e,t,mt);if(Math.abs(r.t)<200&&Math.abs(r.s)<R+400)return!1;for(let e of St)if(Math.abs(r.s-e.s)<e.w/2&&Math.abs(r.t-e.t)<e.d/2&&n<B(e.s)+e.h)return!0;return Math.abs(r.s-Ct.s)<2.5&&Math.abs(r.t-Ct.t)<2.5&&n<xt(e,t)+Ct.h}function Tt(){return{x:L.x+2e3,y:650,z:L.z+2300}}function Et(e){return()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Dt(e){let t=[],n=Et(1701);for(let r=0;r<e*8&&t.length<e;r++){let e=-5100+n()*10600,r=-2100+n()*7300,i=L.x+e,a=L.z-r,o=bt(i,a);if(o.h<1||o.plateau>.02||o.river>.01||n()>o.town)continue;let s=.35+.4*I(e/1200,r/1200,5,2);t.push({x:i,y:o.h,z:a,r:s+(n()<.5?0:Math.PI/2),k:n()})}return t}function Ot(e,t=5200){let n=[],r=Et(907);for(let i=0;i<e*10&&n.length<e;i++){let e=r()*Math.PI*2,i=Math.sqrt(r())*t,a=L.x+Math.cos(e)*i,o=L.z+Math.sin(e)*i,s=bt(a,o);if(s.h<1||s.plateau>.05||s.town>.1||s.river>.01)continue;let c=kt(a,o,s);r()>c||n.push({x:a,y:s.h,z:o,r:r()*Math.PI*2,k:r()})}return n}function kt(e,t,n){let r=e-L.x,i=L.z-t,a=n.shore<900?H(45,90,n.coast)*(1-H(200,228,n.coast)):0,o=H(20,55,n.hill)*H(.35,.55,I(r/500,i/500,13,3)),s=.5*H(.66,.72,I(r/260,i/260,17,3));return Math.max(a*.85,o,s)}function At(e){let t=Et(3301);return Dt(Math.round(e*1.6)).filter(()=>t()<.62).slice(0,e).map(e=>({x:e.x,y:e.y+6,z:e.z,c:t()<.6?0:t()<.85?1:2,s:.8+t()*.6}))}var jt=[{x:6e3,z:-9e3,r:3200,h:900,seed:1},{x:-7e3,z:-14e3,r:2600,h:650,seed:2},{x:1500,z:-22e3,r:4200,h:1300,seed:3},{x:-12e3,z:-3e3,r:2e3,h:420,seed:4},{x:14e3,z:-19e3,r:2400,h:700,seed:5}],Mt=[{x:31e3,z:-13e3,r:3e3,h:1500,seed:6,kind:`volcano`,name:`火山島`},{x:-3e4,z:-23e3,r:3400,h:12,seed:7,kind:`atoll`,name:`環礁`},{x:25e3,z:12e3,r:1900,h:420,seed:8,kind:`rocks`,name:`岩の島`},{x:-27e3,z:5e3,r:4e3,h:680,seed:9,kind:`long`,ang:.5,name:`細長い島`},{x:-1e4,z:29e3,r:2200,h:380,seed:10,kind:`mesa`,name:`台地の島`}],Nt=[...jt,...Mt],U=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},Pt=new Map;function Ft(e){let t=Pt.get(e);if(!t){t=[];for(let n=0;n<9;n++){let r=Ge(n,1,e.seed)*Math.PI*2,i=(n===0?0:.25+.6*Ge(n,2,e.seed))*e.r;t.push({x:e.x+Math.cos(r)*i,z:e.z+Math.sin(r)*i,s:n===0?300:70+150*Ge(n,3,e.seed),h:e.h*(n===0?1:.3+.6*Ge(n,4,e.seed))})}Pt.set(e,t)}return t}function It(e,t,n,r){let i=I(t/1400,n/1400,e.seed),a=I(t/260,n/260,e.seed+70,4),o=-40*U(.85,1.2,r)-6*(1-U(.85,1.2,r));switch(e.kind){case`volcano`:{let s=Math.atan2(n-e.z,t-e.x),c=.92+.16*i,l=.11,u=Math.max(0,1-r*c),d=r<l?(1-l*c)**1.9*e.h*1.05-e.h*.2*(1-(r/l)**2):u**1.9*e.h*1.05,f=1-Math.abs(I(Math.cos(s)*3+r*1.2+9,Math.sin(s)*3+r*1.2+9,e.seed+5,4)*2-1);return d*=1-.16*f**3*U(.13,.4,r)-.05*(.5+.5*Math.sin(s*17+i*9))*U(.15,.6,r),d+=(a-.5)*40*u,u>0?Math.max(o,d-8*(1-u)):o}case`atoll`:{let o=Math.atan2(n-e.z,t-e.x),s=.78+.05*(i-.5),c=.045+.03*a,l=U(.4,.52,I(Math.cos(o)*2.2+5,Math.sin(o)*2.2+5,e.seed+3,3)),u=Math.max(0,1-Math.abs(r-s)/c),d=Math.max(0,1-Math.abs(r-s)/(c*3)),f=r<s?-4-6*i*U(s*.9,.2,r):-2-38*U(s,s+.25,r);if(r>1.25)return-40;let p=u*l;return p>.05?1+p*e.h*(.7+.5*a):d>0?Math.max(f,-1.5+d*.5-(1-d)*6):f}case`rocks`:{let r=o,i=I(t/140,n/140,e.seed+11,3);for(let o of Ft(e)){let e=Math.hypot(t-o.x,n-o.z)/o.s*(1+.45*(i-.5));if(e>1.6)continue;let s=e<1?U(1,.86,e)*(1-.62*e**1.3):0;r=Math.max(r,s*o.h*(.75+.5*a)-14*U(.95,1.6,e)-2)}return r}case`long`:{let r=Math.cos(e.ang??0),a=Math.sin(e.ang??0),o=((t-e.x)*r+(n-e.z)*a)/e.r,s=(-(t-e.x)*a+(n-e.z)*r)/(e.r*.32),c=.7*Math.sin(o*2.2+e.seed),l=Math.hypot(o,s-c);if(l>1.25)return-40;let u=Math.max(0,1-l*(.8+.45*i)),d=1-Math.abs(I(t/1800,n/1800,e.seed+50)*2-1);return u**1.3*(.5*i+.7*d)*e.h*1.4-40*(1-u)-8}case`mesa`:{let s=Math.atan2(n-e.z,t-e.x),c=r*(1+.35*(I(Math.cos(s)*1.6+3,Math.sin(s)*1.6+3,e.seed+2,3)-.5))+.1*(i-.5),l=U(.62,.5,c),u=Math.max(0,1-c/.95),d=l*e.h*(.93+.1*a)+u**1.4*e.h*.22;return u>0?d-8*(1-u):o}}return-40}function W(e,t,n){let r=(t-e.x)/e.r,i=(n-e.z)/e.r,a=Math.hypot(r,i);if(e.kind===`long`)return It(e,t,n,a);if(a>1.25)return-40;if(e.kind)return It(e,t,n,a);let o=I(t/1400,n/1400,e.seed),s=1-Math.abs(I(t/2600,n/2600,e.seed+50)*2-1),c=Math.max(0,1-a*(.75+.5*o));return c**1.6*(.55*o+.65*s)*e.h*1.4-40*(1-c)-8}function Lt(e,t){return e===`low`?120:t?150:220}function Rt(e,t,n,r){let i=e.r*2.6,a=i/r,o=e.x-i/2,s=e.z-i/2,c=(t-o)/a,l=(n-s)/a;if(c<0||l<0||c>=r||l>=r)return W(e,t,n);let u=Math.floor(c),d=Math.floor(l),f=c-u,p=l-d,m=(t,n)=>W(e,o+t*a,s+n*a);if(f+p<=1){let e=m(u,d);return e+(m(u+1,d)-e)*f+(m(u,d+1)-e)*p}let h=m(u+1,d+1);return h+(m(u,d+1)-h)*(1-f)+(m(u+1,d)-h)*(1-p)}function zt(e,t){let n=-40;t<P.z1&&t>P.z0&&e>P.x0&&e<P.x1&&(n=Math.max(n,Ue(e,t)));for(let r of Nt)Math.abs(e-r.x)>r.r*1.3||Math.abs(t-r.z)>r.r*1.3||(n=Math.max(n,W(r,e,t)));return dt(e,t)&&(n=Math.max(n,xt(e,t))),n}var Bt={value:null},Vt={value:0},Ht={value:.5};function Ut(e,t){return`
  float clHash(vec2 p){ p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
  float clNoise(vec2 x){
    vec2 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(clHash(i), clHash(i + vec2(1, 0)), f.x), mix(clHash(i + vec2(0, 1)), clHash(i + vec2(1, 1)), f.x), f.y);
  }
  float clFbm(vec2 p){
    float a = 0.5, s = ${t};
    for (int i = 0; i < ${e}; i++){ s += a * clNoise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.1; a *= 0.5; }
    return s;
  }
`}var Wt=Ut(`OCT`,`0.0`),Gt=`
  float cirrusDensity(vec2 xz, float amount) {
    // 風の向きに長いすじ（斜めの向きに 6 倍伸ばす）
    vec2 w = mat2(0.8, 0.6, -0.6, 0.8) * xz;
    vec2 p = vec2(w.x / 14000.0, w.y / 2300.0);
    float n = clFbm(p + clNoise(w / 30000.0) * 2.0);
    return smoothstep(0.55, 0.82, n + (amount - 0.5) * 0.3);
  }
`,Kt=`
  uniform sampler2D cloudMap;
  uniform vec3 cloudBounds;
  uniform float shadeStrength, cirrusCover;
  ${Ut(`3`,`0.046875`)}
  ${Gt}
  float skyShadow(vec3 pos, vec3 sun, float dist) {
    if (shadeStrength <= 0.0 || pos.y >= 9500.0 || dist >= 52000.0) return 0.0;
    vec2 slope = sun.xz / max(0.2, sun.y);
    vec2 sea = pos.xz - slope * max(0.0, pos.y);
    vec2 uv = (sea - cloudBounds.xy) / cloudBounds.z;
    float shade = 0.0;
    if (pos.y < 4096.0 && all(greaterThan(uv, vec2(0.0))) && all(lessThan(uv, vec2(1.0)))) {
      vec2 rg = textureLod(cloudMap, uv, 0.0).rg;
      float h = 4096.0 * rg.g / max(rg.r, 1.0 / 255.0);
      shade = rg.r * (1.0 - smoothstep(max(0.0, h - 420.0), h + 360.0, pos.y));
    }
    // 大陸の奥は積雲マップの外。太陽の方へ視線を延ばし、上空の巻雲を参照。
    float land = smoothstep(40000.0, 55000.0, -sea.y);
    if (land > 0.0) {
      float high = cirrusDensity(sea + slope * 9500.0, cirrusCover);
      high *= 0.68 * land * (1.0 - smoothstep(8750.0, 9500.0, pos.y));
      shade += (1.0 - shade) * high;
    }
    return shade * shadeStrength * (1.0 - smoothstep(30000.0, 52000.0, dist));
  }
`;function qt(e,t,n){e.fragmentShader.includes(`#include <lights_fragment_end>`)&&(Object.assign(e.uniforms,{shadeStrength:Vt,cloudMap:Bt,cloudBounds:{value:n},cirrusCover:Ht,cloudSun:t}),e.vertexShader=`varying vec3 vShadePos;
`+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
      vShadePos = cameraPosition + (vec4(mvPosition.xyz, 0.0) * viewMatrix).xyz;`),e.fragmentShader=Kt+`
    uniform vec3 cloudSun;
    varying vec3 vShadePos;
  `+e.fragmentShader.replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
    if (shadeStrength > 0.0) {
      float blocked = skyShadow(vShadePos, cloudSun, length(vViewPosition));
      reflectedLight.directDiffuse *= 1.0 - blocked;
      reflectedLight.directSpecular *= 1.0 - blocked;
      reflectedLight.indirectDiffuse *= 1.0 - blocked * vec3(0.22, 0.15, 0.045);
    }`))}var Jt={day:{label:`昼`,sunElev:40,sunAz:208,turbidity:3.6,rayleigh:1.35,mie:.0026,mieG:.87,highClouds:.3,cumulus:.85,exposure:.66,sunColor:[1,.95,.86],sunIntensity:3.3,hemiSky:0xbfd8ff,hemiGround:3820117,hemiIntensity:1.05,envIntensity:.55,fogDensity:3e-5,fogColor:0xa9c3d8,cloudLit:[2,1.97,1.92],cloudShade:[.98,1.08,1.3],waterDeep:[.014,.075,.13],waterScatter:[.03,.3,.3],foam:.55,bloom:.08,saturation:1.08,contrast:1.06,shadowTint:[.96,1,1.06],lightTint:[1.03,1.01,.97],lights:.15},morning:{label:`朝`,sunElev:13,sunAz:128,turbidity:5,rayleigh:.85,mie:.0032,mieG:.89,highClouds:.42,cumulus:.5,exposure:.74,sunColor:[1,.8,.62],sunIntensity:2.7,hemiSky:0xc9d6ee,hemiGround:4869976,hemiIntensity:1.45,envIntensity:.62,fogDensity:52e-6,fogColor:0xcdd3d6,cloudLit:[2,1.66,1.3],cloudShade:[.9,.95,1.12],waterDeep:[.02,.07,.11],waterScatter:[.06,.26,.26],foam:.4,bloom:.4,saturation:1,contrast:1.02,shadowTint:[.97,1,1.05],lightTint:[1.05,1,.94],lights:.5},evening:{label:`夕焼け`,sunElev:5.5,sunAz:232,turbidity:5.5,rayleigh:2.4,mie:.003,mieG:.86,highClouds:.46,cumulus:.6,exposure:.78,sunColor:[1,.56,.3],sunIntensity:2.9,hemiSky:0xa29ad0,hemiGround:4864576,hemiIntensity:1.7,envIntensity:.95,fogDensity:36e-6,fogColor:0xc7a48f,cloudLit:[1.9,.9,.42],cloudShade:[.46,.38,.6],waterDeep:[.05,.1,.17],waterScatter:[.16,.2,.22],foam:.45,bloom:.26,saturation:1.12,contrast:1.08,shadowTint:[.94,.97,1.1],lightTint:[1.08,1,.9],lights:1},night:{label:`夜`,sunElev:34,sunAz:150,turbidity:2.2,rayleigh:1,mie:.002,mieG:.9,highClouds:.12,cumulus:.35,exposure:.8,sunColor:[.62,.72,1],sunIntensity:1.1,hemiSky:3360110,hemiGround:725016,hemiIntensity:.75,envIntensity:.9,fogDensity:34e-6,fogColor:1055276,cloudLit:[.32,.36,.48],cloudShade:[.1,.12,.18],waterDeep:[.004,.012,.03],waterScatter:[.008,.03,.05],foam:.2,bloom:.3,saturation:.92,contrast:1.04,shadowTint:[.92,.97,1.1],lightTint:[.95,.98,1.06],lights:1,night:1}},Yt=new O(-48e3,-58e3,96e3),Xt={...Jt.day,sunElev:36,sunAz:242,turbidity:2.65,rayleigh:1.65,mie:.0018,mieG:.82,highClouds:.38,exposure:.62,sunColor:[1,.94,.84],sunIntensity:3.55,hemiSky:0xb5d5ff,hemiGround:4282729,hemiIntensity:1.12,fogDensity:255e-7,fogColor:0x9bbbd4,cloudLit:[2.65,2.57,2.41],cloudShade:[.52,.68,.96],waterDeep:[.008,.054,.105],waterScatter:[.025,.39,.34],foam:.67,saturation:1.04,contrast:1.055},Zt={...Jt.morning,twilight:-1,turbidity:3.4,rayleigh:1.25,mie:.0021,mieG:.83,exposure:.7,bloom:.055,sunColor:[1,.76,.51],sunIntensity:3.05,hemiSky:0xbcd5ff,hemiGround:5661291,hemiIntensity:1.58,fogDensity:44e-6,fogColor:0xd4cbd1,cloudLit:[2.45,1.75,1.22],cloudShade:[.59,.75,1.08],waterDeep:[.012,.058,.118],waterScatter:[.035,.29,.31]},Qt={...Jt.evening,twilight:1,turbidity:4.2,rayleigh:1.95,mie:.0024,mieG:.83,exposure:.76,bloom:.065,saturation:1.05,contrast:1.045,sunColor:[1,.47,.21],sunIntensity:3.15,hemiSky:0xb9addf,hemiGround:5982039,hemiIntensity:1.9,fogDensity:335e-7,fogColor:0xd69a87,cloudLit:[2.66,1.04,.43],cloudShade:[.38,.31,.62],waterDeep:[.025,.049,.115],waterScatter:[.11,.14,.23]},$t={...Jt.night,exposure:.84,bloom:.065,contrast:1.005,saturation:.93,sunColor:[.64,.78,1],sunIntensity:.82,hemiSky:8559054,hemiGround:5132393,hemiIntensity:1.2,fogColor:2307409,fogDensity:3e-5,cloudLit:[.24,.34,.55],cloudShade:[.055,.085,.16],waterDeep:[.007,.024,.054],waterScatter:[.015,.058,.08],shadowTint:[.98,1,1.04],lightTint:[1,1,1.03]},en={...Jt,day:Xt,morning:Zt,evening:Qt,night:$t},G={paintNight:{value:0},skyCube:{value:null},sunDir:{value:new O(0,1,0)},sunColor:{value:new _(1,1,1)},fogDensity:{value:3e-5},time:{value:0},curv:{value:0},fogTint:{value:new _(1,1,1)}},tn=new _(.32,.46,.78);function nn(e,t){let n=k.smoothstep(e,3e3,2e4);return t.setRGB(1,1,1).lerp(tn,n)}var rn=6371e3;function an(e){let t=Math.max(0,e-2e3);if(t<1)return 1;let n=8e3;return n*(1-Math.exp(-t/n))/t}function on(e){return k.smoothstep(e,1500,8e3)/(2*rn)}function sn(e){let t=Math.max(0,e);return Math.sqrt(2*rn*t+t*t)}var K=`
  uniform float curv;
  vec3 curveDrop(vec3 w){ vec2 d = w.xz - cameraPosition.xz; w.y -= dot(d, d) * curv; return w; }
`,cn=`
  uniform samplerCube skyCube;
  uniform float fogDensity;
  uniform vec3 fogTint;
  vec3 skyFog(vec3 dir){
    return textureLod(skyCube, normalize(vec3(dir.x, max(dir.y, 0.0) * 0.35 + 0.035, dir.z)), 3.0).rgb * fogTint;
  }
  float fogAmount(float d){ float x = d * fogDensity; return 1.0 - exp(-x * x); }
`;function ln(e){e.uniforms.skyCube=G.skyCube,e.uniforms.curv=G.curv,e.uniforms.fogTint=G.fogTint,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float curv;`).replace(`#include <project_vertex>`,`#include <project_vertex>
      if (curv > 0.0) {
        vec3 upV = normalize(viewMatrix[1].xyz);
        float vUp = dot(mvPosition.xyz, upV);
        float hd2 = max(dot(mvPosition.xyz, mvPosition.xyz) - vUp * vUp, 0.0);
        mvPosition.xyz -= upV * hd2 * curv;
        gl_Position = projectionMatrix * mvPosition;
      }`),e.fragmentShader=e.fragmentShader.replace(`#include <fog_pars_fragment>`,`#include <fog_pars_fragment>
uniform samplerCube skyCube;
uniform vec3 fogTint;`).replace(`#include <fog_fragment>`,`
      #ifdef USE_FOG
        float fogX = fogDensity * vFogDepth;
        float fogFactor = 1.0 - exp(-fogX * fogX);
        vec3 fogDirW = normalize((vec4(-vViewPosition, 0.0) * viewMatrix).xyz);
        vec3 fogCol = textureLod(skyCube, normalize(vec3(fogDirW.x, max(fogDirW.y, 0.0) * 0.35 + 0.035, fogDirW.z)), 3.0).rgb * fogTint;
        gl_FragColor.rgb = mix(gl_FragColor.rgb, fogCol, fogFactor);
      #endif`),qt(e,G.sunDir,Yt)}var un=new WeakSet;function dn(e){e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying float vSeaY;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vSeaY = (modelMatrix * vec4(transformed, 1.0)).y;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vSeaY;`).replace(`#include <clipping_planes_fragment>`,`if (vSeaY < -1.5 && cameraPosition.y > 2.0) discard;
#include <clipping_planes_fragment>`)}function q(e){return!e.isMeshStandardMaterial||un.has(e)||(un.add(e),e.onBeforeCompile=ln),e}function fn(e){e.traverse(e=>{let t=e;if(!t.isMesh)return;let n=Array.isArray(t.material)?t.material:[t.material];for(let e of n)q(e)})}var pn=`
  uniform float islandLevel;
  uniform sampler2D cloudMap;
  uniform vec3 cloudBounds;
  uniform float shadeStrength;
  uniform vec3 islandSun;
  float islandShadow(vec2 xz, float h, float dist) {
    if (shadeStrength <= 0.0) return 0.0;
    vec2 sea = xz - islandSun.xz * max(h, 0.0) / max(islandSun.y, 0.2);
    vec2 uvS = (sea - cloudBounds.xy) / cloudBounds.z;
    return texture2D(cloudMap, uvS).r * shadeStrength * (1.0 - smoothstep(30000.0, 52000.0, dist));
  }
`;function mn(e,t){Object.assign(e.uniforms,t),e.vertexShader=`varying float vIslandUp;
`+e.vertexShader.replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
vIslandUp = normal.y;`),e.fragmentShader=`uniform float islandLevel;
varying float vIslandUp;
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
      float bumpWeight = 1.0;
      if (islandLevel > 0.0) {
        vec2 xz = vMapUv * 70.0;
        float d = length(vViewPosition);
        float farK = smoothstep(450.0, 5200.0, d);
        float cliff = 1.0 - smoothstep(0.56, 0.91, vIslandUp);
        float green = smoothstep(0.003, 0.037, vColor.g - max(vColor.r, vColor.b));
        // 大きさと角度の違う模様を重ね、林と岩場で色調を変える。
        float canopy = 0.68, grain = 0.68;
        if (islandLevel >= 2.0) {
          vec2 rot = mat2(0.8, 0.6, -0.6, 0.8) * xz;
          canopy = texture2D(map, rot / 790.0).r;
          if (islandLevel >= 3.0) {
            vec2 stoneUV = vec2(rot.x + 0.34 * rot.y, vSeaY * 1.9 + rot.y * 0.17) / 260.0;
            grain = mix(texture2D(map, xz / 186.0).r, texture2D(map, stoneUV).r, cliff);
          }
        }
        float beachH = vSeaY + (canopy - 0.68) * 8.0 + (grain - 0.68) * 4.0;
        float sand = (1.0 - smoothstep(3.8, 11.5, beachH)) * (1.0 - cliff);
        vec3 land = vColor.rgb;
        land *= mix(vec3(1.0), vec3(0.81, 1.08, 1.18), green);
        float scrub = (1.0 - smoothstep(11.0, 22.0, vSeaY)) * (1.0 - cliff);
        land = mix(land, vec3(0.08, 0.18, 0.058), scrub * 0.72);
        land = mix(land, vec3(0.14, 0.129, 0.116), cliff * 0.78);
        land = mix(land, vec3(0.78, 0.68, 0.47), sand * 0.95);
        land *= 1.0 - (1.0 - smoothstep(0.0, 2.6, vSeaY)) * 0.36;
        float tone = 0.78 + (canopy - 0.68) * (0.52 + green * 0.60) + (grain - 0.68) * 0.74;
        diffuseColor.rgb = mix(diffuseColor.rgb, land * clamp(tone, 0.29, 1.25), 0.74 + 0.26 * farK);
        // 直射光の遮光は共通の patchAtmosphere で一度だけ行う。
        bumpWeight = mix(0.55, 0.13, farK) * (1.0 - 0.7 * sand);
      }`).replace(`#include <normal_fragment_maps>`,de.normal_fragment_maps.replace(`mapN.xy *= normalScale;`,`mapN.xy *= normalScale * bumpWeight;`))}var hn=`
  if (islandLevel > 0.0) {
    float coarse = 0.68, fine = 0.68;
    if (islandLevel >= 2.0) {
      coarse = texture2D(shoreMap, vXZ / 660.0).r;
      fine = texture2D(shoreMap, vXZ / 125.0 + vec2(0.011, -0.014) * time).r;
    }
    float depthM = max(vD, 0.0);
    float shelf = 1.0 - smoothstep(0.0, 16.8, depthM);
    float shoal = 1.0 - smoothstep(0.0, 10.5, depthM + (coarse - 0.68) * 6.5);
    vec3 reef = mix(vec3(0.008, 0.145, 0.21), vec3(0.03, 0.51, 0.44), shoal);
    reef = mix(reef, vec3(0.46, 0.82, 0.64), 1.0 - smoothstep(0.0, 2.9, depthM));
    reef *= 0.95 + 0.62 * (coarse - 0.68) + 0.32 * (fine - 0.68);
    float phase = 2.8 * depthM + 1.28 * time + wob * 0.54 + 3.0 * fine;
    float crest = sin(phase);
    float surf = (1.0 - smoothstep(0.0, 1.85, depthM)) * (0.25 + 0.75 * smoothstep(-0.3, 0.88, crest));
    surf *= smoothstep(0.32, 0.86, fine) * (1.0 - smoothstep(1700.0, 6500.0, dist));
    if (islandLevel >= 2.0) {
      float wash = smoothstep(0.28, 0.94, sin(phase - 1.06)) * smoothstep(0.40,0.83, fine);
      surf += 0.30 * wash * (1.0 - smoothstep(0.3, 2.4, depthM)) * (1.0 - smoothstep(450.0, 1800.0, dist));
      surf = min(1.0, surf * (0.83 + 0.38 * coarse));
      reef *= 0.93 + 0.11 * crest * shelf;
    }
    col = mix(reef, vec3(0.96, 1.0, 1.0), surf) * light * 0.53;
    col *= 1.0 - 0.48 * islandShadow(vXZ, 0.0, dist);
    alpha = max(shelf * (0.48 + 0.33 * shoal), surf) * vEdge;
  }
`,J={bigN:6,townN:16,bigR:[1900,2600],townR:[600,950],bigGap:26e3,townGap:9e3,band:11e4};function gn(e){return()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var _n=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},vn=null;function yn(){if(vn)return vn;let e=[],t=gn(5150),n=2500;for(let r=P.z1-2e3;r>P.z1-J.band;r-=n)for(let i=-15e4;i<=15e4;i+=n){let a=i+(t()-.5)*n*.6,o=r+(t()-.5)*n*.6,s=F(a,o);if(s.land<.1||s.h<3||s.h>200||s.mtn>.05||s.river>.4)continue;let c=1-_n(.15,1,s.land),l=1-(P.z1-o)/J.band,u=.55*c+.5*Math.min(1,s.river*3)+.25*l+.15*(1-Math.abs(a)/15e4)+.35*t();e.push({x:a,z:o,score:u})}e.sort((e,t)=>t.score-e.score);let r=[],i=(e,t)=>{let n=0,r=F(e.x,e.z).h;for(let i=0;i<16;i++){let a=i/16*Math.PI*2,o=t*(i%2?.95:.55),s=F(e.x+Math.cos(a)*o,e.z+Math.sin(a)*o);s.land>.03&&s.h>1.5&&s.mtn<.15&&Math.abs(s.h-r)<t*.05&&n++}return n>=12},a=(e,t,n)=>r.every(r=>Math.hypot(r.x-e.x,r.z-e.z)>(r.big?t:n));for(let n of e){if(r.length>=J.bigN)break;let e=J.bigR[0]+t()*(J.bigR[1]-J.bigR[0]);a(n,J.bigGap,J.bigGap)&&i(n,e)&&r.push({id:r.length,x:n.x,z:n.z,ang:t()*Math.PI/2,r:e,big:!0,seed:100+r.length})}for(let n of e){if(r.length>=J.bigN+J.townN)break;let e=J.townR[0]+t()*(J.townR[1]-J.townR[0]);a(n,J.townGap+3e3,J.townGap)&&i(n,e)&&r.push({id:r.length,x:n.x,z:n.z,ang:t()*Math.PI/2,r:e,big:!1,seed:100+r.length})}return vn=r,r}var bn=[0xb9b6ae,0xc9c1ad,0xdedbd2,0x9c9a94,0xa8806a,0xd4c7a8,9213859,7307151],xn=[0xe2dccd,0xd8cfb8,0xc7cdd2,0xe8e2d0,0xcab8a0,0xb8c0b0],Sn=new Map,Cn=new Map,wn=(e,t)=>(e+32768)*65536+(t+32768),Tn=(e,t)=>{let n=F(e,t);return n.land>.02&&n.h>1.2},En=new Map;function Dn(e){let t=En.get(e.id);if(t)return t;let n=gn(e.seed*131),r=[],i=e.r*(e.big?1.2:1.35),a=e.big?5+Math.floor(n()*3):3+Math.floor(n()*2),o=n()*Math.PI*2,s=[];for(let e=0;e<a;e++)s.push(o+(e+(n()-.5)*.55)*Math.PI*2/a);s.sort((e,t)=>e-t);for(let t of s){let a=[{x:e.x,z:e.z}],o=t,s=e.x,c=e.z,l=(n()-.5)*.004;for(let r=40;r<i&&(o+=l+(n()-.5)*.03,o=t+Math.max(-.22,Math.min(.22,o-t)),s+=Math.cos(o)*40,c+=Math.sin(o)*40,!(!Tn(s,c)&&r>e.r*.3));r+=40)a.push({x:s,z:c});a.length>2&&r.push({pts:a,w:e.big?24:18,cls:0})}if(e.big){let t=[],i=e.r*(.45+n()*.1);for(let n=0;n<=36;n++){let r=n/36*Math.PI*2,a=i*(1+.07*Math.sin(r*3+e.seed)+.04*Math.sin(r*5+e.seed*2));t.push({x:e.x+Math.cos(r)*a,z:e.z+Math.sin(r)*a})}let a=[];for(let e of t)Tn(e.x,e.z)?a.push(e):(a.length>2&&r.push({pts:a,w:18,cls:0}),a=[]);a.length>2&&r.push({pts:a,w:18,cls:0})}for(let t=0;t<s.length;t++){let i=s[t],a=s[(t+1)%s.length]+(t+1===s.length?Math.PI*2:0),o=(n()<.5?i:a)+(n()-.5)*.12,c=Math.cos(o),l=Math.sin(o),u=-l,d=c,f=(e.big?95:80)+n()*60,p=(e.big?70:60)+n()*45,m=(t,n)=>{let r=t-e.x,o=n-e.z,s=Math.hypot(r,o);if(s<25||s>e.r*(1.02+.12*Math.sin(Math.atan2(o,r)*4+e.seed)))return!1;let c=((Math.atan2(o,r)-i)%(Math.PI*2)+Math.PI*4)%(Math.PI*2),l=22/s;return c>l&&c<a-i-l},h=e.r*1.15,g=Math.ceil(h/p);for(let t=-g;t<=g;t++){let n=t*p,i=[],a=()=>{i.length>1&&r.push({pts:i,w:t%4==0?14:10,cls:t%4==0?1:2}),i=[]};for(let t=-h;t<=h;t+=20){let r=e.x+c*t+u*n,o=e.z+l*t+d*n;m(r,o)&&Tn(r,o)?i.push({x:r,z:o}):a()}a()}let _=Math.ceil(h/f);for(let t=-g;t<g;t++){let i=(n()-.5)*f*.7;for(let a=-_;a<=_;a++){let o=a*f+i,s=e.x+c*o+u*(t+.5)*p,h=e.z+l*o+d*(t+.5)*p,g=Math.hypot(s-e.x,h-e.z)/e.r;if(n()<.12+.35*_n(.4,1,g))continue;let _=[];for(let n=0;n<=1.001;n+=.25){let r=e.x+c*o+u*(t+n)*p,i=e.z+l*o+d*(t+n)*p;if(!m(r,i)||!Tn(r,i)){_.length=0;break}_.push({x:r,z:i})}_.length>1&&r.push({pts:_,w:9,cls:2})}}}let c=[];for(let e of r){let t=e.cls===0?32:40,n=0,r=1;for(let i=1;i<e.pts.length;i++){let a=e.pts[i-1],o=e.pts[i],s=Math.hypot(o.x-a.x,o.z-a.z);if(s<1)continue;let l=(o.x-a.x)/s,u=(o.z-a.z)/s;for(;n<s;){let i=a.x+l*n,o=a.z+u*n,s=F(i,o);for(let t of e.cls===0?[-1,1]:[r]){let n=-u*t*(e.w/2+1),r=l*t*(e.w/2+1);s.land>.02&&s.h>1&&c.push({x:i+n,y:s.h+7,z:o+r})}r=-r,n+=t}n-=s}}let l={roads:r,lamps:c};return En.set(e.id,l),l}var On=new Map;function*kn(e){let{roads:t}=Dn(e),n=gn(e.seed*137),r=[],i=[],a=new Map;for(let e of t)for(let t=1;t<e.pts.length;t++){let n=e.pts[t-1],r=e.pts[t],o=i.length;i.push({ax:n.x,az:n.z,bx:r.x,bz:r.z,hw:e.w/2});let s=Math.floor((Math.min(n.x,r.x)-15)/48),c=Math.floor((Math.max(n.x,r.x)+15)/48),l=Math.floor((Math.min(n.z,r.z)-15)/48),u=Math.floor((Math.max(n.z,r.z)+15)/48);for(let e=s;e<=c;e++)for(let t=l;t<=u;t++){let n=wn(e,t);(a.get(n)??a.set(n,[]).get(n)).push(o)}}let o=(e,t,n)=>{for(let r of a.get(wn(Math.floor(e/48),Math.floor(t/48)))??[]){let a=i[r],o=a.bx-a.ax,s=a.bz-a.az,c=o*o+s*s,l=c>0?Math.max(0,Math.min(1,((e-a.ax)*o+(t-a.az)*s)/c)):0;if(Math.hypot(e-a.ax-o*l,t-a.az-s*l)<a.hw+n)return!0}return!1},s=[],c=new Map,l=e=>{let t=Math.cos(e.ang),n=Math.sin(e.ang),r=[];for(let[i,a]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push([e.x+i*e.w*t-a*e.d*n,e.z+i*e.w*n+a*e.d*t]);return r},u=(e,t)=>{for(let n of[e,t])for(let r=0;r<4;r++){let i=n[r],a=n[(r+1)%4],o=a[1]-i[1],s=i[0]-a[0],c=1/0,l=-1/0,u=1/0,d=-1/0;for(let t of e){let e=t[0]*o+t[1]*s;c=Math.min(c,e),l=Math.max(l,e)}for(let e of t){let t=e[0]*o+e[1]*s;u=Math.min(u,t),d=Math.max(d,t)}if(l<u||d<c)return!1}return!0},d=[],f=e=>{let t=l({...e,w:e.w+3,d:e.d+3}),n=l(e);for(let[t,r]of[[e.x,e.z],...n])if(o(t,r,1.5))return!1;let r=Math.hypot(e.w,e.d)/2+5,i=Math.floor((e.x-r)/40),a=Math.floor((e.x+r)/40),f=Math.floor((e.z-r)/40),p=Math.floor((e.z+r)/40),m=new Set;for(let e=i;e<=a;e++)for(let n=f;n<=p;n++)for(let r of c.get(wn(e,n))??[])if(!m.has(r)&&(m.add(r),u(t,d[r])))return!1;let h=1e9,g=-1e9;for(let[t,r]of[[e.x,e.z],...n]){let e=F(t,r);if(e.land<.02||e.h<1.2||e.river>.25||e.mtn>.3)return!1;h=Math.min(h,e.h),g=Math.max(g,e.h)}if(g-h>Math.max(e.w,e.d)*.3+1)return!1;let _=s.length;s.push({...e,lx:0,lz:0,y:h-1.2,h:e.h+(g-h)+1.2}),d.push(n);let v=Math.hypot(e.w,e.d)/2+2,y=Math.floor((e.x-v)/40),b=Math.floor((e.x+v)/40),x=Math.floor((e.z-v)/40),S=Math.floor((e.z+v)/40);for(let e=y;e<=b;e++)for(let t=x;t<=S;t++){let n=wn(e,t);(c.get(n)??c.set(n,[]).get(n)).push(_)}return!0},p=t.map((e,t)=>t).sort((e,n)=>t[e].cls-t[n].cls);for(let r of p){let i=t[r];yield;for(let t=1;t<i.pts.length;t++){let r=i.pts[t-1],a=i.pts[t],o=Math.hypot(a.x-r.x,a.z-r.z);if(o<1)continue;let s=(a.x-r.x)/o,c=(a.z-r.z)/o,l=Math.atan2(c,s);for(let t of[-1,1]){let a=n()*6;for(;a<o;){let o=r.x+s*a,u=r.z+c*a,d=Math.hypot(o-e.x,u-e.z)/e.r;if(d>1.12||n()<.05+.3*_n(.75,1.12,d)){a+=12;continue}let p=e.big?1-_n(0,.5,d):1-_n(0,.3,d),m=d>(e.big?.62:.38)&&i.cls!==0,h,g,_,v;m?(h=0,g=9+n()*6,_=8+n()*4,v=5.5+n()*2.8):p>.2&&n()<p*(e.big?1.15:.4)*(i.cls===2?.6:1)?(h=2,g=24+n()*26,_=22+n()*24,v=e.big?38+p*(35+115*n()**1.7):22+18*n()):(h=1,g=16+n()*22,_=14+n()*16,v=e.big?10+26*n()**1.3*(.4+p):8+10*n());let y=i.w/2+2+n()*(h===0?5:3)+_/2,b=o+g/2*s-c*t*y,x=u+g/2*c+s*t*y,S=+(h===2&&n()<.45),C=S?n()<.5?5203319:6123910:h===0?xn[Math.floor(n()*xn.length)]:bn[Math.floor(n()*bn.length)],w=f({x:b,z:x,w:g,d:_,h:v,ang:l,kind:h,col:C,lit:.18+n()*.42,glass:S,seed:n()});a+=w?g+2+n()*(h===0?6:4):6}}}}for(let e of s)e.h>70&&r.push({x:e.x,y:e.y+e.h+2,z:e.z,red:!0});let m={roads:t,bldgs:s,lamps:[...Dn(e).lamps,...r]};Sn.set(e.id,m);let h=new Map;for(let e of s){if(e.kind===0)continue;let t=Math.hypot(e.w,e.d)/2;for(let n=Math.floor((e.x-t)/64);n<=Math.floor((e.x+t)/64);n++)for(let r=Math.floor((e.z-t)/64);r<=Math.floor((e.z+t)/64);r++){let t=wn(n,r);(h.get(t)??h.set(t,[]).get(t)).push(e)}}return Cn.set(e.id,h),m}function An(e){let t=Sn.get(e.id);if(t)return t;let n=On.get(e.id)??kn(e);On.set(e.id,n);let r=n.next();for(;!r.done;)r=n.next();return On.delete(e.id),r.value}function jn(e,t){let n=Sn.get(e.id);if(n)return n;let r=On.get(e.id)??kn(e);On.set(e.id,r);let i=performance.now();for(;;){let n=r.next();if(n.done)return On.delete(e.id),n.value;if(performance.now()-i>t)return null}}var Mn=e=>Dn(e).roads,Nn=e=>Dn(e).lamps;function Pn(e,t,n=1.05){for(let r of yn()){let i=e-r.x,a=t-r.z;if(i*i+a*a<(r.r*n)**2)return!0}return!1}function Fn(e,t,n,r=2){if(t>P.z1||n>260)return!1;for(let i of yn()){let a=e-i.x,o=t-i.z;if(!(a*a+o*o>(i.r*1.3)**2)){An(i);for(let a of Cn.get(i.id).get(wn(Math.floor(e/64),Math.floor(t/64)))??[]){if(n>a.y+a.h+r||n<a.y-5)continue;let i=Math.cos(a.ang),o=Math.sin(a.ang),s=e-a.x,c=t-a.z;if(Math.abs(s*i+c*o)<a.w/2+r&&Math.abs(-s*o+c*i)<a.d/2+r)return!0}}}return!1}var In=null;function Ln(){if(In)return In;let e=[];for(let t of Un()){let n=Nt[t.island],r=gn(7300+Math.round(t.x*.13)+Math.round(t.z*.07)),i=(e,t)=>W(n,e,t),a=r()*Math.PI/2,o=Math.cos(a),s=Math.sin(a),c=8+Math.floor(r()*19),l=[];for(let e=0;e<c*6&&l.length<c;e++){let e=r()*Math.PI*2,n=Math.sqrt(r())*t.rad*.85,c=Math.cos(e)*n,u=Math.sin(e)*n;if(c=Math.round(c/22)*22+(r()-.5)*4,u=Math.round(u/22)*22+(r()-.5)*4,l.some(e=>Math.hypot(e.lx-c,e.lz-u)<16))continue;let d=t.x+c*o-u*s,f=t.z+c*s+u*o,p=8+r()*5,m=7+r()*4,h=1e9,g=-1e9;for(let[e,t]of[[0,0],[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]]){let n=i(d+(e*p*o-t*m*s),f+(e*p*s+t*m*o));h=Math.min(h,n),g=Math.max(g,n)}h<2||g>160||g-h>4||l.push({x:d,z:f,lx:c,lz:u,y:h-.8,w:p,d:m,h:5.5+r()*2.5+(g-h)+.8,ang:a,kind:0,col:xn[Math.floor(r()*xn.length)],lit:.3+r()*.4,glass:0,seed:r()})}e.push(...l)}return In=e,e}var Rn=[[1,.72,.38],[1,.9,.7],[.82,.9,1],[1,.12,.06],[.5,.3,.12],[.42,.38,.3]];function zn(e){return()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Bn=e=>e<.62?0:e<.9?1:2,Vn=null;function Hn(){return Wn().pts.slice()}function Un(){return Wn().centers}function Wn(){if(Vn)return Vn;let e=[],t=[];return Nt.forEach((n,r)=>{if(r===3||n.kind===`rocks`)return;let i=zn(9100+n.seed*31),a=(e,t)=>W(n,e,t),o=(e,t)=>Math.hypot(a(e+30,t)-a(e-30,t),a(e,t+30)-a(e,t-30))/60,s=Math.max(2,Math.min(6,Math.round(n.r/650)));for(let c=0;c<s;c++){let s=0,c=0,l=!1;for(let e=0;e<40&&!l;e++){let e=i()*Math.PI*2,t=n.r*(.45+i()*.55);s=n.x+Math.cos(e)*t,c=n.z+Math.sin(e)*t;let r=a(s,c);l=r>4&&r<60&&o(s,c)<.22}if(!l)continue;let u=10+Math.floor(i()*25),d=90+i()*170;t.push({island:r,x:s,z:c,rad:d});for(let t=0;t<u;t++){let t=i()*Math.PI*2,n=Math.sqrt(i())*d,r=s+Math.cos(t)*n,l=c+Math.sin(t)*n,u=a(r,l);u<2||u>160||o(r,l)>.45||e.push({x:r,y:u+6,z:l,c:Bn(i()),s:.8+i()*.7})}}}),Vn={pts:e,centers:t},Vn}function Gn(e){let t=[],n=zn(4242),r=1500;for(let i=P.z1-1e3;i>P.z1-16e4&&t.length<e;i-=r)for(let a=-15e4;a<=15e4&&t.length<e;a+=r){let o=F(a,i);if(o.land<.04||o.h<2||o.h>320||o.mtn>.15){n();continue}let s=.012+.07*(1-k.smoothstep(o.land,.1,.7))+.1*o.river;if(n()>s)continue;let c=n()<.09,l=c?60+Math.floor(n()*140):8+Math.floor(n()*13),u=c?800+n()*800:220+n()*260,d=a+(n()-.5)*r,f=i+(n()-.5)*r;for(let r=0;r<l&&t.length<e;r++){let e=c&&r%5==0?Math.floor(n()*6)*(Math.PI/3)+(n()-.5)*.12:n()*Math.PI*2,i=c&&r%5==0?u*(.3+n()*1.1):n()**.8*u,a=d+Math.cos(e)*i,o=f+Math.sin(e)*i,s=F(a,o);s.land<.01||s.h<1||s.mtn>.3||t.push({x:a,y:s.h+8,z:o,c:Bn(n()),s:c?1.4+n():1+n()*.6})}}return t}function Kn(e){let t=e>5e3?.3:e>2e3?.2:.14,n=[],r=zn(6060);for(let i of yn())if(!(e<=2e3&&!i.big))for(let e of Nn(i))r()>t||n.push({x:e.x,y:e.y,z:e.z,c:r()<.85?4:5,s:.4+r()*.25});return n}var qn=class{townMax;points;mat;towns=!1;constructor(e){this.townMax=e,this.mat=new y({uniforms:{freeNight:{value:0},level:{value:0},curv:G.curv,fogDensity:G.fogDensity},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
        attribute float size; attribute vec3 color;
        uniform float level; uniform float fogDensity; uniform float freeNight;
        varying vec3 vCol;
        ${K}
        void main(){
          vec3 w = curveDrop(position);
          vec4 mv = viewMatrix * vec4(w, 1.0);
          float px = size * 520.0 * projectionMatrix[1][1] / -mv.z;
          gl_PointSize = clamp(px * 3.0, 2.4, 14.0);
          float d = length(w - cameraPosition), fx = d * fogDensity * 0.8;
          // 遠くでは点が大きさの下限に張り付くので、そのぶん暗く。かすみで消える
          vCol = color * level * 14.0 * min(1.0, px * 3.0 / 2.4 + 0.5) * exp(-fx * fx);
          if (freeNight > 0.0) {
            // 遠くの街灯が重なって白い塊になるのを防ぐ。赤い灯りは元の色を保つ。
            float farK = smoothstep(1500.0, 12500.0, d);
            vec3 warmth = color.g < 0.18 ? vec3(1.0) : vec3(1.0, 0.61, 0.34);
            vCol *= warmth * mix(0.53, 0.085, farK);
          }
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        varying vec3 vCol;
        void main(){
          float d = length(gl_PointCoord - 0.5) * 2.0;
          float a = max(0.0, 1.0 - d); a *= a * (1.5 - d * 0.5);
          gl_FragColor = vec4(vCol * a, 1.0);
        }`}),this.points=new i(new s,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=3,this.points.visible=!1,this.setPts([...Hn(),...At(e>3e3?900:450)])}setPts(e,t=!0){t&&(this.base=e,e=[...e,...this.extra]);let n=new Float32Array(e.length*3),r=new Float32Array(e.length*3),i=new Float32Array(e.length);e.forEach((e,t)=>{n[t*3]=e.x,n[t*3+1]=e.y,n[t*3+2]=e.z,r.set(Rn[e.c],t*3),i[t]=e.s});let a=this.points.geometry;a.setAttribute(`position`,new w(n,3)),a.setAttribute(`color`,new w(r,3)),a.setAttribute(`size`,new w(i,1)),a.computeBoundingSphere()}extra=[];base=[];addPoints(e){if(e.length){for(let t of e)this.extra.push({x:t.x,y:t.y,z:t.z,c:3,s:1.1});this.setPts([...this.base,...this.extra],!1)}}setLevel(e,t=!1){this.mat.uniforms.freeNight.value=+!!t,this.mat.uniforms.level.value=e,this.points.visible=e>.02,this.points.visible&&!this.towns&&(this.towns=!0,this.setPts([...Hn(),...At(this.townMax>3e3?900:450),...Gn(this.townMax).filter(e=>!Pn(e.x,e.z)),...Kn(this.townMax)]))}get count(){return this.points.geometry.getAttribute(`position`)?.count??0}},Jn=class{mask={value:null};amount={value:0};villages;target;scene=new v;parts=[];last=new Se;light=new O;vp=new Se;frustum=new te;active=-1;materials=[0,1].map(e=>new y({uniforms:{mode:{value:e},curv:G.curv},depthWrite:e===0,depthTest:e===0,side:2,blending:2,transparent:!0,forceSinglePass:!0,vertexShader:`
      ${K}
      void main() {
        vec3 p = curveDrop((modelMatrix * vec4(position, 1.0)).xyz);
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * (p - cameraPosition), 1.0);
      }`,fragmentShader:`
      uniform float mode;
      void main() { gl_FragColor = vec4(1.0 - mode, mode, 0.0, 1.0); }`}));constructor(){this.scene.background=new _(0)}add(e,t,n){this.parts.push({source:e,steps:t,radius:n})}makePair({source:e,steps:t}){let n=e.geometry.getAttribute(`position`),r=Math.min(56,t),i=new N(1,1,r,r),a=i.getAttribute(`position`),o=e=>Math.round(e*t/r);for(let e=0;e<=r;e++)for(let i=0;i<=r;i++){let s=o(e)*(t+1)+o(i);a.setXYZ(e*(r+1)+i,n.getX(s),Math.max(0,n.getY(s)),n.getZ(s))}let s=[],c=i.getIndex();for(let e=0;e<c.count;e+=3){let t=c.getX(e),n=c.getX(e+1),r=c.getX(e+2);Math.max(a.getY(t),a.getY(n),a.getY(r))>0&&s.push(t,n,r)}return i.setIndex(s),i.computeBoundingSphere(),this.materials.map(e=>{let t=new A(i,e);return t.matrixAutoUpdate=!1,this.scene.add(t),t})}lamps(){let e=Hn(),t=new s;t.setAttribute(`position`,new d(e.flatMap(e=>[e.x,-e.y,e.z]),3));let n=new i(t,new y({uniforms:{curv:G.curv},depthTest:!0,depthWrite:!1,transparent:!0,blending:2,vertexShader:`
        ${K}
        varying float opacityK;
        void main() {
          vec3 rel = curveDrop(position) - cameraPosition;
          float d = length(rel);
          gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * rel, 1.0);
          gl_PointSize = clamp(13500.0 / max(d, 1.0), 2.5, 12.0);
          opacityK = 1.0 - smoothstep(1600.0, 7600.0, d);
        }`,fragmentShader:`
        varying float opacityK;
        void main() {
          vec2 uv = gl_PointCoord - 0.5;
          float k = exp(-dot(uv, uv) * 16.0) * opacityK;
          gl_FragColor = vec4(0.0, 0.0, k, 1.0);
        }`}));return n.renderOrder=2,n.frustumCulled=!1,this.scene.add(n),n}update(e,t,r,i,a){this.amount.value=0;let o=t.position;if(!i||o.y<=0||o.y>=4200)return;t.updateWorldMatrix(!0,!1),this.vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.vp);let s=0,c=Math.max(.08,r.y);for(let e=0;e<this.parts.length;e++){let t=this.parts[e],{x:n,z:i}=t.source.position;if(t.pair)for(let e of t.pair)e.visible=!1;if(!t.source.visible||Math.hypot(n-o.x,i-o.z)>t.radius+21e3)continue;let[a,l]=t.pair??=this.makePair(t);a.matrix.makeScale(1,-1,1).setPosition(n,0,i),l.matrix.set(1,-r.x/c,0,n,0,0,0,0,0,-r.z/c,1,i,0,0,0,1);for(let n of t.pair)n.updateMatrixWorld(!0),n.visible=this.frustum.intersectsObject(n),n.visible&&(s|=1<<e)}if(!s)return;a&&(this.villages??=this.lamps(),s|=1<<this.parts.length),this.villages&&(this.villages.visible=a);let l=this.target??=new n(448,256);if(this.active!==s||!this.last.equals(this.vp)||!this.light.equals(r)||!e.properties.has(l.texture)){let n=e.getRenderTarget();try{e.setRenderTarget(l),e.render(this.scene,t)}finally{e.setRenderTarget(n)}this.active=s,this.last.copy(this.vp),this.light.copy(r)}this.mask.value=l.texture,this.amount.value=1-k.smoothstep(o.y,1600,4200)}},Yn=6144,Xn=class{carrier;mesh;uniforms;mirror=new Jn;constructor(){this.uniforms={seaLook:{value:0},litCoast:{value:!1},islandMask:this.mirror.mask,islandK:this.mirror.amount,waveTex:{value:$n()},relativeProjection:{value:!1},cloudMap:Bt,cloudBounds:{value:Yt},shadeStrength:Vt,cirrusCover:Ht,skyCube:G.skyCube,sunDir:G.sunDir,sunColor:G.sunColor,fogDensity:G.fogDensity,fogTint:G.fogTint,time:G.time,curv:G.curv,camWrap:{value:new D},deepColor:{value:new _},scatterColor:{value:new _},shipLook:{value:-1},foam:{value:.5},sunPower:{value:2.6},detail:{value:1}};let e=new y({uniforms:this.uniforms,vertexShader:`
        varying vec3 vRel;
        varying vec3 vScreen;
        uniform bool relativeProjection;
        ${K}
        void main(){
          vec4 w = modelMatrix * vec4(position, 1.0);
          w.xyz = curveDrop(w.xyz);   // 丸い地球（高い所だけ）
          vRel = w.xyz - cameraPosition;
          // 島の浅瀬と海面で座標変換を揃え、原点から遠い海岸での深度の誤差を抑える。
          gl_Position = relativeProjection
            ? projectionMatrix * vec4(mat3(viewMatrix) * vRel, 1.0)
            : projectionMatrix * viewMatrix * w;
          vScreen = gl_Position.xyw;
        }`,fragmentShader:`
        precision highp float;
        uniform sampler2D waveTex, islandMask;
        uniform float islandK, seaLook;
        uniform bool litCoast;
        ${Kt}
        uniform vec3 sunDir; uniform vec3 sunColor;
        uniform vec2 camWrap; uniform float time;
        uniform vec3 deepColor; uniform vec3 scatterColor;
        uniform float shipLook; uniform float foam; uniform float sunPower; uniform float detail;
        varying vec3 vRel;
        varying vec3 vScreen;
        ${cn}
        const float PI = 3.14159265;

        // 空母（原点・艦首 -Z）の喫水線の形。まわりの泡・航跡・水面の影に使う
        float hullHalf(float z){
          float bow = clamp((z + 168.0) / 92.0, 0.0, 1.0);
          float w = 20.0 * pow(sin(bow * 1.5708), 0.8);
          return w - 2.0 * smoothstep(123.0, 163.0, z);
        }
        float hullSd(vec2 q){
          float dz = max(max(-168.0 - q.y, q.y - 163.0), 0.0);
          float dx = abs(q.x) - hullHalf(clamp(q.y, -168.0, 163.0));
          return dz > 0.0 ? length(vec2(max(dx, 0.0), dz)) : dx;
        }

        void main(){
          float dist = length(vRel);
          vec3 V = -vRel / dist;
          vec2 p = camWrap + vRel.xz;

          // 4 段の波（うねり → さざ波）。各段を大きさと向きの違う 2 枚で重ね、同じ模様の繰り返しを見えなくする
          vec4 a  = texture2D(waveTex, p / 1536.0 + vec2(0.006, 0.002) * time);
          vec4 a2 = texture2D(waveTex, vec2(-p.y, p.x) / 2048.0 + vec2(-0.003, 0.004) * time);
          vec4 b  = texture2D(waveTex, vec2(p.y, -p.x) / 384.0 + vec2(0.011, -0.004) * time);
          vec4 b2 = texture2D(waveTex, p / 512.0 + vec2(0.007, 0.006) * time);
          vec4 c  = texture2D(waveTex, vec2(-p.x, -p.y) / 96.0 + vec2(-0.03, 0.012) * time);
          vec4 c2 = texture2D(waveTex, vec2(p.y, -p.x) / 128.0 + vec2(0.02, 0.022) * time);
          vec4 d  = texture2D(waveTex, vec2(-p.y, p.x) / 24.0 + vec2(0.05, 0.07) * time);
          vec4 d2 = texture2D(waveTex, p / 32.0 + vec2(-0.06, 0.04) * time);
          float nearB = 1.0 - 0.6 * smoothstep(1500.0, 12000.0, dist);
          float nearC = 1.0 - smoothstep(250.0, 2600.0, dist);
          float nearD = 1.0 - smoothstep(60.0, 700.0, dist);
          #define S(t) ((t.rg - 0.5) * 2.0)
          vec2 sa = S(a) + vec2(S(a2).y, -S(a2).x);
          vec2 sb = vec2(-S(b).y, S(b).x) + S(b2);
          vec2 sc = -S(c) + vec2(-S(c2).y, S(c2).x);
          vec2 sd = vec2(S(d).y, -S(d).x) + S(d2);
          // 風で荒れた帯と穏やかな面をゆるく混ぜる（数 km の大きさのむら）
          float calm = smoothstep(0.3, 0.7, texture2D(waveTex, p / 9000.0 + vec2(0.0007, 0.0003) * time).b);
          float wind = mix(0.5, 1.0, calm) * detail;
          vec2 slope = sa * 0.05 + sb * 0.11 * nearB + (sc * 0.19 * nearC + sd * 0.22 * nearD) * wind;
          // 波の屈折と泡の位置を同じ位相で動かす。世界座標に固定して視点移動と分離。
          float swellK = 0.0, crestK = 0.0, veilK = 0.0;
          if (seaLook > 0.5 && dist < 4800.0) {
            swellK = (1.0 - smoothstep(650.0, 4800.0, dist)) * detail;
            vec2 seaXZ = cameraPosition.xz + vRel.xz;
            vec2 ang = vec2(dot(seaXZ, vec2(0.066, 0.037)), dot(seaXZ, vec2(-0.052, 0.113)))
              - vec2(0.86, 1.10) * time;
            ang += vec2(a.b, a2.b) * 6.8 + vec2(b.b, b2.b) * 3.6;
            ang.y += 0.83 * sin(ang.x * 0.63);
            vec2 grade = cos(ang);
            slope += (vec2(0.042,0.023) * grade.x + vec2(-0.013,0.029) * grade.y) * swellK;
            vec2 lift = sin(ang);
            float ridge = lift.x * 0.51 + lift.y * 0.08 + (b.b - 0.5) * 1.05 + (c.b - 0.5) * 0.61;
            float breaking = smoothstep(0.25, 0.50, foam) * smoothstep(0.34, 0.61, b2.b);
            crestK = smoothstep(0.50, 0.92, ridge) * swellK * breaking;
            veilK = smoothstep(0.28, 0.8, ridge) * smoothstep(-0.6, 0.4, -grade.x) * swellK * breaking;
          }
          vec3 N = normalize(vec3(-slope.x, 1.0, -slope.y));

          // 遠くほど細かい波が見分けられない＝面が粗く見える
          // 近くは磨いた金属のように空をくっきり映す（2026-12-03 本人「海のメタリック感を向上」。前は 0.16）
          float rough = mix(0.09, 0.46, smoothstep(80.0, 3500.0, dist));

          float ndv = max(dot(N, V), 0.02);
          float fres = 0.02 + 0.98 * pow(1.0 - ndv, 5.0);
          fres *= mix(1.0, 0.62, smoothstep(250.0, 6000.0, dist));   // 遠くの細波の映り込みは広く弱く（機体の輪郭と競わない）

          vec3 R = reflect(-V, N);
          R.y = abs(R.y) + 0.03;
          // 遠い波は反射の向きを水平方向の平均に寄せ、白い横縞を弱める。
          float distant = smoothstep(160.0, 2200.0, dist);
          R.y = mix(R.y, abs(V.y) + 0.075, 0.38 * distant);
          vec3 refl = textureLod(skyCube, normalize(R), min(6.0, 8.8 * rough + distant)).rgb;

          // 水の色：空の明るさと太陽で照らす。太陽の方を向くと波の頭が透けて青緑に
          vec3 amb = textureLod(skyCube, vec3(0.0, 1.0, 0.0), 7.0).rgb;
          float sunUp = smoothstep(-0.02, 0.25, sunDir.y);
          vec3 body = deepColor * (amb * 1.5 + sunColor * sunUp * 0.9);
          vec3 sunFlat = normalize(vec3(sunDir.x, 0.0001, sunDir.z));
          float crest = (a.b + a2.b) * 0.22 + (b.b + b2.b) * 0.18 + (c.b + c2.b) * 0.1;
          float sss = pow(max(dot(-V, sunFlat), 0.0), 3.0) * smoothstep(0.35, 0.8, crest) * (0.3 + 0.7 * sunUp);
          body += scatterColor * (amb * 0.5 + sunColor * 0.6) * (0.12 + sss);
          body *= 0.85;   // 水の地を少し沈めて、映り込みの明暗を立てる

          // 空母のまわり：船体が空を隠す・船の影・泡・航跡
          vec2 wp = cameraPosition.xz + vRel.xz;
          float shipFoam = 0.0, shipShade = 1.0, churn = 0.0;
          if (shipLook >= 0.0 && abs(wp.x) < 420.0 && wp.y > -260.0 && wp.y < 2600.0) {
            float sd = hullSd(wp);
            float n1 = texture2D(waveTex, vec2(wp.x, wp.y - time * 9.0) / 46.0).b;
            float n2 = texture2D(waveTex, vec2(wp.y - time * 13.0, wp.x) / 17.0).b;
            float nz = n1 * 0.6 + n2 * 0.4;
            // 船体に沿う泡
            float along = smoothstep(-170.0, -60.0, wp.y);
            shipFoam = (1.0 - smoothstep(0.0, 2.5 + 5.0 * along, sd)) * smoothstep(0.34, 0.66, nz + 0.2 * along);
            // 艦首が切る波（V 字に広がる 2 本）
            float zb = wp.y + 160.0;
            if (zb > 0.0) {
              float arm = 5.0 + zb * 0.36;
              float wdt = 2.2 + zb * 0.022;
              float spread = (abs(wp.x) - arm) / wdt;
              float v = exp(-spread * spread) * exp(-zb / 170.0);
              shipFoam = max(shipFoam, v * smoothstep(0.36, 0.72, nz + 0.16));
            }
            // 艦尾のかき回された水（白い泡 → 遠くは明るい青緑の帯）
            float zs = wp.y - 160.0;
            if (zs > 0.0) {
              float wd = 17.0 + zs * 0.03;
              float band = 1.0 - smoothstep(wd * 0.35, wd, abs(wp.x));
              shipFoam = max(shipFoam, band * exp(-zs / 330.0) * smoothstep(0.3, 0.75, nz + 0.42 * exp(-zs / 160.0)));
              churn = band * exp(-zs / 900.0);
            }
            // 船に沿う細かな泡。既存の波の模様をずらして使い、遠くでは元の計算に戻す。
            float k = shipLook * (1.0 - smoothstep(1500.0, 3400.0, dist));
            if (k > 0.0) {
              float grain = (c.b + d2.b + c2.b) / 3.0;
              float froth = (d.r + d2.g - 1.0) * 0.82;
              float spray = clamp(0.5 + (nz - 0.5) * 1.68 + (grain - 0.5) * 1.45 + froth, 0.0, 1.0);
              float bend = (n1 - 0.5) * 4.6 + (n2 - 0.5) * 1.5;
              float wash = 1.0 - smoothstep(0.0, 4.0 + along * 6.0, max(0.0, sd + bend));
              float fine = wash * (0.14 + 1.04 * spray);
              float aqua = wash * 0.59;
              // 前方から広がる波を大小の筋に分ける。
              if (zb > 0.0) {
                float w = 1.45 + zb * 0.031;
                float x = abs(wp.x) - (3.8 + zb * 0.35) + bend;
                float line = 1.0 - smoothstep(0.0, w, abs(x));
                float echo = 1.0 - smoothstep(0.0, w * 0.78, abs(x + w * 1.46 + bend));
                float ripple = (line + echo * 0.45) * exp(-zb / 194.0);
                fine = max(fine, ripple * (0.18 + spray * 1.43));
                aqua = max(aqua, ripple);
              }
              // 後ろへ流れる泡。中央に青緑の水を残し、両端の筋はゆっくり広げる。
              if (zs > 0.0) {
                float travel = zs - time * 11.0;
                float axis = wp.x + bend * 1.48 + froth * 1.9 + 1.8 * sin(travel * 0.047);
                float u = abs(axis) / (18.0 + zs * 0.054);
                float edge = 1.0 - smoothstep(0.52, 1.29, u);
                float phase = 0.5 + 0.5 * sin(u * 23.0 + travel * 0.13 + 3.0 * n2);
                float lace = smoothstep(0.20, 0.92, spray + phase * 0.24 - 0.08);
                float boil = edge * (0.06 + 0.92 * lace + 0.25 * exp(-zs / 42.0));
                float rim = (1.0 - smoothstep(0.0, 0.21, abs(u - 0.88))) * (0.28 + spray);
                float tail = 1.0 - smoothstep(1580.0, 2380.0, zs);
                fine = max(fine, (boil + rim * 0.60) * exp(-zs / 315.0) * tail);
                aqua = max(aqua, edge * (0.32 + 0.70 * nz + 0.17 * phase) * exp(-zs / 780.0) * tail);
              }
              shipFoam = mix(shipFoam, fine, k);
              churn = mix(churn, aqua, k);
              body += vec3(0.012, 0.125, 0.11) * (amb + sunColor * sunUp * 0.55) * aqua * k;
              refl *= 1.0 - aqua * 0.33 * k;
            }
            // 船体が空をさえぎる（近くの水面は暗く映る）と、太陽の反対側に落ちる影
            float occ = smoothstep(0.0, 26.0, sd);
            vec2 sunXZ = sunDir.xz / max(length(sunDir.xz), 1e-4);
            float reach = min(21.0 * length(sunDir.xz) / max(sunDir.y, 0.05), 260.0);
            float sh = 1.0;
            for (int i = 1; i <= 4; i++) {
              float f = float(i) / 4.0;
              sh = min(sh, smoothstep(-2.0, 5.0, hullSd(wp + sunXZ * reach * f) + 6.0 * f));
            }
            shipShade = sh;
            refl *= mix(0.5, 1.0, occ);
            body *= mix(0.72, 1.0, occ) * mix(0.62, 1.0, sh);
            body += scatterColor * (amb * 0.7 + sunColor * sunUp * 0.5) * churn * 0.55;
            if (sd < -0.5) shipFoam = 0.0;
          }

          // 反射はさざ波で揺らす。日陰の位置は波と一緒に動かさない。
          float islandShade = 0.0, lamp = 0.0;
          if (islandK > 0.0 && dist < 16500.0) {
            vec2 uv = vScreen.xy / vScreen.z * 0.5 + 0.5;
            float k = islandK * (1.0 - smoothstep(7800.0, 16500.0, dist));
            vec2 drift = (mat3(viewMatrix) * vec3(slope.x, 0.0, slope.y)).xy;
            vec2 axis = (mat3(viewMatrix) * vec3(0.0, 1.0, 0.0)).xy;
            vec2 wobble = drift * 0.14 + axis * dot(slope, V.xz) * 0.54;
            vec2 sideGap = min(uv, 1.0 - uv);
            wobble *= smoothstep(0.0, 0.055, min(sideGap.x, sideGap.y));
            vec2 tap = axis * 0.013;
            vec3 middle = textureLod(islandMask, uv, 0.0).rgb;
            vec3 waveMask = textureLod(islandMask, uv + wobble, 0.0).rgb;
            float image = waveMask.r * 0.50;
            image += textureLod(islandMask, uv + wobble * 0.64 - tap, 0.0).r * 0.25;
            image += textureLod(islandMask, uv + wobble * 1.16 + tap, 0.0).r * 0.25;
            islandShade = middle.g * k;
            // 村の灯りが波頭で分かれ、手前の水面へ短く伸びる。
            if (litCoast) {
              float glimmer = smoothstep(0.28, 0.73, c.b * 0.44 + d.r * 0.38 + b2.b * 0.18);
              vec2 ripple = drift * 0.048 + axis * dot(slope, V.xz) * 0.25;
              lamp = textureLod(islandMask, uv + ripple + axis * 0.018, 0.0).b;
              lamp += 0.65 * textureLod(islandMask, uv + ripple + axis * 0.043, 0.0).b;
              lamp = (lamp + 0.56 * waveMask.b + 0.45 * middle.b) * glimmer * k;
              lamp *= 1.0 - smoothstep(0.085, 0.25, V.y);
            }
            vec3 tint = amb * vec3(0.055, 0.14, 0.094) + body * 0.29;
            refl = mix(refl, tint, image * k * 0.84);
            body *= mix(vec3(1.0), vec3(0.44, 0.60, 0.73), islandShade);
          }

          // 影は海面の世界座標に固定。直射光を主に弱め、空の映り込みを残す。
          float shade = skyShadow(vec3(wp.x, 0.0, wp.y), sunDir, dist);
          body *= 1.0 - shade * vec3(0.54, 0.58, 0.42);
          vec3 col = mix(body, refl * (1.0 - 0.10 * shade), fres);
          float directShade = shipShade * (1.0 - shade) * (1.0 - islandShade * 0.98);

          // 太陽のきらめき
          vec3 H = normalize(V + sunDir);
          float ndh = max(dot(N, H), 0.0);
          float al = rough * rough; al *= al;
          // 光の山が 1 画素より細いと、1 コマごとに別の画素が光ってちらつく（2026-12-04 に測った。太陽側の海面が点滅していた）。
          // 1 画素の中で面の向きがどれだけ変わるかで山を広げる（広げた分だけ暗くなるので明るさの合計は変わらない）
          vec3 dnx = dFdx(N), dny = dFdy(N);
          float kr = min(0.32 * (dot(dnx, dnx) + dot(dny, dny)), 0.18);
          al = min(1.0, al + kr);
          float den = ndh * ndh * (al - 1.0) + 1.0;
          float D = al / (PI * den * den);
          float fh = 0.02 + 0.98 * pow(1.0 - max(dot(V, H), 0.0), 5.0);
          float farGlint = mix(1.0, 0.5, smoothstep(500.0, 7000.0, dist));
          col += sunColor * min(D * fh * 0.25 / max(ndv, 0.09), 40.0) * sunPower * smoothstep(-0.03, 0.03, sunDir.y) * directShade * farGlint;
          // 細かいきらめき：近くのさざ波の向き（2 枚の細かい波を強めた面）で、ずっと鋭い光を点々と光らせる
          vec3 Nf = normalize(vec3(-(slope.x + sd.x * 0.35 * nearD + sc.y * 0.2), 1.0, -(slope.y + sd.y * 0.35 * nearD - sc.x * 0.2)));
          vec3 dfx = dFdx(Nf), dfy = dFdy(Nf);   // 枝の外で取る（枝の中の微分は決まりが無い）
          if (nearC > 0.0) {
            float ndh2 = max(dot(Nf, H), 0.0);
            float a2 = 0.035 * 0.035; a2 *= a2;
            a2 = min(1.0, a2 + min(0.32 * (dot(dfx, dfx) + dot(dfy, dfy)), 0.18));
            float den2 = ndh2 * ndh2 * (a2 - 1.0) + 1.0;
            float D2 = a2 / (PI * den2 * den2);
            float spark = smoothstep(0.55, 0.8, d.b * 0.6 + c2.b * 0.4);   // 波の頭だけ
            col += sunColor * min(D2 * fh * 0.0025 / max(ndv, 0.09), 30.0) * spark * nearC * sunPower * smoothstep(0.0, 0.08, sunDir.y) * directShade;
          }

          // 白波
          float cap = smoothstep(0.7, 0.8, crest + (d.b - 0.5) * 0.2 * nearD + (c2.b - 0.5) * 0.12);
          cap *= foam * (1.0 - smoothstep(1200.0, 9000.0, dist)) * mix(0.35, 1.0, calm);
          // 風に沿う白波。近くで崩れる波頭と、あとに残る泡に分ける。
          if (seaLook > 0.0 && dist < 4600.0) {
            float wave = b.b * 0.43 + b2.b * 0.20 + c.b * 0.37;
            float lace = c2.b * 0.46 + d2.b * 0.36 + d.r * 0.18;
            float head = smoothstep(0.628, 0.772, wave + 0.29 * (lace - 0.5));
            float edge = 1.0 - smoothstep(0.018, 0.078, abs(wave - 0.668));
            float spray = smoothstep(0.48, 0.72, lace + 0.28 * (c.r - 0.5));
            float laceK = smoothstep(0.28, 0.76, 0.42 * d.g + 0.58 * c2.r);
            float trail = head * (0.19 + 0.64 * spray + 0.49 * laceK) + edge * spray * 0.41;
            float nearSea = 1.0 - smoothstep(450.0, 4600.0, dist);
            cap = max(cap, trail * foam * nearSea * (0.43 + 0.57 * calm));
          }
          if (swellK > 0.0) {
            float laceK = smoothstep(0.46, 0.73, c.b * 0.47 + c2.b * 0.32 + d2.b * 0.21);
            cap = max(cap, foam * (crestK * laceK * 0.81 + veilK * laceK * 0.23));
            col += vec3(0.006, 0.037, 0.041) * crestK * sunUp * directShade * (1.0 - fres);
          }
          vec3 foamCol = (amb * 1.1 + sunColor * sunUp * 0.9 * mix(0.35, 1.0, directShade)) * 0.62;
          col = mix(col, foamCol, max(cap, clamp(shipFoam, 0.0, 1.0) * 0.92));

          col += vec3(0.68, 0.31, 0.094) * lamp;
          col = mix(col, skyFog(-V), fogAmount(dist));
          gl_FragColor = vec4(col, 1.0);
        }`});this.mesh=new A(Zn(72,128),e),this.mesh.scale.setScalar(95e3),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-5}update(e,t=9e4,n=!0){let r=this.carrier?.group.visible,i=+!!n;this.uniforms.shipLook.value=r?i:-1,this.carrier&&(this.carrier.detail.value=r?i:0),this.mesh.position.set(e.x,0,e.z),this.mesh.scale.setScalar(Math.max(95e3,t*1.02));let a=e=>(e%Yn+Yn)%Yn;this.uniforms.camWrap.value.set(a(e.x),a(e.z))}};function Zn(e,t){let n=[0,0,0],r=[];for(let r=1;r<=e;r++){let i=(Math.exp(7*r/e)-1)/(Math.exp(7)-1);for(let e=0;e<t;e++){let r=e/t*Math.PI*2;n.push(Math.cos(r)*i,0,Math.sin(r)*i)}}let i=(e,n)=>1+(e-1)*t+n%t;for(let e=0;e<t;e++)r.push(0,i(1,e+1),i(1,e));for(let n=1;n<e;n++)for(let e=0;e<t;e++){let t=i(n,e),a=i(n,e+1),o=i(n+1,e+1),s=i(n+1,e);r.push(t,a,o,t,o,s)}let a=new s;return a.setAttribute(`position`,new d(n,3)),a.setIndex(r),a}function Qn(e){return()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function $n(){let e=Qn(21),t=new Float32Array(65536),n=new Float32Array(65536),r=new Float32Array(65536),i=new Float32Array(256),a=new Float32Array(256);for(let e=0;e<256;e++)i[e]=Math.cos(e*2*Math.PI/256),a[e]=Math.sin(e*2*Math.PI/256);for(let o=0;o<64;o++){let o=(e()-.5)*Math.PI*1.15+(e()<.14?Math.PI:0),s=2+Math.floor(e()**1.7*34),c=Math.round(Math.cos(o)*s),l=Math.round(Math.sin(o)*s);if(!c&&!l)continue;let u=(.55+e()*.9)/Math.hypot(c,l)**1.3,d=Math.floor(e()*256);for(let e=0;e<256;e++){let o=e*256,s=l*e+d;for(let e=0;e<256;e++){let d=((c*e+s)%256+256)%256,f=i[d],p=a[d];t[o+e]+=u*f,n[o+e]-=u*c*p,r[o+e]-=u*l*p}}}let o=1/0,s=-1/0,l=0;for(let e=0;e<65536;e++)o=Math.min(o,t[e]),s=Math.max(s,t[e]),l=Math.max(l,Math.abs(n[e]),Math.abs(r[e]));l*=.8;let u=new Uint8Array(262144);for(let e=0;e<65536;e++)u[e*4]=Math.max(0,Math.min(255,127.5+127.5*n[e]/l)),u[e*4+1]=Math.max(0,Math.min(255,127.5+127.5*r[e]/l)),u[e*4+2]=255*(t[e]-o)/(s-o),u[e*4+3]=255;let d=new f(u,256,256,c);return d.wrapS=d.wrapT=me,d.magFilter=ae,d.minFilter=ve,d.generateMipmaps=!0,d.anisotropy=4,d.needsUpdate=!0,d}function er(e,t){for(let n=0,r=0;n<e.length;n=r){for(;r<e.length&&e[r].c===e[n].c;)r++;for(let i=n;i<r;i++){let a=e[i],o=0,s=0,c=0,l=0;for(let u=n;u<r;u++){if(u===i)continue;let n=e[u],r=n.x-a.x,d=n.y-a.y,f=n.z-a.z,p=r*t.x+d*t.y+f*t.z,m=n.size*.4+a.size*.12;if(p<=-m)continue;let h=r-t.x*p,g=d-t.y*p,_=f-t.z*p,v=1-(h*h+g*g+_*_)/(m*m);if(v<=0)continue;let y=k.smoothstep(p/m,-1,.9);o+=v*v*y;let b=v*y*a.size/(m*m);s-=h*b,c-=g*b,l-=_*b}let u=Math.exp(-.78*o);a.light.set(u,s*u,c*u,l*u)}}}function tr(e,t){let n=new Float32Array(t*t),r=381,i=()=>(r=Math.imul(r,1664525)+0x3c6ef35f>>>0)/4294967296;for(let r=0;r<4;r++){let a=((r>>1)*t*2+r%2)*t;n.fill(0);for(let e=0;e<90;e++){let r=t*(e<9?.17:e<32?.086:.044)*(.74+i()*.54),a=i()*Math.PI*2,o=Math.sqrt(i())*t*.44,s=t*.5+Math.cos(a)*o,c=t*.5+Math.sin(a)*o;for(let e=Math.max(0,Math.ceil(c-r));e<=Math.min(t-1,c+r);e++)for(let i=Math.max(0,Math.ceil(s-r));i<=Math.min(t-1,s+r);i++){let a=1-((i-s)**2+(e-c)**2)/(r*r);a>0&&(n[e*t+i]+=r*a*a*.42)}}for(let r=0;r<n.length;r++){let i=(a+Math.floor(r/t)*t+r)*4;n[r]+=e[i]*(t*.1/255)}for(let r=1;r<t-1;r++)for(let i=1;i<t-1;i++){let o=r*t+i,s=(a+r*t+o)*4;e[s+1]=k.clamp(128+(n[o-1]-n[o+1])*64,0,255),e[s+2]=k.clamp(128+(n[o-t]-n[o+t])*64,0,255)}}}var nr=class{mesh;clouds=[];uniforms;puffs=[];aPos;aData;aNrm;aLight;baked=!1;lastSun=new O;geo;lastSort=new O(1e9,0,0);visibleClouds=0;constructor(e,t){let n=rr(7),r=Math.ceil(e/6);for(let t=0;t<r&&this.clouds.length<e;t++){let t=(n()-.5)*64e3,r=-44e3+n()*66e3,i=1300+n()*1100,a=1800+n()*2600,o=3+Math.floor(n()*7);for(let s=0;s<o&&this.clouds.length<e;s++){let e=n()*Math.PI*2,o=Math.sqrt(n())*a,s=t+Math.cos(e)*o,c=r+Math.sin(e)*o,l=340+n()*n()*950;Math.hypot(s,c-800)<3e3||this.clouds.push({x:s,y:i+n()*160,z:c,r:l})}}for(let e=this.clouds.length-1;e>0;e--){let t=Math.floor(n()*(e+1));[this.clouds[e],this.clouds[t]]=[this.clouds[t],this.clouds[e]]}this.visibleClouds=this.clouds.length;for(let[e,r]of this.clouds.entries()){let i=Math.round(t*(.6+r.r/700));for(let t=0;t<i;t++){let t=n()**1.4,i=Math.sqrt(n())*(1-t*.75),a=n()*Math.PI*2,o=Math.cos(a)*i*r.r,s=Math.sin(a)*i*r.r*.8,c=t*r.r*.62,l=r.r*(.95-t*.5)*(.75+n()*.5),u=Math.hypot(o,c*1.6+r.r*.15,s)||1;this.puffs.push({light:new C(1,0,0,0),c:e,x:r.x+o,y:r.y+c+l*.18,z:r.z+s,size:l,rot:n()*Math.PI*2,atlas:Math.floor(n()*4),h:t,nx:o/u,ny:(c*1.6+r.r*.15)/u,nz:s/u,d:0})}}let i=this.puffs.length,a=new N(1,1);this.geo=new E,this.geo.index=a.index,this.geo.setAttribute(`position`,a.attributes.position),this.geo.setAttribute(`uv`,a.attributes.uv),this.aPos=new ne(new Float32Array(i*3),3),this.aData=new ne(new Float32Array(i*4),4),this.aNrm=new ne(new Float32Array(i*4),4),this.aLight=new ne(new Float32Array(i*4),4);for(let e of[this.aPos,this.aData,this.aNrm,this.aLight])e.setUsage(Oe);this.geo.setAttribute(`aPos`,this.aPos),this.geo.setAttribute(`aData`,this.aData),this.geo.setAttribute(`aLight`,this.aLight),this.geo.setAttribute(`aNrm`,this.aNrm),this.geo.instanceCount=i,this.uniforms={puffTex:{value:ir()},billows:{value:0},cloudGrain:{value:null},cloudTime:G.time,relief:{value:0},skyCube:G.skyCube,sunDir:G.sunDir,sunColor:G.sunColor,fogDensity:G.fogDensity,fogTint:G.fogTint,litColor:{value:new _(2,2,2)},shadeColor:{value:new _(1,1,1.2)}};let o=new y({uniforms:this.uniforms,transparent:!0,depthWrite:!1,vertexShader:`
        attribute vec3 aPos; attribute vec4 aData; attribute vec4 aNrm; attribute vec4 aLight;
        varying vec2 vUv; varying vec2 vQuad; varying vec3 vRel; varying vec3 vNrm; varying float vH;
        varying vec3 vRight; varying vec3 vUp;
        varying vec4 vLight; varying vec3 vShape;
        void main(){
          vec3 toCam = normalize(cameraPosition - aPos);
          // 世界の上を基準にした板（機体を傾けても雲が一緒に回らない）
          vec3 right = cross(vec3(0.0, 1.0, 0.0), toCam);
          float rl = length(right);
          right = rl > 0.05 ? right / rl : vec3(1.0, 0.0, 0.0);
          vec3 up = normalize(cross(toCam, right));
          float cs = cos(aData.y), sn = sin(aData.y);
          vec2 q = vec2(position.x * cs - position.y * sn, position.x * sn + position.y * cs);
          vec3 wp = aPos + (right * q.x + up * q.y) * aData.x;
          vRel = wp - cameraPosition;
          vQuad = q * 2.0;
          vRight = right; vUp = up;
          vNrm = aNrm.xyz; vH = aData.w;
          vLight = aLight;
          vShape = vec3(cs, sn, aNrm.w + right.y * q.x + up.y * q.y);
          vec2 cell = vec2(mod(aData.z, 2.0), floor(aData.z / 2.0));
          vUv = (uv + cell) * 0.5;
          gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
        }`,fragmentShader:`
        precision highp float;
        uniform sampler2D puffTex;
        uniform float relief, billows, cloudTime;
        uniform sampler2D cloudGrain;
        uniform vec3 sunDir; uniform vec3 sunColor;
        uniform vec3 litColor; uniform vec3 shadeColor;
        varying vec2 vUv; varying vec2 vQuad; varying vec3 vRel; varying vec3 vNrm; varying float vH;
        varying vec3 vRight; varying vec3 vUp;
        varying vec4 vLight; varying vec3 vShape;
        ${cn}
        void main(){
          vec4 t = texture2D(puffTex, vUv);
          vec2 dx = dFdx(vUv), dy = dFdy(vUv);
          float alpha = t.a;
          if (alpha < 0.01) discard;
          float dist = length(vRel);
          vec3 view = vRel / dist;
          // 綿を球に見立てた向き ＋ 雲の中での位置から出した向き
          float zz = sqrt(max(0.0, 1.0 - dot(vQuad, vQuad) * 0.8));
          vec3 ball = normalize(vRight * vQuad.x + vUp * vQuad.y - view * zz);
          vec3 n = normalize(vNrm * 0.9 + ball * 0.75);
          float light = clamp(dot(n, sunDir) * 0.6 + 0.5, 0.0, 1.0);
          light *= mix(0.55, 1.0, vH);               // 底は暗い
          light *= 0.82 + 0.3 * t.r;                 // こまかい濃淡
          // 日の当たる上面と厚みのある底。綿の模様を使い、光の境界を少し崩す。
          if (relief > 0.0) {
            float top = smoothstep(0.04, 0.86, vH + 0.22 * ball.y);
            float facing = dot(n, sunDir) + 0.32 * (t.r - 0.5);
            light = 0.06 + 0.24 * top + (0.40 + 0.30 * top) * smoothstep(-0.48, 0.76, facing);
          }
          vec3 col = mix(shadeColor, litColor, light);
          // 太陽を背にした雲の縁が光る
          float toSun = max(dot(view, sunDir), 0.0);
          col += sunColor * pow(toSun, 10.0) * (1.0 - alpha) * (2.4 + relief * (0.9 * vH - 0.45));
          // 光源側の膨らみと、ほかの塊の陰に入った部分。遠方は元の雲に戻す。
          if (billows > 0.0 && dist < 24000.0) {
            float k = 1.0 - smoothstep(8500.0, 24000.0, dist);
            // 島の細部用の周期ノイズを共用し、近い雲だけ内側と縁をゆっくり変化させる。
            float grain = 0.0;
            if (dist < 8500.0) {
              vec2 drift = vec2(0.0028, -0.0019) * cloudTime;
              float a = textureGrad(cloudGrain, vUv * 4.8 + drift, dx * 4.8, dy * 4.8).r;
              float b = textureGrad(cloudGrain, vUv.yx * 14.0 - drift, dx.yx * 14.0, dy.yx * 14.0).r;
              grain = (a + 0.56 * b - 1.06) * (1.0 - smoothstep(2300.0, 8500.0, dist));
            }
            vec2 grad = mat2(vShape.x, vShape.y, -vShape.y, vShape.x) * ((t.gb - 0.502) * 2.0);
            vec3 bump = (vRight * grad.x + vUp * grad.y) * (1.0 - smoothstep(3000.0, 11500.0, dist));
            vec3 face = normalize(vNrm * 0.66 + ball + bump * 0.87);
            float direct = smoothstep(-0.42, 0.94, dot(face, sunDir) + 0.53 * grain);
            float sky = smoothstep(-0.18, 0.85, vShape.z + 0.22 * vH);
            float through = clamp(vLight.x + dot(vLight.yzw, ball) * 0.67, 0.0, 1.0);
            float diffuse = 0.018 + 0.095 * sky + (0.43 + 0.48 * sky) * direct * (0.08 + 0.92 * through);
            vec3 floorCol = shadeColor * mix(0.44, 0.84, sky);
            vec3 cloud = mix(floorCol, litColor, clamp(diffuse, 0.0, 1.0));
            cloud *= clamp(0.94 + 0.22 * grain + (t.r - 0.5) * 0.14, 0.77, 1.14);
            float rim = smoothstep(-0.66, 0.48, dot(ball + bump * 0.61, sunDir) + grain * 0.63);
            float halo = pow(toSun, 7.0) * (0.24 + 0.76 * through) * (0.30 + 1.52 * rim);
            float edge = clamp(alpha + 3.3 * alpha * (1.0 - alpha) * grain, 0.0, 1.0);
            cloud += sunColor * halo * (0.12 + 2.96 * pow(1.0 - edge, 1.55));
            col = mix(col, cloud, k);
            float base = smoothstep(-0.21, -0.026, vShape.z + 0.072 * (t.r - 0.5));
            alpha = mix(alpha, smoothstep(0.065, 0.74, edge) * base, k);
          }
          col = mix(col, skyFog(view), fogAmount(dist) * 0.92);
          alpha *= smoothstep(30.0, 420.0, dist);     // 中へ入る時は薄く（画面の白さは別に足す）
          alpha *= 1.0 - smoothstep(42000.0, 60000.0, dist);
          gl_FragColor = vec4(col, alpha * 0.94);
        }`});this.mesh=new A(this.geo,o),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-2,this.write()}setBillows(e,t){if(this.uniforms.billows.value=+!!e,!(!e||this.lastSun.distanceToSquared(t)<1e-9)){if(!this.baked){let e=this.uniforms.puffTex.value;tr(e.image.data,e.image.width/2),e.needsUpdate=!0,this.baked=!0}er(this.puffs,t),this.lastSun.copy(t),this.lastSort.set(1e9,0,0)}}setAmount(e){this.visibleClouds=Math.max(1,Math.round(this.clouds.length*e)),this.lastSort.set(1e9,0,0)}shadowMap;shadowKey=``;seaShadow(e){let t=[this.visibleClouds,e.x,e.y,e.z].join(`/`);if(this.shadowMap&&t===this.shadowKey)return this.shadowMap;let{x:n,y:r,z:i}=Yt,a=512/i,s=this.shadowMap??=new f(new Uint8Array(524288),512,512,o),c=s.image.data;c.fill(0);let l=new Float32Array(262144),u=Math.max(.2,e.y);for(let t of this.puffs){if(t.c>=this.visibleClouds)continue;let i=(t.x-t.y*e.x/u-n)*a-.5,o=(t.z-t.y*e.z/u-r)*a-.5,s=(t.size*.65+220)*a;for(let e=Math.max(1,Math.ceil(o-s));e<=Math.min(510,o+s);e++)for(let n=Math.max(1,Math.ceil(i-s));n<=Math.min(510,i+s);n++){let r=Math.max(0,1-((n-i)**2+(e-o)**2)/(s*s)),a=2*(e*512+n),u=Math.floor((255-c[a])*r*r*.48);c[a]+=u,l[a>>1]+=u*t.y/4096}}for(let e=0;e<l.length;e++)c[2*e+1]=Math.min(255,Math.round(l[e]));return s.minFilter=ve,s.magFilter=ae,s.generateMipmaps=!0,s.needsUpdate=!0,this.shadowKey=t,s}update(e){if(e.distanceToSquared(this.lastSort)<1600)return;this.lastSort.copy(e);let t=this.visibleClouds,n=this.sorted,r=0;for(let i of this.puffs)i.c>=t||(i.d=(i.x-e.x)**2+(i.y-e.y)**2+(i.z-e.z)**2,n[r++]=i);n.length=r,n.sort((e,t)=>t.d-e.d),this.write(n)}sorted=[];write(e=this.puffs){let t=this.aPos.array,n=this.aData.array,r=this.aNrm.array;for(let i=0;i<e.length;i++){let a=e[i];t[i*3]=a.x,t[i*3+1]=a.y,t[i*3+2]=a.z,n[i*4]=a.size,n[i*4+1]=a.rot,n[i*4+2]=a.atlas,n[i*4+3]=a.h,r[i*4]=a.nx,r[i*4+1]=a.ny,r[i*4+2]=a.nz,r[i*4+3]=(a.y-this.clouds[a.c].y)/a.size,this.aLight.setXYZW(i,a.light.x,a.light.y,a.light.z,a.light.w)}for(let t of[this.aPos,this.aData,this.aNrm,this.aLight])t.clearUpdateRanges(),e.length&&t.addUpdateRange(0,e.length*t.itemSize),t.needsUpdate=!0;this.geo.instanceCount=e.length}densityAt(e){let t=0,n=this.visibleClouds;for(let r=0;r<n;r++){let n=this.clouds[r],i=(e.y-(n.y+n.r*.25))/(n.r*.42);if(i<-1||i>1)continue;let a=(e.x-n.x)/(n.r*.9),o=(e.z-n.z)/(n.r*.75),s=Math.sqrt(a*a+i*i+o*o);s<1&&(t=Math.max(t,Math.min(1,(1-s)*2.2)))}return t}};function rr(e){return()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function ir(){let e=new Uint8Array(262144),t=rr(99);for(let n=0;n<4;n++){let r=n%2*128,i=Math.floor(n/2)*128,a=[];for(let e=0;e<4;e++){let n=4<<e;a.push(new Float32Array((n+1)*(n+1)).map(()=>t()))}let o=(e,t)=>{let n=0,r=.5,i=0;for(let o=0;o<4;o++){let s=4<<o,c=a[o],l=e*s,u=t*s,d=Math.min(s-1,Math.floor(l)),f=Math.min(s-1,Math.floor(u)),p=l-d,m=u-f,h=p*p*(3-2*p),g=m*m*(3-2*m),_=c[f*(s+1)+d],v=c[f*(s+1)+d+1],y=c[(f+1)*(s+1)+d],b=c[(f+1)*(s+1)+d+1];n+=r*((_+(v-_)*h)*(1-g)+(y+(b-y)*h)*g),i+=r,r*=.5}return n/i};for(let t=0;t<128;t++)for(let n=0;n<128;n++){let a=(n+.5)/128,s=(t+.5)/128,c=Math.hypot(a-.5,s-.5)*2,l=o(a,s),u=(1-c)*1.5+(l-.5)*1.5;u=Math.max(0,Math.min(1,u*1.25)),u=u*u*(3-2*u),u*=Math.max(0,Math.min(1,(1-c)*6));let d=((i+t)*256+r+n)*4;e[d]=255*Math.max(0,Math.min(1,l*1.3-.15)),e[d+1]=e[d+2]=255,e[d+3]=255*u}}let n=new f(e,256,256,c);return n.magFilter=ae,n.minFilter=ae,n.needsUpdate=!0,n}function ar(){let e=new N(1,1,96,96).rotateX(-Math.PI/2),t=e.attributes.position,n=new Uint8Array(t.count),r=Math.cbrt(21e3/22e4)**2/4;for(let e=0;e<t.count;e++)t.getX(e)**2+t.getZ(e)**2<r&&(n[e]=1);let i=e.index.array,a=0;for(let e=0;e<i.length;e+=3){let t=i[e],r=i[e+1],o=i[e+2];n[t]&&n[r]&&n[o]||(i[a++]=t,i[a++]=r,i[a++]=o)}return e.setDrawRange(0,a),e}var or=class{deck;cirrus;wisps;deckU;cirU;wispPos;wispMat;constructor(e,t,n){let r=n?3:5;this.deckU={relief:{value:0},litColor:e,shadeColor:t,sunDir:G.sunDir,skyCube:G.skyCube,fogDensity:G.fogDensity,fogTint:G.fogTint,curv:G.curv,cover:{value:.5}},this.deck=new A(ar(),new y({uniforms:this.deckU,transparent:!0,depthWrite:!1,side:2,defines:{OCT:r},vertexShader:`
        varying vec3 vW;
        ${K}
        void main(){
          // 板の頂点は中心ほど細かく（遠くは粗くてよい）
          vec2 q = position.xz * 2.0; float r = length(q);
          vec2 xz = q * (r * r) * 220000.0;
          vec3 w = vec3(cameraPosition.x + xz.x, 1900.0, cameraPosition.z + xz.y);
          vW = w;
          gl_Position = projectionMatrix * viewMatrix * vec4(curveDrop(w), 1.0);
        }`,fragmentShader:`
        precision highp float;
        uniform vec3 litColor, shadeColor, sunDir; uniform float cover, relief;
        varying vec3 vW;
        ${cn}
        ${Wt}
        void main(){
          vec3 rel = vW - cameraPosition; float d = length(rel);
          float hd = length(rel.xz);
          float fadeIn = smoothstep(22000.0, 40000.0, hd);
          // 濃さは最大1。ノイズを求める前に、最終的に透明になる範囲を除く。
          float edge = smoothstep(0.004, 0.04, abs(rel.y) / d);
          if (fadeIn * edge < 0.009) discard;
          vec2 p = vW.xz / 9000.0;
          float big = clNoise(vW.xz / 60000.0 + 3.0);          // 雲の多い所と晴れ間
          float n = clFbm(p);
          float c = n + (big - 0.5) * 0.5 - (1.0 - cover) * 0.75 + 0.1;
          float a = smoothstep(0.38, 0.62, c) * fadeIn * edge;
          if (a < 0.01) discard;
          // 厚い所ほど上が明るい（下から見ると底は暗い）
          float thick = smoothstep(0.4, 0.85, c);
          float fromAbove = step(1900.0, cameraPosition.y);
          vec3 col = mix(shadeColor, litColor, mix(0.35 + 0.25 * thick, 0.6 + 0.4 * thick, fromAbove) * (0.75 + 0.25 * clamp(sunDir.y * 3.0, 0.0, 1.0)));
          if (relief > 0.0) {
            // 太陽の方向へ少しずらした雲の厚みから、遠くの雲にも陰影を付ける。
            float slope = clNoise(p - sunDir.xz * 0.22) - clNoise(p + sunDir.xz * 0.22);
            float light = mix(0.37 - 0.23 * thick, 0.54 + 0.34 * thick, fromAbove);
            col = mix(shadeColor, litColor, clamp(light + 0.85 * slope, 0.0, 1.0));
          }
          col = mix(col, skyFog(rel / d), fogAmount(d) * 0.97);
          gl_FragColor = vec4(col, a * 0.9 * (1.0 - smoothstep(0.85, 1.0, fogAmount(d))));
        }`})),this.deck.frustumCulled=!1,this.deck.renderOrder=-3,this.cirU={litColor:e,sunDir:G.sunDir,sunColor:G.sunColor,skyCube:G.skyCube,fogDensity:G.fogDensity,fogTint:G.fogTint,curv:G.curv,show:{value:0},cover:Ht},this.cirrus=new A(new N(1,1,64,64).rotateX(-Math.PI/2),new y({uniforms:this.cirU,transparent:!0,depthWrite:!1,side:2,defines:{OCT:r},vertexShader:`
        varying vec3 vW;
        ${K}
        void main(){
          vec2 q = position.xz * 2.0; float r = length(q);
          vec2 xz = q * (r * r) * 260000.0;
          vec3 w = vec3(cameraPosition.x + xz.x, 9500.0, cameraPosition.z + xz.y);
          vW = w;
          gl_Position = projectionMatrix * viewMatrix * vec4(curveDrop(w), 1.0);
        }`,fragmentShader:`
        precision highp float;
        uniform vec3 litColor, sunDir, sunColor; uniform float show, cover;
        varying vec3 vW;
        ${cn}
        ${Wt}
        ${Gt}
        void main(){
          vec3 rel = vW - cameraPosition; float d = length(rel);
          float a = cirrusDensity(vW.xz, cover) * 0.38 * show;
          a *= 1.0 - smoothstep(150000.0, 240000.0, d);
          a *= smoothstep(0.015, 0.12, abs(rel.y) / d);   // すれすれに見ると模様がつぶれて白い霞になるので消す
          if (a < 0.01) discard;
          vec3 col = litColor * 0.95 + sunColor * pow(max(dot(rel / d, sunDir), 0.0), 8.0) * 0.6;
          col = mix(col, skyFog(rel / d), fogAmount(d) * 0.6);
          gl_FragColor = vec4(col, a);
        }`})),this.cirrus.frustumCulled=!1,this.cirrus.renderOrder=-4;let a=n?40:70;this.wispPos=new Float32Array(a*3);let o=new Float32Array(a);for(let e=0;e<a;e++){for(let t=0;t<3;t++)this.wispPos[e*3+t]=(Math.random()-.5)*180;o[e]=Math.random()}let c=new s;c.setAttribute(`position`,new w(this.wispPos,3)),c.setAttribute(`seed`,new w(o,1)),this.wispMat=new y({uniforms:{k:{value:0},litColor:e,shadeColor:t},transparent:!0,depthWrite:!1,vertexShader:`
        attribute float seed; varying float vS; varying float vK;
        uniform float k;
        void main(){
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          float dist = -mv.z;
          gl_PointSize = clamp((26.0 + seed * 22.0) * projectionMatrix[1][1] * 300.0 / max(dist, 1.0), 2.0, 380.0);
          vS = seed;
          vK = k * smoothstep(3.0, 14.0, dist) * (1.0 - smoothstep(60.0, 90.0, dist));   // 目の前で急に大きくならない・遠くは消える
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform vec3 litColor, shadeColor;
        varying float vS; varying float vK;
        void main(){
          vec2 c = gl_PointCoord - 0.5;
          float r = length(c) * 2.0;
          float a = pow(max(0.0, 1.0 - r), 1.6) * (0.75 + 0.25 * sin(vS * 40.0 + c.x * 6.0 + c.y * 4.0));
          if (a * vK < 0.004) discard;
          gl_FragColor = vec4(mix(shadeColor, litColor, 0.55 + 0.45 * (0.5 - c.y)), a * vK * 0.5);
        }`}),this.wisps=new i(c,this.wispMat),this.wisps.frustumCulled=!1,this.wisps.renderOrder=4}setAmount(e,t=!1){this.deckU.relief.value=+!!t,this.deckU.cover.value=(t?.26:.12)+e*.36,this.cirU.cover.value=.2+e*.3}update(e,t){let n=Vt.value>0?k.smoothstep(-e.z,36e3,54e3):0;if(this.cirU.show.value=Math.max(n,k.smoothstep(e.y,5e3,8e3)),this.cirrus.visible=this.cirU.show.value>.001,this.wispMat.uniforms.k.value=t,this.wisps.visible=t>.01,!this.wisps.visible)return;let r=this.wispPos,i=[e.x,e.y,e.z];for(let e=0;e<r.length;e+=3)for(let t=0;t<3;t++){let n=r[e+t]-i[t];n>90?r[e+t]-=180*Math.ceil((n-90)/180):n<-90&&(r[e+t]+=180*Math.ceil((-n-90)/180))}this.wisps.geometry.attributes.position.needsUpdate=!0}setVisible(e){this.deck.visible=e,e||(this.cirrus.visible=!1,this.wisps.visible=!1)}},sr={uniforms:{tDiffuse:{value:null},rain:{value:0},skyWash:{value:0},heatAxis:{value:new C},heat:{value:new O},exposure:{value:.56},saturation:{value:1},contrast:{value:1},shadowTint:{value:new O(1,1,1)},lightTint:{value:new O(1,1,1)},vignette:{value:.32},aberration:{value:0},whiteout:{value:0},whiteColor:{value:new O(1,1,1)},hurt:{value:0},gray:{value:0},passage:{value:0},fade:{value:0},time:{value:0},grainMove:{value:1},aspect:{value:1}},vertexShader:`
    varying vec2 vUv;
    void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
    precision highp float;
    uniform sampler2D tDiffuse;
    uniform float rain, skyWash;
    uniform vec4 heatAxis;
    uniform vec3 heat;
    uniform float exposure, saturation, contrast, vignette, aberration, whiteout, hurt, gray, fade, time, aspect, grainMove;
    uniform vec3 shadowTint, lightTint, whiteColor;
    varying vec2 vUv;

    // ACES（three.js と同じ近似）
    vec3 rrtOdt(vec3 v){ vec3 a = v * (v + 0.0245786) - 0.000090537; vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081; return a / b; }
    vec3 aces(vec3 c){
      const mat3 inM = mat3(vec3(0.59719, 0.07600, 0.02840), vec3(0.35458, 0.90834, 0.13383), vec3(0.04823, 0.01566, 0.83777));
      const mat3 outM = mat3(vec3(1.60475, -0.10208, -0.00327), vec3(-0.53108, 1.10813, -0.07276), vec3(-0.07367, -0.00605, 1.07602));
      c *= exposure / 0.6;
      return clamp(outM * rrtOdt(inM * c), 0.0, 1.0);
    }
    uniform float passage;
    vec3 toSRGB(vec3 c){ return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

    void main(){
      vec2 c = vUv - 0.5;
      float r2 = dot(c * vec2(aspect, 1.0), c * vec2(aspect, 1.0));
      vec2 uv = vUv;
      if (heat.x > 0.0) {
        vec2 scale = vec2(aspect, 1.0);
        vec2 p = (uv - heatAxis.xy) * scale;
        vec2 axis = (heatAxis.zw - heatAxis.xy) * scale;
        float along = dot(p, axis) / max(dot(axis, axis), 1e-6);
        float radius = heat.y * (0.65 + 0.85 * clamp(along, 0.0, 1.0));
        float across = length(p - along * axis) / max(radius, 0.0001);
        if (along > 0.0 && along < 1.0 && across < 1.0) {
          float mask = smoothstep(0.0, 0.16, along) * (1.0 - smoothstep(0.36, 1.0, along))
                     * (1.0 - smoothstep(0.08, 1.0, across));
          float t = heat.z;
          vec2 q = p / heat.y;
          vec2 wave = vec2(sin(q.y * 14.0 + 5.0 * q.x - t * 11.0), sin(q.x * 12.0 - 4.0 * q.y + t * 13.0));
          wave += 0.55 * sin(q.yx * 27.0 + wave.yx - t * 19.0);
          uv = clamp(uv + wave * heat.x * mask * min(0.0024, heat.y * 0.065) / scale, 0.0, 1.0);
        }
      }
      vec3 col;
      if (aberration > 0.0005) {
        vec2 off = c * r2 * aberration;
        col = vec3(texture2D(tDiffuse, uv + off).r, texture2D(tDiffuse, uv).g, texture2D(tDiffuse, uv - off).b);
      } else col = texture2D(tDiffuse, uv).rgb;

      // 雲の中：上が明るく下が少し暗い白（光は雲の上から来る）。流れる霧のかたまりは cloudLayers.ts の wisps
      col = mix(col, whiteColor * (0.86 + 0.24 * vUv.y), whiteout);
      if (skyWash > 0.0) {
        float y = dot(col,vec3(0.2126,0.7152,0.0722));
        vec3 overcast = mix(col, y * vec3(0.80, 0.91, 1.03), 0.66);
        col = mix(col, overcast * 0.77 / (1.0 + y * 0.41), skyWash);
        if (rain > 0.0) {
          // 雨は決まった速度で流し、視界の中央は薄くする。
          vec2 st = vec2((vUv.x * aspect + 0.195 * vUv.y) * 167.0, vUv.y * 16.0);
          float speed = 12.0 + 7.0 * hash(vec2(floor(st.x), 1.0));
          st.y += time * speed;
          vec2 local = abs(fract(st) - 0.5);
          float line = (1.0 - smoothstep(0.023,0.19,local.x)) * (1.0 - smoothstep(0.05,0.39,local.y));
          float streak = line * smoothstep(0.77, 0.98, hash(floor(st)));
          col += rain * streak * (0.23 + 0.77 * smoothstep(0.015,0.32,r2))
            * vec3(0.51,0.59,0.67) * (0.18 + min(y,1.0));
        }
      }
      col = aces(max(col, 0.0));

      // 色調：暗い所と明るい所に別の色味、彩度、コントラスト
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col *= mix(shadowTint, lightTint, smoothstep(0.0, 0.7, l));
      col = mix(vec3(l), col, saturation);
      // コントラストは見た目の明るさ（平方根）で 0.5 を中心に伸ばす。線形のまま 0.5 を中心にすると、
      // 暗い色（約 0.04 以下）が 0 に切り捨てられて、夕方の海と空が黒くつながっていた
      vec3 pc = (sqrt(max(col, vec3(0.0))) - 0.5) * contrast + 0.5;
      col = max(pc, vec3(0.0)); col *= col;
      // 明るい雲や金属でいずれかの色が飽和する手前から、色比を保って圧縮。
      float peak = max(max(col.r, col.g), col.b);
      float excess = max(peak - 0.81, 0.0);
      if (peak > 0.81) col *= (0.81 + 0.19 * excess / (0.19 + excess)) / peak;

      // 高 G で視界が灰色に狭まる
      if (gray > 0.001) {
        float g2 = dot(col, vec3(0.3, 0.59, 0.11));
        col = mix(col, vec3(g2) * 0.85, gray * 0.85);
        col *= 1.0 - gray * smoothstep(0.05, 0.55, r2) * 0.95;
      }
      // 横長画面の左右だけが黒く沈むのを抑える。中央の明るさは保つ。
      vec2 edge = c * vec2(min(aspect, 1.55), 1.0);
      col *= 1.0 - vignette * 0.86 * smoothstep(0.12, 0.85, dot(edge, edge));
      col += vec3(0.75, 0.04, 0.02) * hurt * smoothstep(0.08, 0.6, r2);

      col = toSRGB(clamp(col, 0.0, 1.0));
      // 画素単位の軽いディザ。高画質だけ時間変化を残し、暗部では弱める。
      vec2 cell = floor(gl_FragCoord.xy) + floor(fract(time) * 24.0) * grainMove;
      float noise = fract(52.982 * fract(dot(cell, vec2(0.06711,0.005837))));
      col += (noise - 0.5) * mix(0.003, 0.009, smoothstep(0.015,0.24,l));
      col *= 1.0 - fade;
      // 地球と宇宙が入れ替わる瞬間だけ、青い大気の縁でつなぐ。
      if (passage != 0.0 && fade > 0.0) {
        float x = (vUv.x - 0.5) * min(aspect, 2.3);
        float h = vUv.y - (0.38 - 0.14 * x*x + 0.09 * fade);
        vec3 light = passage > 0.0 ? vec3(0.13,0.46,0.83) : vec3(0.91,0.42,0.17);
        float rim = exp(-abs(h) * 49.0);
        float air = exp(-abs(h) * 9.0) * smoothstep(-0.09,0.0,h);
        vec3 haze = vec3(0.012,0.028,0.073) + light * (0.43 * rim + 0.40 * air);
        haze += vec3(0.14,0.22,0.33) * exp(-abs(h) * 160.0);
        col += haze * fade;
      }
      gl_FragColor = vec4(col, 1.0);
    }`},cr=new D,lr=class{composer;bloom;final;fxaa;u;mobile;target;constructor(e,t,r,i,a=!1){this.mobile=a,this.target=new n(4,4,{type:m,samples:i===`high`&&!a?4:0,depthBuffer:!0}),this.composer=new ce(e,this.target),this.composer.setPixelRatio(1),a&&(this.composer.renderTarget1.depthBuffer=!1),this.composer.addPass(new xe(t,r)),this.bloom=new he(new D(256,256),.35,.5,2.4),this.composer.addPass(this.bloom),this.final=new le(sr),this.u=this.final.uniforms,this.composer.addPass(this.final),this.fxaa=new se,this.composer.addPass(this.fxaa),this.setQuality(i)}heatStart=new O;heatEnd=new O;heatBack=new O;setHeat(e,t,n,r){let i=this.u.heat.value,a=this.heatStart,o=this.heatEnd;i.x=0;let s=k.smoothstep(n,.54,1);if(s===0)return;let c=this.heatBack.set(0,0,1).applyQuaternion(t.root.quaternion);t.nozzleWorld(0,a).lerp(t.nozzleWorld(1,o),.5);let l=e.position.distanceTo(a);if(l<5||l>145)return;let u=o.subVectors(e.position,a).dot(c)/l;if(u<=-.25||(a.addScaledVector(c,1.6),o.copy(a).addScaledVector(c,9+s*5),a.applyMatrix4(e.matrixWorldInverse),o.applyMatrix4(e.matrixWorldInverse),a.z>-2||o.z>-2))return;let d=Math.min(.095,e.projectionMatrix.elements[5]*1.15/-a.z);a.applyMatrix4(e.projectionMatrix),o.applyMatrix4(e.projectionMatrix);let f=.5*Math.hypot((a.x-o.x)*e.aspect,a.y-o.y),p=s*k.smoothstep(u,-.25,.2)*k.smoothstep(f,.03,.12)*(1-k.smoothstep(l,65,145));this.u.heatAxis.value.set(a.x,a.y,o.x,o.y).multiplyScalar(.5).addScalar(.5),i.set(p,d,r%(2*Math.PI))}setQuality(e){this.bloom.enabled=e!==`low`,this.fxaa.enabled=e===`mid`||e===`high`&&this.mobile,this.mobile&&(this.final.needsSwap=this.fxaa.enabled),this.u.grainMove.value=+(e===`high`&&!this.mobile);let t=e===`high`&&!this.mobile?4:0;for(let e of[this.composer.renderTarget1,this.composer.renderTarget2])e.samples!==t&&(e.samples=t,e.dispose())}setSize(e,t,n){this.composer.setSize(e*n,t*n),this.u.aspect.value=e/t}render(e){this.u.time.value+=e,this.composer.render(e)}inset=null;renderInset(e,t,r,i,a,o,s,c){let l=Math.max(16,Math.round(o*c)),u=Math.max(16,Math.round(s*c));if(!this.inset){let e=re.clone(sr.uniforms),t=new y({uniforms:e,vertexShader:sr.vertexShader,fragmentShader:sr.fragmentShader,depthTest:!1,depthWrite:!1});this.inset={rt:new n(l,u,{type:m,depthBuffer:!0}),quad:new ye(t),u:e}}let d=this.inset,f=d.u,p=this.u;(d.rt.width!==l||d.rt.height!==u)&&d.rt.setSize(l,u);for(let e of[`exposure`,`saturation`,`contrast`,`fade`,`time`])f[e].value=p[e].value;f.shadowTint.value.copy(p.shadowTint.value),f.lightTint.value.copy(p.lightTint.value),f.vignette.value=.18,f.aberration.value=0,f.whiteout.value=0,f.hurt.value=0,f.gray.value=0,f.grainMove.value=0,f.aspect.value=o/s;let h=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1,e.setRenderTarget(d.rt),e.clear(),e.render(t,r),e.shadowMap.autoUpdate=h,e.setRenderTarget(null);let g=e.getSize(cr);e.setViewport(i,g.y-a-s,o,s),e.setScissor(i,g.y-a-s,o,s),e.setScissorTest(!0),f.tDiffuse.value=d.rt.texture,d.quad.render(e),e.setScissorTest(!1),e.setViewport(0,0,g.x,g.y)}},ur=1e3,dr=9,fr=-256e3,pr=-4e5,mr=1200,hr=e=>new _().setHex(e),gr=e=>`vec3(${e.r.toFixed(4)}, ${e.g.toFixed(4)}, ${e.b.toFixed(4)})`,_r=class{mesh;shallows;tilesDrawn=0;landDetail={value:0};sGeo;sAttr;sn=0;geo;tileAttr;ranges=[];bounds=new Map;frustum=new te;m4=new Se;box=new r;cam=new O;n=0;constructor(e,t,n=32,r=3e3){for(let e=0;e<=dr;e++)this.ranges.push(r*2**e);let i=n,a=new Float32Array((i+1)*(i+1)*3);for(let e=0;e<=i;e++)for(let t=0;t<=i;t++){let n=(e*(i+1)+t)*3;a[n]=t/i,a[n+1]=0,a[n+2]=e/i}let o=[];for(let e=0;e<i;e++)for(let t=0;t<i;t++){let n=e*(i+1)+t,r=n+1,a=n+i+1,s=a+1;o.push(n,a,r,r,a,s)}this.geo=new E,this.geo.setAttribute(`position`,new w(a,3)),this.geo.setIndex(o),this.tileAttr=new ne(new Float32Array(mr*4),4),this.tileAttr.setUsage(Oe),this.geo.setAttribute(`tile`,this.tileAttr),this.geo.instanceCount=0;let s=new j({map:e,normalMap:t,normalScale:new D(1.1,1.1),roughness:.95,metalness:0}),c={value:r},l={value:i},u=yn(),d=hr(0xd6c79a),f=hr(6126140),p=hr(2901030),m=hr(9079372),h=hr(7827562),g=hr(5065288),_=hr(0xf2f5f8),v=hr(1454652);s.onBeforeCompile=e=>{ln(e),dn(e),e.uniforms.range0=c,e.uniforms.gridN=l,e.uniforms.landDetail=this.landDetail,e.uniforms.uCity={value:u.map(e=>new C(e.x,e.z,e.r,e.ang))},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
          attribute vec4 tile;
          uniform float range0; uniform float gridN;
          varying vec3 vTerr; varying float vRiver; varying vec2 vCXZ; varying vec3 vLand;
          ${We}`).replace(`#include <beginnormal_vertex>`,`
          vec2 lp = position.xz;
          vec2 wxz = tile.xy + lp * tile.z;
          vec2 dd = wxz - cameraPosition.xz;
          float dist = sqrt(dot(dd, dd) + cameraPosition.y * cameraPosition.y);
          float rEnd = range0 * exp2(tile.w);
          float mk = clamp((dist - rEnd * 0.7) / (rEnd * 0.3), 0.0, 1.0);
          wxz -= fract(lp * gridN * 0.5) * 2.0 / gridN * tile.z * mk;
          float ce = tile.z / gridN;
          float hx, hz;
          vec4 cs = contSample3(wxz, ce, hx, hz);   // = contSample(wxz)。hx・hz は (ce,0)・(0,ce) 先の高さ（3 点まとめると乱数を使い回せて軽い）
          vec3 objectNormal = normalize(vec3(cs.x - hx, ce, cs.x - hz));
          vec3 contPos = vec3(wxz.x, cs.x, wxz.y);
          // 色：浜・草・森・畑・岩・雪（島と同じ色の考え方）
          float grad = length(vec2(hx - cs.x, hz - cs.x)) / ce;
          float tH = cs.x / 2600.0;
          float patchN = cNoise(wxz / 420.0, 909);
          float fine = cNoise(wxz / 90.0, 919);
          vec3 col;
          if (cs.x < 2.5 + fine * 3.0 && cs.y < 0.03) col = ${gr(d)} * (0.9 + fine * 0.25);
          else {
            col = mix(${gr(f)}, ${gr(p)}, smoothstep(0.38, 0.62, patchN + tH * 0.9));
            // 平野の畑（ゆるく四角い区画のむら）
            vec2 fw = wxz + (vec2(cNoise(wxz / 1700.0, 949), cNoise(wxz / 1700.0, 959)) - 0.5) * 900.0;   // 区画の線をゆがめる
            float fld = step(0.66, cNoise(floor(fw / 520.0) + 0.5, 929)) * (1.0 - smoothstep(0.03, 0.08, grad)) * (1.0 - smoothstep(150.0, 400.0, cs.x));
            col = mix(col, ${gr(m)} * (0.85 + 0.3 * cNoise(floor(fw / 260.0) + 0.5, 939)), fld * 0.5);
            col *= 0.8 + fine * 0.45;
            float rk = smoothstep(0.42, 0.78, grad * 1.6 + tH * 0.5 + (fine - 0.5) * 0.3);
            col = mix(col, mix(${gr(h)}, ${gr(g)}, patchN) * (0.85 + fine * 0.4), rk);
            float sn = smoothstep(2050.0, 2450.0, cs.x + (patchN - 0.5) * 500.0) * (1.0 - smoothstep(0.75, 1.3, grad));
            col = mix(col, ${gr(_)}, sn);
          }
          // 傾き・広域の植生・海岸からの離れ具合を地表の塗り分けに使う。
          vLand = vec3(grad, patchN, cs.y);
          vTerr = col;
          vRiver = cs.w * step(0.0, cs.x);
          vCXZ = wxz;`).replace(`#include <begin_vertex>`,`vec3 transformed = contPos;
          // 地表の細かい絵：タイルごとに 24 km の倍数を引いて uv を小さく保つ（絵は 240 m で繰り返すので継ぎ目は出ない）
          vec2 cuv = (contPos.xz - floor(tile.xy / 24000.0) * 24000.0) / 240.0;
          #ifdef USE_MAP
            vMapUv = cuv;
          #endif
          #ifdef USE_NORMALMAP
            vNormalMapUv = cuv;
          #endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\nvarying vec3 vTerr; varying float vRiver; varying vec2 vCXZ; varying vec3 vLand;\nuniform float landDetail;\nuniform vec4 uCity[${u.length}];
          // 大陸の座標で区画を固定する。カメラや地形タイルの分割に依存しない。
          float parcelHash(vec2 cell) {
            vec3 p = fract(cell.xyx * vec3(0.1031, 0.1030, 0.0973));
            p += dot(p, p.yzx + 33.33);
            return fract((p.x + p.y) * p.z);
          }
          vec3 farmColor(vec2 world, float pixel, float grain) {
            vec2 q = mat2(0.932, 0.362, -0.362, 0.932) * world;
            q += 52.0 * sin(q.yx * 0.0023) + 12.0 * sin(q.yx * 0.006);
            vec2 block = q / vec2(720.0, 520.0);
            vec2 key = floor(block);
            float seed = parcelHash(key);
            vec2 count = vec2(2.0 + floor(seed * 4.0), 2.0 + floor(parcelHash(key + 15.2) * 3.0));
            vec2 p = fract(block) * count;
            float kind = parcelHash(key * 9.0 + floor(p));
            vec2 local = fract(p);
            vec2 edge = min(local, 1.0 - local) * vec2(720.0, 520.0) / count;
            float d = min(edge.x, edge.y);
            vec3 crop = mix(vec3(0.087, 0.166, 0.046), vec3(0.32, 0.355, 0.095), kind);
            if (kind > 0.72) crop = mix(vec3(0.27, 0.16, 0.069), vec3(0.52, 0.41, 0.145), (kind - 0.72) / 0.28);
            // 畝と畦道はそれぞれの幅が画素より小さくなる前に消す。
            float row = seed > 0.5 ? q.x : q.y;
            crop *= 0.9 + grain * 0.18 + 0.067 * sin(row * 0.88) * (1.0 - smoothstep(1.0, 3.6, pixel));
            float lane = (1.0 - smoothstep(0.8, 2.3 + pixel, d)) * (1.0 - smoothstep(1.5, 5.0, pixel));
            float hedge = (1.0 - smoothstep(1.0, 4.0 + pixel, d)) * (1.0 - smoothstep(3.0, 10.0, pixel));
            crop = mix(crop, vec3(0.022, 0.064, 0.023), hedge * 0.86);
            return mix(crop, vec3(0.48, 0.41, 0.26), lane * step(0.37, seed) * 0.84);
          }`).replace(`#include <map_fragment>`,`
          // 細かい絵は 2 つの大きさを混ぜて繰り返しを隠し、遠くでは大きい方へ寄せる
          float fadeD = smoothstep(1200.0, 9000.0, length(vViewPosition));
          float pixel = max(length(dFdx(vCXZ)), length(dFdy(vCXZ)));
          float detailK = landDetail * (1.0 - smoothstep(6500.0, 18500.0, length(vViewPosition)));
          float grain = 0.5, broad = 0.5, strata = 0.5;
          #ifdef USE_MAP
            float t1 = texture2D(map, vMapUv).r;
            vec2 coarseUV = vMapUv * 0.137 + 0.31;
            float t2 = texture2D(map, coarseUV).r;
            float baseTex = mix(t1, t2, 0.35 + 0.5 * fadeD);
            if (landDetail > 0.0) {
              // 区画と同じ大陸座標で地表の模様をつなぐ。勾配は分岐の前に求める。
              vec2 terrainUV = mat2(0.8, -0.6, 0.6, 0.8) * vCXZ / 1540.0;
              vec2 tx = dFdx(terrainUV), ty = dFdy(terrainUV);
              // 標高方向に細かく、山肌に沿って長い岩の層。高い所だけ追加で読む。
              vec2 layerUV = vec2(dot(vCXZ, vec2(0.74, 0.67)) / 770.0,
                                  (vSeaY + dot(vCXZ, vec2(-0.11, 0.06)) + 100.0 * vLand.y) / 295.0);
              vec2 lx = dFdx(layerUV), ly = dFdy(layerUV);
              if (detailK > 0.0) {
                broad = textureGrad(map, terrainUV, tx, ty).r;
                if (vSeaY > 1250.0) strata = textureGrad(map, layerUV, lx, ly).r;
                grain = t1;
                baseTex = mix(baseTex, 0.44 + t1 * 0.17 + broad * 0.19, detailK);
              }
            }
            diffuseColor.rgb *= baseTex * 1.1;
          #endif`).replace(`#include <normal_fragment_maps>`,de.normal_fragment_maps.replace(`mapN.xy *= normalScale;`,`mapN.xy *= normalScale * (1.0 - 0.8 * fadeD) * (1.0 - 0.85 * cityK) * surfaceScale;`)).replace(`#include <color_fragment>`,`
          vec3 terrain = vTerr;
          float surfaceScale = 1.0;
          float waterK = vRiver;
          // 町：地面を灰色の舗装に寄せる（道は cityView.ts が網で描く）
          float cityK = 0.0;
          for (int i = 0; i < ${u.length}; i++) {
            vec4 c = uCity[i];
            vec2 d = vCXZ - c.xy;
            float d2 = dot(d, d);
            if (d2 > c.z * c.z * 1.5) continue;
            float fade = 1.0 - smoothstep(0.85, 1.2, sqrt(d2) / c.z);
            cityK = max(cityK, fade);
          }
          if (detailK > 0.0 && cityK < 1.0) {
            float k = detailK * (1.0 - cityK);
            float h = vSeaY;
            float slope = vLand.x;
            float rough = (broad - 0.59) + (grain - 0.59) * 0.36;
            float inland = smoothstep(0.025, 0.11, vLand.z) * smoothstep(4.0, 13.0, h);
            float plain = inland * (1.0 - smoothstep(0.038, 0.105, slope)) * (1.0 - smoothstep(175.0, 370.0, h));
            float farm = plain * (1.0 - smoothstep(0.48, 0.62, vLand.y + rough * 0.29));
            farm *= (1.0 - smoothstep(0.0, 0.22, vRiver)) * (1.0 - smoothstep(10.0, 37.0, pixel));
            if (farm > 0.001) terrain = mix(terrain, farmColor(vCXZ, pixel, grain), k * farm * 0.93);
            // 標高と傾斜で雪を残す場所を決める。急斜面では岩肌がのぞく。
            float alpine = smoothstep(1250.0, 2050.0, h);
            if (alpine > 0.0) {
              float band = (strata - 0.59) * 0.65 + rough * 0.65;
              float altitude = h + rough * 610.0 + (vLand.y - 0.5) * 510.0 + band * 255.0;
              float cover = smoothstep(2060.0, 2320.0, altitude) *
                (1.0 - smoothstep(0.47, 0.78, slope - band * 0.86 - 0.14 * smoothstep(2450.0, 3300.0, h)));
              vec3 stone = mix(vec3(0.064, 0.067, 0.083), vec3(0.264, 0.232, 0.206), clamp(0.36 + band * 1.42, 0.0, 1.0));
              vec3 snow = mix(vec3(0.50, 0.64, 0.79), vec3(0.94, 0.97, 1.0), clamp(0.68 + band * 0.65, 0.0, 1.0));
              terrain = mix(terrain, mix(stone, snow, cover), k * alpine);
            }
            // 川の中心と浅い岸辺を分ける。水面は地面の凹凸を弱める。
            float channel = smoothstep(0.38, 0.64, vRiver + 0.19 * rough);
            waterK = mix(vRiver, channel, k);
            float reeds = smoothstep(0.01, 0.26, vRiver) * (1.0 - channel);
            terrain = mix(terrain, vec3(0.048, 0.106, 0.044), reeds * k);
            terrain = mix(terrain, vec3(0.32, 0.28, 0.17), k * smoothstep(0.29, 0.48, vRiver + rough * 0.26) * (1.0 - channel));
            surfaceScale = mix(1.0, (0.54 - 0.34 * farm - 0.32 * alpine) * (1.0 - 0.88 * channel), k);
          }
          diffuseColor.rgb *= terrain;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.36, 0.34, 0.31), cityK * 0.7);
          vec3 depthColor = mix(vec3(0.023, 0.146, 0.122), vec3(0.009, 0.056, 0.082), smoothstep(0.52, 0.99, vRiver));
          vec3 riverColor = mix(${gr(v)}, depthColor, detailK * (1.0 - cityK));
          diffuseColor.rgb = mix(diffuseColor.rgb, riverColor, waterK);
          // 市内で建物を置かない川沿いを、芝生・砂利・水際に分ける。道の網は従来のまま。
          float bankK = cityK * detailK * smoothstep(0.24, 0.31, vRiver);
          if (bankK > 0.0) {
            float noiseK = clamp(0.6 * grain + 0.4 * broad, 0.0, 1.0);
            float bank = vRiver + (noiseK - 0.6) * 0.026;
            vec3 lawn = mix(vec3(0.018, 0.042, 0.027), vec3(0.148, 0.231, 0.075), noiseK);
            vec3 bankColor = mix(lawn, vec3(0.28, 0.255, 0.174), smoothstep(0.45, 0.50, bank));
            float stream = smoothstep(0.49, 0.58, bank);
            diffuseColor.rgb = mix(diffuseColor.rgb, mix(bankColor, depthColor, stream), bankK);
            waterK = mix(waterK, stream, bankK);
            surfaceScale = mix(surfaceScale, 0.38, bankK);
          }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.12 + 0.13 * detailK * (1.0 - cityK), waterK);`)},s.customProgramCacheKey=()=>`continent`,this.mesh=new A(this.geo,s),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,this.mesh.name=`Continent`,this.sGeo=new E,this.sGeo.setAttribute(`position`,this.geo.attributes.position),this.sGeo.setIndex(this.geo.index),this.sAttr=new ne(new Float32Array(mr*4),4),this.sAttr.setUsage(Oe),this.sGeo.setAttribute(`tile`,this.sAttr),this.sGeo.instanceCount=0;let b=new y({uniforms:{landDetail:this.landDetail,coastNoise:{value:e},skyCube:G.skyCube,sunDir:G.sunDir,sunColor:G.sunColor,fogDensity:G.fogDensity,fogTint:G.fogTint,time:G.time,curv:G.curv,range0:c,gridN:l},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-8,vertexShader:`
        attribute vec4 tile;
        uniform float range0; uniform float gridN;
        varying float vD; varying vec3 vRel; varying vec2 vXZ;
        ${We}
        ${K}
        void main(){
          vec2 lp = position.xz;
          vec2 wxz = tile.xy + lp * tile.z;
          vec2 dd = wxz - cameraPosition.xz;
          float dist = sqrt(dot(dd, dd) + cameraPosition.y * cameraPosition.y);
          float rEnd = range0 * exp2(tile.w);
          float mk = clamp((dist - rEnd * 0.7) / (rEnd * 0.3), 0.0, 1.0);
          wxz -= fract(lp * gridN * 0.5) * 2.0 / gridN * tile.z * mk;
          vD = -contSample(wxz).x;
          vec3 w = curveDrop(vec3(wxz.x, 0.05, wxz.y));
          vRel = w - cameraPosition; vXZ = w.xz;
          gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
        }`,fragmentShader:`
        precision highp float;
        uniform vec3 sunDir; uniform vec3 sunColor; uniform float time;
        uniform float landDetail; uniform sampler2D coastNoise;
        varying float vD; varying vec3 vRel; varying vec2 vXZ;
        ${cn}
        void main(){
          if (vD < -0.6 || vD > 26.0) discard;
          float dist = length(vRel);
          float shallow = 1.0 - smoothstep(0.0, 26.0, vD);
          vec3 amb = textureLod(skyCube, vec3(0.0, 1.0, 0.0), 7.0).rgb;
          vec3 light = amb * 1.1 + sunColor * smoothstep(-0.02, 0.25, sunDir.y) * 1.4;
          vec3 col = mix(vec3(0.015, 0.2, 0.25), vec3(0.2, 0.52, 0.46), shallow * shallow) * light * 0.55;
          float line;
          if (landDetail > 0.0) {
            // 岸に沿って波頭を進める。白い泡の切れ目は既存の地表テクスチャから取る。
            float lod = clamp(log2(max(dist / 720.0, 1.0)), 0.0, 5.0);
            float swell = textureLod(coastNoise, vXZ / 820.0 + time * vec2(0.001, -0.002), lod).r;
            float foam = textureLod(coastNoise, vXZ / 185.0 + time * vec2(-0.003, 0.005), lod).r;
            float depth = vD + (swell - 0.59) * 0.78 + (foam - 0.59) * 0.25;
            float crest = 0.5 + 0.5 * sin(depth * 4.4 + time * 1.35);
            float wash = 1.0 - smoothstep(-0.12, 0.55, depth);
            line = wash * (0.4 + 0.55 * foam) + (1.0 - smoothstep(0.1, 2.5, depth))
                 * smoothstep(0.54, 0.96, crest) * smoothstep(0.24, 0.82, foam) * 0.74;
            col = mix(vec3(0.013, 0.115, 0.192), vec3(0.096, 0.435, 0.397), shallow * shallow)
                * light * (0.37 + swell * 0.17 + foam * 0.08);
          } else {
            float wob = sin(vXZ.x * 0.045) + sin(vXZ.y * 0.038) * 1.3;
            float wave = sin(vD * 1.9 + time * 1.1 + wob) * 0.5 + 0.5;
            line = smoothstep(2.6, 0.0, vD) * smoothstep(0.35, 0.95, wave) + smoothstep(0.5, -0.2, vD) * 0.8;
          }
          line = clamp(line, 0.0, 1.0) * (1.0 - smoothstep(4000.0, 12000.0, dist));   // 遠くの白い筋はちらつくので消す
          col = mix(col, light * 0.6, line);
          float alpha = max(shallow * shallow * 0.82, line);
          col = mix(col, skyFog(vRel / dist), fogAmount(dist));
          gl_FragColor = vec4(col, alpha);
        }`});this.shallows=new A(this.sGeo,b),this.shallows.frustumCulled=!1,this.shallows.renderOrder=-4,this.shallows.name=`ContinentShallows`}update(e){e.updateMatrixWorld(),this.cam.copy(e.position),this.m4.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.m4),this.n=0,this.sn=0,this.select(fr,pr,dr),this.sGeo.instanceCount=this.sn,this.sAttr.needsUpdate=!0,this.sAttr.addUpdateRange(0,this.sn*4),this.shallows.visible=this.sn>0,this.geo.instanceCount=this.n,this.tileAttr.needsUpdate=!0,this.tileAttr.addUpdateRange(0,this.n*4),this.tilesDrawn=this.n,this.mesh.visible=this.n>0}dist(e,t,n){let r=this.cam,i=Math.max(e-r.x,0,r.x-(e+n)),a=Math.max(t-r.z,0,r.z-(t+n));return Math.sqrt(i*i+a*a+r.y*r.y)}select(e,t,n){let r=ur*2**n,i=this.dist(e,t,r);if(i>this.ranges[n])return!1;if(!this.visible(e,t,r,n))return!0;if(n===0)return this.add(e,t,r,0),!0;if(i>this.ranges[n-1])return this.add(e,t,r,n),!0;let a=r/2;for(let[r,i]of[[e,t],[e+a,t],[e,t+a],[e+a,t+a]])!this.select(r,i,n-1)&&this.visible(r,i,a,n-1)&&this.add(r,i,a,n-1);return!0}add(e,t,n,r){if(this.n>=mr)return;let i=this.tileAttr.array,a=this.n*4;i[a]=e,i[a+1]=t,i[a+2]=n,i[a+3]=r,this.n++;let[o,s]=this.bound(e,t,r);if(o+240<1&&s-240>-30){let i=this.sAttr.array,a=this.sn*4;i[a]=e,i[a+1]=t,i[a+2]=n,i[a+3]=r,this.sn++}}visible(e,t,n,r){let[i,a]=this.bound(e,t,r);if(a<-1)return!1;let o=this.cam,s=Math.max(Math.abs(e-o.x),Math.abs(e+n-o.x)),c=Math.max(Math.abs(t-o.z),Math.abs(t+n-o.z)),l=(s*s+c*c)*G.curv.value;return this.box.min.set(e,i-l-5,t),this.box.max.set(e+n,a+5,t+n),this.frustum.intersectsBox(this.box)}bound(e,t,n){let r=ur*2**n;if(e>P.x1||e+r<P.x0||t>P.z1||t+r<P.z0)return[-300,-300];if(n<3){let n=ur*8;return this.bound(fr+Math.floor((e-fr)/n)*n,pr+Math.floor((t-pr)/n)*n,3)}let i=n*1e12+Math.round((e-fr)/ur)*1e6+Math.round((t-pr)/ur),a=this.bounds.get(i);if(!a&&n>3){let o=r/2,s=1/0,c=-1/0;for(let[r,i]of[[e,t],[e+o,t],[e,t+o],[e+o,t+o]]){let[e,t]=this.bound(r,i,n-1);s=Math.min(s,e),c=Math.max(c,t)}a=[s,c],this.bounds.set(i,a)}if(!a){let n=1/0,o=-1/0;for(let i=0;i<=6;i++)for(let a=0;a<=6;a++){let s=Ue(e+r*a/6,t+r*i/6);n=Math.min(n,s),o=Math.max(o,s)}let s=40+r*.025;a=[n-s,o+s],this.bounds.set(i,a)}return a}},vr=class{strength={value:0};area={value:new O};mask={value:null};target;scene=new v;camera=new we;slope={value:new D};proxy=new ie(new s,new y({uniforms:{slope:this.slope,area:this.area},depthTest:!1,depthWrite:!1,side:2,vertexShader:`
      uniform vec2 slope;
      uniform vec3 area;
      void main() {
        vec3 p = (instanceMatrix * vec4(position, 1.0)).xyz;
        // 建物の裾は地中に約1.2 m埋まっている。
        float h = max(0.0, p.y - instanceMatrix[3].y - 1.2);
        gl_Position = vec4((p.xz - h * slope) * area.z * 2.0, 0.0, 1.0);
      }`,fragmentShader:`void main() { gl_FragColor = vec4(1.0); }`}),0);lastCity=-1;lastSun=new O;constructor(){this.scene.background=new _(0),this.proxy.frustumCulled=!1,this.scene.add(this.proxy)}attach(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey();e.customProgramCacheKey=()=>n+`-city-shade`,e.onBeforeCompile=(n,r)=>{t.call(e,n,r),n.uniforms.cityMask=this.mask,n.uniforms.cityArea=this.area,n.uniforms.cityStrength=this.strength,n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vCityPos;`).replace(`#include <project_vertex>`,`vCityPos = (modelMatrix * vec4(transformed, 1.0)).xz;
#include <project_vertex>`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
          varying vec2 vCityPos;
          uniform vec3 cityArea;
          uniform float cityStrength;
          uniform sampler2D cityMask;`).replace(`#include <alphamap_fragment>`,`#include <alphamap_fragment>
          if (cityStrength > 0.0) {
            vec2 coord = (vCityPos - cityArea.xy) * cityArea.z;
            float edge = max(abs(coord.x), abs(coord.y));
            if (edge < 0.5) {
              float shade = textureLod(cityMask, coord + 0.5, 0.0).r;
              shade *= cityStrength * (1.0 - smoothstep(0.44, 0.5, edge));
              diffuseColor.rgb *= mix(vec3(1.0), vec3(0.27, 0.34, 0.46), shade);
            }
          }`)}}update(e,t,r,i){let a=this.target??=new n(1024,1024,{format:b,depthBuffer:!1,minFilter:ae,magFilter:ae});if(this.lastCity===t.id&&this.lastSun.distanceToSquared(i)<1e-8&&this.proxy.count===r.count&&e.properties.has(a.texture))return;this.area.value.set(t.x,t.z,1/(2.52*t.r+320)),this.slope.value.set(i.x,i.z).multiplyScalar(1/Math.max(.3,i.y)),this.proxy.geometry=r.geometry,this.proxy.instanceMatrix=r.instanceMatrix,this.proxy.count=r.count;let o=e.getRenderTarget();try{e.setRenderTarget(a),e.render(this.scene,this.camera)}finally{e.setRenderTarget(o)}this.mask.value=a.texture,this.lastCity=t.id,this.lastSun.copy(i)}},yr={value:0},br=`
  float cwHash(vec3 p){ p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
`;function xr(e,t){let n=new j({color:0xffffff,roughness:e?.7:.85,metalness:e?.1:0});return e?(n.onBeforeCompile=ln,n.customProgramCacheKey=()=>`city-roof`,n):(n.onBeforeCompile=e=>{ln(e),e.uniforms.uNight=yr,e.uniforms.uCityDetail=t,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 aInfo;
varying vec3 vLoc; varying vec3 vNrm; varying vec3 vSize; varying vec3 vInfo;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vLoc = position; vNrm = normal; vInfo = aInfo;
        #ifdef USE_INSTANCING
          vSize = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
        #else
          vSize = vec3(1.0);
        #endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\nuniform float uNight; uniform float uCityDetail;\nvarying vec3 vLoc; varying vec3 vNrm; varying vec3 vSize; varying vec3 vInfo;\n${br}`).replace(`#include <color_fragment>`,`#include <color_fragment>
        // 窓：横の面だけ。面の幅を 3.2 m 前後の升に割り切り、高さは 3.4 m ごと（いちばん上の 0.9 m は屋上のふち）
        float side = 1.0 - step(0.5, abs(vNrm.y));
        bool xFace = abs(vNrm.x) > 0.5;
        float faceW = xFace ? vSize.z : vSize.x;
        float u = (xFace ? vLoc.z : vLoc.x) + 0.5;
        float hTop = max(vSize.y - 0.9, 0.5);
        float nC = max(1.0, floor(faceW / 3.2)), nF = max(1.0, floor(hTop / 3.4));
        vec2 g = vec2(u * nC, vLoc.y * vSize.y / hTop * nF);
        vec2 id = floor(g), f = fract(g);
        vec2 fw = fwidth(g);
        bool glassy = vInfo.z > 0.5;
        bool ground = id.y < 0.5 && vSize.y > 12.0;   // 1 階は店の広い窓
        vec2 lo = glassy ? vec2(0.05, 0.1) : ground ? vec2(0.06, 0.12) : vec2(0.2, 0.3);
        vec2 hi = glassy ? vec2(0.95, 0.94) : ground ? vec2(0.94, 0.8) : vec2(0.8, 0.82);
        vec2 e = clamp(fw, 0.001, 0.5);
        vec2 m = smoothstep(lo - e, lo + e, f) * (1.0 - smoothstep(hi - e, hi + e, f));
        float win = m.x * m.y;
        float avg = (hi.x - lo.x) * (hi.y - lo.y);
        float far = smoothstep(0.35, 0.9, max(fw.x, fw.y));   // 升が画素より小さい＝平均の明るさへ
        win = mix(win, avg * 0.38, far) * side * step(id.y, nF - 0.5);   // 遠くは平均より暗め（壁全体がぼんやり光って見えた）
        float faceId = vNrm.x * 2.0 + vNrm.z * 3.0;
        float lit = step(cwHash(vec3(id + faceId * 17.0, vInfo.x * 311.0)), vInfo.y);
        lit = mix(lit, vInfo.y, far);
        float tone = cwHash(vec3(id.yx + 5.0, vInfo.x * 97.0 + faceId));
        // 階と部屋のまとまりで窓を灯す。遠くでは階の点滅を抑えるため平均へ戻す。
        float closeK = uCityDetail * (1.0 - smoothstep(900.0, 3600.0, length(vViewPosition)));
        float roomK = closeK * (1.0 - far);
        float floorSeed = cwHash(vec3(id.y, faceId, vInfo.x * 73.0));
        float groupSeed = cwHash(vec3(floor(id.x / 3.0), id.y, vInfo.x * 97.0 + faceId));
        float blockLit = step(groupSeed, vInfo.y * 0.84) * smoothstep(0.12, 0.28, floorSeed);
        lit = mix(lit, blockLit, 0.82 * roomK);
        tone = mix(tone, floorSeed, 0.78 * roomK);
        // 平らな屋上は砂利・防水の灰色（壁の色のままだと空の青を受けて青い箱に見えた）
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.5, 0.47, 0.42) * (0.75 + 0.4 * vInfo.x), step(0.5, vNrm.y) * 0.8);
        // 昼：ガラスは暗い青灰色でつやつや
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.05, 0.065, 0.08), win * 0.88);
        // 空に近い上層階を明るくし、足元に陰を残す。窓枠と外壁の帯は近距離だけ。
        vec2 roofUV = vLoc.xz + 0.5;
        vec2 roofAA = clamp(fwidth(roofUV), 0.001, 0.25);
        if (closeK > 0.0) {
          if (vNrm.y > 0.5) {
            // 防水面と縁、設備の影、通風口を屋上の内側に描く。高さは変えない。
            vec2 rim = min(roofUV, 1.0 - roofUV) * vSize.xz;
            float border = min(rim.x, rim.y);
            float aa = max(roofAA.x, roofAA.y);
            vec3 concrete = mix(vec3(0.125, 0.155, 0.175), vec3(0.42, 0.39, 0.34), vInfo.x);
            concrete *= 0.66 + 0.34 * smoothstep(0.4, 1.9, border);
            concrete += vec3(0.28) * (1.0 - smoothstep(0.2, 0.82, border));
            vec2 uv = vInfo.x > 0.5 ? roofUV.yx : roofUV;
            vec2 center = vec2(0.27 + 0.44 * fract(vInfo.x * 7.37), 0.25 + 0.5 * fract(vInfo.x * 3.9));
            vec2 offset = uv - center;
            float style = fract(vInfo.x * 23.7);
            vec2 halfSize = style < 0.32 ? vec2(0.10) : style < 0.64 ? vec2(0.22, 0.13) : vec2(0.16, 0.094);
            vec2 boxD = abs(offset) - halfSize;
            vec2 shadowD = abs(offset - vec2(0.044, 0.057)) - halfSize;
            float unit = 1.0 - smoothstep(-aa, aa, max(boxD.x, boxD.y));
            float shadow = 1.0 - smoothstep(-aa, aa, max(shadowD.x, shadowD.y));
            vec2 ventUV = vec2(abs(offset.x) - (style < 0.32 ? 0.0 : 0.076), offset.y);
            float fan = 1.0 - smoothstep(0.059 - aa, 0.059 + aa, length(ventUV));
            float show = (1.0 - smoothstep(0.045, 0.13, aa)) * step(0.23, fract(vInfo.x * 6.1));
            vec3 top = mix(vec3(0.30, 0.32, 0.33), vec3(0.59, 0.58, 0.54), fract(vInfo.x * 13.6));
            vec3 fixture = mix(top, vec3(0.055, 0.072, 0.08), fan);
            if (style >= 0.32 && style < 0.64) {
              // 配管室の縁と、青灰色の採光窓。
              float panes = 1.0 - smoothstep(0.06 - aa, 0.06 + aa, abs(offset.y));
              float seam = smoothstep(0.0, 0.035 + aa, abs(offset.x));
              fixture = mix(top, vec3(0.061, 0.125, 0.168), panes * seam);
            }
            concrete *= 1.0 - 0.68 * shadow * show;
            concrete = mix(concrete, fixture, unit * show);
            diffuseColor.rgb = mix(diffuseColor.rgb, concrete, closeK);
          } else {
            float lower = smoothstep(0.0, 0.84, vLoc.y);
            float strip = 1.0 - smoothstep(0.03, 0.14 + e.y, min(f.y, 1.0 - f.y));
            float fin = 1.0 - smoothstep(0.01, 0.06 + e.x, abs(f.x - 0.5));
            float edge = 1.0 - smoothstep(0.0, 0.055, min(u, 1.0 - u));
            vec3 tint = mix(vec3(0.025, 0.052, 0.075), vec3(0.153, 0.265, 0.352), lower);
            tint *= 0.86 + 0.28 * floorSeed;
            vec3 wall = mix(diffuseColor.rgb, tint, win * (glassy ? 0.82 : 0.36));
            wall *= mix(vec3(0.40, 0.45, 0.52), vec3(1.0), sqrt(clamp(vLoc.y, 0.0, 1.0)));
            wall *= 1.0 - 0.32 * strip * (1.0 - far);
            wall += vec3(0.10) * (edge + fin * win) * (1.0 - far);
            // ビルごとの階の区切り。遠くの細い帯は平均色へ。
            float section = mod(id.y, 4.0 + floor(vInfo.x * 5.0));
            float belt = (1.0 - smoothstep(0.06, 0.29, f.y)) * (1.0 - step(1.0, section));
            wall *= 1.0 - 0.43 * belt * step(27.0, vSize.y) * (1.0 - far);
            diffuseColor.rgb = mix(diffuseColor.rgb, wall, closeK);
          }
        }
        float cwWin = win;
        vec3 cwGlow = win * lit * (1.0 - 0.42 * closeK) * mix(mix(vec3(1.0, 0.72, 0.42), vec3(0.78, 0.88, 1.0), step(0.72, tone)) * (0.55 + 0.6 * fract(tone * 7.0)), vec3(0.95, 0.6, 0.3), far);   // 遠くは暖色にまとめる（白い点の塊に見えた）`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.18, cwWin);`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor = mix(metalnessFactor, 0.55, cwWin);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += cwGlow * uNight * 2.6;`)},n.customProgramCacheKey=()=>`city-walls`,n)}function Sr(){let e=new s;return e.setAttribute(`position`,new d([-.55,1,-.55,.55,1,-.55,0,1.45,-.55,-.55,1,.55,.55,1,.55,0,1.45,.55],3)),e.setIndex([0,2,1,3,4,5,0,3,5,0,5,2,1,2,5,1,5,4]),e.computeVertexNormals(),e}function Cr(e){let t=new j({color:2829358,roughness:.92,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});return t.onBeforeCompile=t=>{ln(t),t.uniforms.uCityDetail=e,t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aRoad;
varying vec4 vRoad;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vRoad = aRoad;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uCityDetail; varying vec4 vRoad;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        float um = vRoad.x * vRoad.w;   // 横の位置（m）
        float fwU = fwidth(um), fwV = fwidth(vRoad.y);
        float mk = 0.0;
        if (vRoad.z < 1.5) {
          float edge = 1.0 - smoothstep(0.15 - fwU, 0.15 + fwU, abs(min(um, vRoad.w - um) - 0.6));
          float dash = step(fract(vRoad.y / 12.0), 0.5);
          float center = (1.0 - smoothstep(0.08 - fwU, 0.08 + fwU, abs(um - vRoad.w * 0.5))) * mix(dash, 0.5, smoothstep(2.0, 6.0, fwV));
          mk = max(edge, center) * (1.0 - smoothstep(0.3, 1.0, fwU));   // 遠くて線が画素より細い時は描かない
        }
        float closeK = uCityDetail * (1.0 - smoothstep(800.0, 3000.0, length(vViewPosition)));
        float lineU = max(0.04, fwU);
        float divider = 1.0 - smoothstep(0.12 - lineU, 0.12 + lineU, abs(um - vRoad.w * 0.5));
        float breaks = 1.0 - smoothstep(0.23, 0.28 + min(0.1, fwV * 0.04), abs(fract(vRoad.y / 14.0) - 0.5));
        float laneMark = divider * mix(breaks, 0.5, smoothstep(1.0, 4.0, fwV)) * (1.0 - smoothstep(0.65, 1.8, fwU));
        mk = mix(mk, max(mk, laneMark * 0.60), closeK * (1.0 - step(1.5, vRoad.z)));
        float edgeD = min(um, vRoad.w - um);
        float curb = 1.0 - smoothstep(0.30 - fwU, 0.45 + fwU, edgeD);
        float track = 1.0 - smoothstep(0.2, 0.8 + fwU, abs(abs(vRoad.x - 0.5) * vRoad.w - 0.23 * vRoad.w));
        vec3 pavement = mix(vec3(0.058, 0.064, 0.069) * (1.0 - 0.12 * track), vec3(0.38, 0.356, 0.31), curb);
        diffuseColor.rgb = mix(diffuseColor.rgb, pavement, closeK);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.75, 0.74, 0.7), mk * 0.85);`)},t.customProgramCacheKey=()=>`city-road`,t}function wr(e,t,n){let r=[],i=[],a=[];for(let o of e){let e=[];for(let t=1;t<o.pts.length;t++){let n=o.pts[t-1],r=o.pts[t],i=Math.max(1,Math.ceil(Math.hypot(r.x-n.x,r.z-n.z)/20));for(let a=t===1?0:1;a<=i;a++)e.push({x:n.x+(r.x-n.x)*a/i,z:n.z+(r.z-n.z)*a/i})}let s=.7-o.cls*.1,c=0;e.forEach((l,u)=>{let d=e[Math.max(0,u-1)],f=e[Math.min(e.length-1,u+1)],p=f.x-d.x,m=f.z-d.z,h=Math.hypot(p,m)||1;p/=h,m/=h,u>0&&(c+=Math.hypot(l.x-e[u-1].x,l.z-e[u-1].z));let g=F(l.x,l.z).h+s,_=o.w/2,v=r.length/3;r.push(l.x-m*_-t,g,l.z+p*_-n,l.x+m*_-t,g,l.z-p*_-n),i.push(0,c,o.cls,o.w,1,c,o.cls,o.w),u>0&&a.push(v-2,v,v-1,v-1,v,v+1)})}let o=new s;o.setAttribute(`position`,new d(r,3)),o.setAttribute(`aRoad`,new d(i,4));let c=new Float32Array(r.length);for(let e=1;e<c.length;e+=3)c[e]=1;return o.setAttribute(`normal`,new w(c,3)),o.setIndex(a),o.computeBoundingSphere(),o}var Tr=[4013890,4934992,7031354,8011568,5921880,9067072,3422527],Er=6e3,Dr=class{group=new u;detail={value:0};bank;bankCity=-1;planting;shade=new vr;walls=xr(!1,this.detail);roofs=xr(!0,this.detail);roadMat=Cr(this.detail);box;roofG=Sr();parts=[];todo;hideD;lastLod;keep;onBuilt;constructor(e){this.group.name=`Cities`,this.box=new M(1,1,1),this.box.translate(0,.5,0);let t=Array.from(this.box.getIndex().array);t.splice(18,6),this.box.setIndex(t),this.box.clearGroups(),this.hideD=e===`high`?42e3:e===`mid`?3e4:2e4,this.keep=e===`high`?1:e===`mid`?.5:.3,this.todo=yn().filter(t=>e!==`low`||t.big);let n=Ln();if(n.length){let e=this.build(n,null);this.parts.push({city:null,x:0,z:0,r:1e9,group:e,lod:this.lastLod})}}bindGround(e){this.shade.attach(e),this.shade.attach(this.roadMat)}updateDetail(e,t,n,r){if(this.detail.value=+!!r,this.shade.strength.value=0,this.bank&&(this.bank.visible=!1),!r||!this.group.visible||t.y>5700)return;let i,a=5700;for(let e of this.parts){if(!e.city||!e.lod||!e.group.visible)continue;let n=Math.hypot(Math.max(0,Math.hypot(e.x-t.x,e.z-t.z)-e.r),t.y);n<a&&(i=e,a=n)}if(i?.lod&&i.city){if(this.shade.update(e,i.city,i.lod.walls,n),a<4200&&i.road){this.bankCity!==i.city.id&&(this.bankCity=i.city.id,this.planting=this.plantBank(i.city,i.road.geometry));let e=performance.now()+2;for(;this.planting&&(this.planting.next().done&&(this.planting=void 0),!(performance.now()>=e)););this.bank&&(this.bank.visible=!this.planting&&a<3400&&this.bank.count>0)}this.shade.strength.value=(1-k.smoothstep(a,2500,5700))*(1-yr.value*.56)}}*plantBank(e,t){let n=1800;if(!this.bank){let e=new p(1,0),t=e.getAttribute(`position`),r=new Float32Array(t.count*3);for(let e=0;e<t.count;e++)r.fill(.54+.42*t.getY(e),3*e,3*e+3);e.setAttribute(`color`,new w(r,3));let i=new j({vertexColors:!0,roughness:1});i.onBeforeCompile=ln,i.customProgramCacheKey=()=>`city-bank`,this.bank=new ie(e,i,n),this.bank.name=`BankShrubs`,this.group.add(this.bank)}let r=this.bank,i=t.getAttribute(`position`),a=t.getAttribute(`aRoad`),o=new Se,s=new _,c=new O,l=0,u=new Set,d=(e,t)=>Math.floor(e/4)*8192+Math.floor(t/4);for(let e=2;e<i.count;e+=2){if(e&511||(yield),a.getY(e)===0)continue;let t=Math.ceil((a.getY(e)-a.getY(e-2))/3);for(let n=0;n<t;n++){let r=n/t;for(let t of[e,e+1]){let e=k.lerp(i.getX(t-2),i.getX(t),r),n=k.lerp(i.getZ(t-2),i.getZ(t),r);u.add(d(e,n))}}}for(let t=0;t<i.count&&l<n;t++){if(t&255||(yield),a.getZ(t)>1||a.getY(t)<9)continue;let n=(Math.imul(t+e.id*17,0x9e3779b1)>>>0)/4294967296;if(n<.12)continue;let f=(7.5+2.5*n)/a.getW(t),p=i.getX(t)+(i.getX(t)-i.getX(t^1))*f,m=i.getZ(t)+(i.getZ(t)-i.getZ(t^1))*f,h=d(p,m);if(u.has(h)||u.has(h+1)||u.has(h-1)||u.has(h+8192)||u.has(h-8192))continue;let g=F(p+e.x,m+e.z);if(g.river<.276||g.river>.47||g.h<2)continue;let _=2.5+2*n;o.makeRotationY(n*10).scale(c.set(_,_*(1.15+n*.45),_)).setPosition(p,g.h+_*.63,m),r.setMatrixAt(l,o),r.setColorAt(l++,s.setRGB(.06+n*.1,.133+n*.123,.051))}r.count=l,r.position.set(e.x,0,e.z),r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.computeBoundingSphere()}setLevel(e){yr.value=e}static get night(){return yr.value}update(e){if(!this.group.visible)return;let t=e.y>25e3,n=-1,r=1/0;if(this.todo.forEach((t,i)=>{let a=Math.hypot(t.x-e.x,t.z-e.z)-t.r;a<r&&(r=a,n=i)}),n>=0&&r<this.hideD+15e3&&!t){let e=this.todo[n],t=jn(e,4);if(t&&this.todo.splice(n,1),t){let n=this.build(t.bldgs,e),r=new A(wr(Mn(e),e.x,e.z),this.roadMat);r.name=`Roads`,r.receiveShadow=!0,r.renderOrder=-1,n.add(r),this.parts.push({city:e,x:e.x,z:e.z,r:e.r,group:n,road:r,lod:this.lastLod}),this.onBuilt?.(e,t.lamps.filter(e=>e.red))}}for(let n of this.parts){if(!n.city){n.group.visible=!t;continue}let r=Math.hypot(n.x-e.x,n.z-e.z)-n.r;if(n.group.visible=!t&&r<this.hideD,n.road&&(n.road.visible=r<14e3&&e.y<9e3),n.lod){let e=r<(n.lod.walls.count===n.lod.all?Er*1.1:Er);n.lod.walls.count=e?n.lod.all:n.lod.big,n.lod.roofs&&(n.lod.roofs.visible=e)}}}get built(){return this.parts.filter(e=>e.city).length}get count(){let e=0;for(let t of this.parts)e+=t.lod?t.lod.all:0;return e}build(e,n){let r=this.keep,i=(r>=1?e:e.filter(e=>e.kind!==0||e.seed<r)).slice(),a=i.filter(e=>e.kind===0),o=i.filter(e=>e.kind!==0);i.splice(0,i.length,...o,...a);let c=new t;c.name=n?`City${n.id}`:`Villages`;let l=n?n.x:0,u=n?n.z:0;c.position.set(l,0,u);let d=new s;for(let e of[`position`,`normal`,`uv`])d.setAttribute(e,this.box.getAttribute(e));d.setIndex(this.box.getIndex());let f=new Float32Array(i.length*3),p=new ie(d,this.walls,i.length),m=new Se,h=new T,g=new O,v=new O,y=new _,b=new O(0,1,0);if(i.forEach((e,t)=>{h.setFromAxisAngle(b,-e.ang),p.setMatrixAt(t,m.compose(v.set(e.x-l,e.y,e.z-u),h,g.set(e.w,e.h,e.d))),p.setColorAt(t,y.setHex(e.col)),f[t*3]=e.seed,f[t*3+1]=e.lit,f[t*3+2]=e.glass}),d.setAttribute(`aInfo`,new ne(f,3)),p.receiveShadow=!0,p.computeBoundingSphere(),c.add(p),this.lastLod={walls:p,all:i.length,big:o.length},a.length){let e=new ie(this.roofG,this.roofs,a.length);a.forEach((t,n)=>{h.setFromAxisAngle(b,-t.ang);let r=5.5;m.compose(v.set(t.x-l,t.y+t.h-r,t.z-u),h,g.set(t.w,r,t.d)),e.setMatrixAt(n,m),e.setColorAt(n,y.setHex(Tr[Math.floor(t.seed*97%1*Tr.length)]))}),e.receiveShadow=!0,e.computeBoundingSphere(),c.add(e),this.lastLod.roofs=e}return this.group.add(c),c}},Y=L.wid/2,Or=.3048,kr=class{o;group=new u;detail=new t;near=new t;lights;papi;windowMats=[];level=0;constructor(e){this.o=e,this.group.name=`airbase`,this.group.add(this.buildGround(),this.buildShallows(),this.detail),this.detail.add(this.buildPaved(),this.buildMarkings(),this.buildNumbers(),this.buildBuildings(),this.buildFixtures(),this.near),this.near.add(...this.buildTrees(),...this.buildHouses()),this.lights=this.buildLights(),this.papi=this.buildPapi(),this.detail.add(this.lights,this.papi)}setLights(e){this.level=e,this.lights.material.uniforms.level.value=e,this.papi.material.uniforms.level.value=Math.max(.3,e);for(let t of this.windowMats)t.emissiveIntensity=.05+1.6*e}update(e){let t=Math.hypot(e.x-L.x,e.z-L.z);this.detail.visible=t<16e3+e.y*.5,this.near.visible=t<(this.near.visible?12300:11700),this.lights.visible=this.level>.02}buildGround(){let e=this.o.quality,t=Hr(Mr,e===`low`?160:this.o.mobile||e===`mid`?230:310),n=t.attributes.position,r=t.attributes.uv,i=new Float32Array(n.count*3),a=new _(0xcdbd92),o=new _(9212246),s=new _(6520894),c=new _(7311942),l=new _(2506794),u=new _(9076053),d=new _(7305797),f=new _(9077624),p=new _(3822896),m=new _(8023642),h=new _(0xa89a74),g=new _(7235152),v=new _,y=new _,b={x:0,z:0};for(let e=0;e<n.count;e++){b.x=n.getX(e)+L.x,b.z=n.getZ(e)+L.z;let t=bt(b.x,b.z),_=t.h;n.setY(e,_),r.setXY(e,b.x/70,b.z/70);let x=b.x-L.x,S=L.z-b.z,C=I(x/90,S/90,31,3),w=I(x/420,S/420,9,4);if(_<0)v.copy(t.river>.05?g:h).multiplyScalar(.8+C*.3);else if(t.coast<55+C*20)v.copy(a).multiplyScalar(.92+C*.2);else{let e=I(x/160,S/160,21,2);v.copy(u).lerp(d,k.smoothstep(e,.45,.55)).multiplyScalar(.85+C*.3),v.lerp(s,k.smoothstep(w,.55,.7)*.7);let n=1-k.smoothstep(t.shore,300,800);v.lerp(y.copy(o).multiplyScalar(.9+C*.25),n*k.smoothstep(55,150,t.coast)),v.lerp(y.copy(p).lerp(m,k.smoothstep(w,.62,.8)*.5).multiplyScalar(.85+C*.3),k.smoothstep(15,50,t.hill)),v.lerp(y.copy(l).multiplyScalar(.8+C*.4),Math.min(1,kt(b.x,b.z,t)*1.25)),v.lerp(y.copy(f).multiplyScalar(.85+C*.35),t.town*.9),v.lerp(y.copy(c).multiplyScalar(.77+C*.31+.12*w),k.smoothstep(.3,.9,t.plateau)),v.lerp(s,t.river*.5)}i[e*3]=v.r,i[e*3+1]=v.g,i[e*3+2]=v.b}t.setAttribute(`color`,new w(i,3)),t.computeVertexNormals(),Wr(t,(e,t,r)=>Math.max(n.getY(e),n.getY(t),n.getY(r))>=-6);let x=q(new j({vertexColors:!0,map:this.o.detail,normalMap:this.o.normal,normalScale:new D(.66,.66),roughness:.96,metalness:0}));x.onBeforeCompile=e=>{ln(e),dn(e);let t=L.hdg*Math.PI/180;e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
        vec2 rel = vMapUv * 70.0 - vec2(${L.x.toFixed(1)}, ${L.z.toFixed(1)});
        vec2 along = vec2(${Math.sin(t).toFixed(6)}, ${(-Math.cos(t)).toFixed(6)});
        vec2 st = vec2(dot(rel, along), dot(rel, vec2(-along.y, along.x)));
        float grassK = smoothstep(0.006, 0.045, vColor.g - vColor.r)
          * (1.0 - smoothstep(430.0, 590.0, abs(st.y))) * (1.0 - smoothstep(1300.0, 1550.0, abs(st.x)));
        float stripe = sin(st.y * 0.32 + 0.12 * sin(st.x * 0.023));
        vec2 broad = mat2(0.6,0.8,-0.8,0.6) * vMapUv * 0.27;
        float variation = texture2D(map, broad).g;
        diffuseColor.rgb *= (1.0 + 0.58 * (variation - 0.64));
        diffuseColor.rgb *= 1.0 + 0.155 * stripe * grassK * (1.0 - smoothstep(480.0, 1750.0, length(vViewPosition)));`)},x.customProgramCacheKey=()=>`island`;let S=new A(t,x);return S.position.set(L.x,0,L.z),S.receiveShadow=!0,S}buildShallows(){let e=Hr(Mr,this.o.mobile?140:210),t=e.attributes.position,n=new Float32Array(t.count);for(let e=0;e<t.count;e++)n[e]=-bt(t.getX(e)+L.x,t.getZ(e)+L.z).h;e.setAttribute(`depth`,new w(n,1)),Wr(e,(e,t,r)=>{let i=Math.min(n[e],n[t],n[r]);return Math.max(n[e],n[t],n[r])>=-.6&&i<17});let r=new A(e,this.o.shallows);return r.position.set(L.x,.05,L.z),r.renderOrder=-4,r}buildPaved(){let e=new Vr,t=[.62,.62,.63],n=[.86,.86,.84],r=[.72,.71,.68],i=[.55,.55,.56],a=[.5,.5,.52];e.rect(-R,R,-Y,Y,.06,n),e.rect(-R-L.overrun,-R,-Y,Y,.06,i),e.rect(R,R+L.overrun,-Y,Y,.06,i);for(let t of[-1,1])e.rect(-R-L.overrun,R+L.overrun,t>0?Y:-Y-L.shoulder,t>0?Y+L.shoulder:-Y,.05,r);e.quad(Z(-V.wid/2,-Pr),Z(V.wid/2,-Pr),X(V.wid/2,0),X(-V.wid/2,0),.06,n),e.quad(Z(-V.wid/2,Pr),Z(V.wid/2,Pr),X(V.wid/2,V.len),X(-V.wid/2,V.len),.06,n);let o=L.twyT,s=L.twyW/2,c=e=>Z(-V.wid/2,e),l=e=>Z(V.wid/2,e);e.quad([-R+20,o-s],c(o-s),c(o+s),[-R+20,o+s],.05,a),e.quad(l(o-s),[R-20,o-s],[R-20,o+s],l(o+s),.05,a);for(let t of Nr)e.rect(t-s,t+s,Y+L.shoulder,o-s,.05,a);for(let t of[-R+20,R-20])e.rect(t-s*1.6,t+s*1.6,o-s*1.6,o+s*1.6,.05,a);e.rect(Q.s0,Q.s1,Q.t0,Q.t1,.055,n);for(let t of St)t.kind===`hangar`&&e.rect(t.s-t.w/2-4,t.s+t.w/2+4,Q.t1,t.t-t.d/2,.055,n);e.rect(-260,-200,o+s,Q.t0,.05,a),e.rect(120,180,o+s,Q.t0,.05,a),e.rect(-300,520,585,595,.05,t),e.rect(330,400,595,612,.05,t);let u=q(new j({vertexColors:!0,map:Yr(),roughness:.88,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),d=Ur(new A(e.geometry(),u));return d.receiveShadow=!0,d.renderOrder=-2,d}buildMarkings(){let e=new Vr,t=[.97,.97,.95],n=[.95,.74,.12],r=[.2,.2,.21],i=.09;for(let t of[-1,1])for(let n=0;n<9;n++){let i=180+n*55+n%3*9,a=60+n%4*25;for(let o of[-4.5,-1.6,1.4,4.2])e.rect(t*(R-i-a),t*(R-i),o-.9-n%2*.3,o+.9,.08,r,.16+n%3*.05)}for(let r of[-1,1]){let a=r*R,o=-r,s=e=>a+o*e;for(let n=0;n<6;n++)for(let r of[-1,1]){let a=r*(2.4+n*3.4);e.rect(Math.min(s(6),s(36)),Math.max(s(6),s(36)),a-.9,a+.9,i,t)}e.rect(Math.min(s(0),s(1.8)),Math.max(s(0),s(1.8)),-Y+.5,Y-.5,i,t);for(let n of[-1,1])e.rect(Math.min(s(250),s(295)),Math.max(s(250),s(295)),n*10,n*16,i,t);for(let[n,r]of[[150,3],[450,2],[600,2]])for(let a=0;a<r;a++)for(let r of[-1,1]){let o=r*(10.9+a*3.3);e.rect(Math.min(s(n),s(n+22.5)),Math.max(s(n),s(n+22.5)),o-.9,o+.9,i,t)}for(let t=0;t<4;t++){let r=a-o*(25+t*32),s=r-o*20;for(let t of[-1,1])e.strip(s,t*(Y-1.5),r,0,1.5,i,n)}}for(let n=-R+72;n<R-72-30;n+=50)e.rect(n,n+30,-.45,.45,i,t);for(let n of[-1,1])e.rect(-R,R,n*(Y-1.4),n*(Y-.5),i,t);let a=V.wid/2,o=V.len,s=(n,r,a,o)=>e.quad(X(a,n),X(o,n),X(o,r),X(a,r),i,t),c=e=>Math.abs(X(0,e)[1])<Pr+4;for(let[e,t]of[[0,1],[o,-1]]){let n=n=>e+t*n,r=(e,t)=>[Math.min(n(e),n(t)),Math.max(n(e),n(t))];for(let e=0;e<6;e++)for(let t of[-1,1]){let n=t*(2.4+e*3.4),[i,a]=r(6,36);s(i,a,n-.9,n+.9)}{let[e,t]=r(0,1.8);s(e,t,-a+.5,a-.5)}for(let e of[-1,1]){let[t,n]=r(250,295);!c(t)&&!c(n)&&s(t,n,e*10,e*16)}}for(let e=72;e<o-72-30;e+=50)!c(e)&&!c(e+30)&&s(e,e+30,-.45,.45);for(let n of[-1,1]){let r=n>0?a-1.4:-a+.5,s=n>0?a-.5:-a+1.4;e.quad(X(r,0),X(s,0),Z(s,-Pr),Z(r,-Pr),i,t),e.quad(Z(r,Pr),Z(s,Pr),X(s,o),X(r,o),i,t)}let l=L.twyT;e.rect(-R+20,Z(-a-4,l)[0],l-.15,l+.15,.06999999999999999,n),e.rect(Z(a+4,l)[0],R-20,l-.15,l+.15,.06999999999999999,n);for(let t of Nr){e.rect(t-.15,t+.15,Y+2,l,.06999999999999999,n);let r=Y+52;for(let i=0;i<2;i++)e.rect(t-11,t+11,r+i*.6-.08,r+i*.6+.08,.06999999999999999,n);for(let i=0;i<2;i++)for(let a=-11;a<11;a+=1.8)e.rect(t+a,t+a+.9,r+1.6+i*.6-.08,r+1.6+i*.6+.08,.06999999999999999,n)}for(let t of Ir)e.rect(t-.15,t+.15,Q.t0+6,Q.t1-18,.06999999999999999,n),e.rect(t-3,t+3,Q.t1-18.3,Q.t1-18,.06999999999999999,n);for(let t=Q.s0+10;t<Q.s1-10;t+=14)e.rect(t,t+7,Q.t0+2.5,Q.t0+2.8,.06999999999999999,n);let u=q(new j({vertexColors:!0,transparent:!0,depthWrite:!1,roughness:.75,metalness:0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),d=Ur(new A(e.geometry(!0),u));return d.receiveShadow=!0,d.renderOrder=-1,d}buildNumbers(){let e=Xr(),t=new u,n=new Vr;for(let[e,t]of[[1,L.numEnd],[-1,L.numStart]]){let r=e*R,i=-e,a=r+i*48,o=r+i*57;[...t].forEach((e,t)=>{let r=i,s=(t-.5)*4.2*r;n.digit(+e,a,o,s-1.5*r,s+1.5*r,.1)})}for(let[e,t,r]of[[V.len,-1,V.numA],[0,1,V.numB]]){let i=e+t*48,a=e+t*57,o=-t;[...r].forEach((e,t)=>{let r=(t-.5)*4.2*o;n.digitQ(+e,X(r-1.5*o,i),X(r+1.5*o,i),X(r+1.5*o,a),X(r-1.5*o,a),.1)})}let r=q(new j({map:e,transparent:!0,alphaTest:.4,depthWrite:!1,roughness:.75,metalness:0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),i=Ur(new A(n.geometry(),r));i.renderOrder=-1,t.add(i);let a=q(new j({color:1315862,roughness:.7})),o=q(new j({color:7829367,roughness:.6})),s=q(new j({map:e,transparent:!0,alphaTest:.4,roughness:.6,emissive:0xffffff,emissiveMap:e,emissiveIntensity:.15})),c=new M(.3,1.9,2.6),l=new M(.15,.6,.15),d=new Vr;for(let e=1;e*1e3*Or<L.len;e++)for(let n of[-1,1]){let r=R-e*1e3*Or,i=n*(Y+52);if(Math.abs(r-Z(0,i)[0])<V.wid/2+25)continue;let s=z(r,i),u=B(r),f=new A(c,a);f.position.set(s.x,u+1.6,s.z),f.rotation.y=Math.atan2(Ar,jr)+Math.PI/2;for(let e of[-.9,.9]){let t=new A(l,o);t.position.set(e,-1.25,0),f.add(t)}f.castShadow=!0,t.add(f);let p=Math.floor((R-r)/Or/1e3+.001),m=Math.floor((r+R)/Or/1e3+.001);d.boardDigit(p,r-.17,i,u+1.6,-1),d.boardDigit(m,r+.17,i,u+1.6,1)}return t.add(Ur(new A(d.geometry(),s))),t}buildBuildings(){let e=new u,t=q(new j({color:0xc9c4b8,roughness:.85})),n=q(new j({color:6846083,roughness:.44,metalness:.44})),r=q(new j({map:Zr(),roughness:.6,metalness:.3})),i=Qr(),a=q(new j({map:i,color:0xe6e1d6,roughness:.8,emissive:0xffd9a0,emissiveMap:$r(i),emissiveIntensity:.05}));this.windowMats.push(a);let o=q(new j({color:1980988,roughness:.08,metalness:.7,emissive:7066762,emissiveIntensity:.05}));this.windowMats.push(o);let s=q(new j({color:0xd8d4ca,roughness:.8})),c=q(new j({color:0xb8332a,roughness:.6})),d=q(new j({color:0xe8e8e4,roughness:.5,metalness:.2})),f=Math.atan2(Ar,jr),p=(t,n)=>{let r=z(t.s,t.t);n.position.set(r.x,B(t.s),r.z),n.rotation.y=f,n.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.add(n)};for(let e of St){let i=new u;if(e.kind===`hangar`){let a=e.h*.55,o=new A(new M(e.d,a,e.w),t);o.position.y=a/2,i.add(o);let s=new l(e.w/2,e.w/2,e.d,20,1,!1,0,Math.PI);s.rotateZ(Math.PI/2),s.scale(1,(e.h-a)/(e.w/2),1),s.translate(0,a,0),i.add(new A(s,n));let c=new A(new N(e.w*.92,a*.95),r);c.position.set(e.d/2+.05,a*.48,0),c.rotation.y=Math.PI/2,i.add(c);let u=new A(new N(e.w*.92,1.4),e.name?q(new j({color:2052e3,roughness:.5})):n);u.position.set(e.d/2+.07,a*.97,0),u.rotation.y=Math.PI/2,i.add(u)}else if(e.kind===`tower`){let t=new A(new M(e.d*.7,e.h-6,e.w*.7),s);t.position.y=(e.h-6)/2,i.add(t);let n=new A(new l(6.4,5.4,1.2,8),s);n.position.y=e.h-5.6,i.add(n);let r=new A(new l(6.2,5.6,3.8,8),o);r.position.y=e.h-3.1,i.add(r);let c=new A(new l(6.8,6.6,.9,8),s);c.position.y=e.h-.75,i.add(c);let u=new A(new l(.15,.25,7,6),s);u.position.y=e.h+3.2,i.add(u);let d=new A(new M(18,7,22),a);d.position.y=3.5,i.add(d)}else if(e.kind===`tank`){let t=new A(new l(e.w/2,e.w/2,e.h,20),d);t.position.y=e.h/2,i.add(t)}else{let t=new A(new M(e.d,e.h,e.w),a);t.position.y=e.h/2,Kr(t.geometry,e.d,e.h,e.w),i.add(t);let r=new A(new M(e.d+.6,.6,e.w+.6),n);if(r.position.y=e.h+.3,i.add(r),e.kind===`fire`)for(let t=0;t<3;t++){let n=new A(new N(6,5),c);n.position.set(e.d/2+.05,2.6,(t-1)*9),n.rotation.y=Math.PI/2,i.add(n)}}p(e,i)}{let t=z(Ct.s,Ct.t),n=bt(t.x,t.z).h,r=Ct.h,i=new u,a=q(new j({color:0xc8c8c4,roughness:.5,metalness:.4}));for(let[e,t]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let n=new A(new l(.09,.12,r,5),a);n.position.set(e*1.05,r/2,t*1.05),n.rotation.set(t*.045,0,-e*.045),i.add(n)}for(let e=1;e<5;e++){let t=new A(new M(2.5-e*.38,.12,2.5-e*.38),a);t.position.y=r*e/5,i.add(t)}let s=new A(new M(1.8,.2,1.8),a);s.position.y=r,i.add(s);let c=new A(new l(.45,.45,.9,10),o);c.position.y=r+.65,i.add(c),i.position.set(t.x,n,t.z),i.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),e.add(i)}let m=q(new j({map:ei(),roughness:.8,side:2}));for(let[e,t]of[[R-300,75],[-R+300,-75]]){let n=new u,r=new A(new l(.08,.12,7,6),s);r.position.y=3.5,n.add(r);let i=new A(new l(.45,.2,3.6,12,1,!0),m);i.rotation.z=Math.PI/2-.25,i.position.set(1.9,6.6,0),n.add(i),p({kind:`block`,s:e,t,w:1,d:1,h:7},n),n.rotation.y=.9}return e}buildFixtures(){let e=new u,t=new l(.16,.2,.45,6),n=(n,r)=>{let i=new ie(t,q(new j({color:r,roughness:.5})),n.length),a=new Se;n.forEach((e,t)=>i.setMatrixAt(t,a.makeTranslation(e.x,e.y+.22,e.z))),i.instanceMatrix.needsUpdate=!0,e.add(i)},r=zr();n(r.edge.map(e=>e.p),0xd8d2b0),n(r.taxi.map(e=>e.p),2774216),n(r.thr.map(e=>e.p),3840592);let i=new M(1.6,.9,.9),a=q(new j({color:0xe0a020,roughness:.6}));for(let t of Br()){let n=new A(i,a);n.position.set(t.x,t.y+.5,t.z),n.rotation.y=Math.atan2(Ar,jr),e.add(n)}let o=new l(.25,.35,20,6),s=q(new j({color:9276813,roughness:.6}));for(let t of Lr){let n=z(t,Q.t1-4),r=new A(o,s);r.position.set(n.x,B(t)+10,n.z),e.add(r)}return e}buildTrees(){let e=Ot(this.o.quality===`high`?3200:this.o.quality===`mid`?1800:800),t=[],n=new l(.18,.32,7,5);n.translate(0,3.5,0),Gr(n,5916214),t.push(n);for(let[e,n,r,i]of[[0,7.6,0,2.6],[1.4,6.4,.6,1.9],[-1.2,6.8,-.8,1.8]]){let a=new p(i,0);a.scale(1,.55,1),a.translate(e,n,r),Gr(a,2968108),t.push(a)}let r=_e(t.map(e=>e.index?e.toNonIndexed():e));r.computeVertexNormals();let i=q(new j({vertexColors:!0,roughness:.9,flatShading:!0})),a=new ie(r,i,e.length),o=new Se,s=new T,c=new O,u=new O,d=new _;return e.forEach((e,t)=>{let n=.85+e.k*.9;s.setFromAxisAngle(Rr,e.r),a.setMatrixAt(t,o.compose(u.set(e.x-L.x,e.y-.3,e.z-L.z),s,c.set(n,n*(.9+e.k*.3),n))),a.setColorAt(t,d.setHSL(.27+e.k*.06,.25+e.k*.15,.42+e.k*.16))}),a.position.set(L.x,0,L.z),a.castShadow=this.o.quality===`high`,a.receiveShadow=!0,a.computeBoundingSphere(),[a]}buildHouses(){let e=Dt(this.o.quality===`high`?2200:this.o.quality===`mid`?1300:600),t=new M(1,1,1);t.translate(0,.5,0);let n=new s;n.setAttribute(`position`,new d([-.55,1,-.55,.55,1,-.55,0,1.45,-.55,-.55,1,.55,.55,1,.55,0,1.45,.55],3)),n.setIndex([0,2,1,3,4,5,0,3,5,0,5,2,1,2,5,1,5,4]),n.computeVertexNormals();let r=q(new j({roughness:.85,emissive:0xffc070,emissiveIntensity:0})),i=q(new j({roughness:.6,metalness:.1})),a=new ie(t,r,e.length),o=new ie(n,i,e.length),c=new Se,l=new T,u=new O,f=new O,p=new _,m=[3883080,4871528,7031354,3095119,8026738,9062970];e.forEach((e,t)=>{let n=e.k>.93,r=n?22+e.k*10:8+e.k*5,i=n?16:7+e.k*7%1*4,s=n?9+e.k*6:5.5+e.k*13%1*2.5;l.setFromAxisAngle(Rr,e.r),c.compose(f.set(e.x-L.x,e.y-.2,e.z-L.z),l,u.set(r,s,i)),a.setMatrixAt(t,c),o.setMatrixAt(t,c),a.setColorAt(t,p.setHSL(.1,.12,.72+e.k*31%1*.2)),o.setColorAt(t,p.setHex(m[Math.floor(e.k*97%1*m.length)]))});for(let e of[a,o])e.position.set(L.x,0,L.z),e.receiveShadow=!0,e.computeBoundingSphere();return[a,o]}buildLights(){let e=[],t=[],n=[],r=[],a=(i,a,o,s=0)=>{e.push(i.x,i.y,i.z),t.push(...a),n.push(o),r.push(s)},o=zr();for(let e of o.edge)a({...e.p,y:e.p.y+.5},[1,.93,.78],.9);for(let e of o.thr)a({...e.p,y:e.p.y+.5},[.25,1,.45],1);for(let e of o.end)a({...e.p,y:e.p.y+.5},[1,.12,.08],.9);for(let e of o.taxi)a({...e.p,y:e.p.y+.5},[.2,.42,1],.7);for(let e of Lr){let t=z(e,Q.t1-4);a({x:t.x,y:B(e)+20,z:t.z},[1,.86,.6],2.6)}for(let e of St){let t=z(e.s,e.t),n=B(e.s);e.kind===`tower`&&(a({x:t.x,y:n+e.h+6.8,z:t.z},[1,.1,.06],1.3),a({x:t.x,y:n+e.h-3,z:t.z},[.5,1,.65],2.2)),e.kind===`hangar`&&a({x:t.x,y:n+e.h+.5,z:t.z},[1,.1,.06],1)}let c=z(Ct.s,Ct.t),l=bt(c.x,c.z).h+Ct.h+1.2;a({x:c.x,y:l,z:c.z},[1,1,.95],2.4,1),a({x:c.x,y:l,z:c.z},[.2,1,.4],2.4,2);let u=new s;u.setAttribute(`position`,new d(e,3)),u.setAttribute(`color`,new d(t,3)),u.setAttribute(`size`,new d(n,1)),u.setAttribute(`blink`,new d(r,1));let f=new y({uniforms:{level:{value:0},time:G.time,curv:G.curv,fogDensity:G.fogDensity},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
        attribute float size; attribute vec3 color; attribute float blink;
        uniform float level; uniform float time; uniform float fogDensity;
        varying vec3 vCol;
        ${K}
        void main(){
          vec3 w = curveDrop(position);
          vec4 mv = viewMatrix * vec4(w, 1.0);
          float px = size * 520.0 * projectionMatrix[1][1] / -mv.z;
          gl_PointSize = clamp(px, 2.0, 18.0);
          // 灯台：白と緑を交互（1 回り 2 秒で 2 回ずつ）
          float b = 1.0;
          if (blink > 0.5) { float ph = fract(time * 0.5 + (blink > 1.5 ? 0.25 : 0.0)); b = smoothstep(0.0, 0.03, ph) * (1.0 - smoothstep(0.08, 0.14, ph)); b += smoothstep(0.5, 0.53, ph) * (1.0 - smoothstep(0.58, 0.64, ph)); }
          float d = length(w - cameraPosition), fx = d * fogDensity * 0.7;
          vCol = color * level * b * 7.0 * min(1.0, px / 2.0 + 0.25) * exp(-fx * fx);
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        varying vec3 vCol;
        void main(){
          float d = length(gl_PointCoord - 0.5) * 2.0;
          float a = (exp(-13.0*d*d) + 0.18 * exp(-3.4*d*d)) * (1.0 - smoothstep(0.68, 1.0, d));
          gl_FragColor = vec4(vCol * a, 1.0);
        }`}),p=new i(u,f);return p.frustumCulled=!1,p.renderOrder=3,p.visible=!1,p}buildPapi(){let e=[],t=[],n=[];for(let r of Br())e.push(r.x,r.y+.6,r.z),t.push(r.ang),n.push(r.dx,r.dz);let r=new s;r.setAttribute(`position`,new d(e,3)),r.setAttribute(`ang`,new d(t,1)),r.setAttribute(`adir`,new d(n,2));let a=new y({uniforms:{level:{value:.3},curv:G.curv,fogDensity:G.fogDensity},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
        attribute float ang; attribute vec2 adir;
        uniform float level; uniform float fogDensity;
        varying vec3 vCol;
        ${K}
        void main(){
          vec3 rel = cameraPosition - position;
          float hd = length(rel.xz);
          float el = atan(rel.y, max(hd, 1.0));
          // 降りてくる向き（adir の方）から ±40° だけ見える
          float face = smoothstep(0.7, 0.92, dot(rel.xz / max(hd, 1.0), adir));
          vec3 c = el > ang ? vec3(1.0, 0.95, 0.85) : vec3(1.0, 0.1, 0.05);
          vec3 w = curveDrop(position);
          vec4 mv = viewMatrix * vec4(w, 1.0);
          float px = 1.5 * 520.0 * projectionMatrix[1][1] / -mv.z;
          gl_PointSize = clamp(px, 2.5, 16.0);
          float fx = length(w - cameraPosition) * fogDensity * 0.6;
          vCol = c * level * face * 9.0 * min(1.0, px / 2.5 + 0.3) * exp(-fx * fx);
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        varying vec3 vCol;
        void main(){
          float d = length(gl_PointCoord - 0.5) * 2.0;
          float a = pow(max(0.0, 1.0 - d), 2.0);
          gl_FragColor = vec4(vCol * a, 1.0);
        }`}),o=new i(r,a);return o.frustumCulled=!1,o.renderOrder=3,o}},Ar=Qe.x,jr=Qe.z,Mr=16e3,Nr=[-R+20,-420,250,820,R-20],Pr=L.wid/2+L.shoulder;function X(e,t){return[V.b.s+V.us*t+V.ut*e,V.b.t+V.ut*t-V.us*e]}function Z(e,t){return X(e,(t-V.b.t+V.us*e)/V.ut)}var Fr=(e,t)=>Math.abs(e-Z(0,t)[0])*V.ut<V.wid/2+3,Q={s0:-560,s1:400,t0:212,t1:372},Ir=[-500,-440,-380,-320,-140,-80,-20,60,140,220,300,360],Lr=[-540,-330,-110,110,330],Rr=new O(0,1,0);function zr(){let e=(e,t)=>{let n=z(e,t);return{p:{x:n.x,y:B(e),z:n.z}}},t=[],n=[],r=[],i=[],a=Math.round(L.len/60);for(let n=0;n<=a;n++)for(let r of[-1,1]){let i=-R+n*L.len/a,o=r*(Y+1);Fr(i,o)||t.push(e(i,o))}for(let t of[-1,1])for(let i=-Y;i<=Y+.1;i+=3)n.push(e(t*(R+1.5),i)),r.push(e(t*(R+L.overrun),i));let o=L.twyT,s=L.twyW/2+1;for(let t=-R+40;t<=R-40;t+=30)for(let n of[-1,1])n<0&&Nr.some(e=>Math.abs(e-t)<16)||Math.abs(t-Z(0,o+n*s)[0])<V.wid/2+8||i.push(e(t,o+n*s));for(let t of Nr)for(let n=Y+L.shoulder+15;n<o-s;n+=30)for(let r of[-1,1])i.push(e(t+r*s,n));return{edge:t,thr:n,end:r,taxi:i}}function Br(){let e=[],t=Math.PI/180;for(let[n,r]of[[R-L.papiEnd,1],[-R+L.papiStart,-1]])for(let i=0;i<4;i++){let a=z(n,-(Y+L.papiOff+i*9)),o=(L.papiDeg+.5-i/3)*t;e.push({x:a.x,y:B(n),z:a.z,ang:o,dx:r*Ar,dz:r*jr})}return e}var Vr=class{p=[];c=[];uv=[];idx=[];v(e,t,n,r,i=1,a,o){let s=z(e,t);return this.p.push(s.x-L.x,B(e)+n,s.z-L.z),this.c.push(r[0],r[1],r[2],i),this.uv.push(a??s.x/24,o??s.z/24),this.p.length/3-1}face(e,t,n,r){let i=this.p,a=i[t*3]-i[e*3],o=i[t*3+2]-i[e*3+2],s=i[n*3]-i[e*3],c=i[n*3+2]-i[e*3+2];o*s-a*c>0?this.idx.push(e,t,n,e,n,r):this.idx.push(e,n,t,e,r,n)}quad(e,t,n,r,i,a,o=1){let s=this.v(e[0],e[1],i,a,o),c=this.v(t[0],t[1],i,a,o),l=this.v(n[0],n[1],i,a,o),u=this.v(r[0],r[1],i,a,o);this.face(s,c,l,u)}rect(e,t,n,r,i,a,o=1){let s=this.v(e,n,i,a,o),c=this.v(t,n,i,a,o),l=this.v(t,r,i,a,o),u=this.v(e,r,i,a,o);this.face(s,c,l,u)}strip(e,t,n,r,i,a,o){let s=Math.hypot(n-e,r-t),c=-(r-t)/s*i/2,l=(n-e)/s*i/2,u=this.v(e-c,t-l,a,o),d=this.v(n-c,r-l,a,o),f=this.v(n+c,r+l,a,o),p=this.v(e+c,t+l,a,o);this.face(u,d,f,p)}digit(e,t,n,r,i,a){this.digitQ(e,[t,r],[t,i],[n,i],[n,r],a)}digitQ(e,t,n,r,i,a){let o=e/10,s=(e+1)/10,c=[1,1,1],l=this.v(t[0],t[1],a,c,1,o,0),u=this.v(n[0],n[1],a,c,1,s,0),d=this.v(r[0],r[1],a,c,1,s,1),f=this.v(i[0],i[1],a,c,1,o,1);this.face(l,u,d,f)}boardDigit(e,t,n,r,i){let a=e/10,o=(e+1)/10,s=[1,1,1],c=.75,l=.8,u=-i,d=(e,i,a,o)=>{let c=z(t,n+e*u);return this.p.push(c.x-L.x,r+i,c.z-L.z),this.c.push(...s,1),this.uv.push(a,o),this.p.length/3-1},f=d(-.75,-.8,a,0),p=d(c,-.8,o,0),m=d(c,l,o,1),h=d(-.75,l,a,1);this.idx.push(f,p,m,f,m,h)}geometry(e=!1){let t=new s;return t.setAttribute(`position`,new d(this.p,3)),e?t.setAttribute(`color`,new d(this.c,4)):t.setAttribute(`color`,new d(this.c.filter((e,t)=>t%4!=3),3)),t.setAttribute(`uv`,new d(this.uv,2)),t.setIndex(this.idx),t.computeVertexNormals(),t}};function Hr(e,t){let n=new N(e,e,t,t);n.rotateX(-Math.PI/2);let r=n.attributes.position,i={x:0,z:0};for(let e=0;e<r.count;e++)z(r.getX(e),r.getZ(e),i),r.setXYZ(e,i.x-L.x,0,i.z-L.z);return n}function Ur(e){return e.position.set(L.x,0,L.z),e}function Wr(e,t){let n=e.index;if(!n)return;let r=n.array,i=[];for(let e=0;e<r.length;e+=3)t(r[e],r[e+1],r[e+2])&&i.push(r[e],r[e+1],r[e+2]);e.setIndex(i)}function Gr(e,t){let n=new _(t),r=e.attributes.position.count,i=new Float32Array(r*3);for(let e=0;e<r;e++)i[e*3]=n.r,i[e*3+1]=n.g,i[e*3+2]=n.b;e.setAttribute(`color`,new w(i,3)),e.deleteAttribute(`uv`)}function Kr(e,t,n,r){let i=e.attributes.uv,a=e.attributes.normal;for(let e=0;e<i.count;e++){let o=Math.abs(a.getX(e)),s=Math.abs(a.getY(e)),c=o>.5?r:t,l=s>.5?r:n;i.setXY(e,i.getX(e)*c/12,i.getY(e)*l/6)}}function qr(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,{cv:n,c:n.getContext(`2d`)}}function Jr(e,t=!0,n=!0){let r=new a(e);return t&&(r.wrapS=r.wrapT=me),n&&(r.colorSpace=pe),r.anisotropy=8,r}function Yr(){let{cv:e,c:t}=qr(512,512);t.fillStyle=`#bdbdbb`,t.fillRect(0,0,512,512);let n=11,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<26e3;e++){let e=150+r()*70;t.fillStyle=`rgba(${e},${e},${e-4},0.22)`,t.fillRect(r()*512,r()*512,1+r()*3,1+r()*3)}for(let e=0;e<40;e++){let e=120+r()*40;t.fillStyle=`rgba(${e},${e},${e},0.08)`,t.beginPath(),t.arc(r()*512,r()*512,10+r()*40,0,7),t.fill()}t.strokeStyle=`rgba(70,70,70,0.45)`,t.lineWidth=1.4;let i=102.4;for(let e=0;e<5;e++)for(let n=0;n<5;n++){let a=n*i,o=e*i,s=t.createLinearGradient(a,o,a+i,o+i);s.addColorStop(0,`rgba(76,66,55,`+(.03+r()*.14)+`)`),s.addColorStop(.72,`rgba(199,201,204,0.03)`),s.addColorStop(1,`rgba(38,45,50,0.13)`),t.fillStyle=s,t.fillRect(a,o,i,i),t.fillStyle=`rgba(247,242,229,0.33)`,t.fillRect(a+1,o+1,100.4,1.3)}for(let e=0;e<512;e+=i)t.beginPath(),t.moveTo(e,0),t.lineTo(e,512),t.stroke();for(let e=0;e<512;e+=i)t.beginPath(),t.moveTo(0,e),t.lineTo(512,e),t.stroke();t.strokeStyle=`rgba(30,30,30,0.35)`,t.lineWidth=1;for(let e=0;e<18;e++){t.beginPath();let e=r()*512,n=r()*512;t.moveTo(e,n);for(let i=0;i<6;i++)e+=(r()-.5)*40,n+=(r()-.5)*40,t.lineTo(e,n);t.stroke()}return Jr(e)}function Xr(){let{cv:e,c:t}=qr(1280,256);t.clearRect(0,0,1280,256),t.fillStyle=`#ffffff`,t.textAlign=`center`,t.textBaseline=`middle`;for(let e=0;e<10;e++)t.save(),t.translate(e*128+64,128),t.scale(1,1.9),t.font=`900 120px "Helvetica Neue", Arial, sans-serif`,t.fillText(String(e),0,6),t.restore();let n=Jr(e,!1);return n.anisotropy=8,n}function Zr(){let{cv:e,c:t}=qr(512,256);t.fillStyle=`#a9aca8`,t.fillRect(0,0,512,256);for(let e=0;e<512;e+=64)t.fillStyle=`rgba(40,44,46,0.55)`,t.fillRect(e,0,3,256),t.fillStyle=`rgba(255,255,255,0.12)`,t.fillRect(e+3,0,2,256);for(let e=0;e<256;e+=16)t.fillStyle=`rgba(0,0,0,0.06)`,t.fillRect(0,e,512,1);let n=t.createLinearGradient(0,0,0,256);for(let[e,t]of[[0,.67],[.18,.12],[.6,0],[.92,.21],[1,.66]])n.addColorStop(e,`rgba(18,29,44,`+t+`)`);t.fillStyle=n,t.fillRect(0,0,512,256);for(let e=0;e<512;e+=8)t.fillStyle=`rgba(251,252,248,0.17)`,t.fillRect(e+2,0,1,246),t.fillStyle=`rgba(14,25,42,0.17)`,t.fillRect(e,0,1,246);for(let e=0;e<512;e+=64)t.fillStyle=`#354759`,t.fillRect(e+6,46,53,26),t.fillStyle=`#718da1`,t.fillRect(e+8,48,49,11),t.fillStyle=`#939d9c`,t.fillRect(e+31,46,2,26);return t.fillStyle=`#31393c`,t.fillRect(0,248,512,8),Jr(e,!1)}function Qr(){let{cv:e,c:t}=qr(256,128);t.fillStyle=`#e8e3d8`,t.fillRect(0,0,256,128);for(let e=0;e<2;e++)for(let n=0;n<6;n++)t.fillStyle=`#34414a`,t.fillRect(8+n*42,18+e*64,30,26);return t.fillStyle=`rgba(0,0,0,0.08)`,t.fillRect(0,60,256,4),Jr(e)}function $r(e){let{cv:t,c:n}=qr(256,128);n.fillStyle=`#000`,n.fillRect(0,0,256,128);let r=5,i=()=>(r=r*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<2;e++)for(let t=0;t<6;t++)i()<.55&&(n.fillStyle=`#fff`,n.fillRect(8+t*42,18+e*64,30,26));let a=Jr(t);return a.repeat.copy(e.repeat),a}function ei(){let{cv:e,c:t}=qr(64,256);for(let e=0;e<5;e++)t.fillStyle=e%2?`#f4f4f0`:`#f26a1b`,t.fillRect(0,e*256/5,64,51.2);return Jr(e,!1)}var $=matchMedia(`(pointer: coarse)`).matches||/iPhone|iPad|Android/i.test(navigator.userAgent),ti=new O(...Ae(...ke.pole)).normalize(),ni=new O(...Ae(...ke.center)).normalize(),ri=`
	uniform float freeNight;
	const vec3 NS_GAL_N = vec3(${ti.x.toFixed(5)}, ${ti.y.toFixed(5)}, ${ti.z.toFixed(5)});
	const vec3 NS_GAL_C = vec3(${ni.x.toFixed(5)}, ${ni.y.toFixed(5)}, ${ni.z.toFixed(5)});
	float nsHash( vec3 p ){ p = fract( p * 0.3183099 + 0.1 ); p *= 17.0; return fract( p.x * p.y * p.z * ( p.x + p.y + p.z ) ); }
	float nsNoise3( vec3 x ){
		vec3 i = floor( x ), f = fract( x ); f = f * f * ( 3.0 - 2.0 * f );
		return mix( mix( mix( nsHash( i ), nsHash( i + vec3( 1, 0, 0 ) ), f.x ), mix( nsHash( i + vec3( 0, 1, 0 ) ), nsHash( i + vec3( 1, 1, 0 ) ), f.x ), f.y ),
		            mix( mix( nsHash( i + vec3( 0, 0, 1 ) ), nsHash( i + vec3( 1, 0, 1 ) ), f.x ), mix( nsHash( i + vec3( 0, 1, 1 ) ), nsHash( i + vec3( 1, 1, 1 ) ), f.x ), f.y ), f.z );
	}
	float nsNoise( vec2 p ){ return nsNoise3( vec3( p, 0.5 ) ); }
	float nsFbm( vec3 p ){ return 0.5 * nsNoise3( p ) + 0.3 * nsNoise3( p * 2.03 + 11.0 ) + 0.2 * nsNoise3( p * 4.1 + 23.0 ); }
`,ii=class{renderer;scene=new v;camera;sky;ocean;clouds;post;sun=new h(0xfff1dd,3.2);hemi=new be(0xbfd8ff,3820117,1.1);sunDir=new O;islands=new t;nightLights;cities;base;cloudLayers;glintK=1;islandSegUsed=220;continent;envName=`day`;env=Jt.day;quality=$?`mid`:`high`;qualitySetting=`auto`;fx={hurt:0,gray:0,fade:0,aberration:0};fogMul=1;altitude=0;whiteout=0;streaks;streakPos;skyScene=new v;skyEnv=new ge;cubeRT;cubeCam;pmrem=null;shallows;last=0;pace=new Ie;constructor(e){this.renderer=new De({canvas:e,antialias:!1,powerPreference:`high-performance`,stencil:!1}),this.renderer.toneMapping=0,this.renderer.outputColorSpace=pe,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.camera=new oe(62,1,.5,9e4);let t=localStorage.getItem(`tomcat-quality`);if(t===`high`||t===`mid`||t===`low`)this.qualitySetting=t,this.quality=t;else{let e=localStorage.getItem(`tomcat-quality-auto`);(e===`high`||e===`mid`||e===`low`)&&(this.quality=$&&e===`high`?`mid`:e)}this.sky=new ge,this.sky.scale.setScalar(8e4),this.sky.frustumCulled=!1,this.scene.add(this.sky),this.skyEnv.scale.setScalar(2e3);for(let e of[this.sky,this.skyEnv])e.material.uniforms.skyGain={value:.34},e.material.uniforms.altitude={value:0},e.material.uniforms.nightK={value:0},e.material.uniforms.freeNight={value:0},e.material.uniforms.twilight={value:0},e.material.fragmentShader=e.material.fragmentShader.replace(`uniform float showSunDisc;`,`uniform float showSunDisc; uniform float skyGain; uniform float altitude; uniform float nightK; uniform float twilight;`+ri).replace(`vec3 direction = normalize( vWorldPosition - cameraPosition );`,`
			vec3 dirTrue = normalize( vWorldPosition - cameraPosition );
			float hA = max( altitude, 0.0 );
			float dip = acos( clamp( 6371000.0 / ( 6371000.0 + hA ), 0.0, 1.0 ) );
			float elevT = asin( clamp( dirTrue.y, -1.0, 1.0 ) );
			float aboveHz = elevT + dip;                                    // 真の水平線から上へ（rad）
			float elevR = aboveHz * ( 1.5707963 / ( 1.5707963 + dip ) );
			vec2 hz = dirTrue.xz / max( length( dirTrue.xz ), 1e-5 );
			vec3 direction = vec3( hz.x * cos( elevR ), sin( elevR ), hz.y * cos( elevR ) );`).replace(`if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {`,`float cloudK = 1.0 - smoothstep( 8000.0, 13000.0, hA );
			if ( direction.y > 0.0 && cloudCoverage * cloudK > 0.0 ) {`).replace(`float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;`,`float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade * cloudK;`).replace(`gl_FragColor = vec4( texColor, 1.0 );`,`
			float thin = 1.0;
			vec3 keep = vec3( 1.0 );
			vec3 skyOnly = max( texColor - sundiscColor, vec3( 0.0 ) );
			// 自由飛行の朝は -1、夕方は +1。背景・海の映り込み・機体の環境光を同じ空から作る。
			if ( twilight != 0.0 ) {
				float dusk = max( twilight, 0.0 );
				float lowSky = exp( -max( aboveHz, 0.0 ) * 5.5 );
				float toward = clamp( dot( direction, vSunDirection ), 0.0, 1.0 );
				float glow = pow( toward, 12.0 );
				vec3 amber = mix( vec3( 1.0, 0.64, 0.36 ), vec3( 1.0, 0.33, 0.10 ), dusk );
				vec3 topTint = mix( vec3( 0.85, 0.99, 1.12 ), vec3( 0.98, 0.73, 1.18 ), dusk );
				// 太陽の円盤は独立させ、周囲の散乱光だけをなだらかに圧縮。
				float peak = max( skyOnly.r, max( skyOnly.g, skyOnly.b ) );
				vec3 air = skyOnly / ( 1.0 + 0.19 * peak );
				air *= mix( topTint, amber, min( 1.0, 0.8 * glow + 0.45 * lowSky ) );
				air += lowSky * ( 0.58 + 0.42 * toward ) * mix( vec3( 0.68, 0.44, 0.35 ), vec3( 0.76, 0.29, 0.30 ), dusk );
				air += amber * ( 1.2 * glow + 5.5 * pow( toward, 300.0 ) );
				float atmosphere = 1.0 - smoothstep( 8500.0, 19000.0, hA );
				skyOnly = mix( skyOnly, air, atmosphere );
				// 円盤の芯は背景だけに残す。映り込み用の空では showSunDisc が 0。
				float core = smoothstep( 0.99984, 0.99991, toward ) * showSunDisc;
				sundiscColor = mix( sundiscColor, vec3( 70.0, 46.0, 24.0 ) * core, atmosphere );
			}
			if ( hA > 1.0 ) {
				thin = exp( -hA / 7500.0 );
				float limb = exp( -max( aboveHz, 0.0 ) / mix( 0.03, 1.2, thin ) );
				// 帯の上は深い青から黒へ（赤から先に抜ける）
				keep = mix( vec3( thin ) * vec3( 0.55, 0.8, 1.25 ), vec3( 1.0 ), limb );
			}
			// 夜（nightK）：空を暗い紺に、太陽の円盤は白い月に（2026-12-04、空戦の夜のステージ）
			float discLum = dot( sundiscColor, vec3( 0.3, 0.59, 0.11 ) );
			vec3 moon = mix( sundiscColor, vec3( discLum ) * vec3( 0.92, 0.96, 1.0 ), nightK ) * mix( 1.0, 0.0012, nightK );
			vec3 skyN = skyOnly * min( keep, vec3( 1.0 ) ) * mix( vec3( 1.0 ), vec3( 0.045, 0.06, 0.115 ), nightK );
			if ( nightK > 0.0 ) {
				// 夜の空（2026-12-05）：月の模様とにじみ・水平線のぼんやりした明るさ・天の川・細かい星
				float ca = dot( dirTrue, vSunDirection );
				vec3 mt = normalize( cross( vSunDirection, vec3( 0.0, 1.0, 0.0 ) ) ), mb = cross( mt, vSunDirection );
				vec2 mc = vec2( dot( dirTrue, mt ), dot( dirTrue, mb ) ) / 0.0093;
				moon *= 1.0 - 0.42 * nightK * smoothstep( 0.45, 0.7, nsNoise( mc * 1.6 + 3.0 ) ) - 0.12 * nightK * dot( mc, mc );
				float ang = acos( clamp( ca, -1.0, 1.0 ) );
				if ( freeNight > 0.0 ) {
					// 月の周囲の強い散乱光を圧縮。月面は空にだけ描き、反射用には光の輪を残す。
					float haze = 1.0 - smoothstep( 8500.0, 21000.0, hA );
					float peak = max( skyN.r, max( skyN.g, skyN.b ) );
					skyN = skyN * vec3( 0.92, 1.03, 0.96 ) / ( 1.0 + 2.4 * peak );
					skyN += haze * ( vec3( 0.049, 0.060, 0.136 ) * exp( -max( aboveHz, 0.0 ) * 7.5 )
						+ vec3( 0.53, 0.65, 0.84 ) * exp( -ang * 33.0 ) );
					moon = vec3( 0.0 );
					if ( ang < 0.019 && showSunDisc > 0.0 ) {
						vec2 uvMoon = mc * 0.58;
						float maria = smoothstep( 0.33, 0.67, nsFbm( vec3( uvMoon * 2.8, 1.7 ) ) );
						float edge = 1.0 - smoothstep( 0.014, 0.017, ang );
						moon = vec3( 5.1, 5.5, 6.0 ) * edge * ( 1.0 - 0.57 * maria );
					}
				}
				float vis = smoothstep( -0.02, 0.1, aboveHz );
				skyN += nightK * ( vec3( 0.035, 0.042, 0.055 ) * exp( -ang / 0.05 ) + vec3( 0.006, 0.008, 0.013 ) * exp( -ang / 0.4 ) );
				skyN += nightK * vec3( 0.005, 0.008, 0.016 ) * exp( -max( aboveHz, 0.0 ) / 0.09 );
				float gb = dot( dirTrue, NS_GAL_N );
				float band = exp( -gb * gb / 0.045 ) * ( 0.55 + 0.45 * dot( dirTrue, NS_GAL_C ) );
				float cl = nsFbm( dirTrue * 9.0 );
				float lane = 1.0 - 0.7 * exp( -gb * gb / 0.0018 ) * smoothstep( 0.35, 0.65, nsFbm( dirTrue * 22.0 + 7.0 ) );
				float moonWash = 1.0 - 0.55 * exp( -ang / 0.6 );
				skyN += nightK * vis * moonWash * vec3( 0.075, 0.08, 0.1 ) * band * ( 0.25 + 0.75 * smoothstep( 0.3, 0.7, cl ) ) * lane;
				// 暗い方向だけ天の川の濃淡を持ち上げる。銀河の向きは既存の星空と共通。
				if ( freeNight > 0.0 ) {
					float fine = band > 0.06 ? nsNoise3( dirTrue * 157.0 ) : 0.5;
					float dust = smoothstep( 0.25, 0.78, cl + 0.24 * ( fine - 0.5 ) ) * lane;
					vec3 tint = mix( vec3( 0.11, 0.19, 0.31 ), vec3( 0.22, 0.14, 0.24 ), cl );
					skyN += vis * moonWash * band * tint * dust;
				}
				// 細かい星（天の川の帯ほど多い）
				vec3 sp2 = dirTrue * mix( 900.0, 205.0, freeNight ), c2 = floor( sp2 );
				float h2 = freeNight > 0.0 ? nsHash( c2 ) : fract( sin( dot( c2, vec3( 41.3, 289.1, 97.7 ) ) ) * 24634.6345 );
				if ( h2 > 0.985 - ( 0.012 + 0.072 * freeNight ) * band ) {
					vec3 cc = c2 + 0.5 + 0.3 * vec3( fract( h2 * 17.3 ) - 0.5, fract( h2 * 53.9 ) - 0.5, fract( h2 * 29.1 ) - 0.5 );
					float tint = fract( h2 * 311.0 );
					vec3 sc = tint < 0.3 ? vec3( 1.0, 0.82, 0.62 ) : tint < 0.7 ? vec3( 0.95, 0.96, 1.0 ) : vec3( 0.75, 0.85, 1.0 );
					float dStar = length( sp2 - cc );
					float star = 1.0 - smoothstep( 0.0, 0.45, dStar );
					if ( freeNight > 0.0 ) {
						float power = pow( fract( h2 * 829.0 ), 4.0 );
						star = ( 1.0 - smoothstep( 0.0, 0.32 + 0.12 * power, dStar ) ) * ( 5.0 + 32.0 * power ) * smoothstep( 0.02, 0.18, ang );
					}
					skyN += sc * star * 0.06 * nightK * vis * moonWash;
				}
			}
			texColor = skyN + moon;
			{
				// 星：方向の格子ごとに一つ。空が暗いほど見える（水平線の帯では消える）
				float starK = max( 1.0 - thin, nightK ) * smoothstep( 0.02, 0.12, aboveHz );
				if ( freeNight > 0.0 ) starK *= 1.0 - smoothstep( 0.97, 0.999, dot( dirTrue, vSunDirection ) );
				if ( starK > 0.01 ) {
					vec3 sp = dirTrue * 420.0;
					vec3 cell = floor( sp );
					float hs = freeNight > 0.0 ? nsHash( cell ) : fract( sin( dot( cell, vec3( 12.9898, 78.233, 37.719 ) ) ) * 43758.5453 );
					if ( hs > 0.982 ) {
						vec3 c = cell + 0.5 + 0.3 * vec3( fract( hs * 13.1 ) - 0.5, fract( hs * 71.7 ) - 0.5, fract( hs * 31.3 ) - 0.5 );
						float d = length( sp - c );
						float mag = pow( fract( hs * 977.0 ), 3.0 );
						float lumSky = dot( skyN, vec3( 0.3, 0.59, 0.11 ) ) * ( 1.0 - 0.9 * nightK );
						texColor += vec3( 0.85, 0.9, 1.0 ) * ( 1.0 - smoothstep( 0.0, 0.4, d ) ) * ( 1.4 + 10.0 * mag ) * starK * ( 1.0 - smoothstep( 0.002, 0.03, lumSky ) );
					}
				}
			}
			gl_FragColor = vec4( min( texColor * skyGain, vec3( 26.0 ) ), 1.0 );`);this.sky.renderOrder=1e6,this.sky.material.depthTest=!0,this.sky.material.depthFunc=3,this.skyScene.add(this.skyEnv),this.cubeRT=new Ce(256,{type:m,generateMipmaps:!0,minFilter:ve}),this.cubeCam=new x(1,5e3,this.cubeRT),G.skyCube.value=this.cubeRT.texture,this.scene.fog=new ee(0xa9c3d8,3e-5),this.scene.add(this.hemi,this.sun,this.sun.target);let n=this.sun.shadow;n.camera.layers.enable(30),this.sun.castShadow=!0,n.camera.left=-85,n.camera.right=85,n.camera.top=85,n.camera.bottom=-85,n.camera.near=20,n.camera.far=1400,n.bias=-4e-4,n.normalBias=.25,this.ocean=new Xn,this.scene.add(this.ocean.mesh);let r=this.quality;this.clouds=new nr(r===`high`?210:r===`mid`?130:80,r===`high`?14:r===`mid`?10:8),this.scene.add(this.clouds.mesh),this.cloudLayers=new or(this.clouds.uniforms.litColor,this.clouds.uniforms.shadeColor,r===`low`),this.scene.add(this.cloudLayers.deck,this.cloudLayers.cirrus,this.cloudLayers.wisps),this.shallows=this.makeShallowsMaterial(),this.buildIslands(),this.scene.add(this.islands),this.base=new kr({detail:li(),normal:ci(3.2),shallows:this.shallows,quality:this.quality,mobile:$}),this.islands.add(this.base.group),this.nightLights=new qn(this.quality===`high`?7e3:this.quality===`mid`?4e3:1500),this.islands.add(this.nightLights.points),this.cities=new Dr(this.quality),this.islands.add(this.cities.group),this.cities.onBuilt=(e,t)=>this.nightLights.addPoints(t),this.continent=new _r(li(),ci(3.2),this.quality===`low`?16:32,6e3),this.cities.bindGround(this.continent.mesh.material),this.scene.add(this.continent.mesh,this.continent.shallows),this.streakPos=new Float32Array(1500);for(let e=0;e<1500;e++)this.streakPos[e]=(Math.random()-.5)*240;let o=new s;o.setAttribute(`position`,new w(this.streakPos,3));let c=document.createElement(`canvas`);c.width=c.height=32;let l=c.getContext(`2d`),u=l.createRadialGradient(16,16,0,16,16,16);u.addColorStop(0,`rgba(255,255,255,1)`),u.addColorStop(1,`rgba(255,255,255,0)`),l.fillStyle=u,l.fillRect(0,0,32,32);let d=new Te({color:0x9aa6b0,size:.3,map:new a(c),transparent:!0,opacity:.4,depthWrite:!1,fog:!1});d.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <worldpos_vertex>`,`gl_PointSize = min( gl_PointSize, 6.0 );
#include <worldpos_vertex>`)},this.streaks=new i(o,d),this.streaks.frustumCulled=!1,this.scene.add(this.streaks),this.post=new lr(this.renderer,this.scene,this.camera,this.quality,$),this.applyQuality(),this.setEnv(`day`)}freeFlightLook=!1;weather=`clear`;setWeather(e){e!==this.weather&&(this.weather=e,this.freeFlightLook&&!this.space&&this.setEnv(this.envName))}setFreeFlightLook(e){this.freeFlightLook!==e&&(this.freeFlightLook=e,!this.space&&en[this.envName]!==Jt[this.envName]&&this.setEnv(this.envName))}setEnv(e){let t=this.freeFlightLook?en[e]:Jt[e],n=t===Xt,r=this.freeFlightLook?t.twilight??0:0;this.envName=e,this.env=t;let i=k.degToRad(90-t.sunElev),a=k.degToRad(t.sunAz);this.sunDir.setFromSphericalCoords(1,i,a),G.sunDir.value.copy(this.sunDir),G.sunColor.value.setRGB(...t.sunColor),G.fogDensity.value=t.fogDensity;for(let e of[this.sky,this.skyEnv]){let n=e.material.uniforms;n.twilight.value=r,n.freeNight.value=+(t===$t),n.turbidity.value=t.turbidity,n.rayleigh.value=t.rayleigh,n.mieCoefficient.value=t.mie,n.mieDirectionalG.value=t.mieG,n.sunPosition.value.copy(this.sunDir);let i=this.freeFlightLook&&(this.weather===`rain`||this.weather===`cloudy`);n.cloudCoverage.value=i?.96:t.highClouds,n.cloudDensity.value=i?.85:.45,n.cloudScale.value=22e-5,n.cloudElevation.value=.3}this.skyEnv.material.uniforms.showSunDisc.value=0;for(let e of[this.sky,this.skyEnv])e.material.uniforms.nightK.value=t.night??0;this.sun.color.setRGB(...t.sunColor),this.sun.intensity=t.sunIntensity,this.hemi.color.setHex(t.hemiSky),this.hemi.groundColor.setHex(t.hemiGround),this.hemi.intensity=t.hemiIntensity;let o=this.scene.fog;o.color.setHex(t.fogColor),o.density=t.fogDensity,this.clouds.uniforms.litColor.value.setRGB(...t.cloudLit),this.clouds.uniforms.shadeColor.value.setRGB(...t.cloudShade),this.clouds.setAmount(t.cumulus),this.clouds.uniforms.relief.value=n||r!==0?1:0,this.cloudLayers.setAmount(t.cumulus,n),this.updateSkyAndSea(),this.ocean.uniforms.deepColor.value.setRGB(...t.waterDeep),this.ocean.uniforms.scatterColor.value.setRGB(...t.waterScatter),this.ocean.uniforms.foam.value=t.foam,this.glintK=t===$t?.105:t.night?.16:r===0?1:.46,this.ocean.uniforms.sunPower.value=2.6*this.glintK;let s=Math.max(t.night??0,1-k.smoothstep(t.sunElev,3,14));G.paintNight.value=this.space?0:t.night??0,this.nightLights.setLevel(s,t===$t),this.cities.setLevel(s);let c=this.post.u;c.exposure.value=t.exposure,c.saturation.value=t.saturation,c.contrast.value=t.contrast,c.shadowTint.value.set(...t.shadowTint),c.lightTint.value.set(...t.lightTint),c.whiteColor.value.set((t.cloudLit[0]+t.cloudShade[0])*.5,(t.cloudLit[1]+t.cloudShade[1])*.5,(t.cloudLit[2]+t.cloudShade[2])*.5),this.post.bloom.strength=t.bloom,this.bakeSky()}pmGen=null;bakeSky(){let e=this.renderer,t=e.getRenderTarget();this.cubeCam.update(e,this.skyScene),this.pmGen??=new fe(e);let n=this.pmGen.fromScene(this.skyScene,0,.1,5e3);this.pmrem?.dispose(),this.pmrem=n,this.scene.environment=n.texture,this.scene.environmentIntensity=this.env.envIntensity,e.setRenderTarget(t)}setQualitySetting(e){this.qualitySetting=e,localStorage.setItem(`tomcat-quality`,e),e!==`auto`&&(this.quality=e,this.applyQuality()),this.pace.reset()}islandLevel={value:0};updateSkyAndSea(){this.clouds.setBillows(this.freeFlightLook&&!this.space&&this.quality!==`low`,this.sunDir);let e=this.ocean.uniforms;this.continent.landDetail.value=this.freeFlightLook&&!this.space&&this.quality!==`low`?1:0,this.islandLevel.value=this.env!==Xt||this.space?0:this.quality===`high`?3:this.quality===`mid`?2:1,e.relativeProjection.value=this.islandLevel.value>0;let t=this.env===Xt&&this.quality!==`low`&&!this.space;e.shadeStrength.value=t?this.quality===`high`?.72:.54:0,t&&(e.cloudMap.value=this.clouds.seaShadow(this.sunDir))}applyQuality(){this.updateSkyAndSea();let e=this.quality;this.renderer.shadowMap.enabled=e!==`low`,this.sun.castShadow=e!==`low`;let t=e===`high`?2048:1024;this.sun.shadow.mapSize.x!==t&&(this.sun.shadow.mapSize.set(t,t),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null),this.post.setQuality(e),this.resize(),this.scene.traverse(e=>{let t=e.material;t&&`needsUpdate`in t&&(t.needsUpdate=!0)})}prMin=0;pixelRatio(){let e=devicePixelRatio||1,t=this.quality===`high`?Math.min(e,2):this.quality===`mid`?Math.min(e,1.5):1;return this.quality===`low`?t:Math.max(t,Math.min(e,this.prMin))}drawSize=new D;resize(){let e=innerWidth,t=innerHeight,n=this.pixelRatio(),r=this.renderer.getSize(this.drawSize);(r.x!==e||r.y!==t||this.renderer.getPixelRatio()!==n||this.post.composer.renderTarget2.width!==e*n||this.post.composer.renderTarget2.height!==t*n)&&(this.renderer.setDrawingBufferSize(e,t,n),this.post.setSize(e,t,n)),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}buildIslands(){let e=li();this.clouds.uniforms.cloudGrain.value=e;let t=ci(3.2),n=q(new j({vertexColors:!0,map:e,normalMap:t,normalScale:new D(1.6,1.6),roughness:.96,metalness:0})),r=this.ocean.uniforms,i={islandLevel:this.islandLevel,islandSun:G.sunDir,cloudMap:r.cloudMap,cloudBounds:r.cloudBounds,shadeStrength:r.shadeStrength};n.onBeforeCompile=e=>{ln(e),dn(e),mn(e,i)},n.customProgramCacheKey=()=>`island-coast-v2`;let a=this.makeShallowsMaterial(!0);Object.assign(a.uniforms,i,{shoreMap:{value:e}});let o=this.makeShallowsMaterial(!0);o.defines={ATOLL_COAST:1},o.uniforms=a.uniforms;let s=new _(0xd6c79a),c=new _(6126140),l=new _(2901030),u=new _(7827562),d=new _(5065288),f=new _(0xf2f5f8),p=new _(3616813),m=new _(6964790),h=new _(9333330),g=new _,v=new _;for(let e of Nt){let t=jt.includes(e),r=t?Lt(this.quality,$):Math.round(Lt(this.quality,$)*(this.quality===`low`?.7:.8));t&&(this.islandSegUsed=r);let i=e.r*2.6,_=new N(i,i,r,r);_.rotateX(-Math.PI/2);let y=_.attributes.position,b=_.attributes.uv,x=new Float32Array(y.count*3),S=i/r;for(let t=0;t<y.count;t++){let n=y.getX(t)+e.x,r=y.getZ(t)+e.z,i=W(e,n,r);y.setY(t,i),b.setXY(t,n/70,r/70);let a=(W(e,n+S,r)-W(e,n-S,r))/(2*S),o=(W(e,n,r+S)-W(e,n,r-S))/(2*S),_=Math.hypot(a,o),C=i/(e.h*1.2),w=I(n/420,r/420,e.seed+9,4),T=I(n/90,r/90,e.seed+31,3);if(i<5+T*6)g.copy(s).multiplyScalar(.9+T*.25);else{g.copy(c).lerp(l,k.smoothstep(w+C*.6,.38,.62)),g.multiplyScalar(.8+T*.45);let t=k.smoothstep(_+C*.35+(T-.5)*.3,.42,.78);v.copy(u).lerp(d,w).multiplyScalar(.85+T*.4),g.lerp(v,t);let a=e.kind===`mesa`||e.kind===`rocks`||e.kind===`atoll`?0:k.smoothstep(C+(w-.5)*.25,.7,.86)*(1-k.smoothstep(_,.75,1.2));if(g.lerp(f,a),e.kind===`volcano`){g.copy(c).lerp(l,k.smoothstep(w,.3,.55)).multiplyScalar(.8+T*.45),g.lerp(v.copy(p).multiplyScalar(.75+T*.5),k.smoothstep(C+(w-.5)*.25,.17,.38)),g.lerp(v.copy(d).multiplyScalar(.8+T*.3),k.smoothstep(_,.9,1.4)*.6),g.lerp(f,a*.5);let t=Math.hypot(n-e.x,r-e.z)/e.r;g.lerp(m,(1-k.smoothstep(t,.1,.2))*.8)}else if(e.kind===`mesa`){let e=.85+.15*Math.sin(i/11+T*2);g.lerp(v.copy(h).multiplyScalar(e*(.85+T*.3)),k.smoothstep(_,.5,.9))}}x[t*3]=g.r,x[t*3+1]=g.g,x[t*3+2]=g.b}_.setAttribute(`color`,new w(x,3)),_.computeVertexNormals(),ai(_,(e,t,n)=>Math.max(y.getY(e),y.getY(t),y.getY(n))>=-6);let C=new A(_,n);C.position.set(e.x,0,e.z),C.receiveShadow=!0,this.islands.add(C),this.ocean.mirror.add(C,r,e.r);let T=$?90:140,ee=new N(i,i,T,T);ee.rotateX(-Math.PI/2);let te=ee.attributes.position,E=new Float32Array(te.count);for(let t=0;t<te.count;t++)E[t]=-W(e,te.getX(t)+e.x,te.getZ(t)+e.z);ee.setAttribute(`depth`,new w(E,1)),ai(ee,(e,t,n)=>{let r=Math.min(E[e],E[t],E[n]);return Math.max(E[e],E[t],E[n])>=-.6&&r<17});let D=new A(ee,e.kind===`atoll`?o:a);D.position.set(e.x,.05,e.z),D.renderOrder=-4,this.islands.add(D)}}makeShallowsMaterial(e=!1){return new y({uniforms:{skyCube:G.skyCube,sunDir:G.sunDir,sunColor:G.sunColor,fogDensity:G.fogDensity,fogTint:G.fogTint,time:G.time,curv:G.curv},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-8,vertexShader:`
        attribute float depth;
        ${e?`uniform float islandLevel;`:``}
        varying float vD; varying vec3 vRel; varying vec2 vXZ; varying float vEdge;
        ${K}
        void main(){
          vD = depth;
          vEdge = smoothstep(0.0, 0.08, min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y)));   // 板の縁で消す（高い所から四角が見えないように）
          vec4 w = modelMatrix * vec4(position, 1.0);
          w.xyz = curveDrop(w.xyz);
          vRel = w.xyz - cameraPosition; vXZ = w.xz;
          gl_Position = projectionMatrix * viewMatrix * w;
          // 遠くの島では大きな世界座標のまま射影すると、浅瀬と海の前後が逆転する。
          ${e?`if (islandLevel > 0.0) gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * vRel, 1.0);`:``}
          #ifdef ATOLL_COAST
            // 板の幅は島の半径の 2.6 倍。礁の外縁で水深が急変する手前から外洋へつなぐ。
            if (islandLevel > 0.0) vEdge *= 1.0 - smoothstep(0.83, 0.94, length(uv - 0.5) * 2.6);
          #endif
        }`,fragmentShader:`
        precision highp float;
        uniform vec3 sunDir; uniform vec3 sunColor; uniform float time;
        varying float vD; varying vec3 vRel; varying vec2 vXZ; varying float vEdge;
        ${cn}
        ${e?pn+`uniform sampler2D shoreMap;`:``}
        void main(){
          if (vD < -0.6) discard;
          float dist = length(vRel);
          float shallow = 1.0 - smoothstep(0.0, 17.0, vD);
          vec3 amb = textureLod(skyCube, vec3(0.0, 1.0, 0.0), 7.0).rgb;
          vec3 light = amb * 1.1 + sunColor * smoothstep(-0.02, 0.25, sunDir.y) * 1.4;
          vec3 col = mix(vec3(0.015, 0.2, 0.25), vec3(0.2, 0.52, 0.46), shallow * shallow) * light * 0.55;
          // 波打ち際：岸へ寄せる白い筋
          float wob = sin(vXZ.x * 0.045) + sin(vXZ.y * 0.038) * 1.3;
          float wave = sin(vD * 1.9 + time * 1.1 + wob) * 0.5 + 0.5;
          float line = smoothstep(2.6, 0.0, vD) * smoothstep(0.35, 0.95, wave) + smoothstep(0.5, -0.2, vD) * 0.8;
          line = clamp(line, 0.0, 1.0) * (1.0 - smoothstep(4000.0, 12000.0, dist));   // 遠くの白い筋はちらつくので消す
          col = mix(col, light * 0.6, line);
          float alpha = max(shallow * shallow * 0.82, line) * vEdge;
          ${e?hn:``}
          col = mix(col, skyFog(vRel / dist), fogAmount(dist));
          gl_FragColor = vec4(col, alpha);
        }`})}update(e,t,n){G.time.value=e,this.sky.material.uniforms.time.value=e;let r=this.camera.position;this.sky.position.copy(r),this.updateAltitude(r.y),this.space||(this.ocean.update(r,this.camera.far,this.quality!==`low`),this.clouds.update(r),this.base.update(r)),this.sun.position.copy(t).addScaledVector(this.sunDir,700),this.sun.target.position.copy(t);let i=this.clouds.densityAt(r);this.whiteout+=(i-this.whiteout)*.12,this.space||this.cloudLayers.update(r,this.whiteout);let a=Math.min(.42,Math.max(0,(n.length()-80)/420))*(r.y<6e3?1:.4)*(1-this.highK);if(this.streaks.material.opacity=a,this.streaks.visible=!this.space&&a>0,!this.streaks.visible)return;let o=this.streakPos,s=!1;for(let e=0;e<o.length;e+=3)for(let t=0;t<3;t++){let n=o[e+t]-(t===0?r.x:t===1?r.y:r.z);if(n>120)o[e+t]-=240*Math.ceil((n-120)/240);else if(n<-120)o[e+t]+=240*Math.ceil((-n-120)/240);else continue;s=!0}s&&(this.streaks.geometry.attributes.position.needsUpdate=!0)}updateAltitude(e){if(this.altitude=e,this.space){this.post.u.rain.value=this.post.u.skyWash.value=0,G.fogDensity.value=0,this.scene.fog.density=0,this.camera.far!==3e6&&(this.camera.far=3e6,this.camera.updateProjectionMatrix()),this.highK=1;return}let t=this.freeFlightLook?this.weather:`clear`,n=t===`rain`,r=t===`mist`,i=t===`clear`?0:1-k.smoothstep(e,r?130:1600,r?950:3650);this.post.u.rain.value=n?i*(this.quality===`low`?.42:1):0,this.post.u.skyWash.value=i*(n?.85:r?.38:.56),t!==`clear`&&(this.sun.intensity=this.env.sunIntensity*(1-i*(n?.76:r?.27:.54)));let a=an(e)*(1+i*(r?17:n?6.2:1.25));G.fogDensity.value=this.env.fogDensity*this.fogMul*a,this.scene.fog.density=this.env.fogDensity*this.fogMul*a,G.curv.value=on(e),nn(e,G.fogTint.value),this.sky.material.uniforms.altitude.value=e;let o=Math.max(9e4,sn(e)*1.15+2e4);Math.abs(o-this.camera.far)>this.camera.far*.03&&(this.camera.far=o,this.camera.updateProjectionMatrix()),this.highK=k.smoothstep(e,9e3,16e3)}highK=0;space=!1;spaceLights(){G.paintNight.value=0,this.sun.color.setRGB(1,.97,.93),this.hemi.color.setRGB(.35,.42,.55),this.hemi.groundColor.setRGB(.12,.16,.24),this.hemi.intensity=.35,this.scene.environmentIntensity=.12}async warm(e,t=this.camera){let n=this.renderer,r=new Set,i=e=>{let t=e;t&&t.isTexture&&!t.isRenderTargetTexture&&r.add(t)};e.traverse(e=>{let t=e.material;if(t)for(let e of Array.isArray(t)?t:[t]){for(let t of Object.values(e))i(t);let t=e.uniforms;if(t)for(let e in t)i(t[e]?.value)}});for(let e of r)n.initTexture(e);let a=[];e.traverse(e=>{e.visible||=(a.push(e),!0)});let o=n.getRenderTarget();n.setRenderTarget(this.post.composer.readBuffer);let s=Promise.resolve();try{s=n.compileAsync(e,t,this.scene)}finally{n.setRenderTarget(o);for(let e of a)e.visible=!1}await s}setSpace(e){if(e!==this.space){this.space=e;for(let t of[this.sky,this.ocean.mesh,this.clouds.mesh,this.islands,this.continent.mesh,this.continent.shallows,this.streaks])t.visible=!e;this.cloudLayers.setVisible(!e),e?(Vt.value=0,this.spaceLights()):(this.setEnv(this.envName),this.camera.far=9e4,this.camera.updateProjectionMatrix())}}get inCloud(){return this.whiteout}fitNear(e){let t=e*.4,n=this.camera.near,r=.5;for(let e of[1,2,4])t>=(e>n?e*1.25:e)&&(r=e);r!==n&&(this.camera.near=r,this.camera.updateProjectionMatrix())}inset=null;render(e=!1){this.space||(this.continent.update(this.camera),this.cities.update(this.camera.position),this.cities.updateDetail(this.renderer,this.camera.position,this.sunDir,this.freeFlightLook&&this.quality!==`low`));let t=this.freeFlightLook&&!this.space&&this.quality!==`low`&&this.ocean.mesh.visible;this.ocean.uniforms.seaLook.value=+!!t,this.ocean.uniforms.litCoast.value=this.nightLights.points.visible,this.ocean.mirror.update(this.renderer,this.camera,this.sunDir,t&&this.islands.visible,this.nightLights.points.visible);let n=performance.now(),r=(n-(this.last||n))/1e3,i=Math.min(.1,r);this.last=n;let a=this.post.u,o=this.fx;a.whiteout.value=this.whiteout*.74,a.hurt.value=o.hurt,o.hurt=Math.max(0,o.hurt-i*1.4),a.gray.value=o.gray,a.fade.value=o.fade,a.aberration.value=o.aberration,this.post.render(i);let s=this.inset;if(s){let e=this.ocean.mirror.amount,t=e.value;e.value=0;try{this.post.renderInset(this.renderer,this.scene,s.cam,s.x,s.y,s.w,s.h,Math.min(this.renderer.getPixelRatio(),1.5))}finally{e.value=t}}e?this.autoQuality(r):this.pace.reset()}autoQuality(e){this.qualitySetting!==`auto`||this.quality===`low`||document.hidden?this.pace.reset():this.pace.step(e)&&(this.quality=this.quality===`high`?`mid`:`low`,localStorage.setItem(`tomcat-quality-auto`,this.quality),this.applyQuality())}};function ai(e,t){let n=e.index;if(!n)return;let r=n.array,i=[];for(let e=0;e<r.length;e+=3)t(r[e],r[e+1],r[e+2])&&i.push(r[e],r[e+1],r[e+2]);e.setIndex(i)}function oi(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function si(e,t,n=4,r=64){let i=new Float32Array(e*e),a=oi(t),o=1,s=0;for(let t=n;t<=r;t*=2){let n=new Float32Array(t*t).map(()=>a()),r=(e,r)=>n[(r%t+t)%t*t+(e%t+t)%t];for(let n=0;n<e;n++)for(let a=0;a<e;a++){let s=a/e*t,c=n/e*t,l=Math.floor(s),u=Math.floor(c),d=s-l,f=c-u,p=d*d*(3-2*d),m=f*f*(3-2*f),h=r(l,u),g=r(l+1,u),_=r(l,u+1),v=r(l+1,u+1);i[n*e+a]+=o*((h+(g-h)*p)*(1-m)+(_+(v-_)*p)*m)}s+=o,o*=.55}for(let e=0;e<i.length;e++)i[e]/=s;return i}function ci(e){let t=si(256,3,8,128),n=new Uint8Array(262144);for(let r=0;r<256;r++)for(let i=0;i<256;i++){let a=t[r*256+(i+1)%256]-t[r*256+(i+256-1)%256],o=t[(r+1)%256*256+i]-t[(r+256-1)%256*256+i],s=new O(-a*e*4,-o*e*4,1).normalize(),c=(r*256+i)*4;n[c]=(s.x*.5+.5)*255,n[c+1]=(s.y*.5+.5)*255,n[c+2]=(s.z*.5+.5)*255,n[c+3]=255}let r=new f(n,256,256,c);return r.wrapS=r.wrapT=me,r.magFilter=ae,r.minFilter=ve,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r}function li(){let e=si(256,5,8,128),t=new Uint8Array(262144);for(let n=0;n<65536;n++){let r=150+e[n]*130;t[n*4]=t[n*4+1]=t[n*4+2]=Math.max(0,Math.min(255,r)),t[n*4+3]=255}let n=new f(t,256,256,c);return n.wrapS=n.wrapT=me,n.magFilter=ae,n.minFilter=ve,n.generateMipmaps=!0,n.colorSpace=pe,n.anisotropy=4,n.needsUpdate=!0,n}var ui=e({confirmBulk:()=>ji,confirmDownload:()=>Ai,fileSize:()=>mi,forget:()=>Ci,formatMB:()=>hi,isCached:()=>Oi,loadModel:()=>Ni,modelFiles:()=>Ti,onWifi:()=>_i,orForget:()=>xi,uncached:()=>Ei,validModel:()=>yi}),di=`tomcat-models-v1`,fi=null,pi={};async function mi(e){if(!fi)try{let e=await(await fetch(`models/manifest.json`,{cache:`no-cache`})).json();fi=e.files??{},pi=e.hash??{}}catch{return 0}return fi[e]??0}function hi(e){return e>=1e6?`${(e/1e6).toFixed(1)}MB`:`${Math.max(1,Math.round(e/1e3))}KB`}function gi(){return navigator.connection}function _i(){let e=gi();return!e||!e.type?null:e.type===`wifi`||e.type===`ethernet`}async function vi(e){if(!(`caches`in self))return null;try{let t=await(await caches.open(di)).match(await Si(e));if(!t)return null;let n=await t.arrayBuffer();return yi(e,n)?n:(bi.add(e),await Ci(e),null)}catch{return null}}function yi(e,t){if(!t.byteLength)return!1;if(!e.endsWith(`.glb`))return!0;if(t.byteLength<12)return!1;let n=new DataView(t);return n.getUint32(0,!0)===0x46546c67&&n.getUint32(4,!0)===2&&n.getUint32(8,!0)===t.byteLength}var bi=new Set;async function xi(e,t){try{return await t}catch(t){throw bi.add(e),await Ci(e),t}}async function Si(e){await mi(e);let t=pi[e];return t?`models/${e}?v=${t}`:`models/${e}`}async function Ci(e){if(`caches`in self)try{await(await caches.open(di)).delete(`models/${e}`,{ignoreSearch:!0})}catch{}}async function wi(e,t){if(`caches`in self)try{let n=await caches.open(di);await n.delete(`models/${e}`,{ignoreSearch:!0}),await n.put(await Si(e),new Response(t,{headers:{"content-type":`model/gltf-binary`}}))}catch{}}async function Ti(){return await mi(``),Object.keys(fi??{})}async function Ei(e){if(!(`caches`in self))return e;try{let t=await caches.open(di),n=new Set((await t.keys()).map(e=>{let t=new URL(e.url);return t.pathname.replace(/^.*\/models\//,`models/`)+t.search})),r=[];for(let t of e)n.has(await Si(t))||r.push(t);return r}catch{return e}}async function Di(e){if(!(`caches`in self))return!1;try{return!!await(await caches.open(di)).match(await Si(e))}catch{return!1}}async function Oi(e){for(let t of e)if(!await Di(t))return!1;return!0}function ki(e){let t=document.getElementById(`app`),n=document.activeElement;return t?.setAttribute(`inert`,``),document.body.appendChild(e),(e.querySelector(`[data-a="yes"]`)??e.querySelector(`button`))?.focus(),new Promise(r=>{let i=i=>{e.remove(),removeEventListener(`keydown`,a,!0),document.querySelector(`.modal`)||t?.removeAttribute(`inert`),n?.isConnected&&n.focus(),r(i)},a=t=>{if(t.code===`Escape`){t.preventDefault(),t.stopPropagation(),i(`no`);return}let n=[...e.querySelectorAll(`button`)],r=n.indexOf(document.activeElement),a=t.code===`ArrowRight`||t.code===`ArrowDown`||t.code===`Tab`&&!t.shiftKey?1:t.code===`ArrowLeft`||t.code===`ArrowUp`||t.code===`Tab`&&t.shiftKey?-1:0;a?(t.preventDefault(),t.stopPropagation(),n[(r+a+n.length)%n.length]?.focus()):(t.code===`Enter`||t.code===`NumpadEnter`||t.code===`Space`)&&t.stopPropagation()};addEventListener(`keydown`,a,!0),e.addEventListener(`click`,e=>{let t=e.target.closest(`[data-a]`)?.dataset.a;t&&i(t)})})}async function Ai(e,t){if(!$||_i()===!0)return!0;let n=await Ei(e);if(!n.length)return!0;let r=0;for(let e of n)r+=await mi(e);let i=gi(),a=i?.saveData||i?.effectiveType===`2g`||i?.effectiveType===`slow-2g`||i?.effectiveType===`3g`;return new Promise(e=>{let n=document.createElement(`div`);n.className=`modal`,n.innerHTML=`
      <div class="modal-card">
        <header class="panel-head"><div class="panel-en">DOWNLOAD</div><div class="panel-title">データの読み込み</div></header>
        <div class="panel-body">
          <div class="modal-size"><span>${t}</span><b>${hi(r)}</b></div>
          <p>モバイル回線だと通信量がかかります。<br><b>Wi-Fi</b> につないでからがおすすめです。${a?`<br>いまの回線は遅いようです。`:``}</p>
          <p class="modal-note">一度読み込むと、この端末に保存されて次からは通信しません。</p>
        </div>
        <div class="modal-buttons">
          <button class="btn ghost" data-a="no">あとで（Wi-Fi で）</button>
          <button class="btn" data-a="yes">読み込む</button>
        </div>
      </div>`,ki(n).then(t=>e(t===`yes`))})}function ji(e,t){let n=e.reduce((e,t)=>e+t.bytes,0);return new Promise(r=>{let i=document.createElement(`div`);i.className=`modal bulk`;let a=t===void 0?``:t?hi(t):`保存済み`;i.innerHTML=`
      <div class="modal-card">
        <header class="panel-head"><div class="panel-en">DOWNLOAD</div><div class="panel-title">データの読み込み</div></header>
        <div class="panel-body">
          ${t===void 0?``:`<div class="bulk-quick"><b>はじめて飛ぶ　${a}</b><span>機体と飛行に使う音だけ。海やほかの曲はあとで選べます。</span></div>`}
          <div class="bulk-rows">${e.map(e=>`<div class="bulk-row"><span>${e.label}</span><span>${hi(e.bytes)}</span></div>`).join(``)}</div>
          <div class="modal-size"><span>全部保存する場合</span><b>${hi(n)}</b></div>
          ${$?`<p><b>Wi-Fi</b> につないでからがおすすめです。</p>`:``}
          <p class="modal-note">まとめて保存する間も遊べます。保存済みの分は含みません。</p>
        </div>
        <div class="modal-buttons">
          <button class="btn ghost" data-a="no">あとで</button>
          <button class="btn${t===void 0?``:` ghost`}" data-a="all">全部保存</button>
          ${t===void 0?``:`<button class="btn" data-a="yes">まず飛ぶ<small>${a}</small></button>`}
        </div>
      </div>`,ki(i).then(e=>r(e===`all`?`all`:e===`yes`?`flight`:`later`))})}var Mi=new Map;async function Ni(e,t,n){let r=await vi(e);if(r)return t?.(1),r;let i=Mi.get(e);if(i){let e=await i;return t?.(1),e.slice(0)}let a=Pi(e,t,n);Mi.set(e,a);try{return await a}finally{Mi.get(e)===a&&Mi.delete(e)}}async function Pi(e,t,n){let r=await fetch(await Si(e),{signal:n,cache:bi.has(e)?`reload`:`default`});if(!r.ok||!r.body)throw Error(`${e} を読めない (${r.status})`);let i=Number(r.headers.get(`content-length`))||await mi(e),a=r.body.getReader(),o=[],s=0;for(;;){let{done:e,value:n}=await a.read();if(e)break;o.push(n),s+=n.length,i&&t?.(Math.min(1,s/i))}let c=new Uint8Array(s),l=0;for(let e of o)c.set(e,l),l+=e.length;if(!yi(e,c.buffer))throw bi.add(e),Error(`${e} が壊れている（${s} バイト）`);return bi.delete(e),await wi(e,c.buffer),t?.(1),c.buffer}export{z as A,zt as C,Qe as D,it as E,Fe as F,Pe as I,tt as M,Tt as N,$e as O,et as P,Lt as S,R as T,Jt as _,hi as a,jt as b,Ti as c,Ei as d,ii as f,cn as g,G as h,Ci as i,rt as j,wt as k,ui as l,Fn as m,Ai as n,Oi as o,$ as p,mi as r,Ni as s,ji as t,xi as u,q as v,L as w,Rt as x,fn as y};