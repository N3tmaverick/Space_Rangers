(()=>{var d0="spaceRangers.settings.v1",Jr=[{id:"pitchUp",label:"Nase hoch"},{id:"pitchDown",label:"Nase runter"},{id:"yawLeft",label:"Gieren links"},{id:"yawRight",label:"Gieren rechts"},{id:"rollLeft",label:"Rollen links"},{id:"rollRight",label:"Rollen rechts"},{id:"throttleUp",label:"Schub erh\xF6hen"},{id:"throttleDown",label:"Schub verringern"},{id:"boost",label:"Boost (Nachbrenner)"},{id:"brake",label:"Bremsen"},{id:"fireLaser",label:"Laser feuern"},{id:"fireMissile",label:"Rakete abfeuern"},{id:"nextTarget",label:"N\xE4chstes Ziel"},{id:"camera",label:"Kamera wechseln"},{id:"cmdAttack",label:"Staffel: Mein Ziel angreifen / freie Jagd"},{id:"cmdCover",label:"Staffel: Formation / Deckung"},{id:"cmdDefend",label:"Staffel: Station verteidigen"},{id:"powerEngines",label:"Energie: Antrieb"},{id:"powerWeapons",label:"Energie: Waffen"},{id:"powerShields",label:"Energie: Schilde"},{id:"powerBalance",label:"Energie: Ausgleich"},{id:"shieldFront",label:"Schild nach vorn b\xFCndeln"},{id:"shieldRear",label:"Schild nach hinten b\xFCndeln"},{id:"countermeasure",label:"T\xE4uschk\xF6rper"},{id:"pause",label:"Pause / Men\xFC"}],p0={keys:{pitchUp:["ArrowDown",null],pitchDown:["ArrowUp",null],yawLeft:["ArrowLeft","KeyA"],yawRight:["ArrowRight","KeyD"],rollLeft:["KeyQ",null],rollRight:["KeyE",null],throttleUp:["KeyW",null],throttleDown:["KeyS",null],boost:["ShiftLeft","ShiftRight"],brake:["KeyC",null],fireLaser:["Space","KeyJ"],fireMissile:["KeyF","KeyK"],nextTarget:["KeyT",null],camera:["KeyV",null],cmdAttack:["KeyG",null],cmdCover:["KeyH",null],cmdDefend:["KeyR",null],powerEngines:["Digit1",null],powerWeapons:["Digit2",null],powerShields:["Digit3",null],powerBalance:["Digit4",null],shieldFront:["Digit5",null],shieldRear:["Digit6",null],countermeasure:["KeyX",null],pause:["Escape","KeyP"]},pad:{pitchUp:{type:"axis",index:1,sign:1},pitchDown:{type:"axis",index:1,sign:-1},yawLeft:{type:"axis",index:0,sign:-1},yawRight:{type:"axis",index:0,sign:1},rollLeft:{type:"button",index:4},rollRight:{type:"button",index:5},throttleUp:{type:"axis",index:3,sign:-1},throttleDown:{type:"axis",index:3,sign:1},boost:{type:"button",index:0},brake:{type:"button",index:6},fireLaser:{type:"button",index:7},fireMissile:{type:"button",index:2},nextTarget:{type:"button",index:3},camera:{type:"button",index:1},cmdAttack:{type:"button",index:12},cmdCover:{type:"button",index:13},cmdDefend:{type:"button",index:14},powerEngines:{type:"button",index:10},powerWeapons:{type:"button",index:8},powerShields:{type:"button",index:11},powerBalance:null,shieldFront:null,shieldRear:null,countermeasure:{type:"button",index:15},pause:{type:"button",index:9}},invertPitch:!1,sensitivity:1,deadzone:.18,volumeMaster:.8,volumeSfx:.9,volumeMusic:.5,bloom:!0};function m0(i){return JSON.parse(JSON.stringify(i))}function g0(){let i=m0(p0);try{let t=localStorage.getItem(d0);if(t){let e=JSON.parse(t);for(let n of Object.keys(i))e[n]!==void 0&&(n==="keys"||n==="pad"?Object.assign(i[n],e[n]):i[n]=e[n])}}catch{}return i}function x0(i){try{localStorage.setItem(d0,JSON.stringify(i))}catch{}}function y0(){return m0(p0)}var f0={Space:"Leertaste",ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",ShiftLeft:"Shift links",ShiftRight:"Shift rechts",ControlLeft:"Strg links",ControlRight:"Strg rechts",AltLeft:"Alt",AltRight:"AltGr",Escape:"Esc",Enter:"Enter",Tab:"Tab",Backspace:"R\xFCck"};function ua(i){return i?f0[i]?f0[i]:i.startsWith("Key")?i.slice(3):i.startsWith("Digit")?i.slice(5):i.startsWith("Numpad")?"Num "+i.slice(6):i:"\u2014"}var i1=["A","B","X","Y","LB","RB","LT","RT","Select","Start","L3","R3","D\u2191","D\u2193","D\u2190","D\u2192","Home"],s1=["Linker Stick X","Linker Stick Y","Rechter Stick X","Rechter Stick Y"];function fa(i){return i?i.type==="button"?"Taste "+(i1[i.index]||i.index):(s1[i.index]||"Achse "+i.index)+(i.sign>0?" +":" \u2212"):"\u2014"}var Kl=class{constructor(t){this.settings=t,this.keysDown=new Set,this.values={},this.prev={},this.pressedEdge={},this.capture=null,this.gamepadConnected=!1;for(let e of Jr)this.values[e.id]=0,this.prev[e.id]=0,this.pressedEdge[e.id]=!1;window.addEventListener("keydown",e=>this.onKeyDown(e)),window.addEventListener("keyup",e=>this.keysDown.delete(e.code)),window.addEventListener("blur",()=>this.keysDown.clear()),window.addEventListener("gamepadconnected",()=>this.gamepadConnected=!0),window.addEventListener("gamepaddisconnected",()=>this.gamepadConnected=!!this.getPad())}onKeyDown(t){if(this.capture&&this.capture.kind==="key"){t.preventDefault();let e=this.capture.cb;this.capture=null,e(t.code);return}["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(t.code)&&t.preventDefault(),this.keysDown.add(t.code)}getPad(){let t=navigator.getGamepads?navigator.getGamepads():[];for(let e of t)if(e&&e.connected)return e;return null}startCapture(t,e){this.capture={kind:t,cb:e,baseline:null}}cancelCapture(){this.capture=null}pollCapture(){if(!this.capture||this.capture.kind!=="pad")return;let t=this.getPad();if(!t)return;if(!this.capture.baseline){this.capture.baseline={buttons:t.buttons.map(n=>n.value>.5),axes:t.axes.slice()};return}let e=this.capture.baseline;for(let n=0;n<t.buttons.length;n++)if(t.buttons[n].value>.5&&!e.buttons[n]){let s=this.capture.cb;this.capture=null,s({type:"button",index:n});return}for(let n=0;n<t.axes.length;n++){let s=t.axes[n];if(Math.abs(s)>.65&&Math.abs(s-e.axes[n])>.5){let r=this.capture.cb;this.capture=null,r({type:"axis",index:n,sign:s>0?1:-1});return}}}padValue(t,e){if(!t||!e)return 0;if(e.type==="button"){let o=t.buttons[e.index];return o?o.value:0}let s=(t.axes[e.index]||0)*e.sign,r=this.settings.deadzone;return s<=r?0:Math.min(1,(s-r)/(1-r))}update(){this.pollCapture();let t=this.getPad();this.gamepadConnected=!!t;let e=this.settings;for(let n of Jr){let s=0,r=e.keys[n.id]||[];for(let o of r)o&&this.keysDown.has(o)&&(s=1);t&&(s=Math.max(s,this.padValue(t,e.pad[n.id]))),this.capture&&(s=0),this.pressedEdge[n.id]=s>.5&&this.prev[n.id]<=.5,this.prev[n.id]=s,this.values[n.id]=s}}value(t){return this.values[t]||0}pressed(t){return!!this.pressedEdge[t]}axis(t,e){return this.value(t)-this.value(e)}};var Rt={player:{maxSpeed:95,boostSpeed:175,accel:48,pitchRate:1.9,yawRate:1.3,rollRate:2.8,sweetSpot:[.35,.65],turnAtFull:.72,turnAtBoost:.5,radius:4,shieldMax:100,hullMax:100,shieldRegenDelay:3,shieldRegenRate:12,lives:3,boostMax:100,boostDrain:30,boostRegen:15},laser:{fireRate:8,speed:700,life:1.4,damage:10,heatPerShot:4,coolRate:28,overheatResume:40},power:{presets:{balance:[2,2,2],engines:[4,1,1],weapons:[1,4,1],shields:[1,1,4]},blend:3,speedPerFactor:.1,damagePerFactor:.15,shieldPerFactor:.15},shieldFocus:{frac:.8,blend:1.2,transfer:30},drift:{minSpeed:60,turnMul:1.7,decel:10,boostDrain:22},enemyMissile:{lockRange:1300,lockCone:.96,lockTime:2.5,cooldown:16,maxActive:2,speed:150,turnRate:1.5,life:7,damage:35},countermeasure:{max:6,cooldown:1,jamTime:3,flareLife:4},missile:{max:10,speed:190,turnRate:3.2,life:6,damage:60,cooldown:.45},enemyFighter:{hp:40,speed:82,maxSpeed:100,turnRate:1.85,fireRange:480,fireCooldown:.5,laserSpeed:520,laserDamage:5,radius:5.5,score:100,bomberShare:.35},wingman:{count:4,shield:90,hull:100,speed:88,maxSpeed:115,turnRate:1.9,fireRange:450,fireCooldown:.42,laserDamage:10,radius:4.5,callsigns:["Falke 2","Falke 3","Falke 4","Falke 5"]},station:{hp:6e3,laserMul:2,position:[-1300,-260,-1500]},scale:{cruiser:4,carrier:1.6},planet:{radius:6371e3,atmosphere:1e5,clearance:3200,fallZone:1900,gravity:9.8,heatDamage:14},arenaRadius:9e3,cruiser:{count:3,hullHp:2500,reactorHp:100,turretHp:30,turretRange:1300,turretCooldown:2,turretDamage:7,spawnInterval:8,maxFightersPerCruiser:4,maxFightersTotal:12,score:2500,turretScore:150,shieldGenHp:400,bridgeHp:900,hangarHp:600,shieldGenScore:300,hangarScore:500},music:["music/Space%20Fight.mp3"]};var Ql=class{constructor(t){this.settings=t,this.ctx=null,this.ready=!1,this.lastPlay={},this.music=null,this.musicIndex=0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;let e=this.ctx;this.master=e.createGain(),this.master.connect(e.destination),this.sfx=e.createGain(),this.sfx.connect(this.master),this.musicGain=e.createGain(),this.musicGain.connect(this.master);let n=e.sampleRate*2;this.noise=e.createBuffer(1,n,e.sampleRate);let s=this.noise.getChannelData(0);for(let r=0;r<n;r++)s[r]=Math.random()*2-1;this.buildEngine(),this.applyVolumes(),this.ready=!0,this.startMusic()}applyVolumes(){if(!this.ctx)return;let t=this.settings;this.master.gain.value=t.volumeMaster,this.sfx.gain.value=t.volumeSfx,this.musicGain.gain.value=t.volumeMusic,this.music&&(this.music.volume=Math.max(0,Math.min(1,t.volumeMusic*t.volumeMaster)),this.music.paused&&this.music.volume>0&&this.music.play().catch(()=>{}))}buildEngine(){let t=this.ctx;this.engineGain=t.createGain(),this.engineGain.gain.value=0,this.engineGain.connect(this.sfx),this.engineOsc=t.createOscillator(),this.engineOsc.type="sawtooth",this.engineOsc.frequency.value=55;let e=t.createBiquadFilter();e.type="lowpass",e.frequency.value=300;let n=t.createGain();n.gain.value=.35,this.engineOsc.connect(e).connect(n).connect(this.engineGain),this.engineOsc.start(),this.engineOsc2=t.createOscillator(),this.engineOsc2.type="triangle",this.engineOsc2.frequency.value=82;let s=t.createGain();s.gain.value=.25,this.engineOsc2.connect(s).connect(this.engineGain),this.engineOsc2.start();let r=t.createBufferSource();r.buffer=this.noise,r.loop=!0,this.engineNoiseFilter=t.createBiquadFilter(),this.engineNoiseFilter.type="bandpass",this.engineNoiseFilter.frequency.value=400,this.engineNoiseFilter.Q.value=.7;let o=t.createGain();o.gain.value=.6,r.connect(this.engineNoiseFilter).connect(o).connect(this.engineGain),r.start()}setEngine(t,e,n){if(!this.ready)return;let s=this.ctx.currentTime,r=t?.06+e*.16+(n?.1:0):0;this.engineGain.gain.setTargetAtTime(r,s,.15),this.engineOsc.frequency.setTargetAtTime(45+e*70+(n?30:0),s,.2),this.engineOsc2.frequency.setTargetAtTime(70+e*110+(n?50:0),s,.2),this.engineNoiseFilter.frequency.setTargetAtTime(250+e*900+(n?900:0),s,.2)}distGain(t){return t===void 0?1:Math.max(0,Math.min(1,1-t/900))**1.5}throttle(t,e){let n=this.ctx.currentTime;return this.lastPlay[t]&&n-this.lastPlay[t]<e?!1:(this.lastPlay[t]=n,!0)}envGain(t,e,n){let s=this.ctx,r=s.createGain(),o=s.currentTime;return r.gain.setValueAtTime(1e-4,o),r.gain.exponentialRampToValueAtTime(Math.max(2e-4,t),o+e),r.gain.exponentialRampToValueAtTime(1e-4,o+e+n),r.connect(this.sfx),r}laser(t=!1,e){if(!this.ready)return;let n=this.distGain(e)*(t?.22:.28);if(n<.01||t&&!this.throttle("elaser",.05))return;let s=this.ctx,r=s.currentTime,o=s.createOscillator();o.type=t?"sawtooth":"square";let a=t?620:1300,l=t?140:260;o.frequency.setValueAtTime(a,r),o.frequency.exponentialRampToValueAtTime(l,r+.16);let c=s.createBiquadFilter();c.type="lowpass",c.frequency.value=t?1800:3200;let h=this.envGain(n,.005,.17);o.connect(c).connect(h),o.start(r),o.stop(r+.2)}missile(){if(!this.ready)return;let t=this.ctx,e=t.currentTime,n=t.createBufferSource();n.buffer=this.noise;let s=t.createBiquadFilter();s.type="bandpass",s.Q.value=1.5,s.frequency.setValueAtTime(300,e),s.frequency.exponentialRampToValueAtTime(2500,e+.35),s.frequency.exponentialRampToValueAtTime(600,e+.9);let r=this.envGain(.7,.02,.9);n.connect(s).connect(r),n.start(e),n.stop(e+1);let o=t.createOscillator();o.type="triangle",o.frequency.setValueAtTime(180,e),o.frequency.exponentialRampToValueAtTime(60,e+.15);let a=this.envGain(.4,.003,.15);o.connect(a),o.start(e),o.stop(e+.2)}explosion(t=1,e){if(!this.ready)return;let n=this.distGain(e*.6)*Math.min(1,.35+t*.25);if(n<.01||!this.throttle("expl",.04))return;let s=this.ctx,r=s.currentTime,o=.6+t*.6,a=s.createBufferSource();a.buffer=this.noise,a.playbackRate.value=.6;let l=s.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(1800,r),l.frequency.exponentialRampToValueAtTime(80,r+o);let c=this.envGain(n,.01,o);a.connect(l).connect(c),a.start(r),a.stop(r+o+.1);let h=s.createOscillator();h.type="sine",h.frequency.setValueAtTime(90,r),h.frequency.exponentialRampToValueAtTime(30,r+o*.8);let u=this.envGain(n*.9,.01,o*.8);h.connect(u),h.start(r),h.stop(r+o)}hit(t){if(!this.ready||!this.throttle("hit",.08))return;let e=this.ctx,n=e.currentTime;if(t){let s=e.createOscillator();s.type="sine",s.frequency.setValueAtTime(900,n),s.frequency.exponentialRampToValueAtTime(300,n+.2);let r=this.envGain(.25,.005,.22);s.connect(r),s.start(n),s.stop(n+.25)}else{let s=e.createBufferSource();s.buffer=this.noise;let r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=600;let o=this.envGain(.6,.003,.25);s.connect(r).connect(o),s.start(n),s.stop(n+.3)}}impact(t){if(!this.ready||!this.throttle("impact",.05))return;let e=this.distGain(t)*.18;if(e<.01)return;let n=this.ctx,s=n.currentTime,r=n.createOscillator();r.type="square",r.frequency.setValueAtTime(220,s),r.frequency.exponentialRampToValueAtTime(90,s+.08);let o=this.envGain(e,.002,.09);r.connect(o),r.start(s),r.stop(s+.12)}beep(t=880,e=.08,n=.15,s="sine"){if(!this.ready)return;let r=this.ctx,o=r.currentTime,a=r.createOscillator();a.type=s,a.frequency.value=t;let l=this.envGain(n,.005,e);a.connect(l),a.start(o),a.stop(o+e+.05)}lock(){!this.ready||!this.throttle("lock",.1)||(this.beep(1400,.06,.12),setTimeout(()=>this.beep(1800,.06,.12),70))}refill(){this.ready&&[660,880,1100].forEach((t,e)=>setTimeout(()=>this.beep(t,.12,.15,"triangle"),e*110))}alarm(){!this.ready||!this.throttle("alarm",1.2)||(this.beep(440,.25,.12,"square"),setTimeout(()=>this.beep(330,.25,.12,"square"),300))}denied(){!this.ready||!this.throttle("denied",.3)||this.beep(160,.15,.18,"square")}startMusic(){!Rt.music||Rt.music.length===0||this.music||(this.music=new Audio,this.music.preload="auto",this.music.loop=Rt.music.length===1,this.music.addEventListener("ended",()=>this.nextTrack()),this.music.addEventListener("error",()=>this.nextTrack()),this.musicIndex=0,this.playTrack())}playTrack(){this.music&&(this.music.src=Rt.music[this.musicIndex%Rt.music.length],this.applyVolumes(),this.music.play().catch(()=>{}))}nextTrack(){this.musicIndex++,!(this.musicIndex>Rt.music.length*3)&&this.playTrack()}};var op=0,Of=1,ap=2;var al=1,lp=2,No=3,ir=0,xn=1,sn=2,Is=0,Fo=1,_n=2,Hf=3,zf=4,Uo=5;var Ar=100,cp=101,hp=102,up=103,fp=104,dp=200,Bo=201,pp=202,mp=203,kf=204,Cr=205,gp=206,xp=207,yp=208,_p=209,vp=210,Mp=211,Sp=212,bp=213,Ep=214,Pc=0,Lc=1,Dc=2,xo=3,Nc=4,Fc=5,Uc=6,Bc=7,dh=0,Tp=1,wp=2,ls=0,ll=1,cl=2,hl=3,Ir=4,ul=5,fl=6,dl=7;var Gf=300,Pr=301,Oo=302,ph=303,mh=304,ri=1e3,si=1001,Oc=1002,Pn=1003,Rp=1004;var pl=1005;var Jn=1006,gh=1007;var Ps=1008;var li=1009,Vf=1010,Wf=1011,Ho=1012,xh=1013,qi=1014,Li=1015,On=1016,yh=1017,_h=1018,Lr=1020,Xf=35902,qf=35899,Yf=1021,Zf=1022,Yi=1023,ws=1026,Ls=1027,vh=1028,Mh=1029,sr=1030,Sh=1031;var bh=1033,ml=33776,gl=33777,xl=33778,yl=33779,Eh=35840,Th=35841,wh=35842,Rh=35843,Ah=36196,Ch=37492,Ih=37496,Ph=37488,Lh=37489,_l=37490,Dh=37491,Nh=37808,Fh=37809,Uh=37810,Bh=37811,Oh=37812,Hh=37813,zh=37814,kh=37815,Gh=37816,Vh=37817,Wh=37818,Xh=37819,qh=37820,Yh=37821,Zh=36492,$h=36494,Jh=36495,Kh=36283,Qh=36284,vl=36285,jh=36286;var Ca=2300,Hc=2301,Cc=2302,wf=2303,Rf=2400,Af=2401,Cf=2402;var Ap=3200;var Ml=0,Cp=1,Ds="",Ke="srgb",Ia="srgb-linear",Pa="linear",Ve="srgb";var Ic=7680;var Ip=519,Pp=512,Lp=513,Dp=514,$f=515,Np=516,Fp=517,Jf=518,Kf=519,Qf=35044;var jf="300 es",wi=2e3,yo=2001;function r1(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function o1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function La(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Up(){let i=La("canvas");return i.style.display="block",i}var _0={},_o=null;function Da(...i){let t="THREE."+i.shift();_o?_o("log",t,...i):console.log(t,...i)}function Bp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function me(...i){i=Bp(i);let t="THREE."+i.shift();if(_o)_o("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Me(...i){i=Bp(i);let t="THREE."+i.shift();if(_o)_o("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ea(...i){let t=i.join(" ");t in _0||(_0[t]=!0,me(...i))}function Op(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Hp={[Pc]:Pc,[Dc]:Uc,[Nc]:Nc,[xo]:Fc,[Lc]:Lc,[Uc]:Dc,[Bc]:Bc,[Fc]:xo},rs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],v0=1234567,Ta=Math.PI/180,vo=180/Math.PI;function Ns(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]+"-"+kn[t&255]+kn[t>>8&255]+"-"+kn[t>>16&15|64]+kn[t>>24&255]+"-"+kn[e&63|128]+kn[e>>8&255]+"-"+kn[e>>16&255]+kn[e>>24&255]+kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]).toLowerCase()}function Ne(i,t,e){return Math.max(t,Math.min(e,i))}function td(i,t){return(i%t+t)%t}function a1(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function l1(i,t,e){return i!==t?(e-i)/(t-i):0}function wa(i,t,e){return(1-e)*i+e*t}function c1(i,t,e,n){return wa(i,t,1-Math.exp(-e*n))}function h1(i,t=1){return t-Math.abs(td(i,t*2)-t)}function u1(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function f1(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function d1(i,t){return i+Math.floor(Math.random()*(t-i+1))}function p1(i,t){return i+Math.random()*(t-i)}function m1(i){return i*(.5-Math.random())}function g1(i){i!==void 0&&(v0=i);let t=v0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function x1(i){return i*Ta}function y1(i){return i*vo}function _1(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function v1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ed(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function M1(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*x,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*x,a*c);break;case"ZYZ":i.set(l*x,l*d,a*h,a*c);break;default:me("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function tu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nd(i,t){if(t.constructor===Float32Array)return i;let e=tu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function id(i,t){if(t.constructor===Float32Array)return i;let e=tu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var vi={DEG2RAD:Ta,RAD2DEG:vo,generateUUID:Ns,clamp:Ne,euclideanModulo:td,mapLinear:a1,inverseLerp:l1,lerp:wa,damp:c1,pingpong:h1,smoothstep:u1,smootherstep:f1,randInt:d1,randFloat:p1,randFloatSpread:m1,seededRandom:g1,degToRad:x1,radToDeg:y1,isPowerOfTwo:_1,ceilPowerOfTwo:v1,floorPowerOfTwo:ed,setQuaternionFromProperEuler:M1,normalize:id,denormalize:nd},cd=class cd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};cd.prototype.isVector2=!0;var bt=cd,tn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],x=r[o+2],g=r[o+3];if(u!==g||l!==f||c!==d||h!==x){let p=l*f+c*d+h*x+u*g;p<0&&(f=-f,d=-d,x=-x,g=-g,p=-p);let m=1-a;if(p<.9995){let _=Math.acos(p),y=Math.sin(_);m=Math.sin(m*_)/y,a=Math.sin(a*_)/y,l=l*m+f*a,c=c*m+d*a,h=h*m+x*a,u=u*m+g*a}else{l=l*m+f*a,c=c*m+d*a,h=h*m+x*a,u=u*m+g*a;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],x=r[o+3];return t[e]=a*x+h*u+l*d-c*f,t[e+1]=l*x+h*f+c*u-a*d,t[e+2]=c*x+h*d+a*f-l*u,t[e+3]=h*x-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*x,this._y=c*d*u-f*h*x,this._z=c*h*x+f*d*u,this._w=c*h*u-f*d*x;break;case"YXZ":this._x=f*h*u+c*d*x,this._y=c*d*u-f*h*x,this._z=c*h*x-f*d*u,this._w=c*h*u+f*d*x;break;case"ZXY":this._x=f*h*u-c*d*x,this._y=c*d*u+f*h*x,this._z=c*h*x+f*d*u,this._w=c*h*u-f*d*x;break;case"ZYX":this._x=f*h*u-c*d*x,this._y=c*d*u+f*h*x,this._z=c*h*x-f*d*u,this._w=c*h*u+f*d*x;break;case"YZX":this._x=f*h*u+c*d*x,this._y=c*d*u+f*h*x,this._z=c*h*x-f*d*u,this._w=c*h*u-f*d*x;break;case"XZY":this._x=f*h*u-c*d*x,this._y=c*d*u-f*h*x,this._z=c*h*x+f*d*u,this._w=c*h*u+f*d*x;break;default:me("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},hd=class hd{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(M0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(M0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this.z=Ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this.z=Ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return tf.copy(this).projectOnVector(t),this.sub(tf)}reflect(t){return this.sub(tf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hd.prototype.isVector3=!0;var R=hd,tf=new R,M0=new tn,ud=class ud{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],x=n[8],g=s[0],p=s[3],m=s[6],_=s[1],y=s[4],M=s[7],S=s[2],b=s[5],v=s[8];return r[0]=o*g+a*_+l*S,r[3]=o*p+a*y+l*b,r[6]=o*m+a*M+l*v,r[1]=c*g+h*_+u*S,r[4]=c*p+h*y+u*b,r[7]=c*m+h*M+u*v,r[2]=f*g+d*_+x*S,r[5]=f*p+d*y+x*b,r[8]=f*m+d*M+x*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,x=e*u+n*f+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=u*g,t[1]=(s*c-h*n)*g,t[2]=(a*n-s*o)*g,t[3]=f*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=d*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ea("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ef.makeScale(t,e)),this}rotate(t){return Ea("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ef.makeRotation(-t)),this}translate(t,e){return Ea("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ef.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ud.prototype.isMatrix3=!0;var Se=ud,ef=new Se,S0=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),b0=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function S1(){let i={enabled:!0,workingColorSpace:Ia,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ve&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ve&&(s.r=go(s.r),s.g=go(s.g),s.b=go(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ds?Pa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ia]:{primaries:t,whitePoint:n,transfer:Pa,toXYZ:S0,fromXYZ:b0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:n,transfer:Ve,toXYZ:S0,fromXYZ:b0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),i}var Fe=S1();function Ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function go(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Kr,zc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Kr===void 0&&(Kr=La("canvas")),Kr.width=t.width,Kr.height=t.height;let s=Kr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Kr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=La("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ts(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ts(e[n]/255)*255):e[n]=Ts(e[n]);return{data:e,width:t.width,height:t.height}}else return me("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},b1=0,Mo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:b1++}),this.uuid=Ns(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nf(s[o].image)):r.push(nf(s[o]))}else r=nf(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function nf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(me("Texture: Unable to serialize Texture."),{})}var E1=0,sf=new R,Kn=class i extends rs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=si,s=si,r=Jn,o=Ps,a=Yi,l=li,c=i.DEFAULT_ANISOTROPY,h=Ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=Ns(),this.name="",this.source=new Mo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sf).x}get height(){return this.source.getSize(sf).y}get depth(){return this.source.getSize(sf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){me(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){me(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ri:t.x=t.x-Math.floor(t.x);break;case si:t.x=t.x<0?0:1;break;case Oc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ri:t.y=t.y-Math.floor(t.y);break;case si:t.y=t.y<0?0:1;break;case Oc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Kn.DEFAULT_IMAGE=null;Kn.DEFAULT_MAPPING=Gf;Kn.DEFAULT_ANISOTROPY=1;var fd=class fd{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],x=l[9],g=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(x+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(d+1)/2,S=(m+1)/2,b=(h+f)/4,v=(u+g)/4,T=(x+p)/4;return y>M&&y>S?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=b/n,r=v/n):M>S?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=T/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=v/r,s=T/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-x)*(p-x)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-x)/_,this.y=(u-g)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this.z=Ne(this.z,t.z,e.z),this.w=Ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this.z=Ne(this.z,t,e),this.w=Ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};fd.prototype.isVector4=!0;var rn=fd,kc=class extends rs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new rn(0,0,t,e),this.scissorTest=!1,this.viewport=new rn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Kn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Jn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Mo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends kc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Na=class extends Kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gc=class extends Kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var fh=class fh{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,x,g,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,x,g,p)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,x,g,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=x,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fh().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Qr.setFromMatrixColumn(t,0).length(),r=1/Qr.setFromMatrixColumn(t,1).length(),o=1/Qr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,x=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+x*c,e[5]=f-g*c,e[9]=-a*l,e[2]=g-f*c,e[6]=x+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,x=c*h,g=c*u;e[0]=f+g*a,e[4]=x*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-x,e[6]=g+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,x=c*h,g=c*u;e[0]=f-g*a,e[4]=-o*u,e[8]=x+d*a,e[1]=d+x*a,e[5]=o*h,e[9]=g-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,x=a*h,g=a*u;e[0]=l*h,e[4]=x*c-d,e[8]=f*c+g,e[1]=l*u,e[5]=g*c+f,e[9]=d*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,x=a*l,g=a*c;e[0]=l*h,e[4]=g-f*u,e[8]=x*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+x,e[10]=f-g*u}else if(t.order==="XZY"){let f=o*l,d=o*c,x=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+g,e[5]=o*h,e[9]=d*u-x,e[2]=x*u-d,e[6]=a*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(T1,t,w1)}lookAt(t,e,n){let s=this.elements;return pi.subVectors(t,e),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),qs.crossVectors(n,pi),qs.lengthSq()===0&&(Math.abs(n.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),qs.crossVectors(n,pi)),qs.normalize(),jl.crossVectors(pi,qs),s[0]=qs.x,s[4]=jl.x,s[8]=pi.x,s[1]=qs.y,s[5]=jl.y,s[9]=pi.y,s[2]=qs.z,s[6]=jl.z,s[10]=pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],x=n[2],g=n[6],p=n[10],m=n[14],_=n[3],y=n[7],M=n[11],S=n[15],b=s[0],v=s[4],T=s[8],N=s[12],I=s[1],U=s[5],X=s[9],nt=s[13],G=s[2],W=s[6],tt=s[10],k=s[14],ot=s[3],j=s[7],rt=s[11],gt=s[15];return r[0]=o*b+a*I+l*G+c*ot,r[4]=o*v+a*U+l*W+c*j,r[8]=o*T+a*X+l*tt+c*rt,r[12]=o*N+a*nt+l*k+c*gt,r[1]=h*b+u*I+f*G+d*ot,r[5]=h*v+u*U+f*W+d*j,r[9]=h*T+u*X+f*tt+d*rt,r[13]=h*N+u*nt+f*k+d*gt,r[2]=x*b+g*I+p*G+m*ot,r[6]=x*v+g*U+p*W+m*j,r[10]=x*T+g*X+p*tt+m*rt,r[14]=x*N+g*nt+p*k+m*gt,r[3]=_*b+y*I+M*G+S*ot,r[7]=_*v+y*U+M*W+S*j,r[11]=_*T+y*X+M*tt+S*rt,r[15]=_*N+y*nt+M*k+S*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],x=t[3],g=t[7],p=t[11],m=t[15],_=l*d-c*f,y=a*d-c*u,M=a*f-l*u,S=o*d-c*h,b=o*f-l*h,v=o*u-a*h;return e*(g*_-p*y+m*M)-n*(x*_-p*S+m*b)+s*(x*y-g*S+m*v)-r*(x*M-g*b+p*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],x=t[12],g=t[13],p=t[14],m=t[15],_=e*a-n*o,y=e*l-s*o,M=e*c-r*o,S=n*l-s*a,b=n*c-r*a,v=s*c-r*l,T=h*g-u*x,N=h*p-f*x,I=h*m-d*x,U=u*p-f*g,X=u*m-d*g,nt=f*m-d*p,G=_*nt-y*X+M*U+S*I-b*N+v*T;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/G;return t[0]=(a*nt-l*X+c*U)*W,t[1]=(s*X-n*nt-r*U)*W,t[2]=(g*v-p*b+m*S)*W,t[3]=(f*b-u*v-d*S)*W,t[4]=(l*I-o*nt-c*N)*W,t[5]=(e*nt-s*I+r*N)*W,t[6]=(p*M-x*v-m*y)*W,t[7]=(h*v-f*M+d*y)*W,t[8]=(o*X-a*I+c*T)*W,t[9]=(n*I-e*X-r*T)*W,t[10]=(x*b-g*M+m*_)*W,t[11]=(u*M-h*b-d*_)*W,t[12]=(a*N-o*U-l*T)*W,t[13]=(e*U-n*N+s*T)*W,t[14]=(g*y-x*S-p*_)*W,t[15]=(h*S-u*y+f*_)*W,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,x=r*u,g=o*h,p=o*u,m=a*u,_=l*c,y=l*h,M=l*u,S=n.x,b=n.y,v=n.z;return s[0]=(1-(g+m))*S,s[1]=(d+M)*S,s[2]=(x-y)*S,s[3]=0,s[4]=(d-M)*b,s[5]=(1-(f+m))*b,s[6]=(p+_)*b,s[7]=0,s[8]=(x+y)*v,s[9]=(p-_)*v,s[10]=(1-(f+g))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Qr.set(s[0],s[1],s[2]).length(),a=Qr.set(s[4],s[5],s[6]).length(),l=Qr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ki.copy(this);let c=1/o,h=1/a,u=1/l;return ki.elements[0]*=c,ki.elements[1]*=c,ki.elements[2]*=c,ki.elements[4]*=h,ki.elements[5]*=h,ki.elements[6]*=h,ki.elements[8]*=u,ki.elements[9]*=u,ki.elements[10]*=u,e.setFromRotationMatrix(ki),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=wi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),x,g;if(l)x=r/(o-r),g=o*r/(o-r);else if(a===wi)x=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===yo)x=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=wi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),x,g;if(l)x=1/(o-r),g=o/(o-r);else if(a===wi)x=-2/(o-r),g=-(o+r)/(o-r);else if(a===yo)x=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};fh.prototype.isMatrix4=!0;var ce=fh,Qr=new R,ki=new ce,T1=new R(0,0,0),w1=new R(1,1,1),qs=new R,jl=new R,pi=new R,E0=new ce,T0=new tn,oi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:me("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return E0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(E0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return T0.setFromEuler(this),this.setFromQuaternion(T0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var Fa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},R1=0,w0=new R,jr=new tn,_s=new ce,tc=new R,da=new R,A1=new R,C1=new tn,R0=new R(1,0,0),A0=new R(0,1,0),C0=new R(0,0,1),I0={type:"added"},I1={type:"removed"},to={type:"childadded",child:null},rf={type:"childremoved",child:null},Xe=class i extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:R1++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new R,e=new oi,n=new tn,s=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new Se}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return jr.setFromAxisAngle(t,e),this.quaternion.multiply(jr),this}rotateOnWorldAxis(t,e){return jr.setFromAxisAngle(t,e),this.quaternion.premultiply(jr),this}rotateX(t){return this.rotateOnAxis(R0,t)}rotateY(t){return this.rotateOnAxis(A0,t)}rotateZ(t){return this.rotateOnAxis(C0,t)}translateOnAxis(t,e){return w0.copy(t).applyQuaternion(this.quaternion),this.position.add(w0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(R0,t)}translateY(t){return this.translateOnAxis(A0,t)}translateZ(t){return this.translateOnAxis(C0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_s.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?tc.copy(t):tc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_s.lookAt(da,tc,this.up):_s.lookAt(tc,da,this.up),this.quaternion.setFromRotationMatrix(_s),s&&(_s.extractRotation(s.matrixWorld),jr.setFromRotationMatrix(_s),this.quaternion.premultiply(jr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(I0),to.child=t,this.dispatchEvent(to),to.child=null):Me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(I1),rf.child=t,this.dispatchEvent(rf),rf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_s.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_s.multiply(t.parent.matrixWorld)),t.applyMatrix4(_s),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(I0),to.child=t,this.dispatchEvent(to),to.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,t,A1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,C1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Xe.DEFAULT_UP=new R(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ae=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},P1={type:"move"},So=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let p=e.getJointPose(g,n),m=this._getHandJoint(c,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,x=.005;c.inputState.pinching&&f>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(P1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},zp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ys={h:0,s:0,l:0},ec={h:0,s:0,l:0};function of(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ue=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Fe.workingColorSpace){if(t=td(t,1),e=Ne(e,0,1),n=Ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=of(o,r,t+1/3),this.g=of(o,r,t),this.b=of(o,r,t-1/3)}return Fe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ke){function n(r){r!==void 0&&parseFloat(r)<1&&me("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:me("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);me("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){let n=zp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):me("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}copyLinearToSRGB(t){return this.r=go(t.r),this.g=go(t.g),this.b=go(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return Fe.workingToColorSpace(Gn.copy(this),t),Math.round(Ne(Gn.r*255,0,255))*65536+Math.round(Ne(Gn.g*255,0,255))*256+Math.round(Ne(Gn.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Fe.workingColorSpace){Fe.workingToColorSpace(Gn.copy(this),e);let n=Gn.r,s=Gn.g,r=Gn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Fe.workingColorSpace){return Fe.workingToColorSpace(Gn.copy(this),e),t.r=Gn.r,t.g=Gn.g,t.b=Gn.b,t}getStyle(t=Ke){Fe.workingToColorSpace(Gn.copy(this),t);let e=Gn.r,n=Gn.g,s=Gn.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ys),this.setHSL(Ys.h+t,Ys.s+e,Ys.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ys),t.getHSL(ec);let n=wa(Ys.h,ec.h,e),s=wa(Ys.s,ec.s,e),r=wa(Ys.l,ec.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new ue;ue.NAMES=zp;var Sr=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gi=new R,vs=new R,af=new R,Ms=new R,eo=new R,no=new R,P0=new R,lf=new R,cf=new R,hf=new R,uf=new rn,ff=new rn,df=new rn,Es=class i{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Gi.subVectors(t,e),s.cross(Gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Gi.subVectors(s,e),vs.subVectors(n,e),af.subVectors(t,e);let o=Gi.dot(Gi),a=Gi.dot(vs),l=Gi.dot(af),c=vs.dot(vs),h=vs.dot(af),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,x=(o*h-a*l)*f;return r.set(1-d-x,x,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ms)===null?!1:Ms.x>=0&&Ms.y>=0&&Ms.x+Ms.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ms)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ms.x),l.addScaledVector(o,Ms.y),l.addScaledVector(a,Ms.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return uf.setScalar(0),ff.setScalar(0),df.setScalar(0),uf.fromBufferAttribute(t,e),ff.fromBufferAttribute(t,n),df.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(uf,r.x),o.addScaledVector(ff,r.y),o.addScaledVector(df,r.z),o}static isFrontFacing(t,e,n,s){return Gi.subVectors(n,e),vs.subVectors(t,e),Gi.cross(vs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gi.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),Gi.cross(vs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;eo.subVectors(s,n),no.subVectors(r,n),lf.subVectors(t,n);let l=eo.dot(lf),c=no.dot(lf);if(l<=0&&c<=0)return e.copy(n);cf.subVectors(t,s);let h=eo.dot(cf),u=no.dot(cf);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(eo,o);hf.subVectors(t,r);let d=eo.dot(hf),x=no.dot(hf);if(x>=0&&d<=x)return e.copy(r);let g=d*c-l*x;if(g<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(n).addScaledVector(no,a);let p=h*x-d*u;if(p<=0&&u-h>=0&&d-x>=0)return P0.subVectors(r,s),a=(u-h)/(u-h+(d-x)),e.copy(s).addScaledVector(P0,a);let m=1/(p+g+f);return o=g*m,a=f*m,e.copy(n).addScaledVector(eo,o).addScaledVector(no,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ai=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Vi):Vi.fromBufferAttribute(r,o),Vi.applyMatrix4(t.matrixWorld),this.expandByPoint(Vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),nc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),nc.copy(n.boundingBox)),nc.applyMatrix4(t.matrixWorld),this.union(nc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vi),Vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(pa),ic.subVectors(this.max,pa),io.subVectors(t.a,pa),so.subVectors(t.b,pa),ro.subVectors(t.c,pa),Zs.subVectors(so,io),$s.subVectors(ro,so),yr.subVectors(io,ro);let e=[0,-Zs.z,Zs.y,0,-$s.z,$s.y,0,-yr.z,yr.y,Zs.z,0,-Zs.x,$s.z,0,-$s.x,yr.z,0,-yr.x,-Zs.y,Zs.x,0,-$s.y,$s.x,0,-yr.y,yr.x,0];return!pf(e,io,so,ro,ic)||(e=[1,0,0,0,1,0,0,0,1],!pf(e,io,so,ro,ic))?!1:(sc.crossVectors(Zs,$s),e=[sc.x,sc.y,sc.z],pf(e,io,so,ro,ic))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ss),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ss=[new R,new R,new R,new R,new R,new R,new R,new R],Vi=new R,nc=new Ai,io=new R,so=new R,ro=new R,Zs=new R,$s=new R,yr=new R,pa=new R,ic=new R,sc=new R,_r=new R;function pf(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){_r.fromArray(i,r);let a=s.x*Math.abs(_r.x)+s.y*Math.abs(_r.y)+s.z*Math.abs(_r.z),l=t.dot(_r),c=e.dot(_r),h=n.dot(_r);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var yn=new R,rc=new bt,L1=0,Ue=class extends rs{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:L1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qf,this.updateRanges=[],this.gpuType=Li,this.version=0,this._normalizationScale=t!==void 0?tu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)rc.fromBufferAttribute(this,e),rc.applyMatrix3(t),this.setXY(e,rc.x,rc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix3(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):nd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):id(t,this.array)}};var Ua=class extends Ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ba=class extends Ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Wt=class extends Ue{constructor(t,e,n){super(new Float32Array(t),e,n)}},D1=new Ai,ma=new R,mf=new R,os=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):D1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ma.subVectors(t,this.center);let e=ma.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ma,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ma.copy(t.center).add(mf)),this.expandByPoint(ma.copy(t.center).sub(mf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},N1=0,Ti=new ce,gf=new Xe,oo=new R,mi=new Ai,ga=new Ai,In=new R,fe=class i extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:N1++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(r1(t)?Ba:Ua)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ti.makeRotationFromQuaternion(t),this.applyMatrix4(Ti),this}rotateX(t){return Ti.makeRotationX(t),this.applyMatrix4(Ti),this}rotateY(t){return Ti.makeRotationY(t),this.applyMatrix4(Ti),this}rotateZ(t){return Ti.makeRotationZ(t),this.applyMatrix4(Ti),this}translate(t,e,n){return Ti.makeTranslation(t,e,n),this.applyMatrix4(Ti),this}scale(t,e,n){return Ti.makeScale(t,e,n),this.applyMatrix4(Ti),this}lookAt(t){return gf.lookAt(t),gf.updateMatrix(),this.applyMatrix4(gf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oo).negate(),this.translate(oo.x,oo.y,oo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&me("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];mi.setFromBufferAttribute(r),this.morphTargetsRelative?(In.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(In),In.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(In)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let n=this.boundingSphere.center;if(mi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ga.setFromBufferAttribute(a),this.morphTargetsRelative?(In.addVectors(mi.min,ga.min),mi.expandByPoint(In),In.addVectors(mi.max,ga.max),mi.expandByPoint(In)):(mi.expandByPoint(ga.min),mi.expandByPoint(ga.max))}mi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)In.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(In));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)In.fromBufferAttribute(a,c),l&&(oo.fromBufferAttribute(t,c),In.add(oo)),s=Math.max(s,n.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ue(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)a[N]=new R,l[N]=new R;let h=new R,u=new R,f=new R,d=new bt,x=new bt,g=new bt,p=new R,m=new R;function _(N,I,U){c[N]=c[I]=c[U]=1,h.fromBufferAttribute(n,N),u.fromBufferAttribute(n,I),f.fromBufferAttribute(n,U),d.fromBufferAttribute(r,N),x.fromBufferAttribute(r,I),g.fromBufferAttribute(r,U),u.sub(h),f.sub(h),x.sub(d),g.sub(d);let X=1/(x.x*g.y-g.x*x.y);isFinite(X)&&(p.copy(u).multiplyScalar(g.y).addScaledVector(f,-x.y).multiplyScalar(X),m.copy(f).multiplyScalar(x.x).addScaledVector(u,-g.x).multiplyScalar(X),a[N].add(p),a[I].add(p),a[U].add(p),l[N].add(m),l[I].add(m),l[U].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let N=0,I=y.length;N<I;++N){let U=y[N],X=U.start,nt=U.count;for(let G=X,W=X+nt;G<W;G+=3)_(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let M=new R,S=new R,b=new R,v=new R;function T(N){b.fromBufferAttribute(s,N),v.copy(b);let I=a[N];M.copy(I),M.sub(b.multiplyScalar(b.dot(I))).normalize(),S.crossVectors(v,I);let X=S.dot(l[N])<0?-1:1;o.setXYZW(N,M.x,M.y,M.z,X)}for(let N=0,I=n.count;N<I;++N)c[N]&&T(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new R,r=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let f=0,d=t.count;f<d;f+=3){let x=t.getX(f+0),g=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)In.fromBufferAttribute(t,e),In.normalize(),t.setXYZ(e,In.x,In.y,In.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,x=0;for(let g=0,p=l.length;g<p;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*h;for(let m=0;m<h;m++)f[x++]=c[d++]}return new Ue(f,h,u)}if(this.index===null)return me("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Qf,this.updateRanges=[],this.version=0,this.uuid=Ns()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=L0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=L0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function L0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ns()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var $n=new R,bo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?tu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.applyMatrix4(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.applyNormalMatrix(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.transformDirection(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Da("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ue(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Da("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):nd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):id(t,this.data.array)}},xf=new R,F1=new R,U1=new Se,gi=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=xf.subVectors(n,e).cross(F1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(xf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||U1.getNormalMatrix(t),s=this.coplanarPoint(xf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},B1=0,Ci=class extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:B1++}),this.uuid=Ns(),this.name="",this.type="Material",this.blending=Fo,this.side=ir,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kf,this.blendDst=Cr,this.blendEquation=Ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=xo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ip,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ic,this.stencilZFail=Ic,this.stencilZPass=Ic,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){me(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){me(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ue().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new gi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Rs=class extends Ci{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ao,xa=new R,lo=new R,co=new R,ho=new bt,ya=new bt,kp=new ce,oc=new R,_a=new R,ac=new R,D0=new bt,yf=new bt,N0=new bt,Ks=class extends Xe{constructor(t=new Rs){if(super(),this.isSprite=!0,this.type="Sprite",ao===void 0){ao=new fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Oa(e,5);ao.setIndex([0,1,2,0,2,3]),ao.setAttribute("position",new bo(n,3,0,!1)),ao.setAttribute("uv",new bo(n,2,3,!1))}this.geometry=ao,this.material=t,this.center=new bt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Me('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),lo.setFromMatrixScale(this.matrixWorld),kp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),co.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&lo.multiplyScalar(-co.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;lc(oc.set(-.5,-.5,0),co,o,lo,s,r),lc(_a.set(.5,-.5,0),co,o,lo,s,r),lc(ac.set(.5,.5,0),co,o,lo,s,r),D0.set(0,0),yf.set(1,0),N0.set(1,1);let a=t.ray.intersectTriangle(oc,_a,ac,!1,xa);if(a===null&&(lc(_a.set(-.5,.5,0),co,o,lo,s,r),yf.set(0,1),a=t.ray.intersectTriangle(oc,ac,_a,!1,xa),a===null))return;let l=t.ray.origin.distanceTo(xa);l<t.near||l>t.far||e.push({distance:l,point:xa.clone(),uv:Es.getInterpolation(xa,oc,_a,ac,D0,yf,N0,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function lc(i,t,e,n,s,r){ho.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ya.x=r*ho.x-s*ho.y,ya.y=s*ho.x+r*ho.y):ya.copy(ho),i.copy(t),i.x+=ya.x,i.y+=ya.y,i.applyMatrix4(kp)}var bs=new R,_f=new R,cc=new R,hc=new R,Eo=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bs.copy(this.origin).addScaledVector(this.direction,e),bs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_f.copy(t).add(e).multiplyScalar(.5),cc.copy(e).sub(t).normalize(),hc.copy(this.origin).sub(_f);let r=t.distanceTo(e)*.5,o=-this.direction.dot(cc),a=hc.dot(this.direction),l=-hc.dot(cc),c=hc.lengthSq(),h=Math.abs(1-o*o),u,f,d,x;if(h>0)if(u=o*l-a,f=o*a-l,x=r*h,u>=0)if(f>=-x)if(f<=x){let g=1/h;u*=g,f*=g,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-x?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=x?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(_f).addScaledVector(cc,f),d}intersectSphere(t,e){if(t.radius<0)return null;bs.subVectors(t.center,this.origin);let n=bs.dot(this.direction),s=bs.dot(bs)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bs)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,x=e.x-o.x,g=e.y-o.y,p=e.z-o.z,m=n.x-o.x,_=n.y-o.y,y=n.z-o.z,M=Math.abs(l),S=Math.abs(c),b=Math.abs(h),v,T,N,I,U,X,nt,G,W,tt,k,ot;if(M>=S&&M>=b?(N=l,X=u,W=x,ot=m,l>=0?(v=c,T=h,I=f,U=d,nt=g,G=p,tt=_,k=y):(v=h,T=c,I=d,U=f,nt=p,G=g,tt=y,k=_)):S>=b?(N=c,X=f,W=g,ot=_,c>=0?(v=h,T=l,I=d,U=u,nt=p,G=x,tt=y,k=m):(v=l,T=h,I=u,U=d,nt=x,G=p,tt=m,k=y)):(N=h,X=d,W=p,ot=y,h>=0?(v=l,T=c,I=u,U=f,nt=x,G=g,tt=m,k=_):(v=c,T=l,I=f,U=u,nt=g,G=x,tt=_,k=m)),N===0)return null;let j=v/N,rt=T/N,gt=1/N,Gt=I-j*X,Jt=U-rt*X,ut=nt-j*W,Dt=G-rt*W,It=tt-j*ot,Mt=k-rt*ot,J=It*Dt-Mt*ut,ft=Gt*Mt-Jt*It,Ot=ut*Jt-Dt*Gt;if(s){if(J<0||ft<0||Ot<0)return null}else if((J<0||ft<0||Ot<0)&&(J>0||ft>0||Ot>0))return null;let St=J+ft+Ot;if(St===0)return null;let Ht=gt*(J*X+ft*W+Ot*ot);return(St>0?Ht<0:Ht>0)?null:this.at(Ht/St,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qe=class extends Ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},F0=new ce,vr=new Eo,uc=new os,U0=new R,fc=new R,dc=new R,pc=new R,vf=new R,mc=new R,B0=new R,gc=new R,Xt=class extends Xe{constructor(t=new fe,e=new qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){mc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(vf.fromBufferAttribute(u,t),o?mc.addScaledVector(vf,h):mc.addScaledVector(vf.sub(e),h))}e.add(mc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uc.copy(n.boundingSphere),uc.applyMatrix4(r),vr.copy(t.ray).recast(t.near),!(uc.containsPoint(vr.origin)===!1&&(vr.intersectSphere(uc,U0)===null||vr.origin.distanceToSquared(U0)>(t.far-t.near)**2))&&(F0.copy(r).invert(),vr.copy(t.ray).applyMatrix4(F0),!(n.boundingBox!==null&&vr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=f.length;x<g;x++){let p=f[x],m=o[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,S=y;M<S;M+=3){let b=a.getX(M),v=a.getX(M+1),T=a.getX(M+2);s=xc(this,m,t,n,c,h,u,b,v,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let p=x,m=g;p<m;p+=3){let _=a.getX(p),y=a.getX(p+1),M=a.getX(p+2);s=xc(this,o,t,n,c,h,u,_,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,g=f.length;x<g;x++){let p=f[x],m=o[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,S=y;M<S;M+=3){let b=M,v=M+1,T=M+2;s=xc(this,m,t,n,c,h,u,b,v,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let p=x,m=g;p<m;p+=3){let _=p,y=p+1,M=p+2;s=xc(this,o,t,n,c,h,u,_,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function O1(i,t,e,n,s,r,o,a){let l;if(t.side===xn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ir,a),l===null)return null;gc.copy(a),gc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(gc);return c<e.near||c>e.far?null:{distance:c,point:gc.clone(),object:i}}function xc(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,fc),i.getVertexPosition(l,dc),i.getVertexPosition(c,pc);let h=O1(i,t,e,n,fc,dc,pc,B0);if(h){let u=new R;Es.getBarycoord(B0,fc,dc,pc,u),s&&(h.uv=Es.getInterpolatedAttribute(s,a,l,c,u,new bt)),r&&(h.uv1=Es.getInterpolatedAttribute(r,a,l,c,u,new bt)),o&&(h.normal=Es.getInterpolatedAttribute(o,a,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new R,materialIndex:0};Es.getNormal(fc,dc,pc,f.normal),h.face=f,h.barycoord=u}return h}var Ha=class extends Kn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Pn,h=Pn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var To=class extends Ue{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},uo=new ce,O0=new ce,yc=[],H0=new Ai,H1=new ce,va=new Xt,Ma=new os,za=class extends Xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new To(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,H1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,uo),H0.copy(t.boundingBox).applyMatrix4(uo),this.boundingBox.union(H0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new os),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,uo),Ma.copy(t.boundingSphere).applyMatrix4(uo),this.boundingSphere.union(Ma)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(va.geometry=this.geometry,va.material=this.material,va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(n),t.ray.intersectsSphere(Ma)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,uo),O0.multiplyMatrices(n,uo),va.matrixWorld=O0,va.raycast(t,yc);for(let o=0,a=yc.length;o<a;o++){let l=yc[o];l.instanceId=r,l.object=this,e.push(l)}yc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new To(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ha(new Float32Array(s*this.count),s,this.count,vh,Li));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Mr=new os,z1=new bt(.5,.5),_c=new R,Qs=class{constructor(t=new gi,e=new gi,n=new gi,s=new gi,r=new gi,o=new gi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],x=r[8],g=r[9],p=r[10],m=r[11],_=r[12],y=r[13],M=r[14],S=r[15];if(s[0].setComponents(c-o,d-h,m-x,S-_).normalize(),s[1].setComponents(c+o,d+h,m+x,S+_).normalize(),s[2].setComponents(c+a,d+u,m+g,S+y).normalize(),s[3].setComponents(c-a,d-u,m-g,S-y).normalize(),n)s[4].setComponents(l,f,p,M).normalize(),s[5].setComponents(c-l,d-f,m-p,S-M).normalize();else if(s[4].setComponents(c-l,d-f,m-p,S-M).normalize(),e===wi)s[5].setComponents(c+l,d+f,m+p,S+M).normalize();else if(e===yo)s[5].setComponents(l,f,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mr)}intersectsSprite(t){Mr.center.set(0,0,0);let e=z1.distanceTo(t.center);return Mr.radius=.7071067811865476+e,Mr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(_c.x=s.normal.x>0?t.max.x:t.min.x,_c.y=s.normal.y>0?t.max.y:t.min.y,_c.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_c)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},z0=new ce,Vc=class i{constructor(){this.coordinateSystem=wi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];z0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qs),n[s].setFromProjectionMatrix(z0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Qs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var wo=class extends Ci{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Wc=new R,Xc=new R,k0=new ce,Sa=new Eo,vc=new os,Mf=new R,G0=new R,qc=class extends Xe{constructor(t=new fe,e=new wo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Wc.fromBufferAttribute(e,s-1),Xc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Wc.distanceTo(Xc);t.setAttribute("lineDistance",new Wt(n,1))}else me("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vc.copy(n.boundingSphere),vc.applyMatrix4(s),vc.radius+=r,t.ray.intersectsSphere(vc)===!1)return;k0.copy(s).invert(),Sa.copy(t.ray).applyMatrix4(k0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let g=d,p=x-1;g<p;g+=c){let m=h.getX(g),_=h.getX(g+1),y=Mc(this,t,Sa,l,m,_,g);y&&e.push(y)}if(this.isLineLoop){let g=h.getX(x-1),p=h.getX(d),m=Mc(this,t,Sa,l,g,p,x-1);m&&e.push(m)}}else{let d=Math.max(0,o.start),x=Math.min(f.count,o.start+o.count);for(let g=d,p=x-1;g<p;g+=c){let m=Mc(this,t,Sa,l,g,g+1,g);m&&e.push(m)}if(this.isLineLoop){let g=Mc(this,t,Sa,l,x-1,d,x-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Mc(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Wc.fromBufferAttribute(a,s),Xc.fromBufferAttribute(a,r),e.distanceSqToSegment(Wc,Xc,Mf,G0)>n)return;Mf.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Mf);if(!(c<t.near||c>t.far))return{distance:c,point:G0.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var V0=new R,W0=new R,ka=class extends qc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)V0.fromBufferAttribute(e,s),W0.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+V0.distanceTo(W0);t.setAttribute("lineDistance",new Wt(n,1))}else me("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var br=class extends Ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},X0=new ce,If=new Eo,Sc=new os,bc=new R,Ro=class extends Xe{constructor(t=new fe,e=new br){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sc.copy(n.boundingSphere),Sc.applyMatrix4(s),Sc.radius+=r,t.ray.intersectsSphere(Sc)===!1)return;X0.copy(s).invert(),If.copy(t.ray).applyMatrix4(X0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let x=f,g=d;x<g;x++){let p=c.getX(x);bc.fromBufferAttribute(u,p),q0(bc,p,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let x=f,g=d;x<g;x++)bc.fromBufferAttribute(u,x),q0(bc,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function q0(i,t,e,n,s,r,o){let a=If.distanceSqToPoint(i);if(a<e){let l=new R;If.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ga=class extends Kn{constructor(t=[],e=Pr,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Un=class extends Kn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var As=class extends Kn{constructor(t,e,n=qi,s,r,o,a=Pn,l=Pn,c,h=ws,u=1){if(h!==ws&&h!==Ls)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Mo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Va=class extends As{constructor(t,e=qi,n=Pr,s,r,o=Pn,a=Pn,l,c=ws){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wa=class extends Kn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Re=class i extends fe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2));function x(g,p,m,_,y,M,S,b,v,T,N){let I=M/v,U=S/T,X=M/2,nt=S/2,G=b/2,W=v+1,tt=T+1,k=0,ot=0,j=new R;for(let rt=0;rt<tt;rt++){let gt=rt*U-nt;for(let Gt=0;Gt<W;Gt++){let Jt=Gt*I-X;j[g]=Jt*_,j[p]=gt*y,j[m]=G,c.push(j.x,j.y,j.z),j[g]=0,j[p]=0,j[m]=b>0?1:-1,h.push(j.x,j.y,j.z),u.push(Gt/v),u.push(1-rt/T),k+=1}}for(let rt=0;rt<T;rt++)for(let gt=0;gt<v;gt++){let Gt=f+gt+W*rt,Jt=f+gt+W*(rt+1),ut=f+(gt+1)+W*(rt+1),Dt=f+(gt+1)+W*rt;l.push(Gt,Jt,Dt),l.push(Jt,ut,Dt),ot+=6}a.addGroup(d,ot,N),d+=ot,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},xi=class i extends fe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,x=n*2+r,g=s+1,p=new R,m=new R;for(let _=0;_<=x;_++){let y=0,M=0,S=0,b=0;if(_<=n){let N=_/n,I=N*Math.PI/2;M=-h-t*Math.cos(I),S=t*Math.sin(I),b=-t*Math.cos(I),y=N*u}else if(_<=n+r){let N=(_-n)/r;M=-h+N*e,S=t,b=0,y=u+N*f}else{let N=(_-n-r)/n,I=N*Math.PI/2;M=h+t*Math.sin(I),S=t*Math.cos(I),b=t*Math.sin(I),y=u+f+N*u}let v=Math.max(0,Math.min(1,y/d)),T=0;_===0?T=.5/s:_===x&&(T=-.5/s);for(let N=0;N<=s;N++){let I=N/s,U=I*Math.PI*2,X=Math.sin(U),nt=Math.cos(U);m.x=-S*nt,m.y=M,m.z=S*X,a.push(m.x,m.y,m.z),p.set(-S*nt,b,S*X),p.normalize(),l.push(p.x,p.y,p.z),c.push(I+T,v)}if(_>0){let N=(_-1)*g;for(let I=0;I<s;I++){let U=N+I,X=N+I+1,nt=_*g+I,G=_*g+I+1;o.push(U,X,nt),o.push(X,G,nt)}}}this.setIndex(o),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},fn=class i extends fe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new R,h=new bt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(a,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xe=class i extends fe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],x=0,g=[],p=n/2,m=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(d,2));function _(){let M=new R,S=new R,b=0,v=(e-t)/n;for(let T=0;T<=r;T++){let N=[],I=T/r,U=I*(e-t)+t;for(let X=0;X<=s;X++){let nt=X/s,G=nt*l+a,W=Math.sin(G),tt=Math.cos(G);S.x=U*W,S.y=-I*n+p,S.z=U*tt,u.push(S.x,S.y,S.z),M.set(W,v,tt).normalize(),f.push(M.x,M.y,M.z),d.push(nt,1-I),N.push(x++)}g.push(N)}for(let T=0;T<s;T++)for(let N=0;N<r;N++){let I=g[N][T],U=g[N+1][T],X=g[N+1][T+1],nt=g[N][T+1];(t>0||N!==0)&&(h.push(I,U,nt),b+=3),(e>0||N!==r-1)&&(h.push(U,X,nt),b+=3)}c.addGroup(m,b,0),m+=b}function y(M){let S=x,b=new bt,v=new R,T=0,N=M===!0?t:e,I=M===!0?1:-1;for(let X=1;X<=s;X++)u.push(0,p*I,0),f.push(0,I,0),d.push(.5,.5),x++;let U=x;for(let X=0;X<=s;X++){let G=X/s*l+a,W=Math.cos(G),tt=Math.sin(G);v.x=N*tt,v.y=p*I,v.z=N*W,u.push(v.x,v.y,v.z),f.push(0,I,0),b.x=W*.5+.5,b.y=tt*.5*I+.5,d.push(b.x,b.y),x++}for(let X=0;X<s;X++){let nt=S+X,G=U+X;M===!0?h.push(G,G+1,nt):h.push(G+1,G,nt),T+=3}c.addGroup(m,T,M===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},as=class i extends xe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yc=class i extends fe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new R,M=new R,S=new R;for(let b=0;b<e.length;b+=3)d(e[b+0],y),d(e[b+1],M),d(e[b+2],S),l(y,M,S,_)}function l(_,y,M,S){let b=S+1,v=[];for(let T=0;T<=b;T++){v[T]=[];let N=_.clone().lerp(M,T/b),I=y.clone().lerp(M,T/b),U=b-T;for(let X=0;X<=U;X++)X===0&&T===b?v[T][X]=N:v[T][X]=N.clone().lerp(I,X/U)}for(let T=0;T<b;T++)for(let N=0;N<2*(b-T)-1;N++){let I=Math.floor(N/2);N%2===0?(f(v[T][I+1]),f(v[T+1][I]),f(v[T][I])):(f(v[T][I+1]),f(v[T+1][I+1]),f(v[T+1][I]))}}function c(_){let y=new R;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(_),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){let _=new R;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let M=p(_)/2/Math.PI+.5,S=m(_)/Math.PI+.5;o.push(M,1-S)}x(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],M=o[_+2],S=o[_+4],b=Math.max(y,M,S),v=Math.min(y,M,S);b>.9&&v<.1&&(y<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),S<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,y){let M=_*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function x(){let _=new R,y=new R,M=new R,S=new R,b=new bt,v=new bt,T=new bt;for(let N=0,I=0;N<r.length;N+=9,I+=6){_.set(r[N+0],r[N+1],r[N+2]),y.set(r[N+3],r[N+4],r[N+5]),M.set(r[N+6],r[N+7],r[N+8]),b.set(o[I+0],o[I+1]),v.set(o[I+2],o[I+3]),T.set(o[I+4],o[I+5]),S.copy(_).add(y).add(M).divideScalar(3);let U=p(S);g(b,I+0,_,U),g(v,I+2,y,U),g(T,I+4,M,U)}}function g(_,y,M,S){S<0&&_.x===1&&(o[y]=_.x-1),M.x===0&&M.z===0&&(o[y]=S/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var yi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){me("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new bt:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new R,s=[],r=[],o=[],a=new R,l=new ce;for(let d=0;d<=t;d++){let x=d/t;s[d]=this.getTangentAt(x,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Ne(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ne(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ao=class extends yi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new bt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Zc=class extends Ao{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function sd(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Y0=new R,Z0=new R,Sf=new sd,bf=new sd,Ef=new sd,js=class extends yi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new R){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Z0.subVectors(s[0],s[1]).add(s[0]),c=Z0);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Y0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Y0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);g<1e-4&&(g=1),x<1e-4&&(x=g),p<1e-4&&(p=g),Sf.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,x,g,p),bf.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,x,g,p),Ef.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,x,g,p)}else this.curveType==="catmullrom"&&(Sf.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),bf.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ef.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Sf.calc(l),bf.calc(l),Ef.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function $0(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function k1(i,t){let e=1-i;return e*e*t}function G1(i,t){return 2*(1-i)*i*t}function V1(i,t){return i*i*t}function Ra(i,t,e,n){return k1(i,t)+G1(i,e)+V1(i,n)}function W1(i,t){let e=1-i;return e*e*e*t}function X1(i,t){let e=1-i;return 3*e*e*i*t}function q1(i,t){return 3*(1-i)*i*i*t}function Y1(i,t){return i*i*i*t}function Aa(i,t,e,n,s){return W1(i,t)+X1(i,e)+q1(i,n)+Y1(i,s)}var Xa=class extends yi{constructor(t=new bt,e=new bt,n=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Aa(t,s.x,r.x,o.x,a.x),Aa(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$c=class extends yi{constructor(t=new R,e=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new R){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Aa(t,s.x,r.x,o.x,a.x),Aa(t,s.y,r.y,o.y,a.y),Aa(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qa=class extends yi{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jc=class extends yi{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends yi{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ra(t,s.x,r.x,o.x),Ra(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Za=class extends yi{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ra(t,s.x,r.x,o.x),Ra(t,s.y,r.y,o.y),Ra(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Er=class extends yi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set($0(a,l.x,c.x,h.x,u.x),$0(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},Kc=Object.freeze({__proto__:null,ArcCurve:Zc,CatmullRomCurve3:js,CubicBezierCurve:Xa,CubicBezierCurve3:$c,EllipseCurve:Ao,LineCurve:qa,LineCurve3:Jc,QuadraticBezierCurve:Ya,QuadraticBezierCurve3:Za,SplineCurve:Er}),Qc=class extends yi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Kc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Cs=class extends Qc{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new qa(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ya(this.currentPoint.clone(),new bt(t,e),new bt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Xa(this.currentPoint.clone(),new bt(t,e),new bt(n,s),new bt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Er(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Ao(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Bn=class extends Cs{constructor(t){super(t),this.uuid=Ns(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Cs().fromJSON(s))}return this}};function Z1(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Gp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=j1(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let f=e;f<s;f+=e){let d=i[f],x=i[f+1];d<a&&(a=d),x<l&&(l=x),d>h&&(h=d),x>u&&(u=x)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return $a(r,o,e,a,l,c,0),o}function Gp(i,t,e,n,s){let r;if(s===hx(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=J0(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=J0(o/n|0,i[o],i[o+1],r);return r&&Co(r,r.next)&&(Ka(r),r=r.next),r}function Tr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Co(e,e.next)||ln(e.prev,e,e.next)===0)){if(Ka(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function $a(i,t,e,n,s,r,o){if(!i)return;!o&&r&&sx(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?J1(i,n,s,r):$1(i)){t.push(l.i,i.i,c.i),Ka(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=K1(Tr(i),t),$a(i,t,e,n,s,r,2)):o===2&&Q1(i,t,e,n,s,r):$a(Tr(i),t,e,n,s,r,1);break}}}function $1(i){let t=i.prev,e=i,n=i.next;if(ln(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=f&&x.y>=u&&x.y<=d&&ba(s,a,r,l,o,c,x.x,x.y)&&ln(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function J1(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ln(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),x=Math.min(h,u,f),g=Math.max(a,l,c),p=Math.max(h,u,f),m=Pf(d,x,t,e,n),_=Pf(g,p,t,e,n),y=i.prevZ,M=i.nextZ;for(;y&&y.z>=m&&M&&M.z<=_;){if(y.x>=d&&y.x<=g&&y.y>=x&&y.y<=p&&y!==s&&y!==o&&ba(a,h,l,u,c,f,y.x,y.y)&&ln(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=g&&M.y>=x&&M.y<=p&&M!==s&&M!==o&&ba(a,h,l,u,c,f,M.x,M.y)&&ln(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=g&&y.y>=x&&y.y<=p&&y!==s&&y!==o&&ba(a,h,l,u,c,f,y.x,y.y)&&ln(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=g&&M.y>=x&&M.y<=p&&M!==s&&M!==o&&ba(a,h,l,u,c,f,M.x,M.y)&&ln(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function K1(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Co(n,s)&&Wp(n,e,e.next,s)&&Ja(n,s)&&Ja(s,n)&&(t.push(n.i,e.i,s.i),Ka(e),Ka(e.next),e=i=s),e=e.next}while(e!==i);return Tr(e)}function Q1(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ax(o,a)){let l=Xp(o,a);o=Tr(o,o.next),l=Tr(l,l.next),$a(o,t,e,n,s,r,0),$a(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function j1(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Gp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(ox(c))}s.sort(tx);for(let r=0;r<s.length;r++)e=ex(s[r],e);return e}function tx(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function ex(i,t){let e=nx(i,t);if(!e)return t;let n=Xp(e,i);return Tr(n,n.next),Tr(e,e.next)}function nx(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Co(i,e))return e;do{if(Co(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Vp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Ja(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&ix(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function ix(i,t){return ln(i.prev,i,t.prev)<0&&ln(t.next,i,i.next)<0}function sx(i,t,e,n){let s=i;do s.z===0&&(s.z=Pf(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,rx(s)}function rx(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Pf(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ox(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Vp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ba(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Vp(i,t,e,n,s,r,o,a)}function ax(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!lx(i,t)&&(Ja(i,t)&&Ja(t,i)&&cx(i,t)&&(ln(i.prev,i,t.prev)||ln(i,t.prev,t))||Co(i,t)&&ln(i.prev,i,i.next)>0&&ln(t.prev,t,t.next)>0)}function ln(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Co(i,t){return i.x===t.x&&i.y===t.y}function Wp(i,t,e,n){let s=Tc(ln(i,t,e)),r=Tc(ln(i,t,n)),o=Tc(ln(e,n,i)),a=Tc(ln(e,n,t));return!!(s!==r&&o!==a||s===0&&Ec(i,e,t)||r===0&&Ec(i,n,t)||o===0&&Ec(e,i,n)||a===0&&Ec(e,t,n))}function Ec(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Tc(i){return i>0?1:i<0?-1:0}function lx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Wp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ja(i,t){return ln(i.prev,i,i.next)<0?ln(i,t,i.next)>=0&&ln(i,i.prev,t)>=0:ln(i,t,i.prev)<0||ln(i,i.next,t)<0}function cx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Xp(i,t){let e=Lf(i.i,i.x,i.y),n=Lf(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function J0(i,t,e,n){let s=Lf(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ka(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Lf(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Df=class{static triangulate(t,e,n=2){return Z1(t,e,n)}},Ri=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];K0(t),Q0(n,t);let o=t.length;e.forEach(K0);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Q0(n,e[l]);let a=Df.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function K0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Q0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ii=class i extends fe{constructor(t=new Bn([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Wt(s,3)),this.setAttribute("uv",new Wt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:ux,y,M=!1,S,b,v,T;if(m){y=m.getSpacedPoints(h),M=!0,f=!1;let ht=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,ht),b=new R,v=new R,T=new R}f||(p=0,d=0,x=0,g=0);let N=a.extractPoints(c),I=N.shape,U=N.holes;if(!Ri.isClockWise(I)){I=I.reverse();for(let ht=0,Tt=U.length;ht<Tt;ht++){let Et=U[ht];Ri.isClockWise(Et)&&(U[ht]=Et.reverse())}}function nt(ht){let Et=10000000000000001e-36,Pt=ht[0];for(let zt=1;zt<=ht.length;zt++){let se=zt%ht.length,qt=ht[se],Zt=qt.x-Pt.x,le=qt.y-Pt.y,F=Zt*Zt+le*le,w=Math.max(Math.abs(qt.x),Math.abs(qt.y),Math.abs(Pt.x),Math.abs(Pt.y)),H=Et*w*w;if(F<=H){ht.splice(se,1),zt--;continue}Pt=qt}}nt(I),U.forEach(nt);let G=U.length,W=I;for(let ht=0;ht<G;ht++){let Tt=U[ht];I=I.concat(Tt)}function tt(ht,Tt,Et){return Tt||Me("ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(Tt,Et)}let k=I.length;function ot(ht,Tt,Et){let Pt,zt,se,qt=ht.x-Tt.x,Zt=ht.y-Tt.y,le=Et.x-ht.x,F=Et.y-ht.y,w=qt*qt+Zt*Zt,H=qt*F-Zt*le;if(Math.abs(H)>Number.EPSILON){let q=Math.sqrt(w),Y=Math.sqrt(le*le+F*F),O=Tt.x-Zt/q,Z=Tt.y+qt/q,$=Et.x-F/Y,K=Et.y+le/Y,A=(($-O)*F-(K-Z)*le)/(qt*F-Zt*le);Pt=O+qt*A-ht.x,zt=Z+Zt*A-ht.y;let E=Pt*Pt+zt*zt;if(E<=2)return new bt(Pt,zt);se=Math.sqrt(E/2)}else{let q=!1;qt>Number.EPSILON?le>Number.EPSILON&&(q=!0):qt<-Number.EPSILON?le<-Number.EPSILON&&(q=!0):Math.sign(Zt)===Math.sign(F)&&(q=!0),q?(Pt=-Zt,zt=qt,se=Math.sqrt(w)):(Pt=qt,zt=Zt,se=Math.sqrt(w/2))}return new bt(Pt/se,zt/se)}let j=[];for(let ht=0,Tt=W.length,Et=Tt-1,Pt=ht+1;ht<Tt;ht++,Et++,Pt++)Et===Tt&&(Et=0),Pt===Tt&&(Pt=0),j[ht]=ot(W[ht],W[Et],W[Pt]);let rt=[],gt,Gt=j.concat();for(let ht=0,Tt=G;ht<Tt;ht++){let Et=U[ht];gt=[];for(let Pt=0,zt=Et.length,se=zt-1,qt=Pt+1;Pt<zt;Pt++,se++,qt++)se===zt&&(se=0),qt===zt&&(qt=0),gt[Pt]=ot(Et[Pt],Et[se],Et[qt]);rt.push(gt),Gt=Gt.concat(gt)}let Jt;if(p===0)Jt=Ri.triangulateShape(W,U);else{let ht=[],Tt=[];for(let Et=0;Et<p;Et++){let Pt=Et/p,zt=d*Math.cos(Pt*Math.PI/2),se=x*Math.sin(Pt*Math.PI/2)+g;for(let qt=0,Zt=W.length;qt<Zt;qt++){let le=tt(W[qt],j[qt],se);ft(le.x,le.y,-zt),Pt===0&&ht.push(le)}for(let qt=0,Zt=G;qt<Zt;qt++){let le=U[qt];gt=rt[qt];let F=[];for(let w=0,H=le.length;w<H;w++){let q=tt(le[w],gt[w],se);ft(q.x,q.y,-zt),Pt===0&&F.push(q)}Pt===0&&Tt.push(F)}}Jt=Ri.triangulateShape(ht,Tt)}let ut=Jt.length,Dt=x+g;for(let ht=0;ht<k;ht++){let Tt=f?tt(I[ht],Gt[ht],Dt):I[ht];M?(v.copy(S.normals[0]).multiplyScalar(Tt.x),b.copy(S.binormals[0]).multiplyScalar(Tt.y),T.copy(y[0]).add(v).add(b),ft(T.x,T.y,T.z)):ft(Tt.x,Tt.y,0)}for(let ht=1;ht<=h;ht++)for(let Tt=0;Tt<k;Tt++){let Et=f?tt(I[Tt],Gt[Tt],Dt):I[Tt];M?(v.copy(S.normals[ht]).multiplyScalar(Et.x),b.copy(S.binormals[ht]).multiplyScalar(Et.y),T.copy(y[ht]).add(v).add(b),ft(T.x,T.y,T.z)):ft(Et.x,Et.y,u/h*ht)}for(let ht=p-1;ht>=0;ht--){let Tt=ht/p,Et=d*Math.cos(Tt*Math.PI/2),Pt=x*Math.sin(Tt*Math.PI/2)+g;for(let zt=0,se=W.length;zt<se;zt++){let qt=tt(W[zt],j[zt],Pt);ft(qt.x,qt.y,u+Et)}for(let zt=0,se=U.length;zt<se;zt++){let qt=U[zt];gt=rt[zt];for(let Zt=0,le=qt.length;Zt<le;Zt++){let F=tt(qt[Zt],gt[Zt],Pt);M?ft(F.x,F.y+y[h-1].y,y[h-1].x+Et):ft(F.x,F.y,u+Et)}}}It(),Mt();function It(){let ht=s.length/3;if(f){let Tt=0,Et=k*Tt;for(let Pt=0;Pt<ut;Pt++){let zt=Jt[Pt];Ot(zt[2]+Et,zt[1]+Et,zt[0]+Et)}Tt=h+p*2,Et=k*Tt;for(let Pt=0;Pt<ut;Pt++){let zt=Jt[Pt];Ot(zt[0]+Et,zt[1]+Et,zt[2]+Et)}}else{for(let Tt=0;Tt<ut;Tt++){let Et=Jt[Tt];Ot(Et[2],Et[1],Et[0])}for(let Tt=0;Tt<ut;Tt++){let Et=Jt[Tt];Ot(Et[0]+k*h,Et[1]+k*h,Et[2]+k*h)}}n.addGroup(ht,s.length/3-ht,0)}function Mt(){let ht=s.length/3,Tt=0;J(W,Tt),Tt+=W.length;for(let Et=0,Pt=U.length;Et<Pt;Et++){let zt=U[Et];J(zt,Tt),Tt+=zt.length}n.addGroup(ht,s.length/3-ht,1)}function J(ht,Tt){let Et=ht.length;for(;--Et>=0;){let Pt=Et,zt=Et-1;zt<0&&(zt=ht.length-1);for(let se=0,qt=h+p*2;se<qt;se++){let Zt=k*se,le=k*(se+1),F=Tt+Pt+Zt,w=Tt+zt+Zt,H=Tt+zt+le,q=Tt+Pt+le;St(F,w,H,q)}}}function ft(ht,Tt,Et){l.push(ht),l.push(Tt),l.push(Et)}function Ot(ht,Tt,Et){Ht(ht),Ht(Tt),Ht(Et);let Pt=s.length/3,zt=_.generateTopUV(n,s,Pt-3,Pt-2,Pt-1);jt(zt[0]),jt(zt[1]),jt(zt[2])}function St(ht,Tt,Et,Pt){Ht(ht),Ht(Tt),Ht(Pt),Ht(Tt),Ht(Et),Ht(Pt);let zt=s.length/3,se=_.generateSideWallUV(n,s,zt-6,zt-3,zt-2,zt-1);jt(se[0]),jt(se[1]),jt(se[3]),jt(se[1]),jt(se[2]),jt(se[3])}function Ht(ht){s.push(l[ht*3+0]),s.push(l[ht*3+1]),s.push(l[ht*3+2])}function jt(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return fx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Kc[s.type]().fromJSON(s)),new i(n,t.options)}},ux={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new bt(r,o),new bt(a,l),new bt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],x=t[s*3+2],g=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new bt(o,1-l),new bt(c,1-u),new bt(f,1-x),new bt(g,1-m)]:[new bt(a,1-l),new bt(h,1-u),new bt(d,1-x),new bt(p,1-m)]}};function fx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Io=class i extends Yc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Qa=class i extends fe{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ne(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new R,f=new bt,d=new R,x=new R,g=new R,p=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:g.normalize(),l.push(g.x,g.y,g.z);break;default:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),l.push(d.x,d.y,d.z),g.copy(x)}for(let _=0;_<=e;_++){let y=n+_*h*s,M=Math.sin(y),S=Math.cos(y);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*M,u.y=t[b].y,u.z=t[b].x*S,o.push(u.x,u.y,u.z),f.x=_/e,f.y=b/(t.length-1),a.push(f.x,f.y);let v=l[3*b+0]*M,T=l[3*b+1],N=l[3*b+0]*S;c.push(v,T,N)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){let M=y+_*t.length,S=M,b=M+t.length,v=M+t.length+1,T=M+1;r.push(S,b,T),r.push(v,T,b)}this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("uv",new Wt(a,2)),this.setAttribute("normal",new Wt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ai=class i extends fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],x=[],g=[],p=[];for(let m=0;m<h;m++){let _=m*f-o;for(let y=0;y<c;y++){let M=y*u-r;x.push(M,-_,0),g.push(0,0,1),p.push(y/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let y=_+c*m,M=_+c*(m+1),S=_+1+c*(m+1),b=_+1+c*m;d.push(y,M,b),d.push(M,S,b)}this.setIndex(d),this.setAttribute("position",new Wt(x,3)),this.setAttribute("normal",new Wt(g,3)),this.setAttribute("uv",new Wt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Pi=class i extends fe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new R,x=new bt;for(let g=0;g<=s;g++){for(let p=0;p<=n;p++){let m=r+p/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),x.x=(d.x/e+1)/2,x.y=(d.y/e+1)/2,h.push(x.x,x.y)}u+=f}for(let g=0;g<s;g++){let p=g*(n+1);for(let m=0;m<n;m++){let _=m+p,y=_,M=_+n+1,S=_+n+2,b=_+1;a.push(y,M,b),a.push(M,S,b)}}this.setIndex(a),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Wi=class i extends fe{constructor(t=new Bn([new bt(0,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Wt(s,3)),this.setAttribute("normal",new Wt(r,3)),this.setAttribute("uv",new Wt(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,x=f.holes;Ri.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=x.length;p<m;p++){let _=x[p];Ri.isClockWise(_)===!0&&(x[p]=_.reverse())}let g=Ri.triangulateShape(d,x);for(let p=0,m=x.length;p<m;p++){let _=x[p];d=d.concat(_)}for(let p=0,m=d.length;p<m;p++){let _=d[p];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let p=0,m=g.length;p<m;p++){let _=g[p],y=_[0]+u,M=_[1]+u,S=_[2]+u;n.push(y,M,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return dx(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function dx(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var cn=class i extends fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new R,f=new R,d=[],x=[],g=[],p=[];for(let m=0;m<=n;m++){let _=[],y=m/n,M=o+y*a,S=t*Math.cos(M),b=Math.sqrt(t*t-S*S),v=0;m===0&&o===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){let N=T/e,I=s+N*r;u.x=-b*Math.cos(I),u.y=S,u.z=b*Math.sin(I),x.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),p.push(N+v,1-y),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let y=h[m][_+1],M=h[m][_],S=h[m+1][_],b=h[m+1][_+1];(m!==0||o>0)&&d.push(y,M,b),(m!==n-1||l<Math.PI)&&d.push(M,S,b)}this.setIndex(d),this.setAttribute("position",new Wt(x,3)),this.setAttribute("normal",new Wt(g,3)),this.setAttribute("uv",new Wt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Qn=class i extends fe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new R,d=new R,x=new R;for(let g=0;g<=n;g++){let p=o+g/n*a;for(let m=0;m<=s;m++){let _=m/s*r;d.x=(t+e*Math.cos(p))*Math.cos(_),d.y=(t+e*Math.cos(p))*Math.sin(_),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),x.subVectors(d,f).normalize(),h.push(x.x,x.y,x.z),u.push(m/s),u.push(g/n)}}for(let g=1;g<=n;g++)for(let p=1;p<=s;p++){let m=(s+1)*g+p-1,_=(s+1)*(g-1)+p-1,y=(s+1)*(g-1)+p,M=(s+1)*g+p;l.push(m,_,M),l.push(_,y,M)}this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ja=class i extends fe{constructor(t=new Za(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new R,l=new R,c=new bt,h=new R,u=[],f=[],d=[],x=[];g(),this.setIndex(x),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(d,2));function g(){for(let y=0;y<e;y++)p(y);p(r===!1?e:0),_(),m()}function p(y){h=t.getPointAt(y/e,h);let M=o.normals[y],S=o.binormals[y];for(let b=0;b<=s;b++){let v=b/s*Math.PI*2,T=Math.sin(v),N=-Math.cos(v);l.x=N*M.x+T*S.x,l.y=N*M.y+T*S.y,l.z=N*M.z+T*S.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=e;y++)for(let M=1;M<=s;M++){let S=(s+1)*(y-1)+(M-1),b=(s+1)*y+(M-1),v=(s+1)*y+M,T=(s+1)*(y-1)+M;x.push(S,b,T),x.push(b,v,T)}}function _(){for(let y=0;y<=e;y++)for(let M=0;M<=s;M++)c.x=y/e,c.y=M/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Kc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Dr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(j0(s))s.isRenderTargetTexture?(me("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(j0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Wn(i){let t={};for(let e=0;e<i.length;e++){let n=Dr(i[e]);for(let s in n)t[s]=n[s]}return t}function j0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function px(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function rd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Fe.workingColorSpace}var Fs={clone:Dr,merge:Wn},mx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends Ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mx,this.fragmentShader=gx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Dr(t.uniforms),this.uniformsGroups=px(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ue().setHex(s.value);break;case"v2":this.uniforms[n].value=new bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new R().fromArray(s.value);break;case"v4":this.uniforms[n].value=new rn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Se().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ce().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Po=class extends dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Bt=class extends Ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var tl=class extends Ci{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=dh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},jc=class extends Ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ap,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},th=class extends Ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function wc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var tr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},eh=class extends tr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rf,endingEnd:Rf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Af:r=t,a=2*e-n;break;case Cf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Af:o=t,l=2*n-e;break;case Cf:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(n-e)/(s-e),g=x*x,p=g*x,m=-f*p+2*f*g-f*x,_=(1+f)*p+(-1.5-2*f)*g+(-.5+f)*x+1,y=(-1-d)*p+(1.5+d)*g+.5*x,M=d*p-d*g;for(let S=0;S!==a;++S)r[S]=m*o[h+S]+_*o[c+S]+y*o[l+S]+M*o[u+S];return r}},nh=class extends tr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},ih=class extends tr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},sh=class extends tr{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let x=(n-e)/(s-e),g=1-x;for(let p=0;p!==a;++p)r[p]=o[c+p]*g+o[l+p]*x;return r}let f=a*2,d=t-1;for(let x=0;x!==a;++x){let g=o[c+x],p=o[l+x],m=d*f+x*2,_=u[m],y=u[m+1],M=t*f+x*2,S=h[M],b=h[M+1],v=yx(n,e,_,S,s);r[x]=qp(v,g,y,b,p)}return r}};function qp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function xx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function yx(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=qp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=xx(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var _i=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fo(e,this.TimeBufferType),this.values=fo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fo(t.times,Array),values:fo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),wc(t.settings)&&(n.settings={inTangents:fo(t.settings.inTangents,Array),outTangents:fo(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ih(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new eh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new sh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ca:e=this.InterpolantFactoryMethodDiscrete;break;case Hc:e=this.InterpolantFactoryMethodLinear;break;case Cc:e=this.InterpolantFactoryMethodSmooth;break;case wf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return me("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ca;case this.InterpolantFactoryMethodLinear:return Hc;case this.InterpolantFactoryMethodSmooth:return Cc;case this.InterpolantFactoryMethodBezier:return wf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;wc(this.settings)&&(tp(this.settings.inTangents,t),tp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;wc(this.settings)&&(ep(this.settings.inTangents,t),ep(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Me("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Me("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Me("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Me("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&o1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Me("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Cc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let x=0;x!==n;++x){let g=e[u+x];if(g!==e[f+x]||g!==e[d+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,wc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function tp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ep(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=Hc;var er=class extends _i{constructor(t,e,n){super(t,e,n)}};er.prototype.ValueTypeName="bool";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=Ca;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var rh=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}};rh.prototype.ValueTypeName="color";var oh=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}};oh.prototype.ValueTypeName="number";var ah=class extends tr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)tn.slerpFlat(r,0,o,c-a,o,c,l);return r}},el=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ah(this.times,this.values,this.getValueSize(),t)}};el.prototype.ValueTypeName="quaternion";el.prototype.InterpolantFactoryMethodSmooth=void 0;var nr=class extends _i{constructor(t,e,n){super(t,e,n)}};nr.prototype.ValueTypeName="string";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=Ca;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var lh=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}};lh.prototype.ValueTypeName="vector";var ch=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],x=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yp=new ch,hh=class{constructor(t){this.manager=t!==void 0?t:Yp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};hh.DEFAULT_MATERIAL_NAME="__DEFAULT";var wr=class extends Xe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},nl=class extends wr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Tf=new ce,np=new R,ip=new R,il=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qs,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;np.setFromMatrixPosition(t.matrixWorld),e.position.copy(np),ip.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ip),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Tf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Tf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===yo||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Tf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Rc=new R,Ac=new tn,ss=new R,sl=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Rc,Ac,ss),ss.x===1&&ss.y===1&&ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rc,Ac,ss.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Rc,Ac,ss),ss.x===1&&ss.y===1&&ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rc,Ac,ss.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Js=new R,sp=new bt,rp=new bt,Vn=class extends sl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ta*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vo*2*Math.atan(Math.tan(Ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Js.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Js.x,Js.y).multiplyScalar(-t/Js.z),Js.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Js.x,Js.y).multiplyScalar(-t/Js.z)}getViewSize(t,e){return this.getViewBounds(t,sp,rp),e.subVectors(rp,sp)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ta*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Nf=class extends il{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0}},Xi=class extends wr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Nf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Rr=class extends sl{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ff=class extends il{constructor(){super(new Rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Lo=class extends wr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new Ff}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},rl=class extends wr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var po=-90,mo=1,Do=class extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vn(po,mo,t,e);s.layers=this.layers,this.add(s);let r=new Vn(po,mo,t,e);r.layers=this.layers,this.add(r);let o=new Vn(po,mo,t,e);o.layers=this.layers,this.add(o);let a=new Vn(po,mo,t,e);a.layers=this.layers,this.add(a);let l=new Vn(po,mo,t,e);l.layers=this.layers,this.add(l);let c=new Vn(po,mo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===wi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===yo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},uh=class extends Vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ol=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=_x.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function _x(){this._document.hidden===!1&&this.reset()}var od="\\[\\]\\.:\\/",vx=new RegExp("["+od+"]","g"),ad="[^"+od+"]",Mx="[^"+od.replace("\\.","")+"]",Sx=/((?:WC+[\/:])*)/.source.replace("WC",ad),bx=/(WCOD+)?/.source.replace("WCOD",Mx),Ex=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ad),Tx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ad),wx=new RegExp("^"+Sx+bx+Ex+Tx+"$"),Rx=["material","materials","bones","map"],Uf=class{constructor(t,e,n){let s=n||nn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},nn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vx,"")}static parseTrackName(t){let e=wx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){me("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Me("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Me("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Me("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Me("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Me("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Me("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nn.Composite=Uf;nn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nn.prototype.GetterByBindingType=[nn.prototype._getValue_direct,nn.prototype._getValue_array,nn.prototype._getValue_arrayElement,nn.prototype._getValue_toArray];nn.prototype.SetterByBindingTypeAndVersioning=[[nn.prototype._setValue_direct,nn.prototype._setValue_direct_setNeedsUpdate,nn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_array,nn.prototype._setValue_array_setNeedsUpdate,nn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_arrayElement,nn.prototype._setValue_arrayElement_setNeedsUpdate,nn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_fromArray,nn.prototype._setValue_fromArray_setNeedsUpdate,nn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var WS=new Float32Array(1);var dd=class dd{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};dd.prototype.isMatrix2=!0;var Bf=dd;function ld(i,t,e,n){let s=Ax(n);switch(e){case Yf:return i*t;case vh:return i*t/s.components*s.byteLength;case Mh:return i*t/s.components*s.byteLength;case sr:return i*t*2/s.components*s.byteLength;case Sh:return i*t*2/s.components*s.byteLength;case Zf:return i*t*3/s.components*s.byteLength;case Yi:return i*t*4/s.components*s.byteLength;case bh:return i*t*4/s.components*s.byteLength;case ml:case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xl:case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Th:case Rh:return Math.max(i,16)*Math.max(t,8)/4;case Eh:case wh:return Math.max(i,8)*Math.max(t,8)/2;case Ah:case Ch:case Ph:case Lh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ih:case _l:case Dh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Uh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Bh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Oh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Hh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case zh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case kh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Gh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Vh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Wh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Xh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case qh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Yh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Zh:case $h:case Jh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Kh:case Qh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case vl:case jh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ax(i){switch(i){case li:case Vf:return{byteLength:1,components:1};case Ho:case Wf:case On:return{byteLength:2,components:1};case yh:case _h:return{byteLength:2,components:4};case qi:case xh:case Li:return{byteLength:4,components:1};case Xf:case qf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?me("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function mm(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Dx(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<u.length;d++){let x=u[f],g=u[d];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,x=u.length;d<x;d++){let g=u[d];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Nx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ux=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ox=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,kx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Vx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Yx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Zx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,$x=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Jx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ty=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ey=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ny=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,iy=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,sy=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,ry=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,oy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ay=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ly=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cy="gl_FragColor = linearToOutputTexel( gl_FragColor );",hy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,fy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dy=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,py=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,my=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,gy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_y=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vy=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,My=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,by=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ey=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Ty=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,wy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ry=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ay=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cy=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Iy=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Py=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ly=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Dy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ny=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fy=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Uy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,By=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Oy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ky=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Vy=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yy=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$y=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Jy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ky=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Qy=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,jy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,n_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,i_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,c_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,g_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,x_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,y_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,__=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,M_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,b_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,R_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,A_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,C_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,I_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,P_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,L_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,D_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,N_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,z_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,k_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,G_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,V_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,q_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Y_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Z_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,J_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,K_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Q_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,j_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,tv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ev=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,sv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ov=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,av=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,lv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,uv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Pe={alphahash_fragment:Nx,alphahash_pars_fragment:Fx,alphamap_fragment:Ux,alphamap_pars_fragment:Bx,alphatest_fragment:Ox,alphatest_pars_fragment:Hx,aomap_fragment:zx,aomap_pars_fragment:kx,batching_pars_vertex:Gx,batching_vertex:Vx,begin_vertex:Wx,beginnormal_vertex:Xx,bsdfs:qx,iridescence_fragment:Yx,bumpmap_pars_fragment:Zx,clipping_planes_fragment:$x,clipping_planes_pars_fragment:Jx,clipping_planes_pars_vertex:Kx,clipping_planes_vertex:Qx,color_fragment:jx,color_pars_fragment:ty,color_pars_vertex:ey,color_vertex:ny,common:iy,defaultnormal_vertex:sy,displacementmap_pars_vertex:ry,displacementmap_vertex:oy,emissivemap_fragment:ay,emissivemap_pars_fragment:ly,colorspace_fragment:cy,colorspace_pars_fragment:hy,envmap_fragment:uy,envmap_common_pars_fragment:fy,envmap_pars_fragment:dy,envmap_pars_vertex:py,envmap_physical_pars_fragment:Ty,envmap_vertex:my,fog_vertex:gy,fog_pars_vertex:xy,fog_fragment:yy,fog_pars_fragment:_y,gradientmap_pars_fragment:vy,lightmap_pars_fragment:My,lights_lambert_fragment:Sy,lights_lambert_pars_fragment:by,lights_pars_begin:Ey,lights_toon_fragment:wy,lights_toon_pars_fragment:Ry,lights_phong_fragment:Ay,lights_phong_pars_fragment:Cy,lights_physical_fragment:Iy,lights_physical_pars_fragment:Py,lights_fragment_begin:Ly,lights_fragment_maps:Dy,lights_fragment_end:Ny,lightprobes_pars_fragment:Fy,logdepthbuf_fragment:Uy,logdepthbuf_pars_fragment:By,logdepthbuf_pars_vertex:Oy,logdepthbuf_vertex:Hy,map_fragment:zy,map_pars_fragment:ky,map_particle_fragment:Gy,map_particle_pars_fragment:Vy,metalnessmap_fragment:Wy,metalnessmap_pars_fragment:Xy,morphinstance_vertex:qy,morphcolor_vertex:Yy,morphnormal_vertex:Zy,morphtarget_pars_vertex:$y,morphtarget_vertex:Jy,normal_fragment_begin:Ky,normal_fragment_maps:Qy,normal_pars_fragment:jy,normal_pars_vertex:t_,normal_vertex:e_,normalmap_pars_fragment:n_,clearcoat_normal_fragment_begin:i_,clearcoat_normal_fragment_maps:s_,clearcoat_pars_fragment:r_,iridescence_pars_fragment:o_,opaque_fragment:a_,packing:l_,premultiplied_alpha_fragment:c_,project_vertex:h_,dithering_fragment:u_,dithering_pars_fragment:f_,roughnessmap_fragment:d_,roughnessmap_pars_fragment:p_,shadowmap_pars_fragment:m_,shadowmap_pars_vertex:g_,shadowmap_vertex:x_,shadowmask_pars_fragment:y_,skinbase_vertex:__,skinning_pars_vertex:v_,skinning_vertex:M_,skinnormal_vertex:S_,specularmap_fragment:b_,specularmap_pars_fragment:E_,tonemapping_fragment:T_,tonemapping_pars_fragment:w_,transmission_fragment:R_,transmission_pars_fragment:A_,uv_pars_fragment:C_,uv_pars_vertex:I_,uv_vertex:P_,worldpos_vertex:L_,background_vert:D_,background_frag:N_,backgroundCube_vert:F_,backgroundCube_frag:U_,cube_vert:B_,cube_frag:O_,depth_vert:H_,depth_frag:z_,distance_vert:k_,distance_frag:G_,equirect_vert:V_,equirect_frag:W_,linedashed_vert:X_,linedashed_frag:q_,meshbasic_vert:Y_,meshbasic_frag:Z_,meshlambert_vert:$_,meshlambert_frag:J_,meshmatcap_vert:K_,meshmatcap_frag:Q_,meshnormal_vert:j_,meshnormal_frag:tv,meshphong_vert:ev,meshphong_frag:nv,meshphysical_vert:iv,meshphysical_frag:sv,meshtoon_vert:rv,meshtoon_frag:ov,points_vert:av,points_frag:lv,shadow_vert:cv,shadow_frag:hv,sprite_vert:uv,sprite_frag:fv},Qt={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},hs={basic:{uniforms:Wn([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.fog]),vertexShader:Pe.meshbasic_vert,fragmentShader:Pe.meshbasic_frag},lambert:{uniforms:Wn([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,Qt.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:Pe.meshlambert_vert,fragmentShader:Pe.meshlambert_frag},phong:{uniforms:Wn([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,Qt.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphong_vert,fragmentShader:Pe.meshphong_frag},standard:{uniforms:Wn([Qt.common,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.roughnessmap,Qt.metalnessmap,Qt.fog,Qt.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag},toon:{uniforms:Wn([Qt.common,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.gradientmap,Qt.fog,Qt.lights,{emissive:{value:new ue(0)}}]),vertexShader:Pe.meshtoon_vert,fragmentShader:Pe.meshtoon_frag},matcap:{uniforms:Wn([Qt.common,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,{matcap:{value:null}}]),vertexShader:Pe.meshmatcap_vert,fragmentShader:Pe.meshmatcap_frag},points:{uniforms:Wn([Qt.points,Qt.fog]),vertexShader:Pe.points_vert,fragmentShader:Pe.points_frag},dashed:{uniforms:Wn([Qt.common,Qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pe.linedashed_vert,fragmentShader:Pe.linedashed_frag},depth:{uniforms:Wn([Qt.common,Qt.displacementmap]),vertexShader:Pe.depth_vert,fragmentShader:Pe.depth_frag},normal:{uniforms:Wn([Qt.common,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,{opacity:{value:1}}]),vertexShader:Pe.meshnormal_vert,fragmentShader:Pe.meshnormal_frag},sprite:{uniforms:Wn([Qt.sprite,Qt.fog]),vertexShader:Pe.sprite_vert,fragmentShader:Pe.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pe.background_vert,fragmentShader:Pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:Pe.backgroundCube_vert,fragmentShader:Pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pe.cube_vert,fragmentShader:Pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pe.equirect_vert,fragmentShader:Pe.equirect_frag},distance:{uniforms:Wn([Qt.common,Qt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pe.distance_vert,fragmentShader:Pe.distance_frag},shadow:{uniforms:Wn([Qt.lights,Qt.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:Pe.shadow_vert,fragmentShader:Pe.shadow_frag}};hs.physical={uniforms:Wn([hs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag};var eu={r:0,b:0,g:0},dv=new ce,gm=new Se;gm.set(-1,0,0,0,1,0,0,0,1);function pv(i,t,e,n,s,r){let o=new ue(0),a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){let M=_.backgroundBlurriness>0;y=t.get(y,M)}return y}function x(_){let y=!1,M=d(_);M===null?p(o,a):M&&M.isColor&&(p(M,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,y){let M=d(y);M&&M.isCubeTexture?(c===void 0&&(c=new Xt(new Re(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:Dr(hs.backgroundCube.uniforms),vertexShader:hs.backgroundCube.vertexShader,fragmentShader:hs.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,b,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(dv.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(gm),c.material.toneMapped=Fe.getTransfer(M.colorSpace)!==Ve,(h!==M||u!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Xt(new ai(2,2),new dn({name:"BackgroundMaterial",uniforms:Dr(hs.background.uniforms),vertexShader:hs.background.vertexShader,fragmentShader:hs.background.fragmentShader,side:ir,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Fe.getTransfer(M.colorSpace)!==Ve,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,y){_.getRGB(eu,rd(i)),e.buffers.color.setClear(eu.r,eu.g,eu.b,y,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),a=y,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,p(o,a)},render:x,addToRenderList:g,dispose:m}}function mv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(U,X,nt,G,W){let tt=!1,k=u(U,G,nt,X);r!==k&&(r=k,c(r.object)),tt=d(U,G,nt,W),tt&&x(U,G,nt,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(tt||o)&&(o=!1,M(U,X,nt,G),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function u(U,X,nt,G){let W=G.wireframe===!0,tt=n[X.id];tt===void 0&&(tt={},n[X.id]=tt);let k=U.isInstancedMesh===!0?U.id:0,ot=tt[k];ot===void 0&&(ot={},tt[k]=ot);let j=ot[nt.id];j===void 0&&(j={},ot[nt.id]=j);let rt=j[W];return rt===void 0&&(rt=f(l()),j[W]=rt),rt}function f(U){let X=[],nt=[],G=[];for(let W=0;W<e;W++)X[W]=0,nt[W]=0,G[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:nt,attributeDivisors:G,object:U,attributes:{},index:null}}function d(U,X,nt,G){let W=r.attributes,tt=X.attributes,k=0,ot=nt.getAttributes();for(let j in ot)if(ot[j].location>=0){let gt=W[j],Gt=tt[j];if(Gt===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(Gt=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(Gt=U.instanceColor)),gt===void 0||gt.attribute!==Gt||Gt&&gt.data!==Gt.data)return!0;k++}return r.attributesNum!==k||r.index!==G}function x(U,X,nt,G){let W={},tt=X.attributes,k=0,ot=nt.getAttributes();for(let j in ot)if(ot[j].location>=0){let gt=tt[j];gt===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(gt=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(gt=U.instanceColor));let Gt={};Gt.attribute=gt,gt&&gt.data&&(Gt.data=gt.data),W[j]=Gt,k++}r.attributes=W,r.attributesNum=k,r.index=G}function g(){let U=r.newAttributes;for(let X=0,nt=U.length;X<nt;X++)U[X]=0}function p(U){m(U,0)}function m(U,X){let nt=r.newAttributes,G=r.enabledAttributes,W=r.attributeDivisors;nt[U]=1,G[U]===0&&(i.enableVertexAttribArray(U),G[U]=1),W[U]!==X&&(i.vertexAttribDivisor(U,X),W[U]=X)}function _(){let U=r.newAttributes,X=r.enabledAttributes;for(let nt=0,G=X.length;nt<G;nt++)X[nt]!==U[nt]&&(i.disableVertexAttribArray(nt),X[nt]=0)}function y(U,X,nt,G,W,tt,k){k===!0?i.vertexAttribIPointer(U,X,nt,W,tt):i.vertexAttribPointer(U,X,nt,G,W,tt)}function M(U,X,nt,G){g();let W=G.attributes,tt=nt.getAttributes(),k=X.defaultAttributeValues;for(let ot in tt){let j=tt[ot];if(j.location>=0){let rt=W[ot];if(rt===void 0&&(ot==="instanceMatrix"&&U.instanceMatrix&&(rt=U.instanceMatrix),ot==="instanceColor"&&U.instanceColor&&(rt=U.instanceColor)),rt!==void 0){let gt=rt.normalized,Gt=rt.itemSize,Jt=t.get(rt);if(Jt===void 0)continue;let ut=Jt.buffer,Dt=Jt.type,It=Jt.bytesPerElement,Mt=Dt===i.INT||Dt===i.UNSIGNED_INT||rt.gpuType===xh;if(rt.isInterleavedBufferAttribute){let J=rt.data,ft=J.isInterleavedBuffer===!0?J.stride:J.itemSize,Ot=rt.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let St=0;St<j.locationSize;St++)m(j.location+St,J.meshPerAttribute);U.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let St=0;St<j.locationSize;St++)p(j.location+St);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let St=0;St<j.locationSize;St++)y(j.location+St,Gt/j.locationSize,Dt,gt,ft*It,(Ot+Gt/j.locationSize*St)*It,Mt)}else{if(rt.isInstancedBufferAttribute){for(let J=0;J<j.locationSize;J++)m(j.location+J,rt.meshPerAttribute);U.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let J=0;J<j.locationSize;J++)p(j.location+J);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let J=0;J<j.locationSize;J++)y(j.location+J,Gt/j.locationSize,Dt,gt,Gt*It,Gt/j.locationSize*J*It,Mt)}}else if(k!==void 0){let gt=k[ot];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(j.location,gt);break;case 3:i.vertexAttrib3fv(j.location,gt);break;case 4:i.vertexAttrib4fv(j.location,gt);break;default:i.vertexAttrib1fv(j.location,gt)}}}}_()}function S(){N();for(let U in n){let X=n[U];for(let nt in X){let G=X[nt];for(let W in G){let tt=G[W];for(let k in tt)h(tt[k].object),delete tt[k];delete G[W]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;let X=n[U.id];for(let nt in X){let G=X[nt];for(let W in G){let tt=G[W];for(let k in tt)h(tt[k].object),delete tt[k];delete G[W]}}delete n[U.id]}function v(U){for(let X in n){let nt=n[X];for(let G in nt){let W=nt[G];if(W[U.id]===void 0)continue;let tt=W[U.id];for(let k in tt)h(tt[k].object),delete tt[k];delete W[U.id]}}}function T(U){for(let X in n){let nt=n[X],G=U.isInstancedMesh===!0?U.id:0,W=nt[G];if(W!==void 0){for(let tt in W){let k=W[tt];for(let ot in k)h(k[ot].object),delete k[ot];delete W[tt]}delete nt[G],Object.keys(nt).length===0&&delete n[X]}}}function N(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:I,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:T,releaseStatesOfProgram:v,initAttributes:g,enableAttribute:p,disableUnusedAttributes:_}}function gv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function xv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Yi&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let T=v===On&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==li&&v!==Li&&!T&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(me("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&me("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&me("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,maxSamples:S,samples:b}}function yv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new gi,a=new Se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let x=u.clippingPlanes,g=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||x===null||x.length===0||r&&!p)r?h(null):c();else{let _=r?0:n,y=_*4,M=m.clippingState||null;l.value=M,M=h(x,f,y,d);for(let S=0;S!==y;++S)M[S]=e[S];m.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,x){let g=u!==null?u.length:0,p=null;if(g!==0){if(p=l.value,x!==!0||p===null){let m=d+g*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,M=d;y!==g;++y,M+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}var El=class extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ga(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Re(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:Dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:Is});r.uniforms.tEquirect.value=e;let o=new Xt(s,r),a=e.minFilter;return e.minFilter===Ps&&(e.minFilter=Jn),new Do(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Zp=256,_v=3,vv=20,xm=256,ym=16,Mv=3,Sv=new R,bv=new ue,ko=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Do(1,10,null),this._boxMesh=new Xt(new Re(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Sv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,x=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(bv));let p=new Do(n,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=x,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Zp,ed(t))}_fromTexture(t,e){t.mapping===Pr||t.mapping===Oo?this._setSize(t.image.length===0?Zp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=$p(t,!1,!1),n=Math.log2(t)-_v;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$p(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Pr||t.mapping===Oo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ev(),this._integrationMaterial=Tv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ym);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Mv)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(xm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=wv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function $p(i,t,e){return new El(i,{minFilter:Ps,generateMipmaps:t,type:On,colorSpace:Ia,depthBuffer:e})}function Tl(i,t,e){return new dn({name:i,uniforms:t,vertexShader:Pe.cube_vert,fragmentShader:e,side:xn,blending:Is,depthTest:!1,depthWrite:!1})}function Ev(){return Tl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Tv(){return Tl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ym}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function wv(){return Tl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Jp(){return Tl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Kp(){return Tl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Rv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===ph||d===mh)if(t.has(f)){let x=t.get(f).texture;return a(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let g=new El(x.height);return g.fromEquirectangularTexture(i,f),t.set(f,g),f.addEventListener("dispose",c),a(g.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,x=d===ph||d===mh,g=d===Pr||d===Oo;if(x||g){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new ko(i)),p=x?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let _=f.image;return x&&_&&_.height>0||g&&_&&l(_)?(n===null&&(n=new ko(i)),p=x?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,d){return d===ph?f.mapping=Pr:d===mh&&(f.mapping=Oo),f}function l(f){let d=0,x=6;for(let g=0;g<x;g++)f[g]!==void 0&&d++;return d===x}function c(f){let d=f.target;d.removeEventListener("dispose",c);let x=t.get(d);x!==void 0&&(t.delete(d),x.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Av(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ea("WebGLRenderer: "+n+" extension not supported."),s}}}function Cv(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let p in x.attributes)t.remove(x.attributes[p]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let g=r.get(x);g&&(t.remove(g),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,g){return s[g.id]!==void 0||(g.addEventListener("dispose",a),s[g.id]=new WeakRef(g),o.register(g,g.id,g),e.memory.geometries++),g}function h(x){let g=x.attributes;for(let p in g)t.update(g[p],i.ARRAY_BUFFER)}function u(x){let g=x.index,p=x.attributes.position,m=0;if(p===void 0)return;let _=g!==null?g.array.length:p.array.length/3-1,y=p.count>=65535?Ba:Ua,M=new y(Math.ceil(_/3)*6,1),S=M.array;if(g!==null){let v=g.array;m=g.version;for(let T=0,N=0;T<_;T+=3){let I=v[T+0],U=v[T+1],X=v[T+2];S[N++]=I,S[N++]=U,S[N++]=U,S[N++]=X,S[N++]=X,S[N++]=I}}else{m=p.version;for(let v=0,T=0;v<_;v+=3){let N=v+0,I=v+1,U=v+2;S[T++]=N,S[T++]=I,S[T++]=I,S[T++]=U,S[T++]=U,S[T++]=N}}M.version=m;let b=r.get(x);b&&t.remove(b),r.set(x,M)}function f(x){let g=r.get(x);if(g){let p=x.index;p!==null&&g.version<p.version&&u(x)}else u(x);return r.get(x)}function d(){for(let x in s){let g=s[x].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Iv(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let g=0;for(let p=0;p<d;p++)g+=f[p];e.update(g,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Pv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Me("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Lv(i,t,e){let n=new WeakMap,s=new rn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let N=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",N)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;d===!0&&(y=1),x===!0&&(y=2),g===!0&&(y=3);let M=a.attributes.position.count*y,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*S*4*u),v=new Na(b,M,S,u);v.type=Li,v.needsUpdate=!0;let T=y*4;for(let I=0;I<u;I++){let U=p[I],X=m[I],nt=_[I],G=M*S*4*I;for(let W=0;W<U.count;W++){let tt=W*T;d===!0&&(s.fromBufferAttribute(U,W),b[G+tt+0]=s.x,b[G+tt+1]=s.y,b[G+tt+2]=s.z,b[G+tt+3]=0),x===!0&&(s.fromBufferAttribute(X,W),b[G+tt+4]=s.x,b[G+tt+5]=s.y,b[G+tt+6]=s.z,b[G+tt+7]=0),g===!0&&(s.fromBufferAttribute(nt,W),b[G+tt+8]=s.x,b[G+tt+9]=s.y,b[G+tt+10]=s.z,b[G+tt+11]=nt.itemSize===4?s.w:1)}}f={count:u,texture:v,size:new bt(M,S)},n.set(a,f),a.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let x=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Dv(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Nv={[ll]:"LINEAR_TONE_MAPPING",[cl]:"REINHARD_TONE_MAPPING",[hl]:"CINEON_TONE_MAPPING",[Ir]:"ACES_FILMIC_TONE_MAPPING",[fl]:"AGX_TONE_MAPPING",[dl]:"NEUTRAL_TONE_MAPPING",[ul]:"CUSTOM_TONE_MAPPING"};function Fv(i,t,e,n,s,r){let o=new bn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new fe;h.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Wt([0,2,0,0,2,0],2));let u=new Po({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Xt(h,u),d=new Rr(-1,1,1,-1,0,1),x=null,g=null,p=!1,m,_=null,y=[],M=!1;this.setSize=function(S,b){o.setSize(S,b),a!==null&&a.setSize(S,b),l!==null&&l.setSize(S,b);for(let v=0;v<y.length;v++){let T=y[v];T.setSize&&T.setSize(S,b)}},this.setEffects=function(S){y=S,M=y.length>0&&y[0].isRenderPass===!0;let b=o.width,v=o.height;y.length>0&&a===null&&(a=new bn(b,v,{type:On,depthBuffer:!1,stencilBuffer:!1}),l=new bn(b,v,{type:On,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&y.some(N=>N.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new As(b,v),r===!0&&(c.format=Ls,c.type=Lr)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let N=0;N<y.length;N++){let I=y[N];I.setSize&&I.setSize(b,v),T&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(S,b){if(p||S.toneMapping===ls&&y.length===0)return!1;if(_=b,b!==null){let v=b.width,T=b.height;(o.width!==v||o.height!==T)&&this.setSize(v,T)}return M===!1&&S.setRenderTarget(o),m=S.toneMapping,S.toneMapping=ls,!0},this.hasRenderPass=function(){return M},this.end=function(S,b){S.toneMapping=m,p=!0;let v=o,T=a;for(let N=0;N<y.length;N++){let I=y[N];I.enabled!==!1&&(I.render(S,T,v,b),I.needsSwap!==!1&&(v=T,T=T===a?l:a))}if(x!==S.outputColorSpace||g!==S.toneMapping){x=S.outputColorSpace,g=S.toneMapping,u.defines={},Fe.getTransfer(x)===Ve&&(u.defines.SRGB_TRANSFER="");let N=Nv[g];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,S.setRenderTarget(_),S.render(f,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var _m=new Kn,vm=new As(1,1),Mm=new Va(1),Sm=new Na,bm=new Gc,Em=new Ga,Qp=[],jp=[],tm=new Float32Array(16),em=new Float32Array(9),nm=new Float32Array(4);function Go(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Qp[s];if(r===void 0&&(r=new Float32Array(s),Qp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function En(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Tn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function su(i,t){let e=jp[t];e===void 0&&(e=new Int32Array(t),jp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Uv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;i.uniform2fv(this.addr,t),Tn(e,t)}}function Ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(En(e,t))return;i.uniform3fv(this.addr,t),Tn(e,t)}}function Hv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;i.uniform4fv(this.addr,t),Tn(e,t)}}function zv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(En(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Tn(e,t)}else{if(En(e,n))return;nm.set(n),i.uniformMatrix2fv(this.addr,!1,nm),Tn(e,n)}}function kv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(En(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Tn(e,t)}else{if(En(e,n))return;em.set(n),i.uniformMatrix3fv(this.addr,!1,em),Tn(e,n)}}function Gv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(En(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Tn(e,t)}else{if(En(e,n))return;tm.set(n),i.uniformMatrix4fv(this.addr,!1,tm),Tn(e,n)}}function Vv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;i.uniform2iv(this.addr,t),Tn(e,t)}}function Xv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(En(e,t))return;i.uniform3iv(this.addr,t),Tn(e,t)}}function qv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;i.uniform4iv(this.addr,t),Tn(e,t)}}function Yv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Zv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;i.uniform2uiv(this.addr,t),Tn(e,t)}}function $v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(En(e,t))return;i.uniform3uiv(this.addr,t),Tn(e,t)}}function Jv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;i.uniform4uiv(this.addr,t),Tn(e,t)}}function ru(i){return i.version===0&&(i.compareFunction=Kf,i.needsUpdate=!0),i}function Kv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ru(vm):r=_m,e.setTexture2D(t||r,s)}function Qv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||bm,s)}function jv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ru(Mm):r=Em,e.setTextureCube(t||r,s)}function t2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Sm,s)}function e2(i){switch(i){case 5126:return Uv;case 35664:return Bv;case 35665:return Ov;case 35666:return Hv;case 35674:return zv;case 35675:return kv;case 35676:return Gv;case 5124:case 35670:return Vv;case 35667:case 35671:return Wv;case 35668:case 35672:return Xv;case 35669:case 35673:return qv;case 5125:return Yv;case 36294:return Zv;case 36295:return $v;case 36296:return Jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Kv;case 35679:case 36299:case 36307:return Qv;case 35680:case 36300:case 36308:case 36293:return jv;case 36289:case 36303:case 36311:case 36292:return t2}}function n2(i,t){i.uniform1fv(this.addr,t)}function i2(i,t){let e=Go(t,this.size,2);i.uniform2fv(this.addr,e)}function s2(i,t){let e=Go(t,this.size,3);i.uniform3fv(this.addr,e)}function r2(i,t){let e=Go(t,this.size,4);i.uniform4fv(this.addr,e)}function o2(i,t){let e=Go(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function a2(i,t){let e=Go(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function l2(i,t){let e=Go(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function c2(i,t){i.uniform1iv(this.addr,t)}function h2(i,t){i.uniform2iv(this.addr,t)}function u2(i,t){i.uniform3iv(this.addr,t)}function f2(i,t){i.uniform4iv(this.addr,t)}function d2(i,t){i.uniform1uiv(this.addr,t)}function p2(i,t){i.uniform2uiv(this.addr,t)}function m2(i,t){i.uniform3uiv(this.addr,t)}function g2(i,t){i.uniform4uiv(this.addr,t)}function x2(i,t,e){let n=this.cache,s=t.length,r=su(e,s);En(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ru(vm):o=_m;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function y2(i,t,e){let n=this.cache,s=t.length,r=su(e,s);En(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||bm,r[o])}function _2(i,t,e){let n=this.cache,s=t.length,r=su(e,s);En(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ru(Mm):o=Em;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function v2(i,t,e){let n=this.cache,s=t.length,r=su(e,s);En(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Sm,r[o])}function M2(i){switch(i){case 5126:return n2;case 35664:return i2;case 35665:return s2;case 35666:return r2;case 35674:return o2;case 35675:return a2;case 35676:return l2;case 5124:case 35670:return c2;case 35667:case 35671:return h2;case 35668:case 35672:return u2;case 35669:case 35673:return f2;case 5125:return d2;case 36294:return p2;case 36295:return m2;case 36296:return g2;case 35678:case 36198:case 36298:case 36306:case 35682:return x2;case 35679:case 36299:case 36307:return y2;case 35680:case 36300:case 36308:case 36293:return _2;case 36289:case 36303:case 36311:case 36292:return v2}}var gd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=e2(e.type)}},xd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=M2(e.type)}},yd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},pd=/(\w+)(\])?(\[|\.)?/g;function im(i,t){i.seq.push(t),i.map[t.id]=t}function S2(i,t,e){let n=i.name,s=n.length;for(pd.lastIndex=0;;){let r=pd.exec(n),o=pd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){im(e,c===void 0?new gd(a,i,t):new xd(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new yd(a),im(e,u)),e=u}}}var zo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);S2(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function sm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var b2=37297,E2=0;function T2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var rm=new Se;function w2(i){Fe._getMatrix(rm,Fe.workingColorSpace,i);let t=`mat3( ${rm.elements.map(e=>e.toFixed(4))} )`;switch(Fe.getTransfer(i)){case Pa:return[t,"LinearTransferOETF"];case Ve:return[t,"sRGBTransferOETF"];default:return me("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function om(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+T2(i.getShaderSource(t),a)}else return r}function R2(i,t){let e=w2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var A2={[ll]:"Linear",[cl]:"Reinhard",[hl]:"Cineon",[Ir]:"ACESFilmic",[fl]:"AgX",[dl]:"Neutral",[ul]:"Custom"};function C2(i,t){let e=A2[t];return e===void 0?(me("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var nu=new R;function I2(){Fe.getLuminanceCoefficients(nu);let i=nu.x.toFixed(4),t=nu.y.toFixed(4),e=nu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bl).join(`
`)}function L2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function D2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function bl(i){return i!==""}function am(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function lm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var N2=/^[ \t]*#include +<([\w\d./]+)>/gm;function _d(i){return i.replace(N2,F2)}function F2(i,t){let e=Pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return _d(e)}var U2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cm(i){return i.replace(U2,B2)}function B2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hm(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var O2={[al]:"SHADOWMAP_TYPE_PCF",[No]:"SHADOWMAP_TYPE_VSM"};function H2(i){return O2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var z2={[Oo]:"ENVMAP_MODE_REFRACTION"};function k2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":z2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var G2={[dh]:"ENVMAP_BLENDING_MULTIPLY",[Tp]:"ENVMAP_BLENDING_MIX",[wp]:"ENVMAP_BLENDING_ADD"};function V2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":G2[i.combine]||"ENVMAP_BLENDING_NONE"}function W2(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=H2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=k2(e),u=V2(e),f=P2(e),d=L2(r),x=s.createProgram(),g,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(bl).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(bl).join(`
`),p.length>0&&(p+=`
`)):(g=[hm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bl).join(`
`),p=[hm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ls?"#define TONE_MAPPING":"",e.toneMapping!==ls?Pe.tonemapping_pars_fragment:"",e.toneMapping!==ls?C2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Pe.colorspace_pars_fragment,R2("linearToOutputTexel",e.outputColorSpace),I2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(bl).join(`
`)),o=_d(o),o=am(o,e),o=lm(o,e),a=_d(a),a=am(a,e),a=lm(a,e),o=cm(o),a=cm(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===jf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=m+g+o,y=m+p+a,M=sm(s,s.VERTEX_SHADER,_),S=sm(s,s.FRAGMENT_SHADER,y);s.attachShader(x,M),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(I){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(x)||"",X=s.getShaderInfoLog(M)||"",nt=s.getShaderInfoLog(S)||"",G=U.trim(),W=X.trim(),tt=nt.trim(),k=!0,ot=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,S);else{let j=om(s,M,"vertex"),rt=om(s,S,"fragment");Me("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+G+`
`+j+`
`+rt)}else G!==""?me("WebGLProgram: Program Info Log:",G):(W===""||tt==="")&&(ot=!1);ot&&(I.diagnostics={runnable:k,programLog:G,vertexShader:{log:W,prefix:g},fragmentShader:{log:tt,prefix:p}})}s.deleteShader(M),s.deleteShader(S),v=new zo(s,x),T=D2(s,x)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(x,b2)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=E2++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=S,this}var X2=0,vd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Md(t),e.set(t,n)),n}},Md=class{constructor(t){this.id=X2++,this.code=t,this.usedTimes=0}};function q2(i){return i===sr||i===_l||i===vl}function Y2(i,t,e,n,s,r){let o=new Fa,a=new vd,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function x(v,T,N,I,U,X){let nt=I.fog,G=U.geometry,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,tt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,k=t.get(v.envMap||W,tt),ot=f[v.type],j=n.precision;v.precision!==null&&(j=n.getMaxPrecision(v.precision),j!==v.precision&&me("WebGLProgram.getParameters:",v.precision,"not supported, using",j,"instead."));let rt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,gt=rt!==void 0?rt.length:0,Gt=0;G.morphAttributes.position!==void 0&&(Gt=1),G.morphAttributes.normal!==void 0&&(Gt=2),G.morphAttributes.color!==void 0&&(Gt=3);let Jt,ut,Dt,It;if(ot){let B=hs[ot];Jt=B.vertexShader,ut=B.fragmentShader}else{Jt=v.vertexShader,ut=v.fragmentShader;let B=a.getVertexShaderStage(v),st=a.getFragmentShaderStage(v);a.update(v,B,st),Dt=B.id,It=st.id}let Mt=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),ft=U.isInstancedMesh===!0,Ot=U.isBatchedMesh===!0,St=!!v.map,Ht=!!v.matcap,jt=!!k,ht=jt&&k.isPMREMTexture===!0,Tt=!!v.aoMap,Et=!!v.lightMap,Pt=!!v.bumpMap&&v.wireframe===!1,zt=!!v.normalMap,se=!!v.displacementMap,qt=!!v.emissiveMap,Zt=!!v.metalnessMap,le=!!v.roughnessMap,F=v.anisotropy>0,w=v.clearcoat>0,H=v.diffuseRoughness>0,q=v.dispersion>0,Y=v.retroreflectivity>0,O=v.iridescence>0,Z=v.sheen>0,$=v.transmission>0,K=F&&!!v.anisotropyMap,A=w&&!!v.clearcoatMap,E=w&&!!v.clearcoatNormalMap,z=w&&!!v.clearcoatRoughnessMap,at=H&&!!v.diffuseRoughnessMap,it=O&&!!v.iridescenceMap,yt=O&&!!v.iridescenceThicknessMap,At=Z&&!!v.sheenColorMap,pt=Z&&!!v.sheenRoughnessMap,xt=!!v.specularMap,wt=!!v.specularColorMap,V=!!v.specularIntensityMap,mt=$&&!!v.transmissionMap,dt=$&&!!v.thicknessMap,Vt=!!v.gradientMap,kt=!!v.alphaMap,Ft=v.alphaTest>0,te=!!v.alphaHash,ee=!!v.extensions,Ut=ls;v.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(Ut=i.toneMapping);let ie=ht?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ye={shaderID:ot,shaderType:v.type,shaderName:v.name,vertexShader:Jt,fragmentShader:ut,defines:v.defines,customVertexShaderID:Dt,customFragmentShaderID:It,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:j,batching:Ot,batchingColor:Ot&&U._colorsTexture!==null,instancing:ft,instancingColor:ft&&U.instanceColor!==null,instancingMorph:ft&&U.morphTexture!==null,outputColorSpace:Mt===null?i.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:Fe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:St,matcap:Ht,envMap:jt,envMapMode:jt&&k.mapping,envMapPMREM:ht,envMapMaxLod:ht?ie.length-1:null,envMapSize:ht?ie[0].width:null,aoMap:Tt,lightMap:Et,bumpMap:Pt,normalMap:zt,displacementMap:se,emissiveMap:qt,normalMapObjectSpace:zt&&v.normalMapType===Cp,normalMapTangentSpace:zt&&v.normalMapType===Ml,packedNormalMap:zt&&v.normalMapType===Ml&&q2(v.normalMap.format),metalnessMap:Zt,roughnessMap:le,anisotropy:F,anisotropyMap:K,clearcoat:w,clearcoatMap:A,clearcoatNormalMap:E,clearcoatRoughnessMap:z,diffuseRoughness:H,diffuseRoughnessMap:at,dispersion:q,retroreflection:Y,iridescence:O,iridescenceMap:it,iridescenceThicknessMap:yt,sheen:Z,sheenColorMap:At,sheenRoughnessMap:pt,specularMap:xt,specularColorMap:wt,specularIntensityMap:V,transmission:$,transmissionMap:mt,thicknessMap:dt,gradientMap:Vt,opaque:v.transparent===!1&&v.blending===Fo&&v.alphaToCoverage===!1,alphaMap:kt,alphaTest:Ft,alphaHash:te,combine:v.combine,mapUv:St&&d(v.map.channel),aoMapUv:Tt&&d(v.aoMap.channel),lightMapUv:Et&&d(v.lightMap.channel),bumpMapUv:Pt&&d(v.bumpMap.channel),normalMapUv:zt&&d(v.normalMap.channel),displacementMapUv:se&&d(v.displacementMap.channel),emissiveMapUv:qt&&d(v.emissiveMap.channel),metalnessMapUv:Zt&&d(v.metalnessMap.channel),roughnessMapUv:le&&d(v.roughnessMap.channel),anisotropyMapUv:K&&d(v.anisotropyMap.channel),clearcoatMapUv:A&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:it&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:At&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:pt&&d(v.sheenRoughnessMap.channel),specularMapUv:xt&&d(v.specularMap.channel),specularColorMapUv:wt&&d(v.specularColorMap.channel),specularIntensityMapUv:V&&d(v.specularIntensityMap.channel),transmissionMapUv:mt&&d(v.transmissionMap.channel),thicknessMapUv:dt&&d(v.thicknessMap.channel),alphaMapUv:kt&&d(v.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(zt||F),vertexNormals:!!G.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!G.attributes.uv&&(St||kt),fog:!!nt,useFog:v.fog===!0,fogExp2:!!nt&&nt.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||G.attributes.normal===void 0&&zt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:J,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Gt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:X.filter(B=>B.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ut,decodeVideoTexture:St&&v.map.isVideoTexture===!0&&Fe.getTransfer(v.map.colorSpace)===Ve,decodeVideoTextureEmissive:qt&&v.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(v.emissiveMap.colorSpace)===Ve,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===sn,flipSided:v.side===xn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ee&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&v.extensions.multiDraw===!0||Ot)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ye.vertexUv1s=l.has(1),ye.vertexUv2s=l.has(2),ye.vertexUv3s=l.has(3),l.clear(),ye}function g(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let N in v.defines)T.push(N),T.push(v.defines[N]);return v.isRawShaderMaterial===!1&&(p(T,v),m(T,v),T.push(i.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function p(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapPMREM),v.push(T.envMapMaxLod),v.push(T.envMapSize),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.diffuseRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.numLightProbeGrids),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function m(v,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){let T=f[v.type],N;if(T){let I=hs[T];N=Fs.clone(I.uniforms)}else N=v.uniforms;return N}function y(v,T){let N=h.get(T);return N!==void 0?++N.usedTimes:(N=new W2(i,T,v,s),c.push(N),h.set(T,N)),N}function M(v){if(--v.usedTimes===0){let T=c.indexOf(v);c[T]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function S(v){a.remove(v)}function b(){a.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:_,acquireProgram:y,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:b}}function Z2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function um(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function fm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,x,g,p,m){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:x,materialVariant:o(f),groupOrder:g,renderOrder:f.renderOrder,z:p,group:m},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=x,_.materialVariant=o(f),_.groupOrder=g,_.renderOrder=f.renderOrder,_.z=p,_.group=m),t++,_}function l(f,d,x,g,p,m,_){_.reversedDepth===!0&&(p=-p);let y=a(f,d,x,g,p,m);x.transmission>0?n.push(y):x.transparent===!0?s.push(y):e.push(y)}function c(f,d,x,g,p,m){let _=a(f,d,x,g,p,m);x.transmission>0?n.unshift(_):x.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||$2),n.length>1&&n.sort(d||um),s.length>1&&s.sort(d||um)}function u(){for(let f=t,d=i.length;f<d;f++){let x=i[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function J2(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new fm,i.set(n,[o])):s>=r.length?(o=new fm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function K2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new R,color:new ue};break;case"SpotLight":e={position:new R,direction:new R,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function Q2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var j2=0;function tM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function eM(i){let t=new K2,e=Q2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);let s=new R,r=new ce,o=new ce;function a(c){let h=0,u=0,f=0;for(let X=0;X<9;X++)n.probe[X].set(0,0,0);let d=0,x=0,g=0,p=0,m=0,_=0,y=0,M=0,S=0,b=0,v=0,T=0,N=0,I=0;c.sort(tM);for(let X=0,nt=c.length;X<nt;X++){let G=c[X],W=G.color,tt=G.intensity,k=G.distance,ot=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===sr?ot=G.shadow.map.texture:ot=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)h+=W.r*tt,u+=W.g*tt,f+=W.b*tt;else if(G.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(G.sh.coefficients[j],tt);I++}else if(G.isSunLight){let j=t.get(G);if(j.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let rt=G.shadow,gt=e.get(G);gt.shadowIntensity=rt.intensity,gt.shadowBias=rt.bias,gt.shadowNormalBias=rt.normalBias,gt.shadowRadius=rt.radius,gt.shadowMapSize.copy(rt.mapSize).multiply(rt.getFrameExtents()),n.sunShadow[x]=gt,n.sunShadowMap[x]=ot;let Gt=rt.getViewportCount();for(let Jt=0;Jt<Gt;Jt++)n.sunShadowMatrix[g+Jt]=rt.getMatrix(Jt),n.sunShadowCascade[g+Jt]=rt._cascadeData[Jt];g+=Gt,x++}n.sun[d]=j,d++}else if(G.isDirectionalLight){let j=t.get(G);if(j.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let rt=G.shadow,gt=e.get(G);gt.shadowIntensity=rt.intensity,gt.shadowBias=rt.bias,gt.shadowNormalBias=rt.normalBias,gt.shadowRadius=rt.radius,gt.shadowMapSize=rt.mapSize,n.directionalShadow[p]=gt,n.directionalShadowMap[p]=ot,n.directionalShadowMatrix[p]=G.shadow.matrix,S++}n.directional[p]=j,p++}else if(G.isSpotLight){let j=t.get(G);j.position.setFromMatrixPosition(G.matrixWorld),j.color.copy(W).multiplyScalar(tt),j.distance=k,j.coneCos=Math.cos(G.angle),j.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),j.decay=G.decay,n.spot[_]=j;let rt=G.shadow;if(G.map&&(n.spotLightMap[T]=G.map,T++,rt.updateMatrices(G),G.castShadow&&N++),n.spotLightMatrix[_]=rt.matrix,G.castShadow){let gt=e.get(G);gt.shadowIntensity=rt.intensity,gt.shadowBias=rt.bias,gt.shadowNormalBias=rt.normalBias,gt.shadowRadius=rt.radius,gt.shadowMapSize=rt.mapSize,n.spotShadow[_]=gt,n.spotShadowMap[_]=ot,v++}_++}else if(G.isRectAreaLight){let j=t.get(G);j.color.copy(W).multiplyScalar(tt),j.halfWidth.set(G.width*.5,0,0),j.halfHeight.set(0,G.height*.5,0),n.rectArea[y]=j,y++}else if(G.isPointLight){let j=t.get(G);if(j.color.copy(G.color).multiplyScalar(G.intensity),j.distance=G.distance,j.decay=G.decay,G.castShadow){let rt=G.shadow,gt=e.get(G);gt.shadowIntensity=rt.intensity,gt.shadowBias=rt.bias,gt.shadowNormalBias=rt.normalBias,gt.shadowRadius=rt.radius,gt.shadowMapSize=rt.mapSize,gt.shadowCameraNear=rt.camera.near,gt.shadowCameraFar=rt.camera.far,n.pointShadow[m]=gt,n.pointShadowMap[m]=ot,n.pointShadowMatrix[m]=G.shadow.matrix,b++}n.point[m]=j,m++}else if(G.isHemisphereLight){let j=t.get(G);j.skyColor.copy(G.color).multiplyScalar(tt),j.groundColor.copy(G.groundColor).multiplyScalar(tt),n.hemi[M]=j,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Qt.LTC_FLOAT_1,n.rectAreaLTC2=Qt.LTC_FLOAT_2):(n.rectAreaLTC1=Qt.LTC_HALF_1,n.rectAreaLTC2=Qt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let U=n.hash;(U.sunLength!==d||U.directionalLength!==p||U.pointLength!==m||U.spotLength!==_||U.rectAreaLength!==y||U.hemiLength!==M||U.numSunShadows!==x||U.numDirectionalShadows!==S||U.numPointShadows!==b||U.numSpotShadows!==v||U.numSpotMaps!==T||U.numLightProbes!==I)&&(n.sun.length=d,n.directional.length=p,n.spot.length=_,n.rectArea.length=y,n.point.length=m,n.hemi.length=M,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+T-N,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=I,U.sunLength=d,U.directionalLength=p,U.pointLength=m,U.spotLength=_,U.rectAreaLength=y,U.hemiLength=M,U.numSunShadows=x,U.numDirectionalShadows=S,U.numPointShadows=b,U.numSpotShadows=v,U.numSpotMaps=T,U.numLightProbes=I,n.version=j2++)}function l(c,h){let u=0,f=0,d=0,x=0,g=0,p=0,m=h.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){let M=c[_];if(M.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(M.isSpotLight){let S=n.spot[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),x++}else if(M.isRectAreaLight){let S=n.rectArea[g];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let S=n.hemi[p];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function dm(i){let t=new eM(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function nM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new dm(i),t.set(s,[a])):r>=o.length?(a=new dm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var iM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,rM=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],oM=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],pm=new ce,Sl=new R,md=new R;function aM(i,t,e){let n=new Qs,s=new bt,r=new bt,o=new rn,a=new jc,l=new th,c={},h=e.maxTextureSize,u={[ir]:xn,[xn]:ir,[sn]:sn},f=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:iM,fragmentShader:sM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let x=new fe;x.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Xt(x,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=al;let m=this.type;this.render=function(b,v,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===lp&&(me("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=al);let N=i.getRenderTarget(),I=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Is),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let nt=m!==this.type;nt&&v.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(W=>W.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,W=b.length;G<W;G++){let tt=b[G],k=tt.shadow;if(k===void 0){me("WebGLShadowMap:",tt,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let ot=k.getFrameExtents();s.multiply(ot),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,k.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=j,k.map===null||nt===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===No){if(tt.isPointLight){me("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new bn(s.x,s.y,{format:sr,type:On,minFilter:Jn,magFilter:Jn,generateMipmaps:!1}),k.map.texture.name=tt.name+".shadowMap",k.map.depthTexture=new As(s.x,s.y,Li),k.map.depthTexture.name=tt.name+".shadowMapDepth",k.map.depthTexture.format=ws,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Pn,k.map.depthTexture.magFilter=Pn}else tt.isPointLight?(k.map=new El(s.x),k.map.depthTexture=new Va(s.x,qi)):(k.map=new bn(s.x,s.y),k.map.depthTexture=new As(s.x,s.y,qi)),k.map.depthTexture.name=tt.name+".shadowMap",k.map.depthTexture.format=ws,this.type===al?(k.map.depthTexture.compareFunction=j?Jf:$f,k.map.depthTexture.minFilter=Jn,k.map.depthTexture.magFilter=Jn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Pn,k.map.depthTexture.magFilter=Pn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let rt=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();tt.isPointLight!==!0&&k.updateMatrices(tt,T);let gt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:T.layers;for(let Gt=0;Gt<rt;Gt++){let Jt=k.getCamera(Gt);if(tt.isPointLight){let ut=k.camera,Dt=k.matrix,It=tt.distance||ut.far;It!==ut.far&&(ut.far=It,ut.updateProjectionMatrix()),Sl.setFromMatrixPosition(tt.matrixWorld),ut.position.copy(Sl),md.copy(ut.position),md.add(rM[Gt]),ut.up.copy(oM[Gt]),ut.lookAt(md),ut.updateMatrixWorld(),Dt.makeTranslation(-Sl.x,-Sl.y,-Sl.z),pm.multiplyMatrices(ut.projectionMatrix,ut.matrixWorldInverse),k._frustum.setFromProjectionMatrix(pm,ut.coordinateSystem,ut.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,Gt),i.clear();else{Gt===0&&(i.setRenderTarget(k.map),i.clear());let ut=k.getViewport(Gt);o.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),X.viewport(o)}n=k.getFrustum(Gt),M(v,T,Jt,tt,gt,this.type)}k.isPointLightShadow!==!0&&this.type===No&&_(k,T),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(N,I,U)};function _(b,v){let T=t.update(g);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new bn(s.x,s.y,{format:sr,type:On}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(v,null,T,f,g,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(v,null,T,d,g,null)}function y(b,v,T,N){let I=null,U=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)I=U;else if(I=T.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let X=I.uuid,nt=v.uuid,G=c[X];G===void 0&&(G={},c[X]=G);let W=G[nt];W===void 0&&(W=I.clone(),G[nt]=W,v.addEventListener("dispose",S)),I=W}if(I.visible=v.visible,I.wireframe=v.wireframe,N===No?I.side=v.shadowSide!==null?v.shadowSide:v.side:I.side=v.shadowSide!==null?v.shadowSide:u[v.side],I.alphaMap=v.alphaMap,I.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,I.map=v.map,I.clipShadows=v.clipShadows,I.clippingPlanes=v.clippingPlanes,I.clipIntersection=v.clipIntersection,I.displacementMap=v.displacementMap,I.displacementScale=v.displacementScale,I.displacementBias=v.displacementBias,I.wireframeLinewidth=v.wireframeLinewidth,I.linewidth=v.linewidth,T.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let X=i.properties.get(I);X.light=T}return I}function M(b,v,T,N,I,U){if(b.visible===!1)return;if(b.layers.test(I)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===No)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let G=t.update(b),W=b.material;if(Array.isArray(W)){let tt=G.groups;for(let k=0,ot=tt.length;k<ot;k++){let j=tt[k],rt=W[j.materialIndex];if(rt&&rt.visible){let gt=y(b,rt,N,U);b.onBeforeShadow(i,b,v,T,G,gt,j),i.renderBufferDirect(T,null,G,gt,b,j),b.onAfterShadow(i,b,v,T,G,gt,j)}}}else if(W.visible){let tt=y(b,W,N,U);b.onBeforeShadow(i,b,v,T,G,tt,null),i.renderBufferDirect(T,null,G,tt,b,null),b.onAfterShadow(i,b,v,T,G,tt,null)}}let nt=b.children;for(let G=0,W=nt.length;G<W;G++)M(nt[G],v,T,N,I,U)}function S(b){b.target.removeEventListener("dispose",S);for(let T in c){let N=c[T],I=b.target.uuid;I in N&&(N[I].dispose(),delete N[I])}}}function lM(i,t){function e(){let V=!1,mt=new rn,dt=null,Vt=new rn(0,0,0,0);return{setMask:function(kt){dt!==kt&&!V&&(i.colorMask(kt,kt,kt,kt),dt=kt)},setLocked:function(kt){V=kt},setClear:function(kt,Ft,te,ee,Ut){Ut===!0&&(kt*=ee,Ft*=ee,te*=ee),mt.set(kt,Ft,te,ee),Vt.equals(mt)===!1&&(i.clearColor(kt,Ft,te,ee),Vt.copy(mt))},reset:function(){V=!1,dt=null,Vt.set(-1,0,0,0)}}}function n(){let V=!1,mt=!1,dt=null,Vt=null,kt=null;return{setReversed:function(Ft){if(mt!==Ft){let te=t.get("EXT_clip_control");Ft?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),mt=Ft;let ee=kt;kt=null,this.setClear(ee)}},getReversed:function(){return mt},setTest:function(Ft){Ft?J(i.DEPTH_TEST):ft(i.DEPTH_TEST)},setMask:function(Ft){dt!==Ft&&!V&&(i.depthMask(Ft),dt=Ft)},setFunc:function(Ft){if(mt&&(Ft=Hp[Ft]),Vt!==Ft){switch(Ft){case Pc:i.depthFunc(i.NEVER);break;case Lc:i.depthFunc(i.ALWAYS);break;case Dc:i.depthFunc(i.LESS);break;case xo:i.depthFunc(i.LEQUAL);break;case Nc:i.depthFunc(i.EQUAL);break;case Fc:i.depthFunc(i.GEQUAL);break;case Uc:i.depthFunc(i.GREATER);break;case Bc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Vt=Ft}},setLocked:function(Ft){V=Ft},setClear:function(Ft){kt!==Ft&&(kt=Ft,mt&&(Ft=1-Ft),i.clearDepth(Ft))},reset:function(){V=!1,dt=null,Vt=null,kt=null,mt=!1}}}function s(){let V=!1,mt=null,dt=null,Vt=null,kt=null,Ft=null,te=null,ee=null,Ut=null;return{setTest:function(ie){V||(ie?J(i.STENCIL_TEST):ft(i.STENCIL_TEST))},setMask:function(ie){mt!==ie&&!V&&(i.stencilMask(ie),mt=ie)},setFunc:function(ie,ye,B){(dt!==ie||Vt!==ye||kt!==B)&&(i.stencilFunc(ie,ye,B),dt=ie,Vt=ye,kt=B)},setOp:function(ie,ye,B){(Ft!==ie||te!==ye||ee!==B)&&(i.stencilOp(ie,ye,B),Ft=ie,te=ye,ee=B)},setLocked:function(ie){V=ie},setClear:function(ie){Ut!==ie&&(i.clearStencil(ie),Ut=ie)},reset:function(){V=!1,mt=null,dt=null,Vt=null,kt=null,Ft=null,te=null,ee=null,Ut=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,x=[],g=null,p=!1,m=null,_=null,y=null,M=null,S=null,b=null,v=null,T=new ue(0,0,0),N=0,I=!1,U=null,X=null,nt=null,G=null,W=null,tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,ot=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(j)[1]),k=ot>=1):j.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),k=ot>=2);let rt=null,gt={},Gt=i.getParameter(i.SCISSOR_BOX),Jt=i.getParameter(i.VIEWPORT),ut=new rn().fromArray(Gt),Dt=new rn().fromArray(Jt);function It(V,mt,dt,Vt){let kt=new Uint8Array(4),Ft=i.createTexture();i.bindTexture(V,Ft),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<dt;te++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,Vt,0,i.RGBA,i.UNSIGNED_BYTE,kt):i.texImage2D(mt+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,kt);return Ft}let Mt={};Mt[i.TEXTURE_2D]=It(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=It(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=It(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=It(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(xo),Pt(!1),zt(Of),J(i.CULL_FACE),Tt(Is);function J(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function ft(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function Ot(V,mt){return f[V]!==mt?(i.bindFramebuffer(V,mt),f[V]=mt,V===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=mt),V===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function St(V,mt){let dt=x,Vt=!1;if(V){dt=d.get(mt),dt===void 0&&(dt=[],d.set(mt,dt));let kt=V.textures;if(dt.length!==kt.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let Ft=0,te=kt.length;Ft<te;Ft++)dt[Ft]=i.COLOR_ATTACHMENT0+Ft;dt.length=kt.length,Vt=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,Vt=!0);Vt&&i.drawBuffers(dt)}function Ht(V){return g!==V?(i.useProgram(V),g=V,!0):!1}let jt={[Ar]:i.FUNC_ADD,[cp]:i.FUNC_SUBTRACT,[hp]:i.FUNC_REVERSE_SUBTRACT};jt[up]=i.MIN,jt[fp]=i.MAX;let ht={[dp]:i.ZERO,[Bo]:i.ONE,[pp]:i.SRC_COLOR,[kf]:i.SRC_ALPHA,[vp]:i.SRC_ALPHA_SATURATE,[yp]:i.DST_COLOR,[gp]:i.DST_ALPHA,[mp]:i.ONE_MINUS_SRC_COLOR,[Cr]:i.ONE_MINUS_SRC_ALPHA,[_p]:i.ONE_MINUS_DST_COLOR,[xp]:i.ONE_MINUS_DST_ALPHA,[Mp]:i.CONSTANT_COLOR,[Sp]:i.ONE_MINUS_CONSTANT_COLOR,[bp]:i.CONSTANT_ALPHA,[Ep]:i.ONE_MINUS_CONSTANT_ALPHA};function Tt(V,mt,dt,Vt,kt,Ft,te,ee,Ut,ie){if(V===Is){p===!0&&(ft(i.BLEND),p=!1);return}if(p===!1&&(J(i.BLEND),p=!0),V!==Uo){if(V!==m||ie!==I){if((_!==Ar||S!==Ar)&&(i.blendEquation(i.FUNC_ADD),_=Ar,S=Ar),ie)switch(V){case Fo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _n:i.blendFunc(i.ONE,i.ONE);break;case Hf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Me("WebGLState: Invalid blending: ",V);break}else switch(V){case Fo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _n:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hf:Me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zf:Me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Me("WebGLState: Invalid blending: ",V);break}y=null,M=null,b=null,v=null,T.set(0,0,0),N=0,m=V,I=ie}return}kt=kt||mt,Ft=Ft||dt,te=te||Vt,(mt!==_||kt!==S)&&(i.blendEquationSeparate(jt[mt],jt[kt]),_=mt,S=kt),(dt!==y||Vt!==M||Ft!==b||te!==v)&&(i.blendFuncSeparate(ht[dt],ht[Vt],ht[Ft],ht[te]),y=dt,M=Vt,b=Ft,v=te),(ee.equals(T)===!1||Ut!==N)&&(i.blendColor(ee.r,ee.g,ee.b,Ut),T.copy(ee),N=Ut),m=V,I=!1}function Et(V,mt){V.side===sn?ft(i.CULL_FACE):J(i.CULL_FACE);let dt=V.side===xn;mt&&(dt=!dt),Pt(dt),V.blending===Fo&&V.transparent===!1?Tt(Is):Tt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Vt=V.stencilWrite;a.setTest(Vt),Vt&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),qt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(V){U!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),U=V)}function zt(V){V!==op?(J(i.CULL_FACE),V!==X&&(V===Of?i.cullFace(i.BACK):V===ap?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ft(i.CULL_FACE),X=V}function se(V){V!==nt&&(k&&i.lineWidth(V),nt=V)}function qt(V,mt,dt){V?(J(i.POLYGON_OFFSET_FILL),(G!==mt||W!==dt)&&(G=mt,W=dt,o.getReversed()&&(mt=-mt,dt=-dt),i.polygonOffset(mt,dt))):ft(i.POLYGON_OFFSET_FILL)}function Zt(V){V?J(i.SCISSOR_TEST):ft(i.SCISSOR_TEST)}function le(V){V===void 0&&(V=i.TEXTURE0+tt-1),rt!==V&&(i.activeTexture(V),rt=V)}function F(V,mt,dt){dt===void 0&&(rt===null?dt=i.TEXTURE0+tt-1:dt=rt);let Vt=gt[dt];Vt===void 0&&(Vt={type:void 0,texture:void 0},gt[dt]=Vt),(Vt.type!==V||Vt.texture!==mt)&&(rt!==dt&&(i.activeTexture(dt),rt=dt),i.bindTexture(V,mt||Mt[V]),Vt.type=V,Vt.texture=mt)}function w(){let V=gt[rt];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function H(){try{i.compressedTexImage2D(...arguments)}catch(V){Me("WebGLState:",V)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(V){Me("WebGLState:",V)}}function Y(){try{i.texSubImage2D(...arguments)}catch(V){Me("WebGLState:",V)}}function O(){try{i.texSubImage3D(...arguments)}catch(V){Me("WebGLState:",V)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(V){Me("WebGLState:",V)}}function $(){try{i.compressedTexSubImage3D(...arguments)}catch(V){Me("WebGLState:",V)}}function K(){try{i.texStorage2D(...arguments)}catch(V){Me("WebGLState:",V)}}function A(){try{i.texStorage3D(...arguments)}catch(V){Me("WebGLState:",V)}}function E(){try{i.texImage2D(...arguments)}catch(V){Me("WebGLState:",V)}}function z(){try{i.texImage3D(...arguments)}catch(V){Me("WebGLState:",V)}}function at(V){return u[V]!==void 0?u[V]:i.getParameter(V)}function it(V,mt){u[V]!==mt&&(i.pixelStorei(V,mt),u[V]=mt)}function yt(V){ut.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),ut.copy(V))}function At(V){Dt.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Dt.copy(V))}function pt(V,mt){let dt=c.get(mt);dt===void 0&&(dt=new WeakMap,c.set(mt,dt));let Vt=dt.get(V);Vt===void 0&&(Vt=i.getUniformBlockIndex(mt,V.name),i.uniformBlockBinding(mt,Vt,Vt),dt.set(V,Vt))}function xt(V,mt,dt){let kt=c.get(mt).get(V);l[kt]!==dt&&(i.bindBufferBase(i.UNIFORM_BUFFER,kt,dt),l[kt]=dt)}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},rt=null,gt={},f={},l={},d=new WeakMap,x=[],g=null,p=!1,m=null,_=null,y=null,M=null,S=null,b=null,v=null,T=new ue(0,0,0),N=0,I=!1,U=null,X=null,nt=null,G=null,W=null,ut.set(0,0,i.canvas.width,i.canvas.height),Dt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:ft,bindFramebuffer:Ot,drawBuffers:St,useProgram:Ht,setBlending:Tt,setMaterial:Et,setFlipSided:Pt,setCullFace:zt,setLineWidth:se,setPolygonOffset:qt,setScissorTest:Zt,activeTexture:le,bindTexture:F,unbindTexture:w,compressedTexImage2D:H,compressedTexImage3D:q,texImage2D:E,texImage3D:z,pixelStorei:it,getParameter:at,updateUBOMapping:pt,uniformBlockBinding:xt,texStorage2D:K,texStorage3D:A,texSubImage2D:Y,texSubImage3D:O,compressedTexSubImage2D:Z,compressedTexSubImage3D:$,scissor:yt,viewport:At,reset:wt}}function cM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,h=new WeakMap,u=new Set,f,d=new WeakMap,x=new Set,g=new FinalizationRegistry(A=>x.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,E){return p?new OffscreenCanvas(A,E):La("canvas")}function _(A,E,z){let at=1,it=K(A);if((it.width>z||it.height>z)&&(at=z/Math.max(it.width,it.height)),at<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let yt=Math.floor(at*it.width),At=Math.floor(at*it.height);f===void 0&&(f=m(yt,At));let pt=E?m(yt,At):f;return pt.width=yt,pt.height=At,pt.getContext("2d").drawImage(A,0,0,yt,At),me("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+yt+"x"+At+")."),pt}else return"data"in A&&me("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),A;return A}function y(A){return A.generateMipmaps}function M(A){i.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(A,E,z,at,it,yt=!1){if(A!==null){if(i[A]!==void 0)return i[A];me("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let At;at&&(At=t.get("EXT_texture_norm16"),At||me("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pt=E;if(E===i.RED&&(z===i.FLOAT&&(pt=i.R32F),z===i.HALF_FLOAT&&(pt=i.R16F),z===i.UNSIGNED_BYTE&&(pt=i.R8),z===i.UNSIGNED_SHORT&&At&&(pt=At.R16_EXT),z===i.SHORT&&At&&(pt=At.R16_SNORM_EXT)),E===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(pt=i.R8UI),z===i.UNSIGNED_SHORT&&(pt=i.R16UI),z===i.UNSIGNED_INT&&(pt=i.R32UI),z===i.BYTE&&(pt=i.R8I),z===i.SHORT&&(pt=i.R16I),z===i.INT&&(pt=i.R32I)),E===i.RG&&(z===i.FLOAT&&(pt=i.RG32F),z===i.HALF_FLOAT&&(pt=i.RG16F),z===i.UNSIGNED_BYTE&&(pt=i.RG8),z===i.UNSIGNED_SHORT&&At&&(pt=At.RG16_EXT),z===i.SHORT&&At&&(pt=At.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(pt=i.RG8UI),z===i.UNSIGNED_SHORT&&(pt=i.RG16UI),z===i.UNSIGNED_INT&&(pt=i.RG32UI),z===i.BYTE&&(pt=i.RG8I),z===i.SHORT&&(pt=i.RG16I),z===i.INT&&(pt=i.RG32I)),E===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(pt=i.RGB8UI),z===i.UNSIGNED_SHORT&&(pt=i.RGB16UI),z===i.UNSIGNED_INT&&(pt=i.RGB32UI),z===i.BYTE&&(pt=i.RGB8I),z===i.SHORT&&(pt=i.RGB16I),z===i.INT&&(pt=i.RGB32I)),E===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(pt=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(pt=i.RGBA16UI),z===i.UNSIGNED_INT&&(pt=i.RGBA32UI),z===i.BYTE&&(pt=i.RGBA8I),z===i.SHORT&&(pt=i.RGBA16I),z===i.INT&&(pt=i.RGBA32I)),E===i.RGB&&(z===i.UNSIGNED_SHORT&&At&&(pt=At.RGB16_EXT),z===i.SHORT&&At&&(pt=At.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(pt=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(pt=i.R11F_G11F_B10F)),E===i.RGBA){let xt=yt?Pa:Fe.getTransfer(it);z===i.FLOAT&&(pt=i.RGBA32F),z===i.HALF_FLOAT&&(pt=i.RGBA16F),z===i.UNSIGNED_BYTE&&(pt=xt===Ve?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&At&&(pt=At.RGBA16_EXT),z===i.SHORT&&At&&(pt=At.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(pt=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(pt=i.RGB5_A1)}return(pt===i.R16F||pt===i.R32F||pt===i.RG16F||pt===i.RG32F||pt===i.RGBA16F||pt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function v(A,E){let z;return A?E===null||E===qi||E===Lr?z=i.DEPTH24_STENCIL8:E===Li?z=i.DEPTH32F_STENCIL8:E===Ho&&(z=i.DEPTH24_STENCIL8,me("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===qi||E===Lr?z=i.DEPTH_COMPONENT24:E===Li?z=i.DEPTH_COMPONENT32F:E===Ho&&(z=i.DEPTH_COMPONENT16),z}function T(A,E){return y(A)===!0||A.isFramebufferTexture&&A.minFilter!==Pn&&A.minFilter!==Jn?Math.log2(Math.max(E.width,E.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?E.mipmaps.length:1}function N(A){let E=new WeakRef(A);n.get(A).__ref=E,x.add(E),g.register(A,E,E)}function I(A){let E=n.get(A).__ref;E!==void 0&&(x.delete(E),g.unregister(E))}function U(A){nt(A.target)}function X(A){G(A.target)}function nt(A){A.removeEventListener("dispose",U),I(A),tt(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function G(A){A.removeEventListener("dispose",X),I(A),ot(A)}function W(){for(let A of x){let E=A.deref();E!==void 0&&(E.isRenderTarget===!0?G(E):nt(E))}x.clear(),u.clear()}function tt(A){let E=n.get(A);if(E.__webglInit===void 0)return;let z=A.source,at=d.get(z);if(at){let it=at[E.__cacheKey];it.usedTimes--,it.usedTimes===0&&k(A),Object.keys(at).length===0&&d.delete(z)}n.remove(A)}function k(A){let E=n.get(A);i.deleteTexture(E.__webglTexture);let z=A.source,at=d.get(z);delete at[E.__cacheKey],o.memory.textures--}function ot(A){let E=n.get(A);E.__depthDisposeCallback&&E.__depthDisposeCallback();let z=A.depthTexture;if(z&&z.renderTarget===A&&nt(z),A.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(E.__webglFramebuffer[it]))for(let yt=0;yt<E.__webglFramebuffer[it].length;yt++)i.deleteFramebuffer(E.__webglFramebuffer[it][yt]);else i.deleteFramebuffer(E.__webglFramebuffer[it]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[it])}else{if(Array.isArray(E.__webglFramebuffer))for(let it=0;it<E.__webglFramebuffer.length;it++)i.deleteFramebuffer(E.__webglFramebuffer[it]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let it=0;it<E.__webglColorRenderbuffer.length;it++)E.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[it]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let at=A.textures;for(let it=0,yt=at.length;it<yt;it++){let At=n.get(at[it]);At.__webglTexture&&(i.deleteTexture(At.__webglTexture),o.memory.textures--),n.remove(at[it])}n.remove(A)}let j=0;function rt(){j=0}function gt(){return j}function Gt(A){j=A}function Jt(){let A=j;return A>=s.maxTextures&&me("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,A}function ut(A){let E=[];return E.push(A.wrapS),E.push(A.wrapT),E.push(A.wrapR||0),E.push(A.magFilter),E.push(A.minFilter),E.push(A.anisotropy),E.push(A.internalFormat),E.push(A.format),E.push(A.type),E.push(A.generateMipmaps),E.push(A.mipmapsAutoUpdate),E.push(A.premultiplyAlpha),E.push(A.flipY),E.push(A.unpackAlignment),E.push(A.colorSpace),E.join()}function Dt(A,E){let z=n.get(A);if(A.isVideoTexture&&Z(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){let at=A.image;if(at===null)me("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)me("WebGLRenderer: Texture marked for update but image is incomplete");else{Et(z,A,E);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+E)}function It(A,E){let z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){Et(z,A,E);return}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+E)}function Mt(A,E){let z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){Et(z,A,E);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+E)}function J(A,E){let z=n.get(A);if(A.version>0&&z.__version!==A.version){Pt(z,A,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+E)}let ft={[ri]:i.REPEAT,[si]:i.CLAMP_TO_EDGE,[Oc]:i.MIRRORED_REPEAT},Ot={[Pn]:i.NEAREST,[Rp]:i.NEAREST_MIPMAP_NEAREST,[pl]:i.NEAREST_MIPMAP_LINEAR,[Jn]:i.LINEAR,[gh]:i.LINEAR_MIPMAP_NEAREST,[Ps]:i.LINEAR_MIPMAP_LINEAR},St={[Pp]:i.NEVER,[Kf]:i.ALWAYS,[Lp]:i.LESS,[$f]:i.LEQUAL,[Dp]:i.EQUAL,[Jf]:i.GEQUAL,[Np]:i.GREATER,[Fp]:i.NOTEQUAL};function Ht(A,E){if(E.type===Li&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Jn||E.magFilter===gh||E.magFilter===pl||E.magFilter===Ps||E.minFilter===Jn||E.minFilter===gh||E.minFilter===pl||E.minFilter===Ps)&&me("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,ft[E.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ft[E.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ft[E.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Ot[E.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Ot[E.minFilter]),E.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,St[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Pn||E.minFilter!==pl&&E.minFilter!==Ps||E.type===Li&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function jt(A,E){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,E.addEventListener("dispose",U),N(E));let at=E.source,it=d.get(at);it===void 0&&(it={},d.set(at,it));let yt=ut(E);if(yt!==A.__cacheKey){it[yt]===void 0&&(it[yt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),it[yt].usedTimes++;let At=it[A.__cacheKey];At!==void 0&&(it[A.__cacheKey].usedTimes--,At.usedTimes===0&&k(E)),A.__cacheKey=yt,A.__webglTexture=it[yt].texture}return z}function ht(A,E,z){return Math.floor(Math.floor(A/z)/E)}function Tt(A,E,z,at){let yt=A.updateRanges;if(yt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,z,at,E.data);else{yt.sort((V,mt)=>V.start-mt.start);let At=0;for(let V=1;V<yt.length;V++){let mt=yt[At],dt=yt[V],Vt=mt.start+mt.count,kt=ht(dt.start,E.width,4),Ft=ht(mt.start,E.width,4);dt.start<=Vt+1&&kt===Ft&&ht(dt.start+dt.count-1,E.width,4)===kt?mt.count=Math.max(mt.count,dt.start+dt.count-mt.start):(++At,yt[At]=dt)}yt.length=At+1;let pt=e.getParameter(i.UNPACK_ROW_LENGTH),xt=e.getParameter(i.UNPACK_SKIP_PIXELS),wt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let V=0,mt=yt.length;V<mt;V++){let dt=yt[V],Vt=Math.floor(dt.start/4),kt=Math.ceil(dt.count/4),Ft=Vt%E.width,te=Math.floor(Vt/E.width),ee=kt,Ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,te),e.texSubImage2D(i.TEXTURE_2D,0,Ft,te,ee,Ut,z,at,E.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,pt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,wt)}}function Et(A,E,z){let at=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(at=i.TEXTURE_3D);let it=jt(A,E),yt=E.source;e.bindTexture(at,A.__webglTexture,i.TEXTURE0+z);let At=n.get(yt);if(yt.version!==At.__version||it===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let Ut=Fe.getPrimaries(Fe.workingColorSpace),ie=E.colorSpace===Ds?null:Fe.getPrimaries(E.colorSpace),ye=E.colorSpace===Ds||Ut===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let xt=_(E.image,!1,s.maxTextureSize);xt=$(E,xt);let wt=r.convert(E.format,E.colorSpace),V=r.convert(E.type),mt=b(E.internalFormat,wt,V,E.normalized,E.colorSpace,E.isVideoTexture);Ht(at,E);let dt,Vt=E.mipmaps,kt=E.isVideoTexture!==!0,Ft=At.__version===void 0||it===!0,te=yt.dataReady,ee=T(E,xt);if(E.isDepthTexture)mt=v(E.format===Ls,E.type),Ft&&(kt?e.texStorage2D(i.TEXTURE_2D,1,mt,xt.width,xt.height):e.texImage2D(i.TEXTURE_2D,0,mt,xt.width,xt.height,0,wt,V,null));else if(E.isDataTexture)if(Vt.length>0){kt&&Ft&&e.texStorage2D(i.TEXTURE_2D,ee,mt,Vt[0].width,Vt[0].height);for(let Ut=0,ie=Vt.length;Ut<ie;Ut++)dt=Vt[Ut],kt?te&&e.texSubImage2D(i.TEXTURE_2D,Ut,0,0,dt.width,dt.height,wt,V,dt.data):e.texImage2D(i.TEXTURE_2D,Ut,mt,dt.width,dt.height,0,wt,V,dt.data);E.generateMipmaps=!1}else kt?(Ft&&e.texStorage2D(i.TEXTURE_2D,ee,mt,xt.width,xt.height),te&&Tt(E,xt,wt,V)):e.texImage2D(i.TEXTURE_2D,0,mt,xt.width,xt.height,0,wt,V,xt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){kt&&Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,mt,Vt[0].width,Vt[0].height,xt.depth);for(let Ut=0,ie=Vt.length;Ut<ie;Ut++)if(dt=Vt[Ut],E.format!==Yi)if(wt!==null)if(kt){if(te)if(E.layerUpdates.size>0){let ye=ld(dt.width,dt.height,E.format,E.type);for(let B of E.layerUpdates){let st=dt.data.subarray(B*ye/dt.data.BYTES_PER_ELEMENT,(B+1)*ye/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ut,0,0,B,dt.width,dt.height,1,wt,st)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ut,0,0,0,dt.width,dt.height,xt.depth,wt,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ut,mt,dt.width,dt.height,xt.depth,0,dt.data,0,0);else me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?te&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ut,0,0,0,dt.width,dt.height,xt.depth,wt,V,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ut,mt,dt.width,dt.height,xt.depth,0,wt,V,dt.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{kt&&Ft&&e.texStorage2D(i.TEXTURE_2D,ee,mt,Vt[0].width,Vt[0].height);for(let Ut=0,ie=Vt.length;Ut<ie;Ut++)dt=Vt[Ut],E.format!==Yi?wt!==null?kt?te&&e.compressedTexSubImage2D(i.TEXTURE_2D,Ut,0,0,dt.width,dt.height,wt,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,Ut,mt,dt.width,dt.height,0,dt.data):me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?te&&e.texSubImage2D(i.TEXTURE_2D,Ut,0,0,dt.width,dt.height,wt,V,dt.data):e.texImage2D(i.TEXTURE_2D,Ut,mt,dt.width,dt.height,0,wt,V,dt.data)}else if(E.isDataArrayTexture)if(kt){if(Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,mt,xt.width,xt.height,xt.depth),te)if(E.layerUpdates.size>0){let Ut=ld(xt.width,xt.height,E.format,E.type);for(let ie of E.layerUpdates){let ye=xt.data.subarray(ie*Ut/xt.data.BYTES_PER_ELEMENT,(ie+1)*Ut/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,xt.width,xt.height,1,wt,V,ye)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,wt,V,xt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,mt,xt.width,xt.height,xt.depth,0,wt,V,xt.data);else if(E.isData3DTexture)kt?(Ft&&e.texStorage3D(i.TEXTURE_3D,ee,mt,xt.width,xt.height,xt.depth),te&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,wt,V,xt.data)):e.texImage3D(i.TEXTURE_3D,0,mt,xt.width,xt.height,xt.depth,0,wt,V,xt.data);else if(E.isFramebufferTexture){if(Ft)if(kt)e.texStorage2D(i.TEXTURE_2D,ee,mt,xt.width,xt.height);else{let Ut=xt.width,ie=xt.height;for(let ye=0;ye<ee;ye++)e.texImage2D(i.TEXTURE_2D,ye,mt,Ut,ie,0,wt,V,null),Ut>>=1,ie>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let Ut=i.canvas;if(Ut.hasAttribute("layoutsubtree")||Ut.setAttribute("layoutsubtree","true"),xt.parentNode!==Ut){Ut.appendChild(xt),u.add(E),Ut.onpaint=ie=>{let ye=ie.changedElements;for(let B of u)ye.includes(B.image)&&(B.needsUpdate=!0)},Ut.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,xt);else{let ye=i.RGBA,B=i.RGBA,st=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ye,B,st,xt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Vt.length>0){if(kt&&Ft){let Ut=K(Vt[0]);e.texStorage2D(i.TEXTURE_2D,ee,mt,Ut.width,Ut.height)}for(let Ut=0,ie=Vt.length;Ut<ie;Ut++)dt=Vt[Ut],kt?te&&e.texSubImage2D(i.TEXTURE_2D,Ut,0,0,wt,V,dt):e.texImage2D(i.TEXTURE_2D,Ut,mt,wt,V,dt);E.generateMipmaps=!1}else if(kt){if(Ft){let Ut=K(xt);e.texStorage2D(i.TEXTURE_2D,ee,mt,Ut.width,Ut.height)}te&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,V,xt)}else e.texImage2D(i.TEXTURE_2D,0,mt,wt,V,xt);y(E)&&E.mipmapsAutoUpdate===!0&&M(at),At.__version=yt.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function Pt(A,E,z){if(E.image.length!==6)return;let at=jt(A,E),it=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+z);let yt=n.get(it);if(it.version!==yt.__version||at===!0){e.activeTexture(i.TEXTURE0+z);let At=Fe.getPrimaries(Fe.workingColorSpace),pt=E.colorSpace===Ds?null:Fe.getPrimaries(E.colorSpace),xt=E.colorSpace===Ds||At===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let wt=E.isCompressedTexture||E.image[0].isCompressedTexture,V=E.image[0]&&E.image[0].isDataTexture,mt=[];for(let B=0;B<6;B++)!wt&&!V?mt[B]=_(E.image[B],!0,s.maxCubemapSize):mt[B]=V?E.image[B].image:E.image[B],mt[B]=$(E,mt[B]);let dt=mt[0],Vt=r.convert(E.format,E.colorSpace),kt=r.convert(E.type),Ft=b(E.internalFormat,Vt,kt,E.normalized,E.colorSpace),te=E.isVideoTexture!==!0,ee=yt.__version===void 0||at===!0,Ut=it.dataReady,ie=T(E,dt);Ht(i.TEXTURE_CUBE_MAP,E);let ye;if(E.isDepthTexture){if(Ft=v(E.format===Ls,E.type),ee)if(te)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ft,dt.width,dt.height);else for(let B=0;B<6;B++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,Ft,dt.width,dt.height,0,Vt,kt,null)}else if(wt){te&&ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,Ft,dt.width,dt.height);for(let B=0;B<6;B++){ye=mt[B].mipmaps;for(let st=0;st<ye.length;st++){let _t=ye[st];E.format!==Yi?Vt!==null?te?Ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,st,0,0,_t.width,_t.height,Vt,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,st,Ft,_t.width,_t.height,0,_t.data):me("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,st,0,0,_t.width,_t.height,Vt,kt,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,st,Ft,_t.width,_t.height,0,Vt,kt,_t.data)}}}else{if(ye=E.mipmaps,te&&ee){ye.length>0&&ie++;let B=K(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,Ft,B.width,B.height)}for(let B=0;B<6;B++)if(V){te?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,0,0,mt[B].width,mt[B].height,Vt,kt,mt[B].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,Ft,mt[B].width,mt[B].height,0,Vt,kt,mt[B].data);for(let st=0;st<ye.length;st++){let Ct=ye[st].image[B].image;te?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,st+1,0,0,Ct.width,Ct.height,Vt,kt,Ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,st+1,Ft,Ct.width,Ct.height,0,Vt,kt,Ct.data)}}else{te?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,0,0,Vt,kt,mt[B]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,Ft,Vt,kt,mt[B]);for(let st=0;st<ye.length;st++){let _t=ye[st];te?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,st+1,0,0,Vt,kt,_t.image[B]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,st+1,Ft,Vt,kt,_t.image[B])}}}y(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),yt.__version=it.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function zt(A,E,z,at,it,yt){let At=r.convert(z.format,z.colorSpace),pt=r.convert(z.type),xt=b(z.internalFormat,At,pt,z.normalized,z.colorSpace),wt=n.get(E),V=n.get(z);if(V.__renderTarget=E,!wt.__hasExternalTextures){let mt=Math.max(1,E.width>>yt),dt=Math.max(1,E.height>>yt);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,yt,xt,mt,dt,E.depth,0,At,pt,null):e.texImage2D(it,yt,xt,mt,dt,0,At,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),O(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,it,V.__webglTexture,0,Y(E)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,it,V.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(A,E,z){if(i.bindRenderbuffer(i.RENDERBUFFER,A),E.depthBuffer){let at=E.depthTexture,it=at&&at.isDepthTexture?at.type:null,yt=v(E.stencilBuffer,it),At=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;O(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Y(E),yt,E.width,E.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Y(E),yt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,yt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,A)}else{let at=E.textures;for(let it=0;it<at.length;it++){let yt=at[it],At=r.convert(yt.format,yt.colorSpace),pt=r.convert(yt.type),xt=b(yt.internalFormat,At,pt,yt.normalized,yt.colorSpace);O(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Y(E),xt,E.width,E.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Y(E),xt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,xt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qt(A,E,z){let at=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(E.depthTexture);it.__renderTarget=E;let yt=at?E.depthTexture.image[0]:E.depthTexture.image;(!it.__webglTexture||yt.width!==E.width||yt.height!==E.height)&&(yt.width=E.width,yt.height=E.height,E.depthTexture.needsUpdate=!0),at?J(E.depthTexture,0):Dt(E.depthTexture,0);let At=it.__webglTexture,pt=Y(E),xt=at?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,wt=E.depthTexture.format===Ls?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===ws)O(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,xt,At,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,wt,xt,At,0);else if(E.depthTexture.format===Ls)O(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,xt,At,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,wt,xt,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zt(A){let E=n.get(A),z=A.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==A.depthTexture){let at=A.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),at){let it=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,at.removeEventListener("dispose",it)};at.addEventListener("dispose",it),E.__depthDisposeCallback=it}E.__boundDepthTexture=at}if(A.depthTexture&&!E.__autoAllocateDepthBuffer)if(z)for(let at=0;at<6;at++)qt(E.__webglFramebuffer[at],A,at);else A.texture.mipmaps.length>0?qt(E.__webglFramebuffer[0],A,0):qt(E.__webglFramebuffer,A,0);else if(z){E.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[at]),E.__webglDepthbuffer[at]===void 0)E.__webglDepthbuffer[at]=i.createRenderbuffer(),se(E.__webglDepthbuffer[at],A,!1);else{let it=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=E.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,yt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),se(E.__webglDepthbuffer,A,!1);else{let it=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function le(A,E,z){let at=n.get(A);E!==void 0&&zt(at.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Zt(A)}function F(A){let E=A.texture,z=n.get(A),at=n.get(E);A.addEventListener("dispose",X),N(A);let it=A.textures,yt=A.isWebGLCubeRenderTarget===!0,At=it.length>1;if(At||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=E.version,o.memory.textures++),yt){z.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(E.mipmaps.length>0){z.__webglFramebuffer[pt]=[];for(let xt=0;xt<E.mipmaps.length;xt++)z.__webglFramebuffer[pt][xt]=i.createFramebuffer()}else z.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(E.mipmaps.length>0){z.__webglFramebuffer=[];for(let pt=0;pt<E.mipmaps.length;pt++)z.__webglFramebuffer[pt]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(At)for(let pt=0,xt=it.length;pt<xt;pt++){let wt=n.get(it[pt]);wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&O(A)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let pt=0;pt<it.length;pt++){let xt=it[pt];z.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[pt]);let wt=r.convert(xt.format,xt.colorSpace),V=r.convert(xt.type),mt=b(xt.internalFormat,wt,V,xt.normalized,xt.colorSpace,A.isXRRenderTarget===!0),dt=Y(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,mt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,z.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),se(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),Ht(i.TEXTURE_CUBE_MAP,E);for(let pt=0;pt<6;pt++)if(E.mipmaps.length>0)for(let xt=0;xt<E.mipmaps.length;xt++)zt(z.__webglFramebuffer[pt][xt],A,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,xt);else zt(z.__webglFramebuffer[pt],A,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);y(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(At){for(let pt=0,xt=it.length;pt<xt;pt++){let wt=it[pt],V=n.get(wt),mt=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(mt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,V.__webglTexture),Ht(mt,wt),zt(z.__webglFramebuffer,A,wt,i.COLOR_ATTACHMENT0+pt,mt,0),y(wt)&&M(mt)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(pt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,at.__webglTexture),Ht(pt,E),E.mipmaps.length>0)for(let xt=0;xt<E.mipmaps.length;xt++)zt(z.__webglFramebuffer[xt],A,E,i.COLOR_ATTACHMENT0,pt,xt);else zt(z.__webglFramebuffer,A,E,i.COLOR_ATTACHMENT0,pt,0);y(E)?M(pt):E.mipmaps.length>0&&i.texParameteri(pt,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Zt(A)}function w(A){let E=A.textures;for(let z=0,at=E.length;z<at;z++){let it=E[z];if(y(it)&&it.mipmapsAutoUpdate===!0){let yt=S(A),At=n.get(it).__webglTexture;e.bindTexture(yt,At),M(yt),e.unbindTexture()}}}let H=[];function q(A){if(A.samples>0){if(O(A)===!1){let E=A.textures,z=A.width,at=A.height,it=i.COLOR_BUFFER_BIT,yt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(A),pt=E.length>1;if(pt)for(let wt=0;wt<E.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let wt=0;wt<E.length;wt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[wt]);let V=n.get(E[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,z,at,0,0,z,at,it,i.NEAREST),l===!0&&(H.length=0,H.push(i.COLOR_ATTACHMENT0+wt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&H.push(yt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,H))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let wt=0;wt<E.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,At.__webglColorRenderbuffer[wt]);let V=n.get(E[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,V,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let E=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Y(A){return Math.min(s.maxSamples,A.samples)}function O(A){let E=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Z(A){let E=o.render.frame;h.get(A)!==E&&(h.set(A,E),A.update())}function $(A,E){let z=A.colorSpace,at=A.format,it=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==Ia&&z!==Ds&&(Fe.getTransfer(z)===Ve?(at!==Yi||it!==li)&&me("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Me("WebGLTextures: Unsupported texture color space:",z)),E}function K(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Jt,this.resetTextureUnits=rt,this.getTextureUnits=gt,this.setTextureUnits=Gt,this.setTexture2D=Dt,this.setTexture2DArray=It,this.setTexture3D=Mt,this.setTextureCube=J,this.rebindTextures=le,this.setupRenderTarget=F,this.updateRenderTargetMipmap=w,this.updateMultisampleRenderTarget=q,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=zt,this.useMultisampledRTT=O,this.dispose=W}function hM(i,t){function e(n,s=Ds){let r,o=Fe.getTransfer(s);if(n===li)return i.UNSIGNED_BYTE;if(n===yh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_h)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vf)return i.BYTE;if(n===Wf)return i.SHORT;if(n===Ho)return i.UNSIGNED_SHORT;if(n===xh)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===Li)return i.FLOAT;if(n===On)return i.HALF_FLOAT;if(n===Yf)return i.ALPHA;if(n===Zf)return i.RGB;if(n===Yi)return i.RGBA;if(n===ws)return i.DEPTH_COMPONENT;if(n===Ls)return i.DEPTH_STENCIL;if(n===vh)return i.RED;if(n===Mh)return i.RED_INTEGER;if(n===sr)return i.RG;if(n===Sh)return i.RG_INTEGER;if(n===bh)return i.RGBA_INTEGER;if(n===ml||n===gl||n===xl||n===yl)if(o===Ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ml)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===gl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ml)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===gl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Eh||n===Th||n===wh||n===Rh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Eh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Th)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ah||n===Ch||n===Ih||n===Ph||n===Lh||n===_l||n===Dh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ah||n===Ch)return o===Ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ih)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ph)return r.COMPRESSED_R11_EAC;if(n===Lh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===_l)return r.COMPRESSED_RG11_EAC;if(n===Dh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Nh||n===Fh||n===Uh||n===Bh||n===Oh||n===Hh||n===zh||n===kh||n===Gh||n===Vh||n===Wh||n===Xh||n===qh||n===Yh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nh)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fh)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uh)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bh)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oh)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hh)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zh)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kh)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gh)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vh)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wh)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xh)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qh)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yh)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zh||n===$h||n===Jh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Zh)return o===Ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$h)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kh||n===Qh||n===vl||n===jh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Kh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var uM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Sd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Wa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new dn({vertexShader:uM,fragmentShader:fM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new ai(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bd=class extends rs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,x=null,g=typeof XRWebGLBinding<"u",p=new Sd,m={},_=e.getContextAttributes(),y=null,M=null,S=[],b=[],v=new bt,T=null,N=null,I=new Vn;I.viewport=new rn;let U=new Vn;U.viewport=new rn;let X=[I,U],nt=new uh,G=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ut){let Dt=S[ut];return Dt===void 0&&(Dt=new So,S[ut]=Dt),Dt.getTargetRaySpace()},this.getControllerGrip=function(ut){let Dt=S[ut];return Dt===void 0&&(Dt=new So,S[ut]=Dt),Dt.getGripSpace()},this.getHand=function(ut){let Dt=S[ut];return Dt===void 0&&(Dt=new So,S[ut]=Dt),Dt.getHandSpace()};function tt(ut){let Dt=b.indexOf(ut.inputSource);if(Dt===-1)return;let It=S[Dt];It!==void 0&&(It.update(ut.inputSource,ut.frame,c||o),It.dispatchEvent({type:ut.type,data:ut.inputSource}))}function k(){s.removeEventListener("select",tt),s.removeEventListener("selectstart",tt),s.removeEventListener("selectend",tt),s.removeEventListener("squeeze",tt),s.removeEventListener("squeezestart",tt),s.removeEventListener("squeezeend",tt),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",ot);for(let ut=0;ut<S.length;ut++){let Dt=b[ut];Dt!==null&&(b[ut]=null,S[ut].disconnect(Dt))}G=null,W=null,p.reset();for(let ut in m)delete m[ut];if(t.setRenderTarget(y),d=null,f=null,u=null,s=null,M=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(v.width,v.height,!1),N!==null){let ut=N.camera;ut.fov=N.fov,ut.zoom=N.zoom,ut.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ut){r=ut,n.isPresenting===!0&&me("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ut){a=ut,n.isPresenting===!0&&me("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ut){c=ut},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ut){if(s=ut,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",tt),s.addEventListener("selectstart",tt),s.addEventListener("selectend",tt),s.addEventListener("squeeze",tt),s.addEventListener("squeezestart",tt),s.addEventListener("squeezeend",tt),s.addEventListener("end",k),s.addEventListener("inputsourceschange",ot),_.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(v),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,Mt=null,J=null;_.depth&&(J=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=_.stencil?Ls:ws,Mt=_.stencil?Lr:qi);let ft={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ft),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new bn(f.textureWidth,f.textureHeight,{format:Yi,type:li,depthTexture:new As(f.textureWidth,f.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let It={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,It),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new bn(d.framebufferWidth,d.framebufferHeight,{format:Yi,type:li,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Jt.setContext(s),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ot(ut){for(let Dt=0;Dt<ut.removed.length;Dt++){let It=ut.removed[Dt],Mt=b.indexOf(It);Mt>=0&&(b[Mt]=null,S[Mt].disconnect(It))}for(let Dt=0;Dt<ut.added.length;Dt++){let It=ut.added[Dt],Mt=b.indexOf(It);if(Mt===-1){for(let ft=0;ft<S.length;ft++)if(ft>=b.length){b.push(It),Mt=ft;break}else if(b[ft]===null){b[ft]=It,Mt=ft;break}if(Mt===-1)break}let J=S[Mt];J&&J.connect(It)}}function j(ut,Dt){Dt===null?ut.matrixWorld.copy(ut.matrix):ut.matrixWorld.multiplyMatrices(Dt.matrixWorld,ut.matrix),ut.matrixWorldInverse.copy(ut.matrixWorld).invert()}this.updateCamera=function(ut){if(s===null)return;let Dt=ut.near,It=ut.far;p.texture!==null&&(p.depthNear>0&&(Dt=p.depthNear),p.depthFar>0&&(It=p.depthFar)),nt.near=U.near=I.near=Dt,nt.far=U.far=I.far=It,(G!==nt.near||W!==nt.far)&&(s.updateRenderState({depthNear:nt.near,depthFar:nt.far}),G=nt.near,W=nt.far),nt.layers.mask=ut.layers.mask|6,I.layers.mask=nt.layers.mask&-5,U.layers.mask=nt.layers.mask&-3;let Mt=ut.parent,J=nt.cameras;j(nt,Mt);for(let ft=0;ft<J.length;ft++)j(J[ft],Mt);nt.projectionMatrix.copy(I.projectionMatrix),nt.projectionMatrixInverse.copy(I.projectionMatrixInverse),N===null&&ut.isPerspectiveCamera&&(N={camera:ut,fov:ut.fov,zoom:ut.zoom}),rt(ut,nt,Mt)};function rt(ut,Dt,It){It===null?ut.matrix.copy(Dt.matrixWorld):(ut.matrix.copy(It.matrixWorld),ut.matrix.invert(),ut.matrix.multiply(Dt.matrixWorld)),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.updateMatrixWorld(!0),ut.projectionMatrix.copy(Dt.projectionMatrix),ut.projectionMatrixInverse.copy(Dt.projectionMatrixInverse),ut.isPerspectiveCamera&&(ut.fov=vo*2*Math.atan(1/ut.projectionMatrix.elements[5]),ut.zoom=1)}this.getCamera=function(){return nt},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(ut){l=ut,f!==null&&(f.fixedFoveation=ut),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ut)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(nt)},this.getCameraTexture=function(ut){return m[ut]};let gt=null;function Gt(ut,Dt){if(h=Dt.getViewerPose(c||o),x=Dt,h!==null){let It=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Mt=!1;It.length!==nt.cameras.length&&(nt.cameras.length=0,Mt=!0);for(let St=0;St<It.length;St++){let Ht=It[St],jt=null;if(d!==null)jt=d.getViewport(Ht);else{let Tt=u.getViewSubImage(f,Ht);jt=Tt.viewport,St===0&&(t.setRenderTargetTextures(M,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(M))}let ht=X[St];ht===void 0&&(ht=new Vn,ht.layers.enable(St),ht.viewport=new rn,X[St]=ht),ht.matrix.fromArray(Ht.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(Ht.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(jt.x,jt.y,jt.width,jt.height),St===0&&(nt.matrix.copy(ht.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale)),Mt===!0&&nt.cameras.push(ht)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let St=u.getDepthInformation(It[0]);St&&St.isValid&&St.texture&&p.init(St,s.renderState)}if(J&&J.includes("camera-access")&&g){t.state.unbindTexture(),u=n.getBinding();for(let St=0;St<It.length;St++){let Ht=It[St].camera;if(Ht){let jt=m[Ht];jt||(jt=new Wa,m[Ht]=jt);let ht=u.getCameraImage(Ht);jt.sourceTexture=ht}}}}for(let It=0;It<S.length;It++){let Mt=b[It],J=S[It];Mt!==null&&J!==void 0&&J.update(Mt,Dt,c||o)}gt&&gt(ut,Dt),Dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Dt}),x=null}let Jt=new mm;Jt.setAnimationLoop(Gt),this.setAnimationLoop=function(ut){gt=ut},this.dispose=function(){}}},dM=new ce,Tm=new Se;Tm.set(-1,0,0,0,1,0,0,0,1);function pM(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,rd(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,y,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),x(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),g(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,_,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===xn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===xn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=t.get(m),y=_.envMap,M=_.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(dM.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Tm),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===xn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){let _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function mM(i,t,e,n){let s={},r={};function o(_,y){let M=y.program;n.uniformBlockBinding(_,M,s[_.id])}function a(_,y){let M=s[_.id];M===void 0&&(x(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",p));let S=y.program;n.updateUBOMapping(_,S);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let y=i.createBuffer(),M=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(_){let y=s[_.id],M=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let b=0,v=M.length;b<v;b++){let T=M[b];if(Array.isArray(T))for(let N=0,I=T.length;N<I;N++)h(T[N],b,N,S);else h(T,b,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,y,M,S){if(f(_,y,M,S)===!0){let b=_.__offset,v=_.value;if(Array.isArray(v)){let T=0;for(let N=0;N<v.length;N++){let I=v[N],U=g(I,!0);u(I,_.__data,T),T+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function u(_,y,M){typeof _=="number"||typeof _=="boolean"?y[M]=_:_.isMatrix3?(y[M]=_.elements[0],y[M+1]=_.elements[1],y[M+2]=_.elements[2],y[M+3]=0,y[M+4]=_.elements[3],y[M+5]=_.elements[4],y[M+6]=_.elements[5],y[M+7]=0,y[M+8]=_.elements[6],y[M+9]=_.elements[7],y[M+10]=_.elements[8],y[M+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-M),M):_.toArray(y,M)}function f(_,y,M,S){let b=_.value,v=y+"_"+M;if(Array.isArray(b)){S[v]===void 0&&(S[v]=[]);let T=S[v],N=!1;for(let I=0;I<b.length;I++)d(b[I],T,I)===!0&&(N=!0);return N}return d(b,S,v)}function d(_,y,M){if(y[M]===void 0)return typeof _=="number"||typeof _=="boolean"?y[M]=_:ArrayBuffer.isView(_)?y[M]=_.slice():y[M]=_.clone(),!0;{let S=y[M];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return y[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function x(_){let y=_.uniforms,M=0,S=16;for(let v=0,T=y.length;v<T;v++){let N=Array.isArray(y[v])?y[v]:[y[v]];for(let I=0,U=N.length;I<U;I++){let X=N[I],nt=Array.isArray(X.value)?X.value:[X.value],G=Array.isArray(y[v])||Array.isArray(X.value),W=M;for(let k=0,ot=nt.length;k<ot;k++){let j=nt[k],rt=g(j,G),gt=M%S,Gt=gt%rt.boundary,Jt=gt+Gt;M+=Gt,Jt!==0&&S-Jt<rt.storage&&(M+=S-Jt),k===0&&(W=M),M+=rt.storage}let tt=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new tt((M-W)/Float32Array.BYTES_PER_ELEMENT),X.__offset=W}}let b=M%S;return b>0&&(M+=S-b),_.__size=M,_.__cache={},this}function g(_,y){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?me("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):me("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(_){let y=_.target;y.removeEventListener("dispose",p),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:m}}var gM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cs=null;function xM(){return cs===null&&(cs=new Ha(gM,16,16,sr,On),cs.name="DFG_LUT",cs.minFilter=Jn,cs.magFilter=Jn,cs.wrapS=si,cs.wrapT=si,cs.generateMipmaps=!1,cs.needsUpdate=!0),cs}var iu=class{constructor(t={}){let{canvas:e=Up(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=li}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let g=d,p=new Set([bh,Sh,Mh]),m=new Set([li,qi,Ho,Lr,yh,_h]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},S=null,b=null,v=[],T=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ls,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,U=!1,X=null,nt=null,G=null,W=null;this._outputColorSpace=Ke;let tt=0,k=0,ot=null,j=-1,rt=null,gt=new rn,Gt=new rn,Jt=null,ut=new ue(0),Dt=0,It=e.width,Mt=e.height,J=1,ft=null,Ot=null,St=new rn(0,0,It,Mt),Ht=new rn(0,0,It,Mt),jt=!1,ht=new Qs,Tt=new Vc,Et=!1,Pt=!1,zt=new ce,se=new R,qt=new rn,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function F(){return ot===null?J:1}let w=n;function H(P,Q){return e.getContext(P,Q)}let q,Y,O,Z,$,K,A,E,z,at,it,yt,At,pt,xt,wt,V,mt,dt,Vt,kt,Ft,te;try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",ye,!1),e.addEventListener("webglcontextcreationerror",B,!1),w===null){let Q="webgl2";if(w=H(Q,P),w===null)throw H(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(P){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",ye,!1),e.removeEventListener("webglcontextcreationerror",B,!1),Me("WebGLRenderer: "+P.message),P}function ee(){q=new Av(w),q.init(),kt=new hM(w,q),Y=new xv(w,q,t,kt),O=new lM(w,q),Y.reversedDepthBuffer&&f&&O.buffers.depth.setReversed(!0),nt=w.createFramebuffer(),G=w.createFramebuffer(),W=w.createFramebuffer(),Z=new Pv(w),$=new Z2,K=new cM(w,q,O,$,Y,kt,Z),A=new Rv(I),E=new Dx(w),Ft=new mv(w,E),z=new Cv(w,E,Z,Ft),at=new Dv(w,z,E,Ft,Z),mt=new Lv(w,Y,K),xt=new yv($),it=new Y2(I,A,q,Y,Ft,xt),yt=new pM(I,$),At=new J2,pt=new nM(q),V=new pv(I,A,O,at,x,l),wt=new aM(I,at,Y),te=new mM(w,Z,Y,O),dt=new gv(w,q,Z),Vt=new Iv(w,q,Z),Z.programs=it.programs,I.capabilities=Y,I.extensions=q,I.properties=$,I.renderLists=At,I.shadowMap=wt,I.state=O,I.info=Z}g!==li&&(N=new Fv(g,e.width,e.height,a,s,r));let Ut=new bd(I,w);this.xr=Ut,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let P=q.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=q.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(P){P!==void 0&&(J=P,this.setSize(It,Mt,!1))},this.getSize=function(P){return P.set(It,Mt)},this.setSize=function(P,Q,C=!0){if(Ut.isPresenting){me("WebGLRenderer: Can't change size while VR device is presenting.");return}It=P,Mt=Q,e.width=Math.floor(P*J),e.height=Math.floor(Q*J),C===!0&&(e.style.width=P+"px",e.style.height=Q+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,P,Q)},this.getDrawingBufferSize=function(P){return P.set(It*J,Mt*J).floor()},this.setDrawingBufferSize=function(P,Q,C){It=P,Mt=Q,J=C,e.width=Math.floor(P*C),e.height=Math.floor(Q*C),this.setViewport(0,0,P,Q)},this.setEffects=function(P){if(g===li){Me("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let Q=0;Q<P.length;Q++)if(P[Q].isOutputPass===!0){me("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(gt)},this.getViewport=function(P){return P.copy(St)},this.setViewport=function(P,Q,C,D){P.isVector4?St.set(P.x,P.y,P.z,P.w):St.set(P,Q,C,D),O.viewport(gt.copy(St).multiplyScalar(F()).round())},this.getScissor=function(P){return P.copy(Ht)},this.setScissor=function(P,Q,C,D){P.isVector4?Ht.set(P.x,P.y,P.z,P.w):Ht.set(P,Q,C,D),O.scissor(Gt.copy(Ht).multiplyScalar(F()).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(P){O.setScissorTest(jt=P)},this.setOpaqueSort=function(P){ft=P},this.setTransparentSort=function(P){Ot=P},this.getClearColor=function(P){return P.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(P=!0,Q=!0,C=!0){let D=0;if(P){let L=!1;if(ot!==null){let et=ot.texture.format;L=p.has(et)}if(L){let et=ot.texture.type,lt=m.has(et),ct=V.getClearColor(),vt=V.getClearAlpha(),Nt=ct.r,$t=ct.g,oe=ct.b;lt?(_[0]=Nt,_[1]=$t,_[2]=oe,_[3]=vt,w.clearBufferuiv(w.COLOR,0,_)):(y[0]=Nt,y[1]=$t,y[2]=oe,y[3]=vt,w.clearBufferiv(w.COLOR,0,y))}else D|=w.COLOR_BUFFER_BIT}Q&&(D|=w.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),C&&(D|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D!==0&&w.clear(D)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),X=P},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",ye,!1),e.removeEventListener("webglcontextcreationerror",B,!1),V.dispose(),At.dispose(),pt.dispose(),K.dispose(),$.dispose(),A.dispose(),at.dispose(),z.dispose(),Ft.dispose(),te.dispose(),it.dispose(),Ut.dispose(),Ut.removeEventListener("sessionstart",Te),Ut.removeEventListener("sessionend",He),Le.stop()};function ie(P){P.preventDefault(),Da("WebGLRenderer: Context Lost."),U=!0}function ye(){Da("WebGLRenderer: Context Restored."),U=!1;let P=Z.autoReset,Q=wt.enabled,C=wt.autoUpdate,D=wt.needsUpdate,L=wt.type;ee(),Z.autoReset=P,wt.enabled=Q,wt.autoUpdate=C,wt.needsUpdate=D,wt.type=L}function B(P){Me("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function st(P){let Q=P.target;Q.removeEventListener("dispose",st),_t(Q)}function _t(P){Ct(P),$.remove(P)}function Ct(P){let Q=$.get(P).programs;Q!==void 0&&(Q.forEach(function(C){it.releaseProgram(C)}),P.isShaderMaterial&&it.releaseShaderCache(P))}this.renderBufferDirect=function(P,Q,C,D,L,et){Q===null&&(Q=Zt);let lt=L.isMesh&&L.matrixWorld.determinantAffine()<0,ct=un(P,Q,C,D,L);O.setMaterial(D,lt);let vt=C.index,Nt=1;if(D.wireframe===!0){if(vt=z.getWireframeAttribute(C),vt===void 0)return;Nt=2}let $t=C.drawRange,oe=C.attributes.position,Yt=$t.start*Nt,_e=($t.start+$t.count)*Nt;et!==null&&(Yt=Math.max(Yt,et.start*Nt),_e=Math.min(_e,(et.start+et.count)*Nt)),vt!==null?(Yt=Math.max(Yt,0),_e=Math.min(_e,vt.count)):oe!=null&&(Yt=Math.max(Yt,0),_e=Math.min(_e,oe.count));let ke=_e-Yt;if(ke<0||ke===1/0)return;Ft.setup(L,D,ct,C,vt);let ae,we=dt;if(vt!==null&&(ae=E.get(vt),we=Vt,we.setIndex(ae)),L.isMesh)D.wireframe===!0?(O.setLineWidth(D.wireframeLinewidth*F()),we.setMode(w.LINES)):we.setMode(w.TRIANGLES);else if(L.isLine){let $e=D.linewidth;$e===void 0&&($e=1),O.setLineWidth($e*F()),L.isLineSegments?we.setMode(w.LINES):L.isLineLoop?we.setMode(w.LINE_LOOP):we.setMode(w.LINE_STRIP)}else L.isPoints?we.setMode(w.POINTS):L.isSprite&&we.setMode(w.TRIANGLES);if(L.isBatchedMesh)if(q.get("WEBGL_multi_draw"))we.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{let $e=L._multiDrawStarts,Kt=L._multiDrawCounts,je=L._multiDrawCount,Ee=vt?E.get(vt).bytesPerElement:1,Nn=$.get(D).currentProgram.getUniforms();for(let Je=0;Je<je;Je++)Nn.setValue(w,"_gl_DrawID",Je),we.render($e[Je]/Ee,Kt[Je])}else if(L.isInstancedMesh)we.renderInstances(Yt,ke,L.count);else if(C.isInstancedBufferGeometry){let $e=C._maxInstanceCount!==void 0?C._maxInstanceCount:1/0,Kt=Math.min(C.instanceCount,$e);we.renderInstances(Yt,ke,Kt)}else we.render(Yt,ke)};function ne(P,Q,C,D){X!==null&&P.isNodeMaterial&&X.setObject(D,P),Et===!0&&xt.setState(P,C,!1),P.transparent===!0&&P.side===sn&&P.forceSinglePass===!1?(P.side=xn,P.needsUpdate=!0,We(P,Q,D),P.side=ir,P.needsUpdate=!0,We(P,Q,D),P.side=sn):We(P,Q,D)}this.compile=function(P,Q,C=null){C===null&&(C=P),X!==null&&X.renderStart(P,Q,C),b=pt.get(C),b.init(Q),T.push(b),C.traverseVisible(function(L){L.isLight&&L.layers.test(Q.layers)&&(b.pushLight(L),L.castShadow&&b.pushShadow(L))}),P!==C&&P.traverseVisible(function(L){L.isLight&&L.layers.test(Q.layers)&&(b.pushLight(L),L.castShadow&&b.pushShadow(L))}),b.setupLights(),X!==null&&X.updateLights(b.state.lightsArray),Pt=this.localClippingEnabled,Et=xt.init(this.clippingPlanes,Pt),Et===!0&&xt.setGlobalState(this.clippingPlanes,Q),X!==null&&wt.render(b.state.shadowsArray,C,Q);let D=new Set;return P.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;let et=L.material;if(et)if(Array.isArray(et))for(let lt=0;lt<et.length;lt++){let ct=et[lt];ne(ct,C,Q,L),D.add(ct)}else ne(et,C,Q,L),D.add(et)}),b=T.pop(),X!==null&&X.renderEnd(),D},this.compileAsync=function(P,Q,C=null){let D=this.compile(P,Q,C);return new Promise(L=>{function et(){if(D.forEach(function(lt){let vt=$.get(lt).currentProgram;(vt===void 0||vt.isReady())&&D.delete(lt)}),D.size===0){L(P);return}setTimeout(et,10)}q.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let re=null;function he(P){re&&re(P)}function Te(){Le.stop()}function He(){Le.start()}let Le=new mm;Le.setAnimationLoop(he),typeof self<"u"&&Le.setContext(self),this.setAnimationLoop=function(P){re=P,Ut.setAnimationLoop(P),P===null?Le.stop():Le.start()},Ut.addEventListener("sessionstart",Te),Ut.addEventListener("sessionend",He),this.render=function(P,Q){if(Q!==void 0&&Q.isCamera!==!0){Me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;X!==null&&X.renderStart(P,Q);let C=Ut.enabled===!0&&Ut.isPresenting===!0,D=N!==null&&(ot===null||C)&&N.begin(I,ot);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),Ut.enabled===!0&&Ut.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(Ut.cameraAutoUpdate===!0&&Ut.updateCamera(Q),Q=Ut.getCamera()),P.isScene===!0&&P.onBeforeRender(I,P,Q,ot),b=pt.get(P,T.length),b.init(Q),b.state.textureUnits=K.getTextureUnits(),T.push(b),zt.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?Tt.setFromArrayCamera(Q):ht.setFromProjectionMatrix(zt,wi,Q.reversedDepth),Pt=this.localClippingEnabled,Et=xt.init(this.clippingPlanes,Pt),S=At.get(P,v.length),S.init(),v.push(S),this.info.render.frame++,Ut.enabled===!0&&Ut.isPresenting===!0){let lt=I.xr.getDepthSensingMesh();lt!==null&&en(lt,Q,-1/0,I.sortObjects)}en(P,Q,0,I.sortObjects),S.finish(),X!==null&&X.updateLights(b.state.lightsArray),I.sortObjects===!0&&S.sort(ft,Ot),le=Ut.enabled===!1||Ut.isPresenting===!1||Ut.hasDepthSensing()===!1,le&&V.addToRenderList(S,P),this.info.autoReset===!0&&this.info.reset(),Et===!0&&xt.beginShadows();let L=b.state.shadowsArray;if(wt.render(L,P,Q),Et===!0&&xt.endShadows(),(D&&N.hasRenderPass())===!1){let lt=S.opaque,ct=S.transmissive;if(b.setupLights(),Q.isArrayCamera){let vt=Q.cameras;if(ct.length>0)for(let Nt=0,$t=vt.length;Nt<$t;Nt++){let oe=vt[Nt];be(lt,ct,P,oe)}le&&V.render(P);for(let Nt=0,$t=vt.length;Nt<$t;Nt++){let oe=vt[Nt];Ce(S,P,oe,oe.viewport)}}else ct.length>0&&be(lt,ct,P,Q),le&&V.render(P),Ce(S,P,Q)}ot!==null&&k===0&&(K.updateMultisampleRenderTarget(ot),K.updateRenderTargetMipmap(ot)),D&&N.end(I),P.isScene===!0&&P.onAfterRender(I,P,Q),Ft.resetDefaultState(),j=-1,rt=null,T.pop(),T.length>0?(b=T[T.length-1],K.setTextureUnits(b.state.textureUnits),Et===!0&&xt.setGlobalState(I.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?S=v[v.length-1]:S=null,X!==null&&X.renderEnd()};function en(P,Q,C,D){if(P.visible===!1)return;if(P.layers.test(Q.layers)){if(P.isGroup)C=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Q);else if(P.isLight)b.pushLight(P),P.castShadow&&b.pushShadow(P);else if(P.isSprite){let lt=Q.isArrayCamera?Tt:ht;if(!P.frustumCulled||P.intersectsFrustum(lt)){D&&qt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(zt);let ct=at.update(P),vt=P.material;vt.visible&&S.push(P,ct,vt,C,qt.z,null,Q)}}else if(P.isMesh||P.isLine||P.isPoints){let lt=Q.isArrayCamera?Tt:ht;if(!P.frustumCulled||P.intersectsFrustum(lt)){let ct=at.update(P),vt=P.material;if(D&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),qt.copy(P.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),qt.copy(ct.boundingSphere.center)),qt.applyMatrix4(P.matrixWorld).applyMatrix4(zt)),Array.isArray(vt)){let Nt=ct.groups;for(let $t=0,oe=Nt.length;$t<oe;$t++){let Yt=Nt[$t],_e=vt[Yt.materialIndex];_e&&_e.visible&&S.push(P,ct,_e,C,qt.z,Yt,Q)}}else vt.visible&&S.push(P,ct,vt,C,qt.z,null,Q)}}}let et=P.children;for(let lt=0,ct=et.length;lt<ct;lt++)en(et[lt],Q,C,D)}function Ce(P,Q,C,D){let{opaque:L,transmissive:et,transparent:lt}=P;b.setupLightsView(C),Et===!0&&xt.setGlobalState(I.clippingPlanes,C),D&&O.viewport(gt.copy(D)),L.length>0&&Oe(L,Q,C),et.length>0&&Oe(et,Q,C),lt.length>0&&Oe(lt,Q,C),O.buffers.depth.setTest(!0),O.buffers.depth.setMask(!0),O.buffers.color.setMask(!0),O.setPolygonOffset(!1)}function be(P,Q,C,D){if((C.isScene===!0?C.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[D.id]===void 0){let Yt=q.has("EXT_color_buffer_half_float")||q.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[D.id]=new bn(1,1,{generateMipmaps:!0,type:Yt?On:li,minFilter:Ps,samples:Math.max(4,Y.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Fe.workingColorSpace})}let et=b.state.transmissionRenderTarget[D.id],lt=D.viewport||gt;et.setSize(lt.z*I.transmissionResolutionScale,lt.w*I.transmissionResolutionScale);let ct=I.getRenderTarget(),vt=I.getActiveCubeFace(),Nt=I.getActiveMipmapLevel();I.setRenderTarget(et),I.getClearColor(ut),Dt=I.getClearAlpha(),Dt<1&&I.setClearColor(16777215,.5),I.clear(),le&&V.render(C);let $t=I.toneMapping;I.toneMapping=ls;let oe=D.viewport;if(D.viewport!==void 0&&(D.viewport=void 0),b.setupLightsView(D),Et===!0&&xt.setGlobalState(I.clippingPlanes,D),Oe(P,C,D),K.updateMultisampleRenderTarget(et),K.updateRenderTargetMipmap(et),q.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let _e=0,ke=Q.length;_e<ke;_e++){let ae=Q[_e],{object:we,geometry:$e,material:Kt,group:je}=ae;if(Kt.side===sn&&we.layers.test(D.layers)){let Ee=Kt.side;Kt.side=xn,Kt.needsUpdate=!0,Ie(we,C,D,$e,Kt,je),Kt.side=Ee,Kt.needsUpdate=!0,Yt=!0}}Yt===!0&&(K.updateMultisampleRenderTarget(et),K.updateRenderTargetMipmap(et))}I.setRenderTarget(ct,vt,Nt),I.setClearColor(ut,Dt),oe!==void 0&&(D.viewport=oe),I.toneMapping=$t}function Oe(P,Q,C){let D=Q.isScene===!0?Q.overrideMaterial:null;for(let L=0,et=P.length;L<et;L++){let lt=P[L],{object:ct,geometry:vt,group:Nt}=lt,$t=lt.material;$t.allowOverride===!0&&D!==null&&($t=D),ct.layers.test(C.layers)&&Ie(ct,Q,C,vt,$t,Nt)}}function Ie(P,Q,C,D,L,et){X!==null&&L.isNodeMaterial&&X.setObject(P,L),P.onBeforeRender(I,Q,C,D,L,et),P.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),L.onBeforeRender(I,Q,C,D,P,et),L.transparent===!0&&L.side===sn&&L.forceSinglePass===!1?(L.side=xn,L.needsUpdate=!0,I.renderBufferDirect(C,Q,D,L,P,et),L.side=ir,L.needsUpdate=!0,I.renderBufferDirect(C,Q,D,L,P,et),L.side=sn):I.renderBufferDirect(C,Q,D,L,P,et),P.onAfterRender(I,Q,C,D,L,et)}function ze(P){let Q=0;for(let C of P)C.texture!==null&&Q++;return Q}function We(P,Q,C){Q.isScene!==!0&&(Q=Zt);let D=$.get(P),L=b.state.lights,et=b.state.shadowsArray,lt=L.state.version,ct=it.getParameters(P,L.state,et,Q,C,b.state.lightProbeGridArray),vt=it.getProgramCacheKey(ct),Nt=D.programs;D.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?Q.environment:null,D.fog=Q.fog;let $t=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;D.envMap=A.get(P.envMap||D.environment,$t),D.envMapRotation=D.environment!==null&&P.envMap===null?Q.environmentRotation:P.envMapRotation,Nt===void 0&&(P.addEventListener("dispose",st),Nt=new Map,D.programs=Nt,D.programVariants=new Map);let oe=Nt.get(vt);if(oe!==void 0){if(D.currentProgram===oe&&D.lightsStateVersion===lt)return De(P,ct),oe}else ct.uniforms=it.getUniforms(P),X!==null&&P.isNodeMaterial&&X.build(P,C,ct),P.onBeforeCompile(ct,I),oe=it.acquireProgram(ct,vt),Nt.set(vt,oe),D.uniforms=ct.uniforms;let Yt=D.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Yt.clippingPlanes=xt.uniform),De(P,ct),D.needsLights=is(P),D.lightsStateVersion=lt,D.needsLights&&(Yt.ambientLightColor.value=L.state.ambient,Yt.lightProbe.value=L.state.probe,Yt.sunLights.value=L.state.sun,Yt.sunLightShadows.value=L.state.sunShadow,Yt.directionalLights.value=L.state.directional,Yt.directionalLightShadows.value=L.state.directionalShadow,Yt.spotLights.value=L.state.spot,Yt.spotLightShadows.value=L.state.spotShadow,Yt.rectAreaLights.value=L.state.rectArea,Yt.ltc_1.value=L.state.rectAreaLTC1,Yt.ltc_2.value=L.state.rectAreaLTC2,Yt.pointLights.value=L.state.point,Yt.pointLightShadows.value=L.state.pointShadow,Yt.hemisphereLights.value=L.state.hemi,Yt.sunShadowMatrix.value=L.state.sunShadowMatrix,Yt.sunShadowCascade.value=L.state.sunShadowCascade,Yt.directionalShadowMatrix.value=L.state.directionalShadowMatrix,Yt.spotLightMatrix.value=L.state.spotLightMatrix,Yt.spotLightMap.value=L.state.spotLightMap,Yt.pointShadowMatrix.value=L.state.pointShadowMatrix),D.numLightProbeGrids=ze(b.state.lightProbeGridArray),D.currentProgram=oe,D.uniformsList=null,oe}function hn(P,Q,C,D,L){let et=$.get(P),lt=et.currentProgram.id+","+D+","+L,ct=et.programVariants.get(lt);return ct===void 0?(ct=We(P,Q,C),et.programVariants.set(lt,ct)):(et.currentProgram=ct,et.uniformsList=null,et.outputColorSpace=D,et.toneMapping=L),ct}function ve(P){if(P.uniformsList===null){let Q=P.currentProgram.getUniforms();P.uniformsList=zo.seqWithValue(Q.seq,P.uniforms)}return P.uniformsList}function De(P,Q){let C=$.get(P);C.outputColorSpace=Q.outputColorSpace,C.batching=Q.batching,C.batchingColor=Q.batchingColor,C.instancing=Q.instancing,C.instancingColor=Q.instancingColor,C.instancingMorph=Q.instancingMorph,C.skinning=Q.skinning,C.morphTargets=Q.morphTargets,C.morphNormals=Q.morphNormals,C.morphColors=Q.morphColors,C.morphTargetsCount=Q.morphTargetsCount,C.numClippingPlanes=Q.numClippingPlanes,C.numIntersection=Q.numClipIntersection,C.vertexAlphas=Q.vertexAlphas,C.vertexTangents=Q.vertexTangents,C.toneMapping=Q.toneMapping}function un(P,Q,C,D,L){Q.isScene!==!0&&(Q=Zt),K.resetTextureUnits();let et=Q.fog,lt=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?Q.environment:null,ct=ot===null?I.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Fe.workingColorSpace,vt=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap,Nt=A.get(D.envMap||lt,vt),$t=D.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,oe=!!C.attributes.tangent&&(!!D.normalMap||D.anisotropy>0),Yt=!!C.morphAttributes.position,_e=!!C.morphAttributes.normal,ke=!!C.morphAttributes.color,ae=ls;D.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(ae=I.toneMapping);let we=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,$e=we!==void 0?we.length:0,Kt=$.get(D),je=b.state.lights;if(Et===!0&&(Pt===!0||P!==rt)){let an=P===rt&&D.id===j;xt.setState(D,P,an)}let Ee=!1,Nn=!1;D.version===Kt.__version?Kt.needsLights&&Kt.lightsStateVersion!==je.state.version||L.isBatchedMesh&&Kt.batching===!1||!L.isBatchedMesh&&Kt.batching===!0||L.isBatchedMesh&&Kt.batchingColor===!0&&L._colorsTexture===null||L.isBatchedMesh&&Kt.batchingColor===!1&&L._colorsTexture!==null||L.isInstancedMesh&&Kt.instancing===!1||!L.isInstancedMesh&&Kt.instancing===!0||L.isSkinnedMesh&&Kt.skinning===!1||!L.isSkinnedMesh&&Kt.skinning===!0||L.isInstancedMesh&&Kt.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&Kt.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&Kt.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&Kt.instancingMorph===!1&&L.morphTexture!==null||Kt.envMap!==Nt||D.fog===!0&&Kt.fog!==et||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==xt.numPlanes||Kt.numIntersection!==xt.numIntersection)||Kt.vertexAlphas!==$t||Kt.vertexTangents!==oe||Kt.morphTargets!==Yt||Kt.morphNormals!==_e||Kt.morphColors!==ke||Kt.morphTargetsCount!==$e||Kt.numLightProbeGrids!==ze(b.state.lightProbeGridArray)?Ee=!0:(Kt.outputColorSpace!==ct||Kt.toneMapping!==ae)&&(Nn=!0):(Ee=!0,Kt.__version=D.version);let Je=Kt.currentProgram;(Ee===!0||Nn===!0)&&(Je=Nn===!0?hn(D,Q,L,ct,ae):We(D,Q,L),X&&D.isNodeMaterial&&X.onUpdateProgram(D,Je,Kt));let Hi=!1,zn=!1,xs=!1,Ge=Je.getUniforms(),Fn=Kt.uniforms;if(O.useProgram(Je.program)&&(Hi=!0,zn=!0,xs=!0),D.id!==j&&(j=D.id,zn=!0),Hi||rt!==P){O.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Ge.setValue(w,"projectionMatrix",P.projectionMatrix),Ge.setValue(w,"viewMatrix",P.matrixWorldInverse);let Cn=Ge.map.cameraPosition;Cn!==void 0&&Cn.setValue(w,se.setFromMatrixPosition(P.matrixWorld)),Y.logarithmicDepthBuffer&&Ge.setValue(w,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(D.isMeshPhongMaterial||D.isMeshToonMaterial||D.isMeshLambertMaterial||D.isMeshBasicMaterial||D.isMeshStandardMaterial||D.isShaderMaterial)&&Ge.setValue(w,"isOrthographic",P.isOrthographicCamera===!0),rt!==P&&(rt=P,zn=!0,xs=!0)}if(Kt.needsLights&&(je.state.sunShadowMap.length>0&&Ge.setValue(w,"sunShadowMap",je.state.sunShadowMap,K),je.state.directionalShadowMap.length>0&&Ge.setValue(w,"directionalShadowMap",je.state.directionalShadowMap,K),je.state.spotShadowMap.length>0&&Ge.setValue(w,"spotShadowMap",je.state.spotShadowMap,K),je.state.pointShadowMap.length>0&&Ge.setValue(w,"pointShadowMap",je.state.pointShadowMap,K)),L.isSkinnedMesh){Ge.setOptional(w,L,"bindMatrix"),Ge.setOptional(w,L,"bindMatrixInverse");let an=L.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Ge.setValue(w,"boneTexture",an.boneTexture,K))}L.isBatchedMesh&&(Ge.setOptional(w,L,"batchingTexture"),Ge.setValue(w,"batchingTexture",L._matricesTexture,K),Ge.setOptional(w,L,"batchingIdTexture"),Ge.setValue(w,"batchingIdTexture",L._indirectTexture,K),Ge.setOptional(w,L,"batchingColorTexture"),L._colorsTexture!==null&&Ge.setValue(w,"batchingColorTexture",L._colorsTexture,K));let zi=C.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&mt.update(L,C,Je),(zn||Kt.receiveShadow!==L.receiveShadow)&&(Kt.receiveShadow=L.receiveShadow,Ge.setValue(w,"receiveShadow",L.receiveShadow)),(D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial)&&D.envMap===null&&Q.environment!==null&&(Fn.envMapIntensity.value=Q.environmentIntensity),Fn.dfgLUT!==void 0&&(Fn.dfgLUT.value=xM()),zn){if(Ge.setValue(w,"toneMappingExposure",I.toneMappingExposure),Kt.needsLights&&Zn(Fn,xs),et&&D.fog===!0&&yt.refreshFogUniforms(Fn,et),yt.refreshMaterialUniforms(Fn,D,J,Mt,b.state.transmissionRenderTarget[P.id]),Kt.needsLights&&Kt.numLightProbeGrids>0){let an=M,Cn=0;for(let ys of b.state.lightProbeGridArray)ys.texture!==null&&(an.textures[Cn]=ys.texture,an.min[Cn]=ys.boundingBox.min,an.max[Cn]=ys.boundingBox.max,an.resolution[Cn]=ys.resolution,Cn++);for(let ys in an)an[ys].length=Cn;Fn.probesSH.value=an.textures,Fn.probesMin.value=an.min,Fn.probesMax.value=an.max,Fn.probesResolution.value=an.resolution}zo.upload(w,ve(Kt),Fn,K)}if(D.isShaderMaterial&&D.uniformsNeedUpdate===!0&&(zo.upload(w,ve(Kt),Fn,K),D.uniformsNeedUpdate=!1),D.isSpriteMaterial&&Ge.setValue(w,"center",L.center),Ge.setValue(w,"modelViewMatrix",L.modelViewMatrix),Ge.setValue(w,"normalMatrix",L.normalMatrix),Ge.setValue(w,"modelMatrix",L.matrixWorld),D.uniformsGroups!==void 0){let an=D.uniformsGroups;for(let Cn=0,ys=an.length;Cn<ys;Cn++){let u0=an[Cn];te.update(u0,Je),te.bind(u0,Je)}}return Je}function Zn(P,Q){P.ambientLightColor.needsUpdate=Q,P.lightProbe.needsUpdate=Q,P.sunLights.needsUpdate=Q,P.sunLightShadows.needsUpdate=Q,P.directionalLights.needsUpdate=Q,P.directionalLightShadows.needsUpdate=Q,P.pointLights.needsUpdate=Q,P.pointLightShadows.needsUpdate=Q,P.spotLights.needsUpdate=Q,P.spotLightShadows.needsUpdate=Q,P.rectAreaLights.needsUpdate=Q,P.hemisphereLights.needsUpdate=Q}function is(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return tt},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(P,Q,C){let D=$.get(P);D.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,D.__autoAllocateDepthBuffer===!1&&(D.__useRenderToTexture=!1),$.get(P.texture).__webglTexture=Q,$.get(P.depthTexture).__webglTexture=D.__autoAllocateDepthBuffer?void 0:C,D.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Q){let C=$.get(P);C.__webglFramebuffer=Q,C.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(P,Q=0,C=0){ot=P,tt=Q,k=C;let D=null,L=!1,et=!1;if(P){let ct=$.get(P);if(ct.__useDefaultFramebuffer!==void 0){O.bindFramebuffer(w.FRAMEBUFFER,ct.__webglFramebuffer),gt.copy(P.viewport),Gt.copy(P.scissor),Jt=P.scissorTest,O.viewport(gt),O.scissor(Gt),O.setScissorTest(Jt),j=-1;return}else if(ct.__webglFramebuffer===void 0)K.setupRenderTarget(P);else if(ct.__hasExternalTextures)K.rebindTextures(P,$.get(P.texture).__webglTexture,$.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let $t=P.depthTexture;if(ct.__boundDepthTexture!==$t){if($t!==null&&$.has($t)&&(P.width!==$t.image.width||P.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");K.setupDepthRenderbuffer(P)}}let vt=P.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(et=!0);let Nt=$.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Nt[Q])?D=Nt[Q][C]:D=Nt[Q],L=!0):P.samples>0&&K.useMultisampledRTT(P)===!1?D=$.get(P).__webglMultisampledFramebuffer:Array.isArray(Nt)?D=Nt[C]:D=Nt,gt.copy(P.viewport),Gt.copy(P.scissor),Jt=P.scissorTest}else gt.copy(St).multiplyScalar(J).floor(),Gt.copy(Ht).multiplyScalar(J).floor(),Jt=jt;if(C!==0&&(D=nt),O.bindFramebuffer(w.FRAMEBUFFER,D)&&O.drawBuffers(P,D),O.viewport(gt),O.scissor(Gt),O.setScissorTest(Jt),L){let ct=$.get(P.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ct.__webglTexture,C)}else if(et){let ct=Q;for(let vt=0;vt<P.textures.length;vt++){let Nt=$.get(P.textures[vt]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+vt,Nt.__webglTexture,C,ct)}}else if(P!==null&&C!==0){let ct=$.get(P.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,ct.__webglTexture,C)}j=-1};function gs(P){let Q=$.get(P);return(Q.__readFormat!==P.format||Q.__readType!==P.type)&&(Q.__readFormat=P.format,Q.__readType=P.type,Q.__formatReadable=Y.textureFormatReadable(P.format),Q.__typeReadable=Y.textureTypeReadable(P.type)),Q}this.readRenderTargetPixels=function(P,Q,C,D,L,et,lt,ct=0){if(!(P&&P.isWebGLRenderTarget)){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=$.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&lt!==void 0&&(vt=vt[lt],Array.isArray(vt)&&(vt=vt[0])),vt){O.bindFramebuffer(w.FRAMEBUFFER,vt);try{let Nt=P.textures[ct],$t=Nt.format,oe=Nt.type;P.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+ct);let Yt=gs(Nt);if(Yt.__formatReadable===!1){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=P.width-D&&C>=0&&C<=P.height-L&&w.readPixels(Q,C,D,L,kt.convert($t),kt.convert(oe),et)}finally{let Nt=ot!==null?$.get(ot).__webglFramebuffer:null;O.bindFramebuffer(w.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(P,Q,C,D,L,et,lt,ct=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=$.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&lt!==void 0&&(vt=vt[lt],Array.isArray(vt)&&(vt=vt[0])),vt)if(Q>=0&&Q<=P.width-D&&C>=0&&C<=P.height-L){O.bindFramebuffer(w.FRAMEBUFFER,vt);let Nt=P.textures[ct],$t=Nt.format,oe=Nt.type;P.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+ct);let Yt=gs(Nt);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,_e),w.bufferData(w.PIXEL_PACK_BUFFER,et.byteLength,w.STREAM_READ),w.readPixels(Q,C,D,L,kt.convert($t),kt.convert(oe),0),w.bindBuffer(w.PIXEL_PACK_BUFFER,null);let ke=ot!==null?$.get(ot).__webglFramebuffer:null;O.bindFramebuffer(w.FRAMEBUFFER,ke);let ae=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await Op(w,ae,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,_e),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,et),w.bindBuffer(w.PIXEL_PACK_BUFFER,null),w.deleteBuffer(_e),w.deleteSync(ae),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,Q=null,C=0){let D=Math.pow(2,-C),L=Math.floor(P.image.width*D),et=Math.floor(P.image.height*D),lt=Q!==null?Q.x:0,ct=Q!==null?Q.y:0;K.setTexture2D(P,0),w.copyTexSubImage2D(w.TEXTURE_2D,C,0,0,lt,ct,L,et),O.unbindTexture()},this.copyTextureToTexture=function(P,Q,C=null,D=null,L=0,et=0){let lt,ct,vt,Nt,$t,oe,Yt,_e,ke,ae=P.isCompressedTexture?P.mipmaps[et]:P.image;if(C!==null)lt=C.max.x-C.min.x,ct=C.max.y-C.min.y,vt=C.isBox3?C.max.z-C.min.z:1,Nt=C.min.x,$t=C.min.y,oe=C.isBox3?C.min.z:0;else{let Ge=Math.pow(2,-L);lt=Math.floor(ae.width*Ge),ct=Math.floor(ae.height*Ge),P.isDataArrayTexture?vt=ae.depth:P.isData3DTexture?vt=Math.floor(ae.depth*Ge):vt=1,Nt=0,$t=0,oe=0}D!==null?(Yt=D.x,_e=D.y,ke=D.z):(Yt=0,_e=0,ke=0);let we=kt.convert(Q.format),$e=kt.convert(Q.type),Kt;Q.isData3DTexture?(K.setTexture3D(Q,0),Kt=w.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(K.setTexture2DArray(Q,0),Kt=w.TEXTURE_2D_ARRAY):(K.setTexture2D(Q,0),Kt=w.TEXTURE_2D),O.activeTexture(w.TEXTURE0),O.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,Q.flipY),O.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),O.pixelStorei(w.UNPACK_ALIGNMENT,Q.unpackAlignment);let je=O.getParameter(w.UNPACK_ROW_LENGTH),Ee=O.getParameter(w.UNPACK_IMAGE_HEIGHT),Nn=O.getParameter(w.UNPACK_SKIP_PIXELS),Je=O.getParameter(w.UNPACK_SKIP_ROWS),Hi=O.getParameter(w.UNPACK_SKIP_IMAGES);O.pixelStorei(w.UNPACK_ROW_LENGTH,ae.width),O.pixelStorei(w.UNPACK_IMAGE_HEIGHT,ae.height),O.pixelStorei(w.UNPACK_SKIP_PIXELS,Nt),O.pixelStorei(w.UNPACK_SKIP_ROWS,$t),O.pixelStorei(w.UNPACK_SKIP_IMAGES,oe);let zn=P.isDataArrayTexture||P.isData3DTexture,xs=Q.isDataArrayTexture||Q.isData3DTexture;if(P.isDepthTexture){let Ge=$.get(P),Fn=$.get(Q),zi=$.get(Ge.__renderTarget),an=$.get(Fn.__renderTarget);O.bindFramebuffer(w.READ_FRAMEBUFFER,zi.__webglFramebuffer),O.bindFramebuffer(w.DRAW_FRAMEBUFFER,an.__webglFramebuffer);for(let Cn=0;Cn<vt;Cn++)zn&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,$.get(P).__webglTexture,L,oe+Cn),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,$.get(Q).__webglTexture,et,ke+Cn)),w.blitFramebuffer(Nt,$t,Nt+lt,$t+ct,Yt,_e,Yt+lt,_e+ct,w.DEPTH_BUFFER_BIT,w.NEAREST);O.bindFramebuffer(w.READ_FRAMEBUFFER,null),O.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(L!==0||P.isRenderTargetTexture||$.has(P)){let Ge=$.get(P),Fn=$.get(Q);O.bindFramebuffer(w.READ_FRAMEBUFFER,G),O.bindFramebuffer(w.DRAW_FRAMEBUFFER,W);for(let zi=0;zi<vt;zi++)zn?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ge.__webglTexture,L,oe+zi):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Ge.__webglTexture,L),xs?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Fn.__webglTexture,et,ke+zi):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Fn.__webglTexture,et),L!==0?w.blitFramebuffer(Nt,$t,Nt+lt,$t+ct,Yt,_e,Yt+lt,_e+ct,w.COLOR_BUFFER_BIT,w.NEAREST):xs?w.copyTexSubImage3D(Kt,et,Yt,_e,ke+zi,Nt,$t,lt,ct):w.copyTexSubImage2D(Kt,et,Yt,_e,Nt,$t,lt,ct);O.bindFramebuffer(w.READ_FRAMEBUFFER,null),O.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else xs?P.isDataTexture||P.isData3DTexture?w.texSubImage3D(Kt,et,Yt,_e,ke,lt,ct,vt,we,$e,ae.data):Q.isCompressedArrayTexture?w.compressedTexSubImage3D(Kt,et,Yt,_e,ke,lt,ct,vt,we,ae.data):w.texSubImage3D(Kt,et,Yt,_e,ke,lt,ct,vt,we,$e,ae):P.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,et,Yt,_e,lt,ct,we,$e,ae.data):P.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,et,Yt,_e,ae.width,ae.height,we,ae.data):w.texSubImage2D(w.TEXTURE_2D,et,Yt,_e,lt,ct,we,$e,ae);O.pixelStorei(w.UNPACK_ROW_LENGTH,je),O.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Ee),O.pixelStorei(w.UNPACK_SKIP_PIXELS,Nn),O.pixelStorei(w.UNPACK_SKIP_ROWS,Je),O.pixelStorei(w.UNPACK_SKIP_IMAGES,Hi),et===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&w.generateMipmap(Kt),O.unbindTexture()},this.initRenderTarget=function(P){$.get(P).__webglFramebuffer===void 0&&K.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?K.setTextureCube(P,0):P.isData3DTexture?K.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?K.setTexture2DArray(P,0):K.setTexture2D(P,0),O.unbindTexture()},this.resetState=function(){tt=0,k=0,ot=null,O.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Fe._getUnpackColorSpace()}};var de=i=>document.getElementById(i),Vo=new R,yM=new R,wm=new tn,ou=class{constructor(t,e,n){this.settings=t,this.input=e,this.audio=n,this.game=null,this.admin=null,this.messages=[],this.damageFlash=0,this.adminReturn="main",this.el={hud:de("hud"),shield:de("bar-shield"),hull:de("bar-hull"),boost:de("bar-boost"),heat:de("bar-heat"),heatLabel:de("heat-label"),speed:de("speed"),throttle:de("bar-throttle"),missiles:de("missiles"),missileCount:de("missile-count"),score:de("score"),lives:de("lives"),cruisers:de("cruisers-left"),fightersCount:de("fighters-count"),status:de("status"),msgs:de("messages"),target:de("target-box"),targetName:de("target-name"),targetDist:de("target-dist"),targetHp:de("target-hp"),lead:de("lead-pip"),arrow:de("target-arrow"),lock:de("lock-indicator"),damage:de("damage-flash"),radar:de("radar"),mainMenu:de("main-menu"),pauseMenu:de("pause-menu"),endMenu:de("end-menu"),adminPanel:de("admin-panel"),endTitle:de("end-title"),endStats:de("end-stats"),padStatus:de("pad-status-menu"),crosshair:de("crosshair"),targetInfo:de("target-info"),squadCount:de("squad-count"),squadOrder:de("squad-order"),stationHp:de("station-hp"),brackets:de("brackets"),holoShield:de("holo-shield"),holoHull:de("holo-hull"),holoSpeed:de("holo-speed"),holoWeapons:de("holo-weapons-state"),holoFoils:de("holo-foils-state"),holoReticle:document.querySelector("#holo-svg .reticle"),missileWarn:de("missile-warn"),drift:de("drift-ind"),cmCount:de("cm-count"),shMode:de("sh-mode"),shFront:de("sh-front"),shRear:de("sh-rear")},this.powerPips=["pw-e","pw-w","pw-s"].map(s=>{let r=de(s),o=[];for(let a=0;a<4;a++){let l=document.createElement("span");l.className="pip",r.appendChild(l),o.push(l)}return o}),this.lockBeep=0,this.bracketPool=[],this.radarCtx=this.el.radar.getContext("2d");for(let s=0;s<Rt.missile.max;s++){let r=document.createElement("div");r.className="missile-icon",this.el.missiles.appendChild(r)}this.missileIcons=[...this.el.missiles.children],de("btn-start").onclick=()=>this.startGame(),de("btn-admin-main").onclick=()=>this.openAdmin("main"),de("btn-resume").onclick=()=>this.resume(),de("btn-admin-pause").onclick=()=>this.openAdmin("pause"),de("btn-quit").onclick=()=>this.toMainMenu(),de("btn-restart").onclick=()=>this.startGame(),de("btn-end-menu").onclick=()=>this.toMainMenu()}bindingHint(t){let e=this.settings.keys[t],n=[];return e&&e[0]&&n.push(ua(e[0])),this.input.gamepadConnected&&this.settings.pad[t]&&n.push(fa(this.settings.pad[t])),n.join(" / ")||"\u2014"}show(t,e){t.classList.toggle("hidden",!e)}startGame(){this.audio.init(),this.show(this.el.mainMenu,!1),this.show(this.el.pauseMenu,!1),this.show(this.el.endMenu,!1),this.show(this.el.adminPanel,!1),this.show(this.el.hud,!0),this.clearMessages(),this.game.newGame()}showPause(){this.game.state="paused",this.audio.setEngine(!1,0,!1),this.show(this.el.pauseMenu,!0)}resume(){this.audio.init(),this.show(this.el.pauseMenu,!1),this.show(this.el.adminPanel,!1),this.game.state="playing"}toMainMenu(){this.show(this.el.pauseMenu,!1),this.show(this.el.endMenu,!1),this.show(this.el.adminPanel,!1),this.show(this.el.hud,!1),this.show(this.el.mainMenu,!0),this.audio.setEngine(!1,0,!1),this.game.state="menu",this.game.buildWorld(),this.game.player.mesh.visible=!1,this.clearMessages()}showEnd(t,e){this.show(this.el.hud,!1),this.show(this.el.endMenu,!0),this.el.endTitle.textContent=t?"SIEG! Alle Zerst\xF6rer vernichtet":e.endReason==="station"?"MISSION GESCHEITERT \u2013 Station verloren":"MISSION GESCHEITERT",this.el.endTitle.className=t?"good":"alert";let n=e.kills;this.el.endStats.innerHTML=`Punkte: <b>${e.player.score}</b><br>Zerst\xF6rer: ${n.cruisers} \xB7 J\xE4ger: ${n.fighters} \xB7 Gesch\xFCtzt\xFCrme: ${n.turrets} \xB7 Teilsysteme: ${n.subsystems}<br>Absch\xFCsse der Staffel: ${n.squad} \xB7 Fl\xFCgelm\xE4nner \xFCbrig: ${e.wingmen.filter(s=>s.alive).length} / ${Rt.wingman.count}<br>`+(e.station?`Station: ${Math.max(0,Math.round(100*e.station.hp/e.station.maxHp))} %<br>`:"")+`Einsatzzeit: ${Math.floor(e.time/60)}:${String(Math.floor(e.time%60)).padStart(2,"0")}`}openAdmin(t){this.adminReturn=t,this.audio.init(),this.show(this.el.mainMenu,!1),this.show(this.el.pauseMenu,!1),this.admin.open(),this.show(this.el.adminPanel,!0)}closeAdmin(){this.admin.close(),this.show(this.el.adminPanel,!1),this.adminReturn==="pause"?this.show(this.el.pauseMenu,!0):this.show(this.el.mainMenu,!0)}adminOpen(){return!this.el.adminPanel.classList.contains("hidden")}updateMenus(){let t=this.game;if(this.adminOpen()){this.admin.tick();return}t.state==="menu"?(this.el.padStatus.textContent=this.input.gamepadConnected?"\u{1F3AE} Gamepad verbunden \u2013 Start/Feuer-Taste zum Starten":"Kein Gamepad erkannt (Taste am Gamepad dr\xFCcken, um es zu aktivieren)",(this.input.pressed("pause")||this.input.pressed("fireMissile"))&&this.startGame()):(t.state==="victory"||t.state==="gameover")&&(this.input.pressed("fireMissile")&&this.startGame(),this.input.pressed("pause")&&this.toMainMenu())}message(t,e=2.5,n="",s=null){if(s){let o=this.messages.find(a=>a.key===s);if(o){o.t=e;return}}let r=document.createElement("div");for(r.className="msg "+n,r.textContent=t,this.el.msgs.appendChild(r),this.messages.push({div:r,t:e,key:s});this.messages.length>5;)this.messages.shift().div.remove()}clearMessages(){for(let t of this.messages)t.div.remove();this.messages=[]}flashDamage(){this.damageFlash=.5}update(t,e){let n=t.player,s=Rt.player,r=this.el;for(let u=this.messages.length-1;u>=0;u--){let f=this.messages[u];f.t-=e,f.div.style.opacity=Math.min(1,f.t*2),f.t<=0&&(f.div.remove(),this.messages.splice(u,1))}this.damageFlash=Math.max(0,this.damageFlash-e),r.damage.style.opacity=this.damageFlash,r.shield.style.width=100*Math.max(0,n.shield)/n.maxShield+"%",r.hull.style.width=100*Math.max(0,n.hull)/s.hullMax+"%",r.hull.classList.toggle("critical",n.hull<30),r.boost.style.width=100*n.boost/s.boostMax+"%",r.heat.style.width=n.heat+"%",r.heat.classList.toggle("overheat",n.overheated),r.heatLabel.textContent=n.overheated?"LASER \xDCBERHITZT":"LASER-HITZE",r.speed.textContent=Math.round(n.speed),r.throttle.style.width=n.throttle*100+"%",r.missileCount.textContent=n.missiles+" / "+Rt.missile.max,this.missileIcons.forEach((u,f)=>u.classList.toggle("empty",f>=n.missiles)),r.score.textContent=n.score,r.lives.textContent="\u25B2".repeat(Math.max(0,n.lives));let o=t.cruisers.filter(u=>u.alive).length;r.cruisers.textContent=o+" / "+t.cruisers.length,r.fightersCount.textContent=t.fighters.length;let a=t.wingmen.filter(u=>u.alive);r.squadCount.textContent=a.length+" / "+Rt.wingman.count;let l={free:"FREI",attack:"ANGRIFF",cover:"DECKUNG",defend:"STATION"};if(r.squadOrder.textContent=a.length&&l[a[0].order]||"",t.station){let u=Math.max(0,Math.round(100*t.station.hp/t.station.maxHp));r.stationHp.textContent=u+" %",r.stationHp.style.color=u<30?"#ff6a50":u<60?"#ffd040":"#7fffb0"}let c="",h="";t.playerInOwnHangar&&n.alive?(c="HANGAR \xB7 TR\xC4GER BASTION \u2013 Raketen & Rumpf werden aufgef\xFCllt",h="good"):t.enemyHangar?(c="FEINDLICHER HANGAR \xB7 NUR RAKETEN \u2013 Reaktor zerst\xF6ren!",h="alert"):n.missiles===0&&(c="RAKETEN LEER \u2013 zur\xFCck zum Hangar des Tr\xE4gers",h="warn"),r.status.textContent=c,r.status.className=h,r.crosshair.classList.toggle("blocked",!!t.enemyHangar),this.updatePower(t,e),document.getElementById("hud").classList.toggle("cockpit",t.cameraMode==="cockpit"),this.updateTarget(t),this.updateBrackets(t),this.drawRadar(t),t.cameraMode==="cockpit"&&this.updateHolo(t)}updatePower(t,e){let n=t.player,s=this.el;this.powerPips.forEach((l,c)=>{let h=Math.round(n.power[c]);l.forEach((u,f)=>u.classList.toggle("on",f<h))}),s.cmCount.textContent=n.countermeasures+" / "+Rt.countermeasure.max,s.shMode.textContent=n.shieldFocus==="front"?"VORN":n.shieldFocus==="rear"?"HINTEN":"V = H";for(let[l,c]of[[s.shFront,!0],[s.shRear,!1]]){let h=n.shieldCap(c),u=h>0?(c?n.shieldF:n.shieldR)/h:0;l.style.width=100*(c?n.shieldFrac:1-n.shieldFrac)/Rt.shieldFocus.frac+"%",l.firstChild.style.width=100*Math.max(0,Math.min(1,u))+"%",l.classList.toggle("low",u<.25)}this.show(s.drift,n.alive&&n.drifting);let r=1/0;for(let l of t.enemyMissiles)l.alive&&l.target===n&&(r=Math.min(r,l.mesh.position.distanceTo(n.pos)));this.lockBeep-=e;let o="",a="";n.alive&&r<1/0?(o="RAKETE "+Math.round(r)+" m \xB7 "+this.bindingHint("countermeasure")+": T\xC4USCHK\xD6RPER",a="incoming",this.lockBeep<=0&&(this.audio.beep(1700,.05,.14,"square"),this.lockBeep=Math.max(.08,Math.min(.5,r/1500)))):n.alive&&n.lockWarn>.15&&(o="ZIELERFASSUNG "+Math.round(n.lockWarn*100)+" %",a="lock",this.lockBeep<=0&&(this.audio.beep(1100,.04,.08,"square"),this.lockBeep=.55-.4*n.lockWarn)),s.missileWarn.textContent=o,s.missileWarn.className=o?a:"hidden"}project(t,e){Vo.copy(t).project(e);let n=yM.copy(t).applyMatrix4(e.matrixWorldInverse).z>0;return{x:(Vo.x*.5+.5)*window.innerWidth,y:(-Vo.y*.5+.5)*window.innerHeight,ndcX:Vo.x,ndcY:Vo.y,behind:n}}updateTarget(t){let e=this.el,n=t.player,s=n.target;if(this.show(this.el.targetInfo,!!(n.alive&&s&&s.alive)),!n.alive||!s||!s.alive){this.show(e.target,!1),this.show(e.lead,!1),this.show(e.arrow,!1),this.show(e.lock,!1);return}let r=t.camera,o=s.getWorldPos(new R),a=o.distanceTo(n.pos),l=this.project(o,r);if(!l.behind&&Math.abs(l.ndcX)<.95&&Math.abs(l.ndcY)<.95){this.show(e.target,!0),this.show(e.arrow,!1);let f=Math.max(34,Math.min(220,s.radius*2*window.innerHeight/(a*Math.tan(r.fov*Math.PI/360)*2)*1.6));e.target.style.transform=`translate(${l.x-f/2}px, ${l.y-f/2}px)`,e.target.style.width=e.target.style.height=f+"px"}else{this.show(e.target,!1),this.show(e.arrow,!0);let f=l.ndcX,d=l.ndcY;l.behind&&(f=-f,d=-d);let x=Math.atan2(d,f),g=window.innerWidth*.42,p=window.innerHeight*.4,m=window.innerWidth/2+Math.cos(x)*g,_=window.innerHeight/2-Math.sin(x)*p;e.arrow.style.transform=`translate(${m-14}px, ${_-14}px) rotate(${-x}rad)`}e.targetName.textContent=s.name,e.targetDist.textContent=Math.round(a)+" m",e.targetHp.style.width=Math.max(0,100*s.hp/s.maxHp)+"%";let h=t.leadPoint(s);if(h&&s.vel&&a<1e3){let f=this.project(h,r);f.behind?this.show(e.lead,!1):(this.show(e.lead,!0),e.lead.style.transform=`translate(${f.x-7}px, ${f.y-7}px)`)}else this.show(e.lead,!1);let u=t.isLockable(s)||s.type==="reactor";this.show(e.lock,u&&n.missiles>0),e.target.classList.toggle("locked",u)}updateHolo(t){let e=t.player,n=Rt.player,s=this.el;s.holoShield.style.strokeDasharray=`${100*Math.max(0,e.shield)/e.maxShield} 100`,s.holoHull.style.strokeDasharray=`${100*Math.max(0,e.hull)/n.hullMax} 100`,s.holoHull.classList.toggle("critical",e.hull<30),s.holoSpeed.textContent=Math.round(e.speed)+" m/s";let r=!!t.enemyHangar;s.holoWeapons.textContent=r?"[GESPERRT]":e.overheated?"[\xDCBERHITZT]":"[BEREIT]",s.holoWeapons.classList.toggle("hot",r||e.overheated);let o=e.mesh.userData.foil??1;s.holoFoils.textContent=o>.95?"ANGRIFFSSTELLUNG":o<.05?"REISESTELLUNG":"IN BEWEGUNG",s.holoReticle.classList.toggle("blocked",r)}updateBrackets(t){let e=t.camera,n=t.player,s=[];if(n.alive){for(let o of t.fighters)o.alive&&o!==n.target&&s.push([o,!1]);for(let o of t.wingmen)o.alive&&o.mode!=="docked"&&o.mode!=="launchWait"&&s.push([o,!0])}let r=0;for(let[o,a]of s){let l=o.pos.distanceTo(n.pos);if(l>2500)continue;let c=this.project(o.pos,e);if(c.behind||Math.abs(c.ndcX)>1||Math.abs(c.ndcY)>1)continue;let h=this.bracketPool[r];h||(h=document.createElement("div"),h.innerHTML='<span class="c tl"></span><span class="c tr"></span><span class="c bl"></span><span class="c br"></span><span class="tag"></span>',this.el.brackets.appendChild(h),this.bracketPool.push(h)),r++;let u=Math.max(18,Math.min(70,2600/Math.max(l,1)+14));h.className="bracket"+(a?" friend":""),h.style.display="block",h.style.width=h.style.height=u+"px",h.style.transform=`translate(${c.x-u/2}px, ${c.y-u/2}px)`,h.lastChild.textContent=a?o.name:""}for(let o=r;o<this.bracketPool.length;o++)this.bracketPool[o].style.display="none"}drawRadar(t){let e=this.radarCtx,n=this.el.radar.width,s=this.el.radar.height,r=n/2,o=s/2,a=n/2-4,l=4e3;e.clearRect(0,0,n,s),e.fillStyle="rgba(10,30,50,0.55)",e.beginPath(),e.arc(r,o,a,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(90,200,255,0.5)",e.lineWidth=1;for(let u of[1,.66,.33])e.beginPath(),e.arc(r,o,a*u,0,Math.PI*2),e.stroke();e.beginPath(),e.moveTo(r,o-a),e.lineTo(r,o+a),e.moveTo(r-a,o),e.lineTo(r+a,o),e.stroke();let c=t.player;wm.copy(c.quat).invert();let h=(u,f,d,x="dot",g=!1)=>{let p=Vo.subVectors(u,c.pos).applyQuaternion(wm),m=p.x/l,_=p.z/l,y=Math.hypot(m,_);y>1&&(m/=y,_/=y);let M=r+m*a,S=o+_*a;e.globalAlpha=p.y<-40?.5:1,e.fillStyle=f,x==="square"?e.fillRect(M-d,S-d,d*2,d*2):(e.beginPath(),e.arc(M,S,d,0,Math.PI*2),e.fill()),Math.abs(p.y)>40&&(e.strokeStyle=f,e.beginPath(),e.moveTo(M,S),e.lineTo(M,S+(p.y>0?-6:6)),e.stroke()),g&&(e.strokeStyle="#fff",e.beginPath(),e.arc(M,S,d+3,0,Math.PI*2),e.stroke()),e.globalAlpha=1};h(t.carrier.center,"#4ab0ff",6,"square"),t.station&&h(t.station.center,t.station.alive?"#7fd8ff":"#777",5,"square");for(let u of t.wingmen)u.alive&&u.mode!=="docked"&&h(u.pos,"#7fffb0",2.5);for(let u of t.cruisers)if(u.wreck&&h(u.center,"#777",5,"square"),!!u.alive){h(u.center,"#ff4030",6,"square",c.target===u);for(let f of u.turrets)f.alive&&c.target===f&&h(f.worldPos,"#ffa040",2.5,"dot",!0)}for(let u of t.fighters)u.alive&&h(u.pos,"#ff7070",2.5,"dot",c.target===u);for(let u of t.missiles)u.alive&&h(u.mesh.position,"#ffd070",1.5);e.fillStyle="#7fffb0",e.beginPath(),e.moveTo(r,o-6),e.lineTo(r-4,o+4),e.lineTo(r+4,o+4),e.closePath(),e.fill()}};var Nr=i=>document.getElementById(i),au=class{constructor(t,e,n,s){this.settings=t,this.input=e,this.audio=n,this.ui=s,this.activeBtn=null,this.tbody=Nr("bind-table-body"),this.notice=Nr("admin-notice"),this.padStatus=Nr("pad-status"),Nr("btn-admin-back").onclick=()=>{this.cancelCapture(),s.closeAdmin()},Nr("btn-admin-reset").onclick=()=>{this.cancelCapture();let r=y0();for(let o of Object.keys(r))this.settings[o]=r[o];this.save(),this.render(),this.setNotice("Standardbelegung wiederhergestellt.")},this.bindSetting("opt-invert","invertPitch","checkbox"),this.bindSetting("opt-bloom","bloom","checkbox"),this.bindSetting("opt-sens","sensitivity","range"),this.bindSetting("opt-deadzone","deadzone","range"),this.bindSetting("opt-vol-master","volumeMaster","range"),this.bindSetting("opt-vol-sfx","volumeSfx","range"),this.bindSetting("opt-vol-music","volumeMusic","range"),this.render()}bindSetting(t,e,n){let s=Nr(t),r=Nr(t+"-val"),o=()=>{this.settings[e]=n==="checkbox"?s.checked:parseFloat(s.value),r&&(r.textContent=Math.round(this.settings[e]*100)+"%"),this.save()};s.addEventListener("input",o),s.addEventListener("change",o),this.syncers=this.syncers||[],this.syncers.push(()=>{n==="checkbox"?s.checked=!!this.settings[e]:s.value=this.settings[e],r&&(r.textContent=Math.round(this.settings[e]*100)+"%")})}save(){x0(this.settings),this.audio.applyVolumes()}setNotice(t){this.notice.textContent=t}open(){this.render(),this.setNotice("Klick auf eine Belegung und dr\xFCcke dann die gew\xFCnschte Taste bzw. Gamepad-Taste/-Achse. Rechtsklick l\xF6scht eine Belegung.")}close(){this.cancelCapture()}cancelCapture(){this.input.cancelCapture(),this.activeBtn&&this.activeBtn.classList.remove("capturing"),this.activeBtn=null,this.render()}render(){for(let t of this.syncers||[])t();this.tbody.innerHTML="";for(let t of Jr){let e=document.createElement("tr"),n=document.createElement("td");n.textContent=t.label,e.appendChild(n);for(let o=0;o<2;o++){let a=document.createElement("td"),l=document.createElement("button");l.className="bind",l.textContent=ua(this.settings.keys[t.id][o]),l.onclick=()=>this.captureKey(t,o,l),l.oncontextmenu=c=>{c.preventDefault(),this.settings.keys[t.id][o]=null,this.save(),this.render()},a.appendChild(l),e.appendChild(a)}let s=document.createElement("td"),r=document.createElement("button");r.className="bind pad",r.textContent=fa(this.settings.pad[t.id]),r.onclick=()=>this.capturePad(t,r),r.oncontextmenu=o=>{o.preventDefault(),this.settings.pad[t.id]=null,this.save(),this.render()},s.appendChild(r),e.appendChild(s),this.tbody.appendChild(e)}}beginCapture(t){return this.activeBtn===t?(this.cancelCapture(),!1):(this.activeBtn&&this.cancelCapture(),this.activeBtn=t,t.classList.add("capturing"),!0)}captureKey(t,e,n){this.beginCapture(n)&&(n.textContent="Taste dr\xFCcken\u2026",this.input.startCapture("key",s=>{this.activeBtn=null;let r=null;for(let o of Jr){let a=this.settings.keys[o.id];for(let l=0;l<2;l++)a[l]===s&&!(o.id===t.id&&l===e)&&(a[l]=null,r=o.label)}this.settings.keys[t.id][e]=s,this.save(),this.render(),this.setNotice(`\u201E${t.label}\u201C \u2192 ${ua(s)}`+(r?` (von \u201E${r}\u201C entfernt)`:""))}))}capturePad(t,e){if(!this.input.getPad()){this.setNotice("Kein Gamepad erkannt. Gamepad verbinden und eine Taste darauf dr\xFCcken.");return}this.beginCapture(e)&&(e.textContent="Gamepad-Taste/Achse\u2026",this.input.startCapture("pad",n=>{this.activeBtn=null;let s=null;for(let r of Jr){let o=this.settings.pad[r.id];r.id!==t.id&&o&&o.type===n.type&&o.index===n.index&&(o.type==="button"||o.sign===n.sign)&&(this.settings.pad[r.id]=null,s=r.label)}this.settings.pad[t.id]=n,this.save(),this.render(),this.setNotice(`\u201E${t.label}\u201C \u2192 ${fa(n)}`+(s?` (von \u201E${s}\u201C entfernt)`:""))}))}tick(){let t=this.input.getPad();this.padStatus.textContent=t?`\u{1F3AE} Verbunden: ${t.id}`:"Kein Gamepad verbunden \u2013 Gamepad anschlie\xDFen und eine Taste dr\xFCcken."}};var Wo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Mi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},_M=new Rr(-1,1,1,-1,0,1),Ed=class extends fe{constructor(){super(),this.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Wt([0,2,0,0,2,0],2))}},vM=new Ed,rr=class{constructor(t){this._mesh=new Xt(vM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,_M)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Xo=class extends Mi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof dn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Fs.clone(t.uniforms),this.material=new dn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new rr(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var wl=class extends Mi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},lu=class extends Mi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var cu=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new bt);this._width=n.width,this._height=n.height,e=new bn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:On}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Xo(Wo),this.copyPass.material.blending=Is,this.timer=new ol}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}wl!==void 0&&(o instanceof wl?n=!0:o instanceof lu&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new bt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var hu=class extends Mi{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ue}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Rm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ue(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var qo=class i extends Mi{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new bt(t.x,t.y):new bt(256,256),this.clearColor=new ue(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new bn(r,o,{type:On,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new bn(r,o,{type:On,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new bn(r,o,{type:On,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=Rm;this.highPassUniforms=Fs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new dn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new bt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Fs.clone(Wo.uniforms),this.blendMaterial=new dn({uniforms:this.copyUniforms,vertexShader:Wo.vertexShader,fragmentShader:Wo.fragmentShader,premultipliedAlpha:!0,blending:_n,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ue,this._oldClearAlpha=1,this._basic=new qe,this._fsQuad=new rr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new bt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new dn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new bt(.5,.5)},direction:{value:new bt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new dn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};qo.BlurDirectionX=new bt(1,0);qo.BlurDirectionY=new bt(0,1);var Rl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var uu=class extends Mi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Fs.clone(Rl.uniforms),this.material=new Po({name:Rl.name,uniforms:this.uniforms,vertexShader:Rl.vertexShader,fragmentShader:Rl.fragmentShader}),this._fsQuad=new rr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Fe.getTransfer(this._outputColorSpace)===Ve&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ll?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===cl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===hl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ir?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===fl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===dl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ul&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var fu=class extends Sr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Re;t.deleteAttribute("uv");let e=new Bt({side:xn}),n=new Bt,s=new Xi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Xt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new za(t,n,6),a=new Xe;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Xt(t,Yo(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Xt(t,Yo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Xt(t,Yo(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Xt(t,Yo(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new Xt(t,Yo(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Xt(t,Yo(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Yo(i){return new tl({color:0,emissive:16777215,emissiveIntensity:i})}function wn(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Un(s);return r.wrapS=r.wrapT=ri,n&&(r.colorSpace=Ke),r.anisotropy=8,r}function on(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Td(i,t,e,n,s,r,o,a={}){let{c:l,e:c,b:h,ro:u}=i,f=a.frame||"#6a707a";l.fillStyle=f,l.fillRect(t-1,e-1,n+2,s+2);let d=l.createLinearGradient(t,e,t+n*.4,e+s);d.addColorStop(0,"#5d7088"),d.addColorStop(.35,"#18232f"),d.addColorStop(1,"#0b1118"),l.fillStyle=d,l.fillRect(t,e,n,s);let x=a.mullions||(n>=9?Math.floor(n/6):0);l.fillStyle=f;for(let g=1;g<=x;g++)l.fillRect(t+Math.round(n*g/(x+1)),e,1,s);if(a.transom&&s>=8&&l.fillRect(t,e+Math.round(s*.38),n,1),h&&(h.fillStyle="#c8c8c8",h.fillRect(t-1,e-1,n+2,s+2),h.fillStyle="#3a3a3a",h.fillRect(t,e,n,s)),u&&(u.fillStyle="#1c1c1c",u.fillRect(t,e,n,s)),r&&c){let g=o()<.72,p=.45+o()*.55,m=g?[255,196,120]:[165,205,255],_=c.createLinearGradient(t,e,t,e+s),y=M=>`rgb(${Math.floor(m[0]*p*M)},${Math.floor(m[1]*p*M)},${Math.floor(m[2]*p*M)})`;_.addColorStop(0,y(.55)),_.addColorStop(1,y(1)),c.fillStyle=_,c.fillRect(t,e,n,s),c.fillStyle="#000";for(let M=1;M<=x;M++)c.fillRect(t+Math.round(n*M/(x+1)),e,1,s);a.transom&&s>=8&&c.fillRect(t,e+Math.round(s*.38),n,1),o()<.12&&c.fillRect(t+Math.floor(o()*(n-2)),e+Math.floor(s*.35),2,s-Math.floor(s*.35))}}var du={};function Im(i="grey"){if(du[i])return du[i];let t=1024,e=i==="white",n=on(e?21:7),s=()=>{let p=document.createElement("canvas");return p.width=p.height=t,p},r=s(),o=s(),a=s(),l=s(),c={c:r.getContext("2d"),e:o.getContext("2d"),b:a.getContext("2d"),ro:l.getContext("2d")},{c:h,e:u,b:f,ro:d}=c;h.fillStyle=e?"#e4e6e9":"#bcbfc4",h.fillRect(0,0,t,t),u.fillStyle="#000",u.fillRect(0,0,t,t),f.fillStyle="#808080",f.fillRect(0,0,t,t),d.fillStyle="#909090",d.fillRect(0,0,t,t);let x=[32,64,64,96,128,192];for(let p=0;p<700;p++){let m=x[Math.floor(n()*x.length)],_=x[Math.floor(n()*4)]/(n()<.5?1:2),y=Math.floor(n()*(t/32))*32,M=Math.floor(n()*(t/32))*32,S=e?218+Math.floor(n()*26):176+Math.floor(n()*40);h.fillStyle=`rgb(${S},${S+1},${S+3})`,h.fillRect(y,M,m,_);let b=118+Math.floor(n()*20);f.fillStyle=`rgb(${b},${b},${b})`,f.fillRect(y,M,m,_);let v=110+Math.floor(n()*70);d.fillStyle=`rgb(${v},${v},${v})`,d.fillRect(y,M,m,_)}h.strokeStyle=e?"rgba(110,116,126,0.55)":"rgba(40,42,48,0.6)",f.strokeStyle="#3a3a3a",h.lineWidth=f.lineWidth=1;for(let p=0;p<360;p++){let m=Math.floor(n()*(t/32))*32+.5,_=Math.floor(n()*(t/32))*32+.5,y=x[Math.floor(n()*x.length)],M=x[Math.floor(n()*4)]/2;h.strokeRect(m,_,y,M),f.strokeRect(m,_,y,M)}for(let p=0;p<=t;p+=128)for(let m of[h,f])m.beginPath(),m.moveTo(p+.5,0),m.lineTo(p+.5,t),m.moveTo(0,p+.5),m.lineTo(t,p+.5),m.stroke();h.fillStyle=e?"rgba(120,126,136,0.6)":"rgba(60,62,68,0.7)",f.fillStyle="#b0b0b0";for(let p=0;p<40;p++){let m=Math.floor(n()*(t/32))*32+3,_=Math.floor(n()*t);for(let y=_;y<Math.min(t,_+120);y+=6)h.fillRect(y,m,1,1),f.fillRect(y,m,1,1)}for(let p=0;p<120;p++){let m=6+Math.floor(n()*26),_=4+Math.floor(n()*10),y=Math.floor(n()*(t-m)),M=Math.floor(n()*(t-_));if(h.fillStyle=e?"rgba(150,156,166,0.8)":"rgba(70,72,80,0.85)",h.fillRect(y,M,m,_),f.fillStyle=n()<.5?"#606060":"#a0a0a0",f.fillRect(y,M,m,_),n()<.5){h.fillStyle="rgba(20,22,26,0.6)",f.fillStyle="#505050";for(let S=M+1;S<M+_-1;S+=2)h.fillRect(y+1,S,m-2,1),f.fillRect(y+1,S,m-2,1)}}for(let p=0;p<9;p++){let m=48+p*112+Math.floor(n()*10),_=n()<.5,y=Math.floor(n()*60);for(;y<t-20;){let M=n()<.08,S=M?26:9,b=M?13:10,v=M?1+Math.floor(n()*3):4+Math.floor(n()*18),T=n()<.8;for(let N=0;N<v&&y+S<t-2;N++)Td(c,y,m,S,b,T&&n()<.82,n,{mullions:M?3:0,transom:M}),_&&Td(c,y,m+18,S,b,T&&n()<.75,n),y+=S+(M?4:6);y+=24+Math.floor(n()*140)}}let g=(p,m)=>{let _=new Un(p);return _.wrapS=_.wrapT=ri,m&&(_.colorSpace=Ke),_.anisotropy=8,_};return du[i]={map:g(r,!0),emissive:g(o,!0),bump:g(a,!1),rough:g(l,!1)},du[i]}function Rd(){return Im("grey").map}function mu(i,t=16769184,e=.8,n="grey"){let s=Im(n);return new Bt({color:i,map:s.map,emissive:t,emissiveMap:s.emissive,emissiveIntensity:e,bumpMap:s.bump,bumpScale:1.2,roughnessMap:s.rough,metalness:.45,roughness:.9})}function MM(i,t){let[e,n]=i,[s,r]=t,o=[],a=(l,c)=>{c[0]-l[0]>.01&&c[1]-l[1]>.01&&c[2]-l[2]>.01&&o.push([l,c])};return a([e[0],e[1],e[2]],[s[0],n[1],n[2]]),a([r[0],e[1],e[2]],[n[0],n[1],n[2]]),a([s[0],e[1],e[2]],[r[0],s[1],n[2]]),a([s[0],r[1],e[2]],[r[0],n[1],n[2]]),a([s[0],s[1],e[2]],[r[0],r[1],s[2]]),a([s[0],s[1],r[2]],[r[0],r[1],n[2]]),o}function Cl(i,t=1){return new qe({color:i,transparent:!0,opacity:t,blending:_n,depthWrite:!1})}var Al=null;function Jo(){if(Al)return Al;let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,0.6)"),e.addColorStop(.6,"rgba(255,255,255,0.12)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Al=new Un(i),Al.colorSpace=Ke,Al}function Rn(i,t){let e=new Ks(new Rs({map:Jo(),color:i,blending:_n,depthWrite:!1,transparent:!0}));return e.scale.set(t,t,t),e}var Fr=new R,Ur=new R,$o=new R,Zo=new R,wd=new R;function Il(i,t){let e=i.attributes.position,n=new Float32Array(e.count*2);for(let s=0;s<e.count;s+=3){Fr.fromBufferAttribute(e,s),Ur.fromBufferAttribute(e,s+1),$o.fromBufferAttribute(e,s+2),Zo.subVectors($o,Ur).cross(wd.subVectors(Fr,Ur));let r=Math.abs(Zo.x),o=Math.abs(Zo.y),a=Math.abs(Zo.z);for(let l=0;l<3;l++){let c=l===0?Fr:l===1?Ur:$o,h,u;o>=r&&o>=a?(h=c.x,u=c.z):r>=a?(h=c.z,u=c.y):(h=c.x,u=c.y),n[(s+l)*2]=h/t,n[(s+l)*2+1]=u/t}}i.setAttribute("uv",new Ue(n,2))}function Bs(i,{capStart:t=!0,capEnd:e=!0,unit:n=0}={}){let s=[],r=i.map(u=>{let f=0,d=0;for(let x of u.pts)f+=x[0],d+=x[1];return new R(f/u.pts.length,d/u.pts.length,u.z)}),o=(u,f,d,x)=>{Fr.set(...u),Ur.set(...f),$o.set(...d),Zo.subVectors(Ur,Fr).cross(wd.subVectors($o,Fr));let g=wd.copy(Fr).add(Ur).add($o).multiplyScalar(1/3).sub(x);Zo.dot(g)<0?s.push(...u,...d,...f):s.push(...u,...f,...d)},a=(u,f)=>{let d=i[u],x=d.pts[(f+d.pts.length)%d.pts.length];return[x[0],x[1],d.z]};for(let u=0;u<i.length-1;u++){let f=i[u].pts.length,d=r[u].clone().lerp(r[u+1],.5);for(let x=0;x<f;x++){let g=a(u,x),p=a(u,x+1),m=a(u+1,x+1),_=a(u+1,x),y=(g[2]+m[2])/2,M=i[u+1].z===i[u].z?.5:(y-i[u].z)/(i[u+1].z-i[u].z),S=r[u].clone().lerp(r[u+1],M);o(g,p,m,S),o(g,m,_,S)}}let l=(u,f)=>{let d=i[u].pts.length,x=r[u],g=x.clone().addScaledVector(new R(0,0,1),-f*10);for(let p=0;p<d;p++)o([x.x,x.y,x.z],a(u,p),a(u,p+1),g)},c=Math.sign(i[i.length-1].z-i[0].z)||1;t&&l(0,-c),e&&l(i.length-1,c);let h=new fe;return h.setAttribute("position",new Wt(s,3)),h.computeVertexNormals(),n&&Il(h,n),h}var gu=48;function pu(i,t){let e=-Math.PI/2+t*Math.PI*2,n=Math.cos(e),s=Math.sin(e),r=2/i.n,o=(i.top+i.bot)/2,a=(i.top-i.bot)/2;return[Math.sign(n)*Math.abs(n)**r*i.hw,o+Math.sign(s)*Math.abs(s)**r*a]}function Us(i,t){if(t<=i[0].z)return i[0];for(let e=0;e<i.length-1;e++){let n=i[e],s=i[e+1];if(t<=s.z){let r=(t-n.z)/(s.z-n.z),o=a=>n[a]+(s[a]-n[a])*r;return{z:t,hw:o("hw"),top:o("top"),bot:o("bot"),n:o("n")}}}return i[i.length-1]}function Ad(i,t){let e=(i.top+i.bot)/2,n=(i.top-i.bot)/2,s=Math.min(1,Math.abs((t-e)/n));return i.hw*Math.pow(1-Math.pow(s,i.n),1/i.n)}function Pm(i,{capStart:t=!0,capEnd:e=!0,vUnit:n=100}={}){let s=[],r=[],o=[],a=gu;for(let u of i)for(let f=0;f<=a;f++){let[d,x]=pu(u,f/a);s.push(d,x,u.z),r.push(f/a,u.z/n)}let l=a+1;for(let u=0;u<i.length-1;u++)for(let f=0;f<a;f++){let d=u*l+f,x=d+1,g=d+l,p=g+1;o.push(d,x,g,x,p,g)}let c=(u,f)=>{let d=i[u],x=s.length/3;s.push(0,(d.top+d.bot)/2,d.z),r.push(.5,.5);for(let g=0;g<=a;g++){let[p,m]=pu(d,g/a);s.push(p,m,d.z),r.push(p/200+.5,m/200+.5)}for(let g=0;g<a;g++)f?o.push(x,x+2+g,x+1+g):o.push(x,x+1+g,x+2+g)};t&&c(0,!0),e&&c(i.length-1,!1);let h=new fe;return h.setAttribute("position",new Wt(s,3)),h.setAttribute("uv",new Wt(r,2)),h.setIndex(o),h.computeVertexNormals(),h}function Lm(i,t,e,n=null){let s=i[0].z,r=i[i.length-1].z;for(let o=s;o<r-.01;o+=t){let a=Math.min(r,o+t),l=Us(i,o),c=Us(i,a),h={hw:Math.min(l.hw,c.hw),top:Math.min(l.top,c.top),bot:Math.max(l.bot,c.bot),n:Math.min(l.n,c.n)},u=(h.top+h.bot)/2,f=(h.top-h.bot)/2;for(let d of[.25,.55,.92]){let x=f*d,g=Ad(h,u+x)*.97,p=[[-g,u-x,o],[g,u+x,a]];if(n){let m=[n[0].map((_,y)=>Math.max(_,p[0][y])),n[1].map((_,y)=>Math.min(_,p[1][y]))];if(m[1][0]-m[0][0]>0&&m[1][1]-m[0][1]>0)for(let[_,y]of MM(p,m))e(_,y);else e(p[0],p[1])}else e(p[0],p[1])}}}function Dm(i,t,{pw:e=64,ph:n=48,frame:s="#6a707a",litProb:r=.85,seed:o=3,tint:a=null}={}){let l=i*e,c=t*n,h=on(o),u=()=>{let m=document.createElement("canvas");return m.width=l,m.height=c,m},f=u(),d=u(),x={c:f.getContext("2d"),e:d.getContext("2d")};x.c.fillStyle=s,x.c.fillRect(0,0,l,c),x.e.fillStyle="#000",x.e.fillRect(0,0,l,c);let g=Math.max(3,Math.round(e*.08));for(let m=0;m<t;m++)for(let _=0;_<i;_++)Td(x,_*e+g,m*n+g,e-2*g,n-2*g,h()<r,h,{frame:s,mullions:1,transom:!0});a&&(x.e.globalCompositeOperation="multiply",x.e.fillStyle=a,x.e.fillRect(0,0,l,c));let p=m=>{let _=new Un(m);return _.colorSpace=Ke,_.anisotropy=8,_};return{map:p(f),emissive:p(d)}}function Nm(){let i=new Ae,t=new Xt(new xe(.18,.18,1.6,6),new Bt({color:14540253,metalness:.5,roughness:.4}));t.rotation.x=Math.PI/2,i.add(t);let e=new Xt(new as(.18,.5,6),new Bt({color:16734746,emissive:4198400}));e.rotation.x=-Math.PI/2,e.position.z=-1.05,i.add(e);let n=Rn(16755268,2.4);return n.position.z=1.1,i.add(n),i}var Si=new R(0,.85,-.45);function Fm(){let i=new Ae,t=Math.tan(vi.degToRad(37)),e=t*16/9,n=(C,D,L)=>new R(Si.x+(C-.5)*2*e*L,Si.y+(.5-D)*2*t*L,Si.z-L),s=wn(64,512,(C,D,L)=>{C.fillStyle="#808080",C.fillRect(0,0,D,L);for(let et=0;et<L;et+=8)et%256>64||(C.fillStyle="#9a9a9a",C.fillRect(0,et,D,4),C.fillStyle="#5a5a5a",C.fillRect(0,et+4,D,2));C.fillStyle="#5a5a5a",C.fillRect(D/2-2,0,4,L)},!1),r=new Bt({color:6975608,metalness:.45,roughness:.58,bumpMap:s,bumpScale:.6}),o=new Bt({color:3949129,metalness:.45,roughness:.6,bumpMap:s,bumpScale:.5}),a=new Bt({color:2895926,metalness:.35,roughness:.62}),l=new Bt({color:5660006,metalness:.35,roughness:.58}),c=new Bt({color:1842979,metalness:.3,roughness:.7}),h=new Bt({color:10133930,metalness:.8,roughness:.3}),u=wn(64,256,(C,D,L)=>{for(let et=0;et<L;et+=8)C.fillStyle="#9a9a9a",C.fillRect(0,et,D,5),C.fillStyle="#3a3a3a",C.fillRect(0,et+5,D,3)},!1);u.wrapS=u.wrapT=ri;let f=new Bt({color:2895926,metalness:.5,roughness:.45,bumpMap:u,bumpScale:1.2}),d=wn(256,256,(C,D,L)=>{let et=on(7);C.fillStyle="#9aa0a8",C.fillRect(0,0,D,L);for(let lt=0;lt<260;lt++)C.fillStyle=et()<.5?"rgba(0,0,0,0.05)":"rgba(255,255,255,0.05)",C.fillRect(et()*D,et()*L,2+et()*30,1+et()*2);C.strokeStyle="#4a4f55",C.lineWidth=3,C.strokeRect(1.5,1.5,D-3,L-3),C.beginPath(),C.moveTo(0,L*.55),C.lineTo(D,L*.55),C.stroke(),C.fillStyle="#5c6168";for(let[lt,ct]of[[10,10],[D-10,10],[10,L-10],[D-10,L-10],[10,L*.55-9],[D-10,L*.55-9]])C.beginPath(),C.arc(lt,ct,3,0,Math.PI*2),C.fill()}),x=new Bt({color:5922920,metalness:.5,roughness:.58,map:d,side:sn}),g=new Bt({color:2303788,metalness:.5,roughness:.55,side:sn}),p=new Bt({color:2764597,metalness:.6,roughness:.45}),m=C=>new Bt({color:1118481,emissive:C,emissiveIntensity:2.2}),_=[m(16724e3),m(16748576),m(3211120),m(16764992)],y=(C,D,L=D*.8,et=r,lt=48)=>{let ct=new js(C.map(([Ee,Nn,Je])=>n(Ee,Nn,Je))),vt=[[-1,-.6],[-.7,-1],[.7,-1],[1,-.6],[1,.6],[.7,1],[-.7,1],[-1,.6]],Nt=[],$t=[],oe=[],Yt=ct.getLength(),_e=new R,ke=new R,ae=new R,we=new R;for(let Ee=0;Ee<=lt;Ee++){let Nn=Ee/lt;ct.getPointAt(Nn,we),ct.getTangentAt(Nn,_e),ke.subVectors(we,Si).normalize(),ae.crossVectors(_e,ke).normalize(),ke.crossVectors(ae,_e).normalize();for(let Je=0;Je<=vt.length;Je++){let[Hi,zn]=vt[Je%vt.length];Nt.push(we.x+ae.x*Hi*D+ke.x*zn*L,we.y+ae.y*Hi*D+ke.y*zn*L,we.z+ae.z*Hi*D+ke.z*zn*L),$t.push(Je/vt.length,Nn*Yt*.9)}}let $e=vt.length+1;for(let Ee=0;Ee<lt;Ee++)for(let Nn=0;Nn<vt.length;Nn++){let Je=Ee*$e+Nn,Hi=Je+1,zn=Je+$e,xs=zn+1;oe.push(Je,zn,Hi,Hi,zn,xs)}let Kt=new fe;Kt.setAttribute("position",new Wt(Nt,3)),Kt.setAttribute("uv",new Wt($t,2)),Kt.setIndex(oe),Kt.computeVertexNormals();let je=new Xt(Kt,et.isMeshStandardMaterial&&et.bumpMap?new Bt().copy(et):et);return je.material.side=sn,je.userData.curve=ct,i.add(je),je},M=new xe(1,1,1,8).rotateX(Math.PI/2),S=(C,D,L=D*.8,et=8)=>{let lt=y(C,D,L,a);y(C,D*.74,L*1.2,l),y(C,D*.12,L*1.32,c);let ct=lt.userData.curve,vt=new R,Nt=new R,$t=new R,oe=new R;for(let Yt=1;Yt<et;Yt++){let _e=Yt/et;ct.getPointAt(_e,oe),ct.getTangentAt(_e,vt),$t.subVectors(Si,oe).normalize(),Nt.crossVectors(vt,$t).normalize();for(let ke of[-1,1]){let ae=new Xt(M,h);ae.scale.set(D*.09,D*.09,D*.12),ae.position.copy(oe).addScaledVector(Nt,ke*D*.78).addScaledVector($t,L*.92),ae.lookAt(Si),i.add(ae)}}return lt},b=(C,D,L,et)=>y(C.map(([lt,ct,vt])=>[lt+D,ct+L,vt*.985]),et,et,f,40);S([[.232,.7,.76],[.24,.52,.78],[.265,.38,.8],[.3,.29,.82],[.4,.25,.85],[.5,.242,.86],[.6,.25,.85],[.7,.29,.82],[.735,.38,.8],[.76,.52,.78],[.768,.7,.76]],.044,.04,14),S([[.352,.67,.84],[.354,.45,.86],[.37,.35,.88],[.42,.29,.9],[.5,.278,.9],[.58,.29,.9],[.63,.35,.88],[.646,.45,.86],[.648,.67,.84]],.026,.026,12);for(let C of[-1,1]){let D=et=>C<0?et:1-et,L=[[D(.3),.295,.82],[D(.24),.16,.8],[D(.14),0,.74],[D(.02),-.2,.64],[D(-.05),-.5,.5]];S(L,.05,.045,8),b(L,-C*.03,-.012,.014),b(L,-C*.045,-.004,.009),S([[D(.232),.7,.74],[D(.16),.72,.66],[D(.08),.76,.56],[D(0),.8,.46],[D(-.15),.88,.34]],.036,.034,6)}S([[.02,-.2,.64],[.25,-.12,.74],[.5,-.1,.76],[.75,-.12,.74],[.98,-.2,.64]],.036,.035,10),b([[.1,-.17,.68],[.3,-.11,.74],[.5,-.095,.76],[.7,-.11,.74],[.9,-.17,.68]],0,.035,.011);let v=wn(256,512,(C,D,L)=>{C.fillStyle="#464c53",C.fillRect(0,0,D,L),C.fillStyle="#545b63",C.fillRect(D*.3,0,D*.4,L),C.strokeStyle="#2c3036",C.lineWidth=3;for(let et of[90,200,330,440])C.beginPath(),C.moveTo(0,et),C.lineTo(D,et),C.stroke();for(let et of[D*.3,D*.7])C.beginPath(),C.moveTo(et,0),C.lineTo(et,L),C.stroke();C.fillStyle="#c86a2a",C.fillRect(D*.36,18,D*.12,40),C.fillStyle="#3f7fb8",C.fillRect(D*.52,18,D*.12,40),C.fillStyle="#2a2e33";for(let et=0;et<14;et++)C.fillRect(20+et*53%200,110+et*26,14,6)});v.anisotropy=4;let T=new Bt({color:16777215,map:v,metalness:.45,roughness:.55}),N=new Bt({color:4212044,metalness:.45,roughness:.6}),I=(C,D,L,et,lt,ct=[0,1,1,1,1,0,0,0])=>{let vt=[C,D,L,et].map(([oe,Yt,_e])=>n(oe,Yt,_e)),Nt=new fe;Nt.setAttribute("position",new Wt(vt.flatMap(oe=>[oe.x,oe.y,oe.z]),3)),Nt.setAttribute("uv",new Wt(ct,2)),Nt.setIndex([0,1,2,0,2,3]),Nt.computeVertexNormals();let $t=new Xt(Nt,lt);return $t.material.side=sn,i.add($t),$t},U=.64,X=2.6;I([.432,.664,U],[.568,.664,U],[.532,.583,X],[.468,.583,X],T),I([.432,.664,U],[.468,.583,X],[.452,.596,X],[.405,.69,U],N),I([.568,.664,U],[.532,.583,X],[.548,.596,X],[.595,.69,U],N),I([.468,.583,X],[.532,.583,X],[.548,.596,X],[.452,.596,X],N);let nt=new Bt({color:10467536,metalness:1,roughness:.05,transparent:!0,opacity:.07,depthWrite:!1,side:sn}),G=new Xt(new cn(.9,32,16,Math.PI*.12,Math.PI*1.76,0,Math.PI*.62),nt);G.position.copy(Si),G.renderOrder=5,i.add(G);let W=(C,D)=>{let L=C.map(([$t,oe,Yt])=>n($t,oe,Yt)),et=L.reduce(($t,oe)=>$t.add(oe),new R).multiplyScalar(1/L.length),lt=[];for(let $t=0;$t<L.length;$t++){let oe=L[$t],Yt=L[($t+1)%L.length];lt.push(et.x,et.y,et.z,oe.x,oe.y,oe.z,Yt.x,Yt.y,Yt.z)}let ct=new fe;ct.setAttribute("position",new Wt(lt,3));let vt=[];for(let $t=0;$t<lt.length;$t+=3)vt.push(lt[$t]*4,lt[$t+1]*4);ct.setAttribute("uv",new Wt(vt,2)),ct.computeVertexNormals();let Nt=new Xt(ct,D);return i.add(Nt),Nt},tt=(C,D,L,et,lt,ct,vt)=>{let Nt=new Xt(new Re(et,lt,ct),vt);return Nt.position.copy(n(C,D,L)),Nt.lookAt(Si),i.add(Nt),Nt},k=new Bt({color:1974822,metalness:.4,roughness:.7,map:Rd(),side:sn}),ot=(C,D)=>{let L=new Xt(new Re(D[0]-C[0],D[1]-C[1],D[2]-C[2]),k);L.position.set((C[0]+D[0])/2,(C[1]+D[1])/2,(C[2]+D[2])/2),i.add(L)};ot([-.56,.3,-1.12],[.56,.33,.48]),ot([-.58,.3,-1.12],[-.55,.62,.48]),ot([.55,.3,-1.12],[.58,.62,.48]),ot([-.58,.3,-1.14],[.58,.6,-1.11]),ot([-.58,.3,.46],[.58,1.1,.49]),i.userData.clipBox={min:new R(-.55,.33,-1.11),max:new R(.55,3,.46)};let j=(C,D=.45)=>new Bt({color:C,emissive:C,emissiveIntensity:D,metalness:.1,roughness:.65}),rt={red:j(16726570),green:j(5957792,.35),yellow:j(15784080,.4),orange:j(16747056),blue:j(3838207),grey:new Bt({color:9080984,metalness:.5,roughness:.45})},gt=new Bt({color:3225149,metalness:.45,roughness:.6}),Gt=new Bt({color:2895926,metalness:.45,roughness:.55}),Jt=new Bt({color:6712694,metalness:.4,roughness:.58}),ut=new Bt({color:1382170,metalness:.4,roughness:.45}),Dt=new Bt({color:14540253,emissive:16777215,emissiveIntensity:.4}),It=(C,D,L,et=0,lt=0)=>{let ct=new Ae;return ct.position.copy(n(C,D,L)),ct.lookAt(Si),ct.rotateX(et),ct.rotateY(lt),i.add(ct),ct},Mt=(C,D,L,et=0,lt=0,ct=0)=>{let vt=new Xt(D,L);return vt.position.set(et,lt,ct),C.add(vt),vt},J=(C,D,L,et,lt=.0022)=>{for(let ct of[-1,1])for(let vt of[-1,1])Mt(C,M,h,ct*D/2,vt*L/2,et).scale.set(lt,lt,lt*1.2)},ft=(C,D,L,et,lt,ct=.02,vt=.017)=>{Mt(C,Ye(ct+.007,vt+.007,.007,.002),ut,D,L,et),Mt(C,Ye(ct,vt,.008,.0025),rt[lt],D,L,et+.003)},Ot=(C,D,L,et=16)=>new xe(C,D,L,et).rotateX(Math.PI/2),St=(C,D,L,et,lt=.011,ct=.6)=>{Mt(C,Ot(lt*1.5,lt*1.5,.002,20),Gt,D,L,et);let vt=Mt(C,new Pi(lt*1.55,lt*1.75,20,1,Math.PI*.75,Math.PI*1.5),Dt,D,L,et+.0015);vt.rotation.z=-Math.PI*.25+0,Mt(C,Ot(lt,lt*1.08,lt*1.2,16),ut,D,L,et+lt*.6);let Nt=Mt(C,new Re(lt*.2,lt*.8,.001),Dt,D,L,et+lt*1.21);Nt.geometry.translate(0,lt*.45,0),Nt.rotation.z=ct},Ht=.6,jt=C=>2*e*C,ht=C=>2*t*C,Tt=(C,D,L,et,lt)=>{let ct=new Bn(C.map(([Nt,$t])=>new bt(Nt,$t))),vt=new Ii(ct,{depth:D,bevelEnabled:L>0,bevelThickness:L,bevelSize:L,bevelSegments:2,curveSegments:2});return vt.translate(0,0,-D-L),new Xt(vt,[et,lt])},Et=(C,D,L,et)=>C.map(([lt,ct])=>[(lt-D)*jt(et),(L-ct)*ht(et)]),Pt=(C,D,L)=>[[-C/2+L,D/2],[C/2-L,D/2],[C/2,D/2-L],[C/2,-D/2+L],[C/2-L,-D/2],[-C/2+L,-D/2],[-C/2,-D/2+L],[-C/2,D/2-L]],zt=new Bt({color:4870232,metalness:.45,roughness:.55}),se=new Bt({color:8752277,metalness:.45,roughness:.5}),qt=new Bt({color:3027512,metalness:.4,roughness:.62}),Zt=x.clone();Zt.color.setHex(4080715);let le=Tt(Et([[.335,.712],[.4,.7],[.6,.7],[.665,.712],[.705,.77],[.712,.872],[.288,.872],[.295,.77]],.5,.79,Ht),.05,.008,qt,se);le.position.copy(n(.5,.79,Ht)),i.add(le),W([[.335,.708,Ht+.004],[.4,.696,Ht+.004],[.6,.696,Ht+.004],[.665,.708,Ht+.004],[.64,.664,.66],[.36,.664,.66]],Zt);for(let C of[.405,.595]){let D=tt(C,.694,Ht+.01,.05,.012,.03,p);D.rotateX(-.9);for(let L=0;L<5;L++){let et=new Xt(new Re(.042,.0015,.002),g);et.position.set(0,-.005+L*.0025,.016),D.add(et)}}let F=[],w=new Bt({color:2755592,emissive:10492432,emissiveIntensity:.9}),H=new qe({color:3123380,toneMapped:!1}),q=new Bt({color:3817286,metalness:.5,roughness:.5}),Y=(C,D,L,et,lt,ct,vt)=>{Mt(C,Ye(et+.012,lt+.012,.008,.003),p,D,L,0);let Nt=document.createElement("canvas");Nt.width=ct,Nt.height=vt;let $t=new Un(Nt);$t.colorSpace=Ke,Mt(C,new ai(et,lt),new qe({map:$t,toneMapped:!1}),D,L,.0045),F.push({cv:Nt,ctx:Nt.getContext("2d"),tex:$t})},O=C=>{let D=It(C<0?.3905:.6095,.7885,.585,0,-C*.12);return D.add(Tt(Pt(.133,.121,.012),.035,.006,zt,se)),{u:D,gx:-C*.0047}},Z=[O(-1),O(1)],$=It(.5,.8015,.575);$.add(Tt([[-.082,.102],[.082,.102],[.0945,.089],[.0945,-.059],[.0647,-.102],[-.0647,-.102],[-.0945,-.059],[-.0945,.089]],.04,.007,zt,se)),Y(Z[0].u,Z[0].gx,.0062,.113,.0855,256,192),Y($,5e-4,-.002,.143,.116,256,208),Y(Z[1].u,Z[1].gx,.0062,.113,.0855,256,192);for(let[C,D]of[[0,-1],[1,1]]){let{u:L}=Z[C];(D<0?[2,2,2,0,0,0]:[2,2,2]).forEach((lt,ct)=>Mt(L,Ye(.009,.0065,.005,.0015),_[lt],D*.06,.032-ct*.0092,.001));for(let lt=0;lt<5;lt++)Mt(L,Ye(.012,.009,.006,.002),q,-D*(.029-lt*.0172),-.0454,.001);Mt(L,Ot(.004,.004,.005,10),q,D*.048,-.0454,.001)}Mt($,Ye(.14,.014,.006,.002),p,0,.0854,0),[0,6,7,7,7,6,0].forEach((C,D)=>Mt($,Ye(.012,.008,.004,.0015),C===0?_[0]:C===6?w:q,-.066+D*.022,.0854,.003));for(let C of[-1,1])for(let D=0;D<4;D++)Mt($,Ye(.011,.011,.006,.002),q,C*.0815,.036-D*.015,.001);Mt($,Ye(.064,.026,.008,.003),p,0,-.083,0),Mt($,new ai(.052,.012),H,0,-.083,.0045);for(let C of[-1,1])Mt($,Ot(.011,.012,.004,16),Gt,C*.051,-.083,.001),Mt($,Ot(.0075,.0085,.012,16),ut,C*.051,-.083,.005);let K=tt(.5,1.02,.52,.1,.14,.04,x);["red","yellow","red","red"].forEach((C,D)=>ft(K,-.024+D*.016,.055,.021,C,.011,.016)),["grey","blue","grey","green"].forEach((C,D)=>ft(K,-.024+D*.016,.028,.021,C,.011,.012));for(let C=0;C<4;C++)Mt(K,Ot(.004,.004,.004,10),h,-.024+C*.016,.002,.021),Mt(K,new xe(.0013,.0018,.014,6),h,-.024+C*.016,.007,.026).rotation.x=-.6;Mt(K,Ye(.06,.03,.006,.002),gt,0,-.035,.021);let A=wn(128,40,(C,D,L)=>{C.fillStyle="#140604",C.fillRect(0,0,D,L),C.fillStyle="#ff5a20",C.font="bold 26px monospace",C.fillText("1:0 8.80",6,30)}),E=It(.322,.817,Ht-.04,0,.35);Mt(E,Ye(.07,.026,.02,.004),gt,0,0,-.008),Mt(E,new ai(.056,.016),new qe({map:A,toneMapped:!1}),0,0,.0025);let z=It(.328,.772,Ht-.03,0,.35);Mt(z,Ye(.05,.04,.014,.005),gt,0,0,-.006),Mt(z,Ot(.013,.014,.006,20),o,.006,0,.002),Mt(z,new fn(.011,20),new Bt({color:1052688,emissive:16777215,emissiveIntensity:.5,emissiveMap:Am()}),.006,0,.0055),Mt(z,Ot(.004,.004,.006,12),rt.red,-.016,-.01,.002);let at=It(.678,.78,Ht-.04,0,-.35);Mt(at,Ye(.03,.07,.016,.004),gt,0,0,-.007);for(let C=0;C<4;C++)Mt(at,Ye(.01,.008,.006,.002),C<3?rt.green:rt.orange,-.006,.024-C*.014,.002);for(let C=0;C<3;C++){Mt(at,Ot(.003,.003,.004,10),h,.008,.02-C*.018,.002);let D=Mt(at,new xe(.0012,.0016,.012,6),h,.008,.02-C*.018+.004,.006);D.rotation.x=-.7}for(let C of[-1,1]){let D=ct=>C<0?ct:1-ct;W([[D(.297),.765,Ht-.02],[D(.29),.872,Ht-.03],[D(.2),.98,.42],[D(.05),1.05,.3],[D(0),.9,.32],[D(.12),.78,.46]],x);let L=It(D(C<0?.236:.24),.895,.43,-.55,-C*.28);Mt(L,Ye(.2,.13,.07,.01),Jt,C*.012,0,-.035),Mt(L,Ye(.205,.012,.075,.005),l,C*.012,.068,-.033),Mt(L,Ye(.125,.09,.01,.004),Gt,0,-.003,.002),J(L,.11,.075,.0075);let et=C<0?[[-.008,.012,"green"],[.022,.026,"red"],[.032,-.004,"orange"],[.004,-.02,"yellow"]]:[[.008,.026,"green"],[-.026,.006,"red"],[.03,.008,"yellow"],[.002,-.012,"yellow"]];for(let[ct,vt,Nt]of et)ft(L,ct,vt,.008,Nt,.021,.018);St(L,C<0?-.04:.034,C<0?-.006:-.026,.007,.011,C*.8);for(let ct=0;ct<2;ct++)Mt(L,new ai(.03,.002),Dt,C<0?-.004:.034,-.036+ct*.004,.0075);let lt=It(D(.16),.875,.34,0,C*.7);Mt(lt,Ye(.04,.044,.035,.005),l,0,0,-.012),Mt(lt,Ye(.028,.03,.01,.002),c,0,0,.004);for(let ct=0;ct<5;ct++)Mt(lt,new Re(.0022,.026,.008),l,-.0112+ct*.0056,0,.006);b([[D(.155),.9,.33],[D(.12),.94,.33],[D(.06),.98,.32],[D(-.02),1.02,.3]],0,0,.011)}let it=It(.183,.962,.37,-.45,.3);Mt(it,Ye(.085,.075,.04,.008),Jt,0,0,-.02),Mt(it,Ye(.072,.062,.008,.003),Gt,0,0,.001),J(it,.06,.05,.0055);let yt=new Ae;yt.position.set(0,0,.004),it.add(yt);let At=new Xt(new xe(.026,.028,.008,24),o);At.rotation.x=Math.PI/2,yt.add(At);let pt=new Xt(new fn(.022,24),new Bt({color:1052688,emissive:16777215,emissiveIntensity:.8,emissiveMap:Am()}));pt.position.z=.0045,yt.add(pt);let xt=new Xt(new Re(.002,.019,.001),_[1]);xt.geometry.translate(0,.008,0),xt.position.z=.005,yt.add(xt);let wt=It(.812,.955,.38,-.5,-.3);Mt(wt,Ye(.1,.075,.045,.008),Jt,0,0,-.022),Mt(wt,Ye(.088,.062,.008,.003),Gt,0,0,.001),J(wt,.078,.052,.0055),St(wt,-.02,.008,.005,.01,-.5);let V=["orange","grey","yellow","grey","orange","grey"];for(let C=0;C<6;C++)ft(wt,.006+C%3*.014,.012-Math.floor(C/3)*.014-C%3*.004,.004,V[C],.009,.007);let mt=(C,D,L=.85,et=.05)=>new Bt({color:C,emissive:C,emissiveIntensity:D,metalness:et,roughness:L}),dt={glove:mt(4867384,.12),gloveLight:mt(5919296,.12),guard:mt(1776412,.15,.45,.35),skin:mt(12094060,.12,.7,0),sleeve:mt(5459516,.12,.95,.02),cuff:mt(2696991,.15,.7,.15)},Vt=-.2,kt=-.8,Ft=1.35,te=.019,ee=new Ae;ee.position.copy(n(.31,.97,.46)),i.add(ee),Mt(ee,Ye(.075,.04,.15,.008),gt,0,-.01,0),Mt(ee,new Re(.014,.004,.12),g,0,.011,0);let Ut=new Ae;ee.add(Ut),Mt(Ut,new xe(.008,.011,.07,8),r,0,.035,0);let ie=new Ae;ie.position.set(.012,.075,0),ie.rotation.set(0,-.6,-Math.PI/2+.5),Ut.add(ie),Mt(ie,new xe(te*.95,te,.12,14),dt.guard,0,0,0),Mt(ie,new xe(te*.9,te*.94,.022,18),ut,0,.068,0),Mt(ie,new xe(te*.68,te*.88,.005,18),o,0,.081,0),Mt(ie,new xe(te*.4,te*.4,.007,16),rt.red,0,.083,0);let ye=new Ae;ye.scale.set(-Ft,Ft,Ft),ye.position.y=.02,ie.add(ye);let B=new tn().setFromAxisAngle(new R(0,1,0),kt),st=new R(-.6,-.7,.8).normalize().applyQuaternion(ie.quaternion.clone().invert());st.x=-st.x,st.applyQuaternion(B.clone().invert());let _t=[[.024,.004,.034],[.01,.012,.034],[-.006,.016,.03],[-.016,.017,.021]],Ct=Cm(dt,te/Ft,st,null,{thumb:_t.map(C=>new R(...C)),thumbSkin:.55});Ct.quaternion.copy(B),ye.add(Ct);let ne=new Ae;ne.position.copy(n(.663,1.12,.44)),i.add(ne),Mt(ne,Ye(.09,.03,.09,.008),gt,0,-.012,0),Mt(ne,new xe(.024,.042,.04,12),ut,0,.012,0);let re=new Ae;ne.add(re),Mt(re,new xe(.009,.011,.08,8),r,0,.05,0),Mt(re,new xi(te,.085,4,14),dt.guard,0,.13,0);let he=new Ae;he.position.set(0,.195,-.004),he.rotation.x=.25,he.scale.setScalar(1.15),re.add(he),Mt(he,Ye(.046,.05,.044,.014),dt.guard,0,0,0),Mt(he,Ye(.05,.016,.03,.006),ut,0,-.026,.004);let Te=(C,D,L,et)=>{let lt=Mt(he,L,et,C,.025+D,.008-D*.3);return lt.rotation.x=.3,lt};Te(-.011,0,new xe(.0065,.0065,.006,14),rt.red),Te(.011,.001,new xe(.0075,.0085,.006,14),h),Te(.011,.005,new cn(.005,10,6),r);for(let[C,D,L]of[[-.011,-.012,0],[.011,-.014,1]]){let et=Mt(he,Ot(.0065,.0065,.006,14),L?o:ut,C,D,.023);if(L)for(let lt=0;lt<3;lt++)Mt(he,new Re(.009,.0012,.002),h,C,D-.003+lt*.003,.0265)}Mt(re,Ye(.012,.022,.012,.004),rt.red,0,.17,-te-.004);let He=new tn().setFromAxisAngle(new R(0,1,0),Vt),Le=He.clone().invert(),en=[[.024,.02,.034],[.006,.032,.032],[-.013,.037,.025],[-.024,.039,.012]].map(C=>new R(...C)),Ce=Cm(dt,te/Ft,new R(.55,-1,.5).normalize().applyQuaternion(Le),null,{thumb:en,thumbSkin:.45});Ce.position.y=.12,Ce.scale.setScalar(Ft),Ce.quaternion.copy(He),re.add(Ce);let be=mt(6709318,.1,.95,0),Oe=mt(4341295,.1,.95,0),Ie=mt(8747868,.1,.9,0),ze=new Bt({color:3025186,metalness:.15,roughness:.55}),We=(C,D,L,et,lt)=>{let ct=new Xt(Um,C);return ct.position.copy(D),ct.scale.set(L,et,lt),i.add(ct),ct};for(let C of[.41,.598]){let D=C<.5?-1:1,L=n(C,.985,.56),et=new R(L.x*1.2,L.y-.1,Si.z+.15),lt=new R().subVectors(L,et),ct=lt.length();lt.normalize();let vt=new tn().setFromUnitVectors(new R(0,1,0),lt),Nt=new Xt(new xi(.06,ct,6,18),be);Nt.quaternion.copy(vt),Nt.position.copy(et).addScaledVector(lt,ct*.5),i.add(Nt),We(be,L,.066,.064,.066).quaternion.copy(vt);let $t=L.clone().add(new R(0,.05,0)).addScaledVector(lt,-.03),oe=We(Ie,$t.clone().addScaledVector(lt,.003),.048,.042,.011);oe.lookAt(Si),oe.rotateZ(D*.3);let Yt=We(Oe,$t,.044,.038,.013);Yt.lookAt(Si),Yt.rotateZ(D*.3);for(let ae=0;ae<2;ae++){let we=new Xt(new Qn(.06,.006,6,18,Math.PI),Oe);we.quaternion.copy(vt),we.rotateX(Math.PI/2),we.position.copy(L).addScaledVector(lt,-.11-ae*.07),i.add(we)}let _e=n(C-D*.02,.9,.64),ke=We(ze,_e.clone().add(new R(0,.01,-.02)),.042,.03,.07);We(ze,_e.clone().add(new R(0,.035,.01)),.045,.04,.045)}let hn=new Xi(10471679,.6,2.2,1.5);hn.position.set(0,1,-.2),i.userData.light=hn;let ve="#5fe8ff",De="#1f6a7a",un=(C,D,L,et)=>{let lt=C.createRadialGradient(D/2,L/2,10,D/2,L/2,D*.7);lt.addColorStop(0,"#062a30"),lt.addColorStop(1,"#021014"),C.fillStyle=lt,C.fillRect(0,0,D,L),C.strokeStyle=De,C.lineWidth=2,C.strokeRect(3,3,D-6,L-6),C.lineWidth=1,C.fillStyle=ve,C.font="bold 12px monospace",C.fillText(et,9,17)},Zn=(C,D,L,et,lt,ct,vt)=>{C.fillStyle=ve,C.font="bold 12px monospace",C.fillText(lt,D,L-3),C.fillText(String(Math.round(ct*100)).padStart(3," ")+"%",D+et-36,L-3),C.strokeStyle=De,C.strokeRect(D+.5,L+.5,et,9),C.fillStyle=vt,C.fillRect(D+2,L+2,Math.max(0,(et-3)*Math.min(1,ct)),6)},is=(C,D,L,et)=>{C.strokeStyle=De;for(let lt of[1,.66,.33])C.beginPath(),C.arc(D,L,et*lt,0,Math.PI*2),C.stroke();C.beginPath(),C.moveTo(D-et,L),C.lineTo(D+et,L),C.moveTo(D,L-et),C.lineTo(D,L+et),C.stroke()},gs=new tn,P=new R,Q=new R;return i.userData.update=(C,D)=>{let L=F[0].ctx;un(L,256,192,"ZIEL"),is(L,128,96,64),gs.copy(D.quat).invert();let et=D.target;if(et&&et.alive){P.copy(et.getWorldPos(Q)).sub(D.pos);let ae=P.length();P.applyQuaternion(gs).normalize();let we=Math.acos(vi.clamp(-P.z,-1,1))/Math.PI,$e=Math.hypot(P.x,P.y)||1,Kt=128+P.x/$e*we*64,je=96-P.y/$e*we*64;L.strokeStyle="#ff5040",L.lineWidth=2,L.strokeRect(Kt-7,je-7,14,14),L.lineWidth=1,L.fillStyle="#ff8060",L.font="bold 12px monospace",L.fillText(et.name.slice(0,26),9,182),L.fillText(Math.round(ae)+" m",190,17),L.strokeStyle="#7f3f30",L.strokeRect(150.5,174.5,96,7),L.fillStyle="#ff6040",L.fillRect(152,176,93*Math.max(0,et.hp/et.maxHp),4)}else L.fillStyle=De,L.font="bold 12px monospace",L.fillText("KEIN ZIEL",9,182);F[0].tex.needsUpdate=!0,L=F[1].ctx,un(L,256,208,"RADAR");let lt=128,ct=106,vt=74,Nt=4500,$t=L.createRadialGradient(lt,ct,5,lt,ct,vt);$t.addColorStop(0,"rgba(60,220,255,0.25)"),$t.addColorStop(1,"rgba(60,220,255,0.05)"),L.fillStyle=$t,L.beginPath(),L.arc(lt,ct,vt,0,Math.PI*2),L.fill(),L.strokeStyle="#2fb8d0",L.beginPath(),L.arc(lt,ct,vt,0,Math.PI*2),L.stroke(),L.strokeStyle="rgba(80,210,240,0.45)";for(let ae of[.35,.7])L.beginPath(),L.ellipse(lt,ct,vt,vt*ae,0,0,Math.PI*2),L.stroke(),L.beginPath(),L.ellipse(lt,ct,vt*ae,vt,0,0,Math.PI*2),L.stroke();L.beginPath(),L.moveTo(lt-vt,ct),L.lineTo(lt+vt,ct),L.moveTo(lt,ct-vt),L.lineTo(lt,ct+vt),L.stroke();let oe=(ae,we,$e)=>{P.subVectors(ae,D.pos).applyQuaternion(gs);let Kt=P.x/Nt,je=P.z/Nt,Ee=Math.hypot(Kt,je);Ee>1&&(Kt/=Ee,je/=Ee),L.fillStyle=we,L.fillRect(lt+Kt*vt-$e/2,ct+je*vt*.7-$e/2-P.y/Nt*vt*.3,$e,$e)};oe(C.carrier.center,"#4ab0ff",6),C.station&&oe(C.station.center,"#9fe8ff",6);for(let ae of C.cruisers)ae.alive&&oe(ae.center,"#ff4030",7);for(let ae of C.fighters)ae.alive&&oe(ae.pos,"#ff7060",3);for(let ae of C.wingmen)ae.alive&&oe(ae.pos,"#7fffb0",3);L.fillStyle="#ffffff",L.fillRect(lt-2,ct-2,4,4);let Yt=D.atmoAlt??0;L.fillStyle=Yt<0?"#ff5040":Yt<1900?"#ffc040":ve,L.font="bold 12px monospace",L.fillText("ATM "+(Yt<0?"EINTRITT":"+"+Math.round(Yt)+" m"),140,17),L.fillStyle=ve,L.fillText("TEMPO "+Math.round(D.speed)+" m/s",9,200),F[1].tex.needsUpdate=!0,L=F[2].ctx,un(L,256,192,"SYSTEME"),Zn(L,10,38,236,"SCHILD",D.shield/100,"#4ab0ff"),Zn(L,10,68,236,"RUMPF",D.hull/100,D.hull<30?"#ff4030":"#5ae08a"),Zn(L,10,98,236,"BOOST",D.boost/100,"#ffc040"),Zn(L,10,128,236,"SCHUB",D.throttle,"#7fe8c0"),L.strokeStyle="#6aff9a",L.strokeRect(10+236*.35,127,236*.3,12),L.font="bold 12px monospace",L.fillStyle=D.overheated?"#ff5040":ve,L.fillText(D.overheated?"LASER \xDCBERHITZT":"LASER "+Math.round(D.heat)+"\xB0",10,164);for(let ae=0;ae<10;ae++)L.fillStyle=ae<D.missiles?"#ffb040":"#1f3a40",L.fillRect(130+ae*11,154,8,12);let _e=C.wingmen.filter(ae=>ae.alive).length;L.fillStyle="#7fffb0",L.fillText("STAFFEL "+_e+"/4",10,184),F[2].tex.needsUpdate=!0,Ut.rotation.x=.2-D.throttle*.5;let ke=D.input||{pitch:0,roll:0,yaw:0};re.rotation.x=vi.clamp(ke.pitch,-1,1)*.25,re.rotation.z=vi.clamp(ke.roll+ke.yaw*.5,-1,1)*.25,xt.rotation.z=2.2-D.speed/175*4.4},i.userData.eye=Si.clone(),i.userData.fov=74,i}function Am(){return wn(128,128,(i,t)=>{i.fillStyle="#000",i.fillRect(0,0,t,t),i.strokeStyle="#ffb060",i.lineWidth=3;for(let e=0;e<=10;e++){let n=Math.PI*.75+e/10*Math.PI*1.5;i.beginPath(),i.moveTo(64+Math.cos(n)*48,64+Math.sin(n)*48),i.lineTo(64+Math.cos(n)*58,64+Math.sin(n)*58),i.stroke()}i.fillStyle="#ff6030",i.font="bold 16px monospace",i.fillText("2000",44,98)})}function Ye(i,t,e,n,s=4){let r=new Re(i,t,e,s,s,s),o=r.attributes.position,a=r.attributes.normal,l=Math.max(0,i/2-n),c=Math.max(0,t/2-n),h=Math.max(0,e/2-n),u=new R,f=new R;for(let d=0;d<o.count;d++)u.fromBufferAttribute(o,d),f.set(vi.clamp(u.x,-l,l),vi.clamp(u.y,-c,c),vi.clamp(u.z,-h,h)),u.sub(f),!(u.lengthSq()<1e-14)&&(u.normalize(),a.setXYZ(d,u.x,u.y,u.z),o.setXYZ(d,f.x+u.x*n,f.y+u.y*n,f.z+u.z*n));return r}var Um=new cn(1,16,12);function Cm(i,t,e,n=null,s={}){let r=new Ae,o=new R(0,1,0),a=new R,l=(U,X,nt,G)=>{a.subVectors(X,U);let W=a.length(),tt=new Xt(new xi(nt,W,4,12),G);return tt.quaternion.setFromUnitVectors(o,a.normalize()),tt.position.addVectors(U,X).multiplyScalar(.5),r.add(tt),tt},c=(U,X,nt,G,W,tt,k)=>{let ot=new Xt(Um,k),j=W.clone().normalize(),rt=new R().crossVectors(j,tt).normalize(),gt=new R().crossVectors(rt,j);return ot.quaternion.setFromRotationMatrix(new ce().makeBasis(j,gt,rt)),ot.scale.set(X,nt,G),ot.position.copy(U),r.add(ot),ot},h=(U,X,nt)=>new R(X*Math.cos(U),nt,X*Math.sin(U)),u=U=>new R(Math.cos(U),0,Math.sin(U)),f=U=>new R(-Math.sin(U),0,Math.cos(U)),d=s.fingers||[[.025,.0078,[.035,.022,.017]],[.0085,.0082,[.038,.024,.018]],[-.0085,.0078,[.036,.023,.017]],[-.0245,.007,[.029,.018,.015]]],x=s.ak??-.25,g=t+.016;d.forEach(([U,X,nt],G)=>{let W=t+X*.75,tt=x+(G-1.5)*(s.fan??.04),k=[h(tt,g,U)],ot=tt;for(let rt of nt)ot-=2*Math.asin(Math.min(.98,rt/(2*W))),k.push(h(ot,W,U-.0012*k.length));l(k[0],k[1],X,i.glove),l(k[1],k[2],X*.94,i.glove),l(k[2].clone().lerp(k[3],.15),k[3],X*.84,i.skin);let j=new Xt(new xe(X*1,X*1,.004,12),i.gloveLight);j.quaternion.setFromUnitVectors(o,a.subVectors(k[3],k[2]).normalize()),j.position.copy(k[2]).lerp(k[3],.1),r.add(j),c(h(tt,g+.0065,U),.0095,.0078,.005,f(tt),o,i.guard)}),c(h(x,g+.002,5e-4),.0095,.037,.0062,f(x),o,i.guard);let p=h(x,g-.006,0),m=n?p.clone().addScaledVector(n.clone().normalize(),.086):new R(.042,-.026,.078),_=new R().subVectors(m,p).normalize(),y=u(x).addScaledVector(_,-u(x).dot(_)).normalize(),M=new R().crossVectors(_,y).normalize(),S=p.clone().addScaledVector(_,.036).addScaledVector(y,-.003),b=c(S,.04,.04,.017,_,M,i.glove);c(S.clone().addScaledVector(y,.0125).addScaledVector(_,.004),.026,.026,.0065,_,M,i.gloveLight),c(S.clone().addScaledVector(y,-.017),.036,.036,.013,_,M,i.glove);let v=s.thumb||[new R(.024,.02,.034),new R(.006,.038,.031),new R(-.014,.047,.024),new R(-.026,.051,.01)],T=v[0].clone().lerp(m,.45);c(T,.03,.017,.015,new R().subVectors(m,v[0]),o,i.glove),l(v[0],v[1],.0102,i.glove),l(v[1],v[2],.0092,i.glove),l(v[2].clone().lerp(v[3],s.thumbSkin??.3),v[3],.0082,i.skin);let N=e.clone().normalize();c(m.clone().addScaledVector(_,-.006),.032,.03,.03,_,M,i.glove);let I=(U,X,nt,G,W)=>{let tt=new Xt(new xe(U,X,nt,16,1,!0),G);return tt.quaternion.setFromUnitVectors(o,N),tt.position.copy(m).addScaledVector(N,W),r.add(tt),tt};I(.03,.033,.055,i.glove,.008),I(.0345,.0345,.016,i.cuff,.022),I(.037,.046,.3,i.sleeve,.185);for(let U=0;U<3;U++)I(.04+U*.002,.041+U*.002,.01,i.sleeve,.07+U*.07);return SM(r)}function SM(i){let t=new Ae,e=new Map;i.updateMatrixWorld(!0);for(let n of i.children)n.isMesh&&(e.has(n.material)||e.set(n.material,[]),e.get(n.material).push(n));for(let[n,s]of e){let r=0,o=0,a=s.map(x=>{let g=x.geometry.clone().applyMatrix4(x.matrix);return g.index||g.setIndex([...Array(g.attributes.position.count).keys()]),r+=g.attributes.position.count,o+=g.index.count,g}),l=new Float32Array(r*3),c=new Float32Array(r*3),h=new Uint32Array(o),u=0,f=0;for(let x of a){l.set(x.attributes.position.array,u*3),c.set(x.attributes.normal.array,u*3);let g=x.index.array;for(let p=0;p<g.length;p++)h[f+p]=g[p]+u;u+=x.attributes.position.count,f+=g.length,x.dispose()}let d=new fe;d.setAttribute("position",new Ue(l,3)),d.setAttribute("normal",new Ue(c,3)),d.setIndex(new Ue(h,1)),t.add(new Xt(d,n))}return t}function Qe(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new fe;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in u.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(u.attributes[x]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in u.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;o[x]===void 0&&(o[x]=[]),o[x].push(u.morphAttributes[x]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let x;if(e)x=u.index.count;else if(u.attributes.position!==void 0)x=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,x,h),c+=x}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let x=0;x<d.count;++x)u.push(d.getX(x)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Bm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let g=0;g<o[h].length;++g)d.push(o[h][g][f]);let x=Bm(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}}return l}function Bm(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ue(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let x=0;x<e;x++){let g=h.getComponent(f,x);a.setComponent(f+u,x,g)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function Cd(i,t){let e=-Math.PI/2+t*Math.PI*2,n=Math.cos(e),s=Math.sin(e),r=2/(s<0&&i.nb||i.n),o=(i.top+i.bot)/2,a=(i.top-i.bot)/2;return[Math.sign(n)*Math.abs(n)**r*i.hw,o+Math.sign(s)*Math.abs(s)**r*a]}function $i(i,t){if(t<=i[0].z)return i[0];for(let e=0;e<i.length-1;e++){let n=i[e],s=i[e+1];if(t<=s.z){let r=(t-n.z)/(s.z-n.z),o=a=>(n[a]||n.n)+((s[a]||s.n)-(n[a]||n.n))*r;return{z:t,hw:o("hw"),top:o("top"),bot:o("bot"),n:o("n"),nb:o("nb")}}}return i[i.length-1]}function Ki(i,t){let e=(i.top+i.bot)/2,n=(i.top-i.bot)/2,s=t<e&&i.nb||i.n,r=Math.min(1,Math.abs((t-e)/n));return i.hw*Math.pow(1-Math.pow(r,s),1/s)}function Os(i,{capStart:t=!0,capEnd:e=!0,vUnit:n=100}={}){let s=[],r=[],o=[],a=gu;for(let u of i)for(let f=0;f<=a;f++){let[d,x]=Cd(u,f/a);s.push(d,x,u.z),r.push(f/a,u.z/n)}let l=a+1;for(let u=0;u<i.length-1;u++)for(let f=0;f<a;f++){let d=u*l+f,x=d+1,g=d+l,p=g+1;o.push(d,x,g,x,p,g)}let c=(u,f)=>{let d=i[u],x=s.length/3;s.push(0,(d.top+d.bot)/2,d.z),r.push(.5,.5);for(let g=0;g<=a;g++){let[p,m]=Cd(d,g/a);s.push(p,m,d.z),r.push(p/200+.5,m/200+.5)}for(let g=0;g<a;g++)f?o.push(x,x+2+g,x+1+g):o.push(x,x+1+g,x+2+g)};t&&c(0,!0),e&&c(i.length-1,!1);let h=new fe;return h.setAttribute("position",new Wt(s,3)),h.setAttribute("uv",new Wt(r,2)),h.setIndex(o),h.computeVertexNormals(),h}function xu(i,t,e,n=null){Lm(i.map(s=>({...s,n:Math.min(s.n,s.nb||s.n)})),t,e,n)}function Qi(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function ji(i,t=!0){let e=new Un(i);return e.wrapS=e.wrapT=ri,t&&(e.colorSpace=Ke),e.anisotropy=8,e}function Hs(i,t=6){let e=i.map(([r,o,a,l,c,h])=>({z:r,hw:o,top:a,bot:l,n:c,nb:h||c})),n=[],s=(r,o,a,l,c)=>.5*(2*o+(-r+a)*c+(2*r-5*o+4*a-l)*c*c+(-r+3*o-3*a+l)*c*c*c);for(let r=0;r<e.length-1;r++){let o=e[Math.max(0,r-1)],a=e[r],l=e[r+1],c=e[Math.min(e.length-1,r+2)],h=Math.max(1,Math.ceil((l.z-a.z)/t));for(let u=0;u<h;u++){let f=u/h,d={z:a.z+(l.z-a.z)*f};for(let x of["hw","top","bot","n","nb"])d[x]=s(o[x],a[x],l[x],c[x],f);d.hw=Math.max(.5,d.hw),d.n=Math.max(2,d.n),d.nb=Math.max(2,d.nb),d.top-d.bot<1&&(d.top=d.bot+1),n.push(d)}}return n.push({...e[e.length-1]}),n}function Om(i,t,e,n=0){let s=i.attributes.position,r=i.attributes.uv;for(let o=0;o<s.count;o++)r.setXY(o,s.getZ(o)/t,(s.getY(o)-n)/e);return r.needsUpdate=!0,i}function us(i,{vUnit:t=100,M:e=gu}={}){let n=[],s=[],r=[];for(let l of i){let c=2/l.n;for(let h=0;h<=e;h++){let u=-Math.PI/2+h/e*Math.PI*2,f=Math.cos(u),d=Math.sin(u);n.push((l.cx||0)+Math.sign(f)*Math.abs(f)**c*l.hw,(l.cy||0)+Math.sign(d)*Math.abs(d)**c*l.hh,l.z),s.push(h/e,l.z/t)}}let o=e+1;for(let l=0;l<i.length-1;l++)for(let c=0;c<e;c++){let h=l*o+c,u=h+1,f=h+o,d=f+1;r.push(h,u,f,u,d,f)}let a=new fe;return a.setAttribute("position",new Wt(n,3)),a.setAttribute("uv",new Wt(s,2)),a.setIndex(r),a.computeVertexNormals(),a}var _u=class{constructor(){this.p=[],this.uv=[]}quad(t,e,n,s,r,o=20){let a=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],l=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],c=[a[1]*l[2]-a[2]*l[1],a[2]*l[0]-a[0]*l[2],a[0]*l[1]-a[1]*l[0]],u=c[0]*r[0]+c[1]*r[1]+c[2]*r[2]<0?[t,n,e,t,s,n]:[t,e,n,t,n,s],f=Math.abs(r[0])>.5?2:0;for(let d of u)this.p.push(...d),this.uv.push(d[f]/o,d[1]/o)}geo(){let t=new fe;return t.setAttribute("position",new Wt(this.p,3)),t.setAttribute("uv",new Wt(this.uv,2)),t.computeVertexNormals(),t}};function Ji(i,t,e,n,s,r=.8){let o=new _u,a=typeof n=="function"?n:()=>n,l=typeof s=="function"?s:()=>s;for(let c of[-1,1]){let h=null;for(let u of i){let f=t(u),d=e(u),x=a(u),g=l(u),p=Ki(u,f),m=Ki(u,d),y=d>f&&p>1.5&&m>1.5&&f>u.bot&&d<u.top?{IB:[c*(p-r),f,u.z],OB:[c*(p+x),f,u.z],OT:[c*(m+g),d,u.z],IT:[c*(m-r),d,u.z]}:null;h&&y&&(o.quad(h.IB,h.OB,y.OB,y.IB,[0,-1,0]),o.quad(h.OB,h.OT,y.OT,y.OB,[c,0,0]),o.quad(h.OT,h.IT,y.IT,y.OT,[0,1,0])),y&&!h&&o.quad(y.IB,y.OB,y.OT,y.IT,[0,0,-1]),h&&!y&&o.quad(h.IB,h.OB,h.OT,h.IT,[0,0,1]),h=y}h&&o.quad(h.IB,h.OB,h.OT,h.IT,[0,0,1])}return o.geo()}function bM(i,t,e,n,s=2.4,r=1.4,o=10){let a=new _u;for(let l of[-1,1]){let c=[];for(let f=0;f<=o;f++){let d=t+(e-t)*f/o;c.push([Ki(i,d),d])}let h=c.map((f,d)=>{let x=c[Math.max(0,d-1)],g=c[Math.min(c.length-1,d+1)],p=g[1]-x[1],m=-(g[0]-x[0]);p<0&&(p=-p,m=-m);let _=Math.hypot(p,m)||1;return[p/_,m/_]}),u=(f,d,x)=>[l*(c[f][0]+h[f][0]*d),c[f][1]+h[f][1]*d,x];for(let f=0;f<o;f++){let d=[l*h[f][0],h[f][1],0];a.quad(u(f,r,n-s/2),u(f,r,n+s/2),u(f+1,r,n+s/2),u(f+1,r,n-s/2),d),a.quad(u(f,-.4,n-s/2),u(f,r,n-s/2),u(f+1,r,n-s/2),u(f+1,-.4,n-s/2),[0,0,-1]),a.quad(u(f,-.4,n+s/2),u(f,r,n+s/2),u(f+1,r,n+s/2),u(f+1,-.4,n+s/2),[0,0,1])}}return a.geo()}function EM(){let e=on(21),n=Qi(1024,1024),s=Qi(1024,1024),r=n.getContext("2d"),o=s.getContext("2d");r.fillStyle="#dfe3e8",r.fillRect(0,0,1024,1024),o.fillStyle="#808080",o.fillRect(0,0,1024,1024);let a=()=>{let f=e();if(f<.12){let x=192+Math.floor(e()*14);return[x-10,x-2,x+10]}if(f<.3){let x=208+Math.floor(e()*10);return[x-6,x,x+8]}let d=222+Math.floor(e()*14);return[d-4,d,d+4]},l=(f,d=0)=>`rgb(${f[0]+d},${f[1]+d},${f[2]+d})`,c=(f,d,x,g,p)=>{r.fillStyle=p?"rgba(58,68,84,0.75)":"rgba(80,90,106,0.55)",r.fillRect(f,d,x,g),o.fillStyle=p?"#2a2a2a":"#484848",o.fillRect(f,d,x,g)},h=64,u=256;for(let f=0;f<1024/h;f++){let d=f%2*u*.5+f%3*40;for(let x=-1;x<1024/u+1;x++){let g=f*h,p=x*u+d,m=a();if(r.fillStyle=l(m),r.fillRect(g,p,h,u),e()<.55){let y=p+Math.floor(u*(.25+e()*.5));r.fillStyle=l(a()),r.fillRect(g,y,h,p+u-y),c(g,y,h,2,!1)}if(e()<.25){let y=g+(e()<.5?h/2:h/3),M=p+Math.floor(e()*u*.5);r.fillStyle=l(m,-6),r.fillRect(y,M,g+h-y,u*.4),c(y,M,2,u*.4,!1),c(y,M,g+h-y,2,!1)}let _=r.createLinearGradient(g,0,g+h,0);if(_.addColorStop(0,"rgba(255,255,255,0.10)"),_.addColorStop(1,"rgba(60,76,100,0.08)"),r.fillStyle=_,r.fillRect(g,p,h,u),c(g,p,h,2,f%4===0),c(g,p,2,u,f%4===0),r.fillStyle="rgba(255,255,255,0.55)",r.fillRect(g+2,p+2,h-2,1),e()<.4){let y=g+8+Math.floor(e()*(h-30)),M=p+16+Math.floor(e()*(u-50)),S=10+Math.floor(e()*14),b=10+Math.floor(e()*24);r.strokeStyle="rgba(78,88,104,0.6)",r.lineWidth=1.5,r.strokeRect(y,M,S,b),o.strokeStyle="#505050",o.strokeRect(y,M,S,b)}if(e()<.14){let y=g+8+Math.floor(e()*(h-24)),M=p+10+Math.floor(e()*(u-40));for(let S=0;S<4;S++)r.fillStyle="rgba(64,72,84,0.75)",r.fillRect(y,M+S*6,14,3),o.fillStyle="#3a3a3a",o.fillRect(y,M+S*6,14,3)}e()<.05&&(r.fillStyle=e()<.5?"rgba(160,50,40,0.7)":"rgba(70,90,120,0.7)",r.fillRect(g+10,p+20+Math.floor(e()*100),4,4))}}for(let f=0;f<140;f++)r.fillStyle=`rgba(${100+Math.floor(e()*30)},${112+Math.floor(e()*30)},${134+Math.floor(e()*30)},${.025+e()*.04})`,r.beginPath(),r.ellipse(e()*1024,e()*1024,6+e()*30,20+e()*90,0,0,Math.PI*2),r.fill();return{map:ji(n),bump:ji(s,!1)}}function TM(){let e=on(7),n=Qi(1024,512),s=Qi(1024,512),r=Qi(1024,512),o=n.getContext("2d"),a=s.getContext("2d"),l=r.getContext("2d");o.fillStyle="#232a33",o.fillRect(0,0,1024,512),a.fillStyle="#000",a.fillRect(0,0,1024,512),l.fillStyle="#606060",l.fillRect(0,0,1024,512);let c=64;for(let h=0;h<512;h+=c){o.fillStyle="#3b444f",o.fillRect(0,h,1024,8),l.fillStyle="#a0a0a0",l.fillRect(0,h,1024,8);let u=4;for(;u<1008;){let f=4+Math.floor(e()*14),d=e()<.78;for(let x=0;x<f&&u<1008;x++){let g=d&&e()<.8;if(o.fillStyle=g?"#cfd6dc":"#2e3742",o.fillRect(u,h+22,12,26),l.fillStyle="#404040",l.fillRect(u,h+22,12,26),g){let p=e()<.55,m=.55+e()*.45,_=p?[255,214,150]:[190,220,255];a.fillStyle=`rgb(${Math.floor(_[0]*m)},${Math.floor(_[1]*m)},${Math.floor(_[2]*m)})`,a.fillRect(u,h+22,12,26),o.fillStyle=`rgb(${_[0]},${_[1]},${_[2]})`,o.fillRect(u+1,h+23,10,24)}u+=18}u+=10+Math.floor(e()*30)}}for(let h=0;h<1024;h+=256)o.fillStyle="#151a20",o.fillRect(h,0,22,512),o.fillStyle="#4a535e",o.fillRect(h+22,0,3,512),a.fillStyle="#000",a.fillRect(h,0,25,512);for(let h=0;h<10;h++){let u=Math.floor(e()*1024),f=Math.floor(e()*512/c)*c+10;o.fillStyle="#5a636e",o.fillRect(u,f,30+e()*50,50),a.fillStyle="#000",a.fillRect(u,f,80,50)}return{map:ji(n),emissive:ji(s),bump:ji(r,!1)}}function yu(i,t,e,n,s,r,o,a=0,l=1){let c=[196,212,214],h=(v,T=0)=>{let N=v.map((I,U)=>Math.max(0,Math.min(255,Math.round((I+T)*(1-a)+c[U]*a))));return`rgb(${N[0]},${N[1]},${N[2]})`},u=[.3,.2,.42,.04][o],f=s*u;if(o!==3){i.lineCap="round",i.strokeStyle=h([78,66,54]),i.lineWidth=Math.max(2,r*(o===1?.045:.06));let v=e+(t()-.5)*r*.08;i.beginPath(),i.moveTo(e,n),i.quadraticCurveTo(e+(t()-.5)*r*.12,n-f*.6,v,n-f),i.stroke(),i.lineWidth=Math.max(1.2,r*.022);for(let T=0;T<7;T++){let N=.45+t()*.55,I=e+(v-e)*N,U=n-f*N,X=e+(t()-.5)*r*(o===1?.35:.85),nt=U-s*(.12+t()*.22);i.beginPath(),i.moveTo(I,U),i.quadraticCurveTo((I+X)/2,U-(U-nt)*.2,X,nt),i.stroke()}}let d=s-f*.75,x=n-f*.75-d*.5,g=[.5,.26,.5,.5][o]*r,p=[.5,.5,.36,.5][o]*d,m=[],_=[26,18,26,16][o];for(let v=0;v<_;v++){let T=t()*Math.PI*2,N=Math.sqrt(t())*.8,I=x+Math.sin(T)*N*p;o===2&&(I-=(1-Math.abs(Math.cos(T)*N))*p*.3),m.push({x:e+Math.cos(T)*N*g,y:I,rad:(.22+t()*.16)*Math.min(g,p*1.2)})}m.sort((v,T)=>T.y-v.y||v.x-T.x);let y=(t()-.5)*24,M=[[24,48,26],[40,78,36],[66,110,50],[104,146,70],[158,192,106]].map(([v,T,N])=>[v+y*.6,T+y*.3,N-y*.4]),S=(v,T,N,I,U)=>{i.fillStyle=h(I,U),i.beginPath(),i.ellipse(v,T,N,N*(.55+t()*.4),t()*Math.PI,0,Math.PI*2),i.fill()},b=l*Math.max(1.1,r/120);for(let v of m){let T=v.rad;i.fillStyle=h(M[0],-4),i.beginPath(),i.ellipse(v.x,v.y,T*.82,T*.72,0,0,Math.PI*2),i.fill();let N=[[0,0,1.05,0,1,110],[-.1,-.12,.9,1,.9,150],[-.22,-.26,.66,2,.8,120],[-.32,-.38,.42,3,.7,60],[-.4,-.46,.22,4,.6,18]];for(let[I,U,X,nt,G,W]of N)for(let tt=0;tt<W;tt++){let k=t()*Math.PI*2,ot=Math.sqrt(t())*T*X;S(v.x+I*T+Math.cos(k)*ot,v.y+U*T+Math.sin(k)*ot*.9,b*G*(1.4+t()*2.2),M[nt],(t()-.5)*16)}for(let I=0;I<6;I++){let U=t()*Math.PI*2,X=Math.sqrt(t())*T*.7;S(v.x+Math.cos(U)*X,v.y+T*.25+Math.sin(U)*X*.5,b*1.6,M[0],-8)}}}function wM(){let e=on(13),n=Qi(1024,1024),s=Qi(1024,1024),r=n.getContext("2d"),o=s.getContext("2d"),a=c=>Math.round((1-(c-30)/52)*1024),l=r.createLinearGradient(0,0,0,1024);l.addColorStop(0,"#eef3f4"),l.addColorStop(.28,"#d2dfe2"),l.addColorStop(.55,"#b4c8cc"),l.addColorStop(.8,"#90aca8"),l.addColorStop(1,"#5e7a6c"),r.fillStyle=l,r.fillRect(0,0,1024,1024);for(let c of[79,75.5,72.5])for(let h=6;h<1024;h+=42)r.fillStyle="#ffffff",r.fillRect(h,a(c),30,6);for(let c=0;c<1024;c+=128)r.fillStyle="rgba(150,166,172,0.75)",r.fillRect(c,0,6,a(70));for(let c of[67,60]){for(let h=0;h<1024;h+=22)r.fillStyle=e()<.6?"rgba(255,248,226,0.85)":"rgba(176,196,204,0.8)",r.fillRect(h+2,a(c+4.2),16,a(c)-a(c+4.2)-3);r.fillStyle="rgba(240,244,246,0.95)",r.fillRect(0,a(c),1024,8),r.fillStyle="rgba(110,126,134,0.8)",r.fillRect(0,a(c)+8,1024,3);for(let h=0;h<1024;h+=64)r.fillStyle="rgba(120,138,146,0.8)",r.fillRect(h,a(c)+8,4,a(c-7)-a(c)-8)}for(let c=0;c<26;c++){let h=.7+e()*.5;yu(r,e,e()*1024,a(44)+e()*10,230*h,150*h,Math.floor(e()*3),.55,.8)}for(let c=0;c<22;c++){let h=.75+e()*.45;yu(r,e,e()*1024,a(40.5)+e()*10,300*h,200*h,Math.floor(e()*4),.3,.9)}for(let c=0;c<46;c++)yu(r,e,e()*1024,a(37.5),70+e()*50,90+e()*70,3,.12,.7);return r.fillStyle="#56645a",r.fillRect(0,a(37.2),1024,1024-a(37.2)),r.fillStyle="#8e9c96",r.fillRect(0,a(37.2),1024,4),o.fillStyle="#000",o.fillRect(0,0,1024,1024),o.globalAlpha=.55,o.drawImage(n,0,0),o.globalAlpha=1,{map:ji(n),emissive:ji(s)}}function RM(){let e=on(77),n=Qi(1024,512),s=n.getContext("2d"),r=a=>Math.round((1-(a-30)/52)*512),o=s.createLinearGradient(0,r(84),0,r(36));o.addColorStop(0,"rgb(170,180,188)"),o.addColorStop(.1,"rgb(96,108,118)"),o.addColorStop(.3,"rgb(28,34,40)"),o.addColorStop(.75,"rgb(6,8,10)"),o.addColorStop(1,"rgb(18,22,26)"),s.fillStyle=o,s.fillRect(0,0,1024,512),s.globalCompositeOperation="lighter";for(let a=0;a<7;a++){let l=e()*1024,c=30+e()*120,h=120+e()*120,u=.16+e()*.22;for(let f of[-1024,0,1024]){let d=s.createLinearGradient(l+f,0,l+f+c,0);d.addColorStop(0,"rgba(200,214,224,0)"),d.addColorStop(.5,`rgba(200,214,224,${u})`),d.addColorStop(1,"rgba(200,214,224,0)"),s.fillStyle=d,s.beginPath(),s.moveTo(l+f,0),s.lineTo(l+f+c,0),s.lineTo(l+f+c-h,512),s.lineTo(l+f-h,512),s.closePath(),s.fill()}}for(let a=0;a<10;a++){let l=e()*1024;s.strokeStyle=`rgba(230,238,244,${.12+e()*.16})`,s.lineWidth=2+e()*3,s.beginPath(),s.moveTo(l,0),s.lineTo(l-160,512),s.stroke()}return s.globalCompositeOperation="source-over",ji(n)}var Hm=[{u0:0,u1:.25,v0:0,v1:1,ar:.5},{u0:.25,u1:.5,v0:0,v1:1,ar:.5},{u0:.5,u1:.75,v0:0,v1:1,ar:.5},{u0:.75,u1:1,v0:.5,v1:1,ar:1},{u0:.75,u1:1,v0:0,v1:.5,ar:1}];function AM(){let e=on(31),n=Qi(1024,512),s=n.getContext("2d");s.clearRect(0,0,1024,512);for(let[o,a,l,c,h,u,f,d,x]of[[0,0,256,512,128,506,480,176,0],[256,0,256,512,384,506,490,150,1],[512,0,256,512,640,506,470,184,2],[768,0,256,256,896,252,236,172,3],[768,256,256,256,896,508,210,176,3]])s.save(),s.beginPath(),s.rect(o+1,a+1,l-2,c-2),s.clip(),yu(s,e,h,u,f,d,x),s.restore();let r=ji(n);return r.wrapS=r.wrapT=si,r}function CM(){let e=on(9),n=Qi(512,512),s=Qi(512,512),r=n.getContext("2d"),o=s.getContext("2d");r.fillStyle="#1e252e",r.fillRect(0,0,512,512),o.fillStyle="#000",o.fillRect(0,0,512,512);for(let a=0;a<40;a++){let l=34+Math.floor(e()*20);r.fillStyle=`rgb(${l},${l+6},${l+14})`,r.fillRect(e()*512,e()*512,20+e()*90,10+e()*60)}r.strokeStyle="#3a4552";for(let a=0;a<512;a+=64)r.strokeRect(a,0,64,512);for(let a=0;a<26;a++){let l=e()*512,c=e()*512,h=e()<.75;o.fillStyle=h?"#6ac8ff":"#ffd9a0",r.fillStyle=h?"#9fdcff":"#ffe6c0";let u=8+e()*26;o.fillRect(l,c,u,5),r.fillRect(l,c,u,5)}return{map:ji(n),emissive:ji(s)}}var IM=[[-258,64,50,24,4.6,3.2],[-240,69,60,26,5.4,3.4],[-200,71,68,28,5.8,3.4],[-110,71,76,30,5.8,3.4],[-74,70,80,32,5.8,3.4],[-60,69,82,52,5.7,3.4],[-40,68,85,63,5.6,3.4],[30,63,89,68,5.4,3.4],[80,57,85,66,5.1,3.4],[120,49,76,58,4.8,3.4],[150,41,66,50,4.4,3.2],[176,33,56,40,3.8,3],[196,26,47,32,3.2,2.8],[210,19,42,30,2.8,2.6],[220,6,37,31,2.2,2.2]],PM=[[-262,66,24,-32,4.6,3.6],[-242,74,20,-33,5.6,4.2],[-196,77,15,-35,6.4,4.4],[-80,78,11,-36,6.6,4.2],[-46,77,20,-33,6.6,3.6],[-10,75,24,-24,6.4,3],[50,70,25,-20,6,3],[100,63,24,-18,5.6,3],[148,51,21,-17,4.8,3],[184,38,16,-15,4,3],[212,27,11,-12,3.2,3],[238,12,6,-6,2.4,2.4]],LM=[[-250,46,-33,-42,4.6,2.2],[-238,64,-34,-50,5.8,2.3],[-204,70,-35,-56,6,2.3],[-140,71,-36,-59,6,2.3],[-74,70,-36,-60,6,2.3],[-30,66,-34,-58,5.6,2.4],[0,62,-32,-55,5,2.6],[30,58,-30,-54,4.8,2.8],[54,56,-30,-53,4.8,2.8]],DM=[[152,46,-29,-47,4.4,2.8],[170,39,-27,-43,4,2.8],[192,29,-24,-36,3,2.6],[208,19,-21,-30,2.6,2.4],[220,8,-20,-27,2.2,2.2]],NM=[[184,27,34,-30,3.8,3.2],[214,23,27,-25,3.6,3],[240,18,21,-19,3.4,3],[254,15,17,-15,3.2,3]],FM=[[50,52,-28,-42,4.6],[100,50,-28,-42,4.6],[156,44,-28,-42,4.4]],UM=[[-256,58,30,-24,5],[-238,64,33,-38,5.6],[-200,67,34,-42,6],[-140,68,35,-43,6],[-60,66,36,-43,6],[0,64,36,-38,6],[80,57,34,-36,6],[140,45,32,-34,5.4],[180,33,26,-30,4.6],[212,22,18,-22,3.6],[244,9,9,-10,2.6]],BM=[[-74,30,40,31,3.6],[-56,62,72,31,5.4],[-24,63,82,31,5.4],[30,59,84,31,5.2],[80,53,82,31,5],[120,45,71,31,4.6],[150,37,61,31,4.2],[176,29,50,31,3.6],[194,12,40,31,2.8]],Br={x:96,z:240,yUp:16,yLo:-72,k:1.1};function zm(){let i=new Ae,t=EM(),e=TM(),n=wM(),s=CM(),r=(B,st,_t)=>{let Ct=B.clone();return Ct.repeat.set(st,_t),Ct},o=new Bt({color:16777215,map:r(t.map,2,.8),bumpMap:r(t.bump,2,.8),bumpScale:.7,metalness:.14,roughness:.52,vertexColors:!0});o.userData.shade=!0;let a=new Bt({color:4608094,metalness:.5,roughness:.6}),l=new Bt({color:15922422,metalness:.15,roughness:.45,vertexColors:!0});l.userData.shade=!0;let c=new Bt({color:5002334,metalness:.6,roughness:.5}),h=new Bt({color:15659250,map:t.map,bumpMap:t.bump,bumpScale:.5,metalness:.15,roughness:.5}),u=new Bt({color:16777215,map:e.map,emissive:16777215,emissiveMap:e.emissive,emissiveIntensity:1.25,bumpMap:e.bump,bumpScale:.8,metalness:.4,roughness:.6}),f=new Bt({color:1845812,metalness:0,roughness:.04,transparent:!0,opacity:.3,emissive:14083828,emissiveMap:RM(),emissiveIntensity:1,blending:Uo,blendSrc:Bo,blendDst:Cr}),d=(B,st,_t=0)=>{B.onBeforeCompile=Ct=>{Ct.fragmentShader=Ct.fragmentShader.replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
#if defined( RE_IndirectSpecular )
  radiance *= ${st.toFixed(2)};
#endif`),_t>0&&(Ct.fragmentShader=Ct.fragmentShader.replace("#include <opaque_fragment>",`{
  float fr = pow( 1.0 - saturate( dot( normal, normalize( vViewPosition ) ) ), 3.0 );
  diffuseColor.a = mix( diffuseColor.a, ${_t.toFixed(2)}, fr );
}
#include <opaque_fragment>`))},B.customProgramCacheKey=()=>`carrierEnv${st}_${_t}`};d(f,9,.9);let x=new Bt({color:16777215,map:n.map,emissive:16777215,emissiveMap:n.emissive,emissiveIntensity:.42,metalness:0,roughness:.9}),g=AM(),p=new Bt({color:16777215,map:g,emissive:16777215,emissiveMap:g,emissiveIntensity:.32,alphaTest:.45,metalness:0,roughness:.85}),m=new Bt({color:3822644,emissive:1451535,metalness:0,roughness:.95}),_=new Bt({color:16777215,map:r(s.map,3,2),emissive:16777215,emissiveMap:r(s.emissive,3,2),emissiveIntensity:1.2,metalness:.6,roughness:.4}),y=new Bt({color:2501426,metalness:.7,roughness:.45}),M=new Bt({color:9278621,map:t.map,metalness:.55,roughness:.45}),S=new Bt({color:7568003,metalness:.75,roughness:.4}),b=new Bt({color:9417924,metalness:.9,roughness:.06,emissive:2775658,emissiveIntensity:.6});d(b,3);let v=new qe({color:9427199}),T=new qe({color:16728128}),N=new qe({color:4259696}),I=new Bt({color:8029070,metalness:.5,roughness:.6,map:Rd()}),U=new qe({color:8377599}),X=new Bt({color:16185337,map:r(t.map,1,.45),metalness:.16,roughness:.42,vertexColors:!0});X.userData.shade=!0;let nt=new Bt({color:8160398,metalness:.65,roughness:.38}),G=new Bt({color:12765648,metalness:.45,roughness:.32}),W=new Map,tt=[.54,.6,.7],k=(B,st)=>{W.has(B)||W.set(B,[]);let _t=st.index?st.toNonIndexed():st;for(let Ct of Object.keys(_t.attributes))["position","normal","uv"].includes(Ct)||_t.deleteAttribute(Ct);if(_t.attributes.normal||_t.computeVertexNormals(),B.userData.shade){let Ct=_t.attributes.normal,ne=Ct.count,re=new Float32Array(ne*3);for(let he=0;he<ne;he++){let Te=Math.min(1,Math.max(0,(.45-Ct.getY(he))/1.3));Te=Te*Te*(3-2*Te);for(let He=0;He<3;He++)re[he*3+He]=1+(tt[He]-1)*Te}_t.setAttribute("color",new Ue(re,3))}W.get(B).push(_t)},ot=new Xe,j=(B,st=[0,0,0],_t=[0,0,0],Ct=[1,1,1])=>(ot.position.set(...st),ot.rotation.set(..._t),ot.scale.set(...Ct),ot.updateMatrix(),B.applyMatrix4(ot.matrix)),rt=(B,st)=>{let _t=new Re(st[0]-B[0],st[1]-B[1],st[2]-B[2]);return j(_t,[(B[0]+st[0])/2,(B[1]+st[1])/2,(B[2]+st[2])/2])},gt=(B,st,_t=2.2)=>{let Ct=new R(...B),ne=new R(...st),re=new Re(_t,_t,Ct.distanceTo(ne));return ot.position.copy(Ct).add(ne).multiplyScalar(.5),ot.scale.set(1,1,1),ot.lookAt(ne),ot.updateMatrix(),re.applyMatrix4(ot.matrix)},Gt=[],Jt=(B,st)=>Gt.push({min:new R(...B),max:new R(...st)}),ut=[[-35,-20,-266],[35,16,-110]],Dt=[[-35,-20,-400],[35,16,-110]],It=Hs(IM),Mt=Hs(PM),J=Hs(LM),ft=Hs(DM),Ot=Hs(UM),St=Hs(BM),Ht=Hs(FM,8);k(o,Os(It,{capStart:!1,vUnit:100})),k(o,Os(Mt,{capStart:!1,vUnit:100})),k(o,Os(J,{vUnit:100})),k(o,Os(ft,{vUnit:100})),k(u,Om(Os(Ot,{capStart:!1}),64,32)),k(f,Om(Os(St),150,52,30)),k(_,Os(Ht,{vUnit:100}));let jt=Hs(NM,6);k(o,Os(jt,{capStart:!1,vUnit:100}));for(let B of[It,Mt,J,ft,Ot,Ht,jt])xu(B,46,Jt,Dt);xu(It.filter(B=>B.z<=-186),14,Jt,Dt),xu(J.filter(B=>B.z<=-190),14,Jt,Dt),k(M,j(new xe(11,12.5,3,32),[0,1,255.5],[Math.PI/2,0,0],[1,1.1,1])),k(a,Ji(jt.filter(B=>B.z>226&&B.z<236),B=>B.bot+3,B=>B.top-3,.15,.15,.3));for(let B of[-1,1])k(v,rt([B*8-1.5,-3,257],[B*8+1.5,5,257.6]));let ht=B=>st=>st.bot+(st.top-st.bot)*B,Tt=(B,st)=>_t=>_t.bot+(_t.top-_t.bot)*B+st,Et=(B,st,_t,Ct)=>{k(l,Ji(B,ht(st),Tt(st,_t),Ct,.05)),k(a,Ji(B,Tt(st,-.7),ht(st),.12,.12,.3))},Pt=(B,st,_t=.5)=>k(a,Ji(B,ht(st),Tt(st,_t),.1,.1,.3));Pt(It,.42),Et(Mt,.74,6,2.4),k(l,Ji(Mt,ht(.32),Tt(.32,1.6),1.1,1.1)),Pt(Mt,.52),k(a,Ji(Mt.filter(B=>B.z<-40),ht(.1),ht(.15),.15,.15,.3));for(let B of[J,ft])Et(B,.6,4,1.6),Pt(B,.32);let zt=(B,st,_t,Ct,ne=.55)=>{let re=he=>{let Te=Math.min(1,Math.max(0,(he-B)/(_t-B)));return st+(Ct-st)*Te*Te*(3-2*Te)};return[he=>he.bot+(he.top-he.bot)*re(he.z),he=>he.bot+(he.top-he.bot)*re(he.z)+ne]},se=(B,st,_t,Ct,ne,re=-1e9,he=1e9)=>{let[Te,He]=zt(st,_t,Ct,ne);k(a,Ji(B.filter(Le=>Le.z>=re&&Le.z<=he),Te,He,.1,.1,.3))};se(Mt,-230,.66,40,.24,-236,120),se(Mt,-60,.92,170,.42,-40,190),se(It,-240,.3,-70,.78,-246,-40),se(It,20,.95,170,.45,40,186),se(J,-40,.85,160,.35,-20,190),Pt(J.filter(B=>B.z>-240&&B.z<50),.05,.45),se(J,-240,.14,-60,.45,-240,-40),se(ft,-40,.85,160,.35,-20,190);let qt=St[0].z,Zt=St[St.length-1].z,le=[29,37.5],F=B=>{if(B<qt+2||B>Zt-2)return null;let st=$i(St,B),_t=$i(It,B);for(let Ct=(_t.top+_t.bot)/2;Ct>le[1];Ct-=.25)if(Ki(_t,Ct)<Ki(st,Ct)+.6)return Ct;return le[1]},w=B=>{let st=F(B.z),_t=B.bot+(B.top-B.bot)*.18;return st===null?_t:Math.max(le[1]+.5,Math.min(st,_t+40))};k(l,Ji(It,w,B=>w(B)+4.5,B=>F(B.z)===null?1.8:3.2,.05)),k(a,Ji(It,B=>w(B)-.7,w,.12,.12,.3));let q=St.filter(B=>B.z>qt+3&&B.z<Zt-2);k(l,Ji(q,()=>le[0],()=>le[1],5.2,4.2,.5)),k(a,Ji(q,()=>le[0]-.6,()=>le[0],5.3,5.3,.5));for(let B=qt+14;B<Zt-6;B+=23){let st=F(B);st===null||st<le[1]+4||k(G,bM($i(St,B),le[1]-1,st+1.5,B,3.2,2.4,8))}let Y=16,O=le[1]-.25,Z=(B,st,_t,Ct,ne)=>{let re=[],he=[],Te=[];for(let Ie=0;Ie<=B;Ie++)for(let ze=0;ze<=st;ze++)re.push(..._t(Ie,ze)),he.push(...Ct(Ie,ze));let He=st+1,Le=new fe;Le.setAttribute("position",new Wt(re,3)),Le.setAttribute("uv",new Wt(he,2));let en=Ie=>new R(re[Ie*3],re[Ie*3+1],re[Ie*3+2]),Ce=Math.floor(B/2)*He+Math.floor(st/2),Oe=new R().crossVectors(en(Ce+1).sub(en(Ce)),en(Ce+He).sub(en(Ce))).dot(new R(...ne))<0;for(let Ie=0;Ie<B;Ie++)for(let ze=0;ze<st;ze++){let We=Ie*He+ze,hn=We+1,ve=We+He,De=ve+1;Oe?Te.push(We,ve,hn,hn,ve,De):Te.push(We,hn,ve,hn,De,ve)}return Le.setIndex(Te),Le.computeVertexNormals(),Le},$=(B,st)=>Math.max(1,Ki(B,st)-Y);for(let B of[-1,1])k(x,Z(St.length-1,8,(_t,Ct)=>{let ne=St[_t],re=30+(ne.top-30.5)*(Ct/8);return[B*$(ne,re),re,ne.z]},(_t,Ct)=>{let ne=St[_t],re=30+(ne.top-30.5)*(Ct/8);return[ne.z/44,(re-30)/52]},[B,0,0])),k(m,Z(St.length-1,1,(_t,Ct)=>{let ne=St[_t];return[B*(Ct?Ki(ne,O)+.3:$(ne,O)-.5),O,ne.z]},(_t,Ct)=>[_t/4,Ct],[0,1,0]));{let B=on(57),st=[],_t=[],Ct=[],ne=(he,Te,He,Le,en,Ce,be)=>{let Oe=Hm[Ce],Ie=en*Oe.ar,ze=new R(he*.6,.8,0).normalize();for(let We=0;We<3;We++){let hn=be+We*Math.PI/3,ve=Math.sin(hn)*Ie/2,De=Math.cos(hn)*Ie/2,un=[[Te-ve,He,Le-De],[Te+ve,He,Le+De],[Te+ve,He+en,Le+De],[Te-ve,He+en,Le-De]],Zn=[[Oe.u0,Oe.v0],[Oe.u1,Oe.v0],[Oe.u1,Oe.v1],[Oe.u0,Oe.v1]];for(let is of[[0,1,2,0,2,3],[0,2,1,0,3,2]])for(let gs of is)st.push(...un[gs]),_t.push(ze.x,ze.y,ze.z),Ct.push(...Zn[gs])}};for(let he of[-1,1])for(let Te=qt+8;Te<Zt-6;Te+=2.2+B()*2.8){let He=F(Te);if(He===null||He<le[1]+9)continue;let Le=$i(St,Te),en=Ki(Le,O+1),Ce=$(Le,O+1),be=He-O-1.5,Oe=B(),Ie=Ce+2+(en-Ce-4)*(.15+Oe*.7),ze=be*(.58+(1-Oe)*.3+B()*.1),We=Math.floor(B()*3),hn=Math.min(Ie-Ce-.4,Math.min(en,Ki(Le,O+ze))-Ie-.6);if(ze=Math.min(ze,2*hn/Hm[We].ar),ze>3&&ne(he,he*Ie,O,Te+(B()-.5)*2,ze,We,B()*Math.PI),B()<.75){let ve=en-1.8-B()*3,De=Math.min(2.4+B()*3.2,2*(en-ve-.4));ne(he,he*ve,O-.3,Te+(B()-.5)*3,De,3+Math.floor(B()*2),B()*Math.PI)}}let re=new fe;re.setAttribute("position",new Wt(st,3)),re.setAttribute("normal",new Wt(_t,3)),re.setAttribute("uv",new Wt(Ct,2)),k(p,re)}let A=Hs([[-268,60,42,-40,4],[-265,65,47,-43,4.4],[-258,67,50,-45,4.6],[-246,67,50,-44,4.6]],3);k(o,Os(A,{capStart:!1,capEnd:!1,vUnit:100})),xu(A,12,Jt,Dt);let E=new Bn;for(let B=0;B<=64;B++){let[st,_t]=Cd(A[0],B/64);B===0?E.moveTo(st,_t):E.lineTo(st,_t)}let z=new Cs;z.moveTo(-36,-21),z.lineTo(36,-21),z.lineTo(36,17),z.lineTo(-36,17),z.closePath(),E.holes.push(z);let at=new Wi(E,4);at.rotateY(Math.PI),k(h,j(at,[0,0,-268])),k(M,rt([-44,17,-269.5],[44,23,-266])),k(M,rt([-44,-27,-269.5],[44,-21,-266])),k(M,rt([-44,-21,-269.5],[-36,17,-266])),k(M,rt([36,-21,-269.5],[44,17,-266]));for(let[B,st]of[[[-37,16.5,-270.2],[37,18,-269]],[[-37,-22,-270.2],[37,-20.5,-269]],[[-37.5,-22,-270.2],[-36,18,-269]],[[36,-22,-270.2],[37.5,18,-269]]])k(U,rt(B,st));for(let B=0;B<5;B++)for(let st of[-1,1])k(v,gt([st*(6+B*6),-31,-268.6],[st*(10+B*6),-35,-268.6],1.2));k(I,rt([-36,-21,-266],[36,-20,-110])),k(I,rt([-36,16,-266],[36,17,-110])),k(I,rt([-36,-21,-266],[-35,17,-110])),k(I,rt([35,-21,-266],[36,17,-110])),k(I,rt([-35,-20,-111],[35,16,-110]));for(let B=-250;B<=-122;B+=16)k(M,rt([-35,-20,B],[-33.5,16,B+2])),k(M,rt([33.5,-20,B],[35,16,B+2])),k(M,rt([-35,14.5,B],[35,16,B+2])),k(U,rt([-20,15.6,B+6],[20,15.9,B+8]));for(let B=-262;B<=-116;B+=8){for(let st of[-28,28])k(v,rt([st-.8,-19.9,B-1.5],[st+.8,-19.6,B+1.5]));k(v,rt([-.4,-19.9,B-2.5],[.4,-19.7,B+2.5]))}for(let[B,st]of[[[-18,-20,-111.2],[-16,8,-111]],[[16,-20,-111.2],[18,8,-111]],[[-18,6,-111.2],[18,8,-111]]])k(U,rt(B,st));let it=new Xi(12573951,3,260,1.2);it.position.set(0,10,-185),i.add(it);let yt=140,At=$i(It,yt).top;k(b,j(new cn(16,32,12,0,Math.PI*2,0,Math.PI/2),[0,At-3,yt],[0,0,0],[1,.6,1.5])),k(h,j(new Qn(16,1.6,8,40),[0,At-2.6,yt],[Math.PI/2,0,0],[1,1.5,1])),k(h,j(new cn(20,28,10,0,Math.PI*2,0,Math.PI/2),[0,At-6,yt],[0,0,0],[1,.4,1.7]));for(let[B,st,_t]of[[-4,170,30],[3,176,42],[-1,183,24]]){let Ct=$i(It,st).top-1;k(M,j(new xe(.5,1.1,_t,6),[B,Ct+_t/2,st])),k(T,j(new cn(1.1,8,6),[B,Ct+_t,st]))}for(let B of[-1,1]){for(let st=-200;st<170;st+=34)for(let _t=0;_t<3;_t++){let Ct=st+_t*4,ne=$i(Mt,Ct),re=ne.bot+(ne.top-ne.bot)*.12,he=Ki(ne,re)+.2;k(v,rt([B*he-.4,re-.5,Ct],[B*he+.4,re+.5,Ct+2.4]))}for(let st=-190;st<-80;st+=46){let _t=$i(It,st),Ct=_t.bot+3,ne=Ki(_t,Ct)+.2;k(v,rt([B*ne-.4,Ct-.4,st],[B*ne+.4,Ct+.4,st+3]))}}let pt=(B,st)=>{let _t=new Bn,Ct=new Cs;for(let ne=0;ne<8;ne++){let re=Math.PI/8+ne*Math.PI/4;ne===0?(_t.moveTo(Math.cos(re)*B,Math.sin(re)*B),Ct.moveTo(Math.cos(re)*st,Math.sin(re)*st)):(_t.lineTo(Math.cos(re)*B,Math.sin(re)*B),Ct.lineTo(Math.cos(re)*st,Math.sin(re)*st))}return _t.closePath(),Ct.closePath(),_t.holes.push(Ct),_t},xt=(B,st,_t,Ct)=>{for(let ne of[-2.5,2.5]){let re=new Ii(pt(Ct,Ct-3.2),{depth:2,bevelEnabled:!1});k(S,j(re,[B,st,_t+ne-1]))}for(let ne=0;ne<8;ne++){let re=Math.PI/8+ne*Math.PI/4,he=B+Math.cos(re)*(Ct-1.6),Te=st+Math.sin(re)*(Ct-1.6);k(S,gt([he,Te,_t-3.5],[he,Te,_t+3.5],1.6));let He=Math.PI/8+(ne+1)*Math.PI/4;k(S,gt([he,Te,_t-2.5],[B+Math.cos(He)*(Ct-1.6),st+Math.sin(He)*(Ct-1.6),_t+2.5],.9))}},wt={cy:-70,R:28,zs:[-68,-36]};for(let B of wt.zs)xt(0,wt.cy,B,wt.R);for(let B of[Math.PI/8+Math.PI,-Math.PI/8,Math.PI+Math.PI*3/8,-Math.PI*3/8]){let st=Math.cos(B)*(wt.R-1.6),_t=wt.cy+Math.sin(B)*(wt.R-1.6);k(S,gt([st,_t,wt.zs[0]],[st,_t,wt.zs[1]],1.8))}k(S,gt([-wt.R+3,wt.cy-6,wt.zs[0]],[wt.R-3,wt.cy+6,wt.zs[1]],1.2)),Jt([-wt.R,wt.cy-wt.R,wt.zs[0]-4],[wt.R,-52,wt.zs[1]+4]);let V={cy:-70,R:33,zs:[64,90,116,142]};for(let B of V.zs)xt(0,V.cy,B,V.R);for(let B=0;B<8;B++){let st=Math.PI/8+B*Math.PI/4,_t=Math.cos(st)*(V.R-1.6),Ct=V.cy+Math.sin(st)*(V.R-1.6);k(S,gt([_t,Ct,V.zs[0]],[_t,Ct,V.zs[3]],1.8))}for(let B=0;B<3;B++)for(let st of[-1,1])k(S,gt([st*(V.R-2),V.cy-8,V.zs[B]],[st*(V.R-2),V.cy+8,V.zs[B+1]],1.1));k(y,rt([-26,-47,58],[26,-41,150]));for(let B=60;B<150;B+=9)k(M,rt([-24,-50,B],[24,-46,B+4]));for(let B of[-40,-32,32,40])k(S,rt([B-1.5,-44,54],[B+1.5,-41,152]));for(let[B,st]of[[53,57],[149,153]]){for(let _t=-44;_t<=44;_t+=11)k(M,rt([_t-1.6,-52,B],[_t+1.6,-30,st]));k(v,rt([-40,-36,B-.3],[40,-35,st+.3]))}k(h,j(new xi(20,74,10,24),[0,V.cy+4,103],[Math.PI/2,0,0],[1.1,1,1])),k(v,rt([-22.2,V.cy+3,70],[-21.8,V.cy+5,136])),k(v,rt([21.8,V.cy+3,70],[22.2,V.cy+5,136])),k(h,j(new xi(15,20,8,20),[0,-58,40],[Math.PI/2,0,0],[1.4,1,1])),Jt([-V.R,V.cy-V.R,V.zs[0]-4],[V.R,-42,V.zs[3]+4]);let mt=[[-51,22.4,15.8,2.6],[-54.5,24,17.6,2.55],[-56.3,26.4,20,2.5],[-56.2,29,22.6,2.45],[-54.6,31.2,24.8,2.4],[-51.5,32.6,26.4,2.35],[-48.4,32.9,26.8,2.3],[-47.2,32.2,26.1,2.3],[-45.8,32.3,26.2,2.3],[-44.4,33.1,27,2.3],[-38,34,28.2,2.25],[-24,34.6,28.8,2.2],[-8,34,28.4,2.15],[8,31.8,26.6,2.1],[22,28.4,23.8,2.05],[32,25,21,2.05],[39,21.2,17.8,2.05],[43.5,17.6,14.8,2.1],[45.6,15.6,13.2,2.15],[46.3,14.2,12,2.2],[45.7,13,11.1,2.2]].map(([B,st,_t,Ct])=>({z:B,hw:st,hh:_t,n:Ct})),dt=[[-34,20.6,14.2,2.6],[-44,21.4,14.8,2.6],[-51,22.4,15.8,2.6]].map(([B,st,_t,Ct])=>({z:B,hw:st,hh:_t,n:Ct})),Vt=(B,st,_t,Ct=0)=>{let ne=new Bn,re=new Cs;for(let he=0;he<=64;he++){let Te=he/64*Math.PI*2,He=Math.cos(Te),Le=Math.sin(Te),en=2/_t,Ce=Math.sign(He)*Math.abs(He)**en,be=Math.sign(Le)*Math.abs(Le)**en;he===0?(ne.moveTo(Ce*B,be*st),re.moveTo(Ce*B*Ct,be*st*Ct)):(ne.lineTo(Ce*B,be*st),re.lineTo(Ce*B*Ct,be*st*Ct))}return Ct>0&&ne.holes.push(re),ne},kt=B=>{let st=$i(mt.map(_t=>({..._t,top:_t.hh,bot:-_t.hh})),B);return us([[B-.5],[B+.5]].map(([_t])=>({z:_t,hw:st.hw+.12,hh:st.top+.12,n:st.n})),{M:40})},Ft=Br.z,te=Br.x,ee=Br.k;for(let B of[-1,1]){let st=B*te;for(let Ce of[{y:Br.yUp,s:1},{y:Br.yLo,s:-1}]){let be=(ve,De,un=[0,0,0],Zn=[0,0,0],is=[1,1,1])=>{j(De,un,Zn,is),k(ve,j(De,[st,Ce.y,Ft],[0,0,0],[ee,ee,ee]))};be(X,us(mt,{vUnit:60})),be(y,us(dt));for(let ve of[-20,12])be(a,kt(ve));be(y,new Wi(Vt(20.6,14.2,2.6),2),[0,0,-34.2],[0,Math.PI,0]),be(c,new Wi(Vt(21,14.5,2.6,.82),2),[0,0,-42],[0,Math.PI,0]),be(c,new Wi(Vt(21,14.5,2.6,.82),2),[0,0,-42],[0,0,0]);for(let ve of[-6,0,6]){let De=20.4*Math.pow(1-Math.pow(Math.abs(ve)/14.4,2.6),.3846153846153846);be(c,new Re(De*2,.9,7),[0,ve,-38])}be(a,new Re(1.4,9,2.6),[B*33.4,0,-40]),be(a,new Re(12,1,3),[0,Ce.s*28.5,-36]),be(v,new Re(7,2.4,4),[-B*4,-Ce.s*28.1,-36]),be(y,us([[45.7,13,11.1],[43.4,12.4,10.6]].map(([ve,De,un])=>({z:ve,hw:De,hh:un,n:2.2})))),be(y,new Wi(Vt(12.6,10.8,2.2),2),[0,0,43.5]),be(M,new as(5.2,5,20,1,!0),[-B*2,0,45.5],[Math.PI/2,0,0]);let Oe=B*16,Ie=2.5,ze=[[22,6],[29,9.4],[38,11.4],[49,11.9],[60,11.1],[68,9.3],[74,7],[78,4.5],[80,2.1],[80.7,.3]];be(X,us(ze.map(([ve,De])=>({z:ve,cx:Oe,cy:Ie,hw:De,hh:De*.92,n:2.1})),{vUnit:40,M:32}));let We=ve=>$i(ze.map(([De,un])=>({z:De,hw:un,top:un,bot:-un,n:2})),ve).hw;for(let ve of[56,70]){let De=Math.max(We(ve-.45),We(ve+.45));be(a,us([ve-.45,ve+.45].map(un=>({z:un,cx:Oe,cy:Ie,hw:De+.14,hh:De*.92+.14,n:2.1})),{M:32}))}be(v,new Re(.6,1.6,3),[Oe+B*11.8,Ie,50]);let hn=new Xt(new Pi(5.6*ee,12*ee,32),Cl(11066623));hn.position.set(st-B*2*ee,Ce.y,Ft+44*ee),i.add(hn);for(let[ve,De,un,Zn]of[[130,88,-6,5941503],[56,58,-5,13626111]]){let is=Rn(Zn,ve*ee);is.position.set(st+B*un*ee,Ce.y,Ft+De*ee),i.add(is)}for(let[ve,De,un,Zn]of[[-56,-30,29,23],[-30,14,32,26],[14,44,24,19]])Jt([st-un*ee,Ce.y-Zn*ee,Ft+ve*ee],[st+un*ee,Ce.y+Zn*ee,Ft+De*ee]);Jt([st+(Oe-8)*ee,Ce.y+(Ie-7.5)*ee,Ft+44*ee],[st+(Oe+8)*ee,Ce.y+(Ie+7.5)*ee,Ft+74*ee])}let _t=st-B*9,Ct=Ft+16*ee,ne=Br.yLo+18*ee,re=Br.yUp-18*ee,he=(ne+re)/2,Te=[[ne-6,0,10,15],[ne+6,-2,8.5,13],[he,-4,7.8,12],[re-6,-2,8.5,13],[re+6,0,10,15]].map(([Ce,be,Oe,Ie])=>({z:Ce,cx:B*be,hw:Oe,hh:Ie,n:3.2})),He=us(Te,{vUnit:40});He.rotateX(-Math.PI/2),k(l,j(He,[_t,0,Ct]));let Le=_t-B*4;k(M,rt([Le-3,ne+8,Ct-12.6],[Le+3,re-8,Ct-10])),k(M,rt([Le-9.5,he-6,Ct-10],[Le+9.5,he+6,Ct+10])),k(a,rt([Le-9.9,he-.8,Ct-10.4],[Le+9.9,he+.8,Ct+10.4])),Jt([Math.min(_t,Le)-6,ne,Ct-9],[Math.max(_t,Le)+6,re,Ct+9]);let en=Ce=>{let be=Ce.map(([Oe,Ie,ze,We,hn,ve])=>({z:Oe,cx:B*Ie,cy:ze,hw:We,hh:hn,n:ve}));k(o,us(be,{vUnit:60}));for(let Oe=0;Oe<be.length-1;Oe++){let Ie=be[Oe],ze=be[Oe+1],We=Math.min(Ie.hw,ze.hw)*.7,hn=Math.min(Ie.hh,ze.hh)*.7,ve=(Ie.cx+ze.cx)/2,De=(Ie.cy+ze.cy)/2;Jt([ve-We,De-hn,Ie.z],[ve+We,De+hn,ze.z])}};en([[170,12,42,19,17,3],[188,25,35,18,16,2.8],[202,40,27,17,15.5,2.6],[214,54,21,16.5,15,2.5],[224,66,17.5,16.5,15.5,2.4],[232,76,16.5,17,16,2.4]]),en([[172,12,-30,16,13,3],[190,27,-42,15.5,13,2.8],[205,44,-55,15,13,2.6],[218,60,-65,15,13.5,2.5],[230,76,-71,15.5,14,2.4]]),k(M,us([[217,17.6],[219.5,18.4],[222,18.4],[224.5,17.6]].map(([Ce,be])=>({z:Ce,cx:B*61,cy:19,hw:be,hh:be*.94,n:2.4})))),k(M,us([[220,16],[222.5,16.8],[225,16.8],[227.5,16]].map(([Ce,be])=>({z:Ce,cx:B*64,cy:-66.5,hw:be,hh:be*.9,n:2.4}))))}for(let[B,st,_t]of[[-30,-214,24],[-22,-206,18],[-36,-160,20],[30,-214,24],[22,-206,18],[36,-160,20]]){let Ct=$i(J,st),ne=Ct.bot+(Ct.top-Ct.bot)*.12;k(M,j(new xe(.8,1.2,_t,6),[B,ne-_t/2,st])),k(M,j(new xe(1.6,1.6,2,8),[B,ne-_t*.7,st]))}k(T,j(new cn(2,8,6),[-67.5,0,-252])),k(N,j(new cn(2,8,6),[67.5,0,-252]));for(let[B,st]of W){let _t=Qe(st,!1),Ct=new Xt(_t,B);i.add(Ct)}i.userData.colliders=Gt,i.userData.hangar={min:new R(...ut[0]),max:new R(...ut[1])};let Ut=()=>new R(0,0,-1),ie=[[0,-8,-170],[-12,-8,-156],[12,-8,-156],[-24,-8,-142],[24,-8,-142]].map(B=>({pos:new R(...B),dir:Ut()}));i.userData.spawns=ie,i.userData.spawn={pos:ie[0].pos.clone(),dir:Ut()};let ye=new Ai;return i.traverse(B=>{B.isMesh&&(B.geometry.computeBoundingBox(),ye.union(B.geometry.boundingBox.clone().applyMatrix4(B.matrix)))}),i.userData.radius=Math.ceil(Math.max(ye.min.length(),ye.max.length())+4),i}var km=-340,ts=200,Qo=260,Wm=160,Ze=-36,ti=-42,OM=46,Dn=-185,or=-150,ar=-38,Or=-34,Hr=100,Nl=140,Xn={min:[-28,Ze,-140],max:[28,-13,-56]},Ko={min:[-12,-36,-178],max:[12,-21,-154]},vu=-45,jn=60,jo=i=>i<or?ei(29,-Ze,Eu((i-Dn)/(or-Dn),0,1)):i<ar?-Ze:i<Or?ei(-Ze,-ti,(i-ar)/(Or-ar)):-ti,Dl=i=>ei(28,OM,Eu((i-Dn)/(or-Dn),0,1)),Eu=(i,t,e)=>Math.max(t,Math.min(e,i)),ei=(i,t,e)=>i+(t-i)*e;function Pd(i,t=!0){let e=0;return(i>-180||t&&i===-180)&&(e+=2.5),(i>5||t&&i===5)&&(e+=2.5),e}function Mn(i,t=Pd(i)){let e=Eu((i-km)/(ts-km),0,1),n=Wm*e+t*Math.min(1,e*4),s=8*(.55+.45*e),r=s+32*e,o=s+40*e,a=Math.min(16,n*.12),l=1.4*Math.min(1,e*3),c=Math.min(5,n*.05),h=s*.22,u=0;i>Dn-4&&i<Nl&&(u=i<Dn?(i-Dn+4)/4:i>Hr?(Nl-i)/(Nl-Hr):1);let f=Dl(i)*u,d=Math.min(-o,ei(-o,-jo(i),u)),x=y=>-o+(o-s)*y/Math.max(n,1e-6),g,p;f>.5&&d<x(f)-.05?(g=Math.min(n*.97,(-o-d+1.25*f)/(1.25-(o-s)/Math.max(n,1e-6))),p=x(g)):(f=0,d=-o,g=0,p=-o,u=0);let m=n-a;return{z:i,s:e,hw:n,E:s,R:r,K:o,ins:a,st:l,d:c,lip:h,kw:f,yk:d,xj:g,yj:p,xi:m,yT:y=>r-(r-s)*y/Math.max(n,1e-6),V:x,keel:u}}function Ln(i,t,e=Mn(t)){let n=Math.min(Math.abs(i),e.hw);return n<=e.xi?e.R-(e.R-(e.yT(e.xi)+e.st))*n/Math.max(e.xi,1e-6):e.yT(n)}function vn(i,t,e=Mn(t)){let n=Math.min(Math.abs(i),e.hw);return n<=e.kw?e.yk:n<=e.xj?e.kw===e.xj?e.yk:ei(e.yk,e.yj,(n-e.kw)/(e.xj-e.kw)):e.V(n)}var Ld=Wm+5,Pl=i=>ts+(Qo-ts)*(1-Math.min(1,Math.abs(i)/Ld)),Mu=null;function HM(){if(Mu)return Mu;let i=1024,t=on(41),e=[];for(let l=0;l<340;l++){let c=[64,96,128,128,160,192,256][Math.floor(t()*7)],h=[32,48,64,64,96,128][Math.floor(t()*6)];e.push([Math.floor(t()*32)*32,Math.floor(t()*64)*16,c,h,t(),t()])}let n=[];for(let l=0;l<170;l++)n.push([Math.floor(t()*i),Math.floor(t()*i),6+Math.floor(t()*22),4+Math.floor(t()*12),t(),t()]);let s=[];for(let l=0;l<520;l++)s.push([Math.floor(t()*64)*16,Math.floor(t()*64)*16,t()<.5,16+Math.floor(t()*10)*16]);let r=l=>(c,h,u)=>{c.fillStyle=l?"#808080":"#c6cacf",c.fillRect(0,0,h,u);for(let[f,d,x,g,p,m]of e){if(l){let _=122+Math.floor(p*16);c.fillStyle=`rgb(${_},${_},${_})`}else{let _=184+Math.floor(p*30);c.fillStyle=`rgb(${_},${_+2},${_+5})`}c.fillRect(f,d,x,g),c.strokeStyle=l?"#3a3a3a":`rgba(52,56,64,${.7+m*.25})`,c.lineWidth=3,c.strokeRect(f+1.5,d+1.5,x-1,g-1)}c.strokeStyle=l?"#626262":"rgba(64,68,76,0.5)",c.lineWidth=1.5;for(let[f,d,x,g]of s)c.beginPath(),c.moveTo(f+.5,d+.5),x?c.lineTo(f+g+.5,d+.5):c.lineTo(f+.5,d+g+.5),c.stroke();c.strokeStyle=l?"#2e2e2e":"rgba(40,44,50,0.75)",c.lineWidth=4;for(let f=0;f<=i;f+=256)c.beginPath(),c.moveTo(f,0),c.lineTo(f,i),c.moveTo(0,f),c.lineTo(i,f),c.stroke();for(let[f,d,x,g,p,m]of n){let _=p>.78;if(c.fillStyle=l?_?"#b4b4b4":"#585858":_?"rgba(226,229,233,0.95)":"rgba(96,100,108,0.9)",c.fillRect(f,d,x,g),c.strokeStyle=l?"#303030":"rgba(40,44,50,0.9)",c.lineWidth=2,c.strokeRect(f+1,d+1,x-2,g-2),m<.4){c.fillStyle=l?"#404040":"rgba(30,32,36,0.65)";for(let y=d+3;y<d+g-2;y+=3)c.fillRect(f+3,y,x-6,1)}}},o=wn(i,i,r(!1)),a=wn(i,i,r(!0),!1);return Mu={map:o,bump:a},Mu}var Su=null;function zM(){if(Su)return Su;let i=1024,t=on(57),e=()=>{let u=document.createElement("canvas");return u.width=u.height=i,u},n=e(),s=e(),r=e(),o=n.getContext("2d"),a=s.getContext("2d"),l=r.getContext("2d");o.fillStyle="#b0b4ba",o.fillRect(0,0,i,i),a.fillStyle="#000",a.fillRect(0,0,i,i),l.fillStyle="#808080",l.fillRect(0,0,i,i);for(let u=0;u<i;u+=32){let f=160+Math.floor(t()*36);o.fillStyle=`rgb(${f},${f+2},${f+6})`,o.fillRect(u,0,32,i)}let c=i/8;for(let u=0;u<8;u++){let f=u*c+30,d=18+Math.floor(t()*8);o.fillStyle="#4a4e56",o.fillRect(0,f,i,d),l.fillStyle="#404040",l.fillRect(0,f,i,d),o.fillStyle="#d4d7dc",o.fillRect(0,f-6,i,4),o.fillRect(0,f+d+2,i,4),l.fillStyle="#c0c0c0",l.fillRect(0,f-6,i,4),l.fillRect(0,f+d+2,i,4);let x=Math.floor(t()*20);for(;x<i-12;){let g=3+Math.floor(t()*14),p=t()<.6;for(let m=0;m<g&&x<i-12;m++){let _=p&&t()<.85;o.fillStyle=_?"#cfd2d6":"#20242a",o.fillRect(x,f+5,7,d-10),_&&(a.fillStyle=t()<.2?"#bcd8ff":"#ffe0b0",a.fillRect(x,f+5,7,d-10)),x+=12}x+=16+Math.floor(t()*60)}o.fillStyle="#7c8088";for(let g=Math.floor(t()*64);g<i;g+=64+Math.floor(t()*64))o.fillRect(g,f,5,d)}for(let u=0;u<150;u++){let f=8+Math.floor(t()*40),d=6+Math.floor(t()*18),x=Math.floor(t()*(i-f)),p=Math.floor(t()*8)*c+30+40+Math.floor(t()*Math.max(1,c-60-d)),m=t()<.35;if(o.fillStyle=m?"rgba(70,74,82,0.9)":"rgba(214,217,222,0.9)",o.fillRect(x,p,f,d),l.fillStyle=m?"#5a5a5a":"#b0b0b0",l.fillRect(x,p,f,d),t()<.4){o.fillStyle="rgba(30,32,36,0.7)";for(let _=p+1;_<p+d-1;_+=3)o.fillRect(x+1,_,f-2,1)}}o.strokeStyle="rgba(40,44,50,0.7)",o.lineWidth=2;for(let u=0;u<=i;u+=128)o.beginPath(),o.moveTo(u,0),o.lineTo(u,i),o.stroke();let h=(u,f)=>{let d=new Un(u);return d.wrapS=d.wrapT=ri,f&&(d.colorSpace=Ke),d.anisotropy=8,d};return Su={map:h(n,!0),emissive:h(s,!0),bump:h(r,!1)},Su}var bu=null;function kM(){return bu||(bu=wn(256,256,(i,t)=>{let e=t/2,n=i.createRadialGradient(e,e,0,e,e,e);n.addColorStop(0,"#ffffff"),n.addColorStop(.25,"#d8f4ff"),n.addColorStop(.6,"#4fb4ff"),n.addColorStop(.85,"#1a5aa8"),n.addColorStop(1,"#061a38"),i.fillStyle=n,i.fillRect(0,0,t,t),i.strokeStyle="rgba(0,10,30,0.55)",i.lineWidth=3;for(let s=0;s<24;s++){let r=s/24*Math.PI*2;i.beginPath(),i.moveTo(e+Math.cos(r)*e*.32,e+Math.sin(r)*e*.32),i.lineTo(e+Math.cos(r)*e*.95,e+Math.sin(r)*e*.95),i.stroke()}for(let s of[.45,.7,.93])i.beginPath(),i.arc(e,e,e*s,0,Math.PI*2),i.stroke()}),bu)}var Gm=new R,Vm=new R,Ll=new R,Fl=class{constructor(t){this.units=t,this.data={}}tri(t,e,n,s,r){let o=this.data[t]||(this.data[t]=[]);Gm.set(n[0]-e[0],n[1]-e[1],n[2]-e[2]),Vm.set(s[0]-e[0],s[1]-e[1],s[2]-e[2]),Ll.crossVectors(Gm,Vm),!(Ll.lengthSq()<1e-10)&&(r&&Ll.x*r[0]+Ll.y*r[1]+Ll.z*r[2]<0?o.push(...e,...s,...n):o.push(...e,...n,...s))}quad(t,e,n,s,r,o){this.tri(t,e,n,s,o),this.tri(t,e,s,r,o)}box(t,e,n,s=""){let[r,o,a]=e,[l,c,h]=n;s.includes("px")||this.quad(t,[l,o,a],[l,c,a],[l,c,h],[l,o,h],[1,0,0]),s.includes("nx")||this.quad(t,[r,o,a],[r,c,a],[r,c,h],[r,o,h],[-1,0,0]),s.includes("py")||this.quad(t,[r,c,a],[l,c,a],[l,c,h],[r,c,h],[0,1,0]),s.includes("ny")||this.quad(t,[r,o,a],[l,o,a],[l,o,h],[r,o,h],[0,-1,0]),s.includes("pz")||this.quad(t,[r,o,h],[l,o,h],[l,c,h],[r,c,h],[0,0,1]),s.includes("nz")||this.quad(t,[r,o,a],[l,o,a],[l,c,a],[r,c,a],[0,0,-1])}prism(t,e,n,s,r,o=null){let a=0,l=0;for(let[h,u]of t)a+=h,l+=u;a/=t.length,l/=t.length;let c=t.length;for(let h=0;h<c;h++){let[u,f]=t[h],[d,x]=t[(h+1)%c],g=[(u+d)/2-a,0,(f+x)/2-l];s&&this.quad(s,[u,e,f],[d,e,x],[d,n,x],[u,n,f],g)}for(let h=1;h<c-1;h++){let u=t[0],f=t[h],d=t[h+1];r&&this.tri(r,[u[0],n,u[1]],[f[0],n,f[1]],[d[0],n,d[1]],[0,1,0]),o&&this.tri(o,[u[0],e,u[1]],[f[0],e,f[1]],[d[0],e,d[1]],[0,-1,0])}}geo(t,e,n){let s=(e.index?e.toNonIndexed():e).clone();n&&s.applyMatrix4(n);let r=s.attributes.position.array,o=this.data[t]||(this.data[t]=[]);for(let a=0;a<r.length;a++)o.push(r[a])}build(t,e){let n={};for(let[s,r]of Object.entries(this.data)){if(!r.length)continue;let o=new fe;o.setAttribute("position",new Wt(r,3)),o.computeVertexNormals(),Il(o,this.units[s]||40);let a=new Xt(o,e[s]);t.add(a),n[s]=a}return n}};function Dd(i,t,e,n,s,r,o=6,a=6){let{z0:l,z1:c,xr:h}=s,u=r>=0?1:-1,f=(d,x,g)=>[d,n(d,x)+g,x];for(let d=0;d<o;d++){let x=ei(l,c,d/o),g=ei(l,c,(d+1)/o),[p,m]=h(x),[_,y]=h(g),M=(T,N)=>{let I=[];for(let U=0;U<=a;U++)I.push(ei(T,N,U/a));return T<0&&N>0&&(I.push(0),I.sort((U,X)=>U-X)),I},S=M(p,m),b=M(_,y),v=Math.min(S.length,b.length);for(let T=0;T<v-1;T++)i.quad(t,f(S[T],x,r),f(S[T+1],x,r),f(b[T+1],g,r),f(b[T],g,r),[0,u,0]);e&&(i.quad(e,f(p,x,-u*.6),f(_,g,-u*.6),f(_,g,r),f(p,x,r),[-1,0,0]),i.quad(e,f(m,x,-u*.6),f(y,g,-u*.6),f(y,g,r),f(m,x,r),[1,0,0]))}if(e)for(let[d,x]of[[l,-1],[c,1]]){let[g,p]=h(d),m=g<0&&p>0?[g,0,p]:[g,p];for(let _=0;_<m.length-1;_++)i.quad(e,f(m[_],d,-u*.6),f(m[_+1],d,-u*.6),f(m[_+1],d,r),f(m[_],d,r),[0,0,x])}}function fs(i,t,e,n,s,r,o){let l={z0:n.z0-1.5,z1:n.z1+1.5,xr:c=>{let[h,u]=n.xr(c);return[h-1.5,u+1.5]}};Dd(i,"edge",null,e,l,s*.6,r,o),Dd(i,t,"edge",e,n,s,r,o)}function Id(i,t,e,n,s,r,o,a=16){let l=s[0]-n[0],c=s[1]-n[1],h=Math.hypot(l,c),u=-c/h*r*.5,f=l/h*r*.5,d=o>=0?1:-1;for(let x=0;x<a;x++){let g=x/a,p=(x+1)/a,m=n[0]+l*g,_=n[1]+c*g,y=n[0]+l*p,M=n[1]+c*p,S=(b,v)=>[b,e(b,v)+o,v];Math.abs(e(m+u,_+f)-e(m-u,_-f))>r*.7||Math.abs(e(y,M)-e(m,_))>h/a||i.quad(t,S(m-u,_-f),S(m+u,_+f),S(y+u,M+f),S(y-u,M-f),[0,d,0])}}var Xm=4.5,qm=1.2;function GM(i=16,t=!0){let e={base:{light:[],dark:[]},head:{light:[],dark:[]},barrels:{dark:[],barrel:[]}},n=(c,h,u,f,d,x,g=!0,p=0)=>{let m=new xe(h,u,f,x,1,g);return p&&m.rotateY(p),m.translate(0,d+f/2,0),c.push(m),m},s=(c,h,u,f,d=0)=>{let x=new fn(h,f);x.rotateX(-Math.PI/2),d&&x.rotateY(d),x.translate(0,u,0),c.push(x)},r=Math.max(8,Math.round(i*.75));n(e.base.dark,4.7,5.3,1.5,0,r,!0),s(e.base.dark,4.7,1.5,r),n(e.base.light,4,4.1,1.5,1.5,r,!0),s(e.base.dark,4,3,r),n(e.head.light,3.6,3.75,2.9,-1.5,i,!0),n(e.head.dark,3,3.6,.6,1.4,i,!0),s(e.head.light,3,2,i),n(e.head.dark,3.8,3.8,.5,-1,i,!0),((c,h,u,f,d,x,g)=>{let p=new Re(h,u,f);p.translate(d,x,g),c.push(p)})(e.barrels.dark,4.4,2,1.6,0,0,-3.1);let a=(c,h,u,f,d,x,g)=>{let p=new xe(h,h,f-u,x,1,g);p.rotateX(Math.PI/2),p.translate(d,0,(u+f)/2),c.push(p)},l=t?8:6;for(let c of[-1.15,1.15])a(e.barrels.dark,.72,-5.4,-3.6,c,l,!1),a(e.barrels.barrel,.42,-8.8,-5.4,c,6,!0),t&&a(e.barrels.barrel,.58,-9.3,-8.6,c,6,!1);return e}var VM={light:11054516,dark:4606546,barrel:2237480},Ul={};function Ym(i,t){let e=i+(t?"d":"s");if(Ul[e])return Ul[e];let n=GM(i,t),s={},r=new ue;for(let[o,a]of Object.entries(n)){let l=[];for(let[c,h]of Object.entries(a)){r.setHex(VM[c]);for(let u of h){let f=u.index?u.toNonIndexed():u,d=new Float32Array(f.attributes.position.count*3);for(let x=0;x<d.length;x+=3)d[x]=r.r,d[x+1]=r.g,d[x+2]=r.b;f.setAttribute("color",new Ue(d,3)),l.push(f)}}s[o]=Qe(l)}return Ul[e]=s,s}function Zm(){let i=Ym(16,!0),t=new Ae,e=new Bt({vertexColors:!0,metalness:.6,roughness:.5});t.add(new Xt(i.base,e));let n=new Ae;n.position.y=Xm,n.add(new Xt(i.head,e));let s=new Ae;s.position.y=qm,s.add(new Xt(i.barrels,e)),n.add(s);let r=new Xt(Ul.lamp||(Ul.lamp=new cn(.6,6,4)),new Bt({color:2228224,emissive:16719888,emissiveIntensity:2}));return r.position.set(0,2.1,1.4),n.add(r),t.add(n),t.userData.head=n,t.userData.barrels=s,t}function $m(){let i=new Ae;i.name="destroyer";let t=HM(),e=zM(),n={deck:new Bt({color:13685720,map:t.map,bumpMap:t.bump,bumpScale:1.1,metalness:.35,roughness:.78}),deckLo:new Bt({color:15264494,map:t.map,bumpMap:t.bump,bumpScale:1.1,metalness:.3,roughness:.8,emissive:16777215,emissiveMap:t.map,emissiveIntensity:.16}),deckHi:new Bt({color:16053751,map:t.map,bumpMap:t.bump,bumpScale:1.1,metalness:.3,roughness:.75}),wall:mu(12764876,16769720,1.1),trench:mu(6053992,16766628,1.5),dark:mu(8159368,16765088,.35),nozzle:new Bt({color:4869976,metalness:.85,roughness:.35,side:sn}),hangar:new Bt({color:9208968,map:t.map,bumpMap:t.bump,bumpScale:.8,metalness:.4,roughness:.7,emissive:2755076,emissiveIntensity:1}),hangarDark:new Bt({color:4867144,map:t.map,metalness:.6,roughness:.55}),hangarLight:Cl(16734758,.95),frame:new qe({color:16724e3}),edge:new Bt({color:3948616,metalness:.3,roughness:.85}),void:new Bt({color:1447964,metalness:.2,roughness:.95}),bridgeDeck:new Bt({color:7238524,map:t.map,bumpMap:t.bump,bumpScale:1,metalness:.45,roughness:.7}),tWall:new Bt({color:13817306,map:e.map,emissive:16769720,emissiveMap:e.emissive,emissiveIntensity:.55,bumpMap:e.bump,bumpScale:1,metalness:.4,roughness:.8})},s={bridgeDeck:64,edge:40,tWall:44,void:40,deck:96,deckLo:96,deckHi:96,wall:34,trench:30,dark:40,hangar:50,hangarDark:40,hangarLight:40,frame:40},r=new Fl(s),o=[],a=(F,w)=>o.push({min:new R(...F),max:new R(...w)}),l=[[-340,0],[-310,0],[-280,0],[-250,0],[-235,0],[-210,0],[Dn-4,0],[Dn,0],[-180,0],[-180,2.5],[-165,2.5],[or,2.5],[-125,2.5],[-100,2.5],[-75,2.5],[-56,2.5],[ar,2.5],[Or,2.5],[-20,2.5],[5,2.5],[5,5],[30,5],[60,5],[80,5],[Hr,5],[120,5],[Nl,5],[170,5],[200,5]],c=["deck","dark","deck","deck","dark","trench","dark","deck","deckLo","deckLo","flat"],h=F=>[[0,F.R],[F.xi,F.yT(F.xi)+F.st],[F.xi+F.ins*.18,F.yT(F.xi+F.ins*.18)],[F.hw,F.E],[F.hw,F.E-F.lip],[F.hw-F.d,F.E-F.lip],[F.hw-F.d,-F.E+F.lip],[F.hw,-F.E+F.lip],[F.hw,-F.E],[F.xj,F.yj],[F.kw,F.yk],[0,F.yk]],u=(F,w)=>{let H=h(F),q=[];for(let Y=0;Y<H.length;Y++)q.push({p:[H[Y][0],H[Y][1],w(H[Y][0])],seg:c[Math.min(Y,10)]});for(let Y=H.length-2;Y>=1;Y--)q.push({p:[-H[Y][0],H[Y][1],w(-H[Y][0])],seg:c[Y-1]});return q},f=l.map(([F,w])=>({z:F,prm:Mn(F,w),pts:u(Mn(F,w),()=>F)})),d=Mn(ts,5);f.push({z:Qo,prm:d,chev:!0,pts:u(d,F=>Pl(F))});for(let F=0;F<f.length-1;F++){let w=f[F],H=f[F+1],q=w.pts.length,Y=w.z>=Dn&&H.z<=Hr;for(let O=0;O<q;O++){let Z=w.pts[O],$=w.pts[(O+1)%q],K=H.pts[O],A=H.pts[(O+1)%q],E=Z.seg;if(E==="flat"){if(Y)continue;E="deckLo"}let z;if(w.z===H.z&&!H.chev)z=[0,0,-1];else{let at=A.p[0]-K.p[0],it=A.p[1]-K.p[1];Math.abs(at)+Math.abs(it)<1e-6&&(at=$.p[0]-Z.p[0],it=$.p[1]-Z.p[1]),z=[-it,at,0]}r.quad(E,Z.p,$.p,A.p,K.p,z)}}{let F=f[f.length-1].pts,w=[0,0,Qo];for(let H=0;H<F.length;H++)r.tri("edge",w,F[H].p,F[(H+1)%F.length].p,[0,0,1])}{let F=(Qo-ts)/Ld,w=Math.hypot(F,1),H=(K,A,E,z)=>[K*(A+F/w*z),E,Pl(A)+z/w],q=K=>Ln(K,ts,d),Y=K=>vn(K,ts,d),O=(K,A,E,z,at,it,yt)=>{for(let At of[1,-1]){let pt=[[E,at(E)],[z,at(z)],[z,it(z)],[E,it(E)]];if(r.quad(K,...pt.map(([V,mt])=>H(At,V,mt,yt)),[At*F,0,1]),!A)continue;let xt=(E+z)/2,wt=(at(xt)+it(xt))/2;for(let V=0;V<4;V++){let[mt,dt]=pt[V],[Vt,kt]=pt[(V+1)%4];r.quad(A,H(At,mt,dt,0),H(At,Vt,kt,0),H(At,Vt,kt,yt),H(At,mt,dt,yt),[At*((mt+Vt)/2-xt),(dt+kt)/2-wt,0])}}},Z=K=>()=>K;O("wall","dark",.4,158,K=>q(K)-3.2,K=>q(K)-.2,1.2),O("wall","dark",.4,158,K=>Y(K)+.2,K=>Y(K)+3.2,1.2);let $=[101,113,125,137,149];for(let K of $)O("wall","dark",K-.9,K+.9,A=>Y(A)+3.2,A=>q(A)-3.2,2.2);O("trench","trench",100,157,Z(-.9),Z(.9),1.8);for(let K=0;K<$.length;K++){let A=$[K]+1.6,E=($[K+1]||158)-1.6;O("dark","edge",A,E,Z(1.8),z=>q(z)-4,.8),O("dark","edge",A,E,z=>Y(z)+4,Z(-1.8),.8),O("dark",null,A,E,z=>q(z)*.5-.4,z=>q(z)*.5+.4,1.1),O("dark",null,A,E,z=>Y(z)*.5-.4,z=>Y(z)*.5+.4,1.1)}O("dark","trench",23,55,Z(1.5),K=>Math.min(26.5,q(K)-3.2),2.4),O("dark","trench",23,55,K=>Math.max(-33.5,Y(K)+3.2),Z(-3.5),2.4),O("dark","trench",.4,9,Z(17.5),K=>q(K)-3.2,2.6),O("dark","trench",.4,9,K=>Y(K)+3.2,Z(-25.5),2.6);for(let K of[22,27,32])O("dark",null,1.5,8,Z(K),Z(K+1.6),2.9);for(let K of[14,60])O("trench","trench",K-.8,K+.8,A=>Y(A)+2.6,A=>q(A)-2.6,1.6)}let x=(F,w,H,q,Y)=>[[F+Y,H],[w-Y,H],[w,H+Y],[w,q-Y],[w-Y,q],[F+Y,q],[F,q-Y],[F,H+Y]],g=x(Xn.min[0],Xn.max[0],Xn.min[2],Xn.max[2],9),p=x(Ko.min[0],Ko.max[0],Ko.min[2],Ko.max[2],4);{let F=Y=>Y.map(([O,Z])=>new bt(O,Z)),w=(Y,O)=>{let Z=Ri.triangulateShape(F(Y),O?[F(O)]:[]),$=O?[...Y,...O]:Y;for(let[K,A,E]of Z){let z=at=>[$[at][0],-jo($[at][1]),$[at][1]];r.tri("deckLo",z(K),z(A),z(E),[0,-1,0])}},H=(Y,O)=>[[-Dl(Y),Y],[Dl(Y),Y],[Dl(O),O],[-Dl(O),O]];w(H(Dn,or),p),w(H(or,ar),g),w(H(ar,Or),null),w(H(Or,Hr),null);let q=(Y,O)=>{for(let Z=0;Z<Y.length;Z++){let[$,K]=Y[Z],[A,E]=Y[(Z+1)%Y.length],z=Math.hypot(A-$,E-K),at=(E-K)/z*O,it=-(A-$)/z*O,yt=-jo(K)-.35,At=-jo(E)-.35;r.quad("frame",[$,yt,K],[A,At,E],[A+at,At,E+it],[$+at,yt,K+it],[0,-1,0])}};q(g.slice().reverse(),-2.2),q(p.slice().reverse(),-1.4)}for(let F of[1,-1]){Id(r,"dark",vn,[F*28,jn+18],[F*150,197],4,-1.1,28),Id(r,"dark",vn,[F*30,jn-8],[F*99,jn-52],4,-1.1,20),Id(r,"dark",vn,[F*7,jn+31],[F*7,252],3,-1,24),Dd(r,"dark","dark",vn,{z0:70,z1:102,xr:w=>F>0?[64+(102-w)*.2,94-(102-w)*.2]:[-94+(102-w)*.2,-64-(102-w)*.2]},-.6,3,4);for(let w of[-1,0,1]){let H=F*(79+w*8),q=88,Y=vn(H,q)-.6;r.box("wall",[H-2.2,Y-2.2,q-3],[H+2.2,Y+1,q+3]),r.box("dark",[H-1.2,Y-1.6,q-9],[H-.4,Y-.8,q-3]),r.box("dark",[H+.4,Y-1.6,q-9],[H+1.2,Y-.8,q-3])}fs(r,"deckHi",vn,{z0:134,z1:168,xr:()=>F>0?[88,114]:[-114,-88]},-.8,3,3),fs(r,"deckHi",vn,{z0:-30,z1:22,xr:w=>F>0?[62+(22-w)*.1,84-(22-w)*.25]:[-84+(22-w)*.25,-62-(22-w)*.1]},-.7,3,3),fs(r,"deckHi",vn,{z0:-128,z1:-80,xr:w=>{let H=Mn(w).hw;return F>0?[H*.62,H*.82]:[-H*.82,-H*.62]}},-.7,3,3),fs(r,"deckHi",vn,{z0:-250,z1:-205,xr:w=>{let H=Mn(w).hw;return F>0?[H*.3,H*.7]:[-H*.7,-H*.3]}},-.6,3,3),fs(r,"deckHi",vn,{z0:120,z1:186,xr:()=>F>0?[40,66]:[-66,-40]},-.7,3,3);for(let[w,H]of[[6,18],[21,31]]){let q=F>0?w:-H,Y=F>0?H:-w;r.box("dark",[q,ti-.8,-26],[Y,ti+.2,jn-31]);for(let O=-24;O<jn-32;O+=3)r.box("wall",[q+.6,ti-1.5,O],[Y-.6,ti-.6,O+1.2])}r.box("dark",[F>0?40:-44,ti-1,Or],[F>0?44:-40,ti+.2,Hr-4]),r.box("dark",[F>0?40:-44,Ze-1,or+4],[F>0?44:-40,Ze+.2,ar])}r.box("wall",[-21,-27.6,Dn-3.4],[21,-20.6,Dn-.6]),r.box("void",[-18,-25.8,Dn-3.9],[18,-22.2,Dn-1.2]);for(let F of[1,-1])r.box("dark",[F*25-1,-28.6,Dn-2],[F*25+1,-18.5,Dn+2]);{let[F,,w]=Xn.min,[H,,q]=Xn.max;r.box("wall",[F-6,Ze-1.2,w-6],[H+6,Ze+.1,w-2.4]),r.box("wall",[F-6,Ze-1.2,q+2.4],[H+6,Ze+.1,q+6]);for(let Y of[1,-1]){r.box("wall",[Y>0?H+2.4:F-6,Ze-1.2,w-2.4],[Y>0?H+6:F-2.4,Ze+.1,q+2.4]);for(let O=w+2;O<q-2;O+=6)r.box("dark",[Y>0?H+3:F-5.4,Ze-1.9,O],[Y>0?H+5.4:F-3,Ze-1.2,O+2.5])}}fs(r,"deckHi",Ln,{z0:-292,z1:-240,xr:F=>[-6-(F+292)*.08,6+(F+292)*.08]},.9,4,4),fs(r,"deckHi",Ln,{z0:-178,z1:-104,xr:()=>[-24,24]},.9,5,6);for(let F of[1,-1])fs(r,"deckHi",Ln,{z0:-92,z1:28,xr:w=>{let H=Mn(w).hw-18;return F>0?[18,Math.min(86,H)]:[-Math.min(86,H),-18]}},.9,6,6),fs(r,"deckHi",Ln,{z0:-210,z1:-150,xr:()=>F>0?[20,34]:[-34,-20]},.8,3,3);for(let F of[1,-1])for(let w=-300;w<196;w+=24){let H=Mn(w);if(H.hw<12)continue;let q=H.hw-H.d,Y=H.hw-.4,O=H.E-H.lip;r.box("dark",[F>0?q:-Y,-O,w-.8],[F>0?Y:-q,O,w+.8])}let m=(F,w,H)=>Math.min(w,Pl(F)-H),_=(F,w)=>{let H=F.filter(([$,K],A)=>{let[E,z]=F[(A+F.length-1)%F.length];return Math.hypot($-E,K-z)>1e-6}),q=H.length,Y=0,O=0;for(let[$,K]of H)Y+=$,O+=K;Y/=q,O/=q;let Z=H.map(([$,K],A)=>{let[E,z]=H[(A+1)%q],at=Math.hypot(E-$,z-K),it=(E-$)/at,yt=(z-K)/at,At=yt,pt=-it;return At*(($+E)/2-Y)+pt*((K+z)/2-O)<0&&(At=-At,pt=-pt),{px:$+At*w,pz:K+pt*w,dx:it,dz:yt}});return H.map(([$,K],A)=>{let E=Z[(A+q-1)%q],z=Z[A],at=E.dx*z.dz-E.dz*z.dx;if(Math.abs(at)<1e-6)return[z.px,z.pz];let it=((z.px-E.px)*z.dz-(z.pz-E.pz)*z.dx)/at;return[E.px+E.dx*it,E.pz+E.dz*it]})},y=(F,w,H,q,Y)=>{let O=0,Z=0;for(let[$,K]of w)O+=$,Z+=K;O/=w.length,Z/=w.length;for(let $=0;$<w.length;$++){let K=($+1)%w.length,A=[(w[$][0]+w[K][0])/2-O,0,(w[$][1]+w[K][1])/2-Z],E=Math.hypot(A[0],A[2])||1;r.quad(F,[w[$][0],H,w[$][1]],[w[K][0],H,w[K][1]],[q[K][0],Y,q[K][1]],[q[$][0],Y,q[$][1]],[A[0]/E,1,A[2]/E])}},M=(F,w,H,q,Y,O,Z=2.4)=>{let $=[];for(let[it,yt]of q)$.push([it,yt]);for(let it of[F,F*.5,0,-F*.5,-F])$.push([it,m(it,Y,O)]);for(let it=q.length-1;it>=1;it--)$.push([-q[it][0],q[it][1]]);let K=H-Z-1.3;r.prism($,w,K,"tWall",null),r.prism(_($,2.6),K,H-Z,"edge","edge");let A=_($,1),E=_($,-Z*1.3);y("wall",A,H-Z,E,H),r.prism(E,H-.05,H,null,"deck");let z=q[q.length-1][1];a([-F,w,z],[F,H-.2,m(F,Y,O)]);let at=it=>{for(let yt=0;yt<q.length-1;yt++){let[At,pt]=q[yt],[xt,wt]=q[yt+1];if(it<=xt)return ei(pt,wt,Eu((it-At)/Math.max(xt-At,1e-6),0,1))}return z};for(let it of[.1,.25,.5,.75,1]){let yt=F*it,At=at(yt);z-At>2&&a([-yt,w,At],[yt,H-.2,z])}for(let it of[.3,.6,.85]){let yt=F*it;m(yt,Y,O)-m(F,Y,O)>2&&a([-yt,w,m(F,Y,O)],[yt,H-.2,m(yt,Y,O)])}return $},S=[27,39,50,60,68],b=84,v=b+26;M(104,6,S[0],[[0,30],[60,36],[104,48]],236,6),M(70,8,S[1],[[0,-34],[50,14],[70,18]],240,5),M(62,16,S[2],[[0,16],[62,19]],204,5),M(52,24,S[3],[[0,25],[52,29]],224,5),M(44,32,S[4],[[0,62],[44,66]],208,5);for(let[F,w,H,q,Y,O]of[[70,11,S[0],S[0]+8,62,148],[70,9,S[0],S[0]+9.5,154,214],[62,7,S[1],S[1]+6,108,204],[52,6,S[2],S[2]+5,38,94],[44,5,S[3],S[3]+4.5,120,196]])for(let Z of[1,-1]){let $=[[0,Y],[w,Y+w*.8],[w,O-w*.5],[0,O]].map(([K,A])=>[Z*(F-1+K),A]);Z<0&&$.reverse(),r.prism($,H,q-1.2,"tWall",null),r.prism(_($,.8),q-1.2,q,"edge","deck"),a([Math.min(Z*(F-1),Z*(F-1+w)),H,Y],[Math.max(Z*(F-1),Z*(F-1+w)),q,O])}let T=[];{let F=Ym(12,!1),w=1.45,H=(q,Y,O,Z,$)=>{let K=new xe(q,q,Y,8,1,!1);return K.rotateY(Math.PI/8),K.translate(O,Z+Y/2,$),K};for(let q of[1,-1])for(let Y of[78,102,126,150]){let O=q*89,Z=S[0]+.3;r.geo("edge",H(8.4,.7,O,Z-.3,Y)),r.geo("wall",H(7.4,.5,O,Z+.4,Y));let K=new ce().makeTranslation(O,Z+.9-3*w,Y).multiply(new ce().makeRotationY(-q*Math.PI/2)).multiply(new ce().makeScale(w,w,w)).clone().multiply(new ce().makeTranslation(0,Xm,0)),A=K.clone().multiply(new ce().makeTranslation(0,qm,0)).multiply(new ce().makeRotationX(.06));for(let[E,z]of[["head",K],["barrels",A]])T.push(F[E].clone().applyMatrix4(z))}}let N=F=>F.map(([w,H])=>[-w,H]).reverse(),I=(F,w,H,q="deckHi",Y="dark")=>{r.prism(F,w,w+H,Y,q),r.prism(N(F),w,w+H,Y,q)};for(let[F,w,H,q]of[[104,17,24,[[64,92],[166,190]]],[70,26,34,[[168,196]]],[62,37,43,[[30,58],[200,222]]],[52,45,51,[[60,86],[204,226]]],[44,53,58,[[90,112],[150,176]]]])for(let[Y,O]of q)for(let Z of[1,-1]){let $=Z>0?F-1:-F-3.2,K=Z>0?F+3.2:-F+1;r.box("tWall",[$,w,Y],[K,H-1.2,O],"py"),r.box("dark",[$-.4,H-1.2,Y-.4],[K+.4,H,O+.4]);for(let A=Y+5;A<O-2;A+=7)r.box("dark",[Z>0?K:$-.6,w+.5,A],[Z>0?K+.6:$,H-1.4,A+1.2]);a([Math.min($,K),w,Y],[Math.max($,K),H,O])}I([[4,-18],[22,0],[22,10],[4,10]],S[1],1),I([[30,4],[46,12],[46,16],[30,16]],S[1],1.4,"wall"),I([[56,24],[66,24],[66,44],[56,44]],S[1],2,"wall"),I([[56,150],[64,150],[64,210],[56,210]],S[1],1.2),I([[14,21],[30,21],[30,24],[14,24]],S[2],.8);for(let F of[104,136,214])I([[48,F],[56,F],[56,F+14],[48,F+14]],S[2],2,"wall");I([[8,34],[22,36],[22,46],[8,46]],S[3],1.2);for(let F of[80,108,200])I([[34,F],[42,F],[42,F+12],[34,F+12]],S[3],1.8,"wall");{let F=S[4],w=Bs([{z:80,pts:[[12,F+3.6],[22,F],[-22,F],[-12,F+3.6]]},{z:164,pts:[[12,F+3.6],[22,F],[-22,F],[-12,F+3.6]]}],{});r.geo("wall",w),a([-17,F,80],[17,F+3.4,164]);for(let[H,q,Y,O,Z]of[[0,92,10,8,1.4],[0,116,6,16,2],[-7,142,4,8,1.4],[7,142,4,8,1.4]])r.box("dark",[H-Y/2,F+3.4,q-O/2],[H+Y/2,F+3.4+Z,q+O/2]);I([[26,82],[34,84],[34,102],[26,102]],F,1.2),I([[26,170],[34,170],[34,200],[26,200]],F,1.4,"wall")}for(let[F,w,H,q,Y,O]of[[0,22.5,12,3,1.4,S[2]],[-38,52,7,7,2,S[3]],[38,52,7,7,2,S[3]]])r.box("wall",[F-H/2,O,w-q/2],[F+H/2,O+Y,w+q/2]);for(let F of[1,-1])r.box("wall",[F>0?84:-92,S[0]+.3,170],[F>0?92:-84,S[0]+2.5,184]);let U=(F,w,H,q,Y,O)=>{let Z=[[w,q],[H,q],[w,Y],[H,Y]].map(([$,K])=>Ln($,K));r.box(F,[w,Math.min(...Z)-.3,q],[H,Math.max(...Z)+O,Y])};for(let F=-290;F<190;F+=30){let w=F+23;if(!(w>-100&&F<34))for(let H of[1,-1])fs(r,"deckHi",Ln,{z0:F,z1:w,xr:q=>{let Y=Mn(q),O=Math.max(Y.xi-17,q>26?104:4),Z=Y.xi-3;return H>0?[O,Math.max(O+1,Z)]:[-Math.max(O+1,Z),-O]}},1,2,2)}{let F=on(913),w=[];for(let O of[-250,-160,-75,30,110,170]){let Z=Mn(O);w.push([Z.xi+Z.ins*.5,O])}let H=(O,Z)=>Z>26&&O<108||O<74&&Z>-38+48/50*O||O<8&&Z>-134&&Z<-106,q=0;for(let O=0;O<600&&q<46;O++){let Z=-300+F()*490,$=Mn(Z),K=1.6+F()*4,A=2+F()*6,E=.5+F()*1,z=3+F()*Math.max(1,$.xi-6-K);if(z+K>$.xi-1.5||H(z,Z)||H(z+K,Z+A)||H(z,Z+A)||H(z+K,Z)||w.some(([it,yt])=>Math.abs(it-z-K/2)<10&&Math.abs(yt-Z-A/2)<10))continue;let at=F()<.5?"dark":"wall";U(at,z,z+K,Z,Z+A,E),U(at,-z-K,-z,Z,Z+A,E),q++}let Y=(O,Z,$,K,A,E)=>{let z=[[Z,K],[$,K],[Z,A],[$,A]].map(([at,it])=>vn(at,it));r.box(O,[Z,Math.min(...z)-E,K],[$,Math.max(...z)+.3,A])};q=0;for(let O=0;O<600&&q<26;O++){let Z=-300+F()*480,$=Mn(Z),K=2+F()*6,A=2+F()*8,E=.6+F()*1,z=($.keel>0?$.xj:4)+2,at=z+F()*Math.max(1,$.hw-$.d-3-K-z);if(at+K>$.hw-$.d-2||Math.hypot(at,Z-jn)<36||Z>60&&Z<110&&at>58&&at<100||[-200,-45,85,170].some(yt=>Math.abs(yt-Z-A/2)<12&&Math.abs(at+K/2-($.xj+($.hw-$.xj)*.45))<16))continue;let it=F()<.4?"dark":"wall";Y(it,at,at+K,Z,Z+A,E),Y(it,-at-K,-at,Z,Z+A,E),q++}}for(let[F,w]of[[-176,-112],[-60,-30],[8,26],[120,150]])for(let H of[1,-1])for(let Y=0;Y<6;Y++){let O=ei(F,w,Y/6),Z=ei(F,w,(Y+1)/6),$=Mn(O),K=Mn(Z),A=Math.min($.E,K.E)-Math.max($.lip,K.lip)-.4,E=H*($.hw-1.4),z=H*(K.hw-1.4),at=H*($.hw-$.d),it=H*(K.hw-K.d);r.quad("wall",[E,-A,O],[z,-A,Z],[z,A,Z],[E,A,O],[H,0,0]),r.quad("dark",[at,A,O],[it,A,Z],[z,A,Z],[E,A,O],[0,1,0]),r.quad("dark",[at,-A,O],[it,-A,Z],[z,-A,Z],[E,-A,O],[0,-1,0]),Y===0&&r.quad("dark",[at,-A,O],[E,-A,O],[E,A,O],[at,A,O],[0,0,-1]),Y===5&&r.quad("dark",[it,-A,Z],[z,-A,Z],[z,A,Z],[it,A,Z],[0,0,1])}r.box("wall",[-2.5,Ln(0,-120)-.5,-130],[2.5,Ln(0,-120)+2.2,-110]),r.prism([[-12,156],[12,156],[14,190],[-14,190]],S[4]-2,b+4,"tWall",null),a([-12,S[4]-2,158],[12,b+2,188]);{let H=O=>ei(v-1,40,(O-188)/71),q=Bs([{z:188,pts:[[14,v-1],[14,S[4]-8],[-14,S[4]-8],[-14,v-1]]},{z:259,pts:[[24,40],[24,28],[-24,28],[-24,40]]}],{});r.geo("wall",q);let Y=Bs([{z:198,pts:[[3,H(198)+1.2],[3,H(198)-1],[-3,H(198)-1],[-3,H(198)+1.2]]},{z:255,pts:[[3,H(255)+1.2],[3,H(255)-1],[-3,H(255)-1],[-3,H(255)+1.2]]}],{});r.geo("dark",Y);for(let O=198;O<255;O+=10){let Z=(O-188)/71;a([-ei(14,24,Z)+1,ei(S[4]-8,28,Z),O-10],[ei(14,24,Z)-1,H(O+10),O])}}let X=[],nt=[],G=new qe({map:kM(),color:12576511,transparent:!0,blending:_n,depthWrite:!1}),W=[],tt=[],k=(F,w,H)=>{let q=Math.abs(F)+H+4,Y=Math.min(Pl(Math.max(0,Math.abs(F)-H-4)),Qo),O=Pl(q)-8;r.box("edge",[F-H-4,w-H-4,O],[F+H+4,w+H+4,Y+2]);let Z=Y+2,$=H*.95,K=new xe(H*1,H*1.12,$,32,1,!0);K.rotateX(Math.PI/2),K.translate(F,w,Z+$/2),X.push(K);let A=new Qn(H*1.1,H*.08,6,32);A.translate(F,w,Z+$),X.push(A);let E=new fn(H,32);E.translate(F,w,Z+1.5),nt.push(E);let z=new fn(H*.96,32);z.translate(F,w,Z+2),W.push(z);let at=Rn(7128831,H*4.6);at.position.set(F,w,Z+$+H*.4),i.add(at),tt.push(at),H>10&&a([F-H*.68,w-H*.68,Z-4],[F+H*.68,w+H*.68,Z+$-1])};k(0,-4,19),k(-76,-4,19),k(76,-4,19);for(let F of[-1,1])k(F*38,12,8),k(F*38,-18,8);let ot=F=>F.map(w=>{let H=w.index?w.toNonIndexed():w;for(let q of Object.keys(H.attributes))["position","normal","uv"].includes(q)||H.deleteAttribute(q);return H});i.add(new Xt(Qe(ot(X)),n.nozzle)),i.add(new Xt(Qe(ot(nt)),new qe({color:661030}))),i.add(new Xt(Qe(ot(W)),G));let j=new Bt({color:13948892,map:t.map,metalness:.45,roughness:.45,flatShading:!0});{let F=new cn(30,32,8,0,Math.PI*2,Math.PI/2,Math.PI/2);r.geo("dark",F,new ce().makeTranslation(0,ti,jn).multiply(new ce().makeScale(1,.3,1)));let w=Y=>ti-9*Math.sqrt(Math.max(0,1-(Y/30)**2))-.35;for(let Y=0;Y<16;Y++){let O=Y/16*Math.PI*2,Z=Math.cos(O),$=Math.sin(O),K=.8;for(let A=0;A<4;A++){let E=20+A*2.5,z=E+2.5,at=(it,yt)=>[Z*it-$*yt,w(it),jn+$*it+Z*yt];r.quad("wall",at(E,-K),at(E,K),at(z,K),at(z,-K),[0,-1,0])}}let H=new Qn(20.5,.9,6,32);H.rotateX(Math.PI/2),r.geo("wall",H,new ce().makeTranslation(0,w(20.5)+.2,jn));let q=new Xt(new cn(19,24,10,0,Math.PI*2,Math.PI/2,Math.PI/2),j);q.scale.set(1,.62,1),q.position.set(0,ti-2.5,jn),i.add(q),a([-13,ti-14,jn-13],[13,ti-4,jn+13]),a([-21,ti-7,jn-21],[21,ti,jn+21])}let rt=(F,w)=>{let[H,,q]=F.min,[Y,O,Z]=F.max,$=-jo(q),K=-jo(Z);r.quad("hangar",[H,O,q],[Y,O,q],[Y,O,Z],[H,O,Z],[0,-1,0]),r.quad("hangar",[H,$,q],[H,O,q],[H,O,Z],[H,K,Z],[1,0,0]),r.quad("hangar",[Y,$,q],[Y,O,q],[Y,O,Z],[Y,K,Z],[-1,0,0]),r.quad("hangar",[H,$,q],[Y,$,q],[Y,O,q],[H,O,q],[0,0,1]),r.quad("hangar",[H,K,Z],[Y,K,Z],[Y,O,Z],[H,O,Z],[0,0,-1]),w&&(r.box("hangarLight",[H+.2,O-6,q+2],[H+.7,O-5,Z-2]),r.box("hangarLight",[Y-.7,O-6,q+2],[Y-.2,O-5,Z-2]))};rt(Xn,!0),rt(Ko,!0);{let[F,w,H]=Xn.min,[q,Y,O]=Xn.max;for(let Z=H+10;Z<O-3;Z+=14)r.box("hangarDark",[F,Y-2.4,Z-1.4],[q,Y,Z+1.4]);for(let Z of[-16,16])r.box("hangarDark",[Z-1.4,Y-2,H],[Z+1.4,Y,O]);for(let Z=H+8;Z<O-2;Z+=10)r.box("hangarDark",[F,w+1,Z-.9],[F+1.4,Y,Z+.9]),r.box("hangarDark",[q-1.4,w+1,Z-.9],[q,Y,Z+.9]);for(let Z of[-1,1]){let $=Z<0?F:q-3.2,K=Z<0?F+3.2:q;r.box("hangarDark",[$,w+9,H],[K,w+10,O]),r.box("hangarLight",[Z<0?F+3.2:q-3.5,w+9.2,H+1],[Z<0?F+3.5:q-3.2,w+9.8,O-1])}for(let Z=H+12;Z<O-26;Z+=14)for(let $ of[-8,8])r.box("hangarDark",[$-3,Y-4.5,Z-2],[$+3,Y-2.4,Z+2]),r.box("hangarLight",[$-2,Y-4.8,Z-1],[$+2,Y-4.5,Z+1]);for(let Z of[H+17,H+45])r.box("hangarLight",[-3,Y-.4,Z-5],[3,Y-.1,Z+5]);r.box("hangarLight",[F+4,w+2,O-.6],[q-4,w+3,O-.2]),r.box("hangarLight",[F+4,w+2,H+.2],[q-4,w+3,H+.6])}let gt=new Xi(16738864,3,150,1.2);gt.position.set(0,-24,(Xn.min[2]+Xn.max[2])/2),i.add(gt);let Gt=new Ae;Gt.position.set(0,-23.5,Xn.max[2]-12);let Jt=new Bt({color:3346688,emissive:16747040,emissiveIntensity:2.5}),ut=new Xt(new Io(6.5,1),Jt);Gt.add(ut);let Dt=new Bt({color:5919832,metalness:.9,roughness:.3}),It=[];for(let[F,w]of[[0,Math.PI/2],[Math.PI/2,0],[Math.PI/2,Math.PI/4],[Math.PI/2,-Math.PI/4]]){let H=new Qn(9.2,.6,6,28);H.rotateX(F),H.rotateY(w),It.push(H)}let Mt=new xe(2.2,3.2,5,10);Mt.translate(0,8.6,0),It.push(Mt);let J=new xe(1.2,1.2,7.5,8);J.rotateX(Math.PI/2),J.translate(0,0,12.5),It.push(J),Gt.add(new Xt(Qe(ot(It)),Dt));let ft=Rn(16742944,36);Gt.add(ft),i.add(Gt),r.build(i,n),i.add(new Xt(Qe(T),new Bt({vertexColors:!0,metalness:.55,roughness:.55})));let Ot=new Ae;Ot.name="bridge";{let F=($,K,A)=>{let E=K+(A-K)*.62;return[[$-6,A],[$,E],[$-20,K],[-$+20,K],[-$,E],[-$+6,A]]},w=Bs([{z:140,pts:F(48,b+12,v-.5)},{z:148,pts:F(56,b,v)},{z:190,pts:F(56,b,v)},{z:200,pts:F(46,b+8,v-2)}],{unit:34});Ot.add(new Xt(w,n.wall));let H=new Fl(s),q=v+1.4,Y=[[-43,143],[43,143],[50,151],[50,189],[43,197],[-43,197],[-50,189],[-50,151]];H.prism(_(Y,1.6),v-.1,v+.5,"edge","edge"),H.prism(Y,v+.5,v+.9,"dark","deckHi"),H.prism(_(Y,-3.2),v+.9,q,"edge","bridgeDeck"),H.box("wall",[-31,q,169.5],[31,q+1.3,173.5]);for(let $=-29;$<=29;$+=4)H.box("edge",[$-.6,q+1.3,169.9],[$+.6,q+1.7,173.1]);for(let $ of[-24,-12,12,24])H.box("edge",[$-3,q,150],[$+3,q+.5,155]);H.box("wall",[-14,q,164],[14,q+3,184]),H.box("dark",[-9,q+3,168],[9,q+4.6,180]);for(let $ of[-10,-4,4,10])H.box("dark",[$-.4,q+3,174],[$+.4,q+11.6,174.8]);H.box("dark",[-16,q+11.2,173.8],[16,q+12,175]);for(let $ of[1,-1])H.box("wall",[$*20-5,q,182],[$*20+5,q+1.7,192]),H.box("dark",[$*30-3,q,174],[$*30+3,q+1.3,188]);H.box("trench",[-56.4,b+10.5,152],[-55.6,b+15.5,186]),H.box("trench",[55.6,b+10.5,152],[56.4,b+15.5,186]),H.build(Ot,n);let O=Dm(28,1,{pw:40,ph:44,frame:"#3a3e46",litProb:.8,seed:23}),Z=new Xt(new ai(84,7),new Bt({map:O.map,emissive:16777215,emissiveMap:O.emissive,emissiveIntensity:1.5,metalness:.7,roughness:.15}));Z.position.set(0,b+19.2,139.8),Z.rotation.y=Math.PI,Ot.add(Z)}i.add(Ot),a([-54,b+1,150],[54,v-.5,188]),a([-46,b+13,141],[46,v-1,150]),a([-46,b+9,188],[46,v-3,199]);let St=[],Ht=new Io(8.5,2);for(let F of[-1,1]){let w=new Ae;w.name="shieldGen";let H=F*42,q=162,Y=new Xt(new xe(4.2,5.6,6,12),n.dark);Y.position.set(H,v+3.5,q),w.add(Y);let O=new Xt(Ht,j);O.position.set(H,v+12.4,q),w.add(O),i.add(w),St.push({object:w,center:new R(H,v+10.5,q),radius:11.5}),a([H-5.8,v+1,q-5.8],[H+5.8,v+18,q+5.8])}let jt=new Ae;jt.name="hangarSystem";{let F=new Fl(s),w=vu;F.box("dark",[-14,Ze-4,w-4.5],[14,Ze,w+4.5]),F.box("wall",[-10,Ze-6,w-3],[10,Ze-4,w+3]);for(let O of[-12,12])F.box("dark",[O-1.6,Ze-8,w-2.5],[O+1.6,Ze-4,w+2.5]);F.box("frame",[-13,Ze-4.3,w-4.9],[13,Ze-3.9,w-4.5]),F.build(jt,n);let H=[];for(let O of[-6,0,6]){let Z=new xe(2.2,2.9,3,14);Z.translate(O,Ze-7.5,w),H.push(Z)}jt.add(new Xt(Qe(ot(H)),n.nozzle));let q=[];for(let O of[-6,0,6]){let Z=new fn(1.9,16);Z.rotateX(Math.PI/2),Z.translate(O,Ze-9.1,w),q.push(Z)}jt.add(new Xt(Qe(ot(q)),Cl(16742960)));let Y=Rn(16738856,12);Y.position.set(0,Ze-10,w),jt.add(Y)}i.add(jt),a([-14,Ze-3.8,vu-4.5],[14,Ze,vu+4.5]);let ht=[Xn,Ko].map(F=>[F.min,F.max]),Tt=(F,w)=>{let H=[[F,w]];for(let q of ht){let Y=[];for(let[O,Z]of H){let $=q[0].map((A,E)=>Math.max(A,O[E])),K=q[1].map((A,E)=>Math.min(A,Z[E]));if(K[0]-$[0]>0&&K[1]-$[1]>0&&K[2]-$[2]>0){let A=O,E=Z,z=(at,it)=>{it[0]-at[0]>.01&&it[1]-at[1]>.01&&it[2]-at[2]>.01&&Y.push([at,it])};z([A[0],A[1],A[2]],[$[0],E[1],E[2]]),z([K[0],A[1],A[2]],[E[0],E[1],E[2]]),z([$[0],A[1],A[2]],[K[0],$[1],E[2]]),z([$[0],K[1],A[2]],[K[0],E[1],E[2]]),z([$[0],$[1],A[2]],[K[0],K[1],$[2]]),z([$[0],$[1],K[2]],[K[0],K[1],E[2]])}else Y.push([O,Z])}H=Y}for(let[q,Y]of H)a(q,Y)},Et=[-310,-270,-235,-210,Dn,-170,or,-125,-100,-78,-56,ar,Or,-10,15,45,75,Hr,120,Nl,170,200];for(let F=0;F<Et.length-1;F++){let w=Et[F],H=Et[F+1],q=Mn(w,Pd(w,!1)),Y=Mn(H,Pd(H,!1)),O=Math.min(q.hw,Y.hw),Z=A=>Math.min(Ln(A,w,q),Ln(A,H,Y)),$=A=>Math.max(vn(A,w,q),vn(A,H,Y)),K=Math.min(q.E-q.lip,Y.E-Y.lip);O>8&&Tt([-(O-Math.max(q.d,Y.d)),-K,w],[O-Math.max(q.d,Y.d),K,H]);for(let A of O>30?[.16,.32,.48,.63,.77,.88,.96]:[.4,.8]){let E=O*A,z=Z(E),at=$(E);z-at>1&&Tt([-E,at,w],[E,z,H])}}for(let[F,w]of[[200,208],[208,216],[216,224],[224,232],[232,240],[240,248],[248,256]]){let H=Ld*(1-(w-ts)/(Qo-ts))*.98;for(let q of[.3,.6,.82,.97]){let Y=H*q,O=Ln(Y,ts,d),Z=vn(Y,ts,d);Y>d.hw-d.d||a([-Y,Z,F],[Y,O,w])}}let Pt=[],zt=(F,w)=>{let q=(Ln(F+.5,w)-Ln(F-.5,w))/1,Y=(Ln(F,w+.5)-Ln(F,w-.5))/(2*.5);return new R(-q,1,-Y).normalize().toArray().map(Z=>+Z.toFixed(3))},se=(F,w)=>{let q=(vn(F+.5,w)-vn(F-.5,w))/1,Y=(vn(F,w+.5)-vn(F,w-.5))/(2*.5);return new R(q,-1,Y).normalize().toArray().map(Z=>+Z.toFixed(3))},qt=F=>F.map(w=>+w.toFixed(2));for(let F of[-250,-160,-75,30,110,170]){let w=Mn(F);for(let H of[1,-1]){let q=H*(w.xi+w.ins*.5);Pt.push({pos:qt([q,Ln(q,F,w),F]),up:zt(q,F)})}}for(let F of[-310,-225])Pt.push({pos:qt([0,Ln(0,F),F]),up:[0,1,0]});Pt.push({pos:[-96,S[0]+.3,196],up:[0,1,0]},{pos:[96,S[0]+.3,196],up:[0,1,0]}),Pt.push({pos:[-57,S[2]+.3,62],up:[0,1,0]},{pos:[57,S[2]+.3,62],up:[0,1,0]});for(let F of[-90,-20,100]){let w=Mn(F);for(let H of[1,-1])Pt.push({pos:qt([H*(w.hw-w.d),0,F]),up:[H,0,0]})}for(let F of[-200,-45,85,170]){let w=Mn(F);for(let H of[1,-1]){let q=H*(w.xj+(w.hw-w.xj)*.45);Pt.push({pos:qt([q,vn(q,F,w),F]),up:se(q,F)})}}i.userData.colliders=o,i.userData.hangar={min:new R(...Xn.min),max:new R(...Xn.max)},i.userData.reactor={group:Gt,core:ut,mat:Jt,glow:ft,radius:9},i.userData.launch={pos:new R(0,-27,Xn.min[2]+36),dir:new R(0,-1,-.35).normalize()},i.userData.turretMounts=Pt,i.userData.subsystems={bridge:{object:Ot,center:new R(0,b+13,170),radius:32},shieldGens:St,hangarSystem:{object:jt,center:new R(0,Ze-5.5,vu),radius:16}},i.userData.engines=tt;let Zt=0,le=new R;return i.updateMatrixWorld(!0),i.traverse(F=>{if(!F.isMesh)return;let w=F.geometry.attributes.position;for(let H=0;H<w.count;H++)le.fromBufferAttribute(w,H).applyMatrix4(F.matrixWorld),Zt=Math.max(Zt,le.length())}),i.userData.radius=Math.ceil(Zt+2),i}var Fi=254,Ol=26,hr=24,Au=2.4,bi=Fi-Ol,Gs=Fi+Ol,ig=90,ci=[2.5,1.5,.5,-.5,-1.5,-2.5].map(i=>i*ig),Nd=[2,4],WM=!0,XM=.2,qM=.4,Jm=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function Km(i){let t=i===0?1:XM,e=i===ci.length-1?1:qM;return n=>1-(1-t)*Jm(.3,.92,n)-(1-e)*Jm(.3,.92,-n)}var Di=78,pn=35,lr=128,zr=176,Bl=40,sg=-.75*Math.PI,Fd=9.5*Math.PI/180,Ud=7*Math.PI/180;function YM(i,t,e,n=Au){let s=Math.cos(e),r=Math.sin(e);return[Fi+i*Math.sign(s)*Math.abs(s)**(2/n),t*Math.sign(r)*Math.abs(r)**(2/n)]}function rg(i,t,e=Au){let n=[];for(let s=0;s<=Bl;s++)n.push(YM(i,t,sg+s/Bl*Math.PI*2,e));return n}function og(){let i=rg(Ol,hr),t=[0];for(let s=1;s<i.length;s++)t.push(t[s-1]+Math.hypot(i[s][0]-i[s-1][0],i[s][1]-i[s-1][1]));let e=t[t.length-1];return{pts:i,P:e,vAt:s=>{let r=(s-sg)/(Math.PI*2)%1;r<0&&(r+=1);let o=r*Bl,a=Math.min(Bl-1,Math.floor(o));return(t[a]+(t[a+1]-t[a])*(o-a))/e}}}function ta(i,t,e=1){let n=i.length,s=[0];for(let h=1;h<n;h++)s.push(s[h-1]+Math.hypot(i[h][0]-i[h-1][0],i[h][1]-i[h-1][1]));let r=s[n-1]||1,o=[],a=[],l=[];for(let h=0;h<=t;h++){let u=h/t*Math.PI*2,f=Math.sin(u),d=Math.cos(u);for(let x=0;x<n;x++)o.push(i[x][0]*f,i[x][1],i[x][0]*d),a.push(h/t*e,s[x]/r)}for(let h=0;h<t;h++)for(let u=0;u<n-1;u++){let f=h*n+u,d=f+n,x=f+n+1,g=f+1;l.push(f,d,g,x,g,d)}let c=new fe;return c.setAttribute("position",new Wt(o,3)),c.setAttribute("uv",new Wt(a,2)),c.setIndex(l),c.computeVertexNormals(),c}function Tu(i){let t=[];for(let e of i)t.push(e,e);return t}function Qm(i,t,e,n,s,r){let o=[[i,s],[i+r,1],[t-r,1],[t,s]],a=[o[0],o[1]],l=Math.max(2,Math.ceil((t-i-2*r)/.034));for(let g=1;g<l;g++)a.push([o[1][0]+(o[2][0]-o[1][0])*g/l,1]);a.push(o[2],o[3]);let c=Bl+1,h=[],u=[];for(let[g,p]of a){let m=rg(Ol+e*p,hr+n*p),_=Math.sin(g),y=Math.cos(g);for(let M of m)h.push(M[0]*_,M[1],M[0]*y)}for(let g=0;g<a.length-1;g++)for(let p=0;p<c-1;p++){let m=g*c+p,_=m+c,y=m+c+1,M=m+1;u.push(m,_,M,y,M,_)}let f=new fe;f.setAttribute("position",new Wt(h,3)),f.setIndex(u),f.computeVertexNormals();let d=[];for(let[g,p]of[[0,-1],[a.length-1,1]]){let m=a[g][0],_=Fi*Math.sin(m),y=Fi*Math.cos(m),M=Math.cos(m)*p,S=-Math.sin(m)*p;for(let b=0;b<c-1;b++){let v=(g*c+b)*3,T=(g*c+b+1)*3,N=[_,0,y],I=[h[v],h[v+1],h[v+2]],U=[h[T],h[T+1],h[T+2]],X=I[0]-N[0],nt=I[1]-N[1],G=I[2]-N[2],W=U[0]-N[0],tt=U[1]-N[1],k=U[2]-N[2],ot=nt*k-G*tt,j=X*tt-nt*W;ot*M+j*S>=0?d.push(...N,...I,...U):d.push(...N,...U,...I)}}let x=new fe;return x.setAttribute("position",new Wt(d,3)),x.computeVertexNormals(),[f,x]}function ZM(i,t,e,n,s,r,o,a){i.fillStyle="#284a2a",i.fillRect(e,n,s,r);let l=["#3c6a33","#4f8a3c","#68a046","#82b656","#477a39","#9ccb68","#2f5a2c"],c=Math.max(8,Math.floor(s*r/9));for(let u=0;u<c;u++){i.fillStyle=l[Math.floor(o()*l.length)];let f=.7+o()*1.8;i.beginPath(),i.ellipse(e+o()*s,n+r*(.2+o()*.85),f*a,f,0,0,Math.PI*2),i.fill()}let h=i.createLinearGradient(0,n,0,n+r);h.addColorStop(0,"rgba(200,225,240,0.5)"),h.addColorStop(.28,"rgba(200,225,240,0.04)"),h.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=h,i.fillRect(e,n,s,r),t.fillStyle="#183014",t.fillRect(e,n,s,r)}function jm(i,t,e,n,s,r,o,a){if(o){let c=i.createLinearGradient(0,n,0,n+r);c.addColorStop(0,"#d2eeff"),c.addColorStop(1,"#5aa8e0"),i.fillStyle=c,i.fillRect(e,n,s,r),t.fillStyle="#4a9ae0",t.fillRect(e,n,s,r);return}let l=i.createLinearGradient(e,n,e+s*.25,n+r);l.addColorStop(0,"#c4d4e0"),l.addColorStop(.35,"#8399ad"),l.addColorStop(1,"#5d7186"),i.fillStyle=l,i.fillRect(e,n,s,r);for(let c=0;c<s/16;c++){if(a()<.4)continue;let h=e+a()*(s-10),u=r*(.2+a()*.4),f=6+a()*16;i.fillStyle=a()<.5?"rgba(220,232,242,0.25)":"rgba(52,66,84,0.3)",i.fillRect(h,n+r-u-1,f,u),t.fillStyle="rgba(40,64,92,0.6)",t.fillRect(h,n+r-u-1,f,u)}i.fillStyle="rgba(235,244,250,0.25)",i.beginPath(),i.moveTo(e+s*.1,n),i.lineTo(e+s*.22,n),i.lineTo(e+s*.12,n+r),i.lineTo(e,n+r),i.fill()}function tg(i,t,e,n){let{P:o,vAt:a}=og(),l=on(i),c=()=>{let T=document.createElement("canvas");return T.width=2048,T.height=768,T},h=c(),u=c(),f=c(),d=h.getContext("2d"),x=u.getContext("2d"),g=f.getContext("2d"),p=T=>T*2048,m=T=>768*(1-a(T)),_=2048/(Gs*Math.PI/4)/(768/o),y=(T,N,I,U,X,nt)=>{T.fillStyle=nt;let G=m(X),W=m(U);T.fillRect(p(N),Math.min(G,W),p(I)-p(N),Math.abs(W-G))};d.fillStyle="#a4abb4",d.fillRect(0,0,2048,768),x.fillStyle="#000",x.fillRect(0,0,2048,768),g.fillStyle="#808080",g.fillRect(0,0,2048,768);for(let T=0;T<520;T++){let N=Math.floor(l()*64)*32,I=Math.floor(l()*48)*16,U=32*(1+Math.floor(l()*4)),X=16*(1+Math.floor(l()*3)),nt=156+Math.floor(l()*18);d.fillStyle=`rgb(${nt},${nt+5},${nt+11})`,d.fillRect(N,I,U,X);let G=118+Math.floor(l()*20);g.fillStyle=`rgb(${G},${G},${G})`,g.fillRect(N,I,U,X)}y(d,0,1,.75*Math.PI,1.249*Math.PI,"rgba(28,38,54,0.5)");for(let T=0;T<6;T++)y(d,0,1,Math.PI/2+.5+T*.045,.75*Math.PI,"rgba(22,30,44,0.07)");y(d,0,1,-.75*Math.PI,-.25*Math.PI,"rgba(28,38,54,0.28)"),y(d,0,1,-.25*Math.PI,-.56,"rgba(28,38,54,0.12)");for(let T=0;T<6;T++)y(d,0,1,-1.12,-.42-T*.09,"rgba(22,30,44,0.07)");for(let T of[Math.PI/4,.75*Math.PI,-Math.PI/4])y(d,0,1,T-.2,T+.2,"rgba(28,38,54,0.16)");let M=(T,N=5)=>{let I=m(T);d.fillStyle="rgba(26,31,40,0.95)",d.fillRect(0,I-N/2,2048,N),d.fillStyle="rgba(236,240,245,0.7)",d.fillRect(0,I+N/2,2048,1.5),g.fillStyle="#383838",g.fillRect(0,I-N/2,2048,N)};for(let T of[-.56,.56,Math.PI/2-.5,Math.PI/2+.5,-Math.PI/2-.46,-Math.PI/2+.46,.92*Math.PI,1.08*Math.PI])M(T);let S=(T,N=!0)=>{for(let I of N?[-4,4]:[0])d.fillStyle="rgba(26,31,40,0.95)",d.fillRect(p(T)+I-2,0,4,768),d.fillStyle="rgba(236,240,245,0.55)",d.fillRect(p(T)+I+1.5,0,1.5,768),g.fillStyle="#383838",g.fillRect(p(T)+I-1.5,0,3,768)};for(let T of[.228,.772])S(T);S(.5,!1);let b=(T,N,I,U,X,nt,G,W=6)=>{let tt=p(T),k=p(N),ot=m(U),j=m(I);d.fillStyle="#181d24",d.fillRect(tt-W-5,ot-W-5,k-tt+2*W+10,j-ot+2*W+10),d.fillStyle="#d5dade",d.fillRect(tt-W,ot-W,k-tt+2*W,j-ot+2*W),d.fillStyle="#1e242c",d.fillRect(tt-3,ot-3,k-tt+6,j-ot+6),g.fillStyle="#d0d0d0",g.fillRect(tt-W,ot-W,k-tt+2*W,j-ot+2*W),g.fillStyle="#303030",g.fillRect(tt,ot,k-tt,j-ot);let rt=8,gt=(k-tt-rt*(X-1))/X,Gt=nt>=1||l()<nt;for(let Jt=0;Jt<X;Jt++){let ut=tt+Jt*(gt+rt),Dt=l();Gt&&Dt>(nt>=1?2-nt:.3)?ZM(d,x,ut,ot,gt,j-ot,l,_):jm(d,x,ut,ot,gt,j-ot,Dt>1-G,l),d.fillStyle="#9aa3ad";for(let It=1;It<3;It++)d.fillRect(ut+gt*It/3-1,ot,2,j-ot);x.fillStyle="#000";for(let It=1;It<3;It++)x.fillRect(ut+gt*It/3-1,ot,2,j-ot);Jt<X-1&&(d.fillStyle="#c9ced3",d.fillRect(ut+gt,ot,rt,j-ot),d.fillStyle="#2c333c",d.fillRect(ut+gt,ot,2,j-ot),d.fillRect(ut+gt+rt-2,ot,2,j-ot))}};for(let[T,N]of[[Math.PI/2-.4,Math.PI/2+.4],[-Math.PI/2-.36,-Math.PI/2+.36]])y(d,0,1,T,N,"#8a939d"),y(g,0,1,T,N,"#5a5a5a");b(.255,.745,-.36,.36,5+Math.floor(l()*2),t,n),b(.245,.755,Math.PI/2-.24,Math.PI/2+.24,7,1+e,.05,4),b(.25,.75,-Math.PI/2-.26,-Math.PI/2+.26,6,0,.12,4);for(let T=.26;T<.74;T+=.03){let N=m(Math.PI+.1),I=m(Math.PI-.1);d.fillStyle="#2c333c",d.fillRect(p(T)-2,N-2,26,I-N+4),jm(d,x,p(T),N,22,I-N,l()<.35,l)}let v=(T,N)=>{let I=new Un(T);return I.wrapS=I.wrapT=ri,N&&(I.colorSpace=Ke),I.anisotropy=8,I};return{map:v(h,!0),emissive:v(u,!0),bump:v(f,!1)}}function $M(){let i=on(77),t=wn(512,512,(n,s,r)=>{n.fillStyle="#aeb5bd",n.fillRect(0,0,s,r);for(let o=0;o<170;o++){let a=Math.floor(i()*16)*32,l=Math.floor(i()*16)*32,c=170+Math.floor(i()*16);n.fillStyle=`rgb(${c},${c+4},${c+9})`,n.fillRect(a,l,32*(1+Math.floor(i()*3)),32*(1+Math.floor(i()*2)))}n.strokeStyle="rgba(30,36,46,0.92)",n.lineWidth=3.5;for(let o=0;o<=s;o+=128)n.beginPath(),n.moveTo(o,0),n.lineTo(o,r),n.moveTo(0,o),n.lineTo(s,o),n.stroke();n.strokeStyle="rgba(40,46,58,0.55)",n.lineWidth=1.5;for(let o=64;o<=s;o+=128)n.beginPath(),n.moveTo(o,0),n.lineTo(o,r),n.stroke();for(let o=0;o<30;o++)n.fillStyle="rgba(120,128,140,0.85)",n.fillRect(Math.floor(i()*30)*16+4,Math.floor(i()*30)*16+4,10+Math.floor(i()*20),6+Math.floor(i()*8))}),e=wn(512,512,(n,s,r)=>{n.fillStyle="#808080",n.fillRect(0,0,s,r),n.strokeStyle="#303030",n.lineWidth=2.5;for(let o=0;o<=s;o+=128)n.beginPath(),n.moveTo(o,0),n.lineTo(o,r),n.moveTo(0,o),n.lineTo(s,o),n.stroke()},!1);return{map:t,bump:e}}function JM(){return wn(256,64,(i,t,e)=>{let n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"#2f78c0"),n.addColorStop(.25,"#8fd2ff"),n.addColorStop(.5,"#e8f8ff"),n.addColorStop(.75,"#8fd2ff"),n.addColorStop(1,"#2f78c0"),i.fillStyle=n,i.fillRect(0,0,t,e),i.fillStyle="rgba(20,60,110,0.45)";for(let s=8;s<e;s+=14)i.fillRect(0,s,t,2)})}function cr(){let i=[];return{list:i,add:(e,n,s)=>{let r=e.index?e.toNonIndexed():e;n&&r.applyMatrix4(n);for(let l of Object.keys(r.attributes))l!=="position"&&l!=="normal"&&r.deleteAttribute(l);r.attributes.normal||r.computeVertexNormals();let o=r.attributes.normal,a=new Float32Array(o.count*3);for(let l=0;l<o.count;l++){let c=1,h=o.getY(l);typeof s=="function"?c=s(h):s&&(c=s[1]+(s[0]-s[1])*Math.max(0,h)+(s[2]-s[1])*Math.max(0,-h)),a[l*3]=a[l*3+1]=a[l*3+2]=c}return r.setAttribute("color",new Ue(a,3)),i.push(r),r}}}var eg=new tn,ng=new oi;function ur(i,t){return ng.set(0,i,0),eg.setFromEuler(ng),new ce().compose(new R(0,t,0),eg,new R(1,1,1))}function ge(i,t,e,n,s,r,o,a,l,c){let h=new Re(o,a,l);h.translate(n,s,r),i.add(h,ur(t,e),c)}var Bd=new R,Od=new R,Hd=new R,KM=new R(0,1,0);function zd(i,t,e,n,s,r,o){Bd.set(...n),Od.set(...s),Hd.subVectors(Od,Bd);let a=Hd.length(),l=new Re(r,a,r),c=new tn().setFromUnitVectors(KM,Hd.normalize());l.applyMatrix4(new ce().compose(Bd.add(Od).multiplyScalar(.5),c,new R(1,1,1))),i.add(l,ur(t,e),o)}function wu(i,t,e,n,s,r,o,a,l=16){let c=new xe(o,o,a,l);c.rotateZ(Math.PI/2),c.translate(n,s,r),i.add(c,ur(t,e))}var Ni=14,Ru=287,ea=338,hi=347,An=4;function QM(i,t,e,n,s,r,o){ge(t,r,o,0,An,Gs+5.1,58,30,2),ge(e,r,o,0,An,Gs+5.3,50,24,2),ge(t,r,o,0,An,Gs+5.6,44,20,2),ge(i,r,o,0,4,288,22,30,6),ge(t,r,o,0,4,288,24,32,4.5),ge(t,r,o,0,Ni,291,14,12,6);let a=4.5,l=4,c=6,h=(ea-Ru)/c;for(let d of[-a,a])for(let x of[-l,l])ge(e,r,o,d,Ni+x,(Ru+ea)/2,1.8,1.8,ea-Ru);for(let d=0;d<=c;d++){let x=Ru+d*h;if(ge(i,r,o,0,Ni,x,2*a+1.8,2*l+1.8,1.4),ge(t,r,o,0,Ni,x,2*a-1.6,2*l-1.6,1.6),d===c)break;let g=x+h,p=d%2?1:-1;for(let m of[-a,a])zd(t,r,o,[m,Ni-l*p,x],[m,Ni+l*p,g],1.2);zd(t,r,o,[-a*p,Ni+l,x],[a*p,Ni+l,g],1.2),zd(t,r,o,[a*p,Ni-l,x],[-a*p,Ni-l,g],1.2)}let u=new xi(9.5,48,4,14);u.rotateZ(Math.PI/2),u.translate(0,An,hi),i.add(u,ur(r,o),[1.18,1.12,.9]);let f=new xi(11.2,48,3,12);f.rotateZ(Math.PI/2),f.translate(0,An,hi),s.add(f,ur(r,o)),ge(s,r,o,0,An,hi-1,25.5,31.5,16.5);for(let d of[-11,11])wu(t,r,o,d,An,hi,10.1,1.6,14);for(let d of[-21,21])wu(t,r,o,d,An,hi,10.1,2.4,14);for(let d of[-33.5,33.5])wu(t,r,o,d,An,hi,4.6,3,10);for(let d of[-35.5,35.5])wu(n,r,o,d,An,hi,3.2,1.4,10);ge(i,r,o,0,An,hi-1,22,28,14),ge(t,r,o,0,An,hi+6.2,15,12,.6),ge(n,r,o,0,An,hi+6.5,10,6,.6)}var zs=-5,ks=290;function jM(i,t,e,n,s){let r=ks,o=s+zs,a=ta([[0,0],[5.5,0],[7.8,5],[9.4,14],[9,27],[6.2,38],[2.4,46],[0,49]].map(([l,c])=>[l,r+c]),14);a.rotateX(Math.PI/2),i.add(a,ur(n,o));for(let[l,c]of[[1,6],[-1,14]]){let h=new Bn,u=[[r+1,5.5],[r+22,5.5],[r+7,5.5+c],[r+1,5.5+c]];h.moveTo(u[0][0],u[0][1]*l);for(let d=1;d<u.length;d++)h.lineTo(u[d][0],u[d][1]*l);let f=new Ii(h,{depth:2,bevelEnabled:!1});f.translate(0,0,-1),f.rotateY(-Math.PI/2),i.add(f,ur(n,o))}ge(i,n,o,0,0,r+12,36,1.8,13);for(let l of[-18,18])ge(t,n,o,l,0,r+12,1.6,2.4,13);ge(t,n,o,0,1,r+28,18.4,3.2,13),ge(t,n,o,0,0,r+27,4,18.4,9),ge(e,n,o,0,4,r+34,4.6,2.4,7)}function ag(){let i=new Ae;i.name="station";let{pts:t}=og(),e=tg(31,0,.85,.14),n=tg(57,1.7,.85,.08),s=J=>new Bt({color:16777215,map:J.map,emissive:16777215,emissiveMap:J.emissive,emissiveIntensity:1,bumpMap:J.bump,bumpScale:1.4,metalness:.22,roughness:.58,vertexColors:!0}),r=[s(e),s(n)],o=$M(),a=new Bt({color:14541285,map:o.map,bumpMap:o.bump,bumpScale:1.2,metalness:.22,roughness:.6,vertexColors:!0}),l=new Bt({color:2041134,metalness:.35,roughness:.6,vertexColors:!0}),c=new Bt({color:7700620,metalness:.3,roughness:.62,vertexColors:!0}),h=new qe({color:6734068}),u=new qe({color:724757,side:xn}),f=new qe({map:JM()}),d=[],x=(J,ft,Ot,St=0)=>{if(!ft.list.length)return null;let Ht=Qe(ft.list,!1);St&&Il(Ht,St);let jt=new Xt(Ht,Ot);return J.add(jt),jt},g=ta(t,144,8),p=new Map,m=J=>{let ft=J===0?"o":J===ci.length-1?"u":"m";if(!p.has(ft)){let Ot=g.clone(),St=Ot.attributes.normal,Ht=Km(J),jt=new Float32Array(St.count*3);for(let ht=0;ht<St.count;ht++)jt[ht*3]=jt[ht*3+1]=jt[ht*3+2]=Ht(St.getY(ht));Ot.setAttribute("color",new Ue(jt,3)),p.set(ft,Ot)}return p.get(ft)},_=Tu([[lr,2.5],[lr,-2.5],[lr+3,-4],[zr-3,-4],[zr,-2.5],[zr,2.5],[zr-3,4],[lr+3,4],[lr,2.5]]),y=Qm(-Fd,Fd,5.5,4.5,.3,.03),M=Qm(-Ud,Ud,4.5,3.5,.3,.028),S=(J,ft,Ot)=>(hr+Ot)*(1-Math.abs(J/(Ol+ft))**Au)**(1/Au),b=[];ci.forEach((J,ft)=>{let Ot=new Ae;Ot.name="ring"+ft;let St=cr(),Ht=cr(),jt=cr(),ht=cr(),Tt=cr(),Et=[ft===0?1:.2,ft===0?.75:.3,ft===ci.length-1?1:.26],Pt=Km(ft),zt=new Xt(m(ft),r[ft===1||ft===3?1:0]);zt.position.y=J,Ot.add(zt),ht.add(ta(_,64),new ce().makeTranslation(0,J-4,0),Et);for(let qt=0;qt<16;qt++){let Zt=(qt+.5)/16*Math.PI*2;ge(Ht,Zt,J-4,0,0,(lr+zr)/2,38,8.6,34),ge(St,Zt,J-4,0,0,(lr+zr)/2,34,9,30,Et)}for(let qt=0;qt<8;qt++){let Zt=qt/8*Math.PI*2,le=qt%2===0,F=ur(Zt,J),[w,H]=le?y:M;St.add(w.clone(),F,Pt),Ht.add(H.clone(),F);let q=le?5.5:4.5,Y=le?4.5:3.5,O=Gs+q,Z=Di-3,$=bi+3,K=$-Z,A=(Z+$)/2;ge(St,Zt,J,0,0,A,22,9,K,Et),ge(Ht,Zt,J,0,0,A,12,9.8,K-16),ge(ht,Zt,J,0,0,A,9,10.2,K-18,Et);for(let E=Z+16;E<$-10;E+=13)ge(St,Zt,J,0,0,E,9,10.6,2.2,Et);ge(St,Zt,J,0,0,Z+6,28,15,12,Et),ge(St,Zt,J,0,0,$-6,28,15,12,Et);for(let E of[1,-1]){let z=hr+Y;le?(ge(Ht,Zt,J,0,E*(z-2),Fi-1,44,4.2,30),ge(St,Zt,J,0,E*(z-1.3),Fi-1,38,4.2,25,Pt),ge(Ht,Zt,J,0,E*(z-.9),Fi-1,24,4.2,3)):(ge(Ht,Zt,J,0,E*(z-2),Fi-1,22,4.2,22),ge(St,Zt,J,0,E*(z-1.2),Fi-1,14,4.2,14,Pt))}if(le){for(let E of[-36,36])ge(Ht,Zt,J,E,0,O-.6,8,18,2),ge(St,Zt,J,E,0,O-.2,4.5,13,2);if(ft===0)ge(Ht,Zt,J,0,0,O-.4,34,17,2),ge(jt,Zt,J,0,0,O,27,11,2);else if(ft===5){ge(Ht,Zt,J,0,0,O-.4,34,19,2);for(let E=-6;E<=6;E+=3)ge(St,Zt,J,0,E,O,28,1.2,2)}else Nd.includes(ft)?(QM(St,Ht,ht,jt,Tt,Zt,J),jM(St,Ht,jt,Zt,J)):(ge(Ht,Zt,J,0,0,O-.4,36,24,2),ge(St,Zt,J,0,0,O,29,18,2.4),ge(Ht,Zt,J,0,0,O+.4,20,10,2.4))}else if(ge(Ht,Zt,J,0,0,O-.4,17,14,2),ge(jt,Zt,J,0,0,O,12,9,2),ft<ci.length-1){let E=-S(bi+8-Fi,q,Y)+3,z=-ig+S(bi+8-Fi,0,0)-3,at=E-z,it=(E+z)/2;ge(St,Zt,J,0,it,bi+8,13,at,11,[.6,.8,.6]);for(let yt of[-3.5,3.5])ge(Ht,Zt,J,yt,it,bi+8,1.6,at,11.6);for(let yt=.25;yt<1;yt+=.25)ge(ht,Zt,J,0,z+at*yt,bi+8,22,2.5,12)}}x(Ot,St,a,90),x(Ot,Ht,l),x(Ot,ht,c),x(Ot,Tt,u);let se=x(Ot,jt,h);if(se&&d.push(se),i.add(Ot),WM&&Nd.includes(ft)){let qt=new Xe;qt.name="ring"+ft+"_fest",b.push(qt)}else b.push(Ot)});let v=cr(),T=cr(),N=cr(),I=ci[0],U=ci[ci.length-1],X=new xe(24,24,I-U,32,1,!0);X.translate(0,(I+U)/2,0),v.add(X);for(let J=0;J<4;J++)ge(T,J/4*Math.PI*2+Math.PI/4,(I+U)/2,0,0,24,6,I-U,3);let nt=J=>[[0,J-pn],[60,J-pn],[70,J-pn+3],[76,J-pn+9],[Di,J-pn+16],[Di,J+pn-16],[76,J+pn-9],[70,J+pn-3],[60,J+pn],[0,J+pn]];for(let J=1;J<ci.length;J++){let ft=J===ci.length-1;v.add(ta(Tu(nt(ci[J])),48),null,Ot=>Ot>.97?.3:Ot<-.97?ft?1:.4:Math.abs(Ot)<.1?.38:.95)}v.add(ta(Tu([...nt(I).slice(0,5),[Di,I+26],[74,I+34],[64,I+40],[60,I+41],[56,I+47],[44,I+56],[36,I+59],[30,I+60],[24,I+62],[14,I+64],[12,I+80],[8,I+82],[0,I+82]]),56));let G=(J,ft,Ot=.9)=>{let St=new Qn(J,Ot,4,72);St.rotateX(Math.PI/2),St.translate(0,ft,0),T.add(St)};ci.forEach((J,ft)=>{G(Di,J-pn+16,1.1),ft>0&&G(Di,J+pn-16,1.1);for(let Ot=0;Ot<8;Ot++){let St=(Ot+.5)/8*Math.PI*2;for(let Ht of ft===0?[-24,16]:[-24,24])ge(T,St,J+Ht,0,0,(Ht>0,69),18,6,10);ft===0&&(ge(T,St,J+14,0,0,Di,24,14,2),ge(N,St,J+14,0,0,Di+.4,18,9,2))}});let W=new xe(1.5,2.6,50,8);W.translate(0,I+107,0),v.add(W);let tt=new cn(2.8,10,8);tt.translate(0,I+133,0),v.add(tt);for(let J of[-20,20]){let ft=new xe(1.1,1.7,44,6);ft.translate(J,I+82,0),v.add(ft);let Ot=new xe(3.4,4,4,8);Ot.translate(J,I+61,0),v.add(Ot)}for(let J=0;J<4;J++)ge(T,J/4*Math.PI*2,I+50,0,0,50,16,6,7);for(let[J,ft]of[[64,40.5],[56,47],[44,56],[36,59],[24,62],[14,64]])G(J,I+ft);v.add(ta(Tu([[0,U-100],[24,U-100],[32,U-96],[44,U-88],[56,U-76],[58,U-74],[58,U-46],[62,U-44],[70,U-42],[72,U-36],[64,U-pn],[0,U-pn]]),56));let k=new xe(59.5,59.5,24,48,1,!0);k.translate(0,U-60,0);let ot=new Xt(k,f);i.add(ot),d.push(ot);for(let J=0;J<12;J++){let ft=(J+.5)/12*Math.PI*2;ge(v,ft,U-60,0,0,60,11,30,6),ge(T,ft,U-60,0,0,60.4,13.5,28,4.6)}G(59,U-73,1.6),G(59,U-47,1.6),G(71,U-39,1.4);for(let[J,ft]of[[56,-76],[44,-88],[32,-96]])G(J,U+ft);let j=new xe(14,14,2,24);j.translate(0,U-100.5,0),v.add(j),G(14,U-101.5,1.2),G(6,U-101.5,1);for(let J=0;J<8;J++)ge(T,J/8*Math.PI*2+Math.PI/8,U-92,0,0,38,7,3,10);x(i,v,a,90),x(i,T,l);let rt=x(i,N,h);rt&&d.push(rt);let gt=[],Gt=(J,ft)=>gt.push({min:new R(...J),max:new R(...ft)}),Jt=(J,ft,Ot,St,Ht,jt)=>{let ht=1/0,Tt=-1/0,Et=1/0,Pt=-1/0;for(let zt=0;zt<=4;zt++){let se=J+(ft-J)*zt/4;for(let qt of[Ot,St]){let Zt=Math.sin(se)*qt,le=Math.cos(se)*qt;ht=Math.min(ht,Zt),Tt=Math.max(Tt,Zt),Et=Math.min(Et,le),Pt=Math.max(Pt,le)}}Gt([ht,Ht,Et],[Tt,jt,Pt])},ut=Math.PI*2;for(let J of ci){for(let ft=0;ft<32;ft++)Jt(ft/32*ut,(ft+1)/32*ut,bi,Gs,J-hr,J+hr);for(let ft=0;ft<8;ft++){let Ot=ft/8*ut,St=ft%2?Ud:Fd,Ht=ft%2?4.5:5.5,jt=ft%2?2:1;for(let ht=0;ht<3;ht++)for(let Tt=0;Tt<jt;Tt++){let Et=bi-Ht+(Gs-bi+2*Ht)*Tt/jt,Pt=bi-Ht+(Gs-bi+2*Ht)*(Tt+1)/jt;Jt(Ot-St+2*St*ht/3,Ot-St+2*St*(ht+1)/3,Et,Pt,J-hr-Ht+1,J+hr+Ht-1)}for(let ht=0;ht<3;ht++){let Tt=Di+(bi-Di)*ht/3,Et=Di+(bi-Di)*(ht+1)/3,Pt=12/((Tt+Et)/2);Jt(Ot-Pt,Ot+Pt,Tt,Et,J-6,J+6)}}for(let ft=0;ft<16;ft++)Jt(ft/16*ut,(ft+1)/16*ut,lr,zr,J-9,J+1);Gt([-72,J-pn,-32],[72,J+pn,32]),Gt([-32,J-pn,-72],[32,J+pn,72]),Gt([-56,J-pn,-56],[56,J+pn,56])}let Dt=(J,ft,Ot,St,Ht,jt,ht,Tt)=>{let Et=Math.round(Math.sin(J)),Pt=Math.round(Math.cos(J)),zt=[Ot*Pt+ht*Et,St*Pt+ht*Et,Ot*Pt+Tt*Et,St*Pt+Tt*Et],se=[-Ot*Et+ht*Pt,-St*Et+ht*Pt,-Ot*Et+Tt*Pt,-St*Et+Tt*Pt];Gt([Math.min(...zt),ft+Ht,Math.min(...se)],[Math.max(...zt),ft+jt,Math.max(...se)])};for(let J of Nd){let ft=ci[J];for(let Ot=0;Ot<8;Ot+=2){let St=Ot/8*ut;Dt(St,ft,-12,12,-12,20,Gs+4,292),Dt(St,ft,-5.5,5.5,Ni-5,Ni+5,292,ea),Dt(St,ft,-25,25,An-9.5,An+9.5,ea,hi+9.5);for(let Ht of[-1,1])Dt(St,ft,Ht>0?25:-36.5,Ht>0?36.5:-25,An-6.5,An+6.5,hi-6.5,hi+6.5);Dt(St,ft,-11,11,An-14,An+14,ea,hi+7),Dt(St,ft,-9.4,9.4,zs-9.4,zs+9.4,ks,ks+30),Dt(St,ft,-6.5,6.5,zs-6.5,zs+6.5,ks+30,ks+46),Dt(St,ft,-18.8,18.8,zs-1.4,zs+1.4,ks+5.5,ks+18.5),Dt(St,ft,-1.2,1.2,zs-19.5,zs-9.4,ks+1,ks+16)}}Gt([-22,U,-22],[22,I,22]),Gt([-60,I+pn,-60],[60,I+47,60]),Gt([-36,I+47,-36],[36,I+64,36]),Gt([-10,I+64,-10],[10,I+82,10]),Gt([-58,U-76,-58],[58,U-pn,58]),Gt([-34,U-100,-34],[34,U-76,34]);let It=0,Mt=new R;return i.updateMatrixWorld(!0),i.traverse(J=>{if(!J.isMesh)return;let ft=J.geometry.attributes.position;for(let Ot=0;Ot<ft.count;Ot++)Mt.fromBufferAttribute(ft,Ot).applyMatrix4(J.matrixWorld),It=Math.max(It,Mt.lengthSq())}),i.userData.rotors=b,i.userData.colliders=gt,i.userData.hangar={min:new R,max:new R},i.userData.radius=Math.ceil(Math.sqrt(It))+2,i.userData.lights=d,i}var Cu=class{constructor(t,e=4e3){this.max=e,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.base=new Float32Array(e*3),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.next=0;let n=new fe;n.setAttribute("position",new Ue(this.pos,3)),n.setAttribute("color",new Ue(this.col,3)),this.geo=n;let s=new br({size:2.2,map:Jo(),vertexColors:!0,transparent:!0,blending:_n,depthWrite:!1,sizeAttenuation:!0});this.points=new Ro(n,s),this.points.frustumCulled=!1,t.add(this.points);for(let r=0;r<e;r++)this.pos[r*3+1]=-1e6;this.flashes=[],this.scene=t,this.ringGeo=new Pi(.85,1,40)}emit(t,e,n,s){let r=this.next;this.next=(this.next+1)%this.max,this.pos[r*3]=t.x,this.pos[r*3+1]=t.y,this.pos[r*3+2]=t.z,this.vel[r*3]=e.x,this.vel[r*3+1]=e.y,this.vel[r*3+2]=e.z,this.base[r*3]=n.r,this.base[r*3+1]=n.g,this.base[r*3+2]=n.b,this.life[r]=s,this.maxLife[r]=s}explosion(t,e=1,n="fire"){let s=Math.floor(60*e+20),r=new ue,o=new R;for(let a=0;a<s;a++)o.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize(),o.multiplyScalar((10+Math.random()*40)*Math.sqrt(e)),n==="fire"?r.setHSL(.03+Math.random()*.1,1,.5+Math.random()*.3):n==="blue"?r.setHSL(.55+Math.random()*.05,1,.6):r.setHSL(0,0,.8),this.emit(t,o,r,.6+Math.random()*.9*Math.sqrt(e));for(let a=0;a<s/2;a++)o.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize(),o.multiplyScalar((50+Math.random()*80)*Math.sqrt(e)),r.setRGB(1,.9,.6),this.emit(t,o,r,.3+Math.random()*.4);this.flash(t,e)}sparks(t,e=16764006,n=10){let s=new ue(e),r=new R;for(let o=0;o<n;o++)r.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize().multiplyScalar(20+Math.random()*40),this.emit(t,r,s,.2+Math.random()*.3)}trail(t,e,n=.5){lg.set(e),cg.set((Math.random()-.5)*2,(Math.random()-.5)*2,(Math.random()-.5)*2),this.emit(t,cg,lg,n)}flash(t,e){let n=new Ks(new Rs({map:Jo(),color:16765072,blending:_n,depthWrite:!1,transparent:!0}));n.position.copy(t),n.scale.setScalar(10*e),this.scene.add(n);let s=new Xt(this.ringGeo,new qe({color:16756848,transparent:!0,blending:_n,depthWrite:!1,side:sn}));s.position.copy(t),s.lookAt(t.x+Math.random()-.5,t.y+1,t.z+Math.random()-.5),this.scene.add(s),this.flashes.push({s:n,ring:s,t:0,dur:.5+e*.25,size:e})}update(t){for(let e=0;e<this.max;e++){if(this.life[e]<=0)continue;this.life[e]-=t;let n=e*3;if(this.life[e]<=0){this.pos[n+1]=-1e6,this.col[n]=this.col[n+1]=this.col[n+2]=0;continue}let s=1-1.2*t;this.vel[n]*=s,this.vel[n+1]*=s,this.vel[n+2]*=s,this.pos[n]+=this.vel[n]*t,this.pos[n+1]+=this.vel[n+1]*t,this.pos[n+2]+=this.vel[n+2]*t;let r=this.life[e]/this.maxLife[e];this.col[n]=this.base[n]*r,this.col[n+1]=this.base[n+1]*r,this.col[n+2]=this.base[n+2]*r}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0;for(let e=this.flashes.length-1;e>=0;e--){let n=this.flashes[e];n.t+=t;let s=n.t/n.dur;if(s>=1){this.scene.remove(n.s),this.scene.remove(n.ring),n.s.material.dispose(),n.ring.material.dispose(),this.flashes.splice(e,1);continue}n.s.material.opacity=1-s,n.s.scale.setScalar(10*n.size*(1+s)),n.ring.scale.setScalar(4+s*30*n.size),n.ring.material.opacity=(1-s)*.8}}},lg=new ue,cg=new R,kr=class{constructor(t,e,n=300){this.items=[];let s=new xe(.18,.18,7,5);s.rotateX(Math.PI/2);let r=new xe(.07,.07,6,4);r.rotateX(Math.PI/2);let o=new qe({color:e,transparent:!0,blending:_n,depthWrite:!1}),a=new qe({color:16777215});for(let l=0;l<n;l++){let c=new Xt(s,o);c.add(new Xt(r,a)),c.visible=!1,t.add(c),this.items.push({mesh:c,vel:new R,prev:new R,life:0,damage:0,active:!1,owner:null})}this.next=0}fire(t,e,n,s,r,o,a){let l=this.items[this.next];return this.next=(this.next+1)%this.items.length,l.active=!0,l.life=s,l.damage=r,l.owner=o,l.vel.copy(e).multiplyScalar(n),a&&l.vel.add(a),l.mesh.position.copy(t),l.prev.copy(t),l.mesh.visible=!0,hg.setFromUnitVectors(tS,e),l.mesh.quaternion.copy(hg),l}kill(t){t.active=!1,t.mesh.visible=!1}update(t){for(let e of this.items)if(e.active){if(e.life-=t,e.life<=0){this.kill(e);continue}e.prev.copy(e.mesh.position),e.mesh.position.addScaledVector(e.vel,t)}}clear(){for(let t of this.items)this.kill(t)}},hg=new tn,tS=new R(0,0,-1),eS=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 p = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * p;
  }
`,nS=`
  varying vec3 vDir;
  float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float noise(vec3 x) {
    vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  float fbm(vec3 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 6; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; } return v; }
  void main() {
    vec3 d = normalize(vDir);
    // Milchstra\xDFen-Band
    float bd = dot(d, normalize(vec3(0.25, 1.0, 0.35))) * 3.2;
    float band = exp(-bd * bd);
    float n1 = fbm(d * 2.2 + vec3(3.1, 0.0, 1.7));
    float n2 = fbm(d * 4.5 + vec3(n1 * 2.0));
    float dust = smoothstep(0.45, 0.75, fbm(d * 7.0 + 11.0));
    vec3 col = vec3(0.004, 0.006, 0.016);
    vec3 neb1 = vec3(0.16, 0.06, 0.30);   // violett
    vec3 neb2 = vec3(0.04, 0.14, 0.30);   // blau
    vec3 neb3 = vec3(0.30, 0.08, 0.10);   // r\xF6tlich
    float m1 = smoothstep(0.5, 0.9, n2) * (0.2 + band * 0.8) * 0.6;
    float m2 = smoothstep(0.58, 0.92, n1) * 0.5;
    col += neb2 * m1 + neb1 * m2 * (0.4 + band * 0.6);
    col += neb3 * smoothstep(0.66, 0.95, fbm(d * 3.0 + 5.0)) * 0.45;
    col += vec3(0.07, 0.065, 0.085) * band * (0.3 + 0.7 * n2);
    col *= 1.0 - dust * 0.55 * band;
    gl_FragColor = vec4(col, 1.0);
  }
`;function kd(i,t,e,n,s){let r=new Float32Array(i*3),o=new Float32Array(i*3),a=new ue,l=new R,c=new R(.25,1,.35).normalize();for(let f=0;f<i;f++){do l.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1);while(l.lengthSq()>1||l.lengthSq()<.01);l.normalize(),Math.random()<.45&&l.addScaledVector(c,-l.dot(c)*.85).normalize(),l.multiplyScalar(t),r.set([l.x,l.y,l.z],f*3);let d=Math.random();a.setHSL(d<.6?.6:d<.85?.1:0,.25+Math.random()*.45,.65+Math.random()*.3);let x=n+Math.random()*(s-n);o.set([a.r*x,a.g*x,a.b*x],f*3)}let h=new fe;h.setAttribute("position",new Ue(r,3)),h.setAttribute("color",new Ue(o,3));let u=new Ro(h,new br({size:e,sizeAttenuation:!1,vertexColors:!0,depthWrite:!1,fog:!1,map:Jo(),transparent:!0,blending:_n}));return u.renderOrder=-9,u}var Iu=new R(5e3,2400,-4e3);function fg(i){let t=new Ae,e=new Xt(new cn(9500,48,32),new dn({vertexShader:eS,fragmentShader:nS,side:xn,depthWrite:!1,fog:!1}));e.renderOrder=-10,t.add(e),t.add(kd(9e3,9e3,2.2,.25,.7)),t.add(kd(2200,9e3,3.6,.5,1)),t.add(kd(160,9e3,7.5,.8,1.4));let n=ug(16773328,1400);n.position.copy(Iu),t.add(n);let s=ug(16777215,380);s.position.copy(n.position),t.add(s),i.add(t);let r=new nl(10139880,3153960,.7);i.add(r);let o=new Lo(16773853,2.3);o.position.copy(Iu),i.add(o);let a=new Lo(7312592,.75);a.position.set(0,-1,0),i.add(a);let l=new rl(3158080,.4);return i.add(l),t}function ug(i,t){let e=new Ks(new Rs({map:Jo(),color:i,transparent:!0,blending:_n,depthWrite:!1,fog:!1}));return e.scale.setScalar(t),e}var Pu=class{constructor(t,e=700,n=220){this.count=e,this.range=n,this.pts=new Float32Array(e*3),this.pos=new Float32Array(e*6),this.col=new Float32Array(e*6);let s=new fe;s.setAttribute("position",new Ue(this.pos,3)),s.setAttribute("color",new Ue(this.col,3)),this.geo=s,this.mat=new wo({vertexColors:!0,transparent:!0,opacity:0,blending:_n,depthWrite:!1}),this.lines=new ka(s,this.mat),this.lines.frustumCulled=!1,t.add(this.lines),this.initialized=!1}respawn(t,e,n,s){let r=this.range,o,a,l;do o=Math.random()*2-1,a=Math.random()*2-1,l=Math.random()*2-1;while(o*o+a*a+l*l>1);let c=iS.set(o*r,a*r,l*r).add(e);s&&c.addScaledVector(n,r*(.6+Math.random()*.5)),this.pts[t*3]=c.x,this.pts[t*3+1]=c.y,this.pts[t*3+2]=c.z}update(t,e,n){let s=sS.copy(e).normalize(),r=e.length();if(!this.initialized){for(let c=0;c<this.count;c++)this.respawn(c,t,s,!1);this.initialized=!0}let o=this.range*this.range,a=.02+r*(.012+n*.09),l=Math.min(1,r/150)*.1+n*.9;this.mat.opacity=l,this.lines.visible=l>.01;for(let c=0;c<this.count;c++){let h=c*3,u=this.pts[h]-t.x,f=this.pts[h+1]-t.y,d=this.pts[h+2]-t.z;u*u+f*f+d*d>o&&this.respawn(c,t,s,r>1);let x=this.pts[h],g=this.pts[h+1],p=this.pts[h+2],m=c*6;this.pos[m]=x,this.pos[m+1]=g,this.pos[m+2]=p,this.pos[m+3]=x-e.x*a,this.pos[m+4]=g-e.y*a,this.pos[m+5]=p-e.z*a;let _=.5+c*37%50/100;this.col[m]=.75*_,this.col[m+1]=.85*_,this.col[m+2]=1*_,this.col[m+3]=0,this.col[m+4]=0,this.col[m+5]=0}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0}hide(){this.lines.visible=!1}},iS=new R,sS=new R,dg={uniforms:{tDiffuse:{value:null},strength:{value:0},center:{value:new bt(.5,.5)}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,fragmentShader:`
    uniform sampler2D tDiffuse; uniform float strength; uniform vec2 center; varying vec2 vUv;
    void main() {
      vec2 d = vUv - center;
      float r = length(d);
      float amt = strength * smoothstep(0.08, 0.6, r);
      vec4 acc = vec4(0.0); float tot = 0.0;
      for (int i = 0; i < 16; i++) {
        float t = float(i) / 15.0;
        float w = 1.0 - t * 0.6;
        acc += texture2D(tDiffuse, vUv - d * t * amt) * w;
        tot += w;
      }
      gl_FragColor = acc / tot;
    }
  `};var Lu={hull:"#e8eaec",hull2:"#cfd4d9",panel:"rgba(70,78,88,0.55)",panelLight:"rgba(255,255,255,0.55)",nose:"#6a7179",noseDark:"#4a5058",accent:"#ec8a2e",blue:"#5f87a3",blueDark:"#4b6d86",dark:"#41464d",darker:"#272b30",metal:"#9097a0",edge:"#aab1b9",engRear:"#555b63",lip:"#8fb6d6",glowCol:"#7cc8f0",glowEm:"#1d6fb8",flame:5618687,glass:2305075,glassEm:263687,frame:10331307,dash:"#ff7c1a",seatLight:"#ffb040"},_g={leader:Lu,wing:{...Lu,accent:"#d8402a"},grau:{...Lu,hull:"#e1e4e7",hull2:"#ccd1d6",nose:"#c3c8cd",noseDark:"#9ba2a9",accent:"#8ea6be",blue:"#93a9c0",blueDark:"#7a91a9",engRear:"#80878f",lip:"#a9b8c6"},enemy:{...Lu,hull:"#5c6169",hull2:"#4c5158",panel:"rgba(20,22,26,0.6)",panelLight:"rgba(255,255,255,0.12)",nose:"#2c2f35",noseDark:"#1f2226",accent:"#d02a2a",blue:"#8a2a30",blueDark:"#6a2025",dark:"#24272c",darker:"#16181b",metal:"#4f545c",edge:"#454a52",engRear:"#33373d",lip:"#a04040",glowCol:"#ffb0a0",glowEm:"#ff5a40",flame:16726562,glass:3804172,glassEm:3147270,frame:4869975,seatLight:"#ff4030",dash:"#ff4030"}},rS=.32,pg=.015,mg={x:.8,y:.12},Yd=.45,ui={x:1.58,y:.55},ds={x:6,y:.22},oS=-2.47,ra=5.88,vg={upper:{le:[[0,1.45],[ra,2.22]],te:[[0,4.95],[ra,3.36]]},lower:{le:[[0,1.55],[ra,1.02]],te:[[0,4.9],[ra,3.32]]}},fr=(i,t)=>{let e=0;for(;e<i.length-2&&t>i[e+1][0];)e++;let[n,s]=i[e],[r,o]=i[e+1];return s+(o-s)*(t-n)/(r-n)},Mg=i=>.19-.05*i/ra,Sg=-.105,aS=.48,lS=i=>Sg+2*Mg(i),bg=i=>[[1.45,fr(i.le,1.45)+.1,fr(i.te,1.45)-.08,.6],[3.05,fr(i.le,3.05)+.2,fr(i.te,3.05)-.06,lS(3.05)+.03]],na=[[-6.62,.27,0,.03,.14,.07,.235,.05,.16,-.05,.05,.075],[-6.42,.39,0,.05,.21,.16,.35,.11,.25,-.15,.07,.165],[-5.7,.55,0,.07,.3,.3,.495,.2,.34,-.31,.09,.3],[-4.75,.685,0,.09,.35,.44,.62,.29,.42,-.46,.11,.44],[-3.5,.79,0,.1,.37,.56,.69,.37,.46,-.53,.12,.56],[-2.2,.89,0,.11,.47,.7,.79,.45,.55,-.58,.15,.7],[-1.26,.99,0,.12,.67,.735,.9,.5,.61,-.62,.3,.735],[-1.18,.995,0,.12,.67,.735,.905,.5,.61,-.625,.5,.46],[.4,1.12,0,.14,.67,.76,1.03,.52,.68,-.72,.5,.46],[.48,1.12,0,.15,.58,.86,1.03,.53,.68,-.73,.3,.88],[1.25,1.12,0,.2,.58,1.02,1.02,.62,.68,-.98,.42,1.1],[4.45,1.12,0,.2,.58,1,1.02,.6,.68,-.96,.42,1.08],[5.05,.95,0,.16,.5,.84,.86,.52,.56,-.8,.36,.9]],Vs=(i,t)=>{for(let e=0;e<na.length-1;e++){let n=na[e],s=na[e+1];if(i<=s[0]){let r=Math.max(0,(i-n[0])/(s[0]-n[0]));return n[t]+(s[t]-n[t])*r}}return na[na.length-1][t]},Gd=[{z:-2.05,b:.3,by:.715,s:[.2,.76],t:[.07,.775]},{z:-1.25,b:.665,by:.73,s:[.575,.97],t:[.31,1.08]},{z:-.3,b:.69,by:.735,s:[.605,1.03],t:[.37,1.15]},{z:.62,b:.66,by:.76,s:[.575,1.01],t:[.35,1.12]},{z:.92,b:.52,by:.88,s:[.455,.98],t:[.27,1.03]}],Eg=[[1.36,.5,"intake"],[1.2,.61,"lip"],[1.18,.65,"lip2"],[1.27,.66,"band"],[1.9,.66,"white"],[3.4,.65,"white2"],[3.58,.53,"step"],[3.6,.5,"rear"],[5.16,.5,"blue"],[5.32,.5,null]],Tg=[[5.3,.46,"collar"],[5.3,.585,"nozzle"],[5.9,.55,"rim"],[5.9,.43,"inner"],[5.8,.42,null]],wg=[[-1.97,0,"metal"],[-1.97,.042,"metal"],[.3,.046,"dark"],[.3,.082,"collar"],[.52,.082,"dark"],[.52,.066,"dark"],[.95,.066,"glow"],[1.7,.066,"dark"],[1.7,.125,"cone"],[1.84,.21,"rib"],[2.12,.21,"white2"],[2.18,.26,"white"],[3.32,.26,"white2"],[3.4,.22,"white"],[3.95,.22,"ring"],[4,.245,"white"],[4.1,.245,"cap"],[4.34,.19,"dark"],[4.36,0,null]],Rg=i=>{let t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+Math.hypot(i[e][0]-i[e-1][0],i[e][1]-i[e-1][1]));return t.map(e=>e/t[t.length-1])},Ag={W:2048,H:1536,S:160},Zd=["hull","hull2","dark","darker","metal","nose","edge","blue"],Vd=i=>[916+Zd.indexOf(i)*40,1166],Vr={W:2048,H:1536,SW:94},ia=.98,sa={upper:{out:4,in:388},lower:{out:772,in:1156}},gg=(i,t,e)=>[16+t*Vr.SW,i+(e-ia)*Vr.SW],Cg={x:760,y:0,w:400,h:1024},Ig={x:1170,y:0,w:108,h:400},Pg={x:1290,y:0,w:256,h:1024},Lg={cx:1720,cy:140,r:120},Dg={cx:1720,cy:410,r:120},Ui={x:1580,y:700,S:120},$d=["hull","hull2","dark","darker","metal","edge"],Wd=i=>[1616+$d.indexOf(i)*40,620],Lt=(i,t,e,n,s,r)=>{i.fillStyle=t,i.fillRect(e,n,s,r)},Sn=(i,t,e)=>{i.fillStyle=t,i.beginPath(),e.forEach(([n,s],r)=>r?i.lineTo(n,s):i.moveTo(n,s)),i.closePath(),i.fill()},pe=(i,t,e,n,s=!1)=>{i.strokeStyle=t,i.lineWidth=e,i.beginPath(),n.forEach(([r,o],a)=>a?i.lineTo(r,o):i.moveTo(r,o)),s&&i.closePath(),i.stroke()},ni=(i,t,e,n,s,r,o)=>{i.strokeStyle=t,i.lineWidth=e,i.strokeRect(n,s,r,o)},Gr=(i,t,e,n,s,r=0)=>{i.beginPath(),i.arc(e,n,s,0,Math.PI*2),r?(i.strokeStyle=t,i.lineWidth=r,i.stroke()):(i.fillStyle=t,i.fill())},es=(i,t,e,n=0)=>Array.from({length:6},(s,r)=>[i+e*Math.cos(n+r*Math.PI/3),t+e*Math.sin(n+r*Math.PI/3)]);function oa(i,t,e,n,s,r,o,a){for(let l=0;l<o;l++){i.fillStyle=t()<.5?"rgba(0,0,0,0.035)":"rgba(255,255,255,0.05)";let c=a*(.3+t()),h=a*(.2+t()*.6);i.fillRect(e+t()*s,n+t()*r,c,h)}}function zl(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function kl(i,t=!0){let e=new Un(i);return t&&(e.colorSpace=Ke),e.anisotropy=8,e}function cS(i){let{W:t,H:e,S:n}=Ag,s=zl(t,e),r=s.getContext("2d"),o=on(11);Lt(r,i.hull,0,0,t,e),Zd.forEach(g=>Lt(r,i[g],900+Zd.indexOf(g)*40,1150,32,32));let a=.013,l="rgba(52,58,66,0.75)",c=(g,p,m)=>r.setTransform(n,0,0,m?-n:n,g,p),h=(g,p,m,_)=>{r.save(),r.beginPath(),r.rect(g,p,m,_),r.clip()},u=(g,p,m=40)=>Array.from({length:m+1},(_,y)=>g+(p-g)*y/m),f=(g,p,m,_,y=l,M=.016)=>pe(r,y,M,u(m,_).map(S=>[S,p*Vs(S,g)]));h(0,0,t,384),c(6.7*n,192,!1),oa(r,o,-6.7,-1.2,11.8,2.4,320,.25),Lt(r,i.hull2,-4.7,-.2,2.45,.4);for(let g of[1,-1]){pe(r,i.panel,a,[[-4.7,g*.2],[-2.25,g*.2]]),pe(r,i.panel,a,[[-4.7,g*.36],[-2.25,g*.5],[-1.3,g*.62]]),Sn(r,i.blue,u(-3.9,-1.35,12).map(m=>[m,g*(Vs(m,4)-.02)]).concat(u(-1.35,-3.9,12).map(m=>[m,g*(Vs(m,4)-.13)])));let p=(m,_)=>g*(Vs(m,4)+(Vs(m,6)-Vs(m,4))*_);Sn(r,i.blue,u(-4.5,-2.4,12).map(m=>[m,p(m,.22)]).concat(u(-2.4,-4.5,12).map(m=>[m,p(m,.62)]))),pe(r,i.blueDark,a,u(-4.5,-2.4,12).map(m=>[m,p(m,.62)]));for(let[m,_]of[[.55,.65],[1.25,1.2],[2.5,1],[3.55,.88]])ni(r,i.panel,a,m,g*.6,_,g*.4);Lt(r,i.accent,1.45,g*.66,.42,g*.1),Lt(r,i.panel,2.7,g*.7,.3,g*.07),Lt(r,i.hull2,4.45,g*.58,.6,g*.5),f(4,g,-4.9,5.05),f(6,g,-4.9,5.05)}for(let g of[-3.6,-2.9])pe(r,i.panel,a,[[g,-.36],[g,.36]]);Sn(r,i.nose,[[-6.8,-1.2],[-4.92,-1.2],[-4.74,-.42],[-4.74,.42],[-4.92,1.2],[-6.8,1.2]]),pe(r,i.noseDark,.03,[[-4.92,-1.2],[-4.74,-.42],[-4.74,.42],[-4.92,1.2]]);for(let g of[1,-1])pe(r,i.noseDark,a,[[-4.76,g*.3],[-6.6,g*.1]]);Lt(r,i.noseDark,-5.95,-.15,.78,.3),Lt(r,"#7d858e",-5.88,-.09,.62,.18),Lt(r,i.noseDark,-5.8,-.05,.22,.1),Lt(r,i.accent,-4.5,-.16,.46,.32),ni(r,"rgba(120,60,10,0.5)",a,-4.5,-.16,.46,.32),Lt(r,i.blue,-2.45,-.11,.3,.22),Lt(r,i.panel,-3.3,-.04,.12,.08),Lt(r,i.darker,-1.25,-.6,1.75,1.2),Lt(r,"#3a3f46",-.2,-.22,.6,.44),Lt(r,"#4a5058",-.15,-.16,.45,.32),Lt(r,"#30343a",.3,-.18,.12,.36),Lt(r,"#2f3338",-1.18,-.46,.3,.92);for(let g=0;g<9;g++)Lt(r,g%3?i.seatLight:"#60c0ff",-1.12+g%3*.08,-.38+Math.floor(g/3)*.3,.05,.1);for(let g of[1,-1]){Lt(r,"#30343a",-.85,g*.3,.85,g*.17);for(let p=0;p<5;p++)Lt(r,p%2?i.seatLight:"#d0d8e0",-.8+p*.16,g*.36,.06,g*.05)}Lt(r,i.metal,.5,-.6,4.6,1.2),Lt(r,i.dark,.62,-.4,4.4,.8),ni(r,i.darker,.02,.62,-.4,4.4,.8);for(let g of[1,-1]){pe(r,"#7a828b",.03,[[.7,g*.33],[4.95,g*.33]]);for(let p of[1.75,3,3.6,4.15])Lt(r,i.darker,p,g*.08,.3,g*.18);for(let p=0;p<6;p++)Lt(r,"#5a6068",.64+p*.075,g*.12,.045,g*.16)}Lt(r,"#5a6068",3.2,-.14,.5,.28);for(let g=0;g<4;g++)Lt(r,i.darker,3.95+g*.24,-.22,.15,.44);pe(r,i.darker,.02,[[.7,0],[1.3,0]]),pe(r,i.darker,.02,[[3.1,0],[3.8,0]]),pe(r,i.panel,a,[[4.45,-1.2],[4.45,1.2]]),r.restore(),h(0,384,t,384),r.setTransform(1,0,0,1,0,0),Lt(r,i.hull2,0,384,t,384),c(6.7*n,576,!1),oa(r,o,-6.7,-1.2,11.8,2.4,320,.25),Lt(r,i.hull,-4.6,-.27,9.6,.54),Sn(r,i.nose,[[-6.8,-1.2],[-4.92,-1.2],[-4.72,-.4],[-4.72,.4],[-4.92,1.2],[-6.8,1.2]]),pe(r,i.noseDark,.03,[[-4.92,-1.2],[-4.72,-.4],[-4.72,.4],[-4.92,1.2]]);for(let g of[1,-1])pe(r,i.noseDark,a,[[-4.74,g*.3],[-6.6,g*.1]]);Lt(r,i.noseDark,-5.6,-.05,.4,.1);for(let g of[1,-1])pe(r,i.panel,a,[[-4.6,g*.27],[5,g*.27]]),Lt(r,i.darker,-3.7,g*.4,3.4,g*.06),pe(r,i.panelLight,.01,[[-3.7,g*.39],[-.3,g*.39]]),r.fillStyle=i.dark,r.beginPath(),r.roundRect(4.4,g>0?.08:-.3,.45,.22,.06),r.fill(),r.strokeStyle=i.panel,r.lineWidth=a,r.beginPath(),r.roundRect(1.9,g>0?.05:-.3,1.4,.25,.08),r.stroke(),ni(r,i.panel,a,.55,g*.3,1.2,g*.32),Lt(r,i.panel,2.3,g*.5,.3,g*.06),f(8,g,-4.6,5.05);for(let g of[-3,-1,.5,1.6,3.5,4.4])pe(r,i.panel,a,[[g,-.62],[g,.62]]);ni(r,i.panel,a,-3.7,-.13,1.1,.26),ni(r,i.panel,a,-3.62,-.08,.94,.16),ni(r,i.panel,a,-1.7,-.1,.35,.2),pe(r,i.panel,a,[[1.6,0],[4.4,0]]),Lt(r,i.darker,-2.25,-.09,.42,.18),Lt(r,i.dark,-1.75,-.08,.22,.16),r.restore(),h(0,768,t,352),c(6.7*n,768+1.2*n,!0),Lt(r,i.hull2,-6.75,-.12,12,-.9),oa(r,o,-6.7,-1,11.8,2.2,260,.25),Sn(r,i.nose,[[-6.8,1.2],[-5,1.2],[-5,.42],[-4.58,-.55],[-4.52,-1],[-6.8,-1]]),pe(r,i.noseDark,.025,[[-5,.42],[-4.58,-.55]]),pe(r,i.noseDark,a,[[-6.6,0],[-4.8,0]]),Lt(r,i.noseDark,-5.6,-.2,.35,.06);let d=g=>Vs(g,7);Sn(r,i.accent,[[-4.98,d(-4.98)-.03],[-3.9,d(-3.9)-.03],[-3.9,d(-3.9)-.09],[-4.98,d(-4.98)-.09]]),Lt(r,i.blue,-4.88,0,.78,.2),Lt(r,i.blue,-3.4,.02,1.9,.24),Lt(r,i.blueDark,-3.4,.23,1.9,.03),Lt(r,i.accent,-4.55,-.14,.42,-.06),Lt(r,i.accent,-.22,.05,.5,.38),Lt(r,i.accent,-.22,-.08,.5,-.18),Lt(r,i.accent,.62,d(.62)-.12,.3,.08),pe(r,i.panel,a,[[-4.6,.28],[-1.3,.46]]),ni(r,i.panel,a,-1.3,.18,.95,.24),Lt(r,i.panel,-1,.26,.1,.05),Lt(r,i.panel,-.85,.26,.1,.05),r.fillStyle=i.darker,r.beginPath(),r.roundRect(-3.4,-.35,1.85,.12,.06),r.fill(),Gr(r,"#6a7079",-1.82,-.29,.04),Gr(r,"#6a7079",-1.7,-.29,.04);for(let g of[-3.6,-1.45,-.28,.48,1.2])pe(r,i.panel,a,[[g,-1],[g,1.2]]);pe(r,i.panel,a,[[-4.8,0],[5.05,0]]),pe(r,i.panel,a,[[-4.8,-.12],[5.05,-.12]]),Lt(r,i.edge,1.2,-.66,3.85,1.32),Lt(r,i.metal,1.3,-.42,3.65,.84);for(let g=0;g<9;g++)Lt(r,i.dark,1.45+g*.39,-.3,.22,.6);pe(r,i.darker,.02,[[1.2,.62],[5.05,.62]]),pe(r,i.darker,.02,[[1.2,-.62],[5.05,-.62]]),Lt(r,"#7a828b",1.3,-.04,3.65,.08),Lt(r,i.hull2,4.45,-.9,.6,2.1);for(let g of[1,-1])pe(r,l,.016,u(-4.9,5.05).map(p=>[p,g*Vs(p,3)]));pe(r,l,.016,u(-4.9,5.05).map(g=>[g,d(g)])),pe(r,i.darker,.02,[[-1.26,.735],[.48,.76]]),r.restore(),h(0,1136,384,352),c(192,1136+1.2*n,!0),Lt(r,i.noseDark,-1.2,-1,2.4,2.2),pe(r,i.darker,a,[[-.3,0],[.3,0]]),r.restore(),h(400,1136,384,352),c(592,1136+1.2*n,!0),Lt(r,i.edge,-1.2,-1,2.4,2.2),pe(r,l,.02,es(0,.06,.86),!0);let x=.06;Sn(r,i.dark,es(0,x,.74));for(let g=0;g<72;g++){let p=g/72*Math.PI*2;pe(r,g%2?i.darker:"#5a6068",.018,[[Math.cos(p)*.38,x+Math.sin(p)*.38],[Math.cos(p)*.66,x+Math.sin(p)*.66]])}return pe(r,"#6a7079",.022,es(0,x,.67),!0),Sn(r,"#3a3f46",es(0,x,.38)),pe(r,"#6a7079",.02,es(0,x,.38),!0),Sn(r,"#2c3035",es(0,x,.26)),pe(r,"#5a6068",.015,es(0,x,.26),!0),Sn(r,i.darker,es(0,x,.14)),Lt(r,i.edge,-.22,.7,.44,.12),Lt(r,i.dark,-.3,-.66,.6,.06),r.restore(),kl(s)}function hS(i){let{W:t,H:e,SW:n}=Vr,s=zl(t,e),r=zl(t,e),o=s.getContext("2d"),a=r.getContext("2d"),l=on(23);Lt(o,i.hull,0,0,t,e),Lt(a,"#000",0,0,t,e),$d.forEach(y=>Lt(o,i[y],1600+$d.indexOf(y)*40,604,32,32));let c=.014,h="rgba(52,58,66,0.75)",u=6.1,f=y=>o.setTransform(Vr.SW,0,0,Vr.SW,16,y-ia*Vr.SW),d=(y,M)=>{o.save(),o.beginPath(),o.rect(0,y-4,760,384),o.clip(),Lt(o,M,0,y-4,760,384)};for(let y of["upper","lower"]){let M=vg[y],S=W=>fr(M.le,W),b=W=>fr(M.te,W),T=bg(M)[0][1]+.32;d(sa[y].out,i.hull),f(sa[y].out),oa(o,l,0,ia,u,4,240,.25),Lt(o,i.hull2,0,ia,1.45,4),Sn(o,i.edge,[[0,S(0)-.05],[u,S(u)-.05],[u,S(u)+.2],[0,S(0)+.2]]),pe(o,i.panel,c,[[0,S(0)+.2],[u,S(u)+.2]]),Sn(o,i.hull2,[[0,b(0)-.16],[u,b(u)-.16],[u,b(u)+.05],[0,b(0)+.05]]),pe(o,i.panel,c,[[0,b(0)-.16],[u,b(u)-.16]]);let N=b(2.2)-.86,I=b(3)-.1,U=T+.35;Sn(o,i.dark,[[1.5,U+.5],[2.2,U],[3,U],[3,N-.06],[1.5,N-.06]]);for(let W=0;W<32;W++)for(let tt=0;tt<40;tt++){let k=1.53+W*.047,ot=U+.03+tt*.047;ot<N-.09&&ot>U+.03+Math.max(0,(2.2-k)*.72)&&Gr(o,i.darker,k,ot,.014)}pe(o,i.metal,.02,[[1.5,U+.5],[2.2,U],[3,U]]),Lt(o,i.hull,1.5,N,1.5,I-N),ni(o,i.panel,c,1.5,N,1.5,I-N);for(let W of[2.36,2.54,2.72])Lt(o,i.dark,W,N+.1,.09,I-N-.2);pe(o,h,.02,[[3.05,S(3.05)],[3.05,b(3.05)]]),pe(o,i.panel,c,[[2.53,T],[3.05,T+.06]]);for(let W of[3.85,5.15,5.72])pe(o,i.panel,c,[[W,S(W)+.2],[W,b(W)-.16]]);if(pe(o,i.panel,c,[[3.05,S(3.05)+1],[3.85,S(3.85)+1],[3.85,S(3.85)+1.25],[5.15,S(5.15)+1.1]]),pe(o,i.panel,c,[[3.4,S(3.4)+.2],[3.4,S(3.4)+.75]]),ni(o,i.panel,c,3.15,b(3.15)-.62,.4,.2),Lt(o,"rgba(0,0,0,0.05)",5.15,S(5.15)+.2,.57,b(5.15)-S(5.15)-.36),y==="upper"){let W=[[4.5,S(4.5)+.22],[5.08,S(5.08)+.22],[5.08,b(5.08)-.62],[3.7,b(3.7)-.7],[3.7,b(3.7)-.98],[4.5,b(4.5)-.92]];Sn(o,i.blue,W),pe(o,i.blueDark,c,W,!0),pe(o,"rgba(255,255,255,0.8)",.02,[[4.62,S(4.62)+.78],[4.86,S(4.86)+.55]]),pe(o,"rgba(255,255,255,0.8)",.02,[[4.76,S(4.76)+.54],[4.86,S(4.86)+.55],[4.86,S(4.86)+.65]])}else{let W=[[3.15,S(3.15)+.24],[3.8,S(3.8)+.24],[3.8,S(3.8)+.72],[3.15,S(3.15)+.72]];Sn(o,i.blue,W),pe(o,i.blueDark,c,W,!0),Sn(o,i.blue,[[5.2,S(5.2)+.24],[5.62,S(5.62)+.24],[5.62,S(5.62)+1.25],[5.2,S(5.2)+1.25]]),pe(o,"rgba(255,255,255,0.8)",.02,[[4.55,S(4.55)+.75],[4.75,S(4.75)+.55]])}let X=(W,tt)=>Sn(o,tt,[[W,b(W)-.62],[W+.14,b(W+.14)-.62],[W+.14,b(W+.14)-.02],[W,b(W)-.02]]);X(3.62,i.accent);for(let W of[3.9,4.18,4.46])X(W,i.blue);Lt(o,i.panel,3.25,S(3.25)+.45,.18,.06),Lt(o,i.accent,5.3,b(5.3)-.42,.22,.08),Lt(o,i.hull2,5.72,ia,.4,4),pe(o,i.dark,.035,[[0,b(0)-.02],[u,b(u)-.02]]),o.restore(),d(sa[y].in,i.hull2),Lt(o,"rgba(40,50,60,0.28)",0,sa[y].in-4,760,384),f(sa[y].in),oa(o,l,0,ia,u,4,240,.25),Sn(o,i.edge,[[0,S(0)-.05],[u,S(u)-.05],[u,S(u)+.2],[0,S(0)+.2]]);let nt=W=>b(W)-S(W),G=[[3.15,S(3.15)+.36],[5.5,S(5.5)+.3],[5.5,b(5.5)-.22],[3.15,b(3.15)-.3]];Sn(o,"rgba(40,46,54,0.16)",G),pe(o,h,.02,G,!0);for(let[W,tt,k,ot]of[[3.35,.2,.6,.42],[4.3,.18,.5,.36],[1.6,.2,.5,.5],[1.6,.55,.9,.5]]){let j=S(W)+tt*nt(W);Lt(o,i.dark,W,j,k,ot),pe(o,i.metal,.02,[[W,j],[W+k,j]]),Lt(o,i.darker,W+.05,j+.08,k-.1,.06)}for(let W of[3.5,3.95,4.4,4.85]){let tt=S(W)+.5*nt(W);Lt(o,i.darker,W,tt,.13,Math.min(.85,b(W)-.45-tt))}Lt(o,i.accent,5.05,S(5.05)+.3,.1,.26),Lt(o,i.accent,3.9,b(3.9)-.25,.25,.08),pe(o,i.panel,c,[[1.3,S(1.3)+.2],[u,S(u)+.2]]);for(let W of[1.45,3.05,3.85,5.15,5.72])pe(o,i.panel,c,[[W,S(W)+.2],[W,b(W)]]);pe(o,i.dark,.035,[[0,b(0)-.02],[u,b(u)-.02]]),o.restore()}o.setTransform(1,0,0,1,0,0),o.save(),o.beginPath(),o.rect(Ui.x,Ui.y,220,90),o.clip(),o.setTransform(Ui.S,0,0,-Ui.S,Ui.x-1.4*Ui.S,Ui.y+.64*Ui.S),Lt(o,i.hull2,1.4,-.2,1.7,.9),Sn(o,i.dark,[[2.12,.44],[2.95,.3],[2.12,.18]]),pe(o,i.metal,.014,[[2.12,.44],[2.95,.3],[2.12,.18]],!0),pe(o,h,.012,[[1.4,.08],[3,.08]]),o.restore(),o.setTransform(1,0,0,1,0,0);let x=(y,M,S)=>{let b=Rg(M);for(let v=0;v<M.length-1;v++){let T=y.y+b[v]*y.h,N=y.y+b[v+1]*y.h;S(M[v][2],y.x,T,y.w,Math.max(1,N-T))}},g="rgba(60,66,74,0.6)";x(Cg,Eg,(y,M,S,b,v)=>{let T={intake:"#34495c",lip:i.lip,lip2:"#7fa6c6",band:i.blue,white:i.hull,white2:i.hull2,step:i.dark,rear:i.engRear,blue:"#6aa8d8"}[y];if(Lt(o,T,M,S-.5,b,v+1),y==="band"&&(Lt(o,i.accent,M,S+v*.6,b,v*.14),Lt(o,"rgba(255,255,255,0.18)",M,S,b,v*.08),Lt(o,"rgba(0,0,0,0.25)",M,S+v*.96,b,v*.04)),y==="white"){for(let N=0;N<8;N++)Lt(o,g,M+N/8*b,S,2,v);Lt(o,g,M,S+v*.45,b,2);for(let N of[.25,.75])Lt(o,i.dark,M+(N-.035)*b,S+v*.08,.07*b,v*.12),ni(o,g,2,M+(N-.07)*b,S+v*.55,.14*b,v*.3),Lt(o,i.dark,M+(N-.025)*b,S+v*.82,.05*b,v*.1);Lt(o,i.dark,M+.47*b,S+v*.2,.06*b,v*.5),oa(o,l,M,S,b,v,60,18)}if(y==="white2"&&Lt(o,"rgba(0,0,0,0.25)",M,S+v*.9,b,v*.1),y==="rear"){for(let N=0;N<4;N++)Lt(o,"rgba(30,34,40,0.45)",M+(N+.5)/4*b,S,2,v);for(let N of[.12,.3,.33,.55,.58,.8,.83])Lt(o,"rgba(30,34,40,0.7)",M,S+N*v,b,3);for(let N of[.25,.75])ni(o,"rgba(160,170,180,0.5)",2,M+(N-.06)*b,S+v*.24,.12*b,v*.12)}y==="blue"&&Lt(o,"rgba(255,255,255,0.3)",M,S+v*.2,b,v*.2)}),x(Ig,Tg,(y,M,S,b,v)=>{let T={collar:"#30343a",nozzle:"#3a3f46",rim:"#4f555d",inner:"#1c1f23"}[y];if(Lt(o,T,M,S-.5,b,v+1),y==="nozzle")for(let N=0;N<v;N+=9)Lt(o,"#50565e",M,S+N,b,3);y==="inner"&&Lt(a,"#103050",M,S,b,v)}),x(Pg,wg,(y,M,S,b,v)=>{let T={metal:"#a3aab2",dark:"#3a3f46",collar:"#5c636c",glow:i.glowCol,cone:"#4a5058",rib:"#3a3f46",white:i.hull,white2:i.hull2,ring:"#3a3f46",cap:i.hull2}[y];if(Lt(o,T,M,S-.5,b,v+1),y==="glow"){Lt(a,i.glowEm,M,S,b,v);for(let N of[.2,.7])Lt(o,"#e8f8ff",M+N*b,S,.1*b,v),Lt(a,"#8ad4ff",M+N*b,S,.1*b,v)}if(y==="rib")for(let N=0;N<v;N+=8)Lt(o,"#8a929b",M,S+N,b,3);if(y==="white"){for(let N of[0,.25,.5,.75])Lt(o,g,M+N*b,S,2,v);Lt(o,g,M,S+v*.5,b,2);for(let N of[.25,.75])ni(o,g,2,M+(N-.08)*b,S+v*.12,.16*b,v*.3),Lt(o,i.dark,M+(N-.03)*b,S+v*.62,.06*b,v*.2);for(let N=0;N<6;N++)Lt(o,"#6a7079",M,S+v*(.86+N*.02),b,1)}});let p=Lg;Gr(o,"#24282d",p.cx,p.cy,p.r+4);for(let y=0;y<40;y++){let M=y/40*Math.PI*2;o.strokeStyle=y%2?"#3c4248":"#4c535b",o.lineWidth=3,o.beginPath(),o.moveTo(p.cx+Math.cos(M)*28,p.cy+Math.sin(M)*28),o.lineTo(p.cx+Math.cos(M+.25)*p.r,p.cy+Math.sin(M+.25)*p.r),o.stroke()}Gr(o,"#5a6068",p.cx,p.cy,p.r*.98,6),Gr(o,"#6a7079",p.cx,p.cy,30);let m=Dg;o.setTransform(1,0,0,1,0,0),Gr(o,"#1c2a3a",m.cx,m.cy,m.r+4);let _=(y,M,S,b)=>{let v=y.createRadialGradient(m.cx,m.cy,0,m.cx,m.cy,m.r);return v.addColorStop(0,M),v.addColorStop(.55,S),v.addColorStop(1,b),v};o.fillStyle=_(o,"#ffffff",i.glowCol,"#3a7fc0"),o.beginPath(),es(m.cx,m.cy,m.r*.92).forEach(([y,M],S)=>S?o.lineTo(y,M):o.moveTo(y,M)),o.closePath(),o.fill(),pe(o,"rgba(20,40,70,0.6)",3,es(m.cx,m.cy,m.r*.62),!0);for(let y=0;y<24;y++){let M=y/24*Math.PI*2;pe(o,"rgba(30,60,100,0.35)",2,[[m.cx+Math.cos(M)*m.r*.62,m.cy+Math.sin(M)*m.r*.62],[m.cx+Math.cos(M)*m.r*.88,m.cy+Math.sin(M)*m.r*.88]])}return a.fillStyle=_(a,"#ffffff",i.glowEm,"#0a2a50"),a.beginPath(),es(m.cx,m.cy,m.r*.92).forEach(([y,M],S)=>S?a.lineTo(y,M):a.moveTo(y,M)),a.closePath(),a.fill(),{map:kl(s),emissiveMap:kl(r)}}var Hl=new R,Du=new R,Nu=new R,xg=new R,yg=new R,uS=new R;function Hn(i,t,e,n){let s=i.attributes.position,r=new Float32Array(s.count*2);for(let o=0;o<s.count;o+=3){Hl.fromBufferAttribute(s,o),Du.fromBufferAttribute(s,o+1),Nu.fromBufferAttribute(s,o+2),xg.subVectors(Du,Hl).cross(uS.subVectors(Nu,Hl)).normalize(),yg.copy(Hl).add(Du).add(Nu).multiplyScalar(1/3);for(let a=0;a<3;a++){let[l,c]=n(xg,yg,a===0?Hl:a===1?Du:Nu);r[(o+a)*2]=l/t,r[(o+a)*2+1]=1-c/e}}return i.setAttribute("uv",new Ue(r,2)),i}var fi=i=>{let t=i.index?i.toNonIndexed():i;return t.deleteAttribute("uv"),t},di=(i,t,e,n)=>i.translate(t,e,n);function fS(i,t=!0,e=!0){let n=[],s=(a,l)=>{let c=i[a],h=c.pts[(l+c.pts.length)%c.pts.length];return[h[0],h[1],c.z]};for(let a=0;a<i.length-1;a++)for(let l=0;l<i[a].pts.length;l++){let c=s(a,l),h=s(a+1,l),u=s(a+1,l+1),f=s(a,l+1);n.push(...c,...h,...f,...h,...u,...f)}let r=(a,l)=>{let c=i[a].pts.length,h=0,u=0;for(let d of i[a].pts)h+=d[0]/c,u+=d[1]/c;let f=[h,u,i[a].z];for(let d=0;d<c;d++)n.push(...f,...l?s(a,d+1):s(a,d),...l?s(a,d):s(a,d+1))};t&&r(0,!1),e&&r(i.length-1,!0);let o=new fe;return o.setAttribute("position",new Wt(n,3)),o.computeVertexNormals(),o}function Hu(i,t,e,n,s,r,o){let a=Rg(i),l=[],c=[],h=[];for(let f=0;f<i.length-1;f++){let[d,x]=i[f],[g,p]=i[f+1],m=Math.hypot(g-d,p-x)||1,_=(g-d)/m,y=-(p-x)/m,M=1-(s.y+a[f]*s.h)/o,S=1-(s.y+a[f+1]*s.h)/o;for(let b=0;b<n;b++){let v=b/n*Math.PI*2,T=(b+1)/n*Math.PI*2,N=(s.x+b/n*s.w)/r,I=(s.x+(b+1)/n*s.w)/r,U=[t+x*Math.cos(v),e+x*Math.sin(v),d,v,N,M],X=[t+x*Math.cos(T),e+x*Math.sin(T),d,T,I,M],nt=[t+p*Math.cos(T),e+p*Math.sin(T),g,T,I,S],G=[t+p*Math.cos(v),e+p*Math.sin(v),g,v,N,S];for(let W of[U,X,G,X,nt,G])l.push(W[0],W[1],W[2]),c.push(_*Math.cos(W[3]),_*Math.sin(W[3]),y),h.push(W[4],W[5])}}let u=new fe;return u.setAttribute("position",new Wt(l,3)),u.setAttribute("normal",new Wt(c,3)),u.setAttribute("uv",new Wt(h,2)),u}var Fu=null;function dS(){if(Fu)return Fu;let{W:i,H:t,S:e}=Ag,n=na.map(([c,h,u,f,d,x,g,p,m,_,y,M])=>{let S=[[y,M],[d,x],[g,p],[h,u+f],[h,u-f],[m,_]];return{z:c,pts:[...S,...S.slice().reverse().map(([b,v])=>[-b,v])]}}),s=fS(n),r=c=>()=>Vd(c);Hn(s,i,t,(c,h,u)=>{let f=Math.abs(c.x),d=Math.abs(c.y),x=Math.abs(c.z);return Math.abs(h.x)<.59&&h.y>.42&&h.y<.85&&h.z>-1.32&&h.z<.52&&d<.9?Vd("darker"):x>f&&x>d?h.z>4.95?[592+u.x*e,1136+(1.2-u.y)*e]:h.z<-4.6?[192+u.x*e,1136+(1.2-u.y)*e]:Vd("hull2"):d>=f?[(u.z+6.7)*e,(c.y>0?0:384)+192+u.x*e]:[(u.z+6.7)*e,768+(1.2-u.y)*e]});let o=[s],a=c=>Vs(c,11);for(let[c,h]of[[1.35,.21],[2.55,.19]]){let u=a(c);o.push(Hn(fi(di(new xe(h+.05,h+.08,.1,16),0,u+.03,c)),i,t,r("darker")));let f=fi(new cn(h,16,6,0,Math.PI*2,0,Math.PI/2));f.scale(1,.75,1),o.push(Hn(di(f,0,u+.07,c),i,t,r("metal"))),o.push(Hn(fi(di(new xe(h*.45,h*.45,.04,12),0,u+.07+h*.75,c)),i,t,r("dark")))}for(let c of[1.72,1.9,2.08,3.3,3.54,3.78,4.02,4.26,4.5,4.74])o.push(Hn(fi(di(new Re(.56,.07,.08),0,a(c)+.02,c)),i,t,r("dark")));for(let c of[1,-1]){let h=fi(new xe(.035,.035,3.7,6));h.rotateX(Math.PI/2),o.push(Hn(di(h,c*.33,1.115,3),i,t,r("metal")))}let l=Hu([[4.98,.8,0],[5.1,.79,0],[5.1,.69,0],[5,.68,null]],0,.06,6,{x:1068,y:1156,w:8,h:20},i,t);return l.deleteAttribute("normal"),l.computeVertexNormals(),o.push(l),Fu=Qe(o.map(c=>(c.attributes.normal||c.computeVertexNormals(),c))),Fu}var Uu=null,Xd=null;function pS(){if(Uu)return[Uu,Xd];let i=Gd.map(o=>({z:o.z,pts:[[o.b,o.by],o.s,o.t,[-o.t[0],o.t[1]],[-o.s[0],o.s[1]],[-o.b,o.by]]}));Uu=Bs(i);let t=[],e=(o,a,l)=>[o*1.025,.6+(a-.6)*1.03,l],n=new Xe,s=(o,a,l)=>{let c=new R(...o),h=new R(...a),u=new Re(l,l,c.distanceTo(h)+l*.6);n.position.copy(c).add(h).multiplyScalar(.5),n.lookAt(h),n.updateMatrix(),u.applyMatrix4(n.matrix),t.push(u)},r=Gd.map(o=>[e(o.b,o.by,o.z),e(o.s[0],o.s[1],o.z),e(o.t[0],o.t[1],o.z),e(-o.t[0],o.t[1],o.z),e(-o.s[0],o.s[1],o.z),e(-o.b,o.by,o.z)]);for(let o of[1,2,3,4])for(let a=0;a<5;a++)s(r[o][a],r[o][a+1],o===1?.055:.045);for(let o=0;o<Gd.length-1;o++)for(let a=0;a<6;a++)s(r[o][a],r[o+1][a],a===0||a===5?.06:.04);return Xd=Qe(t),[Uu,Xd]}function mS(i){let t=zl(256,128),e=zl(256,128),n=t.getContext("2d"),s=e.getContext("2d");Lt(n,"#2b2f35",0,0,256,128),Lt(s,"#000",0,0,256,128),Lt(n,"#1d2024",136,0,120,128),Lt(n,"#3a3f46",196,0,60,128);let r=on(31);for(let o=0;o<22;o++){let a=6+o%11*11,l=10+Math.floor(o/11)*26+r()*6|0,c=o%5===2?"#7fd0ff":i.dash;Lt(n,c,a,l,7,10),Lt(s,c,a,l,7,10)}for(let[o,a]of[[12,40],[70,46]]){Lt(n,"#3d2a14",o,70,a,40),ni(n,i.dash,2,o,70,a,40),ni(s,i.dash,2,o,70,a,40);for(let l=0;l<4;l++)Lt(n,i.dash,o+4,76+l*9,a*(.3+r()*.6),3),Lt(s,i.dash,o+4,76+l*9,a*(.3+r()*.6),3)}return{map:kl(t),emissiveMap:kl(e)}}var Bu=null;function gS(){if(Bu)return Bu;let i=()=>[226,64],t=fi(new Re(.92,.12,.34));t.rotateX(.75),di(t,0,.74,-1.02),Hn(t,256,128,(s,r,o)=>s.z>.3&&s.y>.3?[(.5+o.x/.92)*128,64+(o.z+1.02)*300]:i());let e=fi(new Re(.5,.6,.12));e.rotateX(-.2),di(e,0,.78,.32),Hn(e,256,128,()=>[166,64]);let n=fi(new Re(.3,.14,.12));return di(n,0,.99,.36),Hn(n,256,128,()=>[166,64]),Bu=Qe([t,e,n].map(s=>(s.computeVertexNormals(),s))),Bu}var Ou={};function xS(i){if(Ou[i])return Ou[i];let{W:t,H:e}=Vr,n=vg[i],s=sa[i],r=p=>()=>Wd(p),o=[],a=(p,m,_)=>Math.abs(p.y)>.7?gg(p.y>0?s.out:s.in,_.x,_.z):Wd("edge"),l=(p,m=Mg(p))=>{let _=m,y=Sg+_,M=fr(n.le,p),S=fr(n.te,p);return{z:p,pts:[[-M,y],[-(M+.22),y+_],[-(S-.18),y+_*.7],[-S,y],[-(S-.18),y-_*.85],[-(M+.22),y-_]]}},c=Bs([l(aS,.085),l(.8),l(2.3),l(ra)]);c.rotateY(Math.PI/2),o.push(Hn(c,t,e,a));let h=([p,m,_,y])=>({z:p,pts:[[-m,0],[-(m+.3),y],[-(_-.25),y],[-_,.03],[-(_-.1),-.04],[-(m+.1),-.04]]}),u=Bs(bg(n).map(h));u.rotateY(Math.PI/2),o.push(Hn(u,t,e,(p,m,_)=>p.y>.6?gg(s.out,_.x,_.z):p.z<-.4?[Ui.x+(_.x-1.4)*Ui.S,Ui.y+(.64-_.y)*Ui.S]:Wd("hull2"))),o.push(Hu(Eg,ui.x,ui.y,24,Cg,t,e));let f=Hu(Tg,ui.x,ui.y,6,Ig,t,e);f.deleteAttribute("normal"),f.computeVertexNormals(),o.push(f);let d=(p,m,_,y,M)=>{let S=fi(new fn(p,M));return _&&S.rotateY(Math.PI),di(S,ui.x,ui.y,m),Hn(S,t,e,(b,v,T)=>[y.cx+(T.x-ui.x)/p*y.r,y.cy-(T.y-ui.y)/p*y.r])};o.push(d(.5,1.36,!0,Lg,24)),o.push(d(.42,5.8,!1,Dg,6));let x=fi(new as(.13,.24,12));x.rotateX(-Math.PI/2),o.push(Hn(di(x,ui.x,ui.y,1.22),t,e,r("metal")));for(let p=0;p<7;p++){let m=fi(new Re(.38,.1,.02));m.rotateX(.55),m.translate(.27,0,0),m.rotateZ(Math.PI/2+p*Math.PI*2/7),o.push(Hn(di(m,ui.x,ui.y,1.3),t,e,r("metal")))}o.push(Hu(wg,ds.x,ds.y,14,Pg,t,e));let g=fi(new as(.03,.5,8));g.rotateX(-Math.PI/2),o.push(Hn(di(g,ds.x,ds.y,-2.22),t,e,r("metal")));for(let p=0;p<3;p++){let m=Math.PI/2+p*Math.PI*2/3,_=fi(new Re(.16,.035,.045));_.translate(.08,0,0),_.rotateZ(m),o.push(Hn(di(_,ds.x,ds.y,-1.97),t,e,r("metal")));let y=fi(new Re(.03,.03,.4));y.translate(.155,0,-.17),y.rotateZ(m),o.push(Hn(di(y,ds.x,ds.y,-1.97),t,e,r("metal")))}return Ou[i]=Qe(o).translate(-Yd,0,0),Ou[i]}var qd={};function yS(i){if(!qd[i]){let t=_g[i];qd[i]={hull:cS(t),quarter:hS(t),dash:mS(t)}}return qd[i]}function _S(i){let t=_g[i],e=yS(i),n=new Ae,s=new Bt({map:e.hull,metalness:.25,roughness:.5}),r=new Bt({map:e.quarter.map,emissiveMap:e.quarter.emissiveMap,emissive:16777215,emissiveIntensity:1.2,metalness:.3,roughness:.48}),o=new Bt({color:t.glass,metalness:.4,roughness:.08,emissive:t.glassEm,transparent:!0,opacity:.5,flatShading:!0}),a=new Bt({map:e.dash.map,emissiveMap:e.dash.emissiveMap,emissive:16777215,emissiveIntensity:4,metalness:.2,roughness:.6}),l=new Bt({color:t.frame,metalness:.35,roughness:.45});n.add(new Xt(dS(),s));let[c,h]=pS(),u=new Xt(c,o);u.renderOrder=1;let f=new Xt(h,l),d=new Xt(gS(),a);n.add(d,u,f),n.userData.canopyParts=[u,f,d];let x=[],g=[],p=[];for(let y of[1,-1])for(let M of[1,-1]){let S=new Ae;S.position.set(y*mg.x,M*mg.y,0),S.userData.sign=y*M,n.add(S),x.push(S);let b=new Xt(xS(M>0?"upper":"lower"),r);b.scale.set(y,M,1),S.add(b);let v=Rn(t.flame,1.5);v.position.set(y*(ui.x-Yd),M*ui.y,6.3),S.add(v),g.push(v);let T=new Xe;T.position.set(y*(ds.x-Yd),M*ds.y,oS),S.add(T),p.push(T)}let m=p.map(()=>new R),_=-1;return n.userData.setFoil=y=>{if(Math.abs(y-_)<1e-4)return;_=y;let M=pg+(rS-pg)*y;for(let S of x)S.rotation.z=S.userData.sign*M,S.updateMatrix();p.forEach((S,b)=>m[b].copy(S.position).applyMatrix4(S.parent.matrix))},n.userData.setFoil(1),n.userData.foil=1,n.userData.engines=g,n.userData.muzzles=[m[0],m[3],m[1],m[2]],n.userData.missileMuzzle=new R(0,-.68,-2),n}function Jd(i="leader"){return _S(i==="wing"||i==="grau"?i:"leader")}var vS=[[0,-6],[.3,-5.62],[.6,-5.05],[.88,-4.5],[1.1,-4],[1.28,-3.5],[1.45,-3],[1.65,-2.5],[1.9,-2],[2.2,-1.5],[2.56,-1],[3.05,-.5],[3.55,0],[4.05,.5],[4.55,1],[5,1.5],[5.42,2],[5.76,2.46],[6,2.86],[6.14,3.16],[6.21,3.42],[6.25,3.64],[6.27,3.86]],MS=[[0,5],[.8,5],[2.3,4.95],[2.8,4.74],[3.3,4.42],[3.9,4.13],[4.6,4.24],[5.2,4.34],[5.75,4.47],[6,4.64],[6.12,4.76],[6.18,4.86],[6.21,4.74],[6.24,4.4],[6.26,4.1],[6.27,3.86]],Hg=[[0,-.12],[.3,-.08],[.6,0],[1,.14],[1.45,.27],[2.2,.4],[2.8,.4],[3.5,.3],[4.3,.12],[5,-.06],[5.6,-.21],[6,-.3],[6.27,-.33]],zg=[[0,.06],[.5,.09],[1,.16],[1.6,.27],[2.2,.33],[3,.3],[4,.24],[5,.17],[5.8,.11],[6.27,.06]];function Yr(i,t){if(t<=i[0][0])return i[0][1];for(let e=0;e<i.length-1;e++){let n=i[e],s=i[e+1];if(t<=s[0])return n[1]+(s[1]-n[1])*((t-n[0])/(s[0]-n[0]))}return i[i.length-1][1]}var Wr=null;function qu(i){if(!Wr){Wr=new Er(vS.map(e=>new bt(e[0],e[1]))).getPoints(500).map(e=>[e.x,e.y]);for(let e=1;e<Wr.length;e++)Wr[e][0]=Math.max(Wr[e][0],Wr[e-1][0]+1e-5)}return Yr(Wr,i)}var kg=i=>Yr(MS,i),n0=.42,Gg=i=>i<.55?1-(1-i/.55)**2:1-.72*((i-.55)/.45)**2;function Ng(i,t){let e=qu(i),n=Math.max(e+.01,kg(i)),s=Math.min(1,Math.max(0,(t-e)/(n-e)));return Yr(Hg,i)+Yr(zg,i)*(n0+(1-n0)*Gg(s))}var SS=[{z:-6,hw:.03,top:-.13,bot:-.23,n:2},{z:-5.75,hw:.24,top:.04,bot:-.36,n:2.2},{z:-5.45,hw:.4,top:.22,bot:-.44,n:2.3},{z:-5.2,hw:.5,top:.36,bot:-.5,n:2.3}],Vg=[{z:-5.2,hw:.5,top:.36,bot:-.5,n:2.3},{z:-4.6,hw:.66,top:.55,bot:-.56,n:2.4},{z:-3.8,hw:.82,top:.72,bot:-.62,n:2.5},{z:-3,hw:.92,top:.83,bot:-.68,n:2.5},{z:-2.2,hw:.95,top:.93,bot:-.75,n:2.6},{z:-1.5,hw:.94,top:1.28,bot:-.8,n:2.6},{z:-.9,hw:.9,top:1.6,bot:-.86,n:2.6},{z:-.3,hw:.86,top:1.7,bot:-.9,n:2.6},{z:.6,hw:.82,top:1.7,bot:-.92,n:2.6},{z:2,hw:.78,top:1.72,bot:-.9,n:2.6},{z:3.5,hw:.68,top:1.64,bot:-.82,n:2.6},{z:4.6,hw:.58,top:1.52,bot:-.74,n:2.6},{z:5.3,hw:.5,top:1.4,bot:-.66,n:2.6}],ms=[{z:-4.55,hw:.1,top:.64,bot:.5},{z:-4.25,hw:.36,top:.86,bot:.5},{z:-3.8,hw:.55,top:1.15,bot:.52},{z:-3.3,hw:.66,top:1.4,bot:.58},{z:-2.8,hw:.71,top:1.58,bot:.62},{z:-2.3,hw:.71,top:1.7,bot:.68},{z:-1.8,hw:.65,top:1.77,bot:.78},{z:-1.45,hw:.53,top:1.78,bot:.9},{z:-1.2,hw:.33,top:1.73,bot:1},{z:-1.02,hw:.06,top:1.66,bot:1.1}],Xu=[[1,0],[1,.32],[.92,.58],[.74,.8],[.45,.95],[0,1]],ps=1.5,Kd=[{z:-.6,hw:.64,top:.36,bot:-.8,n:3},{z:.4,hw:.66,top:.56,bot:-.82,n:2.45},{z:3.5,hw:.66,top:.56,bot:-.78,n:2.45},{z:4.5,hw:.66,top:.56,bot:-.64,n:2.45},{z:4.95,hw:.64,top:.56,bot:-.52,n:2.5}],bS=[-.6,-.25,.15,.6,1.1,1.7,2.4,2.95,3.5,4,4.5,4.95],Qd=[{z:.35,hw:.62,top:1.5,bot:.25,n:3},{z:.5,hw:.64,top:1.54,bot:.25,n:2.9},{z:1.3,hw:.66,top:1.61,bot:-.1,n:2.5},{z:3.5,hw:.66,top:1.62,bot:-.1,n:2.5},{z:4.5,hw:.66,top:1.58,bot:-.1,n:2.5},{z:4.95,hw:.64,top:1.52,bot:0,n:2.5}],ES=1,TS=1,wS=.32,jd={z0:-.6,fade:3.2,ky:1.5,y0:.56,kx:.8,yLo:-.8,yHi:.1,below:!0},pr=1.45,mr=.42,Xr={x:1.64,y:-.06,muzzle:-3.4},qr={x:3.68,y:-.55,muzzle:-.5},Bi=2048,Yn=1024,Fg=80,Ug=6.4,Bg=[[0,0],[Yn,0],[0,Yn],[Yn,Yn]];function Wl(i,t,e,n){let s,r;i===0||i===1?(s=t,r=n):i===2?(s=n,r=-e):(s=t,r=-e);let o=Math.min(Yn-2,Math.max(2,(s+Ug)*Fg)),a=Math.min(Yn-2,Math.max(2,(r+Ug)*Fg));return[Bg[i][0]+o,Bg[i][1]+a]}var zu=new R,t0=new R,e0=new R,Gl=new R,RS=new R;function Wg(i,t=!1){let e=i.attributes.position,n=new Float32Array(e.count*2);for(let s=0;s<e.count;s+=3){zu.fromBufferAttribute(e,s),t0.fromBufferAttribute(e,s+1),e0.fromBufferAttribute(e,s+2),Gl.subVectors(t0,zu).cross(RS.subVectors(e0,zu));let r=Math.abs(Gl.x),o=Math.abs(Gl.y),a=Math.abs(Gl.z),l;t||o>=Math.max(r,a)*.9?l=Gl.y>=0?0:1:l=r>=a?2:3;for(let c=0;c<3;c++){let h=c===0?zu:c===1?t0:e0,[u,f]=Wl(l,h.x,h.y,h.z);n[(s+c)*2]=u/Bi,n[(s+c)*2+1]=1-f/Bi}}return i.setAttribute("uv",new Ue(n,2)),i}var dr=null;function AS(){if(dr)return dr;let i={top:(a,l)=>Wl(0,a,0,l),bot:(a,l)=>Wl(1,a,0,l),side:(a,l)=>Wl(2,0,l,a),front:(a,l)=>Wl(3,a,l,0)},t=(a,l,c,h)=>{a.beginPath(),c.forEach((u,f)=>{let[d,x]=l(u[0],u[1]);f?a.lineTo(d,x):a.moveTo(d,x)}),h&&a.closePath()},e=a=>a.map(l=>[-l[0],l[1]]),n=[];for(let a=.45;a<=6.27;a+=.03)n.push([a,qu(a)]);let s=(a,l,c=.45,h=6.27)=>{let u=[];for(let f=0;f<n.length;f++){let d=n[f];if(d[0]<c||d[0]>h)continue;let x=n[Math.min(n.length-1,f+1)],g=n[Math.max(0,f-1)],p=x[0]-g[0],m=x[1]-g[1],_=Math.hypot(p,m)||1;p/=_,m/=_;let y=(d[0]-.45)/5.8,M=a+(l-a)*y;u.push([d[0]-m*M,d[1]+p*M])}return u},r=(a,l=0)=>{let c=[];for(let u of ms)c.push([u.hw*a+l,u.z]);let h=ms.slice().reverse().map(u=>[-(u.hw*a+l),u.z]);return[[0,ms[0].z-l*1.5],...c,[0,ms[ms.length-1].z+l*1.2],...h]},o=(a,l)=>{let c=on(7);if(l)a.fillStyle="#000",a.fillRect(0,0,Bi,Bi);else{a.fillStyle="#6a2220",a.fillRect(0,0,Bi,Bi),a.fillStyle="#a8443f",a.fillRect(Yn,0,Yn,Yn),a.fillStyle="#7e2a27",a.fillRect(0,Yn,Yn,Yn),a.fillStyle="#8a2e2a",a.fillRect(Yn,Yn,Yn,Yn);for(let y=0;y<9e3;y++){let M=c()*Bi,S=c()*Bi,b=2+c()*26,v=2+c()*10;a.fillStyle=c()<.5?"rgba(40,6,6,0.06)":"rgba(255,140,120,0.045)",a.fillRect(M,S,b,v)}}let h=(y,M,S=!1,b=2)=>{l||(t(a,y,M,S),a.strokeStyle="rgba(38,6,6,0.95)",a.lineWidth=b+1,a.stroke(),a.save(),a.translate(1.5,1.5),t(a,y,M,S),a.strokeStyle="rgba(255,150,130,0.2)",a.lineWidth=1,a.stroke(),a.restore())},u=(y,M,S,b=null)=>{l||(t(a,y,M,!0),a.fillStyle=S,a.fill(),b&&(a.strokeStyle=b,a.lineWidth=2,a.stroke()))},f=(y,M,S=5)=>{l?(a.save(),a.shadowColor="#ff2010",a.shadowBlur=14,t(a,y,M,!1),a.strokeStyle="#ff2a12",a.lineWidth=S+2,a.lineCap="round",a.lineJoin="round",a.stroke(),a.restore(),t(a,y,M,!1),a.strokeStyle="#ffb49a",a.lineWidth=Math.max(1.5,S*.4),a.stroke()):(t(a,y,M,!1),a.strokeStyle="#ff6a50",a.lineWidth=S,a.lineCap="round",a.lineJoin="round",a.stroke())},d=(y,M,S,b,v)=>h(y,[[M,S],[b,S],[b,v],[M,v]],!0),x=y=>{y(M=>M),y(e)},g=i.top;u(g,r(1,.1),"#323238","rgba(15,15,18,0.95)"),u(g,[[-.16,-5.25],[.16,-5.25],[.12,-4.5],[-.12,-4.5]],"#38383e"),x(y=>{let M=s(-.03,-.03),S=s(.24,.42,.45,6.2);u(g,y([...M,...S.reverse()]),"#303036","rgba(15,15,18,0.95)"),l||(t(a,g,y(s(.22,.4,.5,6.15)),!1),a.strokeStyle="rgba(130,130,140,0.55)",a.lineWidth=2,a.stroke()),h(g,y(s(1.15,1,2.4,5.9))),h(g,y([[2.44,3.36],[3.93,2.87],[5.8,3.68]])),h(g,y([[2.62,3.95],[3.93,3.42],[5.6,4.08],[5.7,4.4]])),h(g,y([[3,3.25],[3,1.6]])),h(g,y([[4.3,3],[4.35,1.7]])),h(g,y([[5.8,2.75],[5.82,4.45]])),h(g,y([[3.38,3.05],[3.45,3.3]])),h(g,y([[4.65,3.15],[4.7,3.42]])),d(g,3.2,1.9,3.35,2.1),d(g,4.8,2.6,4.95,2.85),h(g,y([[.95,-4.3],[1.15,-2.6],[1.4,-1.4],[2.2,-.35]])),h(g,y([[.62,-4.5],[.78,-1]])),h(g,y([[.78,-1],[.62,.4],[.5,2],[.42,5.2]])),h(g,y([[0,-.75],[.3,-.75]])),h(g,y([[0,.4],[.36,.4]])),h(g,y([[0,2.1],[.4,2.1]])),h(g,y([[0,3.7],[.4,3.7]])),d(g,.12,-.55,.34,-.25),d(g,.06,4.2,.2,4.45);for(let[b,v]of[[1.02,-.7],[1.3,-.62]])u(g,y([[b-.05,v-.18],[b+.05,v-.18],[b+.06,v+.18],[b-.06,v+.18]]),"#4a1614");if(h(g,y([[1.15,1.55],[1.85,1.55],[1.85,2.9],[1.15,2.9]]),!0),h(g,y([[1.05,3.2],[1.95,3.2]])),h(g,y([[.8,4.4],[2.2,4.4]])),h(g,y([[.8,4.7],[2.2,4.7]])),u(g,y([[.5,2.1],[.72,2.1],[.72,3.8],[.5,3.8]]),"#38383e"),u(g,y([[2.08,1.35],[2.24,1.4],[2.24,2.95],[2.08,2.95]]),"#38383e"),!l){a.strokeStyle="rgba(15,15,18,0.8)",a.lineWidth=2;for(let b=2.2;b<3.75;b+=.12)t(a,g,y([[.52,b],[.7,b]]),!1),a.stroke();for(let b=1.45;b<2.9;b+=.12)t(a,g,y([[2.1,b],[2.22,b]]),!1),a.stroke()}f(g,y([[.64,-1.35],[.52,-.3],[.4,.7],[.32,1.6]])),f(g,y([[.26,1.9],[.22,2.6]]),3),f(g,y(s(.5,.52,2,4.25)));{let b=s(.5,.52,2,4.25).reduce((v,T)=>Math.abs(T[0]-2.85)<Math.abs(v[0]-2.85)?T:v);f(g,y([b,[b[0]+.08,b[1]+.5],[b[0]+.12,b[1]+1.15],[b[0]+.28,b[1]+1.38]]))}f(g,y([[.62,-4.45],[.7,-4.1]]),5),f(g,y([[6.12,3.05],[6.22,3.4],[6.26,3.7]]),6),f(g,y([[2.02,1.75],[2.02,2.3]]),3)});let p=i.bot;x(y=>{let M=s(-.03,-.03),S=s(.24,.42,.45,6.2);u(p,y([...M,...S.reverse()]),"#3a3a40","rgba(20,20,24,0.9)"),h(p,y(s(1.15,1,2.4,5.9))),h(p,y([[2.44,3.36],[3.93,2.87],[5.8,3.68]])),h(p,y([[3,3.25],[3,1.6]])),h(p,y([[4.5,3.05],[4.55,1.85]])),h(p,y([[.42,-4.2],[.5,-2],[.5,5.2]])),h(p,y([[.78,-3],[.82,-.6]]));for(let b of[-3.6,-2,-.8,1.2,3,4.3])h(p,y([[0,b],[.5,b]]));d(p,.1,-3.2,.36,-2.3),d(p,.12,1.5,.4,2.6),h(p,y([[1.1,1.6],[1.95,1.6],[1.95,3],[1.1,3]]),!0),h(p,y([[1,3.5],[2.1,3.5]])),u(p,y([[.78,4.6],[2.2,4.6],[2.2,5],[.78,5]]),"#3a3a40"),f(p,y(s(.42,.48,2.1,3.35))),f(p,y(s(.42,.48,3.95,5.95))),f(p,y([[.83,-4.55],[.86,-4.15]]),6),f(p,y([[1.8,3.95],[1.8,4.2]]),5),f(p,y([[6.12,3.05],[6.22,3.4],[6.26,3.7]]),6)});let m=i.side;if(u(m,[[-5.6,-.16],[-4.4,-.02],[-3,.16],[-1.6,.26],[-1.6,.06],[-3,-.06],[-4.4,-.24],[-5.5,-.34]],"#3a3a40","rgba(20,20,24,0.9)"),u(m,[[2.68,1.3],[3.05,1.3],[5.2,2.78],[4.83,2.78]],"#3a3a40"),u(m,[[3.55,1.3],[3.8,1.3],[5.65,2.75],[5.4,2.78]],"#45454c"),u(m,[[2.95,-.65],[3.3,-.65],[4.6,-1.6],[4.35,-1.65]],"#3a3a40"),h(m,[[-4.5,.5],[-4.3,.05],[-1.6,0]]),h(m,[[-.5,1.15],[3,1.15],[4.9,1.05]]),h(m,[[-.4,.2],[4.9,.25]]),h(m,[[.6,-.7],[.6,1.3]]),h(m,[[2.2,-.7],[2.2,1.35]]),h(m,[[3.8,-.6],[3.8,1.3]]),h(m,[[4.55,-.5],[4.55,1.3]]),h(m,[[1,.55],[2,.55],[2,.9],[1,.9]],!0),h(m,[[2.5,-.45],[3.5,-.45],[3.5,-.1],[2.5,-.1]],!0),u(m,[[1.4,.6],[2.95,.6],[2.95,.95],[1.4,.95]],"#38383e"),!l){a.strokeStyle="rgba(15,15,18,0.8)",a.lineWidth=2;for(let y=1.5;y<2.95;y+=.11)t(a,m,[[y,.62],[y,.93]],!1),a.stroke()}f(m,[[-1,1.32],[.2,1.36],[.9,1.3]]),f(m,[[-.6,.42],[.8,.44],[2,.4]]),f(m,[[2.4,.42],[3.6,.34],[4.4,.2]]),f(m,[[-4.65,-.1],[-4.3,-.08]],7),f(m,[[1.6,1.2],[2.2,1.2]],4),f(m,[[3.95,-.6],[4.25,-.6]],6);let _=i.front;x(y=>{h(_,y([[.3,.6],[.36,-.3],[.2,-.55]])),u(_,y([[.64,.2],[.76,.2],[.78,.36],[.66,.36]]),"#2e0c0b"),f(_,y([[.46,-.12],[.64,-.06]]),7),f(_,y([[1,.24],[1.12,.2]]),6)})};dr={map:wn(Bi,Bi,a=>o(a,!1)),emissive:wn(Bi,Bi,a=>o(a,!0))};for(let a of[dr.map,dr.emissive])a.wrapS=a.wrapT=si;return dr.nozzle=wn(128,128,a=>{let l=a.createRadialGradient(64,64,0,64,64,64);l.addColorStop(0,"#fff2e0"),l.addColorStop(.25,"#ffa888"),l.addColorStop(.55,"#ff4428"),l.addColorStop(.8,"#a81208"),l.addColorStop(1,"#3a0404"),a.fillStyle=l,a.fillRect(0,0,128,128)}),dr.canopy=wn(256,512,(a,l,c)=>{let h=ms[0].z,u=ms[ms.length-1].z,f=g=>(g-h)/(u-h)*c,d=a.createLinearGradient(0,0,l,0);d.addColorStop(0,"#2a0606"),d.addColorStop(.3,"#6e1a18"),d.addColorStop(.5,"#8e2c28"),d.addColorStop(.7,"#6e1a18"),d.addColorStop(1,"#2a0606"),a.fillStyle=d,a.fillRect(0,0,l,c),a.fillStyle="rgba(40,6,6,0.5)",a.beginPath(),a.ellipse(l/2,f(-2),l*.12,c*.07,0,0,Math.PI*2),a.fill(),a.fillRect(l*.38,f(-2.6),l*.24,f(-1.95)-f(-2.6)),a.fillStyle="rgba(30,4,4,0.8)",a.fillRect(l*.32,f(-3.4),l*.36,f(-3.15)-f(-3.4)),a.fillStyle="#ff6040";for(let g of[.4,.5,.6])a.fillRect(l*g-3,f(-3.32),6,5);a.fillStyle="rgba(255,200,190,0.18)",a.fillRect(l*.6,f(-4.2),l*.04,f(-1.8)-f(-4.2)),a.fillStyle="#2c2c32",a.fillRect(0,0,l*.11,c),a.fillRect(l*.89,0,l*.11,c),a.fillRect(0,0,l,f(-4.4)),a.fillRect(0,f(-1.12),l,c);let x=(g,p,m)=>{a.beginPath();for(let _=0;_<=20;_++){let y=_/20,M=1-Math.abs(2*y-1);a.lineTo(y*l,f(g+(p-g)*M))}a.strokeStyle="#2c2c32",a.lineWidth=m,a.stroke()};x(-3.42,-3.72,13),x(-2.3,-2.42,12),x(-1.62,-1.45,11),a.fillRect(l*.37,f(-2.42),l*.05,c),a.fillRect(l*.58,f(-2.42),l*.05,c),a.strokeStyle="rgba(160,160,170,0.5)",a.lineWidth=2,a.strokeRect(l*.11,f(-4.4),l*.78,f(-1.12)-f(-4.4))}),dr}function qn(i){let t=i.index?i.toNonIndexed():i;t.attributes.normal||t.computeVertexNormals(),t.attributes.uv||t.setAttribute("uv",new Ue(new Float32Array(t.attributes.position.count*2),2));for(let e of Object.keys(t.attributes))e!=="position"&&e!=="normal"&&e!=="uv"&&t.deleteAttribute(e);return t.clearGroups(),t}function CS(i){let t=qn(i.clone());t.applyMatrix4(new ce().makeScale(-1,1,1));for(let e of["position","normal","uv"]){let n=t.attributes[e],s=n.itemSize,r=n.array;for(let o=0;o<n.count;o+=3)for(let a=0;a<s;a++){let l=r[(o+1)*s+a];r[(o+1)*s+a]=r[(o+2)*s+a],r[(o+2)*s+a]=l}}return t}var Be=i=>[qn(i),CS(i)];function Xl(i,t=3){let e=[];for(let s=0;s<i.length-1;s++)for(let r=0;r<t;r++)e.push(Us(i,i[s].z+(i[s+1].z-i[s].z)*r/t));e.push(i[i.length-1]);let n=e.map(s=>({...s}));for(let s=1;s<e.length-1;s++)for(let r of["hw","top","bot"])n[s][r]=(e[s-1][r]+2*e[s][r]+e[s+1][r])/4;return n}var Ei=(i,t=0,e={})=>Pm(i,e).translate(t,0,0);function Xg(i,t,e,{ky:n,y0:s,kx:r=0,yLo:o=-99,yHi:a=-98,below:l=!1}){let c=i.attributes.position;for(let h=0;h<c.count;h++){let u=c.getX(h),f=c.getY(h),d=c.getZ(h),x=Math.min(1,Math.max(0,1-(d-t)/e)),g=Math.min(1,Math.max(0,(f-o)/(a-o)));g=g*g*(3-2*g);let p=l?Math.max(0,s-f):s-f;c.setZ(h,d+(n*p+r*(u-ps)*g)*x)}return i.computeVertexNormals(),i}var ku=(i,t,e)=>Xg(i,t,e,{ky:-ES,y0:TS,kx:wS}),Vl=i=>Xg(i,jd.z0,jd.fade,jd);function ii(i,t=16){let e=new Qa(i.map(n=>new bt(n[0],n[1])).reverse(),t);return e.rotateX(Math.PI/2),e}function IS(i,t,e,n,s,r,o=!1){let a=new Bn;for(let c=0;c<=32;c++){let[h,u]=pu({hw:i,top:t,bot:-t,n:e},c/32);c?a.lineTo(h,u):a.moveTo(h,u)}let l=new Wi(a);return o||l.rotateY(Math.PI),l.translate(n,s,r),l}function Og(i,t,e,n){let s=new Bn;e.forEach((c,h)=>h?s.lineTo(c[0],c[1]):s.moveTo(c[0],c[1])),s.closePath();let r=new Ii(s,{depth:n,bevelEnabled:!0,bevelThickness:.025,bevelSize:.03,bevelSegments:1});r.translate(0,0,-n/2);let o=new R(0,0,1),a=new R(t[0],t[1],0).normalize(),l=new R().crossVectors(o,a);return r.applyMatrix4(new ce().makeBasis(o,a,l).setPosition(i[0],i[1],0)),r}var Gu=null;function PS(){if(Gu)return Gu;let i=[];for(let p=0;p<5.9;p+=.14)i.push(p);i.push(5.9,6,6.08,6.14,6.18,6.21,6.24,6.26,6.27);let t=[...i.slice(1).reverse().map(p=>-p),...i],e=14,n=[],s=[],r=Gg,o=p=>p<.3?1-(1-p/.3)**2.4:1-.72*((p-.3)/.7)**2,a=[],l=[],c=n0,h=.4,u=[],f=[];for(let p of t){let m=Math.abs(p),_=qu(m),y=Math.max(_,kg(m)),M=Yr(Hg,m),S=Yr(zg,m),b=n.length/3;for(let U=0;U<=e;U++){let X=(1-Math.cos(Math.PI*U/e))/2;n.push(p,M+S*(c+(1-c)*r(X)),_+X*(y-_))}let v=n.length/3;for(let U=0;U<=e;U++){let X=(1-Math.cos(Math.PI*U/e))/2;n.push(p,M-S*.75*(h+(1-h)*o(X)),_+X*(y-_))}let T=M+S*c,N=M-S*.75*h,I=T-N;u.push(p,T+.004,_-.004,p,(T+N)/2,_-I*.32,p,N-.004,_-.004),a.push(b),l.push(v)}for(let p=0;p<t.length-1;p++){for(let S=0;S<e;S++){let b=a[p]+S,v=a[p+1]+S,T=v+1,N=b+1;s.push(b,N,v,v,N,T),b=l[p]+S,v=l[p+1]+S,T=v+1,N=b+1,s.push(b,v,N,v,T,N)}let m=a[p]+e,_=a[p+1]+e,y=l[p+1]+e,M=l[p]+e;s.push(m,M,_,_,M,y)}for(let p=0;p<t.length-1;p++)for(let m=0;m<2;m++){let _=p*3+m,y=(p+1)*3+m;f.push(_,y,_+1,y,y+1,_+1)}let d=t.length-1;for(let p=0;p<e;p++){let m=a[d]+p,_=l[d]+p;s.push(m,m+1,_,m+1,_+1,_),m=a[0]+p,_=l[0]+p,s.push(m,_,m+1,m+1,_,_+1)}let x=new fe;x.setAttribute("position",new Wt(n,3)),x.setIndex(s),x.computeVertexNormals(),x=qn(x),x.scale(.995,1,1),Wg(x,!0);let g=new fe;return g.setAttribute("position",new Wt(u,3)),g.setIndex(f),g.scale(.995,1,1),g.computeVertexNormals(),Gu={wing:x,le:qn(g)},Gu}function LS(){let i=ms,t=[...Xu,...Xu.slice(0,-1).reverse().map(h=>[-h[0],h[1]])],e=t.length-1,n=i[0].z,s=i[i.length-1].z,r=[],o=[],a=[];for(let h of i)for(let u=0;u<=e;u++)r.push(t[u][0]*h.hw,h.bot+t[u][1]*(h.top-h.bot),h.z),o.push(u/e,1-(h.z-n)/(s-n));let l=e+1;for(let h=0;h<i.length-1;h++)for(let u=0;u<e;u++){let f=h*l+u,d=f+1,x=f+l,g=x+1;a.push(f,d,g,f,g,x)}for(let[h,u]of[[0,!1],[i.length-1,!0]]){let f=h*l,d=i[h],x=r.length/3;r.push(0,d.bot,d.z),o.push(.5,u?0:1);for(let g=0;g<e;g++)a.push(...u?[x,f+g,f+g+1]:[x,f+g+1,f+g])}let c=new fe;return c.setAttribute("position",new Wt(r,3)),c.setAttribute("uv",new Wt(o,2)),c.setIndex(a),c.computeVertexNormals(),c}var Vu=[[-4.2,0],[-3.6,.18],[-2.9,.36],[-2.2,.46],[-1.6,.4],[-1.15,.2],[-.8,0]];function DS(){let i=Xl(Vg,2),t=26,e=9,n=Vu[0][0],s=Vu[Vu.length-1][0],r=[],o=[];for(let c=0;c<=t;c++){let h=n+(s-n)*c/t,u=Yr(Vu,h),f=Us(i,h),d=Ng(f.hw,h)+u,x=Ad(f,d)-.02,g=6;for(let p=x;p<6;p+=.01)if(qu(p+.34)>h){g=p;break}g=Math.max(x+.05,Math.min(g,x+1.3));for(let p=0;p<=e;p++){let m=p/e,_=x+(g-x)*m;r.push(_,Ng(_,h)+u*(1-m)**2.4-.008,h)}}let a=e+1;for(let c=0;c<t;c++)for(let h=0;h<e;h++){let u=c*a+h,f=u+1,d=u+a,x=d+1;o.push(u,d,f,f,d,x)}let l=new fe;return l.setAttribute("position",new Wt(r,3)),l.setIndex(o),l.computeVertexNormals(),l}var Wu=null;function NS(){if(Wu)return Wu;let i=[],t=[],e=[],n=[],s=[],r=[],o=[];i.push(qn(Ei(Xl(Vg,2),0,{capStart:!1}))),t.push(qn(Ei(Xl(SS,2),0,{capEnd:!1}))),i.push(qn(Ei([{z:3.8,hw:.64,top:-.1,bot:-.86,n:2.6},{z:4.6,hw:.6,top:-.3,bot:-.8,n:2.6},{z:5.3,hw:.52,top:-.58,bot:-.76,n:2.6},{z:5.6,hw:.4,top:-.6,bot:-.72,n:2.4},{z:5.85,hw:.16,top:-.62,bot:-.68,n:2.2}],0,{capStart:!1}))),s.push(qn(LS()));{let g=[...Xu,...Xu.slice(0,-1).reverse().map(_=>[-_[0],_[1]])],p=(_,y,M=1.03)=>{let S=Us(ms,_),b=y*(g.length-1),v=Math.min(g.length-2,Math.floor(b)),T=b-v,N=g[v][0]+(g[v+1][0]-g[v][0])*T,I=g[v][1]+(g[v+1][1]-g[v][1])*T,U=S.bot+(S.top-S.bot)*.35,X=S.bot+I*(S.top-S.bot);return new R(N*S.hw*M,U+(X-U)*M,_)},m=[];for(let _=0;_<=16;_++){let y=.08+.84*_/16,M=1-Math.abs(2*y-1);m.push(p(-3.42-.3*M,y))}t.push(qn(new ja(new js(m),24,.045,5,!1)))}let{wing:a,le:l}=PS();t.push(l),i.push(...Be(DS())),i.push(...Be(Vl(Ei(bS.map(g=>Us(Kd,g)),ps,{capStart:!1})))),i.push(...Be(ku(Ei(Xl(Qd,2),ps,{capStart:!1}),.5,1)));{let g=Kd[0],p=.12,m={hw:g.hw-p,top:0,bot:g.bot+p,n:2.8},_=(y,M)=>({...Us(Kd,g.z+y),z:g.z+y,hw:g.hw+M,top:g.top,bot:g.bot-M});t.push(...Be(Vl(Ei([_(-.005,.014),_(.25,.016),_(.5,.008)],ps,{capStart:!1,capEnd:!1})))),t.push(...Be(Vl(Ei([{...g,z:g.z-.004},{...m,z:g.z-.004}],ps,{capStart:!1,capEnd:!1})))),n.push(...Be(Vl(Ei([{...m,z:g.z},{...m,z:g.z+.7,hw:m.hw-.06,bot:m.bot+.12},{...m,z:g.z+1.3,hw:m.hw-.14,top:m.top-.1,bot:m.bot+.3}],ps,{capStart:!1}))))}{let g=Qd[0],p=.13,m={hw:g.hw-p,top:g.top-p,bot:.66,n:2.8},_=Xl(Qd,2),y=(M,S)=>{let b=Us(_,g.z+M);return{...b,hw:b.hw+S,top:b.top+S,bot:b.bot-S}};t.push(...Be(ku(Ei([y(-.005,.012),y(.2,.014),y(.42,.008)],ps,{capStart:!1,capEnd:!1}),2,1))),t.push(...Be(ku(Ei([{...g,z:g.z-.004},{...m,z:g.z-.004}],ps,{capStart:!1,capEnd:!1}),2,1))),n.push(...Be(ku(Ei([{...m,z:g.z},{...m,z:g.z+.9,top:m.top-.12,bot:m.bot+.05}],ps,{capStart:!1}),2,1)))}i.push(...Be(Vl(Ei([{z:.1,hw:.1,top:.55,bot:.35,n:.8},{z:.6,hw:.6,top:1,bot:-.15,n:.8},{z:1.3,hw:.8,top:1.15,bot:-.3,n:.8},{z:3.6,hw:.8,top:1.15,bot:-.3,n:.8},{z:4.4,hw:.56,top:1.08,bot:-.26,n:.8},{z:4.9,hw:.36,top:.95,bot:-.15,n:.8}],ps+.5)))),i.push(...Be(Og([1.8,1.3],[.4,.92],[[2.7,0],[4.85,1.62],[6,1.66],[5.95,1.3],[5.2,0]],.2))),i.push(...Be(Og([1.75,-.6],[.6,-.8],[[2.95,0],[4.55,1.22],[5.15,1.24],[4.95,0]],.17)));{let g=[[0,1.04],[.42,1.04],[.66,.98]];for(let y=140;y>=-140;y-=14){let M=.86+.24*Math.max(0,1-Math.abs(y)/30);g.push([pr+Math.cos(y*Math.PI/180)*M,mr+Math.sin(y*Math.PI/180)*M])}g.push([.66,-.16],[.45,-.5],[0,-.5]);let p=new Bn;[...g,...g.slice(1,-1).reverse().map(y=>[-y[0],y[1]])].forEach((y,M)=>M?p.lineTo(y[0],y[1]):p.moveTo(y[0],y[1])),p.closePath();let _=new Ii(p,{depth:.18,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04,bevelSegments:1});_.translate(0,0,5.08),e.push(qn(_))}for(let[g,p,m,_,y]of[[pr,mr,.8,20,0],[0,.66,.44,6,0],[0,-.1,.44,6,0]]){let M=new fn(m*.92,_).rotateZ(y).translate(g,p,5.31),S=new Pi(m*.92,m*1.04,_).rotateZ(y).translate(g,p,5.315);g?(n.push(...Be(M)),t.push(...Be(S))):(n.push(qn(M)),t.push(qn(S)))}for(let g of[.66,-.1])for(let p=-3;p<=3;p++){if(Math.abs(p)<=1)continue;let m=new Re(.62-Math.abs(p)*.06,.025,.02).translate(0,g+p*.1,5.33);t.push(qn(m))}t.push(...Be(Ei([{z:4.9,hw:.68,top:1.18,bot:-.36,n:2.8},{z:5.32,hw:.68,top:1.16,bot:-.34,n:2.8}],pr,{capStart:!1,capEnd:!1}).translate(0,0,0)));let c=ii([[.66,5.3],[.66,5.42],[.62,5.44],[.62,5.6],[.6,5.62],[.58,6],[.54,6.08],[.47,6.06],[.47,5.7]],16);e.push(...Be(c.clone().translate(pr,mr,0))),n.push(...Be(IS(.47,.47,2,pr,mr,5.66,!0))),o.push(...Be(new fn(.44,20).translate(pr,mr,5.74))),r.push(...Be(new Pi(.44,.47,20).translate(pr,mr,5.75)));let h=ii([[.31,5.28],[.32,5.48],[.27,5.5],[.24,5.38]],14);for(let g of[.66,-.1])e.push(qn(h.clone().translate(0,g,0))),o.push(qn(new fn(.25,16).translate(0,g,5.42)));for(let g of[1,-1]){let p=new fn(.1,3);p.rotateZ(g>0?0:Math.PI),r.push(qn(p.translate(g*2.36,mr+.02,5.33)))}let u=Xr;t.push(...Be(ii([[.02,-2.85],[.18,-2.72],[.26,-2.4],[.27,-1.6],[.22,-1.2],[.02,-1.05]],14).translate(u.x,u.y,0))),r.push(...Be(ii([[.275,-2.05],[.275,-1.95]],14).translate(u.x,u.y,0))),t.push(...Be(ii([[.065,u.muzzle],[.075,u.muzzle+.15],[.075,-2.6]],8).translate(u.x,u.y,0))),t.push(...Be(ii([[.1,u.muzzle-.02],[.1,u.muzzle+.14]],8).translate(u.x,u.y,0))),t.push(...Be(ii([[.1,u.muzzle+.5],[.1,u.muzzle+.62]],8).translate(u.x,u.y,0))),r.push(...Be(ii([[.09,u.muzzle+.3],[.09,u.muzzle+.42]],8).translate(u.x,u.y,0))),r.push(...Be(new fn(.05,8).rotateY(Math.PI).translate(u.x,u.y,u.muzzle-.025)));let f=qr;i.push(...Be(ii([[.2,.62],[.3,.95],[.31,2.5],[.26,2.8],[.02,2.85]],14).translate(f.x,f.y,0))),t.push(...Be(ii([[.02,.5],[.22,.55],[.31,.8],[.32,1.05],[.29,1.08]],14).translate(f.x,f.y,0))),t.push(...Be(ii([[.25,2.55],[.27,2.8],[.2,3.05],[.02,3.1]],12).translate(f.x,f.y,0))),t.push(...Be(ii([[.08,f.muzzle],[.085,f.muzzle+.2],[.085,.6]],8).translate(f.x,f.y,0))),t.push(...Be(ii([[.11,f.muzzle-.02],[.11,f.muzzle+.14]],8).translate(f.x,f.y,0))),t.push(...Be(ii([[.12,f.muzzle+.48],[.12,f.muzzle+.6]],8).translate(f.x,f.y,0))),r.push(...Be(ii([[.1,f.muzzle+.3],[.1,f.muzzle+.42]],8).translate(f.x,f.y,0))),r.push(...Be(new fn(.06,8).rotateY(Math.PI).translate(f.x,f.y,f.muzzle-.025))),r.push(...Be(new Qn(.24,.04,6,18).translate(f.x,f.y,.52))),o.push(...Be(new fn(.18,16).rotateY(Math.PI).translate(f.x,f.y,.48))),o.push(...Be(new fn(.2,16).translate(f.x,f.y,3.11)));let d=new Re(.12,.62,1.6);return d.translate(f.x,f.y+.44,1.75),i.push(...Be(d)),Wu={hull:Qe([Wg(Qe(i)),a]),dark:Qe(t),plate:Qe(e),black:Qe(n),glass:Qe(s),glow:Qe(r),nozzle:Qe(o)},Wu}function qg(){let i=AS(),t=NS(),e=new Ae,n=new Bt({color:16777215,map:i.map,emissive:16777215,emissiveMap:i.emissive,emissiveIntensity:1.6,metalness:.15,roughness:.6,envMapIntensity:.6}),s=new Bt({color:4079173,metalness:.55,roughness:.5,side:sn}),r=new Bt({color:3421242,metalness:.5,roughness:.55,flatShading:!0}),o=new Bt({color:921105,metalness:.2,roughness:.85,side:sn}),a=new Bt({color:16777215,map:i.canopy,metalness:.1,roughness:.24,envMapIntensity:.45,emissive:16777215,emissiveMap:i.canopy,emissiveIntensity:.2}),l=new Bt({color:4198416,emissive:16723992,emissiveIntensity:2.2}),c=new Bt({color:2098694,emissive:16777215,emissiveMap:i.nozzle,emissiveIntensity:1.8,side:sn});for(let[u,f]of[["hull",n],["dark",s],["plate",r],["black",o],["glass",a],["glow",l],["nozzle",c]])e.add(new Xt(t[u],f));let h=[];for(let u of[1,-1]){let f=Rn(16728096,1.6);f.position.set(u*pr,mr,6.3),e.add(f),h.push(f)}return e.userData.engines=h,e.userData.muzzles=[new R(Xr.x,Xr.y,Xr.muzzle-.05),new R(-Xr.x,Xr.y,Xr.muzzle-.05),new R(qr.x,qr.y,qr.muzzle-.05),new R(-qr.x,qr.y,qr.muzzle-.05)],e.userData.missileMuzzle=new R(0,-1,-2),e}var gr=Rt.planet,i0=new R(0,-(gr.radius+gr.atmosphere+gr.clearance),0),Yg=new R;function FS(i){return Yg.subVectors(i,i0).length()-gr.radius}function Zr(i){return FS(i)-gr.atmosphere}function ql(i,t){return t.subVectors(i0,i).normalize()}var US=`
  varying vec2 vNdc;
  void main() {
    vNdc = position.xy;
    gl_Position = vec4(position.xy, 1.0, 1.0); // ganz hinten (Tiefe 1): nur dort sichtbar, wo nichts anderes ist
  }
`,BS=`
  uniform mat4 uInvProj;
  uniform mat4 uCamWorld;
  uniform vec3 uUp;      // Einheitsvektor Planetenmitte \u2192 Kamera
  uniform float uH;      // Kamerah\xF6he \xFCber der Oberfl\xE4che (m)
  uniform float uR;      // Planetenradius (m)
  uniform float uA;      // Atmosph\xE4rendicke (m)
  uniform vec3 uSun;     // Richtung zur Sonne
  uniform vec3 uAxis;    // Rotationsachse (Pole)
  uniform float uTime;
  varying vec2 vNdc;

  float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float noise(vec3 x) {
    vec3 i = floor(x); vec3 f = fract(x); f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  // fbm mit Detailbegrenzung: Oktaven, die kleiner als ein Pixel w\xE4ren, entfallen
  float fbm(vec3 p, int oct, float maxFreq) {
    float v = 0.0, a = 0.5, n = 0.0, fr = 1.0;
    for (int i = 0; i < 11; i++) {
      if (i >= oct) break;
      float w = clamp(2.0 - fr / maxFreq, 0.0, 1.0);
      v += a * w * noise(p) + a * (1.0 - w) * 0.5;
      n += a; p = p * 2.07 + vec3(1.7, 9.2, 3.1); a *= 0.5; fr *= 2.07;
    }
    return v / n;
  }

  vec3 surface(vec3 n, float footprint, vec3 d) {
    // Kontinente mit verwirbelten K\xFCsten
    float maxF = 1.0 / max(footprint, 1e-6);
    vec3 q = n * 2.2;
    vec3 warp = vec3(fbm(q + 3.0, 4, maxF), fbm(q + 7.0, 4, maxF), fbm(q + 11.0, 4, maxF));
    float e = fbm(q + warp * 1.6, 11, maxF / 2.2);
    float moist = fbm(n * 5.0 + 20.0, 6, maxF / 5.0);
    float lat = abs(dot(n, uAxis));
    float sea = 0.53;
    vec3 col;
    float spec = 0.0;
    if (e < sea) {
      float dd = smoothstep(sea - 0.12, sea, e);
      col = mix(vec3(0.004, 0.018, 0.06), vec3(0.01, 0.07, 0.11), dd);
      col = mix(col, vec3(0.03, 0.14, 0.16), smoothstep(sea - 0.015, sea, e));
      spec = 1.0;
    } else {
      float h = (e - sea) / (1.0 - sea);
      vec3 forest = vec3(0.025, 0.06, 0.02);
      vec3 grass = vec3(0.07, 0.09, 0.03);
      vec3 desert = vec3(0.32, 0.22, 0.12);
      vec3 rock = vec3(0.12, 0.10, 0.085);
      col = mix(desert, mix(grass, forest, smoothstep(0.5, 0.62, moist)), smoothstep(0.4, 0.55, moist + (lat - 0.3) * 0.3));
      col = mix(col, rock, smoothstep(0.18, 0.32, h));
      col = mix(col, vec3(0.75, 0.78, 0.82), smoothstep(0.34, 0.42, h + lat * 0.15));
      col *= 0.85 + 0.3 * fbm(n * 60.0, 6, maxF / 60.0);
    }
    // Polkappen
    float ice = smoothstep(0.86, 0.9, lat + (fbm(n * 9.0, 4, maxF / 9.0) - 0.5) * 0.12);
    col = mix(col, vec3(0.8, 0.84, 0.9), ice);
    spec *= 1.0 - ice;

    // Beleuchtung
    float ndl = dot(n, uSun);
    float day = smoothstep(-0.06, 0.12, ndl);
    vec3 lit = col * (max(ndl, 0.0) * 2.6 + 0.004);
    // Sonnenglanz auf dem Ozean
    vec3 hlf = normalize(uSun - d);
    lit += spec * vec3(1.0, 0.9, 0.75) * pow(max(dot(n, hlf), 0.0), 220.0) * 2.5 * day;
    // St\xE4dte auf der Nachtseite
    if (e >= sea) {
      float city = smoothstep(0.62, 0.8, fbm(n * 90.0 + 5.0, 6, maxF / 90.0)) * smoothstep(0.45, 0.6, moist);
      lit += vec3(1.0, 0.65, 0.3) * city * 0.35 * (1.0 - smoothstep(-0.15, 0.02, ndl)) * (1.0 - ice);
    }
    // Wolken (ziehen langsam)
    vec3 cq = n * 6.0 + vec3(uTime * 0.0008, 0.0, uTime * 0.0005);
    float c = fbm(cq + fbm(cq * 0.5, 3, maxF / 3.0) * 1.2, 9, maxF / 6.0);
    float cloud = smoothstep(0.5, 0.72, c);
    vec3 cloudCol = vec3(0.9, 0.92, 0.95) * (max(ndl, 0.0) * 2.4 + 0.003);
    lit = mix(lit * (1.0 - cloud * 0.35), cloudCol, cloud * 0.92);
    return lit;
  }

  vec3 rayleigh(float sunUp) {
    // blau am Tag, orange am Terminator
    return mix(vec3(0.9, 0.38, 0.12), vec3(0.28, 0.55, 1.0), smoothstep(-0.05, 0.3, sunUp));
  }

  void main() {
    vec4 v = uInvProj * vec4(vNdc, 1.0, 1.0);
    vec3 d = normalize(mat3(uCamWorld) * (v.xyz / v.w));
    float rc = uR + uH;
    float mu = dot(uUp, d);
    float b = rc * mu;
    float c = uH * (uH + 2.0 * uR);
    float disc = b * b - c;
    vec3 o = uUp * rc;

    if (disc > 0.0 && b < 0.0) {
      // Planet getroffen (numerisch stabile L\xF6sung)
      float t = c / (-b + sqrt(disc));
      vec3 p = o + d * t;
      vec3 n = normalize(p);
      float footprint = t * 0.0015 / uR; // grobe Pixelgr\xF6\xDFe auf der Einheitskugel
      vec3 col = surface(n, footprint, d);
      // Atmosph\xE4rischer Dunst: dicker bei flachem Blickwinkel
      float cosz = max(dot(n, -d), 0.0);
      float haze = 1.0 - exp(-0.1 / (cosz + 0.03));
      float sunUp = dot(n, uSun);
      vec3 hz = rayleigh(sunUp) * (smoothstep(-0.2, 0.25, sunUp) * 0.55 + 0.005);
      col = mix(col, hz, haze * 0.8);
      gl_FragColor = vec4(col, 1.0);
    } else {
      // Am Planeten vorbei: Atmosph\xE4rensaum \xFCber dem Horizont
      float hmin = mu < 0.0 ? rc * sqrt(max(0.0, 1.0 - mu * mu)) - uR : uH;
      float tc = mu < 0.0 ? -b : 0.0;
      vec3 nc = normalize(o + d * tc);
      float sunUp = dot(nc, uSun);
      float lit = smoothstep(-0.25, 0.2, sunUp);
      float dense = exp(-max(hmin, 0.0) / 7000.0);
      float thin = exp(-max(hmin, 0.0) / 22000.0) * 0.35;
      float g = (dense + thin) * step(hmin, uA * 1.4);
      // Vorw\xE4rtsstreuung Richtung Sonne
      float fwd = pow(max(dot(d, uSun), 0.0), 8.0) * 1.5;
      vec3 col = rayleigh(sunUp) * g * lit * (1.1 + fwd);
      float a = clamp(g * (0.25 + 0.75 * lit), 0.0, 1.0);
      gl_FragColor = vec4(col, a);
    }
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,Yu=class{constructor(t,e){this.uniforms={uInvProj:{value:new ce},uCamWorld:{value:new ce},uUp:{value:new R(0,1,0)},uH:{value:1e5},uR:{value:gr.radius},uA:{value:gr.atmosphere},uSun:{value:e.clone().normalize()},uAxis:{value:new R(0,.57,.82).normalize()},uTime:{value:0}},this.mesh=new Xt(new ai(2,2),new dn({uniforms:this.uniforms,vertexShader:US,fragmentShader:BS,transparent:!0,premultipliedAlpha:!0,blending:Uo,blendSrc:Bo,blendDst:Cr,depthWrite:!1,depthTest:!0,fog:!1})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-8,t.add(this.mesh)}update(t,e){let n=this.uniforms;t.updateMatrixWorld(),n.uInvProj.value.copy(t.projectionMatrixInverse),n.uCamWorld.value.copy(t.matrixWorld);let s=Yg.subVectors(t.position,i0),r=s.length();n.uUp.value.copy(s).divideScalar(r),n.uH.value=Math.max(1,r-gr.radius),n.uTime.value=e}};var aa=new R(0,0,-1),a0=new R(0,1,0),Oi=new R,xr=new R,gn=new R,s0=new R,la=new tn,t1=new oi,Zg=new ce;function ns(i,t,e,n){Oi.subVectors(t,i);let s=Oi.lengthSq(),r=0;return s>0&&(r=Math.max(0,Math.min(1,xr.subVectors(e,i).dot(Oi)/s))),gn.copy(i).addScaledVector(Oi,r),gn.distanceToSquared(e)<=n*n}var $g=20,OS=[],ca=class{constructor(t){this.group=t,this.colliders=t.userData.colliders,this.hangarBox=t.userData.hangar,this.scale=t.scale.x,this.radius=t.userData.radius*this.scale,this.center=new R,this.inv=new ce,this.normalMat=new Se,this.buildGrid(),this.refresh()}buildGrid(){let t=this.colliders;if(!t||t.length<24){this.grid=null;return}let e=$g,n=new R(1/0,1/0,1/0),s=new R(-1/0,-1/0,-1/0);for(let h of t)n.min(h.min),s.max(h.max);n.subScalar(e),s.addScalar(e);let r=[12,12,12],o=new R().subVectors(s,n),a=[o.x/r[0],o.y/r[1],o.z/r[2]],l=new Array(r[0]*r[1]*r[2]);for(let h=0;h<l.length;h++)l[h]=[];let c=(h,u)=>Math.max(0,Math.min(r[u]-1,Math.floor((h-n.getComponent(u))/a[u])));for(let h of t){let u=c(h.min.x-e,0),f=c(h.max.x+e,0),d=c(h.min.y-e,1),x=c(h.max.y+e,1),g=c(h.min.z-e,2),p=c(h.max.z+e,2);for(let m=u;m<=f;m++)for(let _=d;_<=x;_++)for(let y=g;y<=p;y++)l[(m*r[1]+_)*r[2]+y].push(h)}this.grid={min:n,max:s,n:r,cell:a,cells:l}}candidates(t,e){let n=this.grid;if(!n||e>$g)return this.colliders;if(t.x<n.min.x||t.y<n.min.y||t.z<n.min.z||t.x>=n.max.x||t.y>=n.max.y||t.z>=n.max.z)return OS;let s=Math.min(n.n[0]-1,Math.floor((t.x-n.min.x)/n.cell[0])),r=Math.min(n.n[1]-1,Math.floor((t.y-n.min.y)/n.cell[1])),o=Math.min(n.n[2]-1,Math.floor((t.z-n.min.z)/n.cell[2]));return n.cells[(s*n.n[1]+r)*n.n[2]+o]}refresh(){this.group.updateMatrixWorld(!0),this.inv.copy(this.group.matrixWorld).invert(),this.normalMat.setFromMatrix4(this.group.matrixWorld),this.group.getWorldPosition(this.center)}near(t,e=0){let n=this.radius+e;return t.distanceToSquared(this.center)<n*n}toLocal(t,e){return e.copy(t).applyMatrix4(this.inv)}pointInside(t,e=0){if(!this.near(t,e))return!1;let n=this.toLocal(t,Oi);e/=this.scale;for(let s of this.candidates(n,e))if(n.x>s.min.x-e&&n.x<s.max.x+e&&n.y>s.min.y-e&&n.y<s.max.y+e&&n.z>s.min.z-e&&n.z<s.max.z+e)return!0;return!1}pushOut(t,e){if(!this.near(t,e+5))return null;let n=this.toLocal(t,xr);e/=this.scale;let s=null;for(let r=0;r<3;r++){let o=null;for(let a of this.candidates(n,e)){if(n.x<=a.min.x-e||n.x>=a.max.x+e||n.y<=a.min.y-e||n.y>=a.max.y+e||n.z<=a.min.z-e||n.z>=a.max.z+e)continue;let l=[[n.x-(a.min.x-e),-1,0,0],[a.max.x+e-n.x,1,0,0],[n.y-(a.min.y-e),0,-1,0],[a.max.y+e-n.y,0,1,0],[n.z-(a.min.z-e),0,0,-1],[a.max.z+e-n.z,0,0,1]],c=l[0];for(let h of l)h[0]<c[0]&&(c=h);o=c;break}if(!o)break;n.x+=o[1]*o[0],n.y+=o[2]*o[0],n.z+=o[3]*o[0],s=new R(o[1],o[2],o[3])}return s?(t.copy(n).applyMatrix4(this.group.matrixWorld),s.applyMatrix3(this.normalMat).normalize()):null}inHangar(t){if(!this.near(t))return!1;let e=this.toLocal(t,Oi),n=this.hangarBox;return e.x>n.min.x&&e.x<n.max.x&&e.y>n.min.y&&e.y<n.max.y&&e.z>n.min.z&&e.z<n.max.z}},Zu=class{constructor(t){this.mesh=Jd("leader"),this.type="player",this.name="Falke 1",t.add(this.mesh),this.radius=Rt.player.radius,this.vel=new R,this.angVel=new R,this.lives=Rt.player.lives,this.score=0,this.reset()}get pos(){return this.mesh.position}get quat(){return this.mesh.quaternion}forward(t=new R){return t.copy(aa).applyQuaternion(this.mesh.quaternion)}reset(){this.alive=!0,this.shieldFocus="even",this.shieldFrac=.5,this.shieldF=Rt.player.shieldMax/2,this.shieldR=Rt.player.shieldMax/2,this.hull=Rt.player.hullMax,this.missiles=Rt.missile.max,this.heat=0,this.overheated=!1,this.laserCd=0,this.missileCd=0,this.muzzleIdx=0,this.speed=0,this.throttle=0,this.input={pitch:0,yaw:0,roll:0},this.boost=Rt.player.boostMax,this.boosting=!1,this.drifting=!1,this.driftAfter=0,this.moveDir=this.moveDir||new R,this.moveDir.set(0,0,0),this.power=[2,2,2],this.powerTarget=[2,2,2],this.powerMode="balance",this.countermeasures=Rt.countermeasure.max,this.cmCd=0,this.lockWarn=0,this.jamUntil=0,this.inHangar=!1,this.lastDamage=-99,this.target=null,this.vel.set(0,0,0),this.angVel.set(0,0,0),this.mesh.visible=!0}spawnAt(t,e){this.reset(),this.mesh.position.copy(t),this.mesh.quaternion.setFromUnitVectors(aa,e.clone().normalize())}powerFactor(t){return this.power[t]/2}setPower(t){let e=Rt.power.presets[t];e&&(this.powerMode=t,this.powerTarget=e.slice())}get engineMul(){return 1-Rt.power.speedPerFactor+Rt.power.speedPerFactor*this.powerFactor(0)}get weaponMul(){return 1-Rt.power.damagePerFactor+Rt.power.damagePerFactor*this.powerFactor(1)}get maxShield(){return Rt.player.shieldMax*(1-Rt.power.shieldPerFactor+Rt.power.shieldPerFactor*this.powerFactor(2))}get shield(){return(this.shieldF||0)+(this.shieldR||0)}set shield(t){let e=this.shieldF||0,n=this.shieldR||0,s=e+n;if(t=Math.max(0,t),t>=s){let r=this.shieldCap(!0),o=this.shieldCap(!1),a=Math.max(0,r-e),l=Math.max(0,o-n),c=a+l,h=t-s;c<=1e-9?(this.shieldF=e+h/2,this.shieldR=n+h/2):(this.shieldF=e+h*a/c,this.shieldR=n+h*l/c)}else s>0&&(this.shieldF=e*t/s,this.shieldR=n*t/s)}shieldCap(t){return this.maxShield*(t?this.shieldFrac:1-this.shieldFrac)}setShieldFocus(t){this.shieldFocus=t}updateShields(t){let e=Rt.shieldFocus,s=(this.shieldFocus==="front"?e.frac:this.shieldFocus==="rear"?1-e.frac:.5)-this.shieldFrac;this.shieldFrac+=Math.sign(s)*Math.min(Math.abs(s),e.blend*t);let r=this.shieldCap(!0),o=this.shieldCap(!1);this.shieldF>r&&(this.shieldR=Math.min(o,this.shieldR+this.shieldF-r),this.shieldF=r),this.shieldR>o&&(this.shieldF=Math.min(r,this.shieldF+this.shieldR-o),this.shieldR=o);let a=e.transfer*t;if(this.shieldFocus==="front")a=Math.min(a,r-this.shieldF,this.shieldR);else if(this.shieldFocus==="rear")a=-Math.min(a,o-this.shieldR,this.shieldF);else{let l=r>0?this.shieldF/r:0,c=o>0?this.shieldR/o:0,h=(l-c)*r*o/Math.max(1e-6,r+o);a=-Math.sign(h)*Math.min(a,Math.abs(h))}a=Math.max(-this.shieldF,Math.min(this.shieldR,a)),this.shieldF+=a,this.shieldR-=a}absorbShield(t,e){if(!e){let o=this.shield;return this.shield=o-t,Math.max(0,t-o)}let s=Oi.subVectors(e,this.pos).dot(this.forward(xr))>=0?"shieldF":"shieldR",r=this[s]-t;return this[s]=Math.max(0,r),Math.max(0,-r)}getWorldPos(t){return t.copy(this.mesh.position)}maneuver(){let t=Rt.player;if(this.boosting)return t.turnAtBoost;let e=this.speed/t.maxSpeed,[n,s]=t.sweetSpot;return e<n?.85+.15*(e/n):e<=s?1:1-(1-t.turnAtFull)*Math.min(1,(e-s)/(1-s))}updateFlight(t,e,n){let s=Rt.player,r=Rt.drift,o=n.sensitivity,a=n.invertPitch?-1:1;for(let S=0;S<3;S++){let b=this.powerTarget[S]-this.power[S];this.power[S]+=Math.sign(b)*Math.min(Math.abs(b),Rt.power.blend*t)}let l=e.value("brake")>.3;e.value("boost")>.3&&l&&this.boost>0&&!this.inHangar&&(this.drifting||this.speed>r.minSpeed)?(this.drifting||this.forward(this.moveDir),this.drifting=!0):(this.drifting&&(this.driftAfter=.7),this.drifting=!1);let h=this.drifting?r.turnMul:this.maneuver(),u=e.axis("pitchUp","pitchDown")*s.pitchRate*o*a*h,f=e.axis("yawLeft","yawRight")*s.yawRate*o*h,d=e.axis("rollLeft","rollRight")*s.rollRate*o;this.input={pitch:u/s.pitchRate,yaw:f/s.yawRate,roll:d/s.rollRate};let x=1-Math.exp(-8*t);this.angVel.x+=(u-this.angVel.x)*x,this.angVel.y+=(f-this.angVel.y)*x,this.angVel.z+=(d-this.angVel.z)*x,la.setFromEuler(t1.set(this.angVel.x*t,this.angVel.y*t,this.angVel.z*t,"XYZ")),this.mesh.quaternion.multiply(la).normalize();let g=this.engineMul;this.throttle+=e.axis("throttleUp","throttleDown")*.7*t,l&&!this.drifting&&(this.throttle-=1.2*t),this.throttle=Math.max(0,Math.min(1,this.throttle));let p=this.throttle*s.maxSpeed*g;if(this.boosting=!1,this.drifting)this.boost=Math.max(0,this.boost-r.boostDrain*t),this.speed=Math.max(0,this.speed-r.decel*t);else{e.value("boost")>.3&&this.boost>0?(p=s.boostSpeed*g,this.boosting=!0,this.boost=Math.max(0,this.boost-s.boostDrain*t)):this.boost=Math.min(s.boostMax,this.boost+s.boostRegen*this.powerFactor(0)*t),l&&(p=0);let S=(this.boosting?s.accel*1.8:s.accel)*(l?1.5:1);this.speed<p?this.speed=Math.min(p,this.speed+S*t):this.speed=Math.max(p,this.speed-S*t)}let m=this.forward(s0);this.drifting||(this.driftAfter>0&&this.moveDir.lengthSq()>.5?(this.driftAfter-=t,this.moveDir.lerp(m,1-Math.exp(-5*t)),this.moveDir.lengthSq()<.01?this.moveDir.copy(m):this.moveDir.normalize()):this.moveDir.copy(m)),this.vel.copy(this.moveDir).multiplyScalar(this.speed),this.mesh.position.addScaledVector(this.vel,t);let _=.5+this.speed/s.boostSpeed*1.6+(this.boosting?.9:0);for(let S of this.mesh.userData.engines)S.scale.setScalar(_*(.9+Math.random()*.2));let y=this.boosting||this.inHangar?0:1,M=this.mesh.userData;if(M.setFoil){let S=1.6*t;M.foil+=Math.max(-S,Math.min(S,y-M.foil)),M.setFoil(M.foil*M.foil*(3-2*M.foil))}}muzzleWorld(t,e){return e.copy(this.mesh.userData.muzzles[t]).applyMatrix4(this.mesh.matrixWorld)}},mn=new R,Ws=new R,$r=new R,Jg=new R;function Kg(i,t){return i.fwd?t.copy(i.fwd):i.forward?i.forward(t):t.set(0,0,-1)}var $u=class{constructor(t,e,n){this.scene=t,this.mesh=e,t.add(e),this.radius=n.radius,this.turnRate=n.turnRate,this.cruise=n.speed,this.maxSpeed=n.maxSpeed,this.fireRange=n.fireRange,this.laserSpeed=n.laserSpeed,this.alive=!0,this.speed=40,this.fwd=new R(0,0,-1),this.prevFwd=new R(0,0,-1),this.vel=new R,this.target=null,this.mode="idle",this.timer=0,this.evadeTimer=0,this.evadeCd=1+Math.random()*2,this.evadeDir=new R,this.mergeTimer=0,this.mergeSide=new R,this.fireCd=1+Math.random(),this.skill=.75+Math.random()*.4,this.lastHit=-99}get pos(){return this.mesh.position}getWorldPos(t){return t.copy(this.mesh.position)}forward(t=new R){return t.copy(this.fwd)}steer(t,e,n){let s=this.fwd.angleTo(t);if(s<1e-4)return;let r=Math.min(1,e*n/s);this.fwd.lerp(t,r).normalize()}startEvade(t=1.4+Math.random()*1.2){this.evadeCd>0||(this.evadeTimer=t,this.evadeCd=t+2.5+Math.random()*2.5,mn.set(Math.random()-.5,Math.random()-.5,Math.random()-.5),mn.addScaledVector(this.fwd,-mn.dot(this.fwd)).normalize(),this.evadeDir.copy(this.fwd).multiplyScalar(.25).add(mn).normalize())}threatenedBy(t){for(let e of t){if(!e||!e.alive)continue;mn.subVectors(this.pos,e.pos);let n=mn.length();if(!(n>520||n<1)&&Kg(e,Ws).dot(mn.divideScalar(n))>.96)return e}return null}pursue(t,e,n){let s=mn.subVectors(t.pos,this.pos),r=s.length(),o=Ws.copy(s).divideScalar(r||1),a=Kg(t,$r),l=t.vel||Jg.set(0,0,0),c=t.speed!==void 0?t.speed:l.length(),u=Jg.copy(t.pos).addScaledVector(l,r/this.laserSpeed*this.skill).sub(this.pos),f=u.length();u.divideScalar(f||1);let d=this.fwd.dot(u),x=-a.dot(o),g=this.cruise;if(this.canFire=r<this.fireRange&&d>.993,this.mergeTimer>0)return e.copy(this.mergeSide),g=this.cruise,this.canFire=!1,g;if(r<320&&x>.55&&this.fwd.dot(o)>.4)return this.mergeTimer=1.6+Math.random()*.8,$r.set(Math.random()-.5,Math.random()-.5,Math.random()-.5),$r.addScaledVector(o,-$r.dot(o)).normalize(),this.mergeSide.copy(o).multiplyScalar(.35).add($r).normalize(),e.copy(this.mergeSide),g;if(r>900)e.copy(u),g=this.maxSpeed;else{let p=$r.copy(t.pos).addScaledVector(a,-110).sub(this.pos).normalize(),m=d>.95?1:.55;e.copy(p).multiplyScalar(1-m).addScaledVector(u,m).normalize(),d>.7&&r<420?g=vi.clamp(c+(r-170)*.25,35,this.maxSpeed):x<-.3?g=this.maxSpeed*.95:g=this.cruise*.85}return g}strafe(t,e,n){let s=mn.subVectors(t,this.pos),r=s.length();return s.divideScalar(r||1),this.mode==="egress"?(e.copy(this.evadeDir),this.canFire=!1,this.timer<=0&&(this.mode="attack"),this.maxSpeed):(e.copy(s),this.canFire=r<n+this.fireRange&&this.fwd.dot(s)>.985,r<n+160&&(this.mode="egress",this.timer=4+Math.random()*2,Ws.set(Math.random()-.5,Math.random()-.5,Math.random()-.5),Ws.addScaledVector(s,-Ws.dot(s)).normalize(),this.evadeDir.copy(s).multiplyScalar(-.6).add(Ws).normalize()),r>1200?this.maxSpeed:this.cruise)}avoid(t,e,n,s){let r=50+this.speed*.9;for(let a of e.hulls)a.near(this.pos,200)&&(mn.copy(this.pos).addScaledVector(this.fwd,r),a.pointInside(mn,18)&&a!==n&&(Ws.subVectors(this.pos,a.center).normalize(),t.addScaledVector(Ws,2.5).normalize(),this.mergeTimer=0));if(s)for(let a of s){if(a===this||!a.alive)continue;mn.subVectors(this.pos,a.pos);let l=mn.length();l<30&&l>.01&&t.addScaledVector(mn,(30-l)/(30*l)).normalize()}let o=Zr(this.pos);o<700&&t.addScaledVector(ql(this.pos,mn),-3*(1-o/700)).normalize(),this.pos.length()>Rt.arenaRadius-300&&t.copy(this.pos).negate().normalize()}move(t,e,n,s,r=1){this.steer(t,this.turnRate*r,n),this.speed+=(e-this.speed)*Math.min(1,1.2*n),this.vel.copy(this.fwd).multiplyScalar(this.speed),this.pos.addScaledVector(this.vel,n);for(let l of s.hulls)l.pushOut(this.pos,this.radius);let o=mn.subVectors(this.fwd,this.prevFwd).divideScalar(Math.max(n,.001));this.prevFwd.copy(this.fwd);let a=Ws.set(0,1,0).applyQuaternion(this.mesh.quaternion);a.addScaledVector(o,.8).addScaledVector(this.fwd,-a.dot(this.fwd)).normalize(),Zg.lookAt($r.set(0,0,0),this.fwd,a),la.setFromRotationMatrix(Zg),this.mesh.quaternion.slerp(la,Math.min(1,7*n)),this.mesh.updateMatrixWorld()}fireAt(t,e,n,s,r){let a=this.mesh.userData.muzzles;this.muzzleIdx=((this.muzzleIdx||0)+1)%a.length;let l=a[this.muzzleIdx].clone().applyMatrix4(this.mesh.matrixWorld);mn.copy(e);let c=.03/this.skill;mn.x+=(Math.random()-.5)*c,mn.y+=(Math.random()-.5)*c,mn.z+=(Math.random()-.5)*c,mn.normalize(),n.fire(l,mn,r,1.5,s,this.team),t.audio.laser(this.team==="enemy",l.distanceTo(t.camera.position))}updateEngines(){let t=.5+this.speed/this.maxSpeed*1.4;for(let e of this.mesh.userData.engines||[])e.scale.setScalar(t*1.6*(.9+Math.random()*.2))}},HS=0,Ju=class extends $u{constructor(t,e,n){let s=Rt.enemyFighter;super(t,qg(),{radius:s.radius,turnRate:s.turnRate,speed:s.speed,maxSpeed:s.maxSpeed,fireRange:s.fireRange,laserSpeed:s.laserSpeed}),this.id=++HS,this.team="enemy",this.cruiser=e,this.type="fighter",this.bomber=!!(n&&n.station&&n.station.alive&&Math.random()<s.bomberShare),this.name=this.bomber?"Blutfalke-Bomber":"Blutfalke-J\xE4ger",this.hp=s.hp,this.maxHp=this.hp,this.mode="launch",this.timer=2.2,this.retarget=0,this.lock=0,this.missileCd=6+Math.random()*8;let r=e.group.userData.launch,o=r.pos.clone().add(new R((Math.random()-.5)*20,0,(Math.random()-.5)*40));o.applyMatrix4(e.group.matrixWorld),this.mesh.position.copy(o),this.fwd.copy(r.dir).transformDirection(e.group.matrixWorld),this.prevFwd.copy(this.fwd),this.mesh.quaternion.setFromUnitVectors(aa,this.fwd),this.speed=60}damage(t,e){this.alive&&(this.hp-=t,this.lastHit=e.time,this.hp<=0?(this.alive=!1,e.onFighterDestroyed(this)):Math.random()<.6&&this.startEvade())}chooseTarget(t){if(this.bomber&&t.station&&t.station.alive)return t.station;let e=null,n=1/0;for(let s of t.friendlies()){let r=s.pos.distanceTo(this.pos)*(s===t.player?.75:1);r<n&&(n=r,e=s)}return e}update(t,e){let n=Rt.enemyFighter,s=xr;this.timer-=t,this.fireCd-=t,this.evadeCd-=t,this.evadeTimer-=t,this.mergeTimer-=t,this.retarget-=t,this.missileCd-=t;let r=this.cruise;this.canFire=!1;let o=!1;if(this.mode==="launch")s.copy(this.fwd),r=n.speed,this.timer<=0&&(this.mode="attack");else{(this.retarget<=0||!this.target||!this.target.alive||this.target===e.player&&e.playerInOwnHangar)&&(this.target=this.chooseTarget(e),this.retarget=4+Math.random()*3),this.evadeTimer<=0&&Math.random()<t*1.5&&this.threatenedBy(e.friendlies())&&this.startEvade();let a=this.target;if(this.evadeTimer>0)s.copy(this.evadeDir),r=this.maxSpeed,Math.random()<t*.8&&this.evadeDir.applyAxisAngle(this.fwd,Math.PI*(.5+Math.random()));else if(a)if(a.type==="station")r=this.strafe(a.center,s,a.size),this.canFire&&this.fireCd<=0&&(this.fireCd=n.fireCooldown*(.7+Math.random()*.5),this.fireAt(e,gn.subVectors(a.center,this.pos).normalize(),e.enemyLasers,n.laserDamage,n.laserSpeed));else{if(r=this.pursue(a,s,t),this.canFire&&this.fireCd<=0){this.fireCd=n.fireCooldown*(.8+Math.random()*.6);let l=a.pos.distanceTo(this.pos);gn.copy(a.pos).addScaledVector(a.vel,l/n.laserSpeed*this.skill).sub(this.pos).normalize(),this.fireAt(e,gn,e.enemyLasers,n.laserDamage,n.laserSpeed)}if(a===e.player&&!this.bomber&&e.player.alive&&!e.player.inHangar){let l=Rt.enemyMissile;gn.subVectors(a.pos,this.pos);let c=gn.length();!(e.time<(e.player.jamUntil||0))&&c<l.lockRange&&this.fwd.dot(gn.divideScalar(c||1))>l.lockCone&&(o=!0,this.lock+=t,this.lock>=l.lockTime&&this.missileCd<=0&&e.fireEnemyMissile(this)&&(this.lock=0,this.missileCd=l.cooldown*(.8+Math.random()*.5)))}}else{gn.subVectors(this.cruiser.center,this.pos);let l=gn.length();s.copy(gn).normalize(),l<this.cruiser.hull.radius+300&&s.cross(a0).normalize(),r=this.cruise*.8}}o?e.player&&(e.player.lockWarn=Math.max(e.player.lockWarn,Math.min(1,this.lock/Rt.enemyMissile.lockTime))):this.lock=Math.max(0,this.lock-t*2),this.avoid(s,e,this.mode==="launch"?this.cruiser.hull:null,e.fighters),this.move(s,r,t,e,this.evadeTimer>0?1.25:1),this.updateEngines()}dispose(){this.wrecked||this.scene.remove(this.mesh)}},Qg=[[-26,2,22],[26,2,22],[-52,4,44],[52,4,44]],Ku=class extends $u{constructor(t,e){let n=Rt.wingman;super(t,Jd("wing"),{radius:n.radius,turnRate:n.turnRate,speed:n.speed,maxSpeed:n.maxSpeed,fireRange:n.fireRange,laserSpeed:Rt.laser.speed}),this.index=e,this.team="friend",this.type="wingman",this.name=n.callsigns[e]||"Falke "+(e+2),this.shield=n.shield,this.hull=n.hull,this.hp=n.shield+n.hull,this.maxHp=this.hp,this.order="cover",this.orderTarget=null,this.kills=0,this.skill=.85+Math.random()*.25}dock(t,e,n){this.mesh.position.copy(t),this.fwd.copy(e),this.prevFwd.copy(e),this.launchDir=n.clone(),this.mesh.quaternion.setFromUnitVectors(aa,e),this.mode="docked",this.speed=0,this.vel.set(0,0,0),this.mesh.userData.setFoil&&(this.mesh.userData.foil=0,this.mesh.userData.setFoil(0)),this.mesh.updateMatrixWorld()}launch(t){this.mode="launchWait",this.timer=t}damage(t,e){!this.alive||this.mode==="docked"||(this.lastHit=e.time,this.shield>0?(this.shield-=t,this.shield<0&&(this.hull+=this.shield,this.shield=0)):this.hull-=t,this.hp=Math.max(0,this.shield)+Math.max(0,this.hull),this.hull<=0?(this.alive=!1,e.onWingmanDestroyed(this)):Math.random()<.5&&this.startEvade())}chooseTarget(t){let e=t.fighters.filter(u=>u.alive),n=t.player,s=(u,f,d=null)=>{let x=null,g=f;for(let p of e){if(d&&!d(p))continue;let m=p.pos.distanceTo(u);m<g&&(g=m,x=p)}return x};if(this.order==="attack"&&this.orderTarget&&this.orderTarget.alive)return this.orderTarget;this.order==="attack"&&(this.order="free");let r=n.alive&&!t.playerInOwnHangar;if(this.order==="cover"&&r)return s(n.pos,900,u=>u.target===n)||s(this.pos,600,u=>u.target===this);if(this.order==="defend"&&t.station&&t.station.alive)return s(t.station.center,2200)||s(this.pos,1200);let o=t.station&&t.station.alive?s(t.station.center,1100):null,a=n.alive?s(n.pos,700,u=>u.target===n):null,l=s(this.pos,900);if(l)return l;let c=s(this.pos,3200),h=[a,o,c].filter(Boolean);return h.length?h[this.index%h.length]:null}update(t,e){let n=Rt.wingman,s=xr,r=e.player;this.timer-=t,this.fireCd-=t,this.evadeCd-=t,this.evadeTimer-=t,this.mergeTimer-=t,this.retarget=(this.retarget||0)-t,this.canFire=!1;let o=this.cruise;if(this.mode==="docked"){this.updateEngines();return}if(this.mode==="launchWait"){this.timer<=0&&(this.mode="launch",this.timer=5),this.updateEngines();return}if(this.mode==="launch"){s.copy(this.launchDir),o=n.speed,this.speed=Math.min(this.speed+35*t,n.speed),this.timer<=0&&!e.carrier.inHangar(this.pos)&&(this.mode="fly"),this.fwd.copy(this.launchDir),this.vel.copy(this.fwd).multiplyScalar(this.speed),this.pos.addScaledVector(this.vel,t),this.mesh.updateMatrixWorld(),this.updateEngines(),this.updateFoil(t,0);return}if(this.evadeTimer<=0&&Math.random()<t*1.2&&this.threatenedBy(e.fighters)&&this.startEvade(),this.retarget<=0||!this.target||!this.target.alive){let c=this.target;c&&c.alive&&c.type==="fighter"&&c.pos.distanceTo(this.pos)<1e3&&(this.order!=="attack"||c===this.orderTarget)||(this.target=this.chooseTarget(e)),this.retarget=2+Math.random()*1.5}let a=this.target;if(this.evadeTimer>0)s.copy(this.evadeDir),o=this.maxSpeed;else if(a&&a.type==="fighter"){if(o=this.pursue(a,s,t),this.canFire&&this.fireCd<=0){this.fireCd=n.fireCooldown*(.8+Math.random()*.5);let c=a.pos.distanceTo(this.pos);gn.copy(a.pos).addScaledVector(a.vel,c/Rt.laser.speed).sub(this.pos).normalize(),this.fireAt(e,gn,e.wingLasers,n.laserDamage,Rt.laser.speed)}}else if(a){let c=a.getWorldPos(s0);o=this.strafe(c,s,(a.radius||10)+40),this.canFire&&this.fireCd<=0&&(this.fireCd=n.fireCooldown,this.fireAt(e,gn.subVectors(c,this.pos).normalize(),e.wingLasers,n.laserDamage,Rt.laser.speed))}else if(r.alive&&!e.playerInOwnHangar){let c=Qg[this.index%Qg.length],h=gn.set(c[0],c[1],c[2]).applyQuaternion(r.quat).add(r.pos),u=r.forward(s0);h.addScaledVector(u,40);let f=h.sub(this.pos),d=f.length();s.copy(f).divideScalar(d||1),d<60&&s.lerp(u,1-d/60).normalize();let x=f.dot(u);this.catchUp=d>250,o=vi.clamp(r.speed+x*.6,20,this.catchUp?Rt.player.boostSpeed:this.maxSpeed),r.boosting&&(o=Math.max(o,r.speed))}else{let c=e.station&&e.station.alive?e.station.center:e.carrier.center;gn.subVectors(c,this.pos),s.copy(gn).normalize(),gn.length()<900&&s.cross(a0).normalize()}if(this.avoid(s,e,null,e.wingmen),r.alive){gn.subVectors(this.pos,r.pos);let c=gn.length();c<18&&c>.01&&s.addScaledVector(gn,1/c).normalize()}let l=r.boosting||this.catchUp&&!a&&this.evadeTimer<=0;(a||this.evadeTimer>0)&&(this.catchUp=!1),this.move(s,Math.min(o,l?Rt.player.boostSpeed:this.maxSpeed),t,e,this.evadeTimer>0?1.25:1),this.updateEngines(),this.updateFoil(t,a||this.evadeTimer>0?1:r.boosting?0:1),e.time-this.lastHit>3&&(this.shield=Math.min(n.shield,this.shield+10*t)),this.hp=Math.max(0,this.shield)+Math.max(0,this.hull)}updateFoil(t,e){let n=this.mesh.userData;if(!n.setFoil)return;let s=1.6*t;n.foil+=Math.max(-s,Math.min(s,e-n.foil)),n.setFoil(n.foil*n.foil*(3-2*n.foil))}dispose(){this.wrecked||this.scene.remove(this.mesh)}},r0=class{constructor(t,e){this.cruiser=t,this.type="turret",this.name="Gesch\xFCtzturm",this.mesh=Zm(),this.mesh.position.set(...e.pos),this.mesh.quaternion.setFromUnitVectors(a0,new R(...e.up));let n=1.5;this.mesh.scale.setScalar(n/t.group.scale.x),t.group.add(this.mesh),this.radius=6*n,this.hp=Rt.cruiser.turretHp,this.maxHp=this.hp,this.alive=!0,this.cd=Math.random()*Rt.cruiser.turretCooldown,this.worldPos=new R,this.inv=new ce}refresh(){this.mesh.updateMatrixWorld(!0),this.mesh.localToWorld(this.worldPos.set(0,5,0)),this.inv.copy(this.mesh.matrixWorld).invert()}getWorldPos(t){return t.copy(this.worldPos)}damage(t,e){this.alive&&(this.hp-=t,this.hp<=0&&(this.alive=!1,this.mesh.userData.head.visible=!1,e.onTurretDestroyed(this)))}update(t,e){if(!this.alive)return;this.cd-=t;let n=null,s=Rt.cruiser.turretRange;for(let f of e.friendlies()){let d=this.worldPos.distanceTo(f.pos);d<s&&(s=d,n=f)}if(!n)return;let r=s/420,o=Oi.copy(n.pos).addScaledVector(n.vel,r*.85),a=xr.copy(o).applyMatrix4(this.inv);a.y-=5;let l=this.mesh.userData.head,c=this.mesh.userData.barrels;l.rotation.y=Math.atan2(-a.x,-a.z);let h=Math.hypot(a.x,a.z),u=Math.atan2(a.y,h);if(c.rotation.x=Math.max(-.05,u),!(u<.04)&&this.cd<=0){this.cd=Rt.cruiser.turretCooldown*(.7+Math.random()*.6);let f=gn.subVectors(o,this.worldPos).normalize();f.x+=(Math.random()-.5)*.03,f.y+=(Math.random()-.5)*.03,f.z+=(Math.random()-.5)*.03,f.normalize();let d=this.worldPos.clone().addScaledVector(f,9);e.fireTurretLaser(d,f,Rt.cruiser.turretDamage)}}},o0=class{constructor(t){this.cruiser=t,this.type="reactor",this.name="Reaktorkern";let e=t.group.userData.reactor;this.data=e,this.radius=e.radius*t.group.scale.x,this.hp=Rt.cruiser.reactorHp,this.maxHp=this.hp,this.alive=!0,this.worldPos=new R}refresh(){this.data.group.getWorldPosition(this.worldPos)}getWorldPos(t){return t.copy(this.worldPos)}damage(t,e){this.alive&&(this.hp-=t,this.hp<=0&&(this.alive=!1,this.cruiser.startDying(e,"reactor")))}update(t,e){let n=2+Math.sin(e*(this.hp<this.maxHp?12:3))*.8;this.data.mat.emissiveIntensity=n,this.data.core.rotation.y+=t*.6,this.data.core.rotation.x+=t*.3}},jg={shield:{name:"Schildgenerator",hp:()=>Rt.cruiser.shieldGenHp},bridge:{name:"Br\xFCcke",hp:()=>Rt.cruiser.bridgeHp},hangar:{name:"Hangar",hp:()=>Rt.cruiser.hangarHp}},Yl=class{constructor(t,e,n){this.cruiser=t,this.type="subsystem",this.kind=e,this.name=jg[e].name+" \xB7 "+t.name,this.object=n.object||null,this.local=n.center&&n.center.isVector3?n.center.clone():new R(...n.center||[0,0,0]),this.radius=(n.radius||10)*t.group.scale.x,this.hp=jg[e].hp(),this.maxHp=this.hp,this.alive=!0,this.worldPos=new R,this.refresh()}refresh(){this.worldPos.copy(this.local).applyMatrix4(this.cruiser.group.matrixWorld)}getWorldPos(t){return t.copy(this.worldPos)}get shielded(){return this.kind==="bridge"&&this.cruiser.shieldGens.some(t=>t.alive)}damage(t,e,n=!0){if(!(!this.alive||!this.cruiser.alive||this.cruiser.dying)){if(this.shielded){n&&e.hud.message("Br\xFCcke ist abgeschirmt \u2013 zerst\xF6re zuerst beide Schildgeneratoren (Kuppeln)!",2,"warn","bridgeShield");return}this.hp-=t,this.hp<=0&&(this.hp=0,this.alive=!1,e.onSubsystemDestroyed(this))}}},ha=class{constructor(t,e,n){this.scene=t,this.group=e,this.index=n,this.type="cruiser",this.name="Zerst\xF6rer "+["Alpha","Beta","Gamma","Delta","Epsilon"][n%5],t.add(e),this.hull=new ca(e),this.center=this.hull.center,this.radius=e.userData.radius*e.scale.x*.35,this.wreck=!1,this.hp=Rt.cruiser.hullHp,this.maxHp=this.hp,this.alive=!0,this.dying=!1,this.dieTimer=0,this.spawnTimer=3+n*2.5,this.fighters=new Set,this.turrets=e.userData.turretMounts.map(r=>new r0(this,r)),this.reactor=new o0(this),e.updateMatrixWorld(!0);let s=e.userData.subsystems||{};this.shieldGens=(s.shieldGens||[]).map(r=>new Yl(this,"shield",r)),this.bridge=s.bridge?new Yl(this,"bridge",s.bridge):null,this.hangarSys=s.hangarSystem?new Yl(this,"hangar",s.hangarSystem):null,this.subsystems=[...this.shieldGens,this.bridge,this.hangarSys].filter(Boolean),this.hangarDestroyed=!1;for(let r of this.turrets)r.refresh();this.reactor.refresh()}getWorldPos(t){return t.copy(this.center)}damage(t,e){!this.alive||this.dying||(this.hp-=t,this.hp<=0&&this.startDying(e,"hull"))}startDying(t,e){this.dying||!this.alive||(this.dying=!0,this.dieTimer=3.2,t.onCruiserDying(this,e))}randomHullPoint(t){let e=this.hull.colliders[Math.floor(Math.random()*this.hull.colliders.length)];return t.set(e.min.x+Math.random()*(e.max.x-e.min.x),e.max.y,e.min.z+Math.random()*(e.max.z-e.min.z)),Math.random()<.5&&(t.y=e.min.y),t.applyMatrix4(this.group.matrixWorld)}update(t,e,n){if(this.wreck){this.updateWreck(t,e);return}if(this.alive){if(this.reactor.update(t,n),this.dying){if(this.dieTimer-=t,Math.random()<t*10){let s=this.randomHullPoint(new R);e.effects.explosion(s,2+Math.random()*2),e.audio.explosion(1.5,s.distanceTo(e.camera.position))}this.dieTimer<=0&&e.onCruiserDestroyed(this);return}for(let s of this.turrets)s.update(t,e);this.spawnTimer-=t,this.spawnTimer<=0&&(this.spawnTimer=Rt.cruiser.spawnInterval*(.8+Math.random()*.4),!this.hangarDestroyed&&this.fighters.size<Rt.cruiser.maxFightersPerCruiser&&e.fighters.length<Rt.cruiser.maxFightersTotal&&e.spawnFighter(this))}}};ha.prototype.becomeWreck=function(i){this.alive=!1,this.dying=!1,this.wreck=!0,this.wreckTime=0,this.falling=!1,this.burnedUp=!1,this.vel=new R((Math.random()-.5)*4,(Math.random()-.5)*2,(Math.random()-.5)*4),this.tumble=new R((Math.random()-.5)*.012,(Math.random()-.5)*.006,(Math.random()-.5)*.01);for(let e of this.turrets)e.alive=!1;for(let e of this.subsystems)e.alive=!1;this.materials=new Set,this.group.traverse(e=>{e.isPointLight&&(e.visible=!1),e.isSprite&&(e.visible=!1),e.material&&e.material.blending===_n&&(e.visible=!1),e.isMesh&&e.material&&this.materials.add(e.material)});for(let e of this.materials)e.isMeshBasicMaterial&&e.color.multiplyScalar(.15),e.isMeshStandardMaterial&&(e.color.multiplyScalar(.6),e.emissiveIntensity=0);this.fires=[];let t=new ce().copy(this.group.matrixWorld).invert();for(let e=0;e<7;e++){let n=Rn(16742954,40+Math.random()*50);n.position.copy(this.randomHullPoint(new R).applyMatrix4(t)),this.group.add(n),this.fires.push(n)}this.heatGlow=Rn(16738848,1),this.heatGlow.visible=!1,this.group.add(this.heatGlow),this.heat=0};ha.prototype.updateWreck=function(i,t){let e=Rt.planet;this.wreckTime+=i;let n=Zr(this.center);if(!this.falling&&n<e.fallZone&&(this.falling=!0,t.hud.message(this.name+" ist man\xF6vrierunf\xE4hig und st\xFCrzt auf den Planeten!",3.5,"alert")),this.falling){let s=e.gravity*(n<0?2.2:1);this.vel.addScaledVector(ql(this.center,Oi),s*i),n<0&&this.vel.multiplyScalar(1-.08*i),this.tumble.x+=(.015-this.tumble.x)*i*.2}this.group.position.addScaledVector(this.vel,i),this.group.rotateX(this.tumble.x*i),this.group.rotateY(this.tumble.y*i),this.group.rotateZ(this.tumble.z*i),this.hull.refresh();for(let s of this.fires)s.material.opacity=.55+Math.random()*.45;if(Math.random()<i*(this.falling&&n<0?4:1.4)){let s=this.randomHullPoint(new R);t.effects.explosion(s,1.5+Math.random()*2),t.audio.explosion(1.2,s.distanceTo(t.camera.position))}if(n<0){this.heat=Math.min(1,-n/1500);let s=this.group.scale.x;this.heatGlow.visible=!0,this.heatGlow.scale.setScalar((300+this.heat*500)/s),this.heatGlow.material.opacity=.35+this.heat*.6,this.heatGlow.position.copy(this.group.worldToLocal(Oi.copy(this.center).addScaledVector(ql(this.center,xr),120)));for(let o of this.materials)o.isMeshStandardMaterial&&(o.emissiveMap&&(o.emissiveMap=null,o.needsUpdate=!0),o.emissive.setRGB(1,.35,.08),o.emissiveIntensity=this.heat*1.4);if(Math.random()<i*12){let o=this.randomHullPoint(new R);t.effects.explosion(o,1+this.heat*1.5)}let r=Math.max(0,Math.min(1,(-n-2200)/1500));if(r>0){for(let o of this.materials)o.transparent=!0,o.opacity=1-r;for(let o of this.fires)o.material.opacity*=1-r;this.heatGlow.material.opacity*=1-r*.7}r>=1&&(this.burnedUp=!0,t.onWreckGone(this,"burned"))}else!this.falling&&this.wreckTime>30&&(this.burnedUp=!0,t.onWreckGone(this,"breakup"))};var Zl=class{constructor(t,e,n){this.scene=t,this.mesh=e,this.vel=n.clone(),this.spin=new R((Math.random()-.5)*4,(Math.random()-.5)*3,(Math.random()-.5)*6),this.alive=!0,this.life=2.5+Math.random()*2.5,this.falling=!1,this.heat=0;for(let s of e.userData.engines||[])s.visible=!1;this.mats=new Set,e.traverse(s=>{s.isMesh&&s.material&&s.material.isMeshStandardMaterial&&this.mats.add(s.material)});for(let s of this.mats)s.color.multiplyScalar(.5);this.fire=Rn(16740384,6),e.add(this.fire),this.plasma=Rn(16742960,1),this.plasma.visible=!1,e.add(this.plasma)}get pos(){return this.mesh.position}update(t,e){let n=Rt.planet,s=Zr(this.mesh.position);if(!this.falling&&s<n.fallZone&&(this.falling=!0),this.falling?this.vel.addScaledVector(ql(this.mesh.position,Oi),n.gravity*(s<0?3:1.5)*t):this.life-=t,this.mesh.position.addScaledVector(this.vel,t),la.setFromEuler(t1.set(this.spin.x*t,this.spin.y*t,this.spin.z*t)),this.mesh.quaternion.multiply(la),this.fire.material.opacity=.5+Math.random()*.5,Math.random()<.7&&e.effects.trail(this.mesh.position,s<0?16756832:9079434,s<0?1.4:1),s<0){this.heat=Math.min(1,-s/600),this.plasma.visible=!0,this.plasma.scale.setScalar(8+this.heat*22),this.plasma.material.opacity=.5+this.heat*.5;for(let r of this.mats)r.emissive.setRGB(1,.4,.1),r.emissiveIntensity=this.heat*1.5;e.effects.trail(this.mesh.position,16736288,1.8),s<-1400&&(e.effects.explosion(this.mesh.position.clone(),.8),this.alive=!1)}else!this.falling&&this.life<=0&&(e.effects.explosion(this.mesh.position.clone(),1.4),e.audio.explosion(1.1,this.mesh.position.distanceTo(e.camera.position)),this.alive=!1);for(let r of e.hulls)if(r.pointInside(this.mesh.position,2)){e.effects.explosion(this.mesh.position.clone(),1.4),this.alive=!1;break}}dispose(){this.scene.remove(this.mesh)}},$l=class{constructor(t,e,n,s,r,o=Rt.missile,a=16752720){this.cfg=o,this.color=a,this.mesh=Nm(),this.scene=t,t.add(this.mesh),this.mesh.position.copy(e),this.prev=e.clone(),this.dir=n.clone().normalize(),this.target=s,this.speed=Math.max(60,r),this.life=o.life,this.alive=!0,this.mesh.quaternion.setFromUnitVectors(aa,this.dir),this.arm=.15}update(t,e){let n=this.cfg;if(this.life-=t,this.arm-=t,this.speed=Math.min(n.speed,this.speed+260*t),this.target&&this.target.alive&&this.arm<=0){let s=this.target.getWorldPos(Oi),r=xr.subVectors(s,this.mesh.position).normalize(),o=this.dir.angleTo(r);if(o>1e-4){let a=Math.min(1,n.turnRate*t/o);this.dir.lerp(r,a).normalize()}}this.prev.copy(this.mesh.position),this.mesh.position.addScaledVector(this.dir,this.speed*t),this.mesh.quaternion.setFromUnitVectors(aa,this.dir),Math.random()<.9&&e.effects.trail(this.mesh.position,this.color,.6),this.life<=0&&e.explodeMissile(this,null)}dispose(){this.scene.remove(this.mesh)}},Qu=class{constructor(t,e){this.scene=t,this.group=e,t.add(e),e.updateMatrixWorld(!0),this.hull=new ca(e),this.center=this.hull.center,this.type="station",this.name="Raumstation Kranich",this.size=e.userData.radius*e.scale.x*.75,this.radius=this.size,this.hp=Rt.station.hp,this.maxHp=this.hp,this.alive=!0,this.vel=new R,this.rotors=e.userData.rotors||[],this.fires=[],this.lastWarn=-99}get pos(){return this.center}getWorldPos(t){return t.copy(this.center)}damage(t,e,n){if(this.alive){if(this.hp-=t,n&&this.fires.length<14&&Math.random()<.04){let s=Rn(16742954,25+Math.random()*25);s.position.copy(this.group.worldToLocal(n.clone())),this.group.add(s),this.fires.push(s)}e.time-this.lastWarn>12&&(this.lastWarn=e.time,e.hud.message("Die Station wird angegriffen! ("+Math.max(0,Math.round(100*this.hp/this.maxHp))+" %)",2.5,"alert"),e.audio.alarm()),this.hp<=0&&(this.hp=0,this.alive=!1,e.onStationDestroyed(this))}}update(t){this.rotors.forEach((e,n)=>{e.rotation.y+=t*(n%2?-.02:.025)});for(let e of this.fires)e.material.opacity=.5+Math.random()*.5}};var Xs=new R,Jl=new R,l0=new R,c0=new tn,h0=Rt.arenaRadius;function e1(i,t){i.scale.setScalar(t),i.traverse(e=>{e.isPointLight&&(e.distance*=t)}),i.updateMatrixWorld(!0)}var ju=class{constructor(t,e,n,s,r){this.settings=e,this.input=n,this.audio=s,this.hud=r,this.state="menu",this.time=0,this.cameraMode="chase",this.renderer=new iu({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.toneMapping=Ir,this.renderer.toneMappingExposure=1.05,this.scene=new Sr,this.scene.background=new ue(131850),this.camera=new Vn(70,window.innerWidth/window.innerHeight,.5,3e4),this.sky=fg(this.scene),this.planet=new Yu(this.scene,Iu);let o=new ko(this.renderer);this.scene.environment=o.fromScene(new fu,.04).texture,this.scene.environmentIntensity=.35,o.dispose(),this.composer=new cu(this.renderer),this.composer.addPass(new hu(this.scene,this.camera)),this.bloom=new qo(new bt(window.innerWidth,window.innerHeight),.7,.45,.92),this.composer.addPass(this.bloom),this.zoomBlur=new Xo(dg),this.composer.addPass(this.zoomBlur),this.composer.addPass(new uu),this.speedLines=new Pu(this.scene),this.boostFx=0,this.effects=new Cu(this.scene),this.playerLasers=new kr(this.scene,4251903,160),this.wingLasers=new kr(this.scene,5298431,200),this.enemyLasers=new kr(this.scene,16724e3,220),this.turretLasers=new kr(this.scene,16734752,120);for(let a of this.turretLasers.items)a.mesh.scale.set(2.2,2.2,1.6);this.player=new Zu(this.scene),this.cockpit=Fm(),this.cockpit.visible=!1,this.player.mesh.add(this.cockpit),this.cockpitLight=this.cockpit.userData.light,this.renderer.localClippingEnabled=!0,this.cockpitClip=[0,1,2,3,4,5].map(()=>new gi),this.applyCockpitClip(),this.player.mesh.add(this.cockpitLight),this.cockpitTimer=0,this.carrierGroup=null,this.cruisers=[],this.fighters=[],this.wingmen=[],this.station=null,this.wrecks=[],this.missiles=[],this.enemyMissiles=[],this.flares=[],this.hulls=[],this.endReason="",window.addEventListener("resize",()=>this.onResize()),this.buildWorld(),this.player.mesh.visible=!1}onResize(){let t=window.innerWidth,e=window.innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.composer.setSize(t,e)}clearWorld(){this.carrierGroup&&this.scene.remove(this.carrierGroup),this.station&&this.scene.remove(this.station.group),this.station=null;for(let t of this.cruisers)this.scene.remove(t.group);for(let t of this.fighters)t.dispose();for(let t of this.wingmen)t.dispose();this.wingmen=[];for(let t of this.missiles)t.dispose();for(let t of this.enemyMissiles)t.dispose();for(let t of this.wrecks)t.dispose();this.cruisers=[],this.fighters=[],this.missiles=[],this.enemyMissiles=[],this.flares=[],this.wrecks=[],this.hulls=[],this.playerLasers.clear(),this.wingLasers.clear(),this.enemyLasers.clear(),this.turretLasers.clear()}buildWorld(){this.clearWorld(),this.carrierGroup=zm(),e1(this.carrierGroup,Rt.scale.carrier),this.scene.add(this.carrierGroup),this.carrier=new ca(this.carrierGroup),this.carrier.name="Tr\xE4ger Bastion",this.hulls.push(this.carrier);let t=ag();t.position.set(...Rt.station.position),this.station=new Qu(this.scene,t),this.hulls.push(this.station.hull);let e=[new R(-2900,450,-5200),new R(2900,-150,-5600),new R(300,-1500,-6900),new R(-4200,300,-1800),new R(4500,200,-2500)],n=Math.min(Rt.cruiser.count,e.length);for(let s=0;s<n;s++){let r=$m(),o=e[s];r.position.copy(o),e1(r,Rt.scale.cruiser);let a=Xs.copy(this.station.center).sub(o).setY(0).normalize();r.rotation.y=Math.atan2(-a.x,-a.z)+(s%2?.3:-.3);let l=new ha(this.scene,r,s);this.cruisers.push(l),this.hulls.push(l.hull)}}carrierSpawn(t){let e=this.carrierGroup.userData,n=e.spawns&&e.spawns[t]||e.spawn,s=n.pos.clone().applyMatrix4(this.carrierGroup.matrixWorld),r=n.dir.clone().transformDirection(this.carrierGroup.matrixWorld);return e.spawns||(s.x+=(t%2?1:-1)*Math.ceil(t/2)*16),{pos:s,dir:r}}friendlies(){if(this._friendliesTime===this.time&&this._friendlies)return this._friendlies;let t=[];this._friendliesTime=this.time,this._friendlies=t,this.player.alive&&!this.playerInOwnHangar&&t.push(this.player);for(let e of this.wingmen)e.alive&&e.mode!=="docked"&&e.mode!=="launchWait"&&t.push(e);return t}newGame(){this.buildWorld(),this.player.lives=Rt.player.lives,this.player.score=0,this.kills={fighters:0,turrets:0,cruisers:0,subsystems:0,squad:0},this.endReason="";let t=new R(0,0,-1).transformDirection(this.carrierGroup.matrixWorld);for(let e=0;e<Rt.wingman.count;e++){let n=new Ku(this.scene,e),s=this.carrierSpawn(e+1);n.dock(s.pos,s.dir,t),this.wingmen.push(n)}this.squadLaunched=!1,this.respawnPlayer(),this.state="playing",this.endTimer=0,this.pendingEnd=null,this.time=0,this.hud.message("Staffel Falke: Starte aus dem Hangar! Schub mit "+this.hud.bindingHint("throttleUp")+" \u2013 deine 4 Fl\xFCgelm\xE4nner folgen dir.",6),this.hud.message("Verteidige die Raumstation und vernichte die feindlichen Zerst\xF6rer (Reaktor im Hangar oder Br\xFCcke nach den Schildgeneratoren)!",8)}respawnPlayer(){let{pos:t,dir:e}=this.carrierSpawn(0);this.player.spawnAt(t,e),this.player.mesh.updateMatrixWorld(!0),this.playerInOwnHangar=!0,this.enemyHangar=null,this.respawnTimer=0,this.snapCamera()}firePlayerLaser(){let t=this.player,e=Rt.laser;if(t.laserCd>0)return;if(this.enemyHangar){this.audio.denied(),this.hud.message("Im feindlichen Hangar: nur Raketen einsetzbar!",1.5,"warn","onlyMissiles"),t.laserCd=.4;return}if(t.overheated){this.audio.denied(),t.laserCd=.3;return}t.laserCd=1/e.fireRate,t.heat+=e.heatPerShot,t.heat>=100&&(t.heat=100,t.overheated=!0,this.hud.message("Laser \xFCberhitzt!",1.5,"warn","overheat"));let n=t.muzzleWorld(t.muzzleIdx,Xs);t.muzzleIdx=(t.muzzleIdx+1)%t.mesh.userData.muzzles.length;let s=t.forward(Jl),r=l0.copy(t.pos).addScaledVector(s,350),o=this.leadPoint(t.target);if(o){let l=o.clone().sub(t.pos);l.length()<900&&l.normalize().dot(s)>.985&&(r=o)}let a=r.clone().sub(n).normalize();this.playerLasers.fire(n,a,e.speed,e.life,e.damage*t.weaponMul,"player",t.vel),this.audio.laser(!1)}firePlayerMissile(){let t=this.player;if(t.missileCd>0)return;if(t.missiles<=0){this.audio.denied(),this.hud.message("Keine Raketen mehr \u2013 fliege zum Hangar des Tr\xE4gers zum Aufmunitionieren!",3,"warn","noMissiles"),t.missileCd=.5;return}t.missileCd=Rt.missile.cooldown,t.missiles--;let e=null;this.enemyHangar&&this.enemyHangar.reactor.alive?e=this.enemyHangar.reactor:t.target&&t.target.alive&&this.isLockable(t.target)&&(e=t.target);let n=t.mesh.userData.missileMuzzle.clone().applyMatrix4(t.mesh.matrixWorld),s=new $l(this.scene,n,t.forward(Xs),e,t.speed+40);this.missiles.push(s),this.audio.missile(),t.missiles===0&&this.hud.message("Letzte Rakete abgefeuert!",2,"warn")}fireEnemyMissile(t){let e=Rt.enemyMissile,n=this.player;if(!n.alive||this.playerInOwnHangar||this.enemyMissiles.filter(o=>o.alive).length>=e.maxActive)return!1;let s=t.mesh.userData.missileMuzzle?t.mesh.userData.missileMuzzle.clone().applyMatrix4(t.mesh.matrixWorld):t.pos.clone(),r=new $l(this.scene,s,t.fwd,n,t.speed+30,e,16732224);return r.shooter=t,this.enemyMissiles.push(r),this.audio.missile(),this.hud.message("RAKETE IM ANFLUG! T\xE4uschk\xF6rper mit "+this.hud.bindingHint("countermeasure")+"!",2.5,"alert","incoming"),!0}fireCountermeasure(){let t=this.player;if(t.cmCd>0)return;if(t.countermeasures<=0){this.audio.denied(),this.hud.message("Keine T\xE4uschk\xF6rper mehr \u2013 Hangar des Tr\xE4gers f\xFCllt auf",2,"warn","cm"),t.cmCd=.5;return}t.countermeasures--,t.cmCd=Rt.countermeasure.cooldown;let e={alive:!0,pos:t.forward(new R).multiplyScalar(-10).add(t.pos),vel:t.vel.clone().multiplyScalar(.25),life:Rt.countermeasure.flareLife,getWorldPos(r){return r.copy(this.pos)}};this.flares.push(e);let n=0;for(let r of this.enemyMissiles)r.alive&&r.target===t&&(r.target=e,r.decoyed=!0,n++);for(let r of this.fighters)r.lock=0;t.jamUntil=this.time+Rt.countermeasure.jamTime;let s=e.pos;for(let r=0;r<4;r++)Jl.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(10).add(s),this.effects.flash(Jl.clone(),6),this.effects.sparks(Jl.clone(),16769184,14);this.audio.beep(1500,.12,.25,"square"),this.hud.message(n?"T\xE4uschk\xF6rper \u2013 "+n+(n>1?" Raketen":" Rakete")+" abgelenkt!":"T\xE4uschk\xF6rper ausgesto\xDFen ("+t.countermeasures+" \xFCbrig)",2,"good","cm")}powerControls(t){let e=this.player;for(let[s,r,o]of[["shieldFront","front","Schild nach VORN geb\xFCndelt \u2013 Angriff"],["shieldRear","rear","Schild nach HINTEN geb\xFCndelt \u2013 gegen Verfolger"]])if(t.pressed(s)){let a=e.shieldFocus===r?"even":r;e.setShieldFocus(a),this.hud.message(a===r?o:"Schild: AUSGEGLICHEN",1.8,"good","shieldFocus"),this.audio.beep(a==="even"?520:780,.08,.2,"triangle")}let n=[["powerEngines","engines","Energie: ANTRIEB \u2013 mehr Tempo und Boost"],["powerWeapons","weapons","Energie: WAFFEN \u2013 mehr Laserschaden, schnellere K\xFChlung"],["powerShields","shields","Energie: SCHILDE \u2013 st\xE4rkere Schilde, schnelleres Aufladen"],["powerBalance","balance","Energie: AUSGEGLICHEN"]];for(let[s,r,o]of n)if(t.pressed(s)){let a=e.powerMode===r&&r!=="balance"?"balance":r;e.setPower(a),this.hud.message(a===r?o:"Energie: AUSGEGLICHEN",1.8,"good","power"),this.audio.beep(a==="balance"?660:880,.08,.2,"triangle")}}isLockable(t){let e=this.player,n=t.getWorldPos(Xs),s=Jl.subVectors(n,e.pos);return s.length()>2500?!1:s.normalize().dot(e.forward(l0))>.5}fireEnemyLaser(t,e,n){this.enemyLasers.fire(t,e,420,1.6,n,"enemy"),this.audio.laser(!0,t.distanceTo(this.camera.position))}fireTurretLaser(t,e,n){this.turretLasers.fire(t,e,420,2,n,"turret"),this.audio.laser(!0,t.distanceTo(this.camera.position)*.8)}leadPoint(t){if(!t||!t.alive)return null;let e=t.getWorldPos(new R);if(t.vel){let n=e.distanceTo(this.player.pos);e.addScaledVector(t.vel,n/Rt.laser.speed)}return e}explodeMissile(t,e){let n=e||t.mesh.position;this.effects.explosion(n.clone(),1.2),this.audio.explosion(1,n.distanceTo(this.camera.position)),t.alive=!1}allTargets(){let t=[];for(let e of this.fighters)e.alive&&t.push(e);for(let e of this.cruisers)if(!(!e.alive||e.dying)){t.push(e);for(let n of e.subsystems)n.alive&&t.push(n);for(let n of e.turrets)n.alive&&t.push(n)}return t}cycleTarget(){let t=this.player,e=t.forward(new R),n=this.allTargets().map(r=>{let o=r.getWorldPos(new R).sub(t.pos),a=o.length(),c=(1-o.normalize().dot(e))*3+a/1500+(r.type==="fighter"?0:r.type==="subsystem"?.3:r.type==="turret"?.5:.8);return{t:r,score:c}}).sort((r,o)=>r.score-o.score);if(!n.length){t.target=null;return}let s=n.findIndex(r=>r.t===t.target);t.target=n[(s+1)%Math.min(n.length,8)].t,this.audio.lock()}autoTarget(){let t=this.player;if(t.target&&t.target.alive&&!t.target.dying)return;t.target=null;let e=t.forward(new R),n=null,s=1/0;for(let r of this.fighters){if(!r.alive)continue;let o=r.pos.clone().sub(t.pos),a=o.length(),l=o.normalize().dot(e);if(l<.8||a>1200)continue;let c=(1-l)*5+a/1200;c<s&&(s=c,n=r)}t.target=n}spawnFighter(t){let e=new Ju(this.scene,t,this);this.fighters.push(e),t.fighters.add(e)}onFighterDestroyed(t){let e=Zr(t.pos)<Rt.planet.fallZone+400;if(Math.random()<(e?.8:.45)?(t.wrecked=!0,this.wrecks.push(new Zl(this.scene,t.mesh,t.vel)),this.effects.explosion(t.pos.clone(),.6)):this.effects.explosion(t.pos.clone(),1.4),this.audio.explosion(1.2,t.pos.distanceTo(this.camera.position)),t.killedByWing){this.kills.squad++;return}this.player.score+=Rt.enemyFighter.score,this.kills.fighters++,this.hud.message("J\xE4ger zerst\xF6rt +"+Rt.enemyFighter.score,1.2,"good")}onWingmanDestroyed(t){Math.random()<.5?(t.wrecked=!0,this.wrecks.push(new Zl(this.scene,t.mesh,t.vel)),this.effects.explosion(t.pos.clone(),.7,"blue")):this.effects.explosion(t.pos.clone(),1.4,"blue"),this.audio.explosion(1.2,t.pos.distanceTo(this.camera.position));let e=this.wingmen.filter(n=>n.alive).length;this.hud.message(t.name+" abgeschossen! Staffel: "+e+" Fl\xFCgelm\xE4nner \xFCbrig",3,"alert")}onSubsystemDestroyed(t){let e=t.cruiser,n=Rt.cruiser;this.kills.subsystems++,this.effects.explosion(t.worldPos.clone(),t.kind==="bridge"?6:3.5),this.audio.explosion(2.5,t.worldPos.distanceTo(this.camera.position)),this.player.target===t&&(this.player.target=null),t.kind==="shield"?(t.object&&(t.object.visible=!1),this.player.score+=n.shieldGenScore,e.shieldGens.every(s=>!s.alive)?this.hud.message("Schild der Br\xFCcke von "+e.name+" ausgefallen \u2013 die Br\xFCcke ist jetzt angreifbar!",3.5,"good"):this.hud.message("Schildgenerator zerst\xF6rt +"+n.shieldGenScore+" \u2013 noch einer!",2.5,"good")):t.kind==="hangar"?(e.hangarDestroyed=!0,this.player.score+=n.hangarScore,this.hud.message("Hangar von "+e.name+" zerst\xF6rt +"+n.hangarScore+" \u2013 dort starten keine J\xE4ger mehr!",3.5,"good"),this.addFires(e,t,5)):t.kind==="bridge"&&(this.addFires(e,t,6),e.startDying(this,"bridge"))}addFires(t,e,n){let s=new ce().copy(t.group.matrixWorld).invert();for(let r=0;r<n;r++){let o=Rn(16742954,(20+Math.random()*30)/t.group.scale.x),a=e.worldPos.clone().add(new R(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(e.radius*1.2));o.position.copy(a.applyMatrix4(s)),t.group.add(o)}}onStationDestroyed(t){for(let e=0;e<8;e++){let n=t.center.clone().add(new R(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(t.size*1.4));this.effects.explosion(n,6)}this.effects.explosion(t.center.clone(),12),this.audio.explosion(5,t.center.distanceTo(this.camera.position)*.5),this.hud.message("DIE RAUMSTATION IST ZERST\xD6RT!",5,"alert"),t.group.traverse(e=>{e.isMesh&&e.material&&e.material.isMeshStandardMaterial&&(e.material.color.multiplyScalar(.35),e.material.emissiveIntensity=0)}),this.pendingEnd||(this.endReason="station",this.endTimer=5,this.pendingEnd="gameover")}onTurretDestroyed(t){this.effects.explosion(t.worldPos.clone(),1.6),this.audio.explosion(1.3,t.worldPos.distanceTo(this.camera.position)),this.player.score+=Rt.cruiser.turretScore,this.kills.turrets++,this.hud.message("Gesch\xFCtzturm zerst\xF6rt +"+Rt.cruiser.turretScore,1.2,"good")}onCruiserDying(t,e){e==="reactor"?this.hud.message("REAKTOR ZERST\xD6RT! "+t.name+" explodiert \u2013 raus aus dem Hangar!",3.5,"alert"):e==="bridge"?this.hud.message("BR\xDCCKE ZERST\xD6RT! "+t.name+" ist f\xFChrungslos und bricht auseinander!",3.5,"good"):this.hud.message(t.name+" bricht auseinander!",3,"alert"),this.effects.explosion(t.reactor.worldPos.clone(),4),this.audio.explosion(3,t.reactor.worldPos.distanceTo(this.camera.position)),t.reactor.data.group.visible=!1}onCruiserDestroyed(t){t.alive=!1,t.dying=!1;for(let e=0;e<6;e++){let n=t.randomHullPoint(new R);this.effects.explosion(n,5)}this.effects.explosion(t.reactor.worldPos.clone(),10),this.audio.explosion(5,t.center.distanceTo(this.camera.position)*.5),t.becomeWreck(this),this.player.score+=Rt.cruiser.score,this.kills.cruisers++,this.hud.message(t.name+" vernichtet! +"+Rt.cruiser.score,3,"good"),this.player.alive&&t.hull.inHangar(this.player.pos)&&this.killPlayer("Mit dem Zerst\xF6rer explodiert"),this.enemyHangar===t&&(this.enemyHangar=null),(this.player.target===t||this.player.target&&this.player.target.cruiser===t)&&(this.player.target=null),this.cruisers.every(e=>!e.alive)&&this.pendingEnd!=="gameover"&&(this.endTimer=7,this.pendingEnd="victory")}onWreckGone(t,e){if(e==="breakup"){for(let n=0;n<6;n++)this.effects.explosion(t.randomHullPoint(new R),5);this.audio.explosion(4,t.center.distanceTo(this.camera.position)*.5)}else this.hud.message("Wrack von "+t.name+" ist in der Atmosph\xE4re vergl\xFCht",3);t.wreck=!1,this.scene.remove(t.group),this.hulls=this.hulls.filter(n=>n!==t.hull)}damagePlayer(t,e=null){let n=this.player;if(!n.alive||this.playerInOwnHangar)return;n.lastDamage=this.time,this.hud.flashDamage();let s=n.absorbShield(t,e);this.audio.hit(s<t),n.hull-=s,n.hull<30&&this.audio.alarm(),n.hull<=0&&this.killPlayer("Abgeschossen")}killPlayer(t){let e=this.player;e.alive&&(e.alive=!1,e.hull=0,e.mesh.visible=!1,this.effects.explosion(e.pos.clone(),2.5,"blue"),this.audio.explosion(2.5,0),e.lives--,this.hud.message(t+"!",3,"alert"),e.lives>0?(this.respawnTimer=3.5,this.hud.message("Neuer J\xE4ger startet aus dem Hangar\u2026 ("+e.lives+" \xFCbrig)",3.5)):(this.endTimer=3,this.pendingEnd||(this.pendingEnd="gameover",this.endReason="lives")))}update(t){if(this.input.update(),this.state==="playing"){if(this.input.pressed("pause")){this.hud.showPause();return}this.time+=t,this.updatePlaying(t)}else this.state==="menu"?(this.time+=t,this.updateMenuCamera(t),this.effects.update(t)):this.state==="paused"&&this.input.pressed("pause")&&!this.hud.adminOpen()&&this.hud.resume();this.render()}updatePlaying(t){let e=this.player,n=this.input;if(n.pressed("camera")&&this.setCameraMode(this.cameraMode==="chase"?"cockpit":"chase"),e.alive){e.inHangar=this.playerInOwnHangar,e.updateFlight(t,n,this.settings);for(let a of this.hulls){let l=a.pushOut(e.pos,e.radius);if(l){let c=-e.vel.dot(l);c>25&&!this.playerInOwnHangar?(this.damagePlayer(c*.35),this.effects.sparks(e.pos.clone(),16765056,20)):c>25&&this.effects.sparks(e.pos.clone(),16765056,8),c>5&&(e.speed*=.5)}}let s=e.pos.length();s>h0&&(this.hud.message("Einsatzgebiet verlassen \u2013 kehre um!",1.5,"warn","arena"),s>h0+300&&e.pos.setLength(h0+300)),this.updateAtmosphere(t),e.mesh.updateMatrixWorld();let r=this.playerInOwnHangar;this.playerInOwnHangar=this.carrier.inHangar(e.pos),this.playerInOwnHangar&&this.serviceInHangar(t,!r);let o=this.enemyHangar;this.enemyHangar=null;for(let a of this.cruisers)a.alive&&a.hull.inHangar(e.pos)&&(this.enemyHangar=a);this.enemyHangar&&this.enemyHangar!==o&&(this.hud.message("Feindlicher Hangar! Nur Raketen \u2013 ziele auf den Reaktorkern!",3,"alert"),this.enemyHangar.reactor.alive&&(e.target=this.enemyHangar.reactor)),!this.enemyHangar&&e.target&&e.target.type==="reactor"&&(e.target=null),e.laserCd-=t,e.missileCd-=t,e.cmCd-=t,this.powerControls(n),e.heat=Math.max(0,e.heat-Rt.laser.coolRate*e.powerFactor(1)*t*(n.value("fireLaser")>.3?.35:1)),e.overheated&&e.heat<=Rt.laser.overheatResume&&(e.overheated=!1),e.alive&&n.value("fireLaser")>.3&&this.firePlayerLaser(),e.alive&&n.pressed("fireMissile")&&this.firePlayerMissile(),e.alive&&n.pressed("countermeasure")&&this.fireCountermeasure(),n.pressed("nextTarget")&&this.cycleTarget(),this.autoTarget(),this.squadCommands(n),e.updateShields(t),this.time-e.lastDamage>Rt.player.shieldRegenDelay&&(e.shield=Math.min(e.maxShield,e.shield+Rt.player.shieldRegenRate*e.powerFactor(2)*t)),e.shield>e.maxShield&&(e.shield=e.maxShield),this.audio.setEngine(!0,e.speed/Rt.player.boostSpeed,e.boosting)}else this.audio.setEngine(!1,0,!1),this.respawnTimer>0&&(this.respawnTimer-=t,this.respawnTimer<=0&&(this.respawnPlayer(),this.hud.message("Bereit zum Start!",2,"good")));!this.squadLaunched&&e.alive&&!this.playerInOwnHangar&&(this.squadLaunched=!0,this.wingmen.forEach((s,r)=>s.launch(.6+r*.55)),this.hud.message("Falke 2 bis 5: Starten \u2013 wir folgen dir, Anf\xFChrer!",3,"good"));for(let s of this.wingmen)s.alive&&s.update(t,this);this.station&&this.station.update(t);for(let s of this.cruisers)s.update(t,this,this.time);e.lockWarn=0;for(let s of this.fighters)s.alive&&s.update(t,this);for(let s of this.missiles)s.alive&&s.update(t,this);for(let s of this.flares)s.life-=t,s.pos.addScaledVector(s.vel,t),s.life<=0?s.alive=!1:Math.random()<.7&&this.effects.trail(s.pos,16769184,.5);this.flares=this.flares.filter(s=>s.alive);for(let s of this.enemyMissiles)s.alive&&s.update(t,this);for(let s of this.wrecks)s.alive&&s.update(t,this);this.playerLasers.update(t),this.wingLasers.update(t),this.enemyLasers.update(t),this.turretLasers.update(t),this.collisions(),this.fighters=this.fighters.filter(s=>s.alive?!0:(s.dispose(),s.cruiser.fighters.delete(s),!1)),this.wingmen=this.wingmen.filter(s=>s.alive?!0:(s.dispose(),!1)),this.missiles=this.missiles.filter(s=>s.alive?!0:(s.dispose(),!1)),this.enemyMissiles=this.enemyMissiles.filter(s=>s.alive?!0:(s.dispose(),!1)),this.wrecks=this.wrecks.filter(s=>s.alive?!0:(s.dispose(),!1)),this.effects.update(t),this.updateCamera(t),this.endTimer>0&&(this.endTimer-=t,this.endTimer<=0&&(this.state=this.pendingEnd,this.audio.setEngine(!1,0,!1),this.hud.showEnd(this.pendingEnd==="victory",this))),this.hud.update(this,t)}squadCommands(t){let e=this.player,n=this.wingmen.filter(r=>r.alive),s=(r,o,a)=>{for(let l of n)l.order=r,l.orderTarget=o,l.retarget=0,r!=="attack"&&(l.target=null);this.hud.message(a,2.5,"good","squadCmd"),this.audio.lock()};if(!n.length){(t.pressed("cmdAttack")||t.pressed("cmdCover")||t.pressed("cmdDefend"))&&this.hud.message("Keine Fl\xFCgelm\xE4nner mehr",2,"warn","squadCmd");return}t.pressed("cmdAttack")&&(e.target&&e.target.alive?s("attack",e.target,"Staffel: Greift mein Ziel an \u2013 "+e.target.name+"!"):s("free",null,"Staffel: Freie Jagd \u2013 greift jeden Gegner an!")),t.pressed("cmdCover")&&s("cover",null,"Staffel: Formation \u2013 gebt mir Deckung!"),t.pressed("cmdDefend")&&s("defend",null,"Staffel: Verteidigt die Station!")}updateAtmosphere(t){let e=this.player,n=Rt.planet,s=Zr(e.pos);if(e.atmoAlt=s,s<0){this.hud.message("ATMOSPH\xC4RE! H\xFClle \xFCberhitzt \u2013 steig auf!",1.2,"alert","atmo");let r=n.heatDamage*(1+Math.min(3,-s/500))*t;e.lastDamage=this.time,e.shield>0?e.shield=Math.max(0,e.shield-r*2):e.hull-=r,Math.random()<.8&&this.effects.trail(e.pos,16742960,.6),Math.random()<t*3&&this.audio.hit(e.shield>0),e.hull<30&&this.audio.alarm(),e.hull<=0&&this.killPlayer("In der Atmosph\xE4re vergl\xFCht")}else s<n.fallZone&&this.hud.message("Planetenn\xE4he \u2013 Atmosph\xE4re "+Math.round(s)+" m unter dir",1.2,"warn","atmo")}serviceInHangar(t,e){let n=this.player;n.missiles<Rt.missile.max?(n.missiles=Rt.missile.max,this.audio.refill(),this.hud.message("Hangar: Raketen aufmunitioniert ("+Rt.missile.max+"/"+Rt.missile.max+")",2.5,"good")):e&&this.time>3&&this.hud.message("Im Hangar des Tr\xE4gers \u2013 Schiff wird gewartet",2),n.shield=n.maxShield,n.countermeasures<Rt.countermeasure.max&&(n.countermeasures=Rt.countermeasure.max),n.hull=Math.min(Rt.player.hullMax,n.hull+30*t),n.heat=Math.max(0,n.heat-60*t)}friendlyLaserHit(t,e){let n=t.prev,s=t.mesh.position;for(let r of this.fighters)if(r.alive&&ns(n,s,r.pos,r.radius+.5))return!e&&r.hp<=t.damage&&(r.killedByWing=!0),r.damage(t.damage,this),this.effects.sparks(s.clone(),8448255,8),this.audio.impact(s.distanceTo(this.camera.position)),!0;for(let r of this.cruisers)if(!(!r.alive||!r.hull.near(s,40))){for(let o of r.turrets)if(o.alive&&ns(n,s,o.worldPos,o.radius))return o.damage(t.damage,this),this.effects.sparks(s.clone(),8448255,8),!0;for(let o of r.subsystems)if(o.alive&&ns(n,s,o.worldPos,o.radius))return o.damage(t.damage,this,e),this.effects.sparks(s.clone(),o.shielded?6336767:16755296,o.shielded?6:10),!0;if(r.reactor.alive&&ns(n,s,r.reactor.worldPos,r.reactor.radius))return this.effects.sparks(s.clone(),16777215,6),e&&this.hud.message("Reaktor ist abgeschirmt \u2013 nur Raketen wirken!",2,"warn","reactorShield"),!0;if(r.hull.pointInside(s))return r.damage(e?2:1,this),this.effects.sparks(s.clone(),16755296,5),!0}for(let r of this.hulls)if(r.pointInside(s))return this.effects.sparks(s.clone(),8438015,4),!0;return!1}collisions(){let t=this.player;for(let e of this.playerLasers.items)e.active&&this.friendlyLaserHit(e,!0)&&this.playerLasers.kill(e);for(let e of this.wingLasers.items)e.active&&this.friendlyLaserHit(e,!1)&&this.wingLasers.kill(e);for(let e of[this.enemyLasers,this.turretLasers])for(let n of e.items){if(!n.active)continue;let s=n.mesh.position;if(t.alive&&ns(n.prev,s,t.pos,t.radius+.8)){this.damagePlayer(n.damage,n.prev),this.effects.sparks(s.clone(),t.shield>0?6336767:16752704,10),e.kill(n);continue}let r=!1;for(let o of this.wingmen)if(o.alive&&o.mode!=="docked"&&ns(n.prev,s,o.pos,o.radius+.8)){o.damage(n.damage,this),this.effects.sparks(s.clone(),o.shield>0?6336767:16752704,8),r=!0;break}if(!r&&this.station&&this.station.alive&&this.station.hull.pointInside(s)&&(this.station.damage(n.damage*Rt.station.laserMul,this,s),this.effects.sparks(s.clone(),16744512,6),r=!0),!r){for(let o of this.hulls)if(o.pointInside(s)){this.effects.sparks(s.clone(),16736320,3),r=!0;break}}r&&e.kill(n)}for(let e of this.missiles){if(!e.alive)continue;let n=e.prev,s=e.mesh.position;for(let r of this.cruisers)if(!(!r.alive||!r.reactor.alive)&&ns(n,s,r.reactor.worldPos,r.reactor.radius+1)){r.reactor.damage(Rt.missile.damage*(5/6),this),r.reactor.alive&&this.hud.message("Reaktor getroffen! Noch ein Treffer!",2,"good"),this.explodeMissile(e,s);break}if(e.alive){for(let r of this.allTargets()){if(r.type==="cruiser")continue;let o=r.getWorldPos(Xs);if(ns(n,s,o,r.radius+1.5)){r.damage(Rt.missile.damage,this),this.explodeMissile(e,s);break}}if(e.alive){for(let r of this.cruisers)if(r.alive&&r.hull.pointInside(s)){r.damage(Rt.missile.damage*.8,this),this.explodeMissile(e,s);break}e.alive&&this.hulls.some(r=>r.pointInside(s))&&this.explodeMissile(e,s)}}}for(let e of this.enemyMissiles){if(!e.alive)continue;e.target===t&&(!t.alive||this.playerInOwnHangar)&&(e.target=null,e.decoyed=!0);let n=e.prev,s=e.mesh.position;if(e.decoyed){if(e.target&&e.target.alive&&ns(n,s,e.target.pos,8)?this.explodeMissile(e,s):e.target&&!e.target.alive&&(e.target=null),!e.alive)continue}else if(t.alive&&!this.playerInOwnHangar&&ns(n,s,t.pos,t.radius+3)){this.explodeMissile(e,s),this.damagePlayer(Rt.enemyMissile.damage,n),this.hud.message("Raketentreffer!",1.5,"alert","incoming");continue}this.hulls.some(r=>r.pointInside(s))&&this.explodeMissile(e,s)}if(t.alive)for(let e of this.fighters)e.alive&&e.pos.distanceToSquared(t.pos)<(e.radius+t.radius)**2&&(e.damage(999,this),this.damagePlayer(40,e.pos))}chaseTarget(t,e){let n=this.player;if(this.cameraMode==="cockpit")t.copy(this.cockpit.userData.eye).applyQuaternion(n.quat).add(n.pos),e.copy(n.quat);else{let s=13+n.speed/Rt.player.boostSpeed*4;t.set(0,3.6,s).applyQuaternion(n.quat).add(n.pos),c0.setFromAxisAngle(l0.set(1,0,0),-.06),e.copy(n.quat).multiply(c0)}}snapCamera(){this.chaseTarget(this.camera.position,this.camera.quaternion)}updateCamera(t){let e=this.player;if(e.alive){let n=Xs,s=c0.clone();this.chaseTarget(n,s),this.cameraMode==="cockpit"?(this.camera.position.copy(n),this.camera.quaternion.copy(s)):(this.camera.position.lerp(n,1-Math.exp(-10*t)),this.camera.quaternion.slerp(s,1-Math.exp(-8*t)));let r=this.cameraMode==="cockpit";e.mesh.visible=!0,this.cockpit.visible=r;for(let a of e.mesh.userData.canopyParts)a.visible=!r;if(this.setHullHidden(r),e.mesh.updateMatrixWorld(),this.updateCockpitClip(r),r&&(this.cockpitTimer-=t,this.cockpitTimer<=0&&(this.cockpitTimer=.1,this.cockpit.userData.update(this,e))),this.boostFx+=((e.boosting?1:0)-this.boostFx)*Math.min(1,(e.boosting?3:2)*t),this.boostFx>.05){let a=this.boostFx*.06;this.camera.position.x+=(Math.random()-.5)*a,this.camera.position.y+=(Math.random()-.5)*a}this.speedLines.update(this.camera.position,e.vel,this.boostFx),this.cockpitLight.intensity=r?.6:0;let o=(r?this.cockpit.userData.fov:68)+e.speed/Rt.player.boostSpeed*(r?4:10)+this.boostFx*8;Math.abs(this.camera.fov-o)>.05&&(this.camera.fov+=(o-this.camera.fov)*Math.min(1,3*t),this.camera.updateProjectionMatrix())}else this.boostFx=0,this.speedLines.hide(),this.camera.position.addScaledVector(Xs.subVectors(this.camera.position,e.pos).normalize(),8*t),this.camera.lookAt(e.pos)}setHullHidden(t){let e=this.player;if(t!==!!this.hullHidden){this.hullHidden=t;for(let n of e.mesh.children)n===this.cockpit||n===this.cockpitLight||(t?(n.userData.visBeforeCockpit=n.visible,n.visible=!1):n.userData.visBeforeCockpit!==void 0&&(n.visible=n.userData.visBeforeCockpit,delete n.userData.visBeforeCockpit))}}applyCockpitClip(){let t=new Set;this.player.mesh.traverse(e=>{if(e===this.cockpit)return;let n=e;for(;n;){if(n===this.cockpit)return;n=n.parent}if(e.isMesh&&e.material)for(let s of Array.isArray(e.material)?e.material:[e.material])t.add(s)});for(let e of t)e.clippingPlanes=this.cockpitClip,e.clipIntersection=!0}updateCockpitClip(t){let e=this.cockpit.userData.clipBox,n=this.cockpitClip;if(!t){for(let o=0;o<6;o++)n[o].set(Xs.set(0,1,0),1e9);return}let s=this.player.mesh.matrixWorld;[[[1,0,0],e.min.x],[[-1,0,0],-e.max.x],[[0,1,0],e.min.y],[[0,-1,0],-e.max.y],[[0,0,1],e.min.z],[[0,0,-1],-e.max.z]].forEach(([o,a],l)=>{n[l].set(Xs.set(-o[0],-o[1],-o[2]),a).applyMatrix4(s)})}setCameraMode(t){this.cameraMode=t,this.camera.near=t==="cockpit"?.05:.5,this.camera.updateProjectionMatrix()}updateMenuCamera(t){let e=this.time*.04;this.camera.position.set(-600+Math.sin(e)*2600,300+Math.sin(e*.7)*250,-900+Math.cos(e)*2600),this.camera.lookAt(-650,-250,-900),this.station&&this.station.update(t);for(let n of this.cruisers)n.reactor.update(t,this.time)}render(){this.sky.position.copy(this.camera.position),this.planet.update(this.camera,this.time);let t=this.state==="playing"?this.boostFx*.11:0;this.zoomBlur.uniforms.strength.value=t,this.zoomBlur.enabled=t>.002,this.state!=="playing"&&this.speedLines.hide(),this.bloom.enabled=!!this.settings.bloom,this.settings.bloom||this.zoomBlur.enabled?this.composer.render():this.renderer.render(this.scene,this.camera)}};function n1(){let i=g0(),t=new Kl(i),e=new Ql(i),n=new ou(i,t,e),s=new ju(document.getElementById("game-canvas"),i,t,e,n);n.game=s,n.admin=new au(i,t,e,n),window.__spaceRangers={game:s,ui:n,input:t,audio:e,settings:i};let r=performance.now();function o(a){let l=Math.min(.05,(a-r)/1e3);r=a;try{s.update(l),n.updateMenus()}catch(c){console.error(c)}requestAnimationFrame(o)}requestAnimationFrame(o),document.getElementById("loading").classList.add("hidden")}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",n1):n1();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
