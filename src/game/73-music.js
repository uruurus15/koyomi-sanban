var GT = 0.3,
  HT = 0.5,
  VT = 0.3,
  LEADS = { fue: { i: "fue", oct: 1, g: 0.38 }, shami: { i: "shami", g: 0.46 }, koto: { i: "koto", g: 0.5 }, shaku: { i: "shaku", g: 0.52 } },
  ui = null,
  V0 = null,
  Up = null,
  Op = null,
  X0 = 0,
  zi = null,
  W0 = null,
  Ks = null,
  Na = null,
  z2 = !1,
  WT = 0,
  Zs = new Map(),
  Bp = new Set(),
  Gp = [],
  q0 = [],
  bs = () => ui.currentTime,
  I3 = (i) => (i && LEADS[i] ? { lead: LEADS[i] } : {});
function O2(i, t, e) {
  if (ui) return;
  ((ui = i), (V0 = ui.createGain()), (V0.gain.value = 0), (Up = ui.createGain()), V0.connect(Up), Up.connect(e || ui.destination));
  let n = ui.createConvolver(),
    s = T3(ui.sampleRate),
    r = ui.createBuffer(2, s[0].length, ui.sampleRate);
  (r.copyToChannel(s[0], 0),
    r.copyToChannel(s[1], 1),
    (n.normalize = !1),
    (n.buffer = r),
    (Op = ui.createGain()),
    (Op.gain.value = VT),
    Op.connect(n),
    n.connect(V0));
  try {
    ((Na = new Worker(
      URL.createObjectURL(
        new Blob(
          [
            `(()=>{var x0=44100,{sin:v,cos:r0,exp:S,sqrt:t0,min:k,max:G,floor:D,ceil:p0,abs:B,tanh:f0,round:m0,atan2:h0,PI:a0}=Math,w=a0*2,V=t=>440*2**((t-69)/12),P=t=>{let o=t|0;return()=>{o=o+1831565813|0;let e=Math.imul(o^o>>>15,o|1);return e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/2147483648-1}},F=t=>new Float32Array(D(t*44100));function L(t,o,e,n,c){let s=w*e/44100,f=v(s)/(2*n),r=1+f,l=f/r*c,u=-2*r0(s)/r,a=(1-f)/r,g=0,i=0,p=0,d=0;for(let y=0;y<o.length;y++){let m=o[y],A=l*(m-i)-u*p-a*d;i=g,g=m,d=p,p=A,t[y]+=A}return t}function d0(t,o){let e=1-S(-w*o/44100),n=0;for(let c=0;c<t.length;c++)n+=(t[c]-n)*e,t[c]=n;return t}function o0(t,o){let e=S(-w*o/44100),n=0,c=0;for(let s=0;s<t.length;s++){let f=t[s];n=e*(n+f-c),c=f,t[s]=n}return t}function M(t,o){let e=k(t.length,D(o*44100));for(let n=0;n<e;n++)t[t.length-1-n]*=n/e;return t}function H(t,o=.16,e=.3){let n=k(t.length,D(e*44100)),c=0,s=0;for(let r=0;r<n;r++)c+=t[r]*t[r];for(let r of t)s=G(s,B(r));let f=k(o/t0(c/n+1e-12),.95/(s+1e-9));for(let r=0;r<t.length;r++)t[r]*=f;return t}function O(t,o,{t60:e,hi:n,pos:c,cut:s,noise:f=.1,amp:r=1,seed:l=1}){let u=44100/o,a=w/u,g=75.6/(n*o),i=(2*g+1-t0(4*g+1))/(2*g),p=(1-i)/t0(1-2*i*r0(a)+i*i),d=u-h0(i*v(a),1-i*r0(a))/a,y=D(d-.4),m=d-y,A=v((1-m)*a/2)/v((1+m)*a/2),q=k(.99995,10**(-3/(o*e))/p),x=p0(u),R=new Float32Array(x),T=D(k(u/2.3,12e3/o)),E=P(l);for(let h=1;h<=T;h++){let J=v(h*a0*c)/h*S(-h*o/s),K=w*h/u;for(let Y=0;Y<x;Y++)R[Y]+=J*v(K*Y)}let Q=0;for(let h of R)Q=G(Q,B(h));let Z=0;for(let h=0;h<x;h++)R[h]=R[h]/Q+E()*f*S(-3*h/x),Z+=R[h]/x;let z=new Float32Array(y),b=0,j=0,X=0,C=0;for(let h=0;h<t.length;h++){j=(1-i)*z[b]+i*j;let J=A*j+X-A*C;X=j,C=J;let K=q*J+(h<x?R[h]-Z:0);z[b]=K,++b===y&&(b=0),t[h]+=K*r}return t}var U=(t,o,e,n,c)=>{let s=F(t),f=P(n);for(let r=0;r<s.length;r++)s[r]=f()*c*S(-r/44100/o);return e?d0(s,e):s},W=(t,o,e=0)=>{for(let n=0;n<o.length&&n+e<t.length;n++)t[n+e]+=o[n];return t};function k0(t){let o=V(t),e=(293/o)**.45,n=F(G(1.3,k(3.4,2.7*e))),c=t*7;O(n,o,{t60:3.6*e,hi:.95,pos:.07,cut:3600,noise:.16,amp:.8,seed:c}),O(n,o*1.0006,{t60:1.1*e,hi:.42,pos:.19,cut:2200,noise:.05,amp:.55,seed:c+1});let s=Float32Array.from(n,f=>f*.75);for(let[f,r,l]of[[142,5,.3],[236,6,.42],[410,6,.38],[705,6,.3],[1180,5,.26],[2350,3,.22]])L(s,n,f,r,l);return W(s,o0(U(.02,.0035,7e3,c+2,.5),1800)),M(H(s,.15),.25)}function g0(t){let o=V(t),e=(220/o)**.5,n=F(G(.7,k(1.7,1.35*e))),c=t*11;O(n,o,{t60:1.5*e,hi:.34,pos:.12,cut:3e3,noise:.22,amp:.8,seed:c}),O(n,o*.9995,{t60:1.1*e,hi:.8,pos:.035,cut:8e3,noise:.1,amp:.2,seed:c+1});let s=Float32Array.from(n,r=>r*.55);for(let[r,l,u]of[[330,4,.6],[610,4,.75],[930,5,.5],[1750,4,.4],[3100,3,.3]])L(s,n,r,l,u);o0(s,150);let f=F(.12);for(let[r,l,u]of[[205,.5,.028],[342,.4,.02],[560,.28,.014],[890,.2,.01]])for(let a=0;a<f.length;a++)f[a]+=v(w*r*a/44100)*l*S(-a/44100/u)*k(1,a/30);W(f,U(.05,.006,4200,c+2,1.1));for(let r=0;r<f.length;r++)f[r]*=.62;W(s,f);for(let r=0;r<s.length;r++)s[r]=f0(s[r]*1.5)/1.5;return M(H(s,.15,.2),.12)}function y0(t){let o=V(t),e=(98/o)**.4,n=F(G(1.6,k(3,2.5*e))),c=t*13;O(n,o,{t60:3.4*e,hi:.55,pos:.13,cut:1500,noise:.08,amp:.9,seed:c}),O(n,o*1.0005,{t60:1.2*e,hi:.3,pos:.28,cut:1e3,noise:.03,amp:.5,seed:c+1});let s=Float32Array.from(n,f=>f*.8);for(let[f,r,l]of[[96,3,.4],[190,4,.5],[340,4,.35],[820,4,.2]])L(s,n,f,r,l);W(s,U(.03,.005,2400,c+2,.28));for(let f=0;f<s.length;f++)s[f]=f0(s[f]*1.3)/1.3;return M(H(s,.2,.35),.3)}var $=2048,s0=t=>{let o=new Float32Array($+1);for(let[e,n]of t)for(let c=0;c<=$;c++)o[c]+=n*v(w*e*c/$);return o},c0=(t,o)=>{let e=(o-D(o))*$,n=e|0;return t[n]+(t[n+1]-t[n])*(e-n)};function i0(t,{dur:o,soft:e,hard:n,breath:c,chiff:s,vib:f,vibHz:r,vibAt:l,am:u,att:a,scoop:g,hiss:i}){let p=V(t),d=F(o),y=d.length,m=P(t*17),A=z=>z.map((b,j)=>[j+1,b]).filter(([b])=>b*p<15e3),q=s0(A(e)),x=s0(A(n)),R=F(o),T=[0,0];for(let z=0;z<y;z++)R[z]=m();let E=F(o);L(E,R,p,14,1),L(E,R,p*2,16,.55),L(E,R,p*3,16,.3);let Q=o0(Float32Array.from(R),2600),Z=0;for(let z=0;z<y;z++){let b=z/44100,j=k(1,b/a)**1.4,X=k(1,G(0,b-l)/.5),C=v(w*r*b-1.2)*X;T[0]+=(m()-T[0])*9e-4,T[1]+=(m()-T[1])*6e-4,Z+=p*2**((f*C+T[0]*60-g*S(-b/.035))/1200)/44100;let h=k(1,G(0,.42+.25*C*u*4+T[1]*6+.5*S(-b/.09))),J=c0(q,Z)*(1-h)+c0(x,Z)*h,K=1+s*S(-b/.03);d[z]=(J*j*(1+u*C)+(E[z]*2.4+Q[z]*i)*c*K*k(1,b/(a*.35)))*.5}return M(H(d,.17,.8),.25)}var S0=t=>i0(t,{dur:3.9,soft:[1,.34,.2,.07,.03],hard:[1,.62,.46,.24,.14,.08,.05],breath:.34,chiff:2.4,vib:15,vibHz:4.5,vibAt:.42,am:.13,att:.075,scoop:34,hiss:.16}),R0=t=>i0(t,{dur:3.1,soft:[1,.2,.07,.02],hard:[1,.4,.2,.09,.045,.02],breath:.16,chiff:2,vib:10,vibHz:5.4,vibAt:.3,am:.07,att:.032,scoop:16,hiss:.12});function n0(t,{len:o=2,amp:e,voices:n,form:c=()=>1,top:s=9e3,dust:f=0}){let r=V(t),l=D(o*44100),u=l/44100,a=new Float32Array(l),g=[];for(let p=1;p*r<s;p++)g.push([p,e(p)*c(p*r)]);let i=s0(g);for(let[p,d,y,m,A]of n){let q=G(1,m0(r*2**(p/1200)*u)),x=d?r*u*(2**(d/1200)-1)/(w*y):0;for(let R=0;R<l;R++){let T=R/l;a[R]+=c0(i,q*T+m+x*v(w*(y*T+m)))*A}}if(f){let p=P(t*19),d=new Float32Array(l*2);for(let m=0;m<l;m++)d[m]=d[m+l]=p();let y=new Float32Array(l*2);L(y,d,k(3e3,r*6),1.2,f);for(let m=0;m<l;m++)a[m]+=y[m+l]}return H(a,.17,o)}var _=(t,o,e,n)=>n*S(-(((t-o)/e)**2)),b0=t=>n0(t,{amp:o=>1/o**1.05,top:7600,form:o=>(.35+_(o,300,140,.7)+_(o,620,220,.8)+_(o,1250,420,.75)+_(o,2700,900,.7))/(1+(o/4200)**4),voices:[[-9,11,10,.13,1],[-3,13,11,.57,1],[0,9,9,.31,1.1],[5,12,12,.79,1],[10,10,10,.92,.9]],dust:.12}),z0=t=>n0(t,{len:3,amp:o=>[0,1,.55,.62,.3,.34,.18,.2,.1,.1,.05][o]||.03/(o-9),top:11e3,voices:[[0,0,1,.1,1],[2.4,0,1,.6,.55]]}),v0=t=>n0(t,{amp:o=>[0,1,.92,.7,.52,.36,.24,.15,.09,.05][o]||.02,top:3600,voices:[[-4,6,9,.2,1],[3,8,10,.7,.9],[0,4,8,.45,.8]],dust:.08}),w0=t=>n0(t,{len:4,amp:o=>.9**o/o**.7,form:o=>1/(1+(o/420)**3),top:1600,voices:[[-5,3,2,.1,1],[4,3,3,.5,.9]]});function e0({f:t,drop:o,dropT:e,modes:n,dec:c,dur:s,nz:f,nfc:r,ndec:l,sat:u=1,seed:a=1,rms:g=.2}){let i=F(s),p=i.length;for(let[d,y,m]of n){let A=0;for(let q=0;q<p;q++){let x=q/44100;A+=w*t*d*(1+o*S(-x/e))/44100,i[q]+=v(A)*y*S(-x/(c*m))*k(1,q/40)}}if(W(i,U(k(s,l*7),l,r,a,f)),u!==1)for(let d=0;d<p;d++)i[d]=f0(i[d]*u)/u;return M(H(i,g,k(.3,s)),.05)}function I({parts:t,dur:o,nz:e=0,nfc:n=6e3,ndec:c=.004,seed:s=1,rms:f=.13,sec:r=.15}){let l=F(o);for(let[u,a,g]of t)for(let i=0;i<l.length;i++)l[i]+=v(w*u*i/44100)*a*S(-i/44100/g)*k(1,i/12);return e&&W(l,U(k(o,c*8),c,n,s,e)),M(H(l,f,k(r,o)),.03)}var l0={odaiko:()=>e0({f:63,drop:.42,dropT:.05,modes:[[1,1,1],[1.51,.55,.5],[2.07,.4,.34],[2.62,.26,.22],[3.4,.16,.14]],dec:.5,dur:1.9,nz:1.1,nfc:900,ndec:.035,sat:1.7,seed:3,rms:.27}),don:()=>e0({f:98,drop:.34,dropT:.032,modes:[[1,1,1],[1.55,.6,.55],[2.12,.42,.38],[2.7,.28,.25],[3.5,.18,.16]],dec:.23,dur:.95,nz:1,nfc:1900,ndec:.018,sat:1.5,seed:5,rms:.23}),ka:()=>I({parts:[[870,1,.026],[1430,.8,.02],[2310,.55,.013],[3720,.3,.008]],dur:.16,nz:.9,ndec:.003,seed:7,rms:.12,sec:.06}),shime:()=>e0({f:372,drop:.12,dropT:.012,modes:[[1,1,1],[1.59,.75,.75],[2.14,.55,.6],[2.65,.42,.5],[3.5,.3,.35]],dec:.052,dur:.32,nz:1.1,nfc:7e3,ndec:.011,seed:9,rms:.14}),tsuzu:()=>{let t=F(.6),o=t.length;for(let[e,n,c]of[[1,1,1],[1.62,.4,.5],[2.3,.22,.3]]){let s=0;for(let f=0;f<o;f++){let r=f/44100;s+=w*262*e*(1-.13*S(-r/.03))/44100,t[f]+=v(s)*n*S(-r/(.13*c))*k(1,f/40)}}return W(t,U(.06,.008,3e3,11,.7)),M(H(t,.17,.2),.05)},kane:()=>I({parts:[[1740,1,.2],[2540,.8,.17],[3420,.7,.13],[4180,.5,.1],[5110,.45,.08],[6290,.3,.05],[7650,.2,.035]],dur:.7,nz:.5,nfc:9e3,ndec:.003,seed:13,rms:.075}),chiki:()=>I({parts:[[1770,1,.026],[2590,.8,.022],[3480,.7,.018],[4260,.5,.014],[5200,.4,.01]],dur:.14,nz:.8,nfc:9e3,ndec:.003,seed:15,rms:.06,sec:.06}),suzu:()=>{let t=F(.4),o=P(17);for(let e=0;e<18;e++){let n=D(B(o())*.13*44100),c=5200+B(o())*3900,s=.4+B(o())*.6,f=.018+B(o())*.03;for(let r=n;r<t.length;r++)t[r]+=v(w*c*(r-n)/44100)*s*S(-(r-n)/44100/f)}return M(H(t,.045,.2),.05)},hyoshi:()=>I({parts:[[1190,1,.045],[2080,.8,.034],[3150,.5,.02],[4700,.3,.012]],dur:.35,nz:1,nfc:9e3,ndec:.0025,seed:19,rms:.12,sec:.08}),moku:()=>I({parts:[[412,1,.05],[705,.55,.03],[1260,.3,.015]],dur:.28,nz:.4,nfc:2200,ndec:.004,seed:21,rms:.13,sec:.08}),chappa:()=>{let t=o0(U(1.6,.3,0,23,1),3400),o=P(24);for(let e=0;e<22;e++){let n=2600+B(o())*6800,c=.12+B(o())*.4;for(let s=0;s<t.length;s++)t[s]+=v(w*n*s/44100)*.12*S(-s/44100/c)}return M(H(t,.075,.4),.2)},rin:()=>I({parts:[[783.99,1,1.5],[785.2,.5,1.4],[2148,.5,.7],[4140,.25,.32],[6500,.1,.16]],dur:3.6,nz:.12,seed:25,rms:.085,sec:.5}),bonsho:()=>{let t=I({parts:[[98,1,2.6],[98.7,.8,2.4],[197,.6,1.5],[262,.55,1.1],[331,.35,.8],[415,.28,.5],[566,.18,.3],[812,.1,.16]],dur:5.5,nz:.6,nfc:900,ndec:.03,seed:27,rms:.2,sec:.8});return M(t,.8)}},N=(t,o,e)=>{let n=[];for(let c=t;c<=o;c+=e)n.push(c);return n},u0={koto:{z:N(43,88,3),make:k0,rel:.22,min:.7,dyn:1},shami:{z:N(43,82,3),make:g0,rel:.09,min:.24,dyn:1},bass:{z:N(31,59,4),make:y0,rel:.14,min:.2,dyn:1},shaku:{z:N(56,83,3),make:S0,rel:.13,min:.1,wind:1},fue:{z:N(68,92,3),make:R0,rel:.08,min:.07,wind:1},gen:{z:N(38,86,4),make:b0,loop:1,att:.16,rel:.3},sho:{z:N(62,90,4),make:z0,loop:1,att:.9,rel:1.1},kai:{z:N(38,74,4),make:v0,loop:1,att:.07,rel:.22},soko:{z:N(26,50,6),make:w0,loop:1,att:1.2,rel:1.4}};for(let t in l0)u0[t]={hit:1,z:[60],make:l0[t]};var A0=(t,o)=>u0[t].make(o);function F0(t,o=2.3){let e=D(t*o),n=[0,1].map(f=>{let r=P(101+f*37),l=new Float32Array(e),u=0;for(let a=0;a<e;a++){let g=a/t,i=.62*S(-g*1.5)+.06;u+=(r()-u)*i,l[a]=u*S(-g*6.9/o)*k(1,g/.012)}for(let[a,g]of[[11,.5],[19,-.4],[29,.34],[41,-.26],[57,.2]])l[D(t*(a+f*3.3)/1e3)]+=g;return l}),c=0;for(let f of n)for(let r of f)c+=r*r;let s=1/t0(c/2);for(let f of n)for(let r=0;r<e;r++)f[r]*=s;return n}typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&(self.onmessage=t=>{let{id:o,k:e,m:n}=t.data,c=null;try{c=A0(e,n)}catch{}self.postMessage({id:o,d:c},c?[c.buffer]:[])});})();
`,
          ],
          { type: "text/javascript" },
        ),
      ),
    )),
      (Na.onmessage = (o) => k3(o.data.id, o.data.d)),
      (Na.onerror = () => {
        Na = null;
        for (let o of Bp) Gp.push(o);
        G2();
      }));
  } catch {
    Na = null;
  }
  (F2(t),
    (WT = setInterval(z3, 60)),
    document.addEventListener("visibilitychange", () => {
      document.hidden
        ? (B2(V0.gain, 0, 0.03),
          setTimeout(() => {
            document.hidden && ui.state === "running" && (ui.suspend(), (z2 = !0));
          }, 140))
        : (z2 && ((z2 = !1), ui.resume()), F2(X0));
    }));
}
var B2 = (i, t, e = 0.08) => {
  (i.cancelScheduledValues(bs()), i.setTargetAtTime(t, bs(), e));
};
function F2(i) {
  if (((X0 = i), !!ui && (B2(V0.gain, i ? HT * (i / 6) ** 1.4 : 0, 0.05), !i))) {
    for (let t of q0) Hp(t, 0.2);
    zi = Ks = null;
  }
}
function k3(i, t) {
  if ((Bp.delete(i), !t)) {
    Zs.set(i, null);
    return;
  }
  let e = ui.createBuffer(1, t.length, 44100);
  (e.copyToChannel(t, 0), Zs.set(i, e));
}
var N2 = !1;
function G2() {
  N2 ||
    !Gp.length ||
    ((N2 = !0),
    setTimeout(() => {
      N2 = !1;
      let i = Gp.shift();
      if (i && !Zs.has(i)) {
        let [t, e] = i.split(" "),
          n = null;
        try {
          n = k2(t, +e);
        } catch {}
        k3(i, n);
      }
      G2();
    }, 24));
}
function H2(i) {
  for (let t of i)
    if (!(Zs.has(t) || Bp.has(t)))
      if ((Bp.add(t), Na)) {
        let [e, n] = t.split(" ");
        Na.postMessage({ id: t, k: e, m: +n });
      } else (Gp.push(t), G2());
}
var Vp = (i, t) => C3(i, SONGS, I3(t));
function qT(i, t) {
  ui && X0 && H2(Vp(i, t));
}
function XT() {
  let i = 0;
  for (let e of Zs.values()) i += e ? e.length : 0;
  if (i < 11e6) return;
  let t = new Set();
  for (let e of q0) for (let n of e.keys) t.add(n);
  if (W0 && W0.id) for (let e of Vp(W0.id, W0.lead)) t.add(e);
  for (let e of U2) t.add(e);
  for (let e of [...Zs.keys()]) t.has(e) || Zs.delete(e);
}
var U2 = [];
function YT(i) {
  U2 = [];
  for (let [t, e] of i) {
    let n = Vp(t, e);
    (U2.push(...n), ui && X0 && H2(n));
  }
}
function L3(i, t) {
  let e = Fp(i.id, SONGS),
    n = e.song,
    s = I3(i.lead),
    r = ui.createGain(),
    o = ui.createGain();
  ((r.gain.value = 0), (o.gain.value = 0), r.connect(V0), o.connect(Op));
  let a = {
    id: i.id,
    C: e,
    S: n,
    out: r,
    send: o,
    sw: s,
    lead: i.lead || "",
    keys: Vp(i.id, i.lead),
    parts: {},
    on: !1,
    from: t,
    name: e.form[0],
    fi: 0,
    ei: 0,
    base: 0,
    spt: 60 / (n.bpm * (i.fast || 1)) / $s,
    fast: i.fast || 1,
    up: i.up || 0,
    form: i.tour && n.tour ? n.tour.split(" ") : e.form,
    tour: !!i.tour,
    lv: i.lv || 0,
    lamps: i.lamps || null,
    sec: i.sec || null,
    cue: null,
    g: n.g ?? 1,
    fadeIn: i.fadeIn ?? 0.05,
    once: !!n.once,
  };
  for (let u in n.parts) {
    let l = { ...n.parts[u], ...(s[u] || {}) },
      c = ui.createGain(),
      h = ui.createGain(),
      f = c;
    (l.pan && ui.createStereoPanner && ((f = ui.createStereoPanner()), (f.pan.value = l.pan), c.connect(f)),
      f.connect(r),
      (h.gain.value = l.rev ?? 0.3),
      c.connect(h),
      h.connect(o),
      (c.gain.value = 0),
      (a.parts[u] = { P: l, g: c, on: !1 }));
  }
  return (H2(a.keys), D3(a, !0), q0.push(a), a);
}
function D3(i, t) {
  for (let e in i.parts) {
    let n = i.parts[e],
      s = n.P,
      r = (s.lv || 0) <= i.lv && (!i.lamps || s.lamp === void 0 || !!i.lamps[s.lamp]);
    (r === n.on && !t) || ((n.on = r), t ? (n.g.gain.value = r ? 1 : 0) : B2(n.g.gain, r ? 1 : 0, r ? 0.05 : 0.22));
  }
}
function Hp(i, t = 0.8) {
  if (!i.fading) {
    ((i.fading = !0), (i.end = bs() + t + 0.4));
    for (let e of [i.out.gain, i.send.gain]) (e.cancelScheduledValues(bs()), e.setValueAtTime(e.value, bs()), e.linearRampToValueAtTime(0, bs() + t));
  }
}
function $T(i) {
  q0.splice(q0.indexOf(i), 1);
  try {
    (i.out.disconnect(), i.send.disconnect());
  } catch {}
  (Ks === i && (Ks = null), zi === i && (zi = null));
}
function KT(i, t, e) {
  let n = i.parts[t.p];
  if (!n || !n.on) return;
  let s = i.sw[t.p],
    r = bh(s ? { ...t, i: s.i } : t, n.P, { spt: i.spt, up: i.up }),
    o = Zs.get(r.k + " " + r.z);
  if (!o) return;
  let a = Math.max(e + (t.s || 0), bs() + 0.004);
  if (t.gr) {
    let u = bh({ ...t, m: t.gr, i: s ? s.i : t.i, v: t.v * 0.8 }, n.P, { spt: i.spt, up: i.up }),
      l = Zs.get(u.k + " " + u.z);
    l && P3(l, u, Math.max(bs() + 0.002, a - 0.058), 0.05, n.g);
  }
  P3(o, r, a, r.hold, n.g);
}
function P3(i, t, e, n, s) {
  let r = ui.createBufferSource(),
    o = ui.createGain();
  if (
    ((r.buffer = i),
    (r.playbackRate.value = t.rate),
    (r.loop = !!t.loop),
    o.gain.setValueAtTime(0, e),
    o.gain.linearRampToValueAtTime(t.g, e + t.att),
    t.cut)
  ) {
    let a = ui.createBiquadFilter();
    ((a.type = "lowpass"), (a.frequency.value = t.cut), (a.Q.value = 0.3), r.connect(a), a.connect(o));
  } else r.connect(o);
  if ((o.connect(s), r.start(e, t.off), t.loop || n < 8)) {
    let a = e + Math.max(t.att, n);
    (o.gain.setValueAtTime(t.g, a), o.gain.setTargetAtTime(0, a, t.rel / 3.2), r.stop(a + t.rel * 1.6 + 0.02));
  }
}
function z3() {
  if (!ui || ui.state !== "running") return;
  let i = bs();
  ZT(i);
  for (let t of q0.slice()) {
    if (t.end && i > t.end) {
      $T(t);
      continue;
    }
    if (!t.fading) {
      if (!t.on) {
        if (i < t.from - 0.1 || t.keys.some((e) => !Zs.has(e))) continue;
        ((t.on = !0), (t.base = Math.max(i + 0.03, t.from)));
        for (let e of [t.out.gain, t.send.gain]) (e.setValueAtTime(0, t.base - 0.02), e.linearRampToValueAtTime(t.g, t.base + t.fadeIn));
      }
      for (let e = 0; e < 600; e++) {
        let n = t.C.secs[t.name],
          s = n.evs[t.ei],
          r = s ? s.t : n.len,
          o = t.base + r * t.spt;
        if (o > i + GT) break;
        if ((o < i - 0.06 && ((t.base += i + 0.02 - o), (o = i + 0.02)), !s)) {
          if (t.once && t.fi >= t.form.length - 1) {
            ((t.end = o + 2.6), (t.fading = !0));
            break;
          }
          let a = t.S;
          ((t.base = o),
            (t.ei = 0),
            t.cue
              ? ((t.name = t.cue), (t.cue = null))
              : (!t.tour && a.hold && a.hold[t.name]) ||
                (!t.tour && a.next && a.next[t.name]
                  ? ((t.name = a.next[t.name]), (t.fi = Math.max(0, t.form.indexOf(t.name))))
                  : ((t.fi = t.fi + 1 < t.form.length ? t.fi + 1 : t.C.loop), (t.name = t.form[t.fi]))));
          continue;
        }
        if (s.bar !== void 0) {
          let a = 60 / (t.S.bpm * t.fast) / $s;
          if ((a !== t.spt && ((t.base = o - r * a), (t.spt = a)), t.upTo !== void 0 && ((t.up = t.upTo), (t.upTo = void 0)), t.cue)) {
            ((t.name = t.cue), (t.cue = null), (t.base = o), (t.ei = 0));
            continue;
          }
          t.ei++;
          continue;
        }
        (t.ei++, KT(t, s, o));
      }
    }
  }
}
function ZT(i) {
  let t = W0;
  if (!X0 || (Ks && i > Ks.from + Ks.len - 0.7 && (Ks = null), !t)) return;
  if (!t.id) {
    zi && (Hp(zi, t.fade ?? 0.6), (zi = null));
    return;
  }
  if (!zi || zi.id !== t.id || zi.lead !== (t.lead || "") || zi.tour !== !!t.tour) {
    let s = zi;
    (s && Hp(s, t.fade ?? 0.9), XT(), (zi = L3(t, Math.max(i + (s && !t.hard ? (t.fade ?? 0.9) * 0.55 : 0), Ks ? Ks.from + Ks.len - 0.5 : 0))));
    return;
  }
  let e = zi,
    n = t.lamps ? t.lamps.map(Number).join("") : "";
  if (
    (((t.lv || 0) !== e.lv || n !== (e.lk || "")) && ((e.lv = t.lv || 0), (e.lamps = t.lamps || null), (e.lk = n), D3(e)),
    (e.fast = t.fast || 1),
    (t.up || 0) !== e.up && e.upTo === void 0 && (e.upTo = t.up || 0),
    (t.sec || null) !== e.sec)
  ) {
    let s = e.sec;
    ((e.sec = t.sec || null), (e.cue = e.sec || (e.S.after && e.S.after[s]) || null));
  }
}
var JT = (i) => {
  i !== null && (W0 = i);
};
function Y0() {
  if (!ui || !X0 || ui.state !== "running") return;
  let i = bs(),
    t = Up.gain;
  (t.cancelScheduledValues(i), t.setTargetAtTime(0.56, i, 0.012), t.setTargetAtTime(1, i + 0.26, 0.12));
}
var jT = () => z3();
function QT(i) {
  if (!ui || !X0 || ui.state !== "running") return;
  let t = Fp(i, SONGS),
    e = t.song,
    n = ((t.form.reduce((r, o) => r + t.secs[o].len, 0) / $s) * 60) / e.bpm;
  if ((Ks && Hp(Ks.s, 0.15), (Ks = { s: L3({ id: i }, bs() + 0.03), from: bs() + 0.05, len: n }), zi && !zi.fading)) {
    let r = zi,
      o = [r.out.gain, r.send.gain];
    for (let a of o) (a.cancelScheduledValues(bs()), a.setTargetAtTime(r.g * 0.12, bs(), 0.08), a.setTargetAtTime(r.g, bs() + n - 0.3, 0.5));
  }
}
var t8 = () => ({
  ctx: ui && ui.state,
  id: zi && zi.id,
  on: !!(zi && zi.on),
  sec: zi && zi.name,
  lv: zi && zi.lv,
  wait: zi ? zi.keys.filter((i) => !Zs.has(i)).length : 0,
  bufs: Zs.size,
  mb: Math.round(([...Zs.values()].reduce((i, t) => i + (t ? t.length : 0), 0) * 4) / 1048576),
  live: q0.length,
  worker: !!Na,
  wish: W0,
});
