var Is = (i, t = document) => t.querySelector(i),
  uT = {
    attack: '<path d="M6 42 34 12M34 12l6-6M30 8l12 10M36 20c6 3 8 9 4 15M34 24c4 3 5 7 2 11"/>',
    thrust: '<path d="M5 24h30M27 14l14 10-14 10M5 15h10M5 33h10"/>',
    special:
      '<path d="M24 44c-12 0-17-9-13-18 2 4 4 5 6 5-3-9 1-19 9-25-1 7 3 9 6 14 2-2 3-4 3-7 6 8 7 31-11 31Z"/><path d="M24 44c-6-3-6-9 0-15 6 6 6 12 0 15Z"/>',
    dodge: '<path d="M10 34c10 6 25 2 28-12M38 22l-8 4M38 22l3 9M8 16h12M5 24h9"/>',
    heal: '<path d="M24 7c5 0 18 21 18 27 0 5-8 7-18 7S6 39 6 34C6 28 19 7 24 7Z"/><path d="M16 28h16v13H16Z"/>',
  },
  hT = (i) =>
    `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${uT[i]}</svg>`,
  ACTIONS = [
    ["heal", "おにぎり", "R", "B"],
    ["special", "奥義", "F", "RB"],
    ["thrust", "突き", "E", "Y"],
    ["attack", "杖で打つ", "SPACE", "X"],
    ["dodge", "よける", "Q", "A"],
  ],
  CSS = `
:root{--ink:#1c1220;--pa:#f6ecd8;--go:#d9b36a;--re:#c8402e}
*{box-sizing:border-box}html,body{margin:0;height:100%;overflow:hidden;background:#0c0812;color:var(--pa);font-family:'KB Mincho','Hiragino Mincho ProN','Yu Mincho',serif;font-weight:700;overscroll-behavior:none;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
canvas#gl{position:fixed;inset:0;width:100%;height:100%;display:block;touch-action:none}button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;touch-action:manipulation}
#ui{position:fixed;inset:0;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);text-shadow:0 1px 3px #0009,0 0 10px #0006}#ui button,#ui input,.pan{pointer-events:auto}.scr{position:absolute;inset:0;opacity:0;visibility:hidden;transition:opacity .25s,visibility .25s}.scr.on{opacity:1;visibility:visible}.scr.pre{opacity:.01;visibility:visible}
.num{position:fixed;left:0;top:0;font-style:normal;font-size:24px;color:#fff6df;-webkit-text-stroke:4px #2a1420;paint-order:stroke fill;opacity:0;will-change:transform;pointer-events:none;text-shadow:none}.num.big{font-size:32px;color:#ffe08a}.num.crit{font-size:42px;color:#ffd050}.num.me{color:#ff8d7a;font-size:28px}
/* 選ぶ画面。説明の幅は、こよみの杖の火の手前まで(火の場所は画面の高さで決まるので、幅から高さのぶんを引く) */
#title{background:linear-gradient(90deg,#0c0812d0 0,#0c0812ac 15%,#0c081286 23%,#0c081254 29.5%,#0c081226 35%,#0c08120a 39.5%,#0c081200 43%),linear-gradient(0deg,#0c0812d0 0,#0c081200 17%)}#title h1{position:absolute;left:calc(4.2vw + env(safe-area-inset-left,0px));top:5vh;margin:0;font-weight:800;font-size:min(7.2vh,6.4vw);letter-spacing:.06em;line-height:1.1}#title h1 small{display:block;font-size:.34em;letter-spacing:.2em;color:var(--go);margin-bottom:.35em}
.info{position:absolute;left:calc(4.2vw + env(safe-area-inset-left,0px));top:25vh;width:min(430px,max(21vw,calc(44.8vw - 34.5vh - env(safe-area-inset-left,0px))))}.info h2{margin:0;font-weight:800;font-size:min(7vh,46px);letter-spacing:.08em;white-space:nowrap}.info h2.ln{font-size:min(5.4vh,38px);letter-spacing:.03em}.info h2.ln small{font-size:.5em}.info h2 small{display:block;font-size:.4em;color:var(--go);letter-spacing:.14em}.info p{margin:.7em 0;font-size:min(2.5vh,17px);line-height:1.75;text-wrap:balance}.lv{color:#ff8a5a;letter-spacing:.12em;white-space:nowrap;font-size:min(2.5vh,17px)}.lv b{color:#ffffff40}.rec{font-size:min(2.3vh,15px);color:#e8dcc4;line-height:1.7}
.ln2{margin-top:.5em;font-size:min(2vh,13px);color:#cdbfa6}@media (max-height:520px){.ln2{display:none}}@media (max-aspect-ratio:9/10){.ln2{font-size:12px;margin-top:.3em}}.seg{position:relative;isolation:isolate;display:flex;align-items:center;margin-top:min(1.8vh,14px);font-size:min(2.3vh,15px)}.seg span{color:var(--go);margin-right:.9em}.seg span,.seg button{white-space:nowrap}.seg button{padding:.34em .95em;min-height:32px;border:1.5px solid #d9b36a66;margin-left:-1.5px;background:#170e1eb0;color:#e8dcc4}.seg button.on{background:#7a2c30;border-color:#ffd98a;color:#fff6df;z-index:1}
.go{align-self:stretch;min-width:min(15.5vw,190px);padding:0 14px;background:linear-gradient(#d2502f,#a42c26);border:1.5px solid #ffd98a;font-size:min(4vh,28px);font-weight:800;letter-spacing:.16em}.go:hover,.btn:hover,.card:hover{filter:brightness(1.15)}.top{position:absolute;right:max(2vw,12px);top:max(3vh,12px);display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}
.btn{padding:9px 18px;border:1.5px solid #d9b36a88;background:#170e1ed9;font-size:15px;letter-spacing:.06em;min-height:40px}.btn.main{background:linear-gradient(#d2502f,#a42c26);border-color:#ffd98a}#ui button:focus-visible,.foc{outline:3px solid #ffe7a8;outline-offset:2px}
/* 枠 */
.dim{position:absolute;inset:0;background:#0c0812a8;display:flex;align-items:center;justify-content:center;padding:12px}.pan{background:#1a1020f2;border:1.5px solid var(--go);box-shadow:0 0 0 5px #1a1020cc,0 20px 60px #000a;padding:22px 28px;max-width:min(900px,94vw);scrollbar-color:#d9b36a #1a1020;scrollbar-width:thin;max-height:92vh;overflow:auto;touch-action:pan-y}.pan h3{margin:0 0 .5em;font-size:28px;font-weight:800;letter-spacing:.1em;text-align:center}.pan .row{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:16px}
table{border-collapse:collapse;width:100%;font-size:15px}td,th{padding:7px 8px;border-bottom:1px solid #d9b36a33;text-align:left;vertical-align:top;line-height:1.5}th{color:var(--go);white-space:nowrap;font-weight:700}td:nth-child(2){white-space:nowrap}.hint{font-size:15px;line-height:1.8;margin:.6em 0}.opt{display:grid;grid-template-columns:auto 1fr auto;gap:12px 16px;align-items:center;font-size:16px}.opt input{width:100%;accent-color:#e0743c;height:28px;touch-action:none}.opt .btn{grid-column:2/4;justify-self:start}.ogs{display:flex;gap:14px 36px;justify-content:center;align-items:flex-start}.ogs .opt{flex:0 1 auto}.ogs .opt:first-child{flex:1 1 220px;max-width:340px;min-width:0}.ogs .opt .btn{min-width:7.4em;text-align:center}.ogs .opt span,.ogs .opt label,.ogs .btn{white-space:nowrap}.opt .nt{grid-column:1/-1;font-size:12px;opacity:.72;line-height:1.5;margin-top:-.3em}
#res{text-align:center}#res .big{font-size:44px;font-weight:800;letter-spacing:.12em;margin:0 0 .2em}#res dl{display:grid;grid-template-columns:auto auto;gap:6px 26px;justify-content:center;font-size:18px;margin:.8em 0}#res dt{white-space:nowrap;color:var(--go);text-align:right}#res dd{margin:0;text-align:left}.rank{display:inline-grid;place-items:center;width:1.9em;height:1.9em;margin:.1em 0 .1em;border:3px double #ffe9c8;outline:3px solid #b8321f;background:#b8321f;color:#fff3dc;font-size:38px;font-weight:800;line-height:1;transform:rotate(-5deg);animation:seal .28s .25s cubic-bezier(.2,1.5,.5,1) backwards}.rank.r3{background:#a8771c;outline-color:#a8771c}@keyframes seal{from{transform:rotate(-14deg) scale(2.4);opacity:0}}#res .tip{max-width:24em;margin:.6em auto;padding:.7em 1em;border:1px solid #d9b36a55;background:#0c081266;font-size:16px;line-height:1.75;text-align:left}#res .tip b{color:var(--go);display:block}#res .new{ white-space: nowrap; display: inline-block;color:#ffd050}#won .dim{background:none;justify-content:flex-end;padding-right:7vw}#over{background:radial-gradient(#1a081000,#0c0008d0)}
/* 戦いの表示。自分の帯(.my)は、まん中の相手の帯(.bo)の左はしの手前で止める */
#face{position:absolute;left:14px;top:12px;width:88px;height:88px;border-radius:50%;border:2.5px solid var(--go);background:#3a2238;overflow:hidden}#face canvas{width:100%;height:100%;display:block}.my{position:absolute;left:112px;top:20px;width:max(110px,min(280px,calc(30vw - 126px - env(safe-area-inset-left,0px))))}.bar{position:relative;height:18px;background:#160c1ad9;border:1.5px solid #f3e3c0;overflow:hidden}.bar i,.bar u{position:absolute;left:0;top:0;bottom:0;width:100%;transform-origin:0 50%}.bar u{background:#fff3c8;transition:transform .5s .25s}.bar i{background:linear-gradient(#ffb257,#d9571f)}.low .bar i{background:linear-gradient(#ff7a5a,#b31d1d)}.gau{height:9px;margin-top:5px;border-color:#b8d4ff}.gau i{background:linear-gradient(#bfeaff,#3a86ff)}.gau.full i{animation:gl .5s infinite alternate}@keyframes gl{to{filter:brightness(1.7)}}.hp{position:absolute;right:6px;top:-3px;font-size:15px;line-height:20px}
.bo{position:absolute;left:50%;top:14px;width:min(40vw,540px);transform:translateX(-50%);text-align:center}.bo b{font-size:21px;letter-spacing:.14em;font-weight:800}.bo small{font-size:13px;color:#ffd9a0;margin-right:.8em;letter-spacing:.1em}.bo .bar{height:14px;margin-top:4px}.bo .bar i{background:linear-gradient(#e8503a,#8d1530)}.bo .bar em{position:absolute;top:0;bottom:0;width:2px;background:#ffe9b8;z-index:2}.po{height:5px;margin:3px auto 0;width:62%;background:#160c1ab0;overflow:hidden}.po i{display:block;height:100%;background:#ffd66a;transform-origin:50% 50%;transform:scaleX(0)}
#pz{position:absolute;right:14px;top:14px;width:46px;height:46px;border:1.5px solid #d9b36a88;background:#170e1e99;font-size:0}#pz:before{content:'';position:absolute;inset:14px 15px;border-left:5px solid var(--pa);border-right:5px solid var(--pa)}
.acts{position:absolute;right:16px;bottom:16px;display:flex;gap:9px;align-items:flex-end}.act{position:relative;width:62px;height:62px;border-radius:50%;border:2px solid #f3e3c0aa;background:#170e1ea8;padding:0;display:block;overflow:visible;transition:transform .06s}.act svg{width:34px;height:34px;margin:12px auto;display:block}.act kbd{position:absolute;left:50%;bottom:-9px;transform:translateX(-50%);font:700 11px/16px system-ui,sans-serif;background:#f6ecd8;color:#2a1a28;padding:0 6px;border-radius:4px;text-shadow:none;white-space:nowrap}.act .cd{position:absolute;inset:-2px;border-radius:50%;pointer-events:none;overflow:hidden}.act .cd b{position:absolute;inset:0;background:#000a;transform:scaleY(0);transform-origin:50% 100%}.act em{position:absolute;right:-3px;top:-6px;min-width:22px;height:22px;border-radius:11px;background:#c8402e;font:700 14px/22px system-ui,sans-serif;text-align:center;text-shadow:none}.act.off{opacity:.45}.act.rdy{border-color:#9fe0ff;box-shadow:0 0 16px #4aa8ff;color:#d8f4ff}.act.dn{transform:scale(.88);background:#5a2230d0}
#base{position:fixed;width:112px;height:112px;margin:-56px;border-radius:50%;border:2px solid #f3e3c066;background:#170e1e55;display:none;pointer-events:none}#base.on{display:block}#base:before{content:''}#nub{position:absolute;left:33px;top:33px;width:42px;height:42px;border-radius:50%;background:#f3e3c0aa}
#uta{position:absolute;left:50%;top:15vh;transform:translateX(-50%);display:flex;gap:.06em;font-size:min(46px,8.4vw);font-weight:800;opacity:0;transition:opacity .2s;white-space:nowrap;pointer-events:none}#uta.sing,#uta.look{opacity:1}#uta i{font-style:normal;color:#fff3;-webkit-text-stroke:1px #fff5;transition:color .08s,transform .12s;text-shadow:none}#uta i.on{color:#fff;-webkit-text-stroke:0;text-shadow:0 2px 0 #7c1030,0 0 14px #ff6a7a;transform:translateY(-.12em)}#uta.look i{color:#ff5a48;-webkit-text-stroke:0;text-shadow:0 2px 0 #2a0008,0 0 4px #2a0008,0 0 4px #2a0008,0 0 18px #ff2a1a;transform:scale(1.08)}
#tell{position:absolute;left:16px;bottom:16px;text-align:left;font-size:17px;line-height:1.7;opacity:0;transition:opacity .3s;background:#170e1ea8;padding:6px 18px;max-width:min(46vw,460px)}#tell.on{opacity:1}#okn{position:absolute;right:12vw;top:9vh;writing-mode:vertical-rl;opacity:0;pointer-events:none}#okn b{display:block;font-weight:800;font-size:min(12vh,11vw);letter-spacing:.06em;line-height:1.1;color:#fff8e4;-webkit-text-stroke:10px #1c1220;paint-order:stroke fill;text-shadow:0 0 26px var(--k)}#okn.on{animation:okn .95s both}@keyframes okn{0%{opacity:0;transform:translateY(-5vh);clip-path:inset(0 -20% 100% -20%)}28%{opacity:1;transform:none;clip-path:inset(0 -20% -10% -20%)}74%{opacity:1}100%{opacity:0;transform:translateY(1.5vh)}}.act .tm{position:absolute;inset:-7px;border-radius:50%;background:conic-gradient(var(--k,#8fd0ff) var(--q,0turn),transparent 0);-webkit-mask:radial-gradient(farthest-side,#0000 calc(100% - 5px),#000 calc(100% - 4px));mask:radial-gradient(farthest-side,#0000 calc(100% - 5px),#000 calc(100% - 4px));opacity:0}.act .tm.on{opacity:1}#wear .sw.oks{grid-template-columns:1fr 1fr}.sw .ok{display:flex;align-items:center;gap:9px;padding:7px 10px;white-space:nowrap}.sw .ok i{display:grid;place-items:center;background:#1c1424;margin:0;flex:none}.sw .ok svg{width:66%;height:66%}#name{position:absolute;left:6vw;bottom:15vh;opacity:0;transform:translateX(-30px);transition:.5s}#name.on{opacity:1;transform:none}#name small{display:block;font-size:22px;color:#ffd9a0;letter-spacing:.2em}#name b{font-size:min(13vh,10vw);font-weight:800;letter-spacing:.12em;line-height:1.15}#skip{position:absolute;right:20px;bottom:20px;font-size:14px;opacity:.8}
#hud:before{content:"";position:absolute;left:0;right:0;top:0;height:120px;background:linear-gradient(#0c081299,#0c081200);z-index:-1}#hud{inset:env(safe-area-inset-top,0) env(safe-area-inset-right,0) env(safe-area-inset-bottom,0) env(safe-area-inset-left,0)}
#hurt{position:absolute;inset:0;opacity:0;background:radial-gradient(ellipse at center,#a0100000 48%,#b01810c0 100%)}#cur{position:fixed;inset:0;background:#0c0812;pointer-events:none;transition:opacity .35s;z-index:9}#cur.off{opacity:0}#cur.off span{visibility:hidden}#cur span{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);letter-spacing:.2em}
body[data-mode=touch] .ms{display:none}body[data-mode=touch] .tc0,body:not([data-mode=touch]) .tc{display:none}body[data-mode=touch] .acts{right:0;bottom:0;width:236px;height:216px;transform:scale(var(--bs,1));transform-origin:100% 100%}body.lefty[data-mode=touch] .acts{right:auto;left:0;transform:scale(calc(var(--bs,1)*-1),var(--bs,1));transform-origin:50% 100%;margin-left:calc((var(--bs,1) - 1)*118px)}body.lefty[data-mode=touch] .act>*{transform:scaleX(-1)}body[data-mode=touch] .act{position:absolute;pointer-events:auto}body[data-mode=touch] .act kbd{display:none}body[data-mode=touch] .act[data-k=attack]{width:92px;height:92px;right:18px;bottom:20px}body[data-mode=touch] .act[data-k=attack] svg{width:50px;height:50px;margin:19px auto}body[data-mode=touch] .act[data-k=dodge]{width:72px;height:72px;right:120px;bottom:14px}body[data-mode=touch] .act[data-k=dodge] svg{margin:17px auto}body[data-mode=touch] .act[data-k=thrust]{right:104px;bottom:96px}body[data-mode=touch] .act[data-k=special]{right:30px;bottom:124px}body[data-mode=touch] .act[data-k=heal]{right:178px;bottom:92px;width:50px;height:50px}body[data-mode=touch] .act[data-k=heal] svg{width:28px;height:28px;margin:9px auto}
#face[data-w=byakko] canvas{filter:saturate(.35) brightness(1.18)}#face[data-w=kage] canvas{filter:hue-rotate(215deg) saturate(.42) brightness(1.02)}.lock .go{filter:grayscale(.8) brightness(.62)}.nudge{animation:nudge .3s}@keyframes nudge{25%{transform:translateX(-7px)}75%{transform:translateX(7px)}}.news{margin:.35em 0;color:#ffe08a;font-size:17px}
.two{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}.two .btn{flex:1 1 260px;max-width:380px;padding:14px 16px;text-align:left;white-space:normal}.two b{display:block;font-size:21px;margin-bottom:.25em}.two span{display:block;font-size:13px;line-height:1.55;color:#e8dcc4}.two em{display:block;font-style:normal;font-size:13px;color:var(--go);margin-top:.5em}
#wear .pan{position:absolute;left:calc(max(2vw,12px) + env(safe-area-inset-left,0px));top:50%;transform:translateY(-52%);padding:16px 18px;width:min(372px,34vw)}#wear .pan h3{font-size:22px}.sw{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}.sw button{padding:7px 4px 5px;border:1.5px solid #d9b36a55;background:#170e1eb0;font-size:14px}.sw i{display:block;width:34px;height:34px;margin:0 auto 4px;border-radius:50%;border:1.5px solid #fff8}.sw .on{border-color:#ffd98a;background:#5a2230}.sw .no i{filter:grayscale(1) brightness(.35)}.sw .no span{opacity:.6}#wear .hint{font-size:12.5px;min-height:2.6em;margin:.6em 0 0;text-align:center}#wear .row{margin-top:6px}
@media (max-height:520px){#wear .pan{padding:8px 10px;width:min(300px,31vw)}#wear .pan h3{font-size:16px;margin:0 0 .2em}.sw i{width:22px;height:22px}.sw button{padding:4px 2px 2px;font-size:12px}#wear .hint{font-size:11px;min-height:0;margin:.3em 0 0}#tell{bottom:auto;top:84px;font-size:14px}.info{top:calc(16.5vh + 8px)}.info p{line-height:1.45;margin:.3em 0;font-size:12.5px}.rec,.lv{font-size:12px}.rec{line-height:1.4}.go{font-size:19px}.opt{gap:4px 14px;font-size:14px}.opt input{height:22px}.opt .btn{min-height:30px;padding:3px 14px;font-size:13px}.seg{position:fixed;right:calc(12px + env(safe-area-inset-right,0px));top:60px;margin:0;font-size:12px}.seg span{background:#170e1eb0;margin:0 6px 0 0;padding:.3em .8em}.seg button{min-height:28px;padding:.1em .8em}.rank{font-size:24px}#res .tip{font-size:13px;margin:.3em auto;padding:.4em .8em;line-height:1.5}#face{width:60px;height:60px;left:10px;top:8px}.my{left:78px;top:11px;width:max(84px,min(280px,calc(31vw - 88px - env(safe-area-inset-left,0px))))}.bo b{font-size:16px}.bo{top:6px;width:38vw}.bar{height:15px}.hp{font-size:12px;line-height:17px}.bo .bar{height:11px}#pz{width:40px;height:40px;top:8px;right:10px}#pz:before{inset:11px 12px}.pan{padding:14px 18px}.pan h3{font-size:21px}#res .big{font-size:30px}#res dl{font-size:15px;margin:.3em 0}.pan .row{margin-top:9px}.pan h3{margin-bottom:.1em}table{font-size:13px}td,th{padding:4px 6px}}
@media (max-height:330px){.info{top:calc(16.5vh + 5px)}.info p{font-size:11.5px;line-height:1.4;margin:.2em 0}.rec,.lv{font-size:11px;line-height:1.3}}
@media (max-aspect-ratio:9/10){#wear .pan{left:5vw;right:5vw;width:auto;top:auto;bottom:14px;transform:none;padding:12px}.sw{grid-template-columns:repeat(6,1fr);gap:5px}.sw button{font-size:12px}.seg{position:relative;right:auto;top:auto}.seg span{background:none;padding:0}#title{background:linear-gradient(0deg,#0c0812f2 0,#0c0812b8 34%,#0c081288 45%,#0c081200 57%,#0c081200 82%,#0c081280 100%)}#title h1{top:74px;font-size:9.4vw}.info{top:auto;bottom:calc(184px + 2vh);left:5vw;width:90vw}.info h2,.info h2.ln{font-size:9vw}.info p{font-size:14px;line-height:1.6}.seg{font-size:14px;margin-top:8px}.go{width:100%;height:54px;order:9;font-size:22px}.top .btn{padding:7px 11px;font-size:13px}.my{width:38vw}#face{width:66px;height:66px}.my{left:88px;top:16px}.bo{top:94px;width:88vw}#pz{top:18px}#won .dim{justify-content:center;align-items:flex-end;padding:0 12px 5vh}#tell{bottom:auto;top:176px;left:4vw;font-size:15px;max-width:92vw}}
/* 写し絵 */
body.sn #nums{display:none}#snap{pointer-events:none}#snap .sb{position:absolute;left:0;right:0;bottom:max(3vh,12px);display:flex;gap:10px;justify-content:center;flex-wrap:wrap;padding:0 4vw;pointer-events:none}#snap button{pointer-events:auto}#snap .sb .main{min-width:7em}#snap .cap{display:none}#snap:before{content:"";position:absolute;inset:0;border:0 solid #efe4cc;pointer-events:none}#snap[data-fr="1"]:before{border-width:1.6vmin 1.6vmin 1.6vmin;box-shadow:inset 0 0 0 .35vmin #5a2a24}#snap[data-fr="1"] .cap{display:flex;position:absolute;right:0;top:0;bottom:0;width:13vmin;background:#efe4cc;color:#2a1620;writing-mode:vertical-rl;align-items:center;justify-content:center;gap:.4em;text-shadow:none}#snap .cap b{font-size:min(5.6vmin,40px);letter-spacing:.12em}#snap .cap small{font-size:min(2.3vmin,15px);color:#6a4a40;order:1}#snap[data-fr="2"]:before{inset:2vmin;border:.35vmin solid #ffe8b8}#snap:after{content:"";position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}#snap.fl:after{animation:fl .5s}@keyframes fl{0%{opacity:.9}100%{opacity:0}}
/* 手柄帳 */
#tega .pan{width:min(980px,94vw);max-width:none}#tega h3 small{font-size:.62em;color:var(--go);margin-left:.8em;letter-spacing:.04em}#tega .row{position:sticky;bottom:-22px;margin:10px -28px -22px;padding:12px 0;background:linear-gradient(#1a102000,#1a1020 35%)}.tg{text-align:left;font-weight:inherit}#tega .hint{margin:0 0 .9em;text-align:center}.tgl{display:grid;grid-template-columns:repeat(3,1fr);gap:8px 14px}.tgl h4{grid-column:1/-1;margin:.5em 0 0;font-size:16px;color:var(--go);letter-spacing:.12em;border-bottom:1px solid #d9b36a44;padding-bottom:.25em}.tg{display:flex;align-items:center;gap:11px;padding:7px 9px;background:#120b17b0;border:1px solid #d9b36a26;min-height:62px}.tg p{margin:0;font-size:13px;line-height:1.45;color:#c9bca8}.tg b{display:block;font-size:16px;letter-spacing:.05em;color:#e9dcc4}.tg.on{background:#2a141cd0;border-color:#d9b36a66}.tg.on p{color:#e6d9c4}.tg.on b{color:#ffe6ae}
.han{flex:none;width:2.05em;height:2.05em;font-size:22px;line-height:2em;text-align:center;font-style:normal;font-weight:800;border-radius:50%;border:2px dashed #8a7a6a66;color:#8a7a6a88}.on>.han,.han.on{border:2px solid #ff8a74;color:#fff3e4;background:radial-gradient(circle at 38% 32%,#e85642,#b3261e 70%);box-shadow:inset 0 0 0 2px #b3261e,inset 0 0 0 3.5px #ffd0b8aa,0 2px 8px #0008;transform:rotate(-7deg)}.tgn{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 18px;margin:.5em 0 .2em}.tgn span{display:flex;align-items:center;gap:8px;font-size:16px;color:#ffe6ae}.tgn small{color:#d9c8a8;font-size:12.5px}.tgn .han{font-size:18px;animation:han .42s cubic-bezier(.2,1.4,.4,1) both}@keyframes han{0%{transform:scale(2.6) rotate(12deg);opacity:0}60%{transform:scale(.92) rotate(-9deg);opacity:1}100%{transform:rotate(-7deg)}}
@media (max-width:900px){.tgl{grid-template-columns:repeat(2,1fr)}}@media (max-aspect-ratio:9/10){.tgl{grid-template-columns:1fr;gap:6px}#tega .pan{padding:16px 12px}#tega .row{bottom:-16px;margin:8px -12px -16px}}@media (max-height:520px){.tg{min-height:46px;padding:4px 8px}.tg p{font-size:12px;line-height:1.35}.tg b{font-size:14px}.han{font-size:17px}.tgn .han{font-size:14px}.tgn span{font-size:14px}}
/* 相手の木札。広い画面は縦書きの名、せまい画面は紋の一字だけ */
.cards{position:absolute;left:0;right:0;bottom:max(3vh,12px);display:flex;gap:min(.7vw,9px);justify-content:center;align-items:flex-end;padding:0 2.4vw}.card{position:relative;flex:1 1 0;min-width:0;max-width:76px;padding:min(1.2vh,9px) 0 min(1.5vh,12px);display:flex;flex-direction:column;align-items:center;gap:min(1vh,7px);border:1.5px solid color-mix(in srgb,var(--c) 42%,#3a2c30);border-radius:7px 7px 3px 3px;background:linear-gradient(#1c1220f0,#130c18f0 55%,color-mix(in srgb,var(--c) 26%,#130c18));transition:transform .15s,background .15s,border-color .15s}.card em{font-style:normal;font-weight:800;font-size:min(3.5vh,24px);line-height:1.28;width:1.5em;text-align:center;color:color-mix(in srgb,var(--c) 72%,#fff);text-shadow:0 0 .5em color-mix(in srgb,var(--c) 60%,#0000)}.card b{writing-mode:vertical-rl;font-size:min(2.35vh,18px);line-height:1.15;letter-spacing:.06em;height:6.3em;text-align:left;white-space:nowrap;color:#efe2cc}.card i{position:absolute;right:-5px;top:-9px;font-style:normal;color:#ffe2a8;font-size:12px;line-height:1.5;text-shadow:none}.card i:not(:empty){background:#8a2a22;padding:0 5px;border:1px solid #ffd98a88;border-radius:2px}
.card.sel{border-color:#ffe2a0;background:linear-gradient(color-mix(in srgb,var(--c) 46%,#2a1626),color-mix(in srgb,var(--c) 22%,#24121e));transform:translateY(-7px);box-shadow:0 0 0 1px #ffe2a055,0 8px 20px #0008}.card.sel b,.card.sel em{color:#fff}.card.lk em,.card.lk b{opacity:.62}.card+.go{margin-left:min(.6vw,8px)}.cards .go{flex:none;align-self:flex-end;height:min(12vh,84px)}
@media (max-height:679px),(max-aspect-ratio:9/10){.card{justify-content:center;border-radius:6px;padding:0;height:min(13vh,48px)}.card b{display:none}.card em{font-size:min(6.4vh,24px)}.card i{font-size:10.5px;right:-4px;top:-8px}.card i:not(:empty){padding:0 3px}.cards .go{height:min(15vh,56px)}}
@media (max-aspect-ratio:9/10){.cards{flex-wrap:wrap;gap:8px 5px;padding:0 3vw}.card{flex:0 0 calc((100% - 36px)/8);max-width:none;height:46px}.card em{font-size:min(5.8vw,30px)}.card.sel{transform:none}.cards .go{width:100%;height:54px;margin:0}}
@media (max-aspect-ratio:9/10) and (max-height:720px){.info h2,.info h2.ln{font-size:7.4vw}.info p{font-size:12.5px;line-height:1.45;margin:.35em 0}.rec{font-size:11.5px;line-height:1.4}.lv{font-size:12.5px}#title h1{font-size:8vw;top:60px}.seg button{min-height:28px}}
/* 今日の一番 */
.top .btn{position:relative}.top .nb:after{content:"";position:absolute;right:-5px;top:-5px;width:11px;height:11px;border-radius:50%;background:#e8402c;border:2px solid #ffe9c8}
.two .day{flex:1 1 100%;max-width:772px;display:grid;grid-template-columns:auto 1fr auto;gap:4px 22px;align-items:center;background:#4a1a28e0;border-color:#ffd98a}.day b{margin:0}.day b small{display:inline-block;font-size:14px;font-weight:400;color:#ffd9a0;margin-left:.8em}.day strong{grid-column:1;font-size:27px;letter-spacing:.08em;line-height:1.3;white-space:nowrap}.day>span:nth-of-type(1){grid-column:2;grid-row:1/3}.day em{grid-column:1/4}.day u{display:block;text-decoration:none;padding:3px 0 3px 10px;border-left:3px solid #6cc8ff}.day u.ru1{border-color:#ff8a5c;margin-top:5px}.day u b{display:inline;font-size:14.5px;margin-right:.7em;color:#bfe6ff}.day u.ru1 b{color:#ffc4a4}
.two .st,.st{display:flex;gap:5px;justify-content:center;grid-column:3;grid-row:1/3}.st i{position:relative;width:28px;height:28px;margin-bottom:15px;border:1.5px dashed #d9b36a88;border-radius:50%;font-style:normal;font-weight:800;font-size:15px;line-height:25px;text-align:center;color:#fff3dc}.st i[class^=r]{border:1.5px solid #ffe9c8;background:#b8321f}.st i.r3{background:#a8771c}.st i.now{outline:2px solid #ffd98a;outline-offset:2px}.st small{position:absolute;left:0;right:0;top:29px;font-size:11px;font-weight:400;line-height:14px;color:#e8dcc4}#res .st{margin:14px 0 2px}.nwr span{display:inline-block;white-space:nowrap}
@media (max-height:520px){.two .btn{padding:7px 12px}.two b{font-size:17px}.two span{font-size:12px;line-height:1.4}.two em{margin-top:.2em;font-size:12px}.two{gap:8px}.day strong{font-size:20px}.st i{width:22px;height:22px;line-height:19px;font-size:12px;margin-bottom:13px}.st small{top:22px;font-size:10px}.pan h3{font-size:20px;margin-bottom:.3em}}
@media (max-aspect-ratio:9/10){.two .day{grid-template-columns:1fr}.day>span:nth-of-type(1),.two .st,.day em{grid-column:1;grid-row:auto}.two .st{justify-content:flex-start;margin-top:8px}}
/* したく */
.tabs{display:flex;gap:6px;margin-bottom:12px}.tabs .btn{flex:1;padding:7px 4px;min-height:36px;opacity:.7}.tabs .on{background:#5a2230;border-color:#ffd98a;opacity:1}.sw i.om{border-radius:7px 7px 3px 3px;width:30px;background:linear-gradient(#c8323c,#8c1a30);border-color:#ffd98a;font-style:normal;font-size:16px;line-height:31px;color:#ffe9b8;text-shadow:none}.sw i.om.na{background:none;border-style:dashed}.sw .no i.om{filter:grayscale(1) brightness(.5)}.omt{margin-top:4px;font-size:12px;letter-spacing:.06em;color:#ffe0a0}.omt.used{opacity:.45;text-decoration:line-through}
@media (max-aspect-ratio:9/10){.ogs{flex-direction:column;align-items:stretch}.ogs .opt,.ogs .opt:first-child{flex:none;max-width:none;grid-template-columns:7em 1fr auto}#how tr{display:grid;grid-template-columns:auto 1fr;gap:0 12px;padding:9px 0;border-bottom:1px solid #d9b36a33}#how td,#how th{border:0;padding:0}#how td:nth-child(2){text-align:right;font-size:14px;color:#ffe9c0;align-self:end}#how td:nth-child(3){grid-column:1/3;font-size:14px}#how td:empty{display:none}}
@media (max-width:350px){.top{gap:5px!important}.top .btn{padding:8px 7px!important;font-size:12px!important}}
/* わりあて */
.kt{display:grid;grid-template-columns:auto 132px 108px;gap:8px 12px;align-items:center;justify-content:center;margin:.8em auto}.kt b{text-align:center;color:var(--go);font-size:14px}.kt span{text-align:right;font-size:16px;white-space:nowrap}.kt .btn{min-height:40px;padding:4px 8px;font-size:16px;letter-spacing:.04em}.kt .wait{background:#b8321f;border-color:#ffe9a0;animation:waitk .7s infinite alternate}@keyframes waitk{to{background:#6a1c14}}#keys .hint{min-height:3.2em;max-width:27em;margin:.4em auto;text-align:left}#keys .row{margin-top:10px}
@media (max-height:520px){.kt{gap:4px 10px;margin:.3em auto}.kt .btn{min-height:30px;font-size:13.5px;padding:2px 6px}.kt span{font-size:14px}.kt b{font-size:12px}#keys .hint{min-height:0;font-size:12px;margin:.2em auto}#keys .row{margin-top:6px}}
@media (max-aspect-ratio:9/10){.kt{grid-template-columns:auto 96px 82px;gap:8px}.kt span{font-size:14px}}
/* 絵巻 */
.lv button{margin:-8px 0 -8px 1.1em;min-height:28px;padding:2px 14px;vertical-align:middle;font-size:14px;letter-spacing:.1em;color:#ffe9c0;background:#170e1ed0;border:1px solid #d9b36a99}
#emaki{pointer-events:none}#emaki button{pointer-events:auto}#emaki.on:before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#0c0812d4,#0c0812a0 20%,#0c081200 46%),linear-gradient(0deg,#0c0812c0,#0c081200 34%)}#emaki .en{position:absolute;left:calc(4.2vw + env(safe-area-inset-left,0px));top:9vh;width:min(330px,31vw)}#emaki h2{font-size:38px;margin:0 0 .35em;line-height:1.2;letter-spacing:.06em}#emaki h2 small{display:block;font-size:16px;color:var(--go);letter-spacing:.1em}#emaki p{font-size:15.5px;line-height:1.95;margin:0 0 .8em}#emaki p b{display:block;color:var(--go);font-size:19px}#emaki .rec{font-size:13.5px;color:#d8c8a8}.et{position:absolute;right:calc(18px + env(safe-area-inset-right,0px));top:18px;display:flex;gap:8px}.et .btn{padding:8px 14px;font-size:15px}.eb{position:absolute;left:0;right:0;bottom:max(2.6vh,12px);padding:0 calc(4.2vw + env(safe-area-inset-left,0px))}.em{display:flex;flex-wrap:wrap;gap:7px}.em .btn{padding:7px 13px;font-size:14.5px;min-height:36px;letter-spacing:.03em;background:#170e1ed0}.em .btn.on{background:#7a2430;border-color:#ffd98a}.es{position:static;margin:0 0 9px}
@media (max-height:520px){#emaki .en{top:12px;width:min(250px,33vw)}#emaki h2{font-size:23px;margin-bottom:.2em}#emaki h2 small{font-size:12px}#emaki p{font-size:12px;line-height:1.7}#emaki p b{font-size:14px}#emaki .rec{font-size:11px}.et{top:10px;gap:5px}.et .btn{min-height:32px;padding:4px 10px;font-size:12.5px}.em{gap:5px;flex-wrap:nowrap;overflow-x:auto;pointer-events:auto;touch-action:pan-x;scrollbar-width:none}.em .btn{flex:none;min-height:32px;padding:4px 10px;font-size:12.5px}.es{position:static!important;margin:0 0 6px!important}}
@media (max-aspect-ratio:9/10){#emaki.on:before{background:linear-gradient(180deg,#0c0812d0,#0c081200 40%),linear-gradient(0deg,#0c0812d0,#0c081200 30%)}#emaki .en{top:66px;left:5vw;width:90vw}#emaki h2{font-size:30px}#emaki p{font-size:14px;line-height:1.75}.et{left:5vw;right:5vw;top:14px}.et .btn{flex:1;padding:6px 4px;font-size:14px}.eb{padding:0 5vw}.em{gap:6px}.em .btn{font-size:13px;padding:5px 10px}}
/* 百鬼の道 */
.two .way{border-color:#ffd98a;background:linear-gradient(#3a1a3ee6,#170e1ee6)}.two .cont{flex:1 1 100%;max-width:none;background:linear-gradient(#6a2a30,#4a1c28);padding:10px 16px}.two .cont b{display:inline;font-size:18px;margin-right:1em}.two .cont span{display:inline;font-size:14px}
#res .big.sm{font-size:30px;letter-spacing:.06em}#res .pk{margin:.5em 0 .7em;color:var(--go);letter-spacing:.1em}#res .nx{margin:1em 0 0;font-size:15px}#res .nx b{font-size:18px;margin-left:.4em}#res .nx .btn{margin-left:1.6em;min-height:32px;padding:4px 14px;font-size:13.5px}#res .got{font-size:20px;letter-spacing:.12em;color:#ffe0a0;max-width:22em;margin:.4em auto}sup{font-size:.6em;line-height:0;margin-left:.1em;letter-spacing:0}
.fd{display:flex;gap:12px;justify-content:center;align-items:stretch}.fd button{display:flex;flex-direction:column;align-items:center;flex:0 1 158px;min-width:0;padding:14px 11px 16px;border:0;outline-offset:3px;background:linear-gradient(#fbf3dc,#ecdcb4);color:#2a1a20;text-shadow:none;text-align:center;position:relative;box-shadow:inset 0 0 0 4px #ecdcb4,inset 0 0 0 6px #b8321f,0 8px 22px #0008;clip-path:polygon(12% 0,88% 0,100% 7%,100% 100%,0 100%,0 7%);transition:transform .15s}.fd button:hover,.fd .foc{transform:translateY(-6px)}.fd i{display:block;font-style:normal;font-weight:800;font-size:58px;line-height:1.25;color:#b8241c}.fd b{display:block;font-size:19px;letter-spacing:.06em;margin:.1em 0 .45em}.fd b small{display:block;font-size:12px;color:#a03a20;letter-spacing:.04em}.fd span{display:block;font-size:13.5px;line-height:1.6;text-align:left}.fd .kin{background:linear-gradient(#ffe9a0,#e8b444);box-shadow:inset 0 0 0 4px #f4cc68,inset 0 0 0 6px #7c2a14,0 8px 26px #ffc84088}.fd .kin i{color:#8c1a14}#ui .fd .foc{outline:none;box-shadow:inset 0 0 0 4px #fff,inset 0 0 0 7px #d2502f,0 8px 22px #0008}
@media (max-height:520px){.fd{gap:8px}.fd button{flex-basis:132px;padding:8px 9px 10px}.fd i{font-size:34px;line-height:1.15}.fd b{font-size:15px;margin:0 0 .2em}.fd b small{display:inline;margin-left:.4em;font-size:10.5px}.fd span{font-size:11.5px;line-height:1.45}#res .big.sm{font-size:21px}#res .pk{margin:.1em 0 .4em;font-size:13px}#res .nx{margin:.5em 0 0;font-size:13px}#res .nx b{font-size:15px}.two{gap:8px}.two .btn{flex:1 1 150px;padding:8px 12px}.two .cont{flex-basis:100%}.two b{font-size:16px}.two span{font-size:11.5px;line-height:1.45}.two .cont{padding:6px 12px}}
@media (max-aspect-ratio:9/10){#res .big.sm{font-size:min(28px,6.2vw)}.fd{gap:7px}.fd button{flex:1 1 0;padding:12px 7px 12px}.fd i{font-size:44px}.fd b{font-size:16px}.fd span{font-size:12px}}
/* 練習 */
.dr{display:inline-block;margin-top:8px;padding:4px 14px;background:#170e1ecc;border:1px solid #d9b36a77;font-size:15px;letter-spacing:.04em;color:#e8dcc4;white-space:nowrap}.dr[hidden]{display:none}.dr b{font-size:17px;color:#ffe0a0;margin-right:.9em}.dr em{font-style:normal;color:#ffd050;font-size:18px}.dr.ok{animation:drok .5s}.dr.ng{animation:drng .4s}@keyframes drok{0%{background:#3a7a5ae6;transform:scale(1.08)}}@keyframes drng{0%{background:#8a2a22e6}25%{transform:translateX(-6px)}60%{transform:translateX(6px)}}
.row.pro{display:none}.pr .row.pro{display:flex}.mv{display:grid;grid-template-columns:repeat(auto-fill,minmax(124px,1fr));gap:8px;max-width:600px;margin:0 auto}.mv .btn{padding:8px 4px;font-size:14px;letter-spacing:.02em;white-space:nowrap}.two2{margin-top:1.2em;text-align:center}#prac .hint{text-align:center}#prac button:disabled{opacity:.4}
@media (max-height:520px){.dr{margin-top:4px;padding:2px 10px;font-size:12px}.dr b{font-size:13.5px}.dr em{font-size:14px}.mv{gap:5px;grid-template-columns:repeat(auto-fill,minmax(104px,1fr))}.mv .btn{min-height:32px;padding:4px 2px;font-size:12.5px}#prac .hint{margin:.4em 0;font-size:12.5px}#prac .pan{padding:12px 16px}#prac .row{margin-top:8px}.pr #tell{top:104px}}
@media (max-height:520px){.tabs{margin-bottom:6px}.tabs .btn{min-height:28px;padding:3px;font-size:12.5px}.sw i.om{width:21px;font-size:12px;line-height:20px}.omt{font-size:10.5px;margin-top:2px}}
@media (max-aspect-ratio:9/10){#res .big{font-size:min(40px,8.2vw);letter-spacing:.06em;white-space:nowrap}.mv{grid-template-columns:repeat(3,1fr);gap:6px}.mv .btn{font-size:13px;padding:8px 0;letter-spacing:0}.pr #tell{margin-top:44px}#prac .pan{padding:20px 14px}}
@media (max-height:520px) and (min-aspect-ratio:9/10){.two .day{flex:1 1 100%}.two .day:not(.x){grid-template-columns:auto minmax(12em,1fr) auto}}
`,
  HTML = `<div id="hurt"></div><div id="nums"></div><div id="uta"></div>
<section class="scr" id="title"><h1><small>小狐こよみの</small>三番勝負</h1><div class="info"></div><div class="top"><button class="btn" data-a="tour">勝負</button><button class="btn" data-a="prac">練習</button><button class="btn" data-a="wear">したく</button><button class="btn" data-a="tega">手柄</button><button class="btn" data-a="how">操作</button><button class="btn" data-a="opt">設定</button></div>
<div class="cards">${[...ORDER, ...EXTRA, HIDDEN].map((i) => `<button class="card" data-b="${i}" title="${BOSSES[i].name}" aria-label="${BOSSES[i].name}" style="--c:${CARD_C[i]}"><em></em><b></b><i></i></button>`).join("")}<button class="go" data-a="go">挑む</button></div></section>
<section class="scr" id="hud"><div id="face"><canvas width="176" height="176"></canvas></div><div class="my"><div class="bar"><u></u><i></i><span class="hp"></span></div><div class="bar gau"><i></i></div><div class="omt"></div></div><div class="bo"><small></small><b></b><div class="bar"><u></u><i></i><em style="left:33.33%"></em><em style="left:66.66%"></em></div><div class="po"><i></i></div><div class="dr" hidden></div></div><button id="pz" data-a="pause">とめる</button>
<div class="acts">${ACTIONS.map(([i, t, e]) => `<button class="act" data-k="${i}" aria-label="${t}" tabindex="-1">${hT(i)}<span class="cd"><b></b></span>${i === "heal" ? "<em></em>" : i === "special" ? '<u class="tm"></u>' : ""}<kbd>${e}</kbd></button>`).join("")}</div><div id="tell"></div><div id="okn"><b></b></div></section>
<section class="scr" id="intro"><div id="name"><small></small><b></b></div><div id="skip">ボタンを押すと始まる</div></section>
<section class="scr" id="pause"><div class="dim"><div class="pan"><h3>ひと休み</h3><div class="row"><button class="btn main" data-a="resume">つづける</button><button class="btn" data-a="retry">はじめから</button><button class="btn" data-a="how">操作</button><button class="btn" data-a="opt">設定</button><button class="btn" data-a="snap">写し絵</button><button class="btn" data-a="title">相手をえらぶ</button></div><div class="row pro"><button class="btn" data-a="slow">ゆっくり 切</button><button class="btn" data-a="go">本番に挑む</button></div></div></div></section>
<section class="scr" id="won"><div class="dim"><div class="pan" id="res"></div></div></section>
<section class="scr" id="how"><div class="dim"><div class="pan"><h3>操作</h3><div class="tb"></div><div class="row"><button class="btn main" data-a="close">とじる</button><button class="btn tc0" data-a="keys">わりあてを変える</button></div></div></div></section>
<section class="scr" id="keys"><div class="dim"><div class="pan"><h3>わりあて</h3><p class="hint"></p><div class="kt"></div><div class="row"><button class="btn main" data-a="close">とじる</button><button class="btn" data-a="keys0">はじめに戻す</button></div></div></div></section>
<section class="scr" id="emaki"><div class="en"></div><div class="et"><button class="btn" data-a="vgo" data-n="-1">前の相手</button><button class="btn" data-a="vgo" data-n="1">次の相手</button><button class="btn" data-a="close">とじる</button></div><div class="eb"><div class="seg es"></div><div class="em"></div></div></section>
<section class="scr" id="prac"><div class="dim"><div class="pan"><h3>練習</h3><p class="hint">えらんだ段から、すぐに始まる。記録には、のこらない。</p><div class="row"><button class="btn main" data-a="from" data-n="1">一の段</button><button class="btn" data-a="from" data-n="2">二の段</button><button class="btn" data-a="from" data-n="3">三の段</button></div><p class="hint two2">ひとつの技だけを、くり返すこともできる。たおれない。</p><div class="mv"></div><div class="row"><button class="btn" data-a="close">とじる</button></div></div></div></section>
<section class="scr" id="tour"><div class="dim"><div class="pan"><h3>いろいろな勝負</h3><div class="two"></div><div class="row"><button class="btn main" data-a="close">とじる</button></div></div></div></section>
<section class="scr" id="snap"><div class="cap"><small></small><b></b></div><div class="sb"><button class="btn main" data-a="snapgo">写す</button><button class="btn" data-a="snapat"></button><button class="btn" data-a="snapfr"></button><button class="btn" data-a="close">とじる</button></div></section>
<section class="scr" id="tega"><div class="dim"><div class="pan"><h3>手柄帳<small></small></h3><p class="hint"></p><div class="tgl"></div><div class="row"><button class="btn main" data-a="close">とじる</button></div></div></div></section>
<section class="scr" id="wear"><div class="pan"><div class="tabs"><button class="btn" data-a="tab" data-n="0">着物</button><button class="btn" data-a="tab" data-n="1">お守り</button><button class="btn" data-a="tab" data-n="2">奥義</button></div><div class="sw"></div><p class="hint"></p><div class="row"><button class="btn main" data-a="close">とじる</button></div></div></section>
<section class="scr" id="opt"><div class="dim"><div class="pan"><h3>設定</h3><div class="ogs"><div class="opt"><label for="o1">音楽</label><input id="o1" type="range" min="0" max="10" data-o="mus"><span></span><label for="o2">効果音</label><input id="o2" type="range" min="0" max="10" data-o="se"><span></span><label for="o3">画面のゆれ</label><input id="o3" type="range" min="0" max="10" data-o="shake"><span></span><label for="o4">見まわす速さ</label><input id="o4" type="range" min="2" max="20" data-o="look"><span></span><span>上下の向き</span><button class="btn" data-a="inv"></button><span>カメラ</span><button class="btn" data-a="kata"></button></div><div class="opt"><span>予測線</span><button class="btn" data-a="line"></button><span>画質</span><button class="btn" data-a="q"></button><span class="ms">マウス</span><button class="btn ms" data-a="mouse"></button><span>ふるえ</span><button class="btn" data-a="vib"></button><span>狐の加護</span><button class="btn" data-a="aid"></button><small class="nt">同じ相手に負けがつづくと、受ける傷がすこしずつへる</small><span class="tc">ボタンの大きさ</span><button class="btn tc" data-a="btn"></button><span class="tc">ボタンの場所</span><button class="btn tc" data-a="lefty"></button><span class="tc0">わりあて</span><button class="btn tc0" data-a="keys">キーとパッド</button></div></div><div class="row"><button class="btn main" data-a="close">とじる</button></div></div></div></section>
<div id="base"><div id="nub"></div></div>`,
  KEYNAMES = {
    key: ["W A S D ／ 矢印", "SPACE", "SPACE を長押しして放す", "Q", "E", "F", "R", "ドラッグ", "ESC"],
    pad: ["左スティック", "X", "X を長押しして放す", "A", "Y", "RB", "B", "右スティック", "START"],
    touch: [
      "画面の左をなぞる",
      "杖のボタン",
      "杖のボタンを長押しして放す",
      "身をかわすボタン",
      "矢印のボタン",
      "炎のボタン",
      "おにぎりのボタン",
      "画面の右をなぞる",
      "右上のボタン",
    ],
  },
  HOWTO = [
    ["歩く", ""],
    ["杖で打つ", "4回までつながる。4回めがいちばん重い。"],
    ["狐火を飛ばす", "長くためるほど大きい。ためながら歩ける。"],
    ["よける", "当たる直前によけると、相手の動きがゆっくりになり、つぎの一撃が強くなる。つづけて2回まで。たおれたときも、よけるとすぐ起きる。"],
    ["突き", "相手のそばまで一気にとびこむ。使ったあと、少し待つ。"],
    ["奥義", "青い帯がたまると使える大技。出すあいだは傷を受けない。「したく」で、ほかの奥義に替えられる。"],
    ["おにぎりを食べる", "体力がもどる。3個まで。食べているあいだに打たれると、もどらない。"],
    ["見まわす", ""],
    ["とめる", ""],
  ],
  MOUSENAMES = { 1: "SPACE ／ 左ボタン", 2: "SPACE ／ 左ボタンを長押しして放す", 3: "Q ／ 右ボタン", 4: "E ／ まん中のボタン", 7: "（自動で相手を向く）" },
  howTable = (i) =>
    `<table>${HOWTO.map(([t, e], n) => `<tr><th>${t}</th><td>${(i === "key" && Input.mouse && MOUSENAMES[n]) || KEYNAMES[i][n]}</td><td>${e}</td></tr>`).join("")}</table><p class="hint">地面が赤くなった所に、攻撃が来る。相手の体力は三つに分かれていて、一つけずるたびに攻めがはげしくなる。名前の下の黄色い帯がいっぱいになると、相手はしばらく倒れる。</p>`,
  fmtTime = (i) => `${Math.floor(i / 60)}分${String(Math.floor(i % 60)).padStart(2, "0")}秒`,
  UI = {};
function buildUI() {
  let i = document.createElement("style");
  ((i.textContent = CSS), document.head.append(i));
  let t = document.getElementById("ui");
  t.innerHTML = HTML;
  for (let e of ["title", "hud", "intro", "pause", "won", "how", "opt", "keys", "emaki", "prac", "tour", "wear", "tega", "snap", "hurt", "nums", "face", "tell", "name", "base", "nub", "res"])
    UI[e] = document.getElementById(e);
  ((UI.my = Is(".my")),
    (UI.hp = Is(".my .bar i")),
    (UI.hp2 = Is(".my .bar u")),
    (UI.hpt = Is(".hp")),
    (UI.ga = Is(".gau")),
    (UI.gi = Is(".gau i")),
    (UI.bn = Is(".bo b")),
    (UI.bt = Is(".bo small")),
    (UI.bh = Is(".bo .bar i")),
    (UI.bh2 = Is(".bo .bar u")),
    (UI.po = Is(".po i")),
    (UI.act = Object.fromEntries([...document.querySelectorAll(".act")].map((e) => [e.dataset.k, e]))),
    (UI.ho = Is(".act em")),
    (UI.okn = Is("#okn")),
    (UI.oktm = Is(".act .tm")),
    (UI.dr = Is(".dr")),
    (UI.om = Is(".omt")),
    (UI.info = Is(".info")),
    (UI.cards = [...document.querySelectorAll(".card")]));
}
var show = (...i) => {
  for (let t of ["title", "hud", "intro", "pause", "won", "how", "opt", "keys", "emaki", "prac", "tour", "wear", "tega", "snap"]) UI[t].classList.toggle("on", i.includes(t));
};
function labelKeys(i) {
  for (let [t, , e, n] of ACTIONS) UI.act[t].querySelector("kbd").textContent = i === "pad" ? n : e;
}
var gT = Ux(),
  a3 = 0,
  Ic = {},
  z0 = (i, t, e) => {
    Ic[i] !== t && ((Ic[i] = t), e(t));
  };
function y2(i) {
  if ((UI.hud.classList.toggle("pre", i), !i)) {
    _2();
    return;
  }
  for (let e of [UI.hp, UI.hp2, UI.bh, UI.bh2]) e.style.transform = "scaleX(.937)";
  ((UI.gi.style.transform = "scaleX(.371)"), (UI.po.style.transform = "scaleX(.371)"));
  let t = UI.act.thrust;
  (t.classList.add("off"), (t.querySelector(".cd b").style.transform = "scaleY(.537)"));
}
/** 奥義ごとの印 */
var OK_ICON = {
  tsuki: '<path d="M33 5C18 6 8 17 9 29c1 9 8 15 17 14 7-1 12-5 14-10-13 5-23-9-7-28Z"/><path d="M30 24l11-11M34 28l9-9"/>',
  toki: '<path d="M24 5v5M12 33c3-3 3-7 3-12a9 9 0 0 1 18 0c0 5 0 9 3 12ZM9 33h30"/><path d="M20 38a4 4 0 0 0 8 0M6 17c-2 4-2 8 0 12M42 17c2 4 2 8 0 12"/>',
  wake: '<path d="M24 8c4 5 6 8 6 12a6 6 0 0 1-12 0c0-4 2-7 6-12ZM15 42c0-9 3-13 9-13s9 4 9 13Z"/><path d="M9 17c2 3 3 5 3 8a4 4 0 0 1-7 0c0-3 2-5 4-8ZM39 17c2 3 4 5 4 8a4 4 0 0 1-7 0c0-3 1-5 3-8ZM4 40c0-5 1-8 5-8M44 40c0-5-1-8-5-8"/>',
};
var okIcon = (k) => hT("special").replace(uT.special, OK_ICON[k] || uT.special);
function okButton(k) {
  let b = UI.act.special;
  b.querySelector("svg").outerHTML = okIcon(k);
  b.setAttribute("aria-label", OKUGI[k].name);
  b.style.setProperty("--k", OK_COL[k]);
}
/** 奥義の名を、縦書きで出す */
function okName(k) {
  let e = UI.okn;
  e.firstChild.textContent = OKUGI[k].name;
  e.style.setProperty("--k", OK_COL[k]);
  e.classList.remove("on");
  void e.offsetWidth;
  e.classList.add("on");
}
function _2() {
  Ic = {};
}
function updateHud(i, t, e, n) {
  let s = i.p,
    r = i.b;
  if (
    (z0("hp", s.hp, (o) => {
      let a = `scaleX(${o / s.hpMax})`;
      ((UI.hp.style.transform = a), (UI.hp2.style.transform = a), (UI.hpt.textContent = o), UI.my.classList.toggle("low", o <= 30));
    }),
    z0("ga", Math.round(s.gauge), (o) => {
      ((UI.gi.style.transform = `scaleX(${o / 100})`),
        UI.ga.classList.toggle("full", o >= 100),
        UI.act.special.classList.toggle("rdy", o >= 100),
        UI.act.special.classList.toggle("off", o < 100));
    }),
    z0("ok", i.toki > 0 ? Math.ceil((i.toki / i.tokiM) * 60) : i.wake > 0 ? Math.ceil((i.wake / i.wakeM) * 60) : 0, (o) => {
      UI.oktm.style.setProperty("--q", o / 60 + "turn");
      UI.oktm.classList.toggle("on", o > 0);
    }),
    z0("bh", r.hp, (o) => {
      let a = `scaleX(${o / r.hpMax})`;
      ((UI.bh.style.transform = a), (UI.bh2.style.transform = a));
    }),
    z0("po", Math.round((r.poise / r.poiseMax) * 50), (o) => {
      UI.po.style.transform = `scaleX(${o / 50})`;
    }),
    z0("he", s.heals, (o) => {
      ((UI.ho.textContent = o), UI.act.heal.classList.toggle("off", !o));
    }),
    z0("cd", Math.ceil(s.cd / 6), (o) => {
      (UI.act.thrust.classList.toggle("off", o > 0), (UI.act.thrust.querySelector(".cd b").style.transform = `scaleY(${o / 45})`));
    }),
    z0("do", s.dodges, (o) => UI.act.dodge.classList.toggle("off", !o)),
    (a3 += t * 60),
    (Ic.fa = (Ic.fa || 0) + t) > 0.064)
  ) {
    Ic.fa = 0;
    let o = Is("canvas", UI.face),
      a = o.getContext("2d");
    (a.setTransform(1, 0, 0, 1, 0, 0),
      a.clearRect(0, 0, 176, 176),
      a.save(),
      Gx(a, gT, {
        x: 84,
        y: 232,
        scale: 7.2,
        f: Math.floor(a3),
        cx: 0.35,
        sy: 0.9,
        staff: !1,
        every: 3,
        box: [13.4, 33.5, -7],
        low: s.hp <= 30,
        mood: s.hp <= 0 ? "down" : e ? "hurt" : n ? "happy" : "",
      }),
      a.restore());
  }
}
