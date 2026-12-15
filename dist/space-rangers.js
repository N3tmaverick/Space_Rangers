(()=>{var Dd="spaceRangers.settings.v1",br=[{id:"pitchUp",label:"Nase hoch"},{id:"pitchDown",label:"Nase runter"},{id:"yawLeft",label:"Gieren links"},{id:"yawRight",label:"Gieren rechts"},{id:"rollLeft",label:"Rollen links"},{id:"rollRight",label:"Rollen rechts"},{id:"throttleUp",label:"Schub erh\xF6hen"},{id:"throttleDown",label:"Schub verringern"},{id:"boost",label:"Boost (Nachbrenner)"},{id:"brake",label:"Bremsen"},{id:"fireLaser",label:"Laser feuern"},{id:"fireMissile",label:"Rakete abfeuern"},{id:"nextTarget",label:"N\xE4chstes Ziel"},{id:"camera",label:"Kamera wechseln"},{id:"cmdAttack",label:"Staffel: Mein Ziel angreifen / freie Jagd"},{id:"cmdCover",label:"Staffel: Formation / Deckung"},{id:"cmdDefend",label:"Staffel: Station verteidigen"},{id:"powerEngines",label:"Energie: Antrieb"},{id:"powerWeapons",label:"Energie: Waffen"},{id:"powerShields",label:"Energie: Schilde"},{id:"powerBalance",label:"Energie: Ausgleich"},{id:"countermeasure",label:"T\xE4uschk\xF6rper"},{id:"pause",label:"Pause / Men\xFC"}],Nd={keys:{pitchUp:["ArrowDown",null],pitchDown:["ArrowUp",null],yawLeft:["ArrowLeft","KeyA"],yawRight:["ArrowRight","KeyD"],rollLeft:["KeyQ",null],rollRight:["KeyE",null],throttleUp:["KeyW",null],throttleDown:["KeyS",null],boost:["ShiftLeft","ShiftRight"],brake:["KeyC",null],fireLaser:["Space","KeyJ"],fireMissile:["KeyF","KeyK"],nextTarget:["KeyT",null],camera:["KeyV",null],cmdAttack:["KeyG",null],cmdCover:["KeyH",null],cmdDefend:["KeyR",null],powerEngines:["Digit1",null],powerWeapons:["Digit2",null],powerShields:["Digit3",null],powerBalance:["Digit4",null],countermeasure:["KeyX",null],pause:["Escape","KeyP"]},pad:{pitchUp:{type:"axis",index:1,sign:1},pitchDown:{type:"axis",index:1,sign:-1},yawLeft:{type:"axis",index:0,sign:-1},yawRight:{type:"axis",index:0,sign:1},rollLeft:{type:"button",index:4},rollRight:{type:"button",index:5},throttleUp:{type:"axis",index:3,sign:-1},throttleDown:{type:"axis",index:3,sign:1},boost:{type:"button",index:0},brake:{type:"button",index:6},fireLaser:{type:"button",index:7},fireMissile:{type:"button",index:2},nextTarget:{type:"button",index:3},camera:{type:"button",index:1},cmdAttack:{type:"button",index:12},cmdCover:{type:"button",index:13},cmdDefend:{type:"button",index:14},powerEngines:{type:"button",index:10},powerWeapons:{type:"button",index:8},powerShields:{type:"button",index:11},powerBalance:null,countermeasure:{type:"button",index:15},pause:{type:"button",index:9}},invertPitch:!1,sensitivity:1,deadzone:.18,volumeMaster:.8,volumeSfx:.9,volumeMusic:.5,bloom:!0};function Ud(i){return JSON.parse(JSON.stringify(i))}function Fd(){let i=Ud(Nd);try{let t=localStorage.getItem(Dd);if(t){let e=JSON.parse(t);for(let n of Object.keys(i))e[n]!==void 0&&(n==="keys"||n==="pad"?Object.assign(i[n],e[n]):i[n]=e[n])}}catch{}return i}function Bd(i){try{localStorage.setItem(Dd,JSON.stringify(i))}catch{}}function Od(){return Ud(Nd)}var Ld={Space:"Leertaste",ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",ShiftLeft:"Shift links",ShiftRight:"Shift rechts",ControlLeft:"Strg links",ControlRight:"Strg rechts",AltLeft:"Alt",AltRight:"AltGr",Escape:"Esc",Enter:"Enter",Tab:"Tab",Backspace:"R\xFCck"};function Uo(i){return i?Ld[i]?Ld[i]:i.startsWith("Key")?i.slice(3):i.startsWith("Digit")?i.slice(5):i.startsWith("Numpad")?"Num "+i.slice(6):i:"\u2014"}var pg=["A","B","X","Y","LB","RB","LT","RT","Select","Start","L3","R3","D\u2191","D\u2193","D\u2190","D\u2192","Home"],mg=["Linker Stick X","Linker Stick Y","Rechter Stick X","Rechter Stick Y"];function Fo(i){return i?i.type==="button"?"Taste "+(pg[i.index]||i.index):(mg[i.index]||"Achse "+i.index)+(i.sign>0?" +":" \u2212"):"\u2014"}var El=class{constructor(t){this.settings=t,this.keysDown=new Set,this.values={},this.prev={},this.pressedEdge={},this.capture=null,this.gamepadConnected=!1;for(let e of br)this.values[e.id]=0,this.prev[e.id]=0,this.pressedEdge[e.id]=!1;window.addEventListener("keydown",e=>this.onKeyDown(e)),window.addEventListener("keyup",e=>this.keysDown.delete(e.code)),window.addEventListener("blur",()=>this.keysDown.clear()),window.addEventListener("gamepadconnected",()=>this.gamepadConnected=!0),window.addEventListener("gamepaddisconnected",()=>this.gamepadConnected=!!this.getPad())}onKeyDown(t){if(this.capture&&this.capture.kind==="key"){t.preventDefault();let e=this.capture.cb;this.capture=null,e(t.code);return}["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(t.code)&&t.preventDefault(),this.keysDown.add(t.code)}getPad(){let t=navigator.getGamepads?navigator.getGamepads():[];for(let e of t)if(e&&e.connected)return e;return null}startCapture(t,e){this.capture={kind:t,cb:e,baseline:null}}cancelCapture(){this.capture=null}pollCapture(){if(!this.capture||this.capture.kind!=="pad")return;let t=this.getPad();if(!t)return;if(!this.capture.baseline){this.capture.baseline={buttons:t.buttons.map(n=>n.value>.5),axes:t.axes.slice()};return}let e=this.capture.baseline;for(let n=0;n<t.buttons.length;n++)if(t.buttons[n].value>.5&&!e.buttons[n]){let s=this.capture.cb;this.capture=null,s({type:"button",index:n});return}for(let n=0;n<t.axes.length;n++){let s=t.axes[n];if(Math.abs(s)>.65&&Math.abs(s-e.axes[n])>.5){let r=this.capture.cb;this.capture=null,r({type:"axis",index:n,sign:s>0?1:-1});return}}}padValue(t,e){if(!t||!e)return 0;if(e.type==="button"){let o=t.buttons[e.index];return o?o.value:0}let s=(t.axes[e.index]||0)*e.sign,r=this.settings.deadzone;return s<=r?0:Math.min(1,(s-r)/(1-r))}update(){this.pollCapture();let t=this.getPad();this.gamepadConnected=!!t;let e=this.settings;for(let n of br){let s=0,r=e.keys[n.id]||[];for(let o of r)o&&this.keysDown.has(o)&&(s=1);t&&(s=Math.max(s,this.padValue(t,e.pad[n.id]))),this.capture&&(s=0),this.pressedEdge[n.id]=s>.5&&this.prev[n.id]<=.5,this.prev[n.id]=s,this.values[n.id]=s}}value(t){return this.values[t]||0}pressed(t){return!!this.pressedEdge[t]}axis(t,e){return this.value(t)-this.value(e)}};var Ct={player:{maxSpeed:95,boostSpeed:175,accel:48,pitchRate:1.9,yawRate:1.3,rollRate:2.8,sweetSpot:[.35,.65],turnAtFull:.72,turnAtBoost:.5,radius:4,shieldMax:100,hullMax:100,shieldRegenDelay:3,shieldRegenRate:12,lives:3,boostMax:100,boostDrain:30,boostRegen:15},laser:{fireRate:8,speed:700,life:1.4,damage:10,heatPerShot:4,coolRate:28,overheatResume:40},power:{presets:{balance:[2,2,2],engines:[4,1,1],weapons:[1,4,1],shields:[1,1,4]},blend:3,speedPerFactor:.1,damagePerFactor:.15,shieldPerFactor:.15},drift:{minSpeed:60,turnMul:1.7,decel:10,boostDrain:22},enemyMissile:{lockRange:1300,lockCone:.96,lockTime:2.5,cooldown:16,maxActive:2,speed:150,turnRate:1.5,life:7,damage:35},countermeasure:{max:6,cooldown:1,jamTime:3,flareLife:4},missile:{max:10,speed:190,turnRate:3.2,life:6,damage:60,cooldown:.45},enemyFighter:{hp:40,speed:82,maxSpeed:100,turnRate:1.85,fireRange:480,fireCooldown:.5,laserSpeed:520,laserDamage:5,radius:5.5,score:100,bomberShare:.35},wingman:{count:4,shield:90,hull:100,speed:88,maxSpeed:115,turnRate:1.9,fireRange:450,fireCooldown:.42,laserDamage:10,radius:4.5,callsigns:["Falke 2","Falke 3","Falke 4","Falke 5"]},station:{hp:6e3,laserMul:2,position:[-1300,-260,-1500]},scale:{cruiser:4,carrier:1.6},planet:{radius:6371e3,atmosphere:1e5,clearance:3200,fallZone:1900,gravity:9.8,heatDamage:14},arenaRadius:9e3,cruiser:{count:3,hullHp:2500,reactorHp:100,turretHp:30,turretRange:1300,turretCooldown:2,turretDamage:7,spawnInterval:8,maxFightersPerCruiser:4,maxFightersTotal:12,score:2500,turretScore:150,shieldGenHp:400,bridgeHp:900,hangarHp:600,shieldGenScore:300,hangarScore:500},music:["music/Space%20Fight.mp3"]};var Tl=class{constructor(t){this.settings=t,this.ctx=null,this.ready=!1,this.lastPlay={},this.music=null,this.musicIndex=0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;let e=this.ctx;this.master=e.createGain(),this.master.connect(e.destination),this.sfx=e.createGain(),this.sfx.connect(this.master),this.musicGain=e.createGain(),this.musicGain.connect(this.master);let n=e.sampleRate*2;this.noise=e.createBuffer(1,n,e.sampleRate);let s=this.noise.getChannelData(0);for(let r=0;r<n;r++)s[r]=Math.random()*2-1;this.buildEngine(),this.applyVolumes(),this.ready=!0,this.startMusic()}applyVolumes(){if(!this.ctx)return;let t=this.settings;this.master.gain.value=t.volumeMaster,this.sfx.gain.value=t.volumeSfx,this.musicGain.gain.value=t.volumeMusic,this.music&&(this.music.volume=Math.max(0,Math.min(1,t.volumeMusic*t.volumeMaster)),this.music.paused&&this.music.volume>0&&this.music.play().catch(()=>{}))}buildEngine(){let t=this.ctx;this.engineGain=t.createGain(),this.engineGain.gain.value=0,this.engineGain.connect(this.sfx),this.engineOsc=t.createOscillator(),this.engineOsc.type="sawtooth",this.engineOsc.frequency.value=55;let e=t.createBiquadFilter();e.type="lowpass",e.frequency.value=300;let n=t.createGain();n.gain.value=.35,this.engineOsc.connect(e).connect(n).connect(this.engineGain),this.engineOsc.start(),this.engineOsc2=t.createOscillator(),this.engineOsc2.type="triangle",this.engineOsc2.frequency.value=82;let s=t.createGain();s.gain.value=.25,this.engineOsc2.connect(s).connect(this.engineGain),this.engineOsc2.start();let r=t.createBufferSource();r.buffer=this.noise,r.loop=!0,this.engineNoiseFilter=t.createBiquadFilter(),this.engineNoiseFilter.type="bandpass",this.engineNoiseFilter.frequency.value=400,this.engineNoiseFilter.Q.value=.7;let o=t.createGain();o.gain.value=.6,r.connect(this.engineNoiseFilter).connect(o).connect(this.engineGain),r.start()}setEngine(t,e,n){if(!this.ready)return;let s=this.ctx.currentTime,r=t?.06+e*.16+(n?.1:0):0;this.engineGain.gain.setTargetAtTime(r,s,.15),this.engineOsc.frequency.setTargetAtTime(45+e*70+(n?30:0),s,.2),this.engineOsc2.frequency.setTargetAtTime(70+e*110+(n?50:0),s,.2),this.engineNoiseFilter.frequency.setTargetAtTime(250+e*900+(n?900:0),s,.2)}distGain(t){return t===void 0?1:Math.max(0,Math.min(1,1-t/900))**1.5}throttle(t,e){let n=this.ctx.currentTime;return this.lastPlay[t]&&n-this.lastPlay[t]<e?!1:(this.lastPlay[t]=n,!0)}envGain(t,e,n){let s=this.ctx,r=s.createGain(),o=s.currentTime;return r.gain.setValueAtTime(1e-4,o),r.gain.exponentialRampToValueAtTime(Math.max(2e-4,t),o+e),r.gain.exponentialRampToValueAtTime(1e-4,o+e+n),r.connect(this.sfx),r}laser(t=!1,e){if(!this.ready)return;let n=this.distGain(e)*(t?.22:.28);if(n<.01||t&&!this.throttle("elaser",.05))return;let s=this.ctx,r=s.currentTime,o=s.createOscillator();o.type=t?"sawtooth":"square";let a=t?620:1300,l=t?140:260;o.frequency.setValueAtTime(a,r),o.frequency.exponentialRampToValueAtTime(l,r+.16);let c=s.createBiquadFilter();c.type="lowpass",c.frequency.value=t?1800:3200;let h=this.envGain(n,.005,.17);o.connect(c).connect(h),o.start(r),o.stop(r+.2)}missile(){if(!this.ready)return;let t=this.ctx,e=t.currentTime,n=t.createBufferSource();n.buffer=this.noise;let s=t.createBiquadFilter();s.type="bandpass",s.Q.value=1.5,s.frequency.setValueAtTime(300,e),s.frequency.exponentialRampToValueAtTime(2500,e+.35),s.frequency.exponentialRampToValueAtTime(600,e+.9);let r=this.envGain(.7,.02,.9);n.connect(s).connect(r),n.start(e),n.stop(e+1);let o=t.createOscillator();o.type="triangle",o.frequency.setValueAtTime(180,e),o.frequency.exponentialRampToValueAtTime(60,e+.15);let a=this.envGain(.4,.003,.15);o.connect(a),o.start(e),o.stop(e+.2)}explosion(t=1,e){if(!this.ready)return;let n=this.distGain(e*.6)*Math.min(1,.35+t*.25);if(n<.01||!this.throttle("expl",.04))return;let s=this.ctx,r=s.currentTime,o=.6+t*.6,a=s.createBufferSource();a.buffer=this.noise,a.playbackRate.value=.6;let l=s.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(1800,r),l.frequency.exponentialRampToValueAtTime(80,r+o);let c=this.envGain(n,.01,o);a.connect(l).connect(c),a.start(r),a.stop(r+o+.1);let h=s.createOscillator();h.type="sine",h.frequency.setValueAtTime(90,r),h.frequency.exponentialRampToValueAtTime(30,r+o*.8);let f=this.envGain(n*.9,.01,o*.8);h.connect(f),h.start(r),h.stop(r+o)}hit(t){if(!this.ready||!this.throttle("hit",.08))return;let e=this.ctx,n=e.currentTime;if(t){let s=e.createOscillator();s.type="sine",s.frequency.setValueAtTime(900,n),s.frequency.exponentialRampToValueAtTime(300,n+.2);let r=this.envGain(.25,.005,.22);s.connect(r),s.start(n),s.stop(n+.25)}else{let s=e.createBufferSource();s.buffer=this.noise;let r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=600;let o=this.envGain(.6,.003,.25);s.connect(r).connect(o),s.start(n),s.stop(n+.3)}}impact(t){if(!this.ready||!this.throttle("impact",.05))return;let e=this.distGain(t)*.18;if(e<.01)return;let n=this.ctx,s=n.currentTime,r=n.createOscillator();r.type="square",r.frequency.setValueAtTime(220,s),r.frequency.exponentialRampToValueAtTime(90,s+.08);let o=this.envGain(e,.002,.09);r.connect(o),r.start(s),r.stop(s+.12)}beep(t=880,e=.08,n=.15,s="sine"){if(!this.ready)return;let r=this.ctx,o=r.currentTime,a=r.createOscillator();a.type=s,a.frequency.value=t;let l=this.envGain(n,.005,e);a.connect(l),a.start(o),a.stop(o+e+.05)}lock(){!this.ready||!this.throttle("lock",.1)||(this.beep(1400,.06,.12),setTimeout(()=>this.beep(1800,.06,.12),70))}refill(){this.ready&&[660,880,1100].forEach((t,e)=>setTimeout(()=>this.beep(t,.12,.15,"triangle"),e*110))}alarm(){!this.ready||!this.throttle("alarm",1.2)||(this.beep(440,.25,.12,"square"),setTimeout(()=>this.beep(330,.25,.12,"square"),300))}denied(){!this.ready||!this.throttle("denied",.3)||this.beep(160,.15,.18,"square")}startMusic(){!Ct.music||Ct.music.length===0||this.music||(this.music=new Audio,this.music.preload="auto",this.music.loop=Ct.music.length===1,this.music.addEventListener("ended",()=>this.nextTrack()),this.music.addEventListener("error",()=>this.nextTrack()),this.musicIndex=0,this.playTrack())}playTrack(){this.music&&(this.music.src=Ct.music[this.musicIndex%Ct.music.length],this.applyVolumes(),this.music.play().catch(()=>{}))}nextTrack(){this.musicIndex++,!(this.musicIndex>Ct.music.length*3)&&this.playTrack()}};var wp=0,lf=1,Rp=2;var Pa=1,Ap=2,oo=3,As=0,sn=1,Fe=2,ss=0,ao=1,Ke=2,cf=3,hf=4,Hc=5;var Js=100,Cp=101,Ip=102,Pp=103,Lp=104,Dp=200,kc=201,Np=202,Up=203,uf=204,La=205,Fp=206,Bp=207,Op=208,zp=209,Hp=210,kp=211,Gp=212,Vp=213,Wp=214,sc=0,rc=1,oc=2,Vr=3,ac=4,lc=5,cc=6,hc=7,Gc=0,Xp=1,qp=2,Fi=0,Da=1,Na=2,Ua=3,Ks=4,Fa=5,Ba=6,Oa=7;var ff=300,js=301,lo=302,Vc=303,Wc=304,zn=1e3,si=1001,uc=1002,un=1003,Yp=1004;var za=1005;var Ln=1006,Xc=1007;var rs=1008;var kn=1009,df=1010,pf=1011,co=1012,qc=1013,Si=1014,ci=1015,yn=1016,Yc=1017,Zc=1018,Qs=1020,mf=35902,gf=35899,xf=1021,yf=1022,bi=1023,ts=1026,os=1027,$c=1028,Jc=1029,Cs=1030,Kc=1031;var jc=1033,Ha=33776,ka=33777,Ga=33778,Va=33779,Qc=35840,th=35841,eh=35842,nh=35843,ih=36196,sh=37492,rh=37496,oh=37488,ah=37489,Wa=37490,lh=37491,ch=37808,hh=37809,uh=37810,fh=37811,dh=37812,ph=37813,mh=37814,gh=37815,xh=37816,yh=37817,_h=37818,vh=37819,Mh=37820,Sh=37821,bh=36492,Eh=36494,Th=36495,wh=36283,Rh=36284,Xa=36285,Ah=36286;var Qo=2300,fc=2301,nc=2302,$u=2303,Ju=2400,Ku=2401,ju=2402;var Zp=3200;var qa=0,$p=1,as="",Ae="srgb",ta="srgb-linear",ea="linear",Te="srgb";var ic=7680;var Jp=519,Kp=512,jp=513,Qp=514,_f=515,t0=516,e0=517,vf=518,Mf=519,Sf=35044;var bf="300 es",ri=2e3,Wr=2001;function gg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function xg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function na(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function n0(){let i=na("canvas");return i.style.display="block",i}var zd={},Xr=null;function ia(...i){let t="THREE."+i.shift();Xr?Xr("log",t,...i):console.log(t,...i)}function i0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function re(...i){i=i0(i);let t="THREE."+i.shift();if(Xr)Xr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ce(...i){i=i0(i);let t="THREE."+i.shift();if(Xr)Xr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Zo(...i){let t=i.join(" ");t in zd||(zd[t]=!0,re(...i))}function s0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var r0={[sc]:sc,[oc]:cc,[ac]:ac,[Vr]:lc,[rc]:rc,[cc]:oc,[hc]:hc,[lc]:Vr},Li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hd=1234567,$o=Math.PI/180,qr=180/Math.PI;function ls(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function ye(i,t,e){return Math.max(t,Math.min(e,i))}function Ef(i,t){return(i%t+t)%t}function yg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function _g(i,t,e){return i!==t?(e-i)/(t-i):0}function Jo(i,t,e){return(1-e)*i+e*t}function vg(i,t,e,n){return Jo(i,t,1-Math.exp(-e*n))}function Mg(i,t=1){return t-Math.abs(Ef(i,t*2)-t)}function Sg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function bg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Eg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Tg(i,t){return i+Math.random()*(t-i)}function wg(i){return i*(.5-Math.random())}function Rg(i){i!==void 0&&(Hd=i);let t=Hd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ag(i){return i*$o}function Cg(i){return i*qr}function Ig(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Pg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Tf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Lg(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*h,a*c);break;default:re("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ch(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wf(i,t){if(t.constructor===Float32Array)return i;let e=Ch(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Rf(i,t){if(t.constructor===Float32Array)return i;let e=Ch(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Bi={DEG2RAD:$o,RAD2DEG:qr,generateUUID:ls,clamp:ye,euclideanModulo:Ef,mapLinear:yg,inverseLerp:_g,lerp:Jo,damp:vg,pingpong:Mg,smoothstep:Sg,smootherstep:bg,randInt:Eg,randFloat:Tg,randFloatSpread:wg,seededRandom:Rg,degToRad:Ag,radToDeg:Cg,isPowerOfTwo:Ig,ceilPowerOfTwo:Pg,floorPowerOfTwo:Tf,setQuaternionFromProperEuler:Lg,normalize:Rf,denormalize:wf},Df=class Df{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Df.prototype.isVector2=!0;var bt=Df,We=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],m=r[o+2],g=r[o+3];if(f!==g||l!==u||c!==d||h!==m){let p=l*u+c*d+h*m+f*g;p<0&&(u=-u,d=-d,m=-m,g=-g,p=-p);let x=1-a;if(p<.9995){let y=Math.acos(p),v=Math.sin(y);x=Math.sin(x*y)/v,a=Math.sin(a*y)/v,l=l*x+u*a,c=c*x+d*a,h=h*x+m*a,f=f*x+g*a}else{l=l*x+u*a,c=c*x+d*a,h=h*x+m*a,f=f*x+g*a;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*f+l*d-c*u,t[e+1]=l*m+h*u+c*f-a*d,t[e+2]=c*m+h*d+a*u-l*f,t[e+3]=h*m-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:re("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Nf=class Nf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Eu.copy(this).projectOnVector(t),this.sub(Eu)}reflect(t){return this.sub(Eu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nf.prototype.isVector3=!0;var R=Nf,Eu=new R,kd=new We,Uf=class Uf{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],g=s[0],p=s[3],x=s[6],y=s[1],v=s[4],M=s[7],T=s[2],E=s[5],_=s[8];return r[0]=o*g+a*y+l*T,r[3]=o*p+a*v+l*E,r[6]=o*x+a*M+l*_,r[1]=c*g+h*y+f*T,r[4]=c*p+h*v+f*E,r[7]=c*x+h*M+f*_,r[2]=u*g+d*y+m*T,r[5]=u*p+d*v+m*E,r[8]=u*x+d*M+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,m=e*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=f*g,t[1]=(s*c-h*n)*g,t[2]=(a*n-s*o)*g,t[3]=u*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=d*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Zo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tu.makeScale(t,e)),this}rotate(t){return Zo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tu.makeRotation(-t)),this}translate(t,e){return Zo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Uf.prototype.isMatrix3=!0;var he=Uf,Tu=new he,Gd=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vd=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dg(){let i={enabled:!0,workingColorSpace:ta,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Te&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Te&&(s.r=Gr(s.r),s.g=Gr(s.g),s.b=Gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===as?ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ta]:{primaries:t,whitePoint:n,transfer:ea,toXYZ:Gd,fromXYZ:Vd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ae},outputColorSpaceConfig:{drawingBufferColorSpace:Ae}},[Ae]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:Gd,fromXYZ:Vd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ae}}}),i}var _e=Dg();function Qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Er,dc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Er===void 0&&(Er=na("canvas")),Er.width=t.width,Er.height=t.height;let s=Er.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Er}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=na("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qi(e[n]/255)*255):e[n]=Qi(e[n]);return{data:e,width:t.width,height:t.height}}else return re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ng=0,Yr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wu(s[o].image)):r.push(wu(s[o]))}else r=wu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function wu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(re("Texture: Unable to serialize Texture."),{})}var Ug=0,Ru=new R,Dn=class i extends Li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=si,s=si,r=Ln,o=rs,a=bi,l=kn,c=i.DEFAULT_ANISOTROPY,h=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=ls(),this.name="",this.source=new Yr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ru).x}get height(){return this.source.getSize(Ru).y}get depth(){return this.source.getSize(Ru).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){re(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){re(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ff)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zn:t.x=t.x-Math.floor(t.x);break;case si:t.x=t.x<0?0:1;break;case uc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zn:t.y=t.y-Math.floor(t.y);break;case si:t.y=t.y<0?0:1;break;case uc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=ff;Dn.DEFAULT_ANISOTROPY=1;var Ff=class Ff{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],g=l[2],p=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,M=(d+1)/2,T=(x+1)/2,E=(h+u)/4,_=(f+g)/4,b=(m+p)/4;return v>M&&v>T?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=E/n,r=_/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=_/r,s=b/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-m)*(p-m)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(f-g)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ff.prototype.isVector4=!0;var ze=Ff,pc=class extends Li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Yr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends pc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},sa=class extends Dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var mc=class extends Dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var zc=class zc{constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,m,g,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,m,g,p)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,m,g,p){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=u,x[3]=d,x[7]=m,x[11]=g,x[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Tr.setFromMatrixColumn(t,0).length(),r=1/Tr.setFromMatrixColumn(t,1).length(),o=1/Tr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,m=a*h,g=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=u-g*c,e[9]=-a*l,e[2]=g-u*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,m=c*h,g=c*f;e[0]=u+g*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=g+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,m=c*h,g=c*f;e[0]=u-g*a,e[4]=-o*f,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=g-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,m=a*h,g=a*f;e[0]=l*h,e[4]=m*c-d,e[8]=u*c+g,e[1]=l*f,e[5]=g*c+u,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,m=a*l,g=a*c;e[0]=l*h,e[4]=g-u*f,e[8]=m*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+m,e[10]=u-g*f}else if(t.order==="XZY"){let u=o*l,d=o*c,m=a*l,g=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+g,e[5]=o*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=a*h,e[10]=g*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fg,t,Bg)}lookAt(t,e,n){let s=this.elements;return qn.subVectors(t,e),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),gs.crossVectors(n,qn),gs.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),gs.crossVectors(n,qn)),gs.normalize(),wl.crossVectors(qn,gs),s[0]=gs.x,s[4]=wl.x,s[8]=qn.x,s[1]=gs.y,s[5]=wl.y,s[9]=qn.y,s[2]=gs.z,s[6]=wl.z,s[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],g=n[6],p=n[10],x=n[14],y=n[3],v=n[7],M=n[11],T=n[15],E=s[0],_=s[4],b=s[8],w=s[12],A=s[1],F=s[5],B=s[9],Q=s[13],H=s[2],$=s[6],tt=s[10],et=s[14],ft=s[3],j=s[7],pt=s[11],vt=s[15];return r[0]=o*E+a*A+l*H+c*ft,r[4]=o*_+a*F+l*$+c*j,r[8]=o*b+a*B+l*tt+c*pt,r[12]=o*w+a*Q+l*et+c*vt,r[1]=h*E+f*A+u*H+d*ft,r[5]=h*_+f*F+u*$+d*j,r[9]=h*b+f*B+u*tt+d*pt,r[13]=h*w+f*Q+u*et+d*vt,r[2]=m*E+g*A+p*H+x*ft,r[6]=m*_+g*F+p*$+x*j,r[10]=m*b+g*B+p*tt+x*pt,r[14]=m*w+g*Q+p*et+x*vt,r[3]=y*E+v*A+M*H+T*ft,r[7]=y*_+v*F+M*$+T*j,r[11]=y*b+v*B+M*tt+T*pt,r[15]=y*w+v*Q+M*et+T*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],g=t[7],p=t[11],x=t[15],y=l*d-c*u,v=a*d-c*f,M=a*u-l*f,T=o*d-c*h,E=o*u-l*h,_=o*f-a*h;return e*(g*y-p*v+x*M)-n*(m*y-p*T+x*E)+s*(m*v-g*T+x*_)-r*(m*M-g*E+p*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],g=t[13],p=t[14],x=t[15],y=e*a-n*o,v=e*l-s*o,M=e*c-r*o,T=n*l-s*a,E=n*c-r*a,_=s*c-r*l,b=h*g-f*m,w=h*p-u*m,A=h*x-d*m,F=f*p-u*g,B=f*x-d*g,Q=u*x-d*p,H=y*Q-v*B+M*F+T*A-E*w+_*b;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/H;return t[0]=(a*Q-l*B+c*F)*$,t[1]=(s*B-n*Q-r*F)*$,t[2]=(g*_-p*E+x*T)*$,t[3]=(u*E-f*_-d*T)*$,t[4]=(l*A-o*Q-c*w)*$,t[5]=(e*Q-s*A+r*w)*$,t[6]=(p*M-m*_-x*v)*$,t[7]=(h*_-u*M+d*v)*$,t[8]=(o*B-a*A+c*b)*$,t[9]=(n*A-e*B-r*b)*$,t[10]=(m*E-g*M+x*y)*$,t[11]=(f*M-h*E-d*y)*$,t[12]=(a*w-o*F-l*b)*$,t[13]=(e*F-n*w+s*b)*$,t[14]=(g*v-m*T-p*y)*$,t[15]=(h*T-f*v+u*y)*$,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,m=r*f,g=o*h,p=o*f,x=a*f,y=l*c,v=l*h,M=l*f,T=n.x,E=n.y,_=n.z;return s[0]=(1-(g+x))*T,s[1]=(d+M)*T,s[2]=(m-v)*T,s[3]=0,s[4]=(d-M)*E,s[5]=(1-(u+x))*E,s[6]=(p+y)*E,s[7]=0,s[8]=(m+v)*_,s[9]=(p-y)*_,s[10]=(1-(u+g))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Tr.set(s[0],s[1],s[2]).length(),a=Tr.set(s[4],s[5],s[6]).length(),l=Tr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),xi.copy(this);let c=1/o,h=1/a,f=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=f,xi.elements[9]*=f,xi.elements[10]*=f,e.setFromRotationMatrix(xi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=ri,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),m,g;if(l)m=r/(o-r),g=o*r/(o-r);else if(a===ri)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Wr)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ri,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),m,g;if(l)m=1/(o-r),g=o/(o-r);else if(a===ri)m=-2/(o-r),g=-(o+r)/(o-r);else if(a===Wr)m=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};zc.prototype.isMatrix4=!0;var le=zc,Tr=new R,xi=new le,Fg=new R(0,0,0),Bg=new R(1,1,1),gs=new R,wl=new R,qn=new R,Wd=new le,Xd=new We,Hn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ye(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:re("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xd.setFromEuler(this),this.setFromQuaternion(Xd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var ra=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Og=0,qd=new R,wr=new We,Yi=new le,Rl=new R,Bo=new R,zg=new R,Hg=new We,Yd=new R(1,0,0),Zd=new R(0,1,0),$d=new R(0,0,1),Jd={type:"added"},kg={type:"removed"},Rr={type:"childadded",child:null},Au={type:"childremoved",child:null},Ue=class i extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new R,e=new Hn,n=new We,s=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new he}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.multiply(wr),this}rotateOnWorldAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.premultiply(wr),this}rotateX(t){return this.rotateOnAxis(Yd,t)}rotateY(t){return this.rotateOnAxis(Zd,t)}rotateZ(t){return this.rotateOnAxis($d,t)}translateOnAxis(t,e){return qd.copy(t).applyQuaternion(this.quaternion),this.position.add(qd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yd,t)}translateY(t){return this.translateOnAxis(Zd,t)}translateZ(t){return this.translateOnAxis($d,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Rl.copy(t):Rl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(Bo,Rl,this.up):Yi.lookAt(Rl,Bo,this.up),this.quaternion.setFromRotationMatrix(Yi),s&&(Yi.extractRotation(s.matrixWorld),wr.setFromRotationMatrix(Yi),this.quaternion.premultiply(wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jd),Rr.child=t,this.dispatchEvent(Rr),Rr.child=null):ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kg),Au.child=t,this.dispatchEvent(Au),Au.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jd),Rr.child=t,this.dispatchEvent(Rr),Rr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,t,zg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,Hg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ue.DEFAULT_UP=new R(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ve=class extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gg={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let p=e.getJointPose(g,n),x=this._getHandJoint(c,g);p!==null&&(x.matrix.fromArray(p.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=p.radius),x.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Gg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},o0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xs={h:0,s:0,l:0},Al={h:0,s:0,l:0};function Cu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ne=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ae){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=_e.workingColorSpace){if(t=Ef(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Cu(o,r,t+1/3),this.g=Cu(o,r,t),this.b=Cu(o,r,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,e=Ae){function n(r){r!==void 0&&parseFloat(r)<1&&re("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:re("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);re("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ae){let n=o0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):re("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}copyLinearToSRGB(t){return this.r=Gr(t.r),this.g=Gr(t.g),this.b=Gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ae){return _e.workingToColorSpace(bn.copy(this),t),Math.round(ye(bn.r*255,0,255))*65536+Math.round(ye(bn.g*255,0,255))*256+Math.round(ye(bn.b*255,0,255))}getHexString(t=Ae){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(bn.copy(this),e);let n=bn.r,s=bn.g,r=bn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=Ae){_e.workingToColorSpace(bn.copy(this),t);let e=bn.r,n=bn.g,s=bn.b;return t!==Ae?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(xs),this.setHSL(xs.h+t,xs.s+e,xs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xs),t.getHSL(Al);let n=Jo(xs.h,Al.h,e),s=Jo(xs.s,Al.s,e),r=Jo(xs.l,Al.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new ne;ne.NAMES=o0;var Ws=class extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},yi=new R,Zi=new R,Iu=new R,$i=new R,Ar=new R,Cr=new R,Kd=new R,Pu=new R,Lu=new R,Du=new R,Nu=new ze,Uu=new ze,Fu=new ze,ji=class i{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),yi.subVectors(t,e),s.cross(yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){yi.subVectors(s,e),Zi.subVectors(n,e),Iu.subVectors(t,e);let o=yi.dot(yi),a=yi.dot(Zi),l=yi.dot(Iu),c=Zi.dot(Zi),h=Zi.dot(Iu),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$i.x),l.addScaledVector(o,$i.y),l.addScaledVector(a,$i.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Nu.setScalar(0),Uu.setScalar(0),Fu.setScalar(0),Nu.fromBufferAttribute(t,e),Uu.fromBufferAttribute(t,n),Fu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Nu,r.x),o.addScaledVector(Uu,r.y),o.addScaledVector(Fu,r.z),o}static isFrontFacing(t,e,n,s){return yi.subVectors(n,e),Zi.subVectors(t,e),yi.cross(Zi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),yi.cross(Zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ar.subVectors(s,n),Cr.subVectors(r,n),Pu.subVectors(t,n);let l=Ar.dot(Pu),c=Cr.dot(Pu);if(l<=0&&c<=0)return e.copy(n);Lu.subVectors(t,s);let h=Ar.dot(Lu),f=Cr.dot(Lu);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Ar,o);Du.subVectors(t,r);let d=Ar.dot(Du),m=Cr.dot(Du);if(m>=0&&d<=m)return e.copy(r);let g=d*c-l*m;if(g<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Cr,a);let p=h*m-d*f;if(p<=0&&f-h>=0&&d-m>=0)return Kd.subVectors(r,s),a=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector(Kd,a);let x=1/(p+g+u);return o=g*x,a=u*x,e.copy(n).addScaledVector(Ar,o).addScaledVector(Cr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ai=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=_i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_i):_i.fromBufferAttribute(r,o),_i.applyMatrix4(t.matrixWorld),this.expandByPoint(_i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Cl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cl.copy(n.boundingBox)),Cl.applyMatrix4(t.matrixWorld),this.union(Cl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_i),_i.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Oo),Il.subVectors(this.max,Oo),Ir.subVectors(t.a,Oo),Pr.subVectors(t.b,Oo),Lr.subVectors(t.c,Oo),ys.subVectors(Pr,Ir),_s.subVectors(Lr,Pr),Hs.subVectors(Ir,Lr);let e=[0,-ys.z,ys.y,0,-_s.z,_s.y,0,-Hs.z,Hs.y,ys.z,0,-ys.x,_s.z,0,-_s.x,Hs.z,0,-Hs.x,-ys.y,ys.x,0,-_s.y,_s.x,0,-Hs.y,Hs.x,0];return!Bu(e,Ir,Pr,Lr,Il)||(e=[1,0,0,0,1,0,0,0,1],!Bu(e,Ir,Pr,Lr,Il))?!1:(Pl.crossVectors(ys,_s),e=[Pl.x,Pl.y,Pl.z],Bu(e,Ir,Pr,Lr,Il))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ji=[new R,new R,new R,new R,new R,new R,new R,new R],_i=new R,Cl=new ai,Ir=new R,Pr=new R,Lr=new R,ys=new R,_s=new R,Hs=new R,Oo=new R,Il=new R,Pl=new R,ks=new R;function Bu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ks.fromArray(i,r);let a=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),l=t.dot(ks),c=e.dot(ks),h=n.dot(ks);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Je=new R,Ll=new bt,Vg=0,Re=class extends Li{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sf,this.updateRanges=[],this.gpuType=ci,this.version=0,this._normalizationScale=t!==void 0?Ch(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ll.fromBufferAttribute(this,e),Ll.applyMatrix3(t),this.setXY(e,Ll.x,Ll.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rf(t,this.array)}};var oa=class extends Re{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var aa=class extends Re{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var zt=class extends Re{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wg=new ai,zo=new R,Ou=new R,Di=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zo.subVectors(t,this.center);let e=zo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(zo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ou.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zo.copy(t.center).add(Ou)),this.expandByPoint(zo.copy(t.center).sub(Ou))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xg=0,ii=new le,zu=new Ue,Dr=new R,Yn=new ai,Ho=new ai,hn=new R,oe=class i extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gg(t)?aa:oa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new he().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,n){return ii.makeTranslation(t,e,n),this.applyMatrix4(ii),this}scale(t,e,n){return ii.makeScale(t,e,n),this.applyMatrix4(ii),this}lookAt(t){return zu.lookAt(t),zu.updateMatrix(),this.applyMatrix4(zu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ho.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors(Yn.min,Ho.min),Yn.expandByPoint(hn),hn.addVectors(Yn.max,Ho.max),Yn.expandByPoint(hn)):(Yn.expandByPoint(Ho.min),Yn.expandByPoint(Ho.max))}Yn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)hn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(hn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)hn.fromBufferAttribute(a,c),l&&(Dr.fromBufferAttribute(t,c),hn.add(Dr)),s=Math.max(s,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Re(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let w=0;w<n.count;w++)a[w]=new R,l[w]=new R;let h=new R,f=new R,u=new R,d=new bt,m=new bt,g=new bt,p=new R,x=new R;function y(w,A,F){c[w]=c[A]=c[F]=1,h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,A),u.fromBufferAttribute(n,F),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,A),g.fromBufferAttribute(r,F),f.sub(h),u.sub(h),m.sub(d),g.sub(d);let B=1/(m.x*g.y-g.x*m.y);isFinite(B)&&(p.copy(f).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(B),x.copy(u).multiplyScalar(m.x).addScaledVector(f,-g.x).multiplyScalar(B),a[w].add(p),a[A].add(p),a[F].add(p),l[w].add(x),l[A].add(x),l[F].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let w=0,A=v.length;w<A;++w){let F=v[w],B=F.start,Q=F.count;for(let H=B,$=B+Q;H<$;H+=3)y(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let M=new R,T=new R,E=new R,_=new R;function b(w){E.fromBufferAttribute(s,w),_.copy(E);let A=a[w];M.copy(A),M.sub(E.multiplyScalar(E.dot(A))).normalize(),T.crossVectors(_,A);let B=T.dot(l[w])<0?-1:1;o.setXYZW(w,M.x,M.y,M.z,B)}for(let w=0,A=n.count;w<A;++w)c[w]&&b(w);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new R,r=new R,o=new R,a=new R,l=new R,c=new R,h=new R,f=new R;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),g=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)hn.fromBufferAttribute(t,e),hn.normalize(),t.setXYZ(e,hn.x,hn.y,hn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let g=0,p=l.length;g<p;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*h;for(let x=0;x<h;x++)u[m++]=c[d++]}return new Re(u,h,f)}if(this.index===null)return re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},la=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Sf,this.updateRanges=[],this.version=0,this.uuid=ls()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=jd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=jd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function jd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ls()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Pn=new R,$r=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Ch(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.applyMatrix4(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.applyNormalMatrix(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.transformDirection(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ia("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ia("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rf(t,this.data.array)}},Hu=new R,qg=new R,Yg=new he,Zn=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Hu.subVectors(n,e).cross(qg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Hu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Yg.getNormalMatrix(t),s=this.coplanarPoint(Hu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Zg=0,li=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=ao,this.side=As,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uf,this.blendDst=La,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=Vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ic,this.stencilZFail=ic,this.stencilZPass=ic,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){re(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){re(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Zn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},es=class extends li{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Nr,ko=new R,Ur=new R,Fr=new R,Br=new bt,Go=new bt,a0=new le,Dl=new R,Vo=new R,Nl=new R,Qd=new bt,ku=new bt,tp=new bt,Ms=class extends Ue{constructor(t=new es){if(super(),this.isSprite=!0,this.type="Sprite",Nr===void 0){Nr=new oe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new la(e,5);Nr.setIndex([0,1,2,0,2,3]),Nr.setAttribute("position",new $r(n,3,0,!1)),Nr.setAttribute("uv",new $r(n,2,3,!1))}this.geometry=Nr,this.material=t,this.center=new bt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ce('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ur.setFromMatrixScale(this.matrixWorld),a0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ur.multiplyScalar(-Fr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ul(Dl.set(-.5,-.5,0),Fr,o,Ur,s,r),Ul(Vo.set(.5,-.5,0),Fr,o,Ur,s,r),Ul(Nl.set(.5,.5,0),Fr,o,Ur,s,r),Qd.set(0,0),ku.set(1,0),tp.set(1,1);let a=t.ray.intersectTriangle(Dl,Vo,Nl,!1,ko);if(a===null&&(Ul(Vo.set(-.5,.5,0),Fr,o,Ur,s,r),ku.set(0,1),a=t.ray.intersectTriangle(Dl,Nl,Vo,!1,ko),a===null))return;let l=t.ray.origin.distanceTo(ko);l<t.near||l>t.far||e.push({distance:l,point:ko.clone(),uv:ji.getInterpolation(ko,Dl,Vo,Nl,Qd,ku,tp,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Ul(i,t,e,n,s,r){Br.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Go.x=r*Br.x-s*Br.y,Go.y=s*Br.x+r*Br.y):Go.copy(Br),i.copy(t),i.x+=Go.x,i.y+=Go.y,i.applyMatrix4(a0)}var Ki=new R,Gu=new R,Fl=new R,Bl=new R,Jr=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ki.copy(this.origin).addScaledVector(this.direction,e),Ki.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Gu.copy(t).add(e).multiplyScalar(.5),Fl.copy(e).sub(t).normalize(),Bl.copy(this.origin).sub(Gu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Fl),a=Bl.dot(this.direction),l=-Bl.dot(Fl),c=Bl.lengthSq(),h=Math.abs(1-o*o),f,u,d,m;if(h>0)if(f=o*l-a,u=o*a-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let g=1/h;f*=g,u*=g,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Gu).addScaledVector(Fl,u),d}intersectSphere(t,e){if(t.radius<0)return null;Ki.subVectors(t.center,this.origin);let n=Ki.dot(this.direction),s=Ki.dot(Ki)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ki)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,m=e.x-o.x,g=e.y-o.y,p=e.z-o.z,x=n.x-o.x,y=n.y-o.y,v=n.z-o.z,M=Math.abs(l),T=Math.abs(c),E=Math.abs(h),_,b,w,A,F,B,Q,H,$,tt,et,ft;if(M>=T&&M>=E?(w=l,B=f,$=m,ft=x,l>=0?(_=c,b=h,A=u,F=d,Q=g,H=p,tt=y,et=v):(_=h,b=c,A=d,F=u,Q=p,H=g,tt=v,et=y)):T>=E?(w=c,B=u,$=g,ft=y,c>=0?(_=h,b=l,A=d,F=f,Q=p,H=m,tt=v,et=x):(_=l,b=h,A=f,F=d,Q=m,H=p,tt=x,et=v)):(w=h,B=d,$=p,ft=v,h>=0?(_=l,b=c,A=f,F=u,Q=m,H=g,tt=x,et=y):(_=c,b=l,A=u,F=f,Q=g,H=m,tt=y,et=x)),w===0)return null;let j=_/w,pt=b/w,vt=1/w,Bt=A-j*B,kt=F-pt*B,O=Q-j*$,mt=H-pt*$,wt=tt-j*ft,Pt=et-pt*ft,Tt=wt*mt-Pt*O,Wt=Bt*Pt-kt*wt,ie=O*kt-mt*Bt;if(s){if(Tt<0||Wt<0||ie<0)return null}else if((Tt<0||Wt<0||ie<0)&&(Tt>0||Wt>0||ie>0))return null;let Ot=Tt+Wt+ie;if(Ot===0)return null;let ee=vt*(Tt*B+Wt*$+ie*ft);return(Ot>0?ee<0:ee>0)?null:this.at(ee/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oe=class extends li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ep=new le,Gs=new Jr,Ol=new Di,np=new R,zl=new R,Hl=new R,kl=new R,Vu=new R,Gl=new R,ip=new R,Vl=new R,It=class extends Ue{constructor(t=new oe,e=new Oe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Gl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Vu.fromBufferAttribute(f,t),o?Gl.addScaledVector(Vu,h):Gl.addScaledVector(Vu.sub(e),h))}e.add(Gl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ol.copy(n.boundingSphere),Ol.applyMatrix4(r),Gs.copy(t.ray).recast(t.near),!(Ol.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(Ol,np)===null||Gs.origin.distanceToSquared(np)>(t.far-t.near)**2))&&(ep.copy(r).invert(),Gs.copy(t.ray).applyMatrix4(ep),!(n.boundingBox!==null&&Gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=u.length;m<g;m++){let p=u[m],x=o[p.materialIndex],y=Math.max(p.start,d.start),v=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=y,T=v;M<T;M+=3){let E=a.getX(M),_=a.getX(M+1),b=a.getX(M+2);s=Wl(this,x,t,n,c,h,f,E,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let p=m,x=g;p<x;p+=3){let y=a.getX(p),v=a.getX(p+1),M=a.getX(p+2);s=Wl(this,o,t,n,c,h,f,y,v,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,g=u.length;m<g;m++){let p=u[m],x=o[p.materialIndex],y=Math.max(p.start,d.start),v=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=y,T=v;M<T;M+=3){let E=M,_=M+1,b=M+2;s=Wl(this,x,t,n,c,h,f,E,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let p=m,x=g;p<x;p+=3){let y=p,v=p+1,M=p+2;s=Wl(this,o,t,n,c,h,f,y,v,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function $g(i,t,e,n,s,r,o,a){let l;if(t.side===sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===As,a),l===null)return null;Vl.copy(a),Vl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Vl);return c<e.near||c>e.far?null:{distance:c,point:Vl.clone(),object:i}}function Wl(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,zl),i.getVertexPosition(l,Hl),i.getVertexPosition(c,kl);let h=$g(i,t,e,n,zl,Hl,kl,ip);if(h){let f=new R;ji.getBarycoord(ip,zl,Hl,kl,f),s&&(h.uv=ji.getInterpolatedAttribute(s,a,l,c,f,new bt)),r&&(h.uv1=ji.getInterpolatedAttribute(r,a,l,c,f,new bt)),o&&(h.normal=ji.getInterpolatedAttribute(o,a,l,c,f,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new R,materialIndex:0};ji.getNormal(zl,Hl,kl,u.normal),h.face=u,h.barycoord=f}return h}var ca=class extends Dn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=un,h=un,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kr=class extends Re{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Or=new le,sp=new le,Xl=[],rp=new ai,Jg=new le,Wo=new It,Xo=new Di,ha=class extends It{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Kr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Jg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Or),rp.copy(t.boundingBox).applyMatrix4(Or),this.boundingBox.union(rp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Or),Xo.copy(t.boundingSphere).applyMatrix4(Or),this.boundingSphere.union(Xo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Wo.geometry=this.geometry,Wo.material=this.material,Wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xo.copy(this.boundingSphere),Xo.applyMatrix4(n),t.ray.intersectsSphere(Xo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Or),sp.multiplyMatrices(n,Or),Wo.matrixWorld=sp,Wo.raycast(t,Xl);for(let o=0,a=Xl.length;o<a;o++){let l=Xl[o];l.instanceId=r,l.object=this,e.push(l)}Xl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ca(new Float32Array(s*this.count),s,this.count,$c,ci));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vs=new Di,Kg=new bt(.5,.5),ql=new R,Ss=class{constructor(t=new Zn,e=new Zn,n=new Zn,s=new Zn,r=new Zn,o=new Zn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ri,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],g=r[9],p=r[10],x=r[11],y=r[12],v=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-o,d-h,x-m,T-y).normalize(),s[1].setComponents(c+o,d+h,x+m,T+y).normalize(),s[2].setComponents(c+a,d+f,x+g,T+v).normalize(),s[3].setComponents(c-a,d-f,x-g,T-v).normalize(),n)s[4].setComponents(l,u,p,M).normalize(),s[5].setComponents(c-l,d-u,x-p,T-M).normalize();else if(s[4].setComponents(c-l,d-u,x-p,T-M).normalize(),e===ri)s[5].setComponents(c+l,d+u,x+p,T+M).normalize();else if(e===Wr)s[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(t){Vs.center.set(0,0,0);let e=Kg.distanceTo(t.center);return Vs.radius=.7071067811865476+e,Vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ql.x=s.normal.x>0?t.max.x:t.min.x,ql.y=s.normal.y>0?t.max.y:t.min.y,ql.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ql)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},op=new le,gc=class i{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];op.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ss),n[s].setFromProjectionMatrix(op,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ss),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var jr=class extends li{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},xc=new R,yc=new R,ap=new le,qo=new Jr,Yl=new Di,Wu=new R,lp=new R,_c=class extends Ue{constructor(t=new oe,e=new jr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)xc.fromBufferAttribute(e,s-1),yc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=xc.distanceTo(yc);t.setAttribute("lineDistance",new zt(n,1))}else re("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yl.copy(n.boundingSphere),Yl.applyMatrix4(s),Yl.radius+=r,t.ray.intersectsSphere(Yl)===!1)return;ap.copy(s).invert(),qo.copy(t.ray).applyMatrix4(ap);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let g=d,p=m-1;g<p;g+=c){let x=h.getX(g),y=h.getX(g+1),v=Zl(this,t,qo,l,x,y,g);v&&e.push(v)}if(this.isLineLoop){let g=h.getX(m-1),p=h.getX(d),x=Zl(this,t,qo,l,g,p,m-1);x&&e.push(x)}}else{let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let g=d,p=m-1;g<p;g+=c){let x=Zl(this,t,qo,l,g,g+1,g);x&&e.push(x)}if(this.isLineLoop){let g=Zl(this,t,qo,l,m-1,d,m-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zl(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(xc.fromBufferAttribute(a,s),yc.fromBufferAttribute(a,r),e.distanceSqToSegment(xc,yc,Wu,lp)>n)return;Wu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Wu);if(!(c<t.near||c>t.far))return{distance:c,point:lp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var cp=new R,hp=new R,ua=class extends _c{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)cp.fromBufferAttribute(e,s),hp.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+cp.distanceTo(hp);t.setAttribute("lineDistance",new zt(n,1))}else re("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Xs=class extends li{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},up=new le,Qu=new Jr,$l=new Di,Jl=new R,Qr=class extends Ue{constructor(t=new oe,e=new Xs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$l.copy(n.boundingSphere),$l.applyMatrix4(s),$l.radius+=r,t.ray.intersectsSphere($l)===!1)return;up.copy(s).invert(),Qu.copy(t.ray).applyMatrix4(up);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=u,g=d;m<g;m++){let p=c.getX(m);Jl.fromBufferAttribute(f,p),fp(Jl,p,l,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=u,g=d;m<g;m++)Jl.fromBufferAttribute(f,m),fp(Jl,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function fp(i,t,e,n,s,r,o){let a=Qu.distanceSqToPoint(i);if(a<e){let l=new R;Qu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var fa=class extends Dn{constructor(t=[],e=js,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},nn=class extends Dn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ns=class extends Dn{constructor(t,e,n=Si,s,r,o,a=un,l=un,c,h=ts,f=1){if(h!==ts&&h!==os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Yr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},da=class extends ns{constructor(t,e=Si,n=js,s,r,o=un,a=un,l,c=ts){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},pa=class extends Dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ge=class i extends oe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(f,2));function m(g,p,x,y,v,M,T,E,_,b,w){let A=M/_,F=T/b,B=M/2,Q=T/2,H=E/2,$=_+1,tt=b+1,et=0,ft=0,j=new R;for(let pt=0;pt<tt;pt++){let vt=pt*F-Q;for(let Bt=0;Bt<$;Bt++){let kt=Bt*A-B;j[g]=kt*y,j[p]=vt*v,j[x]=H,c.push(j.x,j.y,j.z),j[g]=0,j[p]=0,j[x]=E>0?1:-1,h.push(j.x,j.y,j.z),f.push(Bt/_),f.push(1-pt/b),et+=1}}for(let pt=0;pt<b;pt++)for(let vt=0;vt<_;vt++){let Bt=u+vt+$*pt,kt=u+vt+$*(pt+1),O=u+(vt+1)+$*(pt+1),mt=u+(vt+1)+$*pt;l.push(Bt,kt,mt),l.push(kt,O,mt),ft+=6}a.addGroup(d,ft,w),d+=ft,u+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},gn=class i extends oe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,m=n*2+r,g=s+1,p=new R,x=new R;for(let y=0;y<=m;y++){let v=0,M=0,T=0,E=0;if(y<=n){let w=y/n,A=w*Math.PI/2;M=-h-t*Math.cos(A),T=t*Math.sin(A),E=-t*Math.cos(A),v=w*f}else if(y<=n+r){let w=(y-n)/r;M=-h+w*e,T=t,E=0,v=f+w*u}else{let w=(y-n-r)/n,A=w*Math.PI/2;M=h+t*Math.sin(A),T=t*Math.cos(A),E=t*Math.sin(A),v=f+u+w*f}let _=Math.max(0,Math.min(1,v/d)),b=0;y===0?b=.5/s:y===m&&(b=-.5/s);for(let w=0;w<=s;w++){let A=w/s,F=A*Math.PI*2,B=Math.sin(F),Q=Math.cos(F);x.x=-T*Q,x.y=M,x.z=T*B,a.push(x.x,x.y,x.z),p.set(-T*Q,E,T*B),p.normalize(),l.push(p.x,p.y,p.z),c.push(A+b,_)}if(y>0){let w=(y-1)*g;for(let A=0;A<s;A++){let F=w+A,B=w+A+1,Q=y*g+A,H=y*g+A+1;o.push(F,B,Q),o.push(B,H,Q)}}}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ve=class i extends oe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new R,h=new bt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("normal",new zt(a,3)),this.setAttribute("uv",new zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},pe=class i extends oe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,g=[],p=n/2,x=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new zt(f,3)),this.setAttribute("normal",new zt(u,3)),this.setAttribute("uv",new zt(d,2));function y(){let M=new R,T=new R,E=0,_=(e-t)/n;for(let b=0;b<=r;b++){let w=[],A=b/r,F=A*(e-t)+t;for(let B=0;B<=s;B++){let Q=B/s,H=Q*l+a,$=Math.sin(H),tt=Math.cos(H);T.x=F*$,T.y=-A*n+p,T.z=F*tt,f.push(T.x,T.y,T.z),M.set($,_,tt).normalize(),u.push(M.x,M.y,M.z),d.push(Q,1-A),w.push(m++)}g.push(w)}for(let b=0;b<s;b++)for(let w=0;w<r;w++){let A=g[w][b],F=g[w+1][b],B=g[w+1][b+1],Q=g[w][b+1];(t>0||w!==0)&&(h.push(A,F,Q),E+=3),(e>0||w!==r-1)&&(h.push(F,B,Q),E+=3)}c.addGroup(x,E,0),x+=E}function v(M){let T=m,E=new bt,_=new R,b=0,w=M===!0?t:e,A=M===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,p*A,0),u.push(0,A,0),d.push(.5,.5),m++;let F=m;for(let B=0;B<=s;B++){let H=B/s*l+a,$=Math.cos(H),tt=Math.sin(H);_.x=w*tt,_.y=p*A,_.z=w*$,f.push(_.x,_.y,_.z),u.push(0,A,0),E.x=$*.5+.5,E.y=tt*.5*A+.5,d.push(E.x,E.y),m++}for(let B=0;B<s;B++){let Q=T+B,H=F+B;M===!0?h.push(H,H+1,Q):h.push(H+1,H,Q),b+=3}c.addGroup(x,b,M===!0?1:2),x+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vi=class i extends pe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vc=class i extends oe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(r.slice(),3)),this.setAttribute("uv",new zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new R,M=new R,T=new R;for(let E=0;E<e.length;E+=3)d(e[E+0],v),d(e[E+1],M),d(e[E+2],T),l(v,M,T,y)}function l(y,v,M,T){let E=T+1,_=[];for(let b=0;b<=E;b++){_[b]=[];let w=y.clone().lerp(M,b/E),A=v.clone().lerp(M,b/E),F=E-b;for(let B=0;B<=F;B++)B===0&&b===E?_[b][B]=w:_[b][B]=w.clone().lerp(A,B/F)}for(let b=0;b<E;b++)for(let w=0;w<2*(E-b)-1;w++){let A=Math.floor(w/2);w%2===0?(u(_[b][A+1]),u(_[b+1][A]),u(_[b][A])):(u(_[b][A+1]),u(_[b+1][A+1]),u(_[b+1][A]))}}function c(y){let v=new R;for(let M=0;M<r.length;M+=3)v.x=r[M+0],v.y=r[M+1],v.z=r[M+2],v.normalize().multiplyScalar(y),r[M+0]=v.x,r[M+1]=v.y,r[M+2]=v.z}function h(){let y=new R;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let M=p(y)/2/Math.PI+.5,T=x(y)/Math.PI+.5;o.push(M,1-T)}m(),f()}function f(){for(let y=0;y<o.length;y+=6){let v=o[y+0],M=o[y+2],T=o[y+4],E=Math.max(v,M,T),_=Math.min(v,M,T);E>.9&&_<.1&&(v<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,v){let M=y*3;v.x=t[M+0],v.y=t[M+1],v.z=t[M+2]}function m(){let y=new R,v=new R,M=new R,T=new R,E=new bt,_=new bt,b=new bt;for(let w=0,A=0;w<r.length;w+=9,A+=6){y.set(r[w+0],r[w+1],r[w+2]),v.set(r[w+3],r[w+4],r[w+5]),M.set(r[w+6],r[w+7],r[w+8]),E.set(o[A+0],o[A+1]),_.set(o[A+2],o[A+3]),b.set(o[A+4],o[A+5]),T.copy(y).add(v).add(M).divideScalar(3);let F=p(T);g(E,A+0,y,F),g(_,A+2,v,F),g(b,A+4,M,F)}}function g(y,v,M,T){T<0&&y.x===1&&(o[v]=y.x-1),M.x===0&&M.z===0&&(o[v]=T/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var $n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){re("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new bt:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new R,s=[],r=[],o=[],a=new R,l=new le;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ye(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ye(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},to=class extends $n{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new bt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Mc=class extends to{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Af(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var dp=new R,pp=new R,Xu=new Af,qu=new Af,Yu=new Af,bs=class extends $n{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new R){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(pp.subVectors(s[0],s[1]).add(s[0]),c=pp);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(dp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=dp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);g<1e-4&&(g=1),m<1e-4&&(m=g),p<1e-4&&(p=g),Xu.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,g,p),qu.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,g,p),Yu.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,g,p)}else this.curveType==="catmullrom"&&(Xu.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),qu.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Yu.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Xu.calc(l),qu.calc(l),Yu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function mp(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function jg(i,t){let e=1-i;return e*e*t}function Qg(i,t){return 2*(1-i)*i*t}function tx(i,t){return i*i*t}function Ko(i,t,e,n){return jg(i,t)+Qg(i,e)+tx(i,n)}function ex(i,t){let e=1-i;return e*e*e*t}function nx(i,t){let e=1-i;return 3*e*e*i*t}function ix(i,t){return 3*(1-i)*i*i*t}function sx(i,t){return i*i*i*t}function jo(i,t,e,n,s){return ex(i,t)+nx(i,e)+ix(i,n)+sx(i,s)}var ma=class extends $n{constructor(t=new bt,e=new bt,n=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jo(t,s.x,r.x,o.x,a.x),jo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sc=class extends $n{constructor(t=new R,e=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new R){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jo(t,s.x,r.x,o.x,a.x),jo(t,s.y,r.y,o.y,a.y),jo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ga=class extends $n{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bc=class extends $n{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xa=class extends $n{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ko(t,s.x,r.x,o.x),Ko(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends $n{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ko(t,s.x,r.x,o.x),Ko(t,s.y,r.y,o.y),Ko(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qs=class extends $n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(mp(a,l.x,c.x,h.x,f.x),mp(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},Ec=Object.freeze({__proto__:null,ArcCurve:Mc,CatmullRomCurve3:bs,CubicBezierCurve:ma,CubicBezierCurve3:Sc,EllipseCurve:to,LineCurve:ga,LineCurve3:bc,QuadraticBezierCurve:xa,QuadraticBezierCurve3:ya,SplineCurve:qs}),Tc=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ec[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ec[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},is=class extends Tc{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ga(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new xa(this.currentPoint.clone(),new bt(t,e),new bt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ma(this.currentPoint.clone(),new bt(t,e),new bt(n,s),new bt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new qs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new to(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Nn=class extends is{constructor(t){super(t),this.uuid=ls(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new is().fromJSON(s))}return this}};function rx(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=l0(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=hx(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let d=i[u],m=i[u+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>f&&(f=m)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return _a(r,o,e,a,l,c,0),o}function l0(i,t,e,n,s){let r;if(s===Mx(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=gp(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=gp(o/n|0,i[o],i[o+1],r);return r&&eo(r,r.next)&&(Ma(r),r=r.next),r}function Ys(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(eo(e,e.next)||Ge(e.prev,e,e.next)===0)){if(Ma(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function _a(i,t,e,n,s,r,o){if(!i)return;!o&&r&&mx(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ax(i,n,s,r):ox(i)){t.push(l.i,i.i,c.i),Ma(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=lx(Ys(i),t),_a(i,t,e,n,s,r,2)):o===2&&cx(i,t,e,n,s,r):_a(Ys(i),t,e,n,s,r,1);break}}}function ox(i){let t=i.prev,e=i,n=i.next;if(Ge(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&Yo(s,a,r,l,o,c,m.x,m.y)&&Ge(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ax(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ge(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),m=Math.min(h,f,u),g=Math.max(a,l,c),p=Math.max(h,f,u),x=tf(d,m,t,e,n),y=tf(g,p,t,e,n),v=i.prevZ,M=i.nextZ;for(;v&&v.z>=x&&M&&M.z<=y;){if(v.x>=d&&v.x<=g&&v.y>=m&&v.y<=p&&v!==s&&v!==o&&Yo(a,h,l,f,c,u,v.x,v.y)&&Ge(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=d&&M.x<=g&&M.y>=m&&M.y<=p&&M!==s&&M!==o&&Yo(a,h,l,f,c,u,M.x,M.y)&&Ge(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=x;){if(v.x>=d&&v.x<=g&&v.y>=m&&v.y<=p&&v!==s&&v!==o&&Yo(a,h,l,f,c,u,v.x,v.y)&&Ge(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=g&&M.y>=m&&M.y<=p&&M!==s&&M!==o&&Yo(a,h,l,f,c,u,M.x,M.y)&&Ge(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function lx(i,t){let e=i;do{let n=e.prev,s=e.next.next;!eo(n,s)&&h0(n,e,e.next,s)&&va(n,s)&&va(s,n)&&(t.push(n.i,e.i,s.i),Ma(e),Ma(e.next),e=i=s),e=e.next}while(e!==i);return Ys(e)}function cx(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&yx(o,a)){let l=u0(o,a);o=Ys(o,o.next),l=Ys(l,l.next),_a(o,t,e,n,s,r,0),_a(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function hx(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=l0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(xx(c))}s.sort(ux);for(let r=0;r<s.length;r++)e=fx(s[r],e);return e}function ux(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function fx(i,t){let e=dx(i,t);if(!e)return t;let n=u0(e,i);return Ys(n,n.next),Ys(e,e.next)}function dx(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(eo(i,e))return e;do{if(eo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&c0(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);va(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&px(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function px(i,t){return Ge(i.prev,i,t.prev)<0&&Ge(t.next,i,i.next)<0}function mx(i,t,e,n){let s=i;do s.z===0&&(s.z=tf(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,gx(s)}function gx(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function tf(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function xx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function c0(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Yo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&c0(i,t,e,n,s,r,o,a)}function yx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!_x(i,t)&&(va(i,t)&&va(t,i)&&vx(i,t)&&(Ge(i.prev,i,t.prev)||Ge(i,t.prev,t))||eo(i,t)&&Ge(i.prev,i,i.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function eo(i,t){return i.x===t.x&&i.y===t.y}function h0(i,t,e,n){let s=jl(Ge(i,t,e)),r=jl(Ge(i,t,n)),o=jl(Ge(e,n,i)),a=jl(Ge(e,n,t));return!!(s!==r&&o!==a||s===0&&Kl(i,e,t)||r===0&&Kl(i,n,t)||o===0&&Kl(e,i,n)||a===0&&Kl(e,t,n))}function Kl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function jl(i){return i>0?1:i<0?-1:0}function _x(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&h0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function va(i,t){return Ge(i.prev,i,i.next)<0?Ge(i,t,i.next)>=0&&Ge(i,i.prev,t)>=0:Ge(i,t,i.prev)<0||Ge(i,i.next,t)<0}function vx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function u0(i,t){let e=ef(i.i,i.x,i.y),n=ef(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function gp(i,t,e,n){let s=ef(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ma(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ef(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Mx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var nf=class{static triangulate(t,e,n=2){return rx(t,e,n)}},oi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];xp(t),yp(n,t);let o=t.length;e.forEach(xp);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,yp(n,e[l]);let a=nf.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function xp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function yp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ni=class i extends oe{constructor(t=new Nn([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new zt(s,3)),this.setAttribute("uv",new zt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Sx,v,M=!1,T,E,_,b;if(x){v=x.getSpacedPoints(h),M=!0,u=!1;let it=x.isCatmullRomCurve3?x.closed:!1;T=x.computeFrenetFrames(h,it),E=new R,_=new R,b=new R}u||(p=0,d=0,m=0,g=0);let w=a.extractPoints(c),A=w.shape,F=w.holes;if(!oi.isClockWise(A)){A=A.reverse();for(let it=0,Lt=F.length;it<Lt;it++){let Dt=F[it];oi.isClockWise(Dt)&&(F[it]=Dt.reverse())}}function Q(it){let Dt=10000000000000001e-36,I=it[0];for(let D=1;D<=it.length;D++){let U=D%it.length,X=it[U],V=X.x-I.x,W=X.y-I.y,k=V*V+W*W,L=Math.max(Math.abs(X.x),Math.abs(X.y),Math.abs(I.x),Math.abs(I.y)),ct=Dt*L*L;if(k<=ct){it.splice(U,1),D--;continue}I=X}}Q(A),F.forEach(Q);let H=F.length,$=A;for(let it=0;it<H;it++){let Lt=F[it];A=A.concat(Lt)}function tt(it,Lt,Dt){return Lt||ce("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(Lt,Dt)}let et=A.length;function ft(it,Lt,Dt){let I,D,U,X=it.x-Lt.x,V=it.y-Lt.y,W=Dt.x-it.x,k=Dt.y-it.y,L=X*X+V*V,ct=X*k-V*W;if(Math.abs(ct)>Number.EPSILON){let st=Math.sqrt(L),_t=Math.sqrt(W*W+k*k),rt=Lt.x-V/st,Et=Lt.y+X/st,St=Dt.x-k/_t,qt=Dt.y+W/_t,P=((St-rt)*k-(qt-Et)*W)/(X*k-V*W);I=rt+X*P-it.x,D=Et+V*P-it.y;let S=I*I+D*D;if(S<=2)return new bt(I,D);U=Math.sqrt(S/2)}else{let st=!1;X>Number.EPSILON?W>Number.EPSILON&&(st=!0):X<-Number.EPSILON?W<-Number.EPSILON&&(st=!0):Math.sign(V)===Math.sign(k)&&(st=!0),st?(I=-V,D=X,U=Math.sqrt(L)):(I=X,D=V,U=Math.sqrt(L/2))}return new bt(I/U,D/U)}let j=[];for(let it=0,Lt=$.length,Dt=Lt-1,I=it+1;it<Lt;it++,Dt++,I++)Dt===Lt&&(Dt=0),I===Lt&&(I=0),j[it]=ft($[it],$[Dt],$[I]);let pt=[],vt,Bt=j.concat();for(let it=0,Lt=H;it<Lt;it++){let Dt=F[it];vt=[];for(let I=0,D=Dt.length,U=D-1,X=I+1;I<D;I++,U++,X++)U===D&&(U=0),X===D&&(X=0),vt[I]=ft(Dt[I],Dt[U],Dt[X]);pt.push(vt),Bt=Bt.concat(vt)}let kt;if(p===0)kt=oi.triangulateShape($,F);else{let it=[],Lt=[];for(let Dt=0;Dt<p;Dt++){let I=Dt/p,D=d*Math.cos(I*Math.PI/2),U=m*Math.sin(I*Math.PI/2)+g;for(let X=0,V=$.length;X<V;X++){let W=tt($[X],j[X],U);Wt(W.x,W.y,-D),I===0&&it.push(W)}for(let X=0,V=H;X<V;X++){let W=F[X];vt=pt[X];let k=[];for(let L=0,ct=W.length;L<ct;L++){let st=tt(W[L],vt[L],U);Wt(st.x,st.y,-D),I===0&&k.push(st)}I===0&&Lt.push(k)}}kt=oi.triangulateShape(it,Lt)}let O=kt.length,mt=m+g;for(let it=0;it<et;it++){let Lt=u?tt(A[it],Bt[it],mt):A[it];M?(_.copy(T.normals[0]).multiplyScalar(Lt.x),E.copy(T.binormals[0]).multiplyScalar(Lt.y),b.copy(v[0]).add(_).add(E),Wt(b.x,b.y,b.z)):Wt(Lt.x,Lt.y,0)}for(let it=1;it<=h;it++)for(let Lt=0;Lt<et;Lt++){let Dt=u?tt(A[Lt],Bt[Lt],mt):A[Lt];M?(_.copy(T.normals[it]).multiplyScalar(Dt.x),E.copy(T.binormals[it]).multiplyScalar(Dt.y),b.copy(v[it]).add(_).add(E),Wt(b.x,b.y,b.z)):Wt(Dt.x,Dt.y,f/h*it)}for(let it=p-1;it>=0;it--){let Lt=it/p,Dt=d*Math.cos(Lt*Math.PI/2),I=m*Math.sin(Lt*Math.PI/2)+g;for(let D=0,U=$.length;D<U;D++){let X=tt($[D],j[D],I);Wt(X.x,X.y,f+Dt)}for(let D=0,U=F.length;D<U;D++){let X=F[D];vt=pt[D];for(let V=0,W=X.length;V<W;V++){let k=tt(X[V],vt[V],I);M?Wt(k.x,k.y+v[h-1].y,v[h-1].x+Dt):Wt(k.x,k.y,f+Dt)}}}wt(),Pt();function wt(){let it=s.length/3;if(u){let Lt=0,Dt=et*Lt;for(let I=0;I<O;I++){let D=kt[I];ie(D[2]+Dt,D[1]+Dt,D[0]+Dt)}Lt=h+p*2,Dt=et*Lt;for(let I=0;I<O;I++){let D=kt[I];ie(D[0]+Dt,D[1]+Dt,D[2]+Dt)}}else{for(let Lt=0;Lt<O;Lt++){let Dt=kt[Lt];ie(Dt[2],Dt[1],Dt[0])}for(let Lt=0;Lt<O;Lt++){let Dt=kt[Lt];ie(Dt[0]+et*h,Dt[1]+et*h,Dt[2]+et*h)}}n.addGroup(it,s.length/3-it,0)}function Pt(){let it=s.length/3,Lt=0;Tt($,Lt),Lt+=$.length;for(let Dt=0,I=F.length;Dt<I;Dt++){let D=F[Dt];Tt(D,Lt),Lt+=D.length}n.addGroup(it,s.length/3-it,1)}function Tt(it,Lt){let Dt=it.length;for(;--Dt>=0;){let I=Dt,D=Dt-1;D<0&&(D=it.length-1);for(let U=0,X=h+p*2;U<X;U++){let V=et*U,W=et*(U+1),k=Lt+I+V,L=Lt+D+V,ct=Lt+D+W,st=Lt+I+W;Ot(k,L,ct,st)}}}function Wt(it,Lt,Dt){l.push(it),l.push(Lt),l.push(Dt)}function ie(it,Lt,Dt){ee(it),ee(Lt),ee(Dt);let I=s.length/3,D=y.generateTopUV(n,s,I-3,I-2,I-1);Jt(D[0]),Jt(D[1]),Jt(D[2])}function Ot(it,Lt,Dt,I){ee(it),ee(Lt),ee(I),ee(Lt),ee(Dt),ee(I);let D=s.length/3,U=y.generateSideWallUV(n,s,D-6,D-3,D-2,D-1);Jt(U[0]),Jt(U[1]),Jt(U[3]),Jt(U[1]),Jt(U[2]),Jt(U[3])}function ee(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}function Jt(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return bx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ec[s.type]().fromJSON(s)),new i(n,t.options)}},Sx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new bt(r,o),new bt(a,l),new bt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],m=t[s*3+2],g=t[r*3],p=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new bt(o,1-l),new bt(c,1-f),new bt(u,1-m),new bt(g,1-x)]:[new bt(a,1-l),new bt(h,1-f),new bt(d,1-m),new bt(p,1-x)]}};function bx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var no=class i extends vc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Sa=class i extends oe{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ye(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new R,u=new bt,d=new R,m=new R,g=new R,p=0,x=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,d.x=x*1,d.y=-p,d.z=x*0,g.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:g.normalize(),l.push(g.x,g.y,g.z);break;default:p=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,d.x=x*1,d.y=-p,d.z=x*0,m.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),l.push(d.x,d.y,d.z),g.copy(m)}for(let y=0;y<=e;y++){let v=n+y*h*s,M=Math.sin(v),T=Math.cos(v);for(let E=0;E<=t.length-1;E++){f.x=t[E].x*M,f.y=t[E].y,f.z=t[E].x*T,o.push(f.x,f.y,f.z),u.x=y/e,u.y=E/(t.length-1),a.push(u.x,u.y);let _=l[3*E+0]*M,b=l[3*E+1],w=l[3*E+0]*T;c.push(_,b,w)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){let M=v+y*t.length,T=M,E=M+t.length,_=M+t.length+1,b=M+1;r.push(T,E,b),r.push(_,b,E)}this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("uv",new zt(a,2)),this.setAttribute("normal",new zt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Jn=class i extends oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],m=[],g=[],p=[];for(let x=0;x<h;x++){let y=x*u-o;for(let v=0;v<c;v++){let M=v*f-r;m.push(M,-y,0),g.push(0,0,1),p.push(v/a),p.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<a;y++){let v=y+c*x,M=y+c*(x+1),T=y+1+c*(x+1),E=y+1+c*x;d.push(v,M,E),d.push(M,T,E)}this.setIndex(d),this.setAttribute("position",new zt(m,3)),this.setAttribute("normal",new zt(g,3)),this.setAttribute("uv",new zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Es=class i extends oe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new R,m=new bt;for(let g=0;g<=s;g++){for(let p=0;p<=n;p++){let x=r+p/n*o;d.x=f*Math.cos(x),d.y=f*Math.sin(x),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}f+=u}for(let g=0;g<s;g++){let p=g*(n+1);for(let x=0;x<n;x++){let y=x+p,v=y,M=y+n+1,T=y+n+2,E=y+1;a.push(v,M,E),a.push(M,T,E)}}this.setIndex(a),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ui=class i extends oe{constructor(t=new Nn([new bt(0,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new zt(s,3)),this.setAttribute("normal",new zt(r,3)),this.setAttribute("uv",new zt(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,m=u.holes;oi.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,x=m.length;p<x;p++){let y=m[p];oi.isClockWise(y)===!0&&(m[p]=y.reverse())}let g=oi.triangulateShape(d,m);for(let p=0,x=m.length;p<x;p++){let y=m[p];d=d.concat(y)}for(let p=0,x=d.length;p<x;p++){let y=d[p];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let p=0,x=g.length;p<x;p++){let y=g[p],v=y[0]+f,M=y[1]+f,T=y[2]+f;n.push(v,M,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Ex(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Ex(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ce=class i extends oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new R,u=new R,d=[],m=[],g=[],p=[];for(let x=0;x<=n;x++){let y=[],v=x/n,M=o+v*a,T=t*Math.cos(M),E=Math.sqrt(t*t-T*T),_=0;x===0&&o===0?_=.5/e:x===n&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let w=b/e,A=s+w*r;f.x=-E*Math.cos(A),f.y=T,f.z=E*Math.sin(A),m.push(f.x,f.y,f.z),u.copy(f).normalize(),g.push(u.x,u.y,u.z),p.push(w+_,1-v),y.push(c++)}h.push(y)}for(let x=0;x<n;x++)for(let y=0;y<e;y++){let v=h[x][y+1],M=h[x][y],T=h[x+1][y],E=h[x+1][y+1];(x!==0||o>0)&&d.push(v,M,E),(x!==n-1||l<Math.PI)&&d.push(M,T,E)}this.setIndex(d),this.setAttribute("position",new zt(m,3)),this.setAttribute("normal",new zt(g,3)),this.setAttribute("uv",new zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var xn=class i extends oe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new R,d=new R,m=new R;for(let g=0;g<=n;g++){let p=o+g/n*a;for(let x=0;x<=s;x++){let y=x/s*r;d.x=(t+e*Math.cos(p))*Math.cos(y),d.y=(t+e*Math.cos(p))*Math.sin(y),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),m.subVectors(d,u).normalize(),h.push(m.x,m.y,m.z),f.push(x/s),f.push(g/n)}}for(let g=1;g<=n;g++)for(let p=1;p<=s;p++){let x=(s+1)*g+p-1,y=(s+1)*(g-1)+p-1,v=(s+1)*(g-1)+p,M=(s+1)*g+p;l.push(x,y,M),l.push(y,v,M)}this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ba=class i extends oe{constructor(t=new ya(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new R,l=new R,c=new bt,h=new R,f=[],u=[],d=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new zt(f,3)),this.setAttribute("normal",new zt(u,3)),this.setAttribute("uv",new zt(d,2));function g(){for(let v=0;v<e;v++)p(v);p(r===!1?e:0),y(),x()}function p(v){h=t.getPointAt(v/e,h);let M=o.normals[v],T=o.binormals[v];for(let E=0;E<=s;E++){let _=E/s*Math.PI*2,b=Math.sin(_),w=-Math.cos(_);l.x=w*M.x+b*T.x,l.y=w*M.y+b*T.y,l.z=w*M.z+b*T.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function x(){for(let v=1;v<=e;v++)for(let M=1;M<=s;M++){let T=(s+1)*(v-1)+(M-1),E=(s+1)*v+(M-1),_=(s+1)*v+M,b=(s+1)*(v-1)+M;m.push(T,E,b),m.push(E,_,b)}}function y(){for(let v=0;v<=e;v++)for(let M=0;M<=s;M++)c.x=v/e,c.y=M/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ec[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function tr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(_p(s))s.isRenderTargetTexture?(re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(_p(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Tn(i){let t={};for(let e=0;e<i.length;e++){let n=tr(i[e]);for(let s in n)t[s]=n[s]}return t}function _p(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Tx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Cf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var cs={clone:tr,merge:Tn},wx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xe=class extends li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wx,this.fragmentShader=Rx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=tr(t.uniforms),this.uniformsGroups=Tx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new R().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ze().fromArray(s.value);break;case"m3":this.uniforms[n].value=new he().fromArray(s.value);break;case"m4":this.uniforms[n].value=new le().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},io=class extends Xe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ht=class extends li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qa,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ea=class extends li{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qa,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Gc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},wc=class extends li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Rc=class extends li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function zr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ql(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ts=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ac=class extends Ts{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ju,endingEnd:Ju}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ku:r=t,a=2*e-n;break;case ju:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ku:o=t,l=2*n-e;break;case ju:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),g=m*m,p=g*m,x=-u*p+2*u*g-u*m,y=(1+u)*p+(-1.5-2*u)*g+(-.5+u)*m+1,v=(-1-d)*p+(1.5+d)*g+.5*m,M=d*p-d*g;for(let T=0;T!==a;++T)r[T]=x*o[h+T]+y*o[c+T]+v*o[l+T]+M*o[f+T];return r}},Cc=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Ic=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Pc=class extends Ts{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(s-e),g=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*g+o[l+p]*m;return r}let u=a*2,d=t-1;for(let m=0;m!==a;++m){let g=o[c+m],p=o[l+m],x=d*u+m*2,y=f[x],v=f[x+1],M=t*u+m*2,T=h[M],E=h[M+1],_=Cx(n,e,y,T,s);r[m]=f0(_,g,v,E,p)}return r}};function f0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ax(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Cx(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=f0(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Ax(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zr(e,this.TimeBufferType),this.values=zr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:zr(t.times,Array),values:zr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ql(t.settings)&&(n.settings={inTangents:zr(t.settings.inTangents,Array),outTangents:zr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Pc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qo:e=this.InterpolantFactoryMethodDiscrete;break;case fc:e=this.InterpolantFactoryMethodLinear;break;case nc:e=this.InterpolantFactoryMethodSmooth;break;case $u:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return re("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qo;case this.InterpolantFactoryMethodLinear:return fc;case this.InterpolantFactoryMethodSmooth:return nc;case this.InterpolantFactoryMethodBezier:return $u}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ql(this.settings)&&(vp(this.settings.inTangents,t),vp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ql(this.settings)&&(Mp(this.settings.inTangents,t),Mp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ce("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ce("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ce("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ce("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&xg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ce("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===nc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let g=e[f+m];if(g!==e[u+m]||g!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ql(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Mp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=fc;var ws=class extends Kn{constructor(t,e,n){super(t,e,n)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=Qo;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Lc=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};Lc.prototype.ValueTypeName="color";var Dc=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};Dc.prototype.ValueTypeName="number";var Nc=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)We.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ta=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Nc(this.times,this.values,this.getValueSize(),t)}};Ta.prototype.ValueTypeName="quaternion";Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends Kn{constructor(t,e,n){super(t,e,n)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=Qo;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Uc=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};Uc.prototype.ValueTypeName="vector";var Fc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},d0=new Fc,Bc=class{constructor(t){this.manager=t!==void 0?t:d0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Bc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zs=class extends Ue{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},wa=class extends Zs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Zu=new le,Sp=new R,bp=new R,Ra=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ss,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Sp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sp),bp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Zu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Zu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Wr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Zu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},tc=new R,ec=new We,Pi=new R,Aa=class extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(tc,ec,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tc,ec,Pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(tc,ec,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tc,ec,Pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vs=new R,Ep=new bt,Tp=new bt,En=class extends Aa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($o*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qr*2*Math.atan(Math.tan($o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vs.x,vs.y).multiplyScalar(-t/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vs.x,vs.y).multiplyScalar(-t/vs.z)}getViewSize(t,e){return this.getViewBounds(t,Ep,Tp),e.subVectors(Tp,Ep)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($o*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var sf=class extends Ra{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0}},Mi=class extends Zs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new sf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},$s=class extends Aa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},rf=class extends Ra{constructor(){super(new $s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},so=class extends Zs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new rf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Ca=class extends Zs{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Hr=-90,kr=1,ro=class extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(Hr,kr,t,e);s.layers=this.layers,this.add(s);let r=new En(Hr,kr,t,e);r.layers=this.layers,this.add(r);let o=new En(Hr,kr,t,e);o.layers=this.layers,this.add(o);let a=new En(Hr,kr,t,e);a.layers=this.layers,this.add(a);let l=new En(Hr,kr,t,e);l.layers=this.layers,this.add(l);let c=new En(Hr,kr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Oc=class extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ia=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Ix.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Ix(){this._document.hidden===!1&&this.reset()}var If="\\[\\]\\.:\\/",Px=new RegExp("["+If+"]","g"),Pf="[^"+If+"]",Lx="[^"+If.replace("\\.","")+"]",Dx=/((?:WC+[\/:])*)/.source.replace("WC",Pf),Nx=/(WCOD+)?/.source.replace("WCOD",Lx),Ux=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pf),Fx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pf),Bx=new RegExp("^"+Dx+Nx+Ux+Fx+"$"),Ox=["material","materials","bones","map"],of=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Px,"")}static parseTrackName(t){let e=Bx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ox.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){re("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ce("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=of;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var X2=new Float32Array(1);var Bf=class Bf{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Bf.prototype.isMatrix2=!0;var af=Bf;function Lf(i,t,e,n){let s=zx(n);switch(e){case xf:return i*t;case $c:return i*t/s.components*s.byteLength;case Jc:return i*t/s.components*s.byteLength;case Cs:return i*t*2/s.components*s.byteLength;case Kc:return i*t*2/s.components*s.byteLength;case yf:return i*t*3/s.components*s.byteLength;case bi:return i*t*4/s.components*s.byteLength;case jc:return i*t*4/s.components*s.byteLength;case Ha:case ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ga:case Va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case th:case nh:return Math.max(i,16)*Math.max(t,8)/4;case Qc:case eh:return Math.max(i,8)*Math.max(t,8)/2;case ih:case sh:case oh:case ah:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rh:case Wa:case lh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ch:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case uh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case fh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case dh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ph:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case mh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case gh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case yh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case _h:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case vh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Mh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Sh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case bh:case Eh:case Th:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wh:case Rh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Xa:case Ah:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zx(i){switch(i){case kn:case df:return{byteLength:1,components:1};case co:case pf:case yn:return{byteLength:2,components:1};case Yc:case Zc:return{byteLength:2,components:4};case Si:case qc:case ci:return{byteLength:4,components:1};case mf:case gf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function U0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Wx(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){let m=f[u],g=f[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++u,f[u]=g)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){let g=f[d];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Xx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qx=`#ifdef USE_ALPHAHASH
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
#endif`,Yx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$x=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kx=`#ifdef USE_AOMAP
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
#endif`,jx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qx=`#ifdef USE_BATCHING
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
#endif`,t1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,e1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,n1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,i1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s1=`#ifdef USE_IRIDESCENCE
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
#endif`,r1=`#ifdef USE_BUMPMAP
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
#endif`,o1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,a1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,l1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,u1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,f1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,d1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,p1=`#define PI 3.141592653589793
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
} // validated`,m1=`vec3 transformedNormal = objectNormal;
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
#endif`,g1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,v1="gl_FragColor = linearToOutputTexel( gl_FragColor );",M1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,S1=`#ifdef USE_ENVMAP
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
#endif`,b1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,E1=`#ifdef USE_ENVMAP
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
#endif`,T1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,w1=`#ifdef USE_ENVMAP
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
#endif`,R1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,A1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,C1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,I1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,P1=`#ifdef USE_GRADIENTMAP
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
}`,L1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,N1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,U1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,F1=`#ifdef USE_ENVMAP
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
#endif`,B1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,O1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,H1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,k1=`PhysicalMaterial material;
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
#endif`,G1=`uniform sampler2D dfgLUT;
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
}`,V1=`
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
#endif`,W1=`#if defined( RE_IndirectDiffuse )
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
#endif`,X1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Y1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Z1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,K1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Q1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ty=`#if defined( USE_POINTS_UV )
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
#endif`,ey=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ny=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,iy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sy=`#if defined( USE_MORPHCOLORS )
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
#endif`,ry=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oy=`#ifdef USE_MORPHTARGETS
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
#endif`,ay=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ly=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dy=`#ifdef USE_NORMALMAP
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
#endif`,py=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,my=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_y=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,My=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,by=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ey=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ty=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ry=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ay=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cy=`float getShadowMask() {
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
}`,Iy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Py=`#ifdef USE_SKINNING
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
#endif`,Ly=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dy=`#ifdef USE_SKINNING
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
#endif`,Ny=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Uy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,By=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Oy=`#ifdef USE_TRANSMISSION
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
#endif`,zy=`#ifdef USE_TRANSMISSION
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
#endif`,Hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xy=`uniform sampler2D t2D;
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
}`,qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yy=`uniform float backgroundBlurriness;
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
}`,Zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$y=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jy=`#include <common>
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
}`,Ky=`#if DEPTH_PACKING == 3200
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
}`,jy=`#define DISTANCE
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
}`,Qy=`#define DISTANCE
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
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n_=`uniform float scale;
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
}`,i_=`uniform vec3 diffuse;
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
}`,s_=`#include <common>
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
}`,r_=`uniform vec3 diffuse;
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
}`,o_=`#define LAMBERT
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
}`,a_=`#define LAMBERT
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
}`,l_=`#define MATCAP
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
}`,c_=`#define MATCAP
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
}`,h_=`#define NORMAL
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
}`,u_=`#define NORMAL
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
}`,f_=`#define PHONG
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
}`,d_=`#define PHONG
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
}`,p_=`#define STANDARD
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
}`,m_=`#define STANDARD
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
}`,g_=`#define TOON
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
}`,x_=`#define TOON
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
}`,y_=`uniform float size;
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
}`,__=`uniform vec3 diffuse;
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
}`,v_=`#include <common>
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
}`,M_=`uniform vec3 color;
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
}`,S_=`uniform float rotation;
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
}`,b_=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:Xx,alphahash_pars_fragment:qx,alphamap_fragment:Yx,alphamap_pars_fragment:Zx,alphatest_fragment:$x,alphatest_pars_fragment:Jx,aomap_fragment:Kx,aomap_pars_fragment:jx,batching_pars_vertex:Qx,batching_vertex:t1,begin_vertex:e1,beginnormal_vertex:n1,bsdfs:i1,iridescence_fragment:s1,bumpmap_pars_fragment:r1,clipping_planes_fragment:o1,clipping_planes_pars_fragment:a1,clipping_planes_pars_vertex:l1,clipping_planes_vertex:c1,color_fragment:h1,color_pars_fragment:u1,color_pars_vertex:f1,color_vertex:d1,common:p1,defaultnormal_vertex:m1,displacementmap_pars_vertex:g1,displacementmap_vertex:x1,emissivemap_fragment:y1,emissivemap_pars_fragment:_1,colorspace_fragment:v1,colorspace_pars_fragment:M1,envmap_fragment:S1,envmap_common_pars_fragment:b1,envmap_pars_fragment:E1,envmap_pars_vertex:T1,envmap_physical_pars_fragment:F1,envmap_vertex:w1,fog_vertex:R1,fog_pars_vertex:A1,fog_fragment:C1,fog_pars_fragment:I1,gradientmap_pars_fragment:P1,lightmap_pars_fragment:L1,lights_lambert_fragment:D1,lights_lambert_pars_fragment:N1,lights_pars_begin:U1,lights_toon_fragment:B1,lights_toon_pars_fragment:O1,lights_phong_fragment:z1,lights_phong_pars_fragment:H1,lights_physical_fragment:k1,lights_physical_pars_fragment:G1,lights_fragment_begin:V1,lights_fragment_maps:W1,lights_fragment_end:X1,lightprobes_pars_fragment:q1,logdepthbuf_fragment:Y1,logdepthbuf_pars_fragment:Z1,logdepthbuf_pars_vertex:$1,logdepthbuf_vertex:J1,map_fragment:K1,map_pars_fragment:j1,map_particle_fragment:Q1,map_particle_pars_fragment:ty,metalnessmap_fragment:ey,metalnessmap_pars_fragment:ny,morphinstance_vertex:iy,morphcolor_vertex:sy,morphnormal_vertex:ry,morphtarget_pars_vertex:oy,morphtarget_vertex:ay,normal_fragment_begin:ly,normal_fragment_maps:cy,normal_pars_fragment:hy,normal_pars_vertex:uy,normal_vertex:fy,normalmap_pars_fragment:dy,clearcoat_normal_fragment_begin:py,clearcoat_normal_fragment_maps:my,clearcoat_pars_fragment:gy,iridescence_pars_fragment:xy,opaque_fragment:yy,packing:_y,premultiplied_alpha_fragment:vy,project_vertex:My,dithering_fragment:Sy,dithering_pars_fragment:by,roughnessmap_fragment:Ey,roughnessmap_pars_fragment:Ty,shadowmap_pars_fragment:wy,shadowmap_pars_vertex:Ry,shadowmap_vertex:Ay,shadowmask_pars_fragment:Cy,skinbase_vertex:Iy,skinning_pars_vertex:Py,skinning_vertex:Ly,skinnormal_vertex:Dy,specularmap_fragment:Ny,specularmap_pars_fragment:Uy,tonemapping_fragment:Fy,tonemapping_pars_fragment:By,transmission_fragment:Oy,transmission_pars_fragment:zy,uv_pars_fragment:Hy,uv_pars_vertex:ky,uv_vertex:Gy,worldpos_vertex:Vy,background_vert:Wy,background_frag:Xy,backgroundCube_vert:qy,backgroundCube_frag:Yy,cube_vert:Zy,cube_frag:$y,depth_vert:Jy,depth_frag:Ky,distance_vert:jy,distance_frag:Qy,equirect_vert:t_,equirect_frag:e_,linedashed_vert:n_,linedashed_frag:i_,meshbasic_vert:s_,meshbasic_frag:r_,meshlambert_vert:o_,meshlambert_frag:a_,meshmatcap_vert:l_,meshmatcap_frag:c_,meshnormal_vert:h_,meshnormal_frag:u_,meshphong_vert:f_,meshphong_frag:d_,meshphysical_vert:p_,meshphysical_frag:m_,meshtoon_vert:g_,meshtoon_frag:x_,points_vert:y_,points_frag:__,shadow_vert:v_,shadow_frag:M_,sprite_vert:S_,sprite_frag:b_},Yt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},zi={basic:{uniforms:Tn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Tn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Tn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Tn([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Tn([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new ne(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Tn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Tn([Yt.points,Yt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Tn([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Tn([Yt.common,Yt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Tn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Tn([Yt.sprite,Yt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distance:{uniforms:Tn([Yt.common,Yt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distance_vert,fragmentShader:xe.distance_frag},shadow:{uniforms:Tn([Yt.lights,Yt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};zi.physical={uniforms:Tn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new he},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var Ih={r:0,b:0,g:0},E_=new le,F0=new he;F0.set(-1,0,0,0,1,0,0,0,1);function T_(i,t,e,n,s,r){let o=new ne(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function d(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){let M=y.backgroundBlurriness>0;v=t.get(v,M)}return v}function m(y){let v=!1,M=d(y);M===null?p(o,a):M&&M.isColor&&(p(M,1),v=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,v){let M=d(v);M&&M.isCubeTexture?(c===void 0&&(c=new It(new ge(1,1,1),new Xe({name:"BackgroundCubeMaterial",uniforms:tr(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(E_.makeRotationFromEuler(v.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(F0),c.material.toneMapped=_e.getTransfer(M.colorSpace)!==Te,(h!==M||f!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new It(new Jn(2,2),new Xe({name:"BackgroundMaterial",uniforms:tr(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:As,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=_e.getTransfer(M.colorSpace)!==Te,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,u=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(Ih,Cf(i)),e.buffers.color.setClear(Ih.r,Ih.g,Ih.b,v,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),a=v,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,p(o,a)},render:m,addToRenderList:g,dispose:x}}function w_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(F,B,Q,H,$){let tt=!1,et=f(F,H,Q,B);r!==et&&(r=et,c(r.object)),tt=d(F,H,Q,$),tt&&m(F,H,Q,$),$!==null&&t.update($,i.ELEMENT_ARRAY_BUFFER),(tt||o)&&(o=!1,M(F,B,Q,H),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function f(F,B,Q,H){let $=H.wireframe===!0,tt=n[B.id];tt===void 0&&(tt={},n[B.id]=tt);let et=F.isInstancedMesh===!0?F.id:0,ft=tt[et];ft===void 0&&(ft={},tt[et]=ft);let j=ft[Q.id];j===void 0&&(j={},ft[Q.id]=j);let pt=j[$];return pt===void 0&&(pt=u(l()),j[$]=pt),pt}function u(F){let B=[],Q=[],H=[];for(let $=0;$<e;$++)B[$]=0,Q[$]=0,H[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:Q,attributeDivisors:H,object:F,attributes:{},index:null}}function d(F,B,Q,H){let $=r.attributes,tt=B.attributes,et=0,ft=Q.getAttributes();for(let j in ft)if(ft[j].location>=0){let vt=$[j],Bt=tt[j];if(Bt===void 0&&(j==="instanceMatrix"&&F.instanceMatrix&&(Bt=F.instanceMatrix),j==="instanceColor"&&F.instanceColor&&(Bt=F.instanceColor)),vt===void 0||vt.attribute!==Bt||Bt&&vt.data!==Bt.data)return!0;et++}return r.attributesNum!==et||r.index!==H}function m(F,B,Q,H){let $={},tt=B.attributes,et=0,ft=Q.getAttributes();for(let j in ft)if(ft[j].location>=0){let vt=tt[j];vt===void 0&&(j==="instanceMatrix"&&F.instanceMatrix&&(vt=F.instanceMatrix),j==="instanceColor"&&F.instanceColor&&(vt=F.instanceColor));let Bt={};Bt.attribute=vt,vt&&vt.data&&(Bt.data=vt.data),$[j]=Bt,et++}r.attributes=$,r.attributesNum=et,r.index=H}function g(){let F=r.newAttributes;for(let B=0,Q=F.length;B<Q;B++)F[B]=0}function p(F){x(F,0)}function x(F,B){let Q=r.newAttributes,H=r.enabledAttributes,$=r.attributeDivisors;Q[F]=1,H[F]===0&&(i.enableVertexAttribArray(F),H[F]=1),$[F]!==B&&(i.vertexAttribDivisor(F,B),$[F]=B)}function y(){let F=r.newAttributes,B=r.enabledAttributes;for(let Q=0,H=B.length;Q<H;Q++)B[Q]!==F[Q]&&(i.disableVertexAttribArray(Q),B[Q]=0)}function v(F,B,Q,H,$,tt,et){et===!0?i.vertexAttribIPointer(F,B,Q,$,tt):i.vertexAttribPointer(F,B,Q,H,$,tt)}function M(F,B,Q,H){g();let $=H.attributes,tt=Q.getAttributes(),et=B.defaultAttributeValues;for(let ft in tt){let j=tt[ft];if(j.location>=0){let pt=$[ft];if(pt===void 0&&(ft==="instanceMatrix"&&F.instanceMatrix&&(pt=F.instanceMatrix),ft==="instanceColor"&&F.instanceColor&&(pt=F.instanceColor)),pt!==void 0){let vt=pt.normalized,Bt=pt.itemSize,kt=t.get(pt);if(kt===void 0)continue;let O=kt.buffer,mt=kt.type,wt=kt.bytesPerElement,Pt=mt===i.INT||mt===i.UNSIGNED_INT||pt.gpuType===qc;if(pt.isInterleavedBufferAttribute){let Tt=pt.data,Wt=Tt.isInterleavedBuffer===!0?Tt.stride:Tt.itemSize,ie=pt.offset;if(Tt.isInstancedInterleavedBuffer||Tt.isInstancedBufferAttribute){for(let Ot=0;Ot<j.locationSize;Ot++)x(j.location+Ot,Tt.meshPerAttribute);F.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let Ot=0;Ot<j.locationSize;Ot++)p(j.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,O);for(let Ot=0;Ot<j.locationSize;Ot++)v(j.location+Ot,Bt/j.locationSize,mt,vt,Wt*wt,(ie+Bt/j.locationSize*Ot)*wt,Pt)}else{if(pt.isInstancedBufferAttribute){for(let Tt=0;Tt<j.locationSize;Tt++)x(j.location+Tt,pt.meshPerAttribute);F.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Tt=0;Tt<j.locationSize;Tt++)p(j.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,O);for(let Tt=0;Tt<j.locationSize;Tt++)v(j.location+Tt,Bt/j.locationSize,mt,vt,Bt*wt,Bt/j.locationSize*Tt*wt,Pt)}}else if(et!==void 0){let vt=et[ft];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(j.location,vt);break;case 3:i.vertexAttrib3fv(j.location,vt);break;case 4:i.vertexAttrib4fv(j.location,vt);break;default:i.vertexAttrib1fv(j.location,vt)}}}}y()}function T(){w();for(let F in n){let B=n[F];for(let Q in B){let H=B[Q];for(let $ in H){let tt=H[$];for(let et in tt)h(tt[et].object),delete tt[et];delete H[$]}}delete n[F]}}function E(F){if(n[F.id]===void 0)return;let B=n[F.id];for(let Q in B){let H=B[Q];for(let $ in H){let tt=H[$];for(let et in tt)h(tt[et].object),delete tt[et];delete H[$]}}delete n[F.id]}function _(F){for(let B in n){let Q=n[B];for(let H in Q){let $=Q[H];if($[F.id]===void 0)continue;let tt=$[F.id];for(let et in tt)h(tt[et].object),delete tt[et];delete $[F.id]}}}function b(F){for(let B in n){let Q=n[B],H=F.isInstancedMesh===!0?F.id:0,$=Q[H];if($!==void 0){for(let tt in $){let et=$[tt];for(let ft in et)h(et[ft].object),delete et[ft];delete $[tt]}delete Q[H],Object.keys(Q).length===0&&delete n[B]}}}function w(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:g,enableAttribute:p,disableUnusedAttributes:y}}function R_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function A_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==bi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let b=_===yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==kn&&_!==ci&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(re("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:M,maxSamples:T,samples:E}}function C_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Zn,a=new he,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,g=f.clipIntersection,p=f.clipShadows,x=i.get(f);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,v=y*4,M=x.clippingState||null;l.value=M,M=h(m,u,v,d);for(let T=0;T!==v;++T)M[T]=e[T];x.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,m){let g=f!==null?f.length:0,p=null;if(g!==0){if(p=l.value,m!==!0||p===null){let x=d+g*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<x)&&(p=new Float32Array(x));for(let v=0,M=d;v!==g;++v,M+=4)o.copy(f[v]).applyMatrix4(y,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}var $a=class extends en{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new fa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ge(5,5,5),r=new Xe({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:ss});r.uniforms.tEquirect.value=e;let o=new It(s,r),a=e.minFilter;return e.minFilter===rs&&(e.minFilter=Ln),new ro(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},p0=256,I_=3,P_=20,B0=256,O0=16,L_=3,D_=new R,N_=new ne,uo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ro(1,10,null),this._boxMesh=new It(new ge(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=D_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(N_));let p=new ro(n,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=m,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=x0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=g0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(p0,Tf(t))}_fromTexture(t,e){t.mapping===js||t.mapping===lo?this._setSize(t.image.length===0?p0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=m0(t,!1,!1),n=Math.log2(t)-I_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=m0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===js||t.mapping===lo?(this._cubemapMaterial===null&&(this._cubemapMaterial=x0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=g0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=U_(),this._integrationMaterial=F_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/O0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-L_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(B0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=B_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function m0(i,t,e){return new $a(i,{minFilter:rs,generateMipmaps:t,type:yn,colorSpace:ta,depthBuffer:e})}function Ja(i,t,e){return new Xe({name:i,uniforms:t,vertexShader:xe.cube_vert,fragmentShader:e,side:sn,blending:ss,depthTest:!1,depthWrite:!1})}function U_(){return Ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${B0}u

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
	`)}function F_(){return Ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:O0}},`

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
	`)}function B_(){return Ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${P_}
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
	`)}function g0(){return Ja("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function x0(){return Ja("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function O_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Vc||d===Wc)if(t.has(u)){let m=t.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let g=new $a(m.height);return g.fromEquirectangularTexture(i,u),t.set(u,g),u.addEventListener("dispose",c),a(g.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===Vc||d===Wc,g=d===js||d===lo;if(m||g){let p=e.get(u),x=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new uo(i)),p=m?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let y=u.image;return m&&y&&y.height>0||g&&y&&l(y)?(n===null&&(n=new uo(i)),p=m?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,d){return d===Vc?u.mapping=js:d===Wc&&(u.mapping=lo),u}function l(u){let d=0,m=6;for(let g=0;g<m;g++)u[g]!==void 0&&d++;return d===m}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function z_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Zo("WebGLRenderer: "+n+" extension not supported."),s}}}function H_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let g=r.get(m);g&&(t.remove(g),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,g){return s[g.id]!==void 0||(g.addEventListener("dispose",a),s[g.id]=new WeakRef(g),o.register(g,g.id,g),e.memory.geometries++),g}function h(m){let g=m.attributes;for(let p in g)t.update(g[p],i.ARRAY_BUFFER)}function f(m){let g=m.index,p=m.attributes.position,x=0;if(p===void 0)return;let y=g!==null?g.array.length:p.array.length/3-1,v=p.count>=65535?aa:oa,M=new v(Math.ceil(y/3)*6,1),T=M.array;if(g!==null){let _=g.array;x=g.version;for(let b=0,w=0;b<y;b+=3){let A=_[b+0],F=_[b+1],B=_[b+2];T[w++]=A,T[w++]=F,T[w++]=F,T[w++]=B,T[w++]=B,T[w++]=A}}else{x=p.version;for(let _=0,b=0;_<y;_+=3){let w=_+0,A=_+1,F=_+2;T[b++]=w,T[b++]=A,T[b++]=A,T[b++]=F,T[b++]=F,T[b++]=w}}M.version=x;let E=r.get(m);E&&t.remove(E),r.set(m,M)}function u(m){let g=r.get(m);if(g){let p=m.index;p!==null&&g.version<p.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let g=s[m].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function k_(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let g=0;for(let p=0;p<d;p++)g+=u[p];e.update(g,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function G_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ce("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function V_(i,t,e){let n=new WeakMap,s=new ze;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let w=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),g===!0&&(v=3);let M=a.attributes.position.count*v,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let E=new Float32Array(M*T*4*f),_=new sa(E,M,T,f);_.type=ci,_.needsUpdate=!0;let b=v*4;for(let A=0;A<f;A++){let F=p[A],B=x[A],Q=y[A],H=M*T*4*A;for(let $=0;$<F.count;$++){let tt=$*b;d===!0&&(s.fromBufferAttribute(F,$),E[H+tt+0]=s.x,E[H+tt+1]=s.y,E[H+tt+2]=s.z,E[H+tt+3]=0),m===!0&&(s.fromBufferAttribute(B,$),E[H+tt+4]=s.x,E[H+tt+5]=s.y,E[H+tt+6]=s.z,E[H+tt+7]=0),g===!0&&(s.fromBufferAttribute(Q,$),E[H+tt+8]=s.x,E[H+tt+9]=s.y,E[H+tt+10]=s.z,E[H+tt+11]=Q.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new bt(M,T)},n.set(a,u),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function W_(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var X_={[Da]:"LINEAR_TONE_MAPPING",[Na]:"REINHARD_TONE_MAPPING",[Ua]:"CINEON_TONE_MAPPING",[Ks]:"ACES_FILMIC_TONE_MAPPING",[Ba]:"AGX_TONE_MAPPING",[Oa]:"NEUTRAL_TONE_MAPPING",[Fa]:"CUSTOM_TONE_MAPPING"};function q_(i,t,e,n,s,r){let o=new en(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new oe;h.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new zt([0,2,0,0,2,0],2));let f=new io({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new It(h,f),d=new $s(-1,1,1,-1,0,1),m=null,g=null,p=!1,x,y=null,v=[],M=!1;this.setSize=function(T,E){o.setSize(T,E),a!==null&&a.setSize(T,E),l!==null&&l.setSize(T,E);for(let _=0;_<v.length;_++){let b=v[_];b.setSize&&b.setSize(T,E)}},this.setEffects=function(T){v=T,M=v.length>0&&v[0].isRenderPass===!0;let E=o.width,_=o.height;v.length>0&&a===null&&(a=new en(E,_,{type:yn,depthBuffer:!1,stencilBuffer:!1}),l=new en(E,_,{type:yn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&v.some(w=>w.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new ns(E,_),r===!0&&(c.format=os,c.type=Qs)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let w=0;w<v.length;w++){let A=v[w];A.setSize&&A.setSize(E,_),b&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(T,E){if(p||T.toneMapping===Fi&&v.length===0)return!1;if(y=E,E!==null){let _=E.width,b=E.height;(o.width!==_||o.height!==b)&&this.setSize(_,b)}return M===!1&&T.setRenderTarget(o),x=T.toneMapping,T.toneMapping=Fi,!0},this.hasRenderPass=function(){return M},this.end=function(T,E){T.toneMapping=x,p=!0;let _=o,b=a;for(let w=0;w<v.length;w++){let A=v[w];A.enabled!==!1&&(A.render(T,b,_,E),A.needsSwap!==!1&&(_=b,b=b===a?l:a))}if(m!==T.outputColorSpace||g!==T.toneMapping){m=T.outputColorSpace,g=T.toneMapping,f.defines={},_e.getTransfer(m)===Te&&(f.defines.SRGB_TRANSFER="");let w=X_[g];w&&(f.defines[w]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(y),T.render(u,d),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var z0=new Dn,H0=new ns(1,1),k0=new da(1),G0=new sa,V0=new mc,W0=new fa,y0=[],_0=[],v0=new Float32Array(16),M0=new Float32Array(9),S0=new Float32Array(4);function fo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=y0[s];if(r===void 0&&(r=new Float32Array(s),y0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function on(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Dh(i,t){let e=_0[t];e===void 0&&(e=new Int32Array(t),_0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Y_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2fv(this.addr,t),on(e,t)}}function $_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;i.uniform3fv(this.addr,t),on(e,t)}}function J_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4fv(this.addr,t),on(e,t)}}function K_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;S0.set(n),i.uniformMatrix2fv(this.addr,!1,S0),on(e,n)}}function j_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;M0.set(n),i.uniformMatrix3fv(this.addr,!1,M0),on(e,n)}}function Q_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;v0.set(n),i.uniformMatrix4fv(this.addr,!1,v0),on(e,n)}}function tv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2iv(this.addr,t),on(e,t)}}function nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3iv(this.addr,t),on(e,t)}}function iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4iv(this.addr,t),on(e,t)}}function sv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2uiv(this.addr,t),on(e,t)}}function ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3uiv(this.addr,t),on(e,t)}}function av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4uiv(this.addr,t),on(e,t)}}function Nh(i){return i.version===0&&(i.compareFunction=Mf,i.needsUpdate=!0),i}function lv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Nh(H0):r=z0,e.setTexture2D(t||r,s)}function cv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||V0,s)}function hv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Nh(k0):r=W0,e.setTextureCube(t||r,s)}function uv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||G0,s)}function fv(i){switch(i){case 5126:return Y_;case 35664:return Z_;case 35665:return $_;case 35666:return J_;case 35674:return K_;case 35675:return j_;case 35676:return Q_;case 5124:case 35670:return tv;case 35667:case 35671:return ev;case 35668:case 35672:return nv;case 35669:case 35673:return iv;case 5125:return sv;case 36294:return rv;case 36295:return ov;case 36296:return av;case 35678:case 36198:case 36298:case 36306:case 35682:return lv;case 35679:case 36299:case 36307:return cv;case 35680:case 36300:case 36308:case 36293:return hv;case 36289:case 36303:case 36311:case 36292:return uv}}function dv(i,t){i.uniform1fv(this.addr,t)}function pv(i,t){let e=fo(t,this.size,2);i.uniform2fv(this.addr,e)}function mv(i,t){let e=fo(t,this.size,3);i.uniform3fv(this.addr,e)}function gv(i,t){let e=fo(t,this.size,4);i.uniform4fv(this.addr,e)}function xv(i,t){let e=fo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function yv(i,t){let e=fo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function _v(i,t){let e=fo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function vv(i,t){i.uniform1iv(this.addr,t)}function Mv(i,t){i.uniform2iv(this.addr,t)}function Sv(i,t){i.uniform3iv(this.addr,t)}function bv(i,t){i.uniform4iv(this.addr,t)}function Ev(i,t){i.uniform1uiv(this.addr,t)}function Tv(i,t){i.uniform2uiv(this.addr,t)}function wv(i,t){i.uniform3uiv(this.addr,t)}function Rv(i,t){i.uniform4uiv(this.addr,t)}function Av(i,t,e){let n=this.cache,s=t.length,r=Dh(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Nh(H0):o=z0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Cv(i,t,e){let n=this.cache,s=t.length,r=Dh(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||V0,r[o])}function Iv(i,t,e){let n=this.cache,s=t.length,r=Dh(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Nh(k0):o=W0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Pv(i,t,e){let n=this.cache,s=t.length,r=Dh(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||G0,r[o])}function Lv(i){switch(i){case 5126:return dv;case 35664:return pv;case 35665:return mv;case 35666:return gv;case 35674:return xv;case 35675:return yv;case 35676:return _v;case 5124:case 35670:return vv;case 35667:case 35671:return Mv;case 35668:case 35672:return Sv;case 35669:case 35673:return bv;case 5125:return Ev;case 36294:return Tv;case 36295:return wv;case 36296:return Rv;case 35678:case 36198:case 36298:case 36306:case 35682:return Av;case 35679:case 36299:case 36307:return Cv;case 35680:case 36300:case 36308:case 36293:return Iv;case 36289:case 36303:case 36311:case 36292:return Pv}}var Hf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=fv(e.type)}},kf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lv(e.type)}},Gf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Of=/(\w+)(\])?(\[|\.)?/g;function b0(i,t){i.seq.push(t),i.map[t.id]=t}function Dv(i,t,e){let n=i.name,s=n.length;for(Of.lastIndex=0;;){let r=Of.exec(n),o=Of.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){b0(e,c===void 0?new Hf(a,i,t):new kf(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Gf(a),b0(e,f)),e=f}}}var ho=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Dv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function E0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Nv=37297,Uv=0;function Fv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var T0=new he;function Bv(i){_e._getMatrix(T0,_e.workingColorSpace,i);let t=`mat3( ${T0.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(i)){case ea:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return re("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function w0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Fv(i.getShaderSource(t),a)}else return r}function Ov(i,t){let e=Bv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var zv={[Da]:"Linear",[Na]:"Reinhard",[Ua]:"Cineon",[Ks]:"ACESFilmic",[Ba]:"AgX",[Oa]:"Neutral",[Fa]:"Custom"};function Hv(i,t){let e=zv[t];return e===void 0?(re("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ph=new R;function kv(){_e.getLuminanceCoefficients(Ph);let i=Ph.x.toFixed(4),t=Ph.y.toFixed(4),e=Ph.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Za).join(`
`)}function Vv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Wv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Za(i){return i!==""}function R0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function A0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Xv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vf(i){return i.replace(Xv,qv)}function qv(i,t){let e=xe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Vf(e)}var Yv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function C0(i){return i.replace(Yv,Zv)}function Zv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function I0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var $v={[Pa]:"SHADOWMAP_TYPE_PCF",[oo]:"SHADOWMAP_TYPE_VSM"};function Jv(i){return $v[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Kv={[lo]:"ENVMAP_MODE_REFRACTION"};function jv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Kv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Qv={[Gc]:"ENVMAP_BLENDING_MULTIPLY",[Xp]:"ENVMAP_BLENDING_MIX",[qp]:"ENVMAP_BLENDING_ADD"};function tM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Qv[i.combine]||"ENVMAP_BLENDING_NONE"}function eM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Jv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=jv(e),f=tM(e),u=Gv(e),d=Vv(r),m=s.createProgram(),g,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Za).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Za).join(`
`),p.length>0&&(p+=`
`)):(g=[I0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Za).join(`
`),p=[I0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fi?"#define TONE_MAPPING":"",e.toneMapping!==Fi?xe.tonemapping_pars_fragment:"",e.toneMapping!==Fi?Hv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,Ov("linearToOutputTexel",e.outputColorSpace),kv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Za).join(`
`)),o=Vf(o),o=R0(o,e),o=A0(o,e),a=Vf(a),a=R0(a,e),a=A0(a,e),o=C0(o),a=C0(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===bf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=x+g+o,v=x+p+a,M=E0(s,s.VERTEX_SHADER,y),T=E0(s,s.FRAGMENT_SHADER,v);s.attachShader(m,M),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(A){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(m)||"",B=s.getShaderInfoLog(M)||"",Q=s.getShaderInfoLog(T)||"",H=F.trim(),$=B.trim(),tt=Q.trim(),et=!0,ft=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(et=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,T);else{let j=w0(s,M,"vertex"),pt=w0(s,T,"fragment");ce("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+H+`
`+j+`
`+pt)}else H!==""?re("WebGLProgram: Program Info Log:",H):($===""||tt==="")&&(ft=!1);ft&&(A.diagnostics={runnable:et,programLog:H,vertexShader:{log:$,prefix:g},fragmentShader:{log:tt,prefix:p}})}s.deleteShader(M),s.deleteShader(T),_=new ho(s,m),b=Wv(s,m)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(m,Nv)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Uv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=T,this}var nM=0,Wf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Xf(t),e.set(t,n)),n}},Xf=class{constructor(t){this.id=nM++,this.code=t,this.usedTimes=0}};function iM(i){return i===Cs||i===Wa||i===Xa}function sM(i,t,e,n,s,r){let o=new ra,a=new Wf,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,b,w,A,F,B){let Q=A.fog,H=F.geometry,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,tt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,et=t.get(_.envMap||$,tt),ft=u[_.type],j=n.precision;_.precision!==null&&(j=n.getMaxPrecision(_.precision),j!==_.precision&&re("WebGLProgram.getParameters:",_.precision,"not supported, using",j,"instead."));let pt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,vt=pt!==void 0?pt.length:0,Bt=0;H.morphAttributes.position!==void 0&&(Bt=1),H.morphAttributes.normal!==void 0&&(Bt=2),H.morphAttributes.color!==void 0&&(Bt=3);let kt,O,mt,wt;if(ft){let At=zi[ft];kt=At.vertexShader,O=At.fragmentShader}else{kt=_.vertexShader,O=_.fragmentShader;let At=a.getVertexShaderStage(_),$t=a.getFragmentShaderStage(_);a.update(_,At,$t),mt=At.id,wt=$t.id}let Pt=i.getRenderTarget(),Tt=i.state.buffers.depth.getReversed(),Wt=F.isInstancedMesh===!0,ie=F.isBatchedMesh===!0,Ot=!!_.map,ee=!!_.matcap,Jt=!!et,it=Jt&&et.isPMREMTexture===!0,Lt=!!_.aoMap,Dt=!!_.lightMap,I=!!_.bumpMap&&_.wireframe===!1,D=!!_.normalMap,U=!!_.displacementMap,X=!!_.emissiveMap,V=!!_.metalnessMap,W=!!_.roughnessMap,k=_.anisotropy>0,L=_.clearcoat>0,ct=_.diffuseRoughness>0,st=_.dispersion>0,_t=_.retroreflectivity>0,rt=_.iridescence>0,Et=_.sheen>0,St=_.transmission>0,qt=k&&!!_.anisotropyMap,P=L&&!!_.clearcoatMap,S=L&&!!_.clearcoatNormalMap,N=L&&!!_.clearcoatRoughnessMap,K=ct&&!!_.diffuseRoughnessMap,J=rt&&!!_.iridescenceMap,xt=rt&&!!_.iridescenceThicknessMap,Mt=Et&&!!_.sheenColorMap,nt=Et&&!!_.sheenRoughnessMap,ht=!!_.specularMap,Rt=!!_.specularColorMap,z=!!_.specularIntensityMap,ut=St&&!!_.transmissionMap,lt=St&&!!_.thicknessMap,q=!!_.gradientMap,Y=!!_.alphaMap,G=_.alphaTest>0,gt=!!_.alphaHash,Nt=!!_.extensions,yt=Fi;_.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(yt=i.toneMapping);let Ut=it?et.isCompressedCubeTexture?et.image[0].mipmaps:et.mipmaps:null,Xt={shaderID:ft,shaderType:_.type,shaderName:_.name,vertexShader:kt,fragmentShader:O,defines:_.defines,customVertexShaderID:mt,customFragmentShaderID:wt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:j,batching:ie,batchingColor:ie&&F._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&F.instanceColor!==null,instancingMorph:Wt&&F.morphTexture!==null,outputColorSpace:Pt===null?i.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ot,matcap:ee,envMap:Jt,envMapMode:Jt&&et.mapping,envMapPMREM:it,envMapMaxLod:it?Ut.length-1:null,envMapSize:it?Ut[0].width:null,aoMap:Lt,lightMap:Dt,bumpMap:I,normalMap:D,displacementMap:U,emissiveMap:X,normalMapObjectSpace:D&&_.normalMapType===$p,normalMapTangentSpace:D&&_.normalMapType===qa,packedNormalMap:D&&_.normalMapType===qa&&iM(_.normalMap.format),metalnessMap:V,roughnessMap:W,anisotropy:k,anisotropyMap:qt,clearcoat:L,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:N,diffuseRoughness:ct,diffuseRoughnessMap:K,dispersion:st,retroreflection:_t,iridescence:rt,iridescenceMap:J,iridescenceThicknessMap:xt,sheen:Et,sheenColorMap:Mt,sheenRoughnessMap:nt,specularMap:ht,specularColorMap:Rt,specularIntensityMap:z,transmission:St,transmissionMap:ut,thicknessMap:lt,gradientMap:q,opaque:_.transparent===!1&&_.blending===ao&&_.alphaToCoverage===!1,alphaMap:Y,alphaTest:G,alphaHash:gt,combine:_.combine,mapUv:Ot&&d(_.map.channel),aoMapUv:Lt&&d(_.aoMap.channel),lightMapUv:Dt&&d(_.lightMap.channel),bumpMapUv:I&&d(_.bumpMap.channel),normalMapUv:D&&d(_.normalMap.channel),displacementMapUv:U&&d(_.displacementMap.channel),emissiveMapUv:X&&d(_.emissiveMap.channel),metalnessMapUv:V&&d(_.metalnessMap.channel),roughnessMapUv:W&&d(_.roughnessMap.channel),anisotropyMapUv:qt&&d(_.anisotropyMap.channel),clearcoatMapUv:P&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:K&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:J&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:nt&&d(_.sheenRoughnessMap.channel),specularMapUv:ht&&d(_.specularMap.channel),specularColorMapUv:Rt&&d(_.specularColorMap.channel),specularIntensityMapUv:z&&d(_.specularIntensityMap.channel),transmissionMapUv:ut&&d(_.transmissionMap.channel),thicknessMapUv:lt&&d(_.thicknessMap.channel),alphaMapUv:Y&&d(_.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(D||k),vertexNormals:!!H.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!H.attributes.uv&&(Ot||Y),fog:!!Q,useFog:_.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||H.attributes.normal===void 0&&D===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Tt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Bt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:B.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:Ot&&_.map.isVideoTexture===!0&&_e.getTransfer(_.map.colorSpace)===Te,decodeVideoTextureEmissive:X&&_.emissiveMap.isVideoTexture===!0&&_e.getTransfer(_.emissiveMap.colorSpace)===Te,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Fe,flipSided:_.side===sn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Nt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&_.extensions.multiDraw===!0||ie)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function g(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let w in _.defines)b.push(w),b.push(_.defines[w]);return _.isRawShaderMaterial===!1&&(p(b,_),x(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function p(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function x(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let b=u[_.type],w;if(b){let A=zi[b];w=cs.clone(A.uniforms)}else w=_.uniforms;return w}function v(_,b){let w=h.get(b);return w!==void 0?++w.usedTimes:(w=new eM(i,b,_,s),c.push(w),h.set(b,w)),w}function M(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){a.remove(_)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:y,acquireProgram:v,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:E}}function rM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function oM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function P0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function L0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,m,g,p,x){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:d,material:m,materialVariant:o(u),groupOrder:g,renderOrder:u.renderOrder,z:p,group:x},i[t]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=m,y.materialVariant=o(u),y.groupOrder=g,y.renderOrder=u.renderOrder,y.z=p,y.group=x),t++,y}function l(u,d,m,g,p,x,y){y.reversedDepth===!0&&(p=-p);let v=a(u,d,m,g,p,x);m.transmission>0?n.push(v):m.transparent===!0?s.push(v):e.push(v)}function c(u,d,m,g,p,x){let y=a(u,d,m,g,p,x);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,d){e.length>1&&e.sort(u||oM),n.length>1&&n.sort(d||P0),s.length>1&&s.sort(d||P0)}function f(){for(let u=t,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function aM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new L0,i.set(n,[o])):s>=r.length?(o=new L0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function lM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new R,color:new ne};break;case"SpotLight":e={position:new R,direction:new R,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function cM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var hM=0;function uM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function fM(i){let t=new lM,e=cM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);let s=new R,r=new le,o=new le;function a(c){let h=0,f=0,u=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let d=0,m=0,g=0,p=0,x=0,y=0,v=0,M=0,T=0,E=0,_=0,b=0,w=0,A=0;c.sort(uM);for(let B=0,Q=c.length;B<Q;B++){let H=c[B],$=H.color,tt=H.intensity,et=H.distance,ft=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===Cs?ft=H.shadow.map.texture:ft=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)h+=$.r*tt,f+=$.g*tt,u+=$.b*tt;else if(H.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(H.sh.coefficients[j],tt);A++}else if(H.isSunLight){let j=t.get(H);if(j.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let pt=H.shadow,vt=e.get(H);vt.shadowIntensity=pt.intensity,vt.shadowBias=pt.bias,vt.shadowNormalBias=pt.normalBias,vt.shadowRadius=pt.radius,vt.shadowMapSize.copy(pt.mapSize).multiply(pt.getFrameExtents()),n.sunShadow[m]=vt,n.sunShadowMap[m]=ft;let Bt=pt.getViewportCount();for(let kt=0;kt<Bt;kt++)n.sunShadowMatrix[g+kt]=pt.getMatrix(kt),n.sunShadowCascade[g+kt]=pt._cascadeData[kt];g+=Bt,m++}n.sun[d]=j,d++}else if(H.isDirectionalLight){let j=t.get(H);if(j.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let pt=H.shadow,vt=e.get(H);vt.shadowIntensity=pt.intensity,vt.shadowBias=pt.bias,vt.shadowNormalBias=pt.normalBias,vt.shadowRadius=pt.radius,vt.shadowMapSize=pt.mapSize,n.directionalShadow[p]=vt,n.directionalShadowMap[p]=ft,n.directionalShadowMatrix[p]=H.shadow.matrix,T++}n.directional[p]=j,p++}else if(H.isSpotLight){let j=t.get(H);j.position.setFromMatrixPosition(H.matrixWorld),j.color.copy($).multiplyScalar(tt),j.distance=et,j.coneCos=Math.cos(H.angle),j.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),j.decay=H.decay,n.spot[y]=j;let pt=H.shadow;if(H.map&&(n.spotLightMap[b]=H.map,b++,pt.updateMatrices(H),H.castShadow&&w++),n.spotLightMatrix[y]=pt.matrix,H.castShadow){let vt=e.get(H);vt.shadowIntensity=pt.intensity,vt.shadowBias=pt.bias,vt.shadowNormalBias=pt.normalBias,vt.shadowRadius=pt.radius,vt.shadowMapSize=pt.mapSize,n.spotShadow[y]=vt,n.spotShadowMap[y]=ft,_++}y++}else if(H.isRectAreaLight){let j=t.get(H);j.color.copy($).multiplyScalar(tt),j.halfWidth.set(H.width*.5,0,0),j.halfHeight.set(0,H.height*.5,0),n.rectArea[v]=j,v++}else if(H.isPointLight){let j=t.get(H);if(j.color.copy(H.color).multiplyScalar(H.intensity),j.distance=H.distance,j.decay=H.decay,H.castShadow){let pt=H.shadow,vt=e.get(H);vt.shadowIntensity=pt.intensity,vt.shadowBias=pt.bias,vt.shadowNormalBias=pt.normalBias,vt.shadowRadius=pt.radius,vt.shadowMapSize=pt.mapSize,vt.shadowCameraNear=pt.camera.near,vt.shadowCameraFar=pt.camera.far,n.pointShadow[x]=vt,n.pointShadowMap[x]=ft,n.pointShadowMatrix[x]=H.shadow.matrix,E++}n.point[x]=j,x++}else if(H.isHemisphereLight){let j=t.get(H);j.skyColor.copy(H.color).multiplyScalar(tt),j.groundColor.copy(H.groundColor).multiplyScalar(tt),n.hemi[M]=j,M++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Yt.LTC_FLOAT_1,n.rectAreaLTC2=Yt.LTC_FLOAT_2):(n.rectAreaLTC1=Yt.LTC_HALF_1,n.rectAreaLTC2=Yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let F=n.hash;(F.sunLength!==d||F.directionalLength!==p||F.pointLength!==x||F.spotLength!==y||F.rectAreaLength!==v||F.hemiLength!==M||F.numSunShadows!==m||F.numDirectionalShadows!==T||F.numPointShadows!==E||F.numSpotShadows!==_||F.numSpotMaps!==b||F.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=p,n.spot.length=y,n.rectArea.length=v,n.point.length=x,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-w,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,F.sunLength=d,F.directionalLength=p,F.pointLength=x,F.spotLength=y,F.rectAreaLength=v,F.hemiLength=M,F.numSunShadows=m,F.numDirectionalShadows=T,F.numPointShadows=E,F.numSpotShadows=_,F.numSpotMaps=b,F.numLightProbes=A,n.version=hM++)}function l(c,h){let f=0,u=0,d=0,m=0,g=0,p=0,x=h.matrixWorldInverse;for(let y=0,v=c.length;y<v;y++){let M=c[y];if(M.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(x),f++}else if(M.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),u++}else if(M.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),m++}else if(M.isRectAreaLight){let T=n.rectArea[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(x),o.identity(),r.copy(M.matrixWorld),r.premultiply(x),o.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(x),d++}else if(M.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(x),p++}}}return{setup:a,setupView:l,state:n}}function D0(i){let t=new fM(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function dM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new D0(i),t.set(s,[a])):r>=o.length?(a=new D0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var pM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mM=`uniform sampler2D shadow_pass;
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
}`,gM=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],xM=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],N0=new le,Ya=new R,zf=new R;function yM(i,t,e){let n=new Ss,s=new bt,r=new bt,o=new ze,a=new wc,l=new Rc,c={},h=e.maxTextureSize,f={[As]:sn,[sn]:As,[Fe]:Fe},u=new Xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:pM,fragmentShader:mM}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new oe;m.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new It(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pa;let x=this.type;this.render=function(E,_,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Ap&&(re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pa);let w=i.getRenderTarget(),A=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),B=i.state;B.setBlending(ss),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let Q=x!==this.type;Q&&_.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach($=>$.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,$=E.length;H<$;H++){let tt=E[H],et=tt.shadow;if(et===void 0){re("WebGLShadowMap:",tt,"has no shadow.");continue}if(et.autoUpdate===!1&&et.needsUpdate===!1)continue;s.copy(et.mapSize);let ft=et.getFrameExtents();s.multiply(ft),r.copy(et.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ft.x),s.x=r.x*ft.x,et.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ft.y),s.y=r.y*ft.y,et.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(et.camera._reversedDepth=j,et.map===null||Q===!0){if(et.map!==null&&(et.map.depthTexture!==null&&(et.map.depthTexture.dispose(),et.map.depthTexture=null),et.map.dispose()),this.type===oo){if(tt.isPointLight){re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}et.map=new en(s.x,s.y,{format:Cs,type:yn,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),et.map.texture.name=tt.name+".shadowMap",et.map.depthTexture=new ns(s.x,s.y,ci),et.map.depthTexture.name=tt.name+".shadowMapDepth",et.map.depthTexture.format=ts,et.map.depthTexture.compareFunction=null,et.map.depthTexture.minFilter=un,et.map.depthTexture.magFilter=un}else tt.isPointLight?(et.map=new $a(s.x),et.map.depthTexture=new da(s.x,Si)):(et.map=new en(s.x,s.y),et.map.depthTexture=new ns(s.x,s.y,Si)),et.map.depthTexture.name=tt.name+".shadowMap",et.map.depthTexture.format=ts,this.type===Pa?(et.map.depthTexture.compareFunction=j?vf:_f,et.map.depthTexture.minFilter=Ln,et.map.depthTexture.magFilter=Ln):(et.map.depthTexture.compareFunction=null,et.map.depthTexture.minFilter=un,et.map.depthTexture.magFilter=un);et.camera.updateProjectionMatrix()}et.map.isWebGLCubeRenderTarget!==!0&&(et.map.width!==s.x||et.map.height!==s.y)&&et.map.setSize(s.x,s.y);let pt=et.map.isWebGLCubeRenderTarget?6:et.getViewportCount();tt.isPointLight!==!0&&et.updateMatrices(tt,b);let vt=(et.camera.layers.mask&4294967294)!==0?et.camera.layers:b.layers;for(let Bt=0;Bt<pt;Bt++){let kt=et.getCamera(Bt);if(tt.isPointLight){let O=et.camera,mt=et.matrix,wt=tt.distance||O.far;wt!==O.far&&(O.far=wt,O.updateProjectionMatrix()),Ya.setFromMatrixPosition(tt.matrixWorld),O.position.copy(Ya),zf.copy(O.position),zf.add(gM[Bt]),O.up.copy(xM[Bt]),O.lookAt(zf),O.updateMatrixWorld(),mt.makeTranslation(-Ya.x,-Ya.y,-Ya.z),N0.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),et._frustum.setFromProjectionMatrix(N0,O.coordinateSystem,O.reversedDepth)}if(et.map.isWebGLCubeRenderTarget)i.setRenderTarget(et.map,Bt),i.clear();else{Bt===0&&(i.setRenderTarget(et.map),i.clear());let O=et.getViewport(Bt);o.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),B.viewport(o)}n=et.getFrustum(Bt),M(_,b,kt,tt,vt,this.type)}et.isPointLightShadow!==!0&&this.type===oo&&y(et,b),et.needsUpdate=!1}x=this.type,p.needsUpdate=!1,i.setRenderTarget(w,A,F)};function y(E,_){let b=t.update(g);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new en(s.x,s.y,{format:Cs,type:yn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,b,u,g,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,b,d,g,null)}function v(E,_,b,w){let A=null,F=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)A=F;else if(A=b.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let B=A.uuid,Q=_.uuid,H=c[B];H===void 0&&(H={},c[B]=H);let $=H[Q];$===void 0&&($=A.clone(),H[Q]=$,_.addEventListener("dispose",T)),A=$}if(A.visible=_.visible,A.wireframe=_.wireframe,w===oo?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:f[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let B=i.properties.get(A);B.light=b}return A}function M(E,_,b,w,A,F){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&F===oo)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let H=t.update(E),$=E.material;if(Array.isArray($)){let tt=H.groups;for(let et=0,ft=tt.length;et<ft;et++){let j=tt[et],pt=$[j.materialIndex];if(pt&&pt.visible){let vt=v(E,pt,w,F);E.onBeforeShadow(i,E,_,b,H,vt,j),i.renderBufferDirect(b,null,H,vt,E,j),E.onAfterShadow(i,E,_,b,H,vt,j)}}}else if($.visible){let tt=v(E,$,w,F);E.onBeforeShadow(i,E,_,b,H,tt,null),i.renderBufferDirect(b,null,H,tt,E,null),E.onAfterShadow(i,E,_,b,H,tt,null)}}let Q=E.children;for(let H=0,$=Q.length;H<$;H++)M(Q[H],_,b,w,A,F)}function T(E){E.target.removeEventListener("dispose",T);for(let b in c){let w=c[b],A=E.target.uuid;A in w&&(w[A].dispose(),delete w[A])}}}function _M(i,t){function e(){let z=!1,ut=new ze,lt=null,q=new ze(0,0,0,0);return{setMask:function(Y){lt!==Y&&!z&&(i.colorMask(Y,Y,Y,Y),lt=Y)},setLocked:function(Y){z=Y},setClear:function(Y,G,gt,Nt,yt){yt===!0&&(Y*=Nt,G*=Nt,gt*=Nt),ut.set(Y,G,gt,Nt),q.equals(ut)===!1&&(i.clearColor(Y,G,gt,Nt),q.copy(ut))},reset:function(){z=!1,lt=null,q.set(-1,0,0,0)}}}function n(){let z=!1,ut=!1,lt=null,q=null,Y=null;return{setReversed:function(G){if(ut!==G){let gt=t.get("EXT_clip_control");G?gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.ZERO_TO_ONE_EXT):gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.NEGATIVE_ONE_TO_ONE_EXT),ut=G;let Nt=Y;Y=null,this.setClear(Nt)}},getReversed:function(){return ut},setTest:function(G){G?Tt(i.DEPTH_TEST):Wt(i.DEPTH_TEST)},setMask:function(G){lt!==G&&!z&&(i.depthMask(G),lt=G)},setFunc:function(G){if(ut&&(G=r0[G]),q!==G){switch(G){case sc:i.depthFunc(i.NEVER);break;case rc:i.depthFunc(i.ALWAYS);break;case oc:i.depthFunc(i.LESS);break;case Vr:i.depthFunc(i.LEQUAL);break;case ac:i.depthFunc(i.EQUAL);break;case lc:i.depthFunc(i.GEQUAL);break;case cc:i.depthFunc(i.GREATER);break;case hc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}q=G}},setLocked:function(G){z=G},setClear:function(G){Y!==G&&(Y=G,ut&&(G=1-G),i.clearDepth(G))},reset:function(){z=!1,lt=null,q=null,Y=null,ut=!1}}}function s(){let z=!1,ut=null,lt=null,q=null,Y=null,G=null,gt=null,Nt=null,yt=null;return{setTest:function(Ut){z||(Ut?Tt(i.STENCIL_TEST):Wt(i.STENCIL_TEST))},setMask:function(Ut){ut!==Ut&&!z&&(i.stencilMask(Ut),ut=Ut)},setFunc:function(Ut,Xt,At){(lt!==Ut||q!==Xt||Y!==At)&&(i.stencilFunc(Ut,Xt,At),lt=Ut,q=Xt,Y=At)},setOp:function(Ut,Xt,At){(G!==Ut||gt!==Xt||Nt!==At)&&(i.stencilOp(Ut,Xt,At),G=Ut,gt=Xt,Nt=At)},setLocked:function(Ut){z=Ut},setClear:function(Ut){yt!==Ut&&(i.clearStencil(Ut),yt=Ut)},reset:function(){z=!1,ut=null,lt=null,q=null,Y=null,G=null,gt=null,Nt=null,yt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],g=null,p=!1,x=null,y=null,v=null,M=null,T=null,E=null,_=null,b=new ne(0,0,0),w=0,A=!1,F=null,B=null,Q=null,H=null,$=null,tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),et=!1,ft=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(j)[1]),et=ft>=1):j.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),et=ft>=2);let pt=null,vt={},Bt=i.getParameter(i.SCISSOR_BOX),kt=i.getParameter(i.VIEWPORT),O=new ze().fromArray(Bt),mt=new ze().fromArray(kt);function wt(z,ut,lt,q){let Y=new Uint8Array(4),G=i.createTexture();i.bindTexture(z,G),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let gt=0;gt<lt;gt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,q,0,i.RGBA,i.UNSIGNED_BYTE,Y):i.texImage2D(ut+gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Y);return G}let Pt={};Pt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Pt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Tt(i.DEPTH_TEST),o.setFunc(Vr),I(!1),D(lf),Tt(i.CULL_FACE),Lt(ss);function Tt(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Wt(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function ie(z,ut){return u[z]!==ut?(i.bindFramebuffer(z,ut),u[z]=ut,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ut),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function Ot(z,ut){let lt=m,q=!1;if(z){lt=d.get(ut),lt===void 0&&(lt=[],d.set(ut,lt));let Y=z.textures;if(lt.length!==Y.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let G=0,gt=Y.length;G<gt;G++)lt[G]=i.COLOR_ATTACHMENT0+G;lt.length=Y.length,q=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,q=!0);q&&i.drawBuffers(lt)}function ee(z){return g!==z?(i.useProgram(z),g=z,!0):!1}let Jt={[Js]:i.FUNC_ADD,[Cp]:i.FUNC_SUBTRACT,[Ip]:i.FUNC_REVERSE_SUBTRACT};Jt[Pp]=i.MIN,Jt[Lp]=i.MAX;let it={[Dp]:i.ZERO,[kc]:i.ONE,[Np]:i.SRC_COLOR,[uf]:i.SRC_ALPHA,[Hp]:i.SRC_ALPHA_SATURATE,[Op]:i.DST_COLOR,[Fp]:i.DST_ALPHA,[Up]:i.ONE_MINUS_SRC_COLOR,[La]:i.ONE_MINUS_SRC_ALPHA,[zp]:i.ONE_MINUS_DST_COLOR,[Bp]:i.ONE_MINUS_DST_ALPHA,[kp]:i.CONSTANT_COLOR,[Gp]:i.ONE_MINUS_CONSTANT_COLOR,[Vp]:i.CONSTANT_ALPHA,[Wp]:i.ONE_MINUS_CONSTANT_ALPHA};function Lt(z,ut,lt,q,Y,G,gt,Nt,yt,Ut){if(z===ss){p===!0&&(Wt(i.BLEND),p=!1);return}if(p===!1&&(Tt(i.BLEND),p=!0),z!==Hc){if(z!==x||Ut!==A){if((y!==Js||T!==Js)&&(i.blendEquation(i.FUNC_ADD),y=Js,T=Js),Ut)switch(z){case ao:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ke:i.blendFunc(i.ONE,i.ONE);break;case cf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ce("WebGLState: Invalid blending: ",z);break}else switch(z){case ao:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ke:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case cf:ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hf:ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ce("WebGLState: Invalid blending: ",z);break}v=null,M=null,E=null,_=null,b.set(0,0,0),w=0,x=z,A=Ut}return}Y=Y||ut,G=G||lt,gt=gt||q,(ut!==y||Y!==T)&&(i.blendEquationSeparate(Jt[ut],Jt[Y]),y=ut,T=Y),(lt!==v||q!==M||G!==E||gt!==_)&&(i.blendFuncSeparate(it[lt],it[q],it[G],it[gt]),v=lt,M=q,E=G,_=gt),(Nt.equals(b)===!1||yt!==w)&&(i.blendColor(Nt.r,Nt.g,Nt.b,yt),b.copy(Nt),w=yt),x=z,A=!1}function Dt(z,ut){z.side===Fe?Wt(i.CULL_FACE):Tt(i.CULL_FACE);let lt=z.side===sn;ut&&(lt=!lt),I(lt),z.blending===ao&&z.transparent===!1?Lt(ss):Lt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let q=z.stencilWrite;a.setTest(q),q&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),X(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Tt(i.SAMPLE_ALPHA_TO_COVERAGE):Wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function I(z){F!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),F=z)}function D(z){z!==wp?(Tt(i.CULL_FACE),z!==B&&(z===lf?i.cullFace(i.BACK):z===Rp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Wt(i.CULL_FACE),B=z}function U(z){z!==Q&&(et&&i.lineWidth(z),Q=z)}function X(z,ut,lt){z?(Tt(i.POLYGON_OFFSET_FILL),(H!==ut||$!==lt)&&(H=ut,$=lt,o.getReversed()&&(ut=-ut,lt=-lt),i.polygonOffset(ut,lt))):Wt(i.POLYGON_OFFSET_FILL)}function V(z){z?Tt(i.SCISSOR_TEST):Wt(i.SCISSOR_TEST)}function W(z){z===void 0&&(z=i.TEXTURE0+tt-1),pt!==z&&(i.activeTexture(z),pt=z)}function k(z,ut,lt){lt===void 0&&(pt===null?lt=i.TEXTURE0+tt-1:lt=pt);let q=vt[lt];q===void 0&&(q={type:void 0,texture:void 0},vt[lt]=q),(q.type!==z||q.texture!==ut)&&(pt!==lt&&(i.activeTexture(lt),pt=lt),i.bindTexture(z,ut||Pt[z]),q.type=z,q.texture=ut)}function L(){let z=vt[pt];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ct(){try{i.compressedTexImage2D(...arguments)}catch(z){ce("WebGLState:",z)}}function st(){try{i.compressedTexImage3D(...arguments)}catch(z){ce("WebGLState:",z)}}function _t(){try{i.texSubImage2D(...arguments)}catch(z){ce("WebGLState:",z)}}function rt(){try{i.texSubImage3D(...arguments)}catch(z){ce("WebGLState:",z)}}function Et(){try{i.compressedTexSubImage2D(...arguments)}catch(z){ce("WebGLState:",z)}}function St(){try{i.compressedTexSubImage3D(...arguments)}catch(z){ce("WebGLState:",z)}}function qt(){try{i.texStorage2D(...arguments)}catch(z){ce("WebGLState:",z)}}function P(){try{i.texStorage3D(...arguments)}catch(z){ce("WebGLState:",z)}}function S(){try{i.texImage2D(...arguments)}catch(z){ce("WebGLState:",z)}}function N(){try{i.texImage3D(...arguments)}catch(z){ce("WebGLState:",z)}}function K(z){return f[z]!==void 0?f[z]:i.getParameter(z)}function J(z,ut){f[z]!==ut&&(i.pixelStorei(z,ut),f[z]=ut)}function xt(z){O.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),O.copy(z))}function Mt(z){mt.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),mt.copy(z))}function nt(z,ut){let lt=c.get(ut);lt===void 0&&(lt=new WeakMap,c.set(ut,lt));let q=lt.get(z);q===void 0&&(q=i.getUniformBlockIndex(ut,z.name),i.uniformBlockBinding(ut,q,q),lt.set(z,q))}function ht(z,ut,lt){let Y=c.get(ut).get(z);l[Y]!==lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Y,lt),l[Y]=lt)}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},pt=null,vt={},u={},l={},d=new WeakMap,m=[],g=null,p=!1,x=null,y=null,v=null,M=null,T=null,E=null,_=null,b=new ne(0,0,0),w=0,A=!1,F=null,B=null,Q=null,H=null,$=null,O.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Tt,disable:Wt,bindFramebuffer:ie,drawBuffers:Ot,useProgram:ee,setBlending:Lt,setMaterial:Dt,setFlipSided:I,setCullFace:D,setLineWidth:U,setPolygonOffset:X,setScissorTest:V,activeTexture:W,bindTexture:k,unbindTexture:L,compressedTexImage2D:ct,compressedTexImage3D:st,texImage2D:S,texImage3D:N,pixelStorei:J,getParameter:K,updateUBOMapping:nt,uniformBlockBinding:ht,texStorage2D:qt,texStorage3D:P,texSubImage2D:_t,texSubImage3D:rt,compressedTexSubImage2D:Et,compressedTexSubImage3D:St,scissor:xt,viewport:Mt,reset:Rt}}function vM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,g=new FinalizationRegistry(P=>m.delete(P)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,S){return p?new OffscreenCanvas(P,S):na("canvas")}function y(P,S,N){let K=1,J=qt(P);if((J.width>N||J.height>N)&&(K=N/Math.max(J.width,J.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let xt=Math.floor(K*J.width),Mt=Math.floor(K*J.height);u===void 0&&(u=x(xt,Mt));let nt=S?x(xt,Mt):u;return nt.width=xt,nt.height=Mt,nt.getContext("2d").drawImage(P,0,0,xt,Mt),re("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+xt+"x"+Mt+")."),nt}else return"data"in P&&re("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),P;return P}function v(P){return P.generateMipmaps}function M(P){i.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(P,S,N,K,J,xt=!1){if(P!==null){if(i[P]!==void 0)return i[P];re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Mt;K&&(Mt=t.get("EXT_texture_norm16"),Mt||re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=S;if(S===i.RED&&(N===i.FLOAT&&(nt=i.R32F),N===i.HALF_FLOAT&&(nt=i.R16F),N===i.UNSIGNED_BYTE&&(nt=i.R8),N===i.UNSIGNED_SHORT&&Mt&&(nt=Mt.R16_EXT),N===i.SHORT&&Mt&&(nt=Mt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(nt=i.R8UI),N===i.UNSIGNED_SHORT&&(nt=i.R16UI),N===i.UNSIGNED_INT&&(nt=i.R32UI),N===i.BYTE&&(nt=i.R8I),N===i.SHORT&&(nt=i.R16I),N===i.INT&&(nt=i.R32I)),S===i.RG&&(N===i.FLOAT&&(nt=i.RG32F),N===i.HALF_FLOAT&&(nt=i.RG16F),N===i.UNSIGNED_BYTE&&(nt=i.RG8),N===i.UNSIGNED_SHORT&&Mt&&(nt=Mt.RG16_EXT),N===i.SHORT&&Mt&&(nt=Mt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(nt=i.RG8UI),N===i.UNSIGNED_SHORT&&(nt=i.RG16UI),N===i.UNSIGNED_INT&&(nt=i.RG32UI),N===i.BYTE&&(nt=i.RG8I),N===i.SHORT&&(nt=i.RG16I),N===i.INT&&(nt=i.RG32I)),S===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),N===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),N===i.UNSIGNED_INT&&(nt=i.RGB32UI),N===i.BYTE&&(nt=i.RGB8I),N===i.SHORT&&(nt=i.RGB16I),N===i.INT&&(nt=i.RGB32I)),S===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),N===i.UNSIGNED_INT&&(nt=i.RGBA32UI),N===i.BYTE&&(nt=i.RGBA8I),N===i.SHORT&&(nt=i.RGBA16I),N===i.INT&&(nt=i.RGBA32I)),S===i.RGB&&(N===i.UNSIGNED_SHORT&&Mt&&(nt=Mt.RGB16_EXT),N===i.SHORT&&Mt&&(nt=Mt.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),S===i.RGBA){let ht=xt?ea:_e.getTransfer(J);N===i.FLOAT&&(nt=i.RGBA32F),N===i.HALF_FLOAT&&(nt=i.RGBA16F),N===i.UNSIGNED_BYTE&&(nt=ht===Te?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&Mt&&(nt=Mt.RGBA16_EXT),N===i.SHORT&&Mt&&(nt=Mt.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function _(P,S){let N;return P?S===null||S===Si||S===Qs?N=i.DEPTH24_STENCIL8:S===ci?N=i.DEPTH32F_STENCIL8:S===co&&(N=i.DEPTH24_STENCIL8,re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Si||S===Qs?N=i.DEPTH_COMPONENT24:S===ci?N=i.DEPTH_COMPONENT32F:S===co&&(N=i.DEPTH_COMPONENT16),N}function b(P,S){return v(P)===!0||P.isFramebufferTexture&&P.minFilter!==un&&P.minFilter!==Ln?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function w(P){let S=new WeakRef(P);n.get(P).__ref=S,m.add(S),g.register(P,S,S)}function A(P){let S=n.get(P).__ref;S!==void 0&&(m.delete(S),g.unregister(S))}function F(P){Q(P.target)}function B(P){H(P.target)}function Q(P){P.removeEventListener("dispose",F),A(P),tt(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&f.delete(P)}function H(P){P.removeEventListener("dispose",B),A(P),ft(P)}function $(){for(let P of m){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?H(S):Q(S))}m.clear(),f.clear()}function tt(P){let S=n.get(P);if(S.__webglInit===void 0)return;let N=P.source,K=d.get(N);if(K){let J=K[S.__cacheKey];J.usedTimes--,J.usedTimes===0&&et(P),Object.keys(K).length===0&&d.delete(N)}n.remove(P)}function et(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let N=P.source,K=d.get(N);delete K[S.__cacheKey],o.memory.textures--}function ft(P){let S=n.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let N=P.depthTexture;if(N&&N.renderTarget===P&&Q(N),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let xt=0;xt<S.__webglFramebuffer[J].length;xt++)i.deleteFramebuffer(S.__webglFramebuffer[J][xt]);else i.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)i.deleteFramebuffer(S.__webglFramebuffer[J]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let K=P.textures;for(let J=0,xt=K.length;J<xt;J++){let Mt=n.get(K[J]);Mt.__webglTexture&&(i.deleteTexture(Mt.__webglTexture),o.memory.textures--),n.remove(K[J])}n.remove(P)}let j=0;function pt(){j=0}function vt(){return j}function Bt(P){j=P}function kt(){let P=j;return P>=s.maxTextures&&re("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,P}function O(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function mt(P,S){let N=n.get(P);if(P.isVideoTexture&&Et(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&N.__version!==P.version){let K=P.image;if(K===null)re("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)re("WebGLRenderer: Texture marked for update but image is incomplete");else{Dt(N,P,S);return}}else P.isExternalTexture&&(N.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+S)}function wt(P,S){let N=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&N.__version!==P.version){Dt(N,P,S);return}else P.isExternalTexture&&(N.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+S)}function Pt(P,S){let N=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&N.__version!==P.version){Dt(N,P,S);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+S)}function Tt(P,S){let N=n.get(P);if(P.version>0&&N.__version!==P.version){I(N,P,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+S)}let Wt={[zn]:i.REPEAT,[si]:i.CLAMP_TO_EDGE,[uc]:i.MIRRORED_REPEAT},ie={[un]:i.NEAREST,[Yp]:i.NEAREST_MIPMAP_NEAREST,[za]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[Xc]:i.LINEAR_MIPMAP_NEAREST,[rs]:i.LINEAR_MIPMAP_LINEAR},Ot={[Kp]:i.NEVER,[Mf]:i.ALWAYS,[jp]:i.LESS,[_f]:i.LEQUAL,[Qp]:i.EQUAL,[vf]:i.GEQUAL,[t0]:i.GREATER,[e0]:i.NOTEQUAL};function ee(P,S){if(S.type===ci&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Ln||S.magFilter===Xc||S.magFilter===za||S.magFilter===rs||S.minFilter===Ln||S.minFilter===Xc||S.minFilter===za||S.minFilter===rs)&&re("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Wt[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Wt[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Wt[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ie[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ie[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Ot[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===un||S.minFilter!==za&&S.minFilter!==rs||S.type===ci&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Jt(P,S){let N=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",F),w(S));let K=S.source,J=d.get(K);J===void 0&&(J={},d.set(K,J));let xt=O(S);if(xt!==P.__cacheKey){J[xt]===void 0&&(J[xt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),J[xt].usedTimes++;let Mt=J[P.__cacheKey];Mt!==void 0&&(J[P.__cacheKey].usedTimes--,Mt.usedTimes===0&&et(S)),P.__cacheKey=xt,P.__webglTexture=J[xt].texture}return N}function it(P,S,N){return Math.floor(Math.floor(P/N)/S)}function Lt(P,S,N,K){let xt=P.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,N,K,S.data);else{xt.sort((z,ut)=>z.start-ut.start);let Mt=0;for(let z=1;z<xt.length;z++){let ut=xt[Mt],lt=xt[z],q=ut.start+ut.count,Y=it(lt.start,S.width,4),G=it(ut.start,S.width,4);lt.start<=q+1&&Y===G&&it(lt.start+lt.count-1,S.width,4)===Y?ut.count=Math.max(ut.count,lt.start+lt.count-ut.start):(++Mt,xt[Mt]=lt)}xt.length=Mt+1;let nt=e.getParameter(i.UNPACK_ROW_LENGTH),ht=e.getParameter(i.UNPACK_SKIP_PIXELS),Rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let z=0,ut=xt.length;z<ut;z++){let lt=xt[z],q=Math.floor(lt.start/4),Y=Math.ceil(lt.count/4),G=q%S.width,gt=Math.floor(q/S.width),Nt=Y,yt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,G),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt),e.texSubImage2D(i.TEXTURE_2D,0,G,gt,Nt,yt,N,K,S.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,nt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt)}}function Dt(P,S,N){let K=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=i.TEXTURE_3D);let J=Jt(P,S),xt=S.source;e.bindTexture(K,P.__webglTexture,i.TEXTURE0+N);let Mt=n.get(xt);if(xt.version!==Mt.__version||J===!0){if(e.activeTexture(i.TEXTURE0+N),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let yt=_e.getPrimaries(_e.workingColorSpace),Ut=S.colorSpace===as?null:_e.getPrimaries(S.colorSpace),Xt=S.colorSpace===as||yt===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ht=y(S.image,!1,s.maxTextureSize);ht=St(S,ht);let Rt=r.convert(S.format,S.colorSpace),z=r.convert(S.type),ut=E(S.internalFormat,Rt,z,S.normalized,S.colorSpace,S.isVideoTexture);ee(K,S);let lt,q=S.mipmaps,Y=S.isVideoTexture!==!0,G=Mt.__version===void 0||J===!0,gt=xt.dataReady,Nt=b(S,ht);if(S.isDepthTexture)ut=_(S.format===os,S.type),G&&(Y?e.texStorage2D(i.TEXTURE_2D,1,ut,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,ut,ht.width,ht.height,0,Rt,z,null));else if(S.isDataTexture)if(q.length>0){Y&&G&&e.texStorage2D(i.TEXTURE_2D,Nt,ut,q[0].width,q[0].height);for(let yt=0,Ut=q.length;yt<Ut;yt++)lt=q[yt],Y?gt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,lt.width,lt.height,Rt,z,lt.data):e.texImage2D(i.TEXTURE_2D,yt,ut,lt.width,lt.height,0,Rt,z,lt.data);S.generateMipmaps=!1}else Y?(G&&e.texStorage2D(i.TEXTURE_2D,Nt,ut,ht.width,ht.height),gt&&Lt(S,ht,Rt,z)):e.texImage2D(i.TEXTURE_2D,0,ut,ht.width,ht.height,0,Rt,z,ht.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Y&&G&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,ut,q[0].width,q[0].height,ht.depth);for(let yt=0,Ut=q.length;yt<Ut;yt++)if(lt=q[yt],S.format!==bi)if(Rt!==null)if(Y){if(gt)if(S.layerUpdates.size>0){let Xt=Lf(lt.width,lt.height,S.format,S.type);for(let At of S.layerUpdates){let $t=lt.data.subarray(At*Xt/lt.data.BYTES_PER_ELEMENT,(At+1)*Xt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,At,lt.width,lt.height,1,Rt,$t)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,lt.width,lt.height,ht.depth,Rt,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,ut,lt.width,lt.height,ht.depth,0,lt.data,0,0);else re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,lt.width,lt.height,ht.depth,Rt,z,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,ut,lt.width,lt.height,ht.depth,0,Rt,z,lt.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Y&&G&&e.texStorage2D(i.TEXTURE_2D,Nt,ut,q[0].width,q[0].height);for(let yt=0,Ut=q.length;yt<Ut;yt++)lt=q[yt],S.format!==bi?Rt!==null?Y?gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,lt.width,lt.height,Rt,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,ut,lt.width,lt.height,0,lt.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?gt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,lt.width,lt.height,Rt,z,lt.data):e.texImage2D(i.TEXTURE_2D,yt,ut,lt.width,lt.height,0,Rt,z,lt.data)}else if(S.isDataArrayTexture)if(Y){if(G&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,ut,ht.width,ht.height,ht.depth),gt)if(S.layerUpdates.size>0){let yt=Lf(ht.width,ht.height,S.format,S.type);for(let Ut of S.layerUpdates){let Xt=ht.data.subarray(Ut*yt/ht.data.BYTES_PER_ELEMENT,(Ut+1)*yt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ut,ht.width,ht.height,1,Rt,z,Xt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Rt,z,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ut,ht.width,ht.height,ht.depth,0,Rt,z,ht.data);else if(S.isData3DTexture)Y?(G&&e.texStorage3D(i.TEXTURE_3D,Nt,ut,ht.width,ht.height,ht.depth),gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Rt,z,ht.data)):e.texImage3D(i.TEXTURE_3D,0,ut,ht.width,ht.height,ht.depth,0,Rt,z,ht.data);else if(S.isFramebufferTexture){if(G)if(Y)e.texStorage2D(i.TEXTURE_2D,Nt,ut,ht.width,ht.height);else{let yt=ht.width,Ut=ht.height;for(let Xt=0;Xt<Nt;Xt++)e.texImage2D(i.TEXTURE_2D,Xt,ut,yt,Ut,0,Rt,z,null),yt>>=1,Ut>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let yt=i.canvas;if(yt.hasAttribute("layoutsubtree")||yt.setAttribute("layoutsubtree","true"),ht.parentNode!==yt){yt.appendChild(ht),f.add(S),yt.onpaint=Ut=>{let Xt=Ut.changedElements;for(let At of f)Xt.includes(At.image)&&(At.needsUpdate=!0)},yt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ht);else{let Xt=i.RGBA,At=i.RGBA,$t=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Xt,At,$t,ht)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(q.length>0){if(Y&&G){let yt=qt(q[0]);e.texStorage2D(i.TEXTURE_2D,Nt,ut,yt.width,yt.height)}for(let yt=0,Ut=q.length;yt<Ut;yt++)lt=q[yt],Y?gt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Rt,z,lt):e.texImage2D(i.TEXTURE_2D,yt,ut,Rt,z,lt);S.generateMipmaps=!1}else if(Y){if(G){let yt=qt(ht);e.texStorage2D(i.TEXTURE_2D,Nt,ut,yt.width,yt.height)}gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,z,ht)}else e.texImage2D(i.TEXTURE_2D,0,ut,Rt,z,ht);v(S)&&S.mipmapsAutoUpdate===!0&&M(K),Mt.__version=xt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function I(P,S,N){if(S.image.length!==6)return;let K=Jt(P,S),J=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+N);let xt=n.get(J);if(J.version!==xt.__version||K===!0){e.activeTexture(i.TEXTURE0+N);let Mt=_e.getPrimaries(_e.workingColorSpace),nt=S.colorSpace===as?null:_e.getPrimaries(S.colorSpace),ht=S.colorSpace===as||Mt===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Rt=S.isCompressedTexture||S.image[0].isCompressedTexture,z=S.image[0]&&S.image[0].isDataTexture,ut=[];for(let At=0;At<6;At++)!Rt&&!z?ut[At]=y(S.image[At],!0,s.maxCubemapSize):ut[At]=z?S.image[At].image:S.image[At],ut[At]=St(S,ut[At]);let lt=ut[0],q=r.convert(S.format,S.colorSpace),Y=r.convert(S.type),G=E(S.internalFormat,q,Y,S.normalized,S.colorSpace),gt=S.isVideoTexture!==!0,Nt=xt.__version===void 0||K===!0,yt=J.dataReady,Ut=b(S,lt);ee(i.TEXTURE_CUBE_MAP,S);let Xt;if(S.isDepthTexture){if(G=_(S.format===os,S.type),Nt)if(gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,G,lt.width,lt.height);else for(let At=0;At<6;At++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,G,lt.width,lt.height,0,q,Y,null)}else if(Rt){gt&&Nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,G,lt.width,lt.height);for(let At=0;At<6;At++){Xt=ut[At].mipmaps;for(let $t=0;$t<Xt.length;$t++){let ue=Xt[$t];S.format!==bi?q!==null?gt?yt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,$t,0,0,ue.width,ue.height,q,ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,$t,G,ue.width,ue.height,0,ue.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,$t,0,0,ue.width,ue.height,q,Y,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,$t,G,ue.width,ue.height,0,q,Y,ue.data)}}}else{if(Xt=S.mipmaps,gt&&Nt){Xt.length>0&&Ut++;let At=qt(ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,G,At.width,At.height)}for(let At=0;At<6;At++)if(z){gt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,ut[At].width,ut[At].height,q,Y,ut[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,G,ut[At].width,ut[At].height,0,q,Y,ut[At].data);for(let $t=0;$t<Xt.length;$t++){let De=Xt[$t].image[At].image;gt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,$t+1,0,0,De.width,De.height,q,Y,De.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,$t+1,G,De.width,De.height,0,q,Y,De.data)}}else{gt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,q,Y,ut[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,G,q,Y,ut[At]);for(let $t=0;$t<Xt.length;$t++){let ue=Xt[$t];gt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,$t+1,0,0,q,Y,ue.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,$t+1,G,q,Y,ue.image[At])}}}v(S)&&S.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),xt.__version=J.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function D(P,S,N,K,J,xt){let Mt=r.convert(N.format,N.colorSpace),nt=r.convert(N.type),ht=E(N.internalFormat,Mt,nt,N.normalized,N.colorSpace),Rt=n.get(S),z=n.get(N);if(z.__renderTarget=S,!Rt.__hasExternalTextures){let ut=Math.max(1,S.width>>xt),lt=Math.max(1,S.height>>xt);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,xt,ht,ut,lt,S.depth,0,Mt,nt,null):e.texImage2D(J,xt,ht,ut,lt,0,Mt,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),rt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,J,z.__webglTexture,0,_t(S)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,J,z.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function U(P,S,N){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let K=S.depthTexture,J=K&&K.isDepthTexture?K.type:null,xt=_(S.stencilBuffer,J),Mt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;rt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t(S),xt,S.width,S.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t(S),xt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,xt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,P)}else{let K=S.textures;for(let J=0;J<K.length;J++){let xt=K[J],Mt=r.convert(xt.format,xt.colorSpace),nt=r.convert(xt.type),ht=E(xt.internalFormat,Mt,nt,xt.normalized,xt.colorSpace);rt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t(S),ht,S.width,S.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t(S),ht,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ht,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function X(P,S,N){let K=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(S.depthTexture);J.__renderTarget=S;let xt=K?S.depthTexture.image[0]:S.depthTexture.image;(!J.__webglTexture||xt.width!==S.width||xt.height!==S.height)&&(xt.width=S.width,xt.height=S.height,S.depthTexture.needsUpdate=!0),K?Tt(S.depthTexture,0):mt(S.depthTexture,0);let Mt=J.__webglTexture,nt=_t(S),ht=K?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,Rt=S.depthTexture.format===os?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ts)rt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,ht,Mt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,ht,Mt,0);else if(S.depthTexture.format===os)rt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,ht,Mt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,ht,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function V(P){let S=n.get(P),N=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let K=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){let J=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",J)};K.addEventListener("dispose",J),S.__depthDisposeCallback=J}S.__boundDepthTexture=K}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(N)for(let K=0;K<6;K++)X(S.__webglFramebuffer[K],P,K);else P.texture.mipmaps.length>0?X(S.__webglFramebuffer[0],P,0):X(S.__webglFramebuffer,P,0);else if(N){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=i.createRenderbuffer(),U(S.__webglDepthbuffer[K],P,!1);else{let J=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=S.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,xt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),U(S.__webglDepthbuffer,P,!1);else{let J=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function W(P,S,N){let K=n.get(P);S!==void 0&&D(K.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&V(P)}function k(P){let S=P.texture,N=n.get(P),K=n.get(S);P.addEventListener("dispose",B),w(P);let J=P.textures,xt=P.isWebGLCubeRenderTarget===!0,Mt=J.length>1;if(Mt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=S.version,o.memory.textures++),xt){N.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(S.mipmaps.length>0){N.__webglFramebuffer[nt]=[];for(let ht=0;ht<S.mipmaps.length;ht++)N.__webglFramebuffer[nt][ht]=i.createFramebuffer()}else N.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(S.mipmaps.length>0){N.__webglFramebuffer=[];for(let nt=0;nt<S.mipmaps.length;nt++)N.__webglFramebuffer[nt]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let nt=0,ht=J.length;nt<ht;nt++){let Rt=n.get(J[nt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&rt(P)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let nt=0;nt<J.length;nt++){let ht=J[nt];N.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[nt]);let Rt=r.convert(ht.format,ht.colorSpace),z=r.convert(ht.type),ut=E(ht.internalFormat,Rt,z,ht.normalized,ht.colorSpace,P.isXRRenderTarget===!0),lt=_t(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,ut,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,N.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),U(N.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),ee(i.TEXTURE_CUBE_MAP,S);for(let nt=0;nt<6;nt++)if(S.mipmaps.length>0)for(let ht=0;ht<S.mipmaps.length;ht++)D(N.__webglFramebuffer[nt][ht],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ht);else D(N.__webglFramebuffer[nt],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);v(S)?M(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let nt=0,ht=J.length;nt<ht;nt++){let Rt=J[nt],z=n.get(Rt),ut=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ut=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,z.__webglTexture),ee(ut,Rt),D(N.__webglFramebuffer,P,Rt,i.COLOR_ATTACHMENT0+nt,ut,0),v(Rt)&&M(ut)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(nt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,K.__webglTexture),ee(nt,S),S.mipmaps.length>0)for(let ht=0;ht<S.mipmaps.length;ht++)D(N.__webglFramebuffer[ht],P,S,i.COLOR_ATTACHMENT0,nt,ht);else D(N.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,nt,0);v(S)?M(nt):S.mipmaps.length>0&&i.texParameteri(nt,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&V(P)}function L(P){let S=P.textures;for(let N=0,K=S.length;N<K;N++){let J=S[N];if(v(J)&&J.mipmapsAutoUpdate===!0){let xt=T(P),Mt=n.get(J).__webglTexture;e.bindTexture(xt,Mt),M(xt),e.unbindTexture()}}}let ct=[];function st(P){if(P.samples>0){if(rt(P)===!1){let S=P.textures,N=P.width,K=P.height,J=i.COLOR_BUFFER_BIT,xt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(P),nt=S.length>1;if(nt)for(let Rt=0;Rt<S.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Rt=0;Rt<S.length;Rt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[Rt]);let z=n.get(S[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,z,0)}i.blitFramebuffer(0,0,N,K,0,0,N,K,J,i.NEAREST),l===!0&&(ct.length=0,ct.push(i.COLOR_ATTACHMENT0+Rt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ct.push(xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let Rt=0;Rt<S.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[Rt]);let z=n.get(S[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,z,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function _t(P){return Math.min(s.maxSamples,P.samples)}function rt(P){let S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Et(P){let S=o.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function St(P,S){let N=P.colorSpace,K=P.format,J=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||N!==ta&&N!==as&&(_e.getTransfer(N)===Te?(K!==bi||J!==kn)&&re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ce("WebGLTextures: Unsupported texture color space:",N)),S}function qt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=kt,this.resetTextureUnits=pt,this.getTextureUnits=vt,this.setTextureUnits=Bt,this.setTexture2D=mt,this.setTexture2DArray=wt,this.setTexture3D=Pt,this.setTextureCube=Tt,this.rebindTextures=W,this.setupRenderTarget=k,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=V,this.setupFrameBufferTexture=D,this.useMultisampledRTT=rt,this.dispose=$}function MM(i,t){function e(n,s=as){let r,o=_e.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===Yc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===df)return i.BYTE;if(n===pf)return i.SHORT;if(n===co)return i.UNSIGNED_SHORT;if(n===qc)return i.INT;if(n===Si)return i.UNSIGNED_INT;if(n===ci)return i.FLOAT;if(n===yn)return i.HALF_FLOAT;if(n===xf)return i.ALPHA;if(n===yf)return i.RGB;if(n===bi)return i.RGBA;if(n===ts)return i.DEPTH_COMPONENT;if(n===os)return i.DEPTH_STENCIL;if(n===$c)return i.RED;if(n===Jc)return i.RED_INTEGER;if(n===Cs)return i.RG;if(n===Kc)return i.RG_INTEGER;if(n===jc)return i.RGBA_INTEGER;if(n===Ha||n===ka||n===Ga||n===Va)if(o===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qc||n===th||n===eh||n===nh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===th)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===eh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ih||n===sh||n===rh||n===oh||n===ah||n===Wa||n===lh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ih||n===sh)return o===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===rh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===oh)return r.COMPRESSED_R11_EAC;if(n===ah)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Wa)return r.COMPRESSED_RG11_EAC;if(n===lh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ch||n===hh||n===uh||n===fh||n===dh||n===ph||n===mh||n===gh||n===xh||n===yh||n===_h||n===vh||n===Mh||n===Sh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ch)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ph)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_h)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bh||n===Eh||n===Th)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===bh)return o===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Eh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Th)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wh||n===Rh||n===Xa||n===Ah)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ah)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var SM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bM=`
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

}`,qf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new pa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Xe({vertexShader:SM,fragmentShader:bM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new It(new Jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yf=class extends Li{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,g=typeof XRWebGLBinding<"u",p=new qf,x={},y=e.getContextAttributes(),v=null,M=null,T=[],E=[],_=new bt,b=null,w=null,A=new En;A.viewport=new ze;let F=new En;F.viewport=new ze;let B=[A,F],Q=new Oc,H=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let mt=T[O];return mt===void 0&&(mt=new Zr,T[O]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(O){let mt=T[O];return mt===void 0&&(mt=new Zr,T[O]=mt),mt.getGripSpace()},this.getHand=function(O){let mt=T[O];return mt===void 0&&(mt=new Zr,T[O]=mt),mt.getHandSpace()};function tt(O){let mt=E.indexOf(O.inputSource);if(mt===-1)return;let wt=T[mt];wt!==void 0&&(wt.update(O.inputSource,O.frame,c||o),wt.dispatchEvent({type:O.type,data:O.inputSource}))}function et(){s.removeEventListener("select",tt),s.removeEventListener("selectstart",tt),s.removeEventListener("selectend",tt),s.removeEventListener("squeeze",tt),s.removeEventListener("squeezestart",tt),s.removeEventListener("squeezeend",tt),s.removeEventListener("end",et),s.removeEventListener("inputsourceschange",ft);for(let O=0;O<T.length;O++){let mt=E[O];mt!==null&&(E[O]=null,T[O].disconnect(mt))}H=null,$=null,p.reset();for(let O in x)delete x[O];if(t.setRenderTarget(v),d=null,u=null,f=null,s=null,M=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),w!==null){let O=w.camera;O.fov=w.fov,O.zoom=w.zoom,O.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",tt),s.addEventListener("selectstart",tt),s.addEventListener("selectend",tt),s.addEventListener("squeeze",tt),s.addEventListener("squeezestart",tt),s.addEventListener("squeezeend",tt),s.addEventListener("end",et),s.addEventListener("inputsourceschange",ft),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Pt=null,Tt=null;y.depth&&(Tt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=y.stencil?os:ts,Pt=y.stencil?Qs:Si);let Wt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Wt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new en(u.textureWidth,u.textureHeight,{format:bi,type:kn,depthTexture:new ns(u.textureWidth,u.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let wt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new en(d.framebufferWidth,d.framebufferHeight,{format:bi,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),kt.setContext(s),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ft(O){for(let mt=0;mt<O.removed.length;mt++){let wt=O.removed[mt],Pt=E.indexOf(wt);Pt>=0&&(E[Pt]=null,T[Pt].disconnect(wt))}for(let mt=0;mt<O.added.length;mt++){let wt=O.added[mt],Pt=E.indexOf(wt);if(Pt===-1){for(let Wt=0;Wt<T.length;Wt++)if(Wt>=E.length){E.push(wt),Pt=Wt;break}else if(E[Wt]===null){E[Wt]=wt,Pt=Wt;break}if(Pt===-1)break}let Tt=T[Pt];Tt&&Tt.connect(wt)}}function j(O,mt){mt===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(mt.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let mt=O.near,wt=O.far;p.texture!==null&&(p.depthNear>0&&(mt=p.depthNear),p.depthFar>0&&(wt=p.depthFar)),Q.near=F.near=A.near=mt,Q.far=F.far=A.far=wt,(H!==Q.near||$!==Q.far)&&(s.updateRenderState({depthNear:Q.near,depthFar:Q.far}),H=Q.near,$=Q.far),Q.layers.mask=O.layers.mask|6,A.layers.mask=Q.layers.mask&-5,F.layers.mask=Q.layers.mask&-3;let Pt=O.parent,Tt=Q.cameras;j(Q,Pt);for(let Wt=0;Wt<Tt.length;Wt++)j(Tt[Wt],Pt);Q.projectionMatrix.copy(A.projectionMatrix),Q.projectionMatrixInverse.copy(A.projectionMatrixInverse),w===null&&O.isPerspectiveCamera&&(w={camera:O,fov:O.fov,zoom:O.zoom}),pt(O,Q,Pt)};function pt(O,mt,wt){wt===null?O.matrix.copy(mt.matrixWorld):(O.matrix.copy(wt.matrixWorld),O.matrix.invert(),O.matrix.multiply(mt.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(mt.projectionMatrix),O.projectionMatrixInverse.copy(mt.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=qr*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(O){l=O,u!==null&&(u.fixedFoveation=O),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=O)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(Q)},this.getCameraTexture=function(O){return x[O]};let vt=null;function Bt(O,mt){if(h=mt.getViewerPose(c||o),m=mt,h!==null){let wt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Pt=!1;wt.length!==Q.cameras.length&&(Q.cameras.length=0,Pt=!0);for(let Ot=0;Ot<wt.length;Ot++){let ee=wt[Ot],Jt=null;if(d!==null)Jt=d.getViewport(ee);else{let Lt=f.getViewSubImage(u,ee);Jt=Lt.viewport,Ot===0&&(t.setRenderTargetTextures(M,Lt.colorTexture,Lt.depthStencilTexture),t.setRenderTarget(M))}let it=B[Ot];it===void 0&&(it=new En,it.layers.enable(Ot),it.viewport=new ze,B[Ot]=it),it.matrix.fromArray(ee.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(ee.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),Ot===0&&(Q.matrix.copy(it.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),Pt===!0&&Q.cameras.push(it)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=n.getBinding();let Ot=f.getDepthInformation(wt[0]);Ot&&Ot.isValid&&Ot.texture&&p.init(Ot,s.renderState)}if(Tt&&Tt.includes("camera-access")&&g){t.state.unbindTexture(),f=n.getBinding();for(let Ot=0;Ot<wt.length;Ot++){let ee=wt[Ot].camera;if(ee){let Jt=x[ee];Jt||(Jt=new pa,x[ee]=Jt);let it=f.getCameraImage(ee);Jt.sourceTexture=it}}}}for(let wt=0;wt<T.length;wt++){let Pt=E[wt],Tt=T[wt];Pt!==null&&Tt!==void 0&&Tt.update(Pt,mt,c||o)}vt&&vt(O,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),m=null}let kt=new U0;kt.setAnimationLoop(Bt),this.setAnimationLoop=function(O){vt=O},this.dispose=function(){}}},EM=new le,X0=new he;X0.set(-1,0,0,0,1,0,0,0,1);function TM(i,t){function e(p,x){p.matrixAutoUpdate===!0&&p.updateMatrix(),x.value.copy(p.matrix)}function n(p,x){x.color.getRGB(p.fogColor.value,Cf(i)),x.isFog?(p.fogNear.value=x.near,p.fogFar.value=x.far):x.isFogExp2&&(p.fogDensity.value=x.density)}function s(p,x,y,v,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(p,x):x.isMeshLambertMaterial?(r(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(p,x),f(p,x)):x.isMeshPhongMaterial?(r(p,x),h(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(p,x),u(p,x),x.isMeshPhysicalMaterial&&d(p,x,M)):x.isMeshMatcapMaterial?(r(p,x),m(p,x)):x.isMeshDepthMaterial?r(p,x):x.isMeshDistanceMaterial?(r(p,x),g(p,x)):x.isMeshNormalMaterial?r(p,x):x.isLineBasicMaterial?(o(p,x),x.isLineDashedMaterial&&a(p,x)):x.isPointsMaterial?l(p,x,y,v):x.isSpriteMaterial?c(p,x):x.isShadowMaterial?(p.color.value.copy(x.color),p.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(p,x){p.opacity.value=x.opacity,x.color&&p.diffuse.value.copy(x.color),x.emissive&&p.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(p.map.value=x.map,e(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.bumpMap&&(p.bumpMap.value=x.bumpMap,e(x.bumpMap,p.bumpMapTransform),p.bumpScale.value=x.bumpScale,x.side===sn&&(p.bumpScale.value*=-1)),x.normalMap&&(p.normalMap.value=x.normalMap,e(x.normalMap,p.normalMapTransform),p.normalScale.value.copy(x.normalScale),x.side===sn&&p.normalScale.value.negate()),x.displacementMap&&(p.displacementMap.value=x.displacementMap,e(x.displacementMap,p.displacementMapTransform),p.displacementScale.value=x.displacementScale,p.displacementBias.value=x.displacementBias),x.emissiveMap&&(p.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,p.emissiveMapTransform)),x.specularMap&&(p.specularMap.value=x.specularMap,e(x.specularMap,p.specularMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest);let y=t.get(x),v=y.envMap,M=y.envMapRotation;v&&(p.envMap.value=v,p.envMapRotation.value.setFromMatrix4(EM.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(X0),p.reflectivity.value=x.reflectivity,p.ior.value=x.ior,p.refractionRatio.value=x.refractionRatio),x.lightMap&&(p.lightMap.value=x.lightMap,p.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,p.lightMapTransform)),x.aoMap&&(p.aoMap.value=x.aoMap,p.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,p.aoMapTransform))}function o(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,x.map&&(p.map.value=x.map,e(x.map,p.mapTransform))}function a(p,x){p.dashSize.value=x.dashSize,p.totalSize.value=x.dashSize+x.gapSize,p.scale.value=x.scale}function l(p,x,y,v){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.size.value=x.size*y,p.scale.value=v*.5,x.map&&(p.map.value=x.map,e(x.map,p.uvTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function c(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.rotation.value=x.rotation,x.map&&(p.map.value=x.map,e(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function h(p,x){p.specular.value.copy(x.specular),p.shininess.value=Math.max(x.shininess,1e-4)}function f(p,x){x.gradientMap&&(p.gradientMap.value=x.gradientMap)}function u(p,x){p.metalness.value=x.metalness,x.metalnessMap&&(p.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,p.metalnessMapTransform)),p.roughness.value=x.roughness,x.roughnessMap&&(p.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,p.roughnessMapTransform)),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)}function d(p,x,y){p.ior.value=x.ior,x.diffuseRoughness>0&&(p.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),x.sheen>0&&(p.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),p.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(p.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,p.sheenColorMapTransform)),x.sheenRoughnessMap&&(p.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,p.sheenRoughnessMapTransform))),x.clearcoat>0&&(p.clearcoat.value=x.clearcoat,p.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(p.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,p.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(p.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===sn&&p.clearcoatNormalScale.value.negate())),x.dispersion>0&&(p.dispersion.value=x.dispersion),x.retroreflectivity>0&&(p.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(p.iridescence.value=x.iridescence,p.iridescenceIOR.value=x.iridescenceIOR,p.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(p.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,p.iridescenceMapTransform)),x.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),x.transmission>0&&(p.transmission.value=x.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(p.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,p.transmissionMapTransform)),p.thickness.value=x.thickness,x.thicknessMap&&(p.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=x.attenuationDistance,p.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(p.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(p.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=x.specularIntensity,p.specularColor.value.copy(x.specularColor),x.specularColorMap&&(p.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,p.specularColorMapTransform)),x.specularIntensityMap&&(p.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,x){x.matcap&&(p.matcap.value=x.matcap)}function g(p,x){let y=t.get(x).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function wM(i,t,e,n){let s={},r={};function o(y,v){let M=v.program;n.uniformBlockBinding(y,M,s[y.id])}function a(y,v){let M=s[y.id];M===void 0&&(m(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",p));let T=v.program;n.updateUBOMapping(y,T);let E=t.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){let v=i.createBuffer(),M=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(y){let v=s[y.id],M=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,_=M.length;E<_;E++){let b=M[E];if(Array.isArray(b))for(let w=0,A=b.length;w<A;w++)h(b[w],E,w,T);else h(b,E,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,v,M,T){if(u(y,v,M,T)===!0){let E=y.__offset,_=y.value;if(Array.isArray(_)){let b=0;for(let w=0;w<_.length;w++){let A=_[w],F=g(A,!0);f(A,y.__data,b),b+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,y.__data)}}function f(y,v,M){typeof y=="number"||typeof y=="boolean"?v[M]=y:y.isMatrix3?(v[M]=y.elements[0],v[M+1]=y.elements[1],v[M+2]=y.elements[2],v[M+3]=0,v[M+4]=y.elements[3],v[M+5]=y.elements[4],v[M+6]=y.elements[5],v[M+7]=0,v[M+8]=y.elements[6],v[M+9]=y.elements[7],v[M+10]=y.elements[8],v[M+11]=0):ArrayBuffer.isView(y)?v.set(y.subarray(0,v.length-M),M):y.toArray(v,M)}function u(y,v,M,T){let E=y.value,_=v+"_"+M;if(Array.isArray(E)){T[_]===void 0&&(T[_]=[]);let b=T[_],w=!1;for(let A=0;A<E.length;A++)d(E[A],b,A)===!0&&(w=!0);return w}return d(E,T,_)}function d(y,v,M){if(v[M]===void 0)return typeof y=="number"||typeof y=="boolean"?v[M]=y:ArrayBuffer.isView(y)?v[M]=y.slice():v[M]=y.clone(),!0;{let T=v[M];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return v[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function m(y){let v=y.uniforms,M=0,T=16;for(let _=0,b=v.length;_<b;_++){let w=Array.isArray(v[_])?v[_]:[v[_]];for(let A=0,F=w.length;A<F;A++){let B=w[A],Q=Array.isArray(B.value)?B.value:[B.value],H=Array.isArray(v[_])||Array.isArray(B.value),$=M;for(let et=0,ft=Q.length;et<ft;et++){let j=Q[et],pt=g(j,H),vt=M%T,Bt=vt%pt.boundary,kt=vt+Bt;M+=Bt,kt!==0&&T-kt<pt.storage&&(M+=T-kt),et===0&&($=M),M+=pt.storage}let tt=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new tt((M-$)/Float32Array.BYTES_PER_ELEMENT),B.__offset=$}}let E=M%T;return E>0&&(M+=T-E),y.__size=M,y.__cache={},this}function g(y,v){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):re("WebGLRenderer: Unsupported uniform value type.",y),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(y){let v=y.target;v.removeEventListener("dispose",p),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function x(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:x}}var RM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function AM(){return Oi===null&&(Oi=new ca(RM,16,16,Cs,yn),Oi.name="DFG_LUT",Oi.minFilter=Ln,Oi.magFilter=Ln,Oi.wrapS=si,Oi.wrapT=si,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var Lh=class{constructor(t={}){let{canvas:e=n0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=kn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let g=d,p=new Set([jc,Kc,Jc]),x=new Set([kn,Si,co,Qs,Yc,Zc]),y=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},T=null,E=null,_=[],b=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,F=!1,B=null,Q=null,H=null,$=null;this._outputColorSpace=Ae;let tt=0,et=0,ft=null,j=-1,pt=null,vt=new ze,Bt=new ze,kt=null,O=new ne(0),mt=0,wt=e.width,Pt=e.height,Tt=1,Wt=null,ie=null,Ot=new ze(0,0,wt,Pt),ee=new ze(0,0,wt,Pt),Jt=!1,it=new Ss,Lt=new gc,Dt=!1,I=!1,D=new le,U=new R,X=new ze,V={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},W=!1;function k(){return ft===null?Tt:1}let L=n;function ct(C,Z){return e.getContext(C,Z)}let st,_t,rt,Et,St,qt,P,S,N,K,J,xt,Mt,nt,ht,Rt,z,ut,lt,q,Y,G,gt;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",At,!1),L===null){let Z="webgl2";if(L=ct(Z,C),L===null)throw ct(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Nt()}catch(C){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),ce("WebGLRenderer: "+C.message),C}function Nt(){st=new z_(L),st.init(),Y=new MM(L,st),_t=new A_(L,st,t,Y),rt=new _M(L,st),_t.reversedDepthBuffer&&u&&rt.buffers.depth.setReversed(!0),Q=L.createFramebuffer(),H=L.createFramebuffer(),$=L.createFramebuffer(),Et=new G_(L),St=new rM,qt=new vM(L,st,rt,St,_t,Y,Et),P=new O_(A),S=new Wx(L),G=new w_(L,S),N=new H_(L,S,Et,G),K=new W_(L,N,S,G,Et),ut=new V_(L,_t,qt),ht=new C_(St),J=new sM(A,P,st,_t,G,ht),xt=new TM(A,St),Mt=new aM,nt=new dM(st),z=new T_(A,P,rt,K,m,l),Rt=new yM(A,K,_t),gt=new wM(L,Et,_t,rt),lt=new R_(L,st,Et),q=new k_(L,st,Et),Et.programs=J.programs,A.capabilities=_t,A.extensions=st,A.properties=St,A.renderLists=Mt,A.shadowMap=Rt,A.state=rt,A.info=Et}g!==kn&&(w=new q_(g,e.width,e.height,a,s,r));let yt=new Yf(A,L);this.xr=yt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=st.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=st.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Tt},this.setPixelRatio=function(C){C!==void 0&&(Tt=C,this.setSize(wt,Pt,!1))},this.getSize=function(C){return C.set(wt,Pt)},this.setSize=function(C,Z,dt=!0){if(yt.isPresenting){re("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=C,Pt=Z,e.width=Math.floor(C*Tt),e.height=Math.floor(Z*Tt),dt===!0&&(e.style.width=C+"px",e.style.height=Z+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(wt*Tt,Pt*Tt).floor()},this.setDrawingBufferSize=function(C,Z,dt){wt=C,Pt=Z,Tt=dt,e.width=Math.floor(C*dt),e.height=Math.floor(Z*dt),this.setViewport(0,0,C,Z)},this.setEffects=function(C){if(g===kn){ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let Z=0;Z<C.length;Z++)if(C[Z].isOutputPass===!0){re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(vt)},this.getViewport=function(C){return C.copy(Ot)},this.setViewport=function(C,Z,dt,ot){C.isVector4?Ot.set(C.x,C.y,C.z,C.w):Ot.set(C,Z,dt,ot),rt.viewport(vt.copy(Ot).multiplyScalar(k()).round())},this.getScissor=function(C){return C.copy(ee)},this.setScissor=function(C,Z,dt,ot){C.isVector4?ee.set(C.x,C.y,C.z,C.w):ee.set(C,Z,dt,ot),rt.scissor(Bt.copy(ee).multiplyScalar(k()).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(C){rt.setScissorTest(Jt=C)},this.setOpaqueSort=function(C){Wt=C},this.setTransparentSort=function(C){ie=C},this.getClearColor=function(C){return C.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(C=!0,Z=!0,dt=!0){let ot=0;if(C){let at=!1;if(ft!==null){let Vt=ft.texture.format;at=p.has(Vt)}if(at){let Vt=ft.texture.type,Kt=x.has(Vt),Gt=z.getClearColor(),Zt=z.getClearAlpha(),te=Gt.r,de=Gt.g,Me=Gt.b;Kt?(y[0]=te,y[1]=de,y[2]=Me,y[3]=Zt,L.clearBufferuiv(L.COLOR,0,y)):(v[0]=te,v[1]=de,v[2]=Me,v[3]=Zt,L.clearBufferiv(L.COLOR,0,v))}else ot|=L.COLOR_BUFFER_BIT}Z&&(ot|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),dt&&(ot|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ot!==0&&L.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),B=C},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),z.dispose(),Mt.dispose(),nt.dispose(),qt.dispose(),St.dispose(),P.dispose(),K.dispose(),N.dispose(),G.dispose(),gt.dispose(),J.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",Wn),yt.removeEventListener("sessionend",On),ln.stop()};function Ut(C){C.preventDefault(),ia("WebGLRenderer: Context Lost."),F=!0}function Xt(){ia("WebGLRenderer: Context Restored."),F=!1;let C=Et.autoReset,Z=Rt.enabled,dt=Rt.autoUpdate,ot=Rt.needsUpdate,at=Rt.type;Nt(),Et.autoReset=C,Rt.enabled=Z,Rt.autoUpdate=dt,Rt.needsUpdate=ot,Rt.type=at}function At(C){ce("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function $t(C){let Z=C.target;Z.removeEventListener("dispose",$t),ue(Z)}function ue(C){De(C),St.remove(C)}function De(C){let Z=St.get(C).programs;Z!==void 0&&(Z.forEach(function(dt){J.releaseProgram(dt)}),C.isShaderMaterial&&J.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,dt,ot,at,Vt){Z===null&&(Z=V);let Kt=at.isMesh&&at.matrixWorld.determinantAffine()<0,Gt=ug(C,Z,dt,ot,at);rt.setMaterial(ot,Kt);let Zt=dt.index,te=1;if(ot.wireframe===!0){if(Zt=N.getWireframeAttribute(dt),Zt===void 0)return;te=2}let de=dt.drawRange,Me=dt.attributes.position,jt=de.start*te,Se=(de.start+de.count)*te;Vt!==null&&(jt=Math.max(jt,Vt.start*te),Se=Math.min(Se,(Vt.start+Vt.count)*te)),Zt!==null?(jt=Math.max(jt,0),Se=Math.min(Se,Zt.count)):Me!=null&&(jt=Math.max(jt,0),Se=Math.min(Se,Me.count));let $e=Se-jt;if($e<0||$e===1/0)return;G.setup(at,ot,Gt,dt,Zt);let Ne,Le=lt;if(Zt!==null&&(Ne=S.get(Zt),Le=q,Le.setIndex(Ne)),at.isMesh)ot.wireframe===!0?(rt.setLineWidth(ot.wireframeLinewidth*k()),Le.setMode(L.LINES)):Le.setMode(L.TRIANGLES);else if(at.isLine){let vn=ot.linewidth;vn===void 0&&(vn=1),rt.setLineWidth(vn*k()),at.isLineSegments?Le.setMode(L.LINES):at.isLineLoop?Le.setMode(L.LINE_LOOP):Le.setMode(L.LINE_STRIP)}else at.isPoints?Le.setMode(L.POINTS):at.isSprite&&Le.setMode(L.TRIANGLES);if(at.isBatchedMesh)if(st.get("WEBGL_multi_draw"))Le.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{let vn=at._multiDrawStarts,Qt=at._multiDrawCounts,In=at._multiDrawCount,we=Zt?S.get(Zt).bytesPerElement:1,Os=St.get(ot).currentProgram.getUniforms();for(let Mn=0;Mn<In;Mn++)Os.setValue(L,"_gl_DrawID",Mn),Le.render(vn[Mn]/we,Qt[Mn])}else if(at.isInstancedMesh)Le.renderInstances(jt,$e,at.count);else if(dt.isInstancedBufferGeometry){let vn=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,Qt=Math.min(dt.instanceCount,vn);Le.renderInstances(jt,$e,Qt)}else Le.render(jt,$e)};function Pe(C,Z,dt,ot){B!==null&&C.isNodeMaterial&&B.setObject(ot,C),Dt===!0&&ht.setState(C,dt,!1),C.transparent===!0&&C.side===Fe&&C.forceSinglePass===!1?(C.side=sn,C.needsUpdate=!0,No(C,Z,ot),C.side=As,C.needsUpdate=!0,No(C,Z,ot),C.side=Fe):No(C,Z,ot)}this.compile=function(C,Z,dt=null){dt===null&&(dt=C),B!==null&&B.renderStart(C,Z,dt),E=nt.get(dt),E.init(Z),b.push(E),dt.traverseVisible(function(at){at.isLight&&at.layers.test(Z.layers)&&(E.pushLight(at),at.castShadow&&E.pushShadow(at))}),C!==dt&&C.traverseVisible(function(at){at.isLight&&at.layers.test(Z.layers)&&(E.pushLight(at),at.castShadow&&E.pushShadow(at))}),E.setupLights(),B!==null&&B.updateLights(E.state.lightsArray),I=this.localClippingEnabled,Dt=ht.init(this.clippingPlanes,I),Dt===!0&&ht.setGlobalState(this.clippingPlanes,Z),B!==null&&Rt.render(E.state.shadowsArray,dt,Z);let ot=new Set;return C.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;let Vt=at.material;if(Vt)if(Array.isArray(Vt))for(let Kt=0;Kt<Vt.length;Kt++){let Gt=Vt[Kt];Pe(Gt,dt,Z,at),ot.add(Gt)}else Pe(Vt,dt,Z,at),ot.add(Vt)}),E=b.pop(),B!==null&&B.renderEnd(),ot},this.compileAsync=function(C,Z,dt=null){let ot=this.compile(C,Z,dt);return new Promise(at=>{function Vt(){if(ot.forEach(function(Kt){let Zt=St.get(Kt).currentProgram;(Zt===void 0||Zt.isReady())&&ot.delete(Kt)}),ot.size===0){at(C);return}setTimeout(Vt,10)}st.get("KHR_parallel_shader_compile")!==null?Vt():setTimeout(Vt,10)})};let fe=null;function Cn(C){fe&&fe(C)}function Wn(){ln.stop()}function On(){ln.start()}let ln=new U0;ln.setAnimationLoop(Cn),typeof self<"u"&&ln.setContext(self),this.setAnimationLoop=function(C){fe=C,yt.setAnimationLoop(C),C===null?ln.stop():ln.start()},yt.addEventListener("sessionstart",Wn),yt.addEventListener("sessionend",On),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;B!==null&&B.renderStart(C,Z);let dt=yt.enabled===!0&&yt.isPresenting===!0,ot=w!==null&&(ft===null||dt)&&w.begin(A,ft);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(Z),Z=yt.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,Z,ft),E=nt.get(C,b.length),E.init(Z),E.state.textureUnits=qt.getTextureUnits(),b.push(E),D.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?Lt.setFromArrayCamera(Z):it.setFromProjectionMatrix(D,ri,Z.reversedDepth),I=this.localClippingEnabled,Dt=ht.init(this.clippingPlanes,I),T=Mt.get(C,_.length),T.init(),_.push(T),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let Kt=A.xr.getDepthSensingMesh();Kt!==null&&pn(Kt,Z,-1/0,A.sortObjects)}pn(C,Z,0,A.sortObjects),T.finish(),B!==null&&B.updateLights(E.state.lightsArray),A.sortObjects===!0&&T.sort(Wt,ie),W=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,W&&z.addToRenderList(T,C),this.info.autoReset===!0&&this.info.reset(),Dt===!0&&ht.beginShadows();let at=E.state.shadowsArray;if(Rt.render(at,C,Z),Dt===!0&&ht.endShadows(),(ot&&w.hasRenderPass())===!1){let Kt=T.opaque,Gt=T.transmissive;if(E.setupLights(),Z.isArrayCamera){let Zt=Z.cameras;if(Gt.length>0)for(let te=0,de=Zt.length;te<de;te++){let Me=Zt[te];Xn(Kt,Gt,C,Me)}W&&z.render(C);for(let te=0,de=Zt.length;te<de;te++){let Me=Zt[te];ni(T,C,Me,Me.viewport)}}else Gt.length>0&&Xn(Kt,Gt,C,Z),W&&z.render(C),ni(T,C,Z)}ft!==null&&et===0&&(qt.updateMultisampleRenderTarget(ft),qt.updateRenderTargetMipmap(ft)),ot&&w.end(A),C.isScene===!0&&C.onAfterRender(A,C,Z),G.resetDefaultState(),j=-1,pt=null,b.pop(),b.length>0?(E=b[b.length-1],qt.setTextureUnits(E.state.textureUnits),Dt===!0&&ht.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,B!==null&&B.renderEnd()};function pn(C,Z,dt,ot){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)dt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)E.pushLight(C),C.castShadow&&E.pushShadow(C);else if(C.isSprite){let Kt=Z.isArrayCamera?Lt:it;if(!C.frustumCulled||C.intersectsFrustum(Kt)){ot&&X.setFromMatrixPosition(C.matrixWorld).applyMatrix4(D);let Gt=K.update(C),Zt=C.material;Zt.visible&&T.push(C,Gt,Zt,dt,X.z,null,Z)}}else if(C.isMesh||C.isLine||C.isPoints){let Kt=Z.isArrayCamera?Lt:it;if(!C.frustumCulled||C.intersectsFrustum(Kt)){let Gt=K.update(C),Zt=C.material;if(ot&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),X.copy(C.boundingSphere.center)):(Gt.boundingSphere===null&&Gt.computeBoundingSphere(),X.copy(Gt.boundingSphere.center)),X.applyMatrix4(C.matrixWorld).applyMatrix4(D)),Array.isArray(Zt)){let te=Gt.groups;for(let de=0,Me=te.length;de<Me;de++){let jt=te[de],Se=Zt[jt.materialIndex];Se&&Se.visible&&T.push(C,Gt,Se,dt,X.z,jt,Z)}}else Zt.visible&&T.push(C,Gt,Zt,dt,X.z,null,Z)}}}let Vt=C.children;for(let Kt=0,Gt=Vt.length;Kt<Gt;Kt++)pn(Vt[Kt],Z,dt,ot)}function ni(C,Z,dt,ot){let{opaque:at,transmissive:Vt,transparent:Kt}=C;E.setupLightsView(dt),Dt===!0&&ht.setGlobalState(A.clippingPlanes,dt),ot&&rt.viewport(vt.copy(ot)),at.length>0&&mi(at,Z,dt),Vt.length>0&&mi(Vt,Z,dt),Kt.length>0&&mi(Kt,Z,dt),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function Xn(C,Z,dt,ot){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[ot.id]===void 0){let jt=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[ot.id]=new en(1,1,{generateMipmaps:!0,type:jt?yn:kn,minFilter:rs,samples:Math.max(4,_t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let Vt=E.state.transmissionRenderTarget[ot.id],Kt=ot.viewport||vt;Vt.setSize(Kt.z*A.transmissionResolutionScale,Kt.w*A.transmissionResolutionScale);let Gt=A.getRenderTarget(),Zt=A.getActiveCubeFace(),te=A.getActiveMipmapLevel();A.setRenderTarget(Vt),A.getClearColor(O),mt=A.getClearAlpha(),mt<1&&A.setClearColor(16777215,.5),A.clear(),W&&z.render(dt);let de=A.toneMapping;A.toneMapping=Fi;let Me=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),E.setupLightsView(ot),Dt===!0&&ht.setGlobalState(A.clippingPlanes,ot),mi(C,dt,ot),qt.updateMultisampleRenderTarget(Vt),qt.updateRenderTargetMipmap(Vt),st.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let Se=0,$e=Z.length;Se<$e;Se++){let Ne=Z[Se],{object:Le,geometry:vn,material:Qt,group:In}=Ne;if(Qt.side===Fe&&Le.layers.test(ot.layers)){let we=Qt.side;Qt.side=sn,Qt.needsUpdate=!0,Ii(Le,dt,ot,vn,Qt,In),Qt.side=we,Qt.needsUpdate=!0,jt=!0}}jt===!0&&(qt.updateMultisampleRenderTarget(Vt),qt.updateRenderTargetMipmap(Vt))}A.setRenderTarget(Gt,Zt,te),A.setClearColor(O,mt),Me!==void 0&&(ot.viewport=Me),A.toneMapping=de}function mi(C,Z,dt){let ot=Z.isScene===!0?Z.overrideMaterial:null;for(let at=0,Vt=C.length;at<Vt;at++){let Kt=C[at],{object:Gt,geometry:Zt,group:te}=Kt,de=Kt.material;de.allowOverride===!0&&ot!==null&&(de=ot),Gt.layers.test(dt.layers)&&Ii(Gt,Z,dt,Zt,de,te)}}function Ii(C,Z,dt,ot,at,Vt){B!==null&&at.isNodeMaterial&&B.setObject(C,at),C.onBeforeRender(A,Z,dt,ot,at,Vt),C.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),at.onBeforeRender(A,Z,dt,ot,C,Vt),at.transparent===!0&&at.side===Fe&&at.forceSinglePass===!1?(at.side=sn,at.needsUpdate=!0,A.renderBufferDirect(dt,Z,ot,at,C,Vt),at.side=As,at.needsUpdate=!0,A.renderBufferDirect(dt,Z,ot,at,C,Vt),at.side=Fe):A.renderBufferDirect(dt,Z,ot,at,C,Vt),C.onAfterRender(A,Z,dt,ot,at,Vt)}function Sl(C){let Z=0;for(let dt of C)dt.texture!==null&&Z++;return Z}function No(C,Z,dt){Z.isScene!==!0&&(Z=V);let ot=St.get(C),at=E.state.lights,Vt=E.state.shadowsArray,Kt=at.state.version,Gt=J.getParameters(C,at.state,Vt,Z,dt,E.state.lightProbeGridArray),Zt=J.getProgramCacheKey(Gt),te=ot.programs;ot.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?Z.environment:null,ot.fog=Z.fog;let de=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;ot.envMap=P.get(C.envMap||ot.environment,de),ot.envMapRotation=ot.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,te===void 0&&(C.addEventListener("dispose",$t),te=new Map,ot.programs=te,ot.programVariants=new Map);let Me=te.get(Zt);if(Me!==void 0){if(ot.currentProgram===Me&&ot.lightsStateVersion===Kt)return Cd(C,Gt),Me}else Gt.uniforms=J.getUniforms(C),B!==null&&C.isNodeMaterial&&B.build(C,dt,Gt),C.onBeforeCompile(Gt,A),Me=J.acquireProgram(Gt,Zt),te.set(Zt,Me),ot.uniforms=Gt.uniforms;let jt=ot.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(jt.clippingPlanes=ht.uniform),Cd(C,Gt),ot.needsLights=dg(C),ot.lightsStateVersion=Kt,ot.needsLights&&(jt.ambientLightColor.value=at.state.ambient,jt.lightProbe.value=at.state.probe,jt.sunLights.value=at.state.sun,jt.sunLightShadows.value=at.state.sunShadow,jt.directionalLights.value=at.state.directional,jt.directionalLightShadows.value=at.state.directionalShadow,jt.spotLights.value=at.state.spot,jt.spotLightShadows.value=at.state.spotShadow,jt.rectAreaLights.value=at.state.rectArea,jt.ltc_1.value=at.state.rectAreaLTC1,jt.ltc_2.value=at.state.rectAreaLTC2,jt.pointLights.value=at.state.point,jt.pointLightShadows.value=at.state.pointShadow,jt.hemisphereLights.value=at.state.hemi,jt.sunShadowMatrix.value=at.state.sunShadowMatrix,jt.sunShadowCascade.value=at.state.sunShadowCascade,jt.directionalShadowMatrix.value=at.state.directionalShadowMatrix,jt.spotLightMatrix.value=at.state.spotLightMatrix,jt.spotLightMap.value=at.state.spotLightMap,jt.pointShadowMatrix.value=at.state.pointShadowMatrix),ot.numLightProbeGrids=Sl(E.state.lightProbeGridArray),ot.currentProgram=Me,ot.uniformsList=null,Me}function hg(C,Z,dt,ot,at){let Vt=St.get(C),Kt=Vt.currentProgram.id+","+ot+","+at,Gt=Vt.programVariants.get(Kt);return Gt===void 0?(Gt=No(C,Z,dt),Vt.programVariants.set(Kt,Gt)):(Vt.currentProgram=Gt,Vt.uniformsList=null,Vt.outputColorSpace=ot,Vt.toneMapping=at),Gt}function Ad(C){if(C.uniformsList===null){let Z=C.currentProgram.getUniforms();C.uniformsList=ho.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function Cd(C,Z){let dt=St.get(C);dt.outputColorSpace=Z.outputColorSpace,dt.batching=Z.batching,dt.batchingColor=Z.batchingColor,dt.instancing=Z.instancing,dt.instancingColor=Z.instancingColor,dt.instancingMorph=Z.instancingMorph,dt.skinning=Z.skinning,dt.morphTargets=Z.morphTargets,dt.morphNormals=Z.morphNormals,dt.morphColors=Z.morphColors,dt.morphTargetsCount=Z.morphTargetsCount,dt.numClippingPlanes=Z.numClippingPlanes,dt.numIntersection=Z.numClipIntersection,dt.vertexAlphas=Z.vertexAlphas,dt.vertexTangents=Z.vertexTangents,dt.toneMapping=Z.toneMapping}function ug(C,Z,dt,ot,at){Z.isScene!==!0&&(Z=V),qt.resetTextureUnits();let Vt=Z.fog,Kt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial?Z.environment:null,Gt=ft===null?A.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:_e.workingColorSpace,Zt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial&&!ot.envMap||ot.isMeshPhongMaterial&&!ot.envMap,te=P.get(ot.envMap||Kt,Zt),de=ot.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,Me=!!dt.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),jt=!!dt.morphAttributes.position,Se=!!dt.morphAttributes.normal,$e=!!dt.morphAttributes.color,Ne=Fi;ot.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(Ne=A.toneMapping);let Le=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,vn=Le!==void 0?Le.length:0,Qt=St.get(ot),In=E.state.lights;if(Dt===!0&&(I===!0||C!==pt)){let ke=C===pt&&ot.id===j;ht.setState(ot,C,ke)}let we=!1,Os=!1;ot.version===Qt.__version?Qt.needsLights&&Qt.lightsStateVersion!==In.state.version||at.isBatchedMesh&&Qt.batching===!1||!at.isBatchedMesh&&Qt.batching===!0||at.isBatchedMesh&&Qt.batchingColor===!0&&at._colorsTexture===null||at.isBatchedMesh&&Qt.batchingColor===!1&&at._colorsTexture!==null||at.isInstancedMesh&&Qt.instancing===!1||!at.isInstancedMesh&&Qt.instancing===!0||at.isSkinnedMesh&&Qt.skinning===!1||!at.isSkinnedMesh&&Qt.skinning===!0||at.isInstancedMesh&&Qt.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&Qt.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&Qt.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&Qt.instancingMorph===!1&&at.morphTexture!==null||Qt.envMap!==te||ot.fog===!0&&Qt.fog!==Vt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==ht.numPlanes||Qt.numIntersection!==ht.numIntersection)||Qt.vertexAlphas!==de||Qt.vertexTangents!==Me||Qt.morphTargets!==jt||Qt.morphNormals!==Se||Qt.morphColors!==$e||Qt.morphTargetsCount!==vn||Qt.numLightProbeGrids!==Sl(E.state.lightProbeGridArray)?we=!0:(Qt.outputColorSpace!==Gt||Qt.toneMapping!==Ne)&&(Os=!0):(we=!0,Qt.__version=ot.version);let Mn=Qt.currentProgram;(we===!0||Os===!0)&&(Mn=Os===!0?hg(ot,Z,at,Gt,Ne):No(ot,Z,at),B&&ot.isNodeMaterial&&B.onUpdateProgram(ot,Mn,Qt));let bl=!1,ms=!1,zs=!1,be=Mn.getUniforms(),mn=Qt.uniforms;if(rt.useProgram(Mn.program)&&(bl=!0,ms=!0,zs=!0),ot.id!==j&&(j=ot.id,ms=!0),bl||pt!==C){rt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),be.setValue(L,"projectionMatrix",C.projectionMatrix),be.setValue(L,"viewMatrix",C.matrixWorldInverse);let cn=be.map.cameraPosition;cn!==void 0&&cn.setValue(L,U.setFromMatrixPosition(C.matrixWorld)),_t.logarithmicDepthBuffer&&be.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&be.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),pt!==C&&(pt=C,ms=!0,zs=!0)}if(Qt.needsLights&&(In.state.sunShadowMap.length>0&&be.setValue(L,"sunShadowMap",In.state.sunShadowMap,qt),In.state.directionalShadowMap.length>0&&be.setValue(L,"directionalShadowMap",In.state.directionalShadowMap,qt),In.state.spotShadowMap.length>0&&be.setValue(L,"spotShadowMap",In.state.spotShadowMap,qt),In.state.pointShadowMap.length>0&&be.setValue(L,"pointShadowMap",In.state.pointShadowMap,qt)),at.isSkinnedMesh){be.setOptional(L,at,"bindMatrix"),be.setOptional(L,at,"bindMatrixInverse");let ke=at.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),be.setValue(L,"boneTexture",ke.boneTexture,qt))}at.isBatchedMesh&&(be.setOptional(L,at,"batchingTexture"),be.setValue(L,"batchingTexture",at._matricesTexture,qt),be.setOptional(L,at,"batchingIdTexture"),be.setValue(L,"batchingIdTexture",at._indirectTexture,qt),be.setOptional(L,at,"batchingColorTexture"),at._colorsTexture!==null&&be.setValue(L,"batchingColorTexture",at._colorsTexture,qt));let gi=dt.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&ut.update(at,dt,Mn),(ms||Qt.receiveShadow!==at.receiveShadow)&&(Qt.receiveShadow=at.receiveShadow,be.setValue(L,"receiveShadow",at.receiveShadow)),(ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial)&&ot.envMap===null&&Z.environment!==null&&(mn.envMapIntensity.value=Z.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=AM()),ms){if(be.setValue(L,"toneMappingExposure",A.toneMappingExposure),Qt.needsLights&&fg(mn,zs),Vt&&ot.fog===!0&&xt.refreshFogUniforms(mn,Vt),xt.refreshMaterialUniforms(mn,ot,Tt,Pt,E.state.transmissionRenderTarget[C.id]),Qt.needsLights&&Qt.numLightProbeGrids>0){let ke=M,cn=0;for(let qi of E.state.lightProbeGridArray)qi.texture!==null&&(ke.textures[cn]=qi.texture,ke.min[cn]=qi.boundingBox.min,ke.max[cn]=qi.boundingBox.max,ke.resolution[cn]=qi.resolution,cn++);for(let qi in ke)ke[qi].length=cn;mn.probesSH.value=ke.textures,mn.probesMin.value=ke.min,mn.probesMax.value=ke.max,mn.probesResolution.value=ke.resolution}ho.upload(L,Ad(Qt),mn,qt)}if(ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(ho.upload(L,Ad(Qt),mn,qt),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&be.setValue(L,"center",at.center),be.setValue(L,"modelViewMatrix",at.modelViewMatrix),be.setValue(L,"normalMatrix",at.normalMatrix),be.setValue(L,"modelMatrix",at.matrixWorld),ot.uniformsGroups!==void 0){let ke=ot.uniformsGroups;for(let cn=0,qi=ke.length;cn<qi;cn++){let Pd=ke[cn];gt.update(Pd,Mn),gt.bind(Pd,Mn)}}return Mn}function fg(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.sunLights.needsUpdate=Z,C.sunLightShadows.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function dg(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return tt},this.getActiveMipmapLevel=function(){return et},this.getRenderTarget=function(){return ft},this.setRenderTargetTextures=function(C,Z,dt){let ot=St.get(C);ot.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),St.get(C.texture).__webglTexture=Z,St.get(C.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:dt,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Z){let dt=St.get(C);dt.__webglFramebuffer=Z,dt.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(C,Z=0,dt=0){ft=C,tt=Z,et=dt;let ot=null,at=!1,Vt=!1;if(C){let Gt=St.get(C);if(Gt.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(L.FRAMEBUFFER,Gt.__webglFramebuffer),vt.copy(C.viewport),Bt.copy(C.scissor),kt=C.scissorTest,rt.viewport(vt),rt.scissor(Bt),rt.setScissorTest(kt),j=-1;return}else if(Gt.__webglFramebuffer===void 0)qt.setupRenderTarget(C);else if(Gt.__hasExternalTextures)qt.rebindTextures(C,St.get(C.texture).__webglTexture,St.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let de=C.depthTexture;if(Gt.__boundDepthTexture!==de){if(de!==null&&St.has(de)&&(C.width!==de.image.width||C.height!==de.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(C)}}let Zt=C.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Vt=!0);let te=St.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(te[Z])?ot=te[Z][dt]:ot=te[Z],at=!0):C.samples>0&&qt.useMultisampledRTT(C)===!1?ot=St.get(C).__webglMultisampledFramebuffer:Array.isArray(te)?ot=te[dt]:ot=te,vt.copy(C.viewport),Bt.copy(C.scissor),kt=C.scissorTest}else vt.copy(Ot).multiplyScalar(Tt).floor(),Bt.copy(ee).multiplyScalar(Tt).floor(),kt=Jt;if(dt!==0&&(ot=Q),rt.bindFramebuffer(L.FRAMEBUFFER,ot)&&rt.drawBuffers(C,ot),rt.viewport(vt),rt.scissor(Bt),rt.setScissorTest(kt),at){let Gt=St.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Gt.__webglTexture,dt)}else if(Vt){let Gt=Z;for(let Zt=0;Zt<C.textures.length;Zt++){let te=St.get(C.textures[Zt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Zt,te.__webglTexture,dt,Gt)}}else if(C!==null&&dt!==0){let Gt=St.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Gt.__webglTexture,dt)}j=-1};function Id(C){let Z=St.get(C);return(Z.__readFormat!==C.format||Z.__readType!==C.type)&&(Z.__readFormat=C.format,Z.__readType=C.type,Z.__formatReadable=_t.textureFormatReadable(C.format),Z.__typeReadable=_t.textureTypeReadable(C.type)),Z}this.readRenderTargetPixels=function(C,Z,dt,ot,at,Vt,Kt,Gt=0){if(!(C&&C.isWebGLRenderTarget)){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Zt=St.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Kt!==void 0&&(Zt=Zt[Kt],Array.isArray(Zt)&&(Zt=Zt[0])),Zt){rt.bindFramebuffer(L.FRAMEBUFFER,Zt);try{let te=C.textures[Gt],de=te.format,Me=te.type;C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Gt);let jt=Id(te);if(jt.__formatReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(jt.__typeReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-ot&&dt>=0&&dt<=C.height-at&&L.readPixels(Z,dt,ot,at,Y.convert(de),Y.convert(Me),Vt)}finally{let te=ft!==null?St.get(ft).__webglFramebuffer:null;rt.bindFramebuffer(L.FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(C,Z,dt,ot,at,Vt,Kt,Gt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Zt=St.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Kt!==void 0&&(Zt=Zt[Kt],Array.isArray(Zt)&&(Zt=Zt[0])),Zt)if(Z>=0&&Z<=C.width-ot&&dt>=0&&dt<=C.height-at){rt.bindFramebuffer(L.FRAMEBUFFER,Zt);let te=C.textures[Gt],de=te.format,Me=te.type;C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Gt);let jt=Id(te);if(jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Se=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Se),L.bufferData(L.PIXEL_PACK_BUFFER,Vt.byteLength,L.STREAM_READ),L.readPixels(Z,dt,ot,at,Y.convert(de),Y.convert(Me),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let $e=ft!==null?St.get(ft).__webglFramebuffer:null;rt.bindFramebuffer(L.FRAMEBUFFER,$e);let Ne=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await s0(L,Ne,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Se),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Vt),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Se),L.deleteSync(Ne),Vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Z=null,dt=0){let ot=Math.pow(2,-dt),at=Math.floor(C.image.width*ot),Vt=Math.floor(C.image.height*ot),Kt=Z!==null?Z.x:0,Gt=Z!==null?Z.y:0;qt.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,dt,0,0,Kt,Gt,at,Vt),rt.unbindTexture()},this.copyTextureToTexture=function(C,Z,dt=null,ot=null,at=0,Vt=0){let Kt,Gt,Zt,te,de,Me,jt,Se,$e,Ne=C.isCompressedTexture?C.mipmaps[Vt]:C.image;if(dt!==null)Kt=dt.max.x-dt.min.x,Gt=dt.max.y-dt.min.y,Zt=dt.isBox3?dt.max.z-dt.min.z:1,te=dt.min.x,de=dt.min.y,Me=dt.isBox3?dt.min.z:0;else{let be=Math.pow(2,-at);Kt=Math.floor(Ne.width*be),Gt=Math.floor(Ne.height*be),C.isDataArrayTexture?Zt=Ne.depth:C.isData3DTexture?Zt=Math.floor(Ne.depth*be):Zt=1,te=0,de=0,Me=0}ot!==null?(jt=ot.x,Se=ot.y,$e=ot.z):(jt=0,Se=0,$e=0);let Le=Y.convert(Z.format),vn=Y.convert(Z.type),Qt;Z.isData3DTexture?(qt.setTexture3D(Z,0),Qt=L.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(qt.setTexture2DArray(Z,0),Qt=L.TEXTURE_2D_ARRAY):(qt.setTexture2D(Z,0),Qt=L.TEXTURE_2D),rt.activeTexture(L.TEXTURE0),rt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,Z.flipY),rt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),rt.pixelStorei(L.UNPACK_ALIGNMENT,Z.unpackAlignment);let In=rt.getParameter(L.UNPACK_ROW_LENGTH),we=rt.getParameter(L.UNPACK_IMAGE_HEIGHT),Os=rt.getParameter(L.UNPACK_SKIP_PIXELS),Mn=rt.getParameter(L.UNPACK_SKIP_ROWS),bl=rt.getParameter(L.UNPACK_SKIP_IMAGES);rt.pixelStorei(L.UNPACK_ROW_LENGTH,Ne.width),rt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ne.height),rt.pixelStorei(L.UNPACK_SKIP_PIXELS,te),rt.pixelStorei(L.UNPACK_SKIP_ROWS,de),rt.pixelStorei(L.UNPACK_SKIP_IMAGES,Me);let ms=C.isDataArrayTexture||C.isData3DTexture,zs=Z.isDataArrayTexture||Z.isData3DTexture;if(C.isDepthTexture){let be=St.get(C),mn=St.get(Z),gi=St.get(be.__renderTarget),ke=St.get(mn.__renderTarget);rt.bindFramebuffer(L.READ_FRAMEBUFFER,gi.__webglFramebuffer),rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let cn=0;cn<Zt;cn++)ms&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,St.get(C).__webglTexture,at,Me+cn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,St.get(Z).__webglTexture,Vt,$e+cn)),L.blitFramebuffer(te,de,te+Kt,de+Gt,jt,Se,jt+Kt,Se+Gt,L.DEPTH_BUFFER_BIT,L.NEAREST);rt.bindFramebuffer(L.READ_FRAMEBUFFER,null),rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(at!==0||C.isRenderTargetTexture||St.has(C)){let be=St.get(C),mn=St.get(Z);rt.bindFramebuffer(L.READ_FRAMEBUFFER,H),rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,$);for(let gi=0;gi<Zt;gi++)ms?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,be.__webglTexture,at,Me+gi):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,be.__webglTexture,at),zs?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,mn.__webglTexture,Vt,$e+gi):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,mn.__webglTexture,Vt),at!==0?L.blitFramebuffer(te,de,te+Kt,de+Gt,jt,Se,jt+Kt,Se+Gt,L.COLOR_BUFFER_BIT,L.NEAREST):zs?L.copyTexSubImage3D(Qt,Vt,jt,Se,$e+gi,te,de,Kt,Gt):L.copyTexSubImage2D(Qt,Vt,jt,Se,te,de,Kt,Gt);rt.bindFramebuffer(L.READ_FRAMEBUFFER,null),rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else zs?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(Qt,Vt,jt,Se,$e,Kt,Gt,Zt,Le,vn,Ne.data):Z.isCompressedArrayTexture?L.compressedTexSubImage3D(Qt,Vt,jt,Se,$e,Kt,Gt,Zt,Le,Ne.data):L.texSubImage3D(Qt,Vt,jt,Se,$e,Kt,Gt,Zt,Le,vn,Ne):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Vt,jt,Se,Kt,Gt,Le,vn,Ne.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Vt,jt,Se,Ne.width,Ne.height,Le,Ne.data):L.texSubImage2D(L.TEXTURE_2D,Vt,jt,Se,Kt,Gt,Le,vn,Ne);rt.pixelStorei(L.UNPACK_ROW_LENGTH,In),rt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,we),rt.pixelStorei(L.UNPACK_SKIP_PIXELS,Os),rt.pixelStorei(L.UNPACK_SKIP_ROWS,Mn),rt.pixelStorei(L.UNPACK_SKIP_IMAGES,bl),Vt===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&L.generateMipmap(Qt),rt.unbindTexture()},this.initRenderTarget=function(C){St.get(C).__webglFramebuffer===void 0&&qt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?qt.setTextureCube(C,0):C.isData3DTexture?qt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?qt.setTexture2DArray(C,0):qt.setTexture2D(C,0),rt.unbindTexture()},this.resetState=function(){tt=0,et=0,ft=null,rt.reset(),G.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var se=i=>document.getElementById(i),po=new R,CM=new R,q0=new We,Uh=class{constructor(t,e,n){this.settings=t,this.input=e,this.audio=n,this.game=null,this.admin=null,this.messages=[],this.damageFlash=0,this.adminReturn="main",this.el={hud:se("hud"),shield:se("bar-shield"),hull:se("bar-hull"),boost:se("bar-boost"),heat:se("bar-heat"),heatLabel:se("heat-label"),speed:se("speed"),throttle:se("bar-throttle"),missiles:se("missiles"),missileCount:se("missile-count"),score:se("score"),lives:se("lives"),cruisers:se("cruisers-left"),fightersCount:se("fighters-count"),status:se("status"),msgs:se("messages"),target:se("target-box"),targetName:se("target-name"),targetDist:se("target-dist"),targetHp:se("target-hp"),lead:se("lead-pip"),arrow:se("target-arrow"),lock:se("lock-indicator"),damage:se("damage-flash"),radar:se("radar"),mainMenu:se("main-menu"),pauseMenu:se("pause-menu"),endMenu:se("end-menu"),adminPanel:se("admin-panel"),endTitle:se("end-title"),endStats:se("end-stats"),padStatus:se("pad-status-menu"),crosshair:se("crosshair"),targetInfo:se("target-info"),squadCount:se("squad-count"),squadOrder:se("squad-order"),stationHp:se("station-hp"),brackets:se("brackets"),holoShield:se("holo-shield"),holoHull:se("holo-hull"),holoSpeed:se("holo-speed"),holoWeapons:se("holo-weapons-state"),holoFoils:se("holo-foils-state"),holoReticle:document.querySelector("#holo-svg .reticle"),missileWarn:se("missile-warn"),drift:se("drift-ind"),cmCount:se("cm-count")},this.powerPips=["pw-e","pw-w","pw-s"].map(s=>{let r=se(s),o=[];for(let a=0;a<4;a++){let l=document.createElement("span");l.className="pip",r.appendChild(l),o.push(l)}return o}),this.lockBeep=0,this.bracketPool=[],this.radarCtx=this.el.radar.getContext("2d");for(let s=0;s<Ct.missile.max;s++){let r=document.createElement("div");r.className="missile-icon",this.el.missiles.appendChild(r)}this.missileIcons=[...this.el.missiles.children],se("btn-start").onclick=()=>this.startGame(),se("btn-admin-main").onclick=()=>this.openAdmin("main"),se("btn-resume").onclick=()=>this.resume(),se("btn-admin-pause").onclick=()=>this.openAdmin("pause"),se("btn-quit").onclick=()=>this.toMainMenu(),se("btn-restart").onclick=()=>this.startGame(),se("btn-end-menu").onclick=()=>this.toMainMenu()}bindingHint(t){let e=this.settings.keys[t],n=[];return e&&e[0]&&n.push(Uo(e[0])),this.input.gamepadConnected&&this.settings.pad[t]&&n.push(Fo(this.settings.pad[t])),n.join(" / ")||"\u2014"}show(t,e){t.classList.toggle("hidden",!e)}startGame(){this.audio.init(),this.show(this.el.mainMenu,!1),this.show(this.el.pauseMenu,!1),this.show(this.el.endMenu,!1),this.show(this.el.adminPanel,!1),this.show(this.el.hud,!0),this.clearMessages(),this.game.newGame()}showPause(){this.game.state="paused",this.audio.setEngine(!1,0,!1),this.show(this.el.pauseMenu,!0)}resume(){this.audio.init(),this.show(this.el.pauseMenu,!1),this.show(this.el.adminPanel,!1),this.game.state="playing"}toMainMenu(){this.show(this.el.pauseMenu,!1),this.show(this.el.endMenu,!1),this.show(this.el.adminPanel,!1),this.show(this.el.hud,!1),this.show(this.el.mainMenu,!0),this.audio.setEngine(!1,0,!1),this.game.state="menu",this.game.buildWorld(),this.game.player.mesh.visible=!1,this.clearMessages()}showEnd(t,e){this.show(this.el.hud,!1),this.show(this.el.endMenu,!0),this.el.endTitle.textContent=t?"SIEG! Alle Zerst\xF6rer vernichtet":e.endReason==="station"?"MISSION GESCHEITERT \u2013 Station verloren":"MISSION GESCHEITERT",this.el.endTitle.className=t?"good":"alert";let n=e.kills;this.el.endStats.innerHTML=`Punkte: <b>${e.player.score}</b><br>Zerst\xF6rer: ${n.cruisers} \xB7 J\xE4ger: ${n.fighters} \xB7 Gesch\xFCtzt\xFCrme: ${n.turrets} \xB7 Teilsysteme: ${n.subsystems}<br>Absch\xFCsse der Staffel: ${n.squad} \xB7 Fl\xFCgelm\xE4nner \xFCbrig: ${e.wingmen.filter(s=>s.alive).length} / ${Ct.wingman.count}<br>`+(e.station?`Station: ${Math.max(0,Math.round(100*e.station.hp/e.station.maxHp))} %<br>`:"")+`Einsatzzeit: ${Math.floor(e.time/60)}:${String(Math.floor(e.time%60)).padStart(2,"0")}`}openAdmin(t){this.adminReturn=t,this.audio.init(),this.show(this.el.mainMenu,!1),this.show(this.el.pauseMenu,!1),this.admin.open(),this.show(this.el.adminPanel,!0)}closeAdmin(){this.admin.close(),this.show(this.el.adminPanel,!1),this.adminReturn==="pause"?this.show(this.el.pauseMenu,!0):this.show(this.el.mainMenu,!0)}adminOpen(){return!this.el.adminPanel.classList.contains("hidden")}updateMenus(){let t=this.game;if(this.adminOpen()){this.admin.tick();return}t.state==="menu"?(this.el.padStatus.textContent=this.input.gamepadConnected?"\u{1F3AE} Gamepad verbunden \u2013 Start/Feuer-Taste zum Starten":"Kein Gamepad erkannt (Taste am Gamepad dr\xFCcken, um es zu aktivieren)",(this.input.pressed("pause")||this.input.pressed("fireMissile"))&&this.startGame()):(t.state==="victory"||t.state==="gameover")&&(this.input.pressed("fireMissile")&&this.startGame(),this.input.pressed("pause")&&this.toMainMenu())}message(t,e=2.5,n="",s=null){if(s){let o=this.messages.find(a=>a.key===s);if(o){o.t=e;return}}let r=document.createElement("div");for(r.className="msg "+n,r.textContent=t,this.el.msgs.appendChild(r),this.messages.push({div:r,t:e,key:s});this.messages.length>5;)this.messages.shift().div.remove()}clearMessages(){for(let t of this.messages)t.div.remove();this.messages=[]}flashDamage(){this.damageFlash=.5}update(t,e){let n=t.player,s=Ct.player,r=this.el;for(let f=this.messages.length-1;f>=0;f--){let u=this.messages[f];u.t-=e,u.div.style.opacity=Math.min(1,u.t*2),u.t<=0&&(u.div.remove(),this.messages.splice(f,1))}this.damageFlash=Math.max(0,this.damageFlash-e),r.damage.style.opacity=this.damageFlash,r.shield.style.width=100*Math.max(0,n.shield)/n.maxShield+"%",r.hull.style.width=100*Math.max(0,n.hull)/s.hullMax+"%",r.hull.classList.toggle("critical",n.hull<30),r.boost.style.width=100*n.boost/s.boostMax+"%",r.heat.style.width=n.heat+"%",r.heat.classList.toggle("overheat",n.overheated),r.heatLabel.textContent=n.overheated?"LASER \xDCBERHITZT":"LASER-HITZE",r.speed.textContent=Math.round(n.speed),r.throttle.style.width=n.throttle*100+"%",r.missileCount.textContent=n.missiles+" / "+Ct.missile.max,this.missileIcons.forEach((f,u)=>f.classList.toggle("empty",u>=n.missiles)),r.score.textContent=n.score,r.lives.textContent="\u25B2".repeat(Math.max(0,n.lives));let o=t.cruisers.filter(f=>f.alive).length;r.cruisers.textContent=o+" / "+t.cruisers.length,r.fightersCount.textContent=t.fighters.length;let a=t.wingmen.filter(f=>f.alive);r.squadCount.textContent=a.length+" / "+Ct.wingman.count;let l={free:"FREI",attack:"ANGRIFF",cover:"DECKUNG",defend:"STATION"};if(r.squadOrder.textContent=a.length&&l[a[0].order]||"",t.station){let f=Math.max(0,Math.round(100*t.station.hp/t.station.maxHp));r.stationHp.textContent=f+" %",r.stationHp.style.color=f<30?"#ff6a50":f<60?"#ffd040":"#7fffb0"}let c="",h="";t.playerInOwnHangar&&n.alive?(c="HANGAR \xB7 TR\xC4GER BASTION \u2013 Raketen & Rumpf werden aufgef\xFCllt",h="good"):t.enemyHangar?(c="FEINDLICHER HANGAR \xB7 NUR RAKETEN \u2013 Reaktor zerst\xF6ren!",h="alert"):n.missiles===0&&(c="RAKETEN LEER \u2013 zur\xFCck zum Hangar des Tr\xE4gers",h="warn"),r.status.textContent=c,r.status.className=h,r.crosshair.classList.toggle("blocked",!!t.enemyHangar),this.updatePower(t,e),document.getElementById("hud").classList.toggle("cockpit",t.cameraMode==="cockpit"),this.updateTarget(t),this.updateBrackets(t),this.drawRadar(t),t.cameraMode==="cockpit"&&this.updateHolo(t)}updatePower(t,e){let n=t.player,s=this.el;this.powerPips.forEach((l,c)=>{let h=Math.round(n.power[c]);l.forEach((f,u)=>f.classList.toggle("on",u<h))}),s.cmCount.textContent=n.countermeasures+" / "+Ct.countermeasure.max,this.show(s.drift,n.alive&&n.drifting);let r=1/0;for(let l of t.enemyMissiles)l.alive&&l.target===n&&(r=Math.min(r,l.mesh.position.distanceTo(n.pos)));this.lockBeep-=e;let o="",a="";n.alive&&r<1/0?(o="RAKETE "+Math.round(r)+" m \xB7 "+this.bindingHint("countermeasure")+": T\xC4USCHK\xD6RPER",a="incoming",this.lockBeep<=0&&(this.audio.beep(1700,.05,.14,"square"),this.lockBeep=Math.max(.08,Math.min(.5,r/1500)))):n.alive&&n.lockWarn>.15&&(o="ZIELERFASSUNG "+Math.round(n.lockWarn*100)+" %",a="lock",this.lockBeep<=0&&(this.audio.beep(1100,.04,.08,"square"),this.lockBeep=.55-.4*n.lockWarn)),s.missileWarn.textContent=o,s.missileWarn.className=o?a:"hidden"}project(t,e){po.copy(t).project(e);let n=CM.copy(t).applyMatrix4(e.matrixWorldInverse).z>0;return{x:(po.x*.5+.5)*window.innerWidth,y:(-po.y*.5+.5)*window.innerHeight,ndcX:po.x,ndcY:po.y,behind:n}}updateTarget(t){let e=this.el,n=t.player,s=n.target;if(this.show(this.el.targetInfo,!!(n.alive&&s&&s.alive)),!n.alive||!s||!s.alive){this.show(e.target,!1),this.show(e.lead,!1),this.show(e.arrow,!1),this.show(e.lock,!1);return}let r=t.camera,o=s.getWorldPos(new R),a=o.distanceTo(n.pos),l=this.project(o,r);if(!l.behind&&Math.abs(l.ndcX)<.95&&Math.abs(l.ndcY)<.95){this.show(e.target,!0),this.show(e.arrow,!1);let u=Math.max(34,Math.min(220,s.radius*2*window.innerHeight/(a*Math.tan(r.fov*Math.PI/360)*2)*1.6));e.target.style.transform=`translate(${l.x-u/2}px, ${l.y-u/2}px)`,e.target.style.width=e.target.style.height=u+"px"}else{this.show(e.target,!1),this.show(e.arrow,!0);let u=l.ndcX,d=l.ndcY;l.behind&&(u=-u,d=-d);let m=Math.atan2(d,u),g=window.innerWidth*.42,p=window.innerHeight*.4,x=window.innerWidth/2+Math.cos(m)*g,y=window.innerHeight/2-Math.sin(m)*p;e.arrow.style.transform=`translate(${x-14}px, ${y-14}px) rotate(${-m}rad)`}e.targetName.textContent=s.name,e.targetDist.textContent=Math.round(a)+" m",e.targetHp.style.width=Math.max(0,100*s.hp/s.maxHp)+"%";let h=t.leadPoint(s);if(h&&s.vel&&a<1e3){let u=this.project(h,r);u.behind?this.show(e.lead,!1):(this.show(e.lead,!0),e.lead.style.transform=`translate(${u.x-7}px, ${u.y-7}px)`)}else this.show(e.lead,!1);let f=t.isLockable(s)||s.type==="reactor";this.show(e.lock,f&&n.missiles>0),e.target.classList.toggle("locked",f)}updateHolo(t){let e=t.player,n=Ct.player,s=this.el;s.holoShield.style.strokeDasharray=`${100*Math.max(0,e.shield)/e.maxShield} 100`,s.holoHull.style.strokeDasharray=`${100*Math.max(0,e.hull)/n.hullMax} 100`,s.holoHull.classList.toggle("critical",e.hull<30),s.holoSpeed.textContent=Math.round(e.speed)+" m/s";let r=!!t.enemyHangar;s.holoWeapons.textContent=r?"[GESPERRT]":e.overheated?"[\xDCBERHITZT]":"[BEREIT]",s.holoWeapons.classList.toggle("hot",r||e.overheated);let o=e.mesh.userData.foil??1;s.holoFoils.textContent=o>.95?"ANGRIFFSSTELLUNG":o<.05?"REISESTELLUNG":"IN BEWEGUNG",s.holoReticle.classList.toggle("blocked",r)}updateBrackets(t){let e=t.camera,n=t.player,s=[];if(n.alive){for(let o of t.fighters)o.alive&&o!==n.target&&s.push([o,!1]);for(let o of t.wingmen)o.alive&&o.mode!=="docked"&&o.mode!=="launchWait"&&s.push([o,!0])}let r=0;for(let[o,a]of s){let l=o.pos.distanceTo(n.pos);if(l>2500)continue;let c=this.project(o.pos,e);if(c.behind||Math.abs(c.ndcX)>1||Math.abs(c.ndcY)>1)continue;let h=this.bracketPool[r];h||(h=document.createElement("div"),h.innerHTML='<span class="c tl"></span><span class="c tr"></span><span class="c bl"></span><span class="c br"></span><span class="tag"></span>',this.el.brackets.appendChild(h),this.bracketPool.push(h)),r++;let f=Math.max(18,Math.min(70,2600/Math.max(l,1)+14));h.className="bracket"+(a?" friend":""),h.style.display="block",h.style.width=h.style.height=f+"px",h.style.transform=`translate(${c.x-f/2}px, ${c.y-f/2}px)`,h.lastChild.textContent=a?o.name:""}for(let o=r;o<this.bracketPool.length;o++)this.bracketPool[o].style.display="none"}drawRadar(t){let e=this.radarCtx,n=this.el.radar.width,s=this.el.radar.height,r=n/2,o=s/2,a=n/2-4,l=4e3;e.clearRect(0,0,n,s),e.fillStyle="rgba(10,30,50,0.55)",e.beginPath(),e.arc(r,o,a,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(90,200,255,0.5)",e.lineWidth=1;for(let f of[1,.66,.33])e.beginPath(),e.arc(r,o,a*f,0,Math.PI*2),e.stroke();e.beginPath(),e.moveTo(r,o-a),e.lineTo(r,o+a),e.moveTo(r-a,o),e.lineTo(r+a,o),e.stroke();let c=t.player;q0.copy(c.quat).invert();let h=(f,u,d,m="dot",g=!1)=>{let p=po.subVectors(f,c.pos).applyQuaternion(q0),x=p.x/l,y=p.z/l,v=Math.hypot(x,y);v>1&&(x/=v,y/=v);let M=r+x*a,T=o+y*a;e.globalAlpha=p.y<-40?.5:1,e.fillStyle=u,m==="square"?e.fillRect(M-d,T-d,d*2,d*2):(e.beginPath(),e.arc(M,T,d,0,Math.PI*2),e.fill()),Math.abs(p.y)>40&&(e.strokeStyle=u,e.beginPath(),e.moveTo(M,T),e.lineTo(M,T+(p.y>0?-6:6)),e.stroke()),g&&(e.strokeStyle="#fff",e.beginPath(),e.arc(M,T,d+3,0,Math.PI*2),e.stroke()),e.globalAlpha=1};h(t.carrier.center,"#4ab0ff",6,"square"),t.station&&h(t.station.center,t.station.alive?"#7fd8ff":"#777",5,"square");for(let f of t.wingmen)f.alive&&f.mode!=="docked"&&h(f.pos,"#7fffb0",2.5);for(let f of t.cruisers)if(f.wreck&&h(f.center,"#777",5,"square"),!!f.alive){h(f.center,"#ff4030",6,"square",c.target===f);for(let u of f.turrets)u.alive&&c.target===u&&h(u.worldPos,"#ffa040",2.5,"dot",!0)}for(let f of t.fighters)f.alive&&h(f.pos,"#ff7070",2.5,"dot",c.target===f);for(let f of t.missiles)f.alive&&h(f.mesh.position,"#ffd070",1.5);e.fillStyle="#7fffb0",e.beginPath(),e.moveTo(r,o-6),e.lineTo(r-4,o+4),e.lineTo(r+4,o+4),e.closePath(),e.fill()}};var er=i=>document.getElementById(i),Fh=class{constructor(t,e,n,s){this.settings=t,this.input=e,this.audio=n,this.ui=s,this.activeBtn=null,this.tbody=er("bind-table-body"),this.notice=er("admin-notice"),this.padStatus=er("pad-status"),er("btn-admin-back").onclick=()=>{this.cancelCapture(),s.closeAdmin()},er("btn-admin-reset").onclick=()=>{this.cancelCapture();let r=Od();for(let o of Object.keys(r))this.settings[o]=r[o];this.save(),this.render(),this.setNotice("Standardbelegung wiederhergestellt.")},this.bindSetting("opt-invert","invertPitch","checkbox"),this.bindSetting("opt-bloom","bloom","checkbox"),this.bindSetting("opt-sens","sensitivity","range"),this.bindSetting("opt-deadzone","deadzone","range"),this.bindSetting("opt-vol-master","volumeMaster","range"),this.bindSetting("opt-vol-sfx","volumeSfx","range"),this.bindSetting("opt-vol-music","volumeMusic","range"),this.render()}bindSetting(t,e,n){let s=er(t),r=er(t+"-val"),o=()=>{this.settings[e]=n==="checkbox"?s.checked:parseFloat(s.value),r&&(r.textContent=Math.round(this.settings[e]*100)+"%"),this.save()};s.addEventListener("input",o),s.addEventListener("change",o),this.syncers=this.syncers||[],this.syncers.push(()=>{n==="checkbox"?s.checked=!!this.settings[e]:s.value=this.settings[e],r&&(r.textContent=Math.round(this.settings[e]*100)+"%")})}save(){Bd(this.settings),this.audio.applyVolumes()}setNotice(t){this.notice.textContent=t}open(){this.render(),this.setNotice("Klick auf eine Belegung und dr\xFCcke dann die gew\xFCnschte Taste bzw. Gamepad-Taste/-Achse. Rechtsklick l\xF6scht eine Belegung.")}close(){this.cancelCapture()}cancelCapture(){this.input.cancelCapture(),this.activeBtn&&this.activeBtn.classList.remove("capturing"),this.activeBtn=null,this.render()}render(){for(let t of this.syncers||[])t();this.tbody.innerHTML="";for(let t of br){let e=document.createElement("tr"),n=document.createElement("td");n.textContent=t.label,e.appendChild(n);for(let o=0;o<2;o++){let a=document.createElement("td"),l=document.createElement("button");l.className="bind",l.textContent=Uo(this.settings.keys[t.id][o]),l.onclick=()=>this.captureKey(t,o,l),l.oncontextmenu=c=>{c.preventDefault(),this.settings.keys[t.id][o]=null,this.save(),this.render()},a.appendChild(l),e.appendChild(a)}let s=document.createElement("td"),r=document.createElement("button");r.className="bind pad",r.textContent=Fo(this.settings.pad[t.id]),r.onclick=()=>this.capturePad(t,r),r.oncontextmenu=o=>{o.preventDefault(),this.settings.pad[t.id]=null,this.save(),this.render()},s.appendChild(r),e.appendChild(s),this.tbody.appendChild(e)}}beginCapture(t){return this.activeBtn===t?(this.cancelCapture(),!1):(this.activeBtn&&this.cancelCapture(),this.activeBtn=t,t.classList.add("capturing"),!0)}captureKey(t,e,n){this.beginCapture(n)&&(n.textContent="Taste dr\xFCcken\u2026",this.input.startCapture("key",s=>{this.activeBtn=null;let r=null;for(let o of br){let a=this.settings.keys[o.id];for(let l=0;l<2;l++)a[l]===s&&!(o.id===t.id&&l===e)&&(a[l]=null,r=o.label)}this.settings.keys[t.id][e]=s,this.save(),this.render(),this.setNotice(`\u201E${t.label}\u201C \u2192 ${Uo(s)}`+(r?` (von \u201E${r}\u201C entfernt)`:""))}))}capturePad(t,e){if(!this.input.getPad()){this.setNotice("Kein Gamepad erkannt. Gamepad verbinden und eine Taste darauf dr\xFCcken.");return}this.beginCapture(e)&&(e.textContent="Gamepad-Taste/Achse\u2026",this.input.startCapture("pad",n=>{this.activeBtn=null;let s=null;for(let r of br){let o=this.settings.pad[r.id];r.id!==t.id&&o&&o.type===n.type&&o.index===n.index&&(o.type==="button"||o.sign===n.sign)&&(this.settings.pad[r.id]=null,s=r.label)}this.settings.pad[t.id]=n,this.save(),this.render(),this.setNotice(`\u201E${t.label}\u201C \u2192 ${Fo(n)}`+(s?` (von \u201E${s}\u201C entfernt)`:""))}))}tick(){let t=this.input.getPad();this.padStatus.textContent=t?`\u{1F3AE} Verbunden: ${t.id}`:"Kein Gamepad verbunden \u2013 Gamepad anschlie\xDFen und eine Taste dr\xFCcken."}};var mo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var jn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},IM=new $s(-1,1,1,-1,0,1),Zf=class extends oe{constructor(){super(),this.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new zt([0,2,0,0,2,0],2))}},PM=new Zf,Is=class{constructor(t){this._mesh=new It(PM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,IM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var go=class extends jn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Xe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=cs.clone(t.uniforms),this.material=new Xe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Is(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ka=class extends jn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Bh=class extends jn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Oh=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new bt);this._width=n.width,this._height=n.height,e=new en(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new go(mo),this.copyPass.material.blending=ss,this.timer=new Ia}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ka!==void 0&&(o instanceof Ka?n=!0:o instanceof Bh&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new bt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var zh=class extends jn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ne}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Y0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ne(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var xo=class i extends jn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new bt(t.x,t.y):new bt(256,256),this.clearColor=new ne(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new en(r,o,{type:yn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new en(r,o,{type:yn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new en(r,o,{type:yn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=Y0;this.highPassUniforms=cs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Xe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new bt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=cs.clone(mo.uniforms),this.blendMaterial=new Xe({uniforms:this.copyUniforms,vertexShader:mo.vertexShader,fragmentShader:mo.fragmentShader,premultipliedAlpha:!0,blending:Ke,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ne,this._oldClearAlpha=1,this._basic=new Oe,this._fsQuad=new Is(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new bt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Xe({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new bt(.5,.5)},direction:{value:new bt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Xe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};xo.BlurDirectionX=new bt(1,0);xo.BlurDirectionY=new bt(0,1);var ja={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Hh=class extends jn{constructor(){super(),this.isOutputPass=!0,this.uniforms=cs.clone(ja.uniforms),this.material=new io({name:ja.name,uniforms:this.uniforms,vertexShader:ja.vertexShader,fragmentShader:ja.fragmentShader}),this._fsQuad=new Is(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},_e.getTransfer(this._outputColorSpace)===Te&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Da?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Na?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ua?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ks?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ba?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Oa?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Fa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var kh=class extends Ws{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new ge;t.deleteAttribute("uv");let e=new Ht({side:sn}),n=new Ht,s=new Mi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new It(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new ha(t,n,6),a=new Ue;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new It(t,yo(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new It(t,yo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new It(t,yo(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new It(t,yo(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let u=new It(t,yo(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let d=new It(t,yo(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function yo(i){return new Ea({color:0,emissive:16777215,emissiveIntensity:i})}function _n(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new nn(s);return r.wrapS=r.wrapT=zn,n&&(r.colorSpace=Ae),r.anisotropy=8,r}function je(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function $f(i,t,e,n,s,r,o,a={}){let{c:l,e:c,b:h,ro:f}=i,u=a.frame||"#6a707a";l.fillStyle=u,l.fillRect(t-1,e-1,n+2,s+2);let d=l.createLinearGradient(t,e,t+n*.4,e+s);d.addColorStop(0,"#5d7088"),d.addColorStop(.35,"#18232f"),d.addColorStop(1,"#0b1118"),l.fillStyle=d,l.fillRect(t,e,n,s);let m=a.mullions||(n>=9?Math.floor(n/6):0);l.fillStyle=u;for(let g=1;g<=m;g++)l.fillRect(t+Math.round(n*g/(m+1)),e,1,s);if(a.transom&&s>=8&&l.fillRect(t,e+Math.round(s*.38),n,1),h&&(h.fillStyle="#c8c8c8",h.fillRect(t-1,e-1,n+2,s+2),h.fillStyle="#3a3a3a",h.fillRect(t,e,n,s)),f&&(f.fillStyle="#1c1c1c",f.fillRect(t,e,n,s)),r&&c){let g=o()<.72,p=.45+o()*.55,x=g?[255,196,120]:[165,205,255],y=c.createLinearGradient(t,e,t,e+s),v=M=>`rgb(${Math.floor(x[0]*p*M)},${Math.floor(x[1]*p*M)},${Math.floor(x[2]*p*M)})`;y.addColorStop(0,v(.55)),y.addColorStop(1,v(1)),c.fillStyle=y,c.fillRect(t,e,n,s),c.fillStyle="#000";for(let M=1;M<=m;M++)c.fillRect(t+Math.round(n*M/(m+1)),e,1,s);a.transom&&s>=8&&c.fillRect(t,e+Math.round(s*.38),n,1),o()<.12&&c.fillRect(t+Math.floor(o()*(n-2)),e+Math.floor(s*.35),2,s-Math.floor(s*.35))}}var Gh={};function $0(i="grey"){if(Gh[i])return Gh[i];let t=1024,e=i==="white",n=je(e?21:7),s=()=>{let p=document.createElement("canvas");return p.width=p.height=t,p},r=s(),o=s(),a=s(),l=s(),c={c:r.getContext("2d"),e:o.getContext("2d"),b:a.getContext("2d"),ro:l.getContext("2d")},{c:h,e:f,b:u,ro:d}=c;h.fillStyle=e?"#e4e6e9":"#bcbfc4",h.fillRect(0,0,t,t),f.fillStyle="#000",f.fillRect(0,0,t,t),u.fillStyle="#808080",u.fillRect(0,0,t,t),d.fillStyle="#909090",d.fillRect(0,0,t,t);let m=[32,64,64,96,128,192];for(let p=0;p<700;p++){let x=m[Math.floor(n()*m.length)],y=m[Math.floor(n()*4)]/(n()<.5?1:2),v=Math.floor(n()*(t/32))*32,M=Math.floor(n()*(t/32))*32,T=e?218+Math.floor(n()*26):176+Math.floor(n()*40);h.fillStyle=`rgb(${T},${T+1},${T+3})`,h.fillRect(v,M,x,y);let E=118+Math.floor(n()*20);u.fillStyle=`rgb(${E},${E},${E})`,u.fillRect(v,M,x,y);let _=110+Math.floor(n()*70);d.fillStyle=`rgb(${_},${_},${_})`,d.fillRect(v,M,x,y)}h.strokeStyle=e?"rgba(110,116,126,0.55)":"rgba(40,42,48,0.6)",u.strokeStyle="#3a3a3a",h.lineWidth=u.lineWidth=1;for(let p=0;p<360;p++){let x=Math.floor(n()*(t/32))*32+.5,y=Math.floor(n()*(t/32))*32+.5,v=m[Math.floor(n()*m.length)],M=m[Math.floor(n()*4)]/2;h.strokeRect(x,y,v,M),u.strokeRect(x,y,v,M)}for(let p=0;p<=t;p+=128)for(let x of[h,u])x.beginPath(),x.moveTo(p+.5,0),x.lineTo(p+.5,t),x.moveTo(0,p+.5),x.lineTo(t,p+.5),x.stroke();h.fillStyle=e?"rgba(120,126,136,0.6)":"rgba(60,62,68,0.7)",u.fillStyle="#b0b0b0";for(let p=0;p<40;p++){let x=Math.floor(n()*(t/32))*32+3,y=Math.floor(n()*t);for(let v=y;v<Math.min(t,y+120);v+=6)h.fillRect(v,x,1,1),u.fillRect(v,x,1,1)}for(let p=0;p<120;p++){let x=6+Math.floor(n()*26),y=4+Math.floor(n()*10),v=Math.floor(n()*(t-x)),M=Math.floor(n()*(t-y));if(h.fillStyle=e?"rgba(150,156,166,0.8)":"rgba(70,72,80,0.85)",h.fillRect(v,M,x,y),u.fillStyle=n()<.5?"#606060":"#a0a0a0",u.fillRect(v,M,x,y),n()<.5){h.fillStyle="rgba(20,22,26,0.6)",u.fillStyle="#505050";for(let T=M+1;T<M+y-1;T+=2)h.fillRect(v+1,T,x-2,1),u.fillRect(v+1,T,x-2,1)}}for(let p=0;p<9;p++){let x=48+p*112+Math.floor(n()*10),y=n()<.5,v=Math.floor(n()*60);for(;v<t-20;){let M=n()<.08,T=M?26:9,E=M?13:10,_=M?1+Math.floor(n()*3):4+Math.floor(n()*18),b=n()<.8;for(let w=0;w<_&&v+T<t-2;w++)$f(c,v,x,T,E,b&&n()<.82,n,{mullions:M?3:0,transom:M}),y&&$f(c,v,x+18,T,E,b&&n()<.75,n),v+=T+(M?4:6);v+=24+Math.floor(n()*140)}}let g=(p,x)=>{let y=new nn(p);return y.wrapS=y.wrapT=zn,x&&(y.colorSpace=Ae),y.anisotropy=8,y};return Gh[i]={map:g(r,!0),emissive:g(o,!0),bump:g(a,!1),rough:g(l,!1)},Gh[i]}function Vh(){return $0("grey").map}function Xh(i,t=16769184,e=.8,n="grey"){let s=$0(n);return new Ht({color:i,map:s.map,emissive:t,emissiveMap:s.emissive,emissiveIntensity:e,bumpMap:s.bump,bumpScale:1.2,roughnessMap:s.rough,metalness:.45,roughness:.9})}function LM(i,t){let[e,n]=i,[s,r]=t,o=[],a=(l,c)=>{c[0]-l[0]>.01&&c[1]-l[1]>.01&&c[2]-l[2]>.01&&o.push([l,c])};return a([e[0],e[1],e[2]],[s[0],n[1],n[2]]),a([r[0],e[1],e[2]],[n[0],n[1],n[2]]),a([s[0],e[1],e[2]],[r[0],s[1],n[2]]),a([s[0],r[1],e[2]],[r[0],n[1],n[2]]),a([s[0],s[1],e[2]],[r[0],r[1],s[2]]),a([s[0],s[1],r[2]],[r[0],r[1],n[2]]),o}function el(i,t=1){return new Oe({color:i,transparent:!0,opacity:t,blending:Ke,depthWrite:!1})}var Qa=null;function Mo(){if(Qa)return Qa;let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,0.6)"),e.addColorStop(.6,"rgba(255,255,255,0.12)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Qa=new nn(i),Qa.colorSpace=Ae,Qa}function an(i,t){let e=new Ms(new es({map:Mo(),color:i,blending:Ke,depthWrite:!1,transparent:!0}));return e.scale.set(t,t,t),e}var nr=new R,ir=new R,vo=new R,_o=new R,Jf=new R;function nl(i,t){let e=i.attributes.position,n=new Float32Array(e.count*2);for(let s=0;s<e.count;s+=3){nr.fromBufferAttribute(e,s),ir.fromBufferAttribute(e,s+1),vo.fromBufferAttribute(e,s+2),_o.subVectors(vo,ir).cross(Jf.subVectors(nr,ir));let r=Math.abs(_o.x),o=Math.abs(_o.y),a=Math.abs(_o.z);for(let l=0;l<3;l++){let c=l===0?nr:l===1?ir:vo,h,f;o>=r&&o>=a?(h=c.x,f=c.z):r>=a?(h=c.z,f=c.y):(h=c.x,f=c.y),n[(s+l)*2]=h/t,n[(s+l)*2+1]=f/t}}i.setAttribute("uv",new Re(n,2))}function Ps(i,{capStart:t=!0,capEnd:e=!0,unit:n=0}={}){let s=[],r=i.map(f=>{let u=0,d=0;for(let m of f.pts)u+=m[0],d+=m[1];return new R(u/f.pts.length,d/f.pts.length,f.z)}),o=(f,u,d,m)=>{nr.set(...f),ir.set(...u),vo.set(...d),_o.subVectors(ir,nr).cross(Jf.subVectors(vo,nr));let g=Jf.copy(nr).add(ir).add(vo).multiplyScalar(1/3).sub(m);_o.dot(g)<0?s.push(...f,...d,...u):s.push(...f,...u,...d)},a=(f,u)=>{let d=i[f],m=d.pts[(u+d.pts.length)%d.pts.length];return[m[0],m[1],d.z]};for(let f=0;f<i.length-1;f++){let u=i[f].pts.length,d=r[f].clone().lerp(r[f+1],.5);for(let m=0;m<u;m++){let g=a(f,m),p=a(f,m+1),x=a(f+1,m+1),y=a(f+1,m),v=(g[2]+x[2])/2,M=i[f+1].z===i[f].z?.5:(v-i[f].z)/(i[f+1].z-i[f].z),T=r[f].clone().lerp(r[f+1],M);o(g,p,x,T),o(g,x,y,T)}}let l=(f,u)=>{let d=i[f].pts.length,m=r[f],g=m.clone().addScaledVector(new R(0,0,1),-u*10);for(let p=0;p<d;p++)o([m.x,m.y,m.z],a(f,p),a(f,p+1),g)},c=Math.sign(i[i.length-1].z-i[0].z)||1;t&&l(0,-c),e&&l(i.length-1,c);let h=new oe;return h.setAttribute("position",new zt(s,3)),h.computeVertexNormals(),n&&nl(h,n),h}var qh=48;function Wh(i,t){let e=-Math.PI/2+t*Math.PI*2,n=Math.cos(e),s=Math.sin(e),r=2/i.n,o=(i.top+i.bot)/2,a=(i.top-i.bot)/2;return[Math.sign(n)*Math.abs(n)**r*i.hw,o+Math.sign(s)*Math.abs(s)**r*a]}function tl(i,t){if(t<=i[0].z)return i[0];for(let e=0;e<i.length-1;e++){let n=i[e],s=i[e+1];if(t<=s.z){let r=(t-n.z)/(s.z-n.z),o=a=>n[a]+(s[a]-n[a])*r;return{z:t,hw:o("hw"),top:o("top"),bot:o("bot"),n:o("n")}}}return i[i.length-1]}function DM(i,t){let e=(i.top+i.bot)/2,n=(i.top-i.bot)/2,s=Math.min(1,Math.abs((t-e)/n));return i.hw*Math.pow(1-Math.pow(s,i.n),1/i.n)}function J0(i,{capStart:t=!0,capEnd:e=!0,vUnit:n=100}={}){let s=[],r=[],o=[],a=qh;for(let f of i)for(let u=0;u<=a;u++){let[d,m]=Wh(f,u/a);s.push(d,m,f.z),r.push(u/a,f.z/n)}let l=a+1;for(let f=0;f<i.length-1;f++)for(let u=0;u<a;u++){let d=f*l+u,m=d+1,g=d+l,p=g+1;o.push(d,m,g,m,p,g)}let c=(f,u)=>{let d=i[f],m=s.length/3;s.push(0,(d.top+d.bot)/2,d.z),r.push(.5,.5);for(let g=0;g<=a;g++){let[p,x]=Wh(d,g/a);s.push(p,x,d.z),r.push(p/200+.5,x/200+.5)}for(let g=0;g<a;g++)u?o.push(m,m+2+g,m+1+g):o.push(m,m+1+g,m+2+g)};t&&c(0,!0),e&&c(i.length-1,!1);let h=new oe;return h.setAttribute("position",new zt(s,3)),h.setAttribute("uv",new zt(r,2)),h.setIndex(o),h.computeVertexNormals(),h}function K0(i,t,e,n=null){let s=i[0].z,r=i[i.length-1].z;for(let o=s;o<r-.01;o+=t){let a=Math.min(r,o+t),l=tl(i,o),c=tl(i,a),h={hw:Math.min(l.hw,c.hw),top:Math.min(l.top,c.top),bot:Math.max(l.bot,c.bot),n:Math.min(l.n,c.n)},f=(h.top+h.bot)/2,u=(h.top-h.bot)/2;for(let d of[.25,.55,.92]){let m=u*d,g=DM(h,f+m)*.97,p=[[-g,f-m,o],[g,f+m,a]];if(n){let x=[n[0].map((y,v)=>Math.max(y,p[0][v])),n[1].map((y,v)=>Math.min(y,p[1][v]))];if(x[1][0]-x[0][0]>0&&x[1][1]-x[0][1]>0)for(let[y,v]of LM(p,x))e(y,v);else e(p[0],p[1])}else e(p[0],p[1])}}}function j0(i,t,{pw:e=64,ph:n=48,frame:s="#6a707a",litProb:r=.85,seed:o=3,tint:a=null}={}){let l=i*e,c=t*n,h=je(o),f=()=>{let x=document.createElement("canvas");return x.width=l,x.height=c,x},u=f(),d=f(),m={c:u.getContext("2d"),e:d.getContext("2d")};m.c.fillStyle=s,m.c.fillRect(0,0,l,c),m.e.fillStyle="#000",m.e.fillRect(0,0,l,c);let g=Math.max(3,Math.round(e*.08));for(let x=0;x<t;x++)for(let y=0;y<i;y++)$f(m,y*e+g,x*n+g,e-2*g,n-2*g,h()<r,h,{frame:s,mullions:1,transom:!0});a&&(m.e.globalCompositeOperation="multiply",m.e.fillStyle=a,m.e.fillRect(0,0,l,c));let p=x=>{let y=new nn(x);return y.colorSpace=Ae,y.anisotropy=8,y};return{map:p(u),emissive:p(d)}}function Q0(){let i=new ve,t=new Ht({color:4865088,metalness:.8,roughness:.4}),e=new It(new pe(4,5,3,10),t);e.position.y=1.5,i.add(e);let n=new ve;n.position.y=4.5;let s=new It(new Ce(3.2,12,8,0,Math.PI*2,0,Math.PI/2),t);n.add(s);let r=new ve;r.position.y=1.2;let o=new Ht({color:2236450,metalness:.9,roughness:.3});for(let l of[-1.1,1.1]){let c=new It(new pe(.4,.5,7,6),o);c.rotation.x=Math.PI/2,c.position.set(l,0,-3.5),r.add(c)}let a=new It(new Ce(.7,8,6),new Ht({color:2228224,emissive:16719888,emissiveIntensity:2}));return a.position.set(0,.8,-1.5),n.add(a),n.add(r),i.add(n),i.userData.head=n,i.userData.barrels=r,i}function tm(){let i=new ve,t=new It(new pe(.18,.18,1.6,6),new Ht({color:14540253,metalness:.5,roughness:.4}));t.rotation.x=Math.PI/2,i.add(t);let e=new It(new vi(.18,.5,6),new Ht({color:16734746,emissive:4198400}));e.rotation.x=-Math.PI/2,e.position.z=-1.05,i.add(e);let n=an(16755268,2.4);return n.position.z=1.1,i.add(n),i}var hi=new R(0,.85,-.45);function NM(){let i=je(42),t=256,e=512,n=()=>{let f=document.createElement("canvas");return f.width=t,f.height=e,f},s=n(),r=n(),o=s.getContext("2d"),a=r.getContext("2d");o.fillStyle="#2a2e34",o.fillRect(0,0,t,e),a.fillStyle="#000",a.fillRect(0,0,t,e),o.strokeStyle="#15181c";for(let f=0;f<e;f+=64)o.strokeRect(4.5,f+4.5,t-9,56);let l=["#ff5030","#40ff80","#ffd040","#40c0ff","#ffffff"];for(let f=12;f<e-12;f+=64)for(let u=0;u<10;u++){let d=14+u%5*46,m=f+(u<5?6:30);if(o.fillStyle="#4a5058",o.fillRect(d,m,30,16),o.fillStyle="#111",o.fillRect(d+3,m+3,24,10),i()<.6){let g=l[Math.floor(i()*l.length)];a.fillStyle=g,a.fillRect(d+4,m+4,22,8),o.fillStyle=g,o.fillRect(d+4,m+4,22,8)}}let c=new nn(s),h=new nn(r);return c.colorSpace=h.colorSpace=Ae,{map:c,emissive:h}}function em(){let i=new ve,t=Math.tan(Bi.degToRad(37)),e=t*16/9,n=(q,Y,G)=>new R(hi.x+(q-.5)*2*e*G,hi.y+(.5-Y)*2*t*G,hi.z-G),s=_n(64,512,(q,Y,G)=>{q.fillStyle="#808080",q.fillRect(0,0,Y,G);for(let gt=0;gt<G;gt+=8)gt%256>64||(q.fillStyle="#9a9a9a",q.fillRect(0,gt,Y,4),q.fillStyle="#5a5a5a",q.fillRect(0,gt+4,Y,2));q.fillStyle="#5a5a5a",q.fillRect(Y/2-2,0,4,G)},!1),r=new Ht({color:6975608,metalness:.45,roughness:.58,bumpMap:s,bumpScale:.6}),o=new Ht({color:3949129,metalness:.45,roughness:.6,bumpMap:s,bumpScale:.5}),a=new Ht({color:2895926,metalness:.35,roughness:.62}),l=new Ht({color:5660006,metalness:.35,roughness:.58}),c=new Ht({color:1842979,metalness:.3,roughness:.7}),h=new Ht({color:10133930,metalness:.8,roughness:.3}),f=_n(64,256,(q,Y,G)=>{for(let gt=0;gt<G;gt+=8)q.fillStyle="#9a9a9a",q.fillRect(0,gt,Y,5),q.fillStyle="#3a3a3a",q.fillRect(0,gt+5,Y,3)},!1);f.wrapS=f.wrapT=zn;let u=new Ht({color:2895926,metalness:.5,roughness:.45,bumpMap:f,bumpScale:1.2}),d=new Ht({color:4870232,metalness:.6,roughness:.55,map:Vh(),side:Fe}),m=new Ht({color:2303788,metalness:.5,roughness:.55,side:Fe}),g=new Ht({color:2764597,metalness:.6,roughness:.45}),p=NM(),x=new Ht({color:16777215,map:p.map,emissive:16777215,emissiveMap:p.emissive,emissiveIntensity:1.3,metalness:.3,roughness:.6,side:Fe}),y=q=>new Ht({color:1118481,emissive:q,emissiveIntensity:2.2}),v=[y(16724e3),y(16748576),y(3211120),y(16764992)],M=new Ht({color:4867384,metalness:.05,roughness:.85}),T=new Ht({color:2368031,metalness:.2,roughness:.6}),E=new Ht({color:5722943,metalness:.05,roughness:.95}),_=(q,Y,G=Y*.8,gt=r,Nt=48)=>{let yt=new bs(q.map(([pn,ni,Xn])=>n(pn,ni,Xn))),Ut=[[-1,-.6],[-.7,-1],[.7,-1],[1,-.6],[1,.6],[.7,1],[-.7,1],[-1,.6]],Xt=[],At=[],$t=[],ue=yt.getLength(),De=new R,Pe=new R,fe=new R,Cn=new R;for(let pn=0;pn<=Nt;pn++){let ni=pn/Nt;yt.getPointAt(ni,Cn),yt.getTangentAt(ni,De),Pe.subVectors(Cn,hi).normalize(),fe.crossVectors(De,Pe).normalize(),Pe.crossVectors(fe,De).normalize();for(let Xn=0;Xn<=Ut.length;Xn++){let[mi,Ii]=Ut[Xn%Ut.length];Xt.push(Cn.x+fe.x*mi*Y+Pe.x*Ii*G,Cn.y+fe.y*mi*Y+Pe.y*Ii*G,Cn.z+fe.z*mi*Y+Pe.z*Ii*G),At.push(Xn/Ut.length,ni*ue*.9)}}let Wn=Ut.length+1;for(let pn=0;pn<Nt;pn++)for(let ni=0;ni<Ut.length;ni++){let Xn=pn*Wn+ni,mi=Xn+1,Ii=Xn+Wn,Sl=Ii+1;$t.push(Xn,Ii,mi,mi,Ii,Sl)}let On=new oe;On.setAttribute("position",new zt(Xt,3)),On.setAttribute("uv",new zt(At,2)),On.setIndex($t),On.computeVertexNormals();let ln=new It(On,gt.isMeshStandardMaterial&&gt.bumpMap?new Ht().copy(gt):gt);return ln.material.side=Fe,ln.userData.curve=yt,i.add(ln),ln},b=new pe(1,1,1,8).rotateX(Math.PI/2),w=(q,Y,G=Y*.8,gt=8)=>{let Nt=_(q,Y,G,a);_(q,Y*.74,G*1.2,l),_(q,Y*.12,G*1.32,c);let yt=Nt.userData.curve,Ut=new R,Xt=new R,At=new R,$t=new R;for(let ue=1;ue<gt;ue++){let De=ue/gt;yt.getPointAt(De,$t),yt.getTangentAt(De,Ut),At.subVectors(hi,$t).normalize(),Xt.crossVectors(Ut,At).normalize();for(let Pe of[-1,1]){let fe=new It(b,h);fe.scale.set(Y*.09,Y*.09,Y*.12),fe.position.copy($t).addScaledVector(Xt,Pe*Y*.78).addScaledVector(At,G*.92),fe.lookAt(hi),i.add(fe)}}return Nt},A=(q,Y,G,gt)=>_(q.map(([Nt,yt,Ut])=>[Nt+Y,yt+G,Ut*.985]),gt,gt,u,40);w([[.232,.7,.76],[.24,.52,.78],[.265,.38,.8],[.3,.29,.82],[.4,.25,.85],[.5,.242,.86],[.6,.25,.85],[.7,.29,.82],[.735,.38,.8],[.76,.52,.78],[.768,.7,.76]],.044,.04,14),w([[.352,.67,.84],[.354,.45,.86],[.37,.35,.88],[.42,.29,.9],[.5,.278,.9],[.58,.29,.9],[.63,.35,.88],[.646,.45,.86],[.648,.67,.84]],.026,.026,12);for(let q of[-1,1]){let Y=gt=>q<0?gt:1-gt,G=[[Y(.3),.295,.82],[Y(.24),.16,.8],[Y(.14),0,.74],[Y(.02),-.2,.64],[Y(-.05),-.5,.5]];w(G,.05,.045,8),A(G,-q*.03,-.012,.014),A(G,-q*.045,-.004,.009),w([[Y(.232),.7,.74],[Y(.16),.72,.66],[Y(.08),.76,.56],[Y(0),.8,.46],[Y(-.15),.88,.34]],.036,.034,6)}w([[.02,-.2,.64],[.25,-.12,.74],[.5,-.1,.76],[.75,-.12,.74],[.98,-.2,.64]],.036,.035,10),A([[.1,-.17,.68],[.3,-.11,.74],[.5,-.095,.76],[.7,-.11,.74],[.9,-.17,.68]],0,.035,.011);let F=_n(256,512,(q,Y,G)=>{q.fillStyle="#464c53",q.fillRect(0,0,Y,G),q.fillStyle="#545b63",q.fillRect(Y*.3,0,Y*.4,G),q.strokeStyle="#2c3036",q.lineWidth=3;for(let gt of[90,200,330,440])q.beginPath(),q.moveTo(0,gt),q.lineTo(Y,gt),q.stroke();for(let gt of[Y*.3,Y*.7])q.beginPath(),q.moveTo(gt,0),q.lineTo(gt,G),q.stroke();q.fillStyle="#c86a2a",q.fillRect(Y*.36,18,Y*.12,40),q.fillStyle="#3f7fb8",q.fillRect(Y*.52,18,Y*.12,40),q.fillStyle="#2a2e33";for(let gt=0;gt<14;gt++)q.fillRect(20+gt*53%200,110+gt*26,14,6)});F.anisotropy=4;let B=new Ht({color:16777215,map:F,metalness:.45,roughness:.55}),Q=new Ht({color:4212044,metalness:.45,roughness:.6}),H=(q,Y,G,gt,Nt,yt=[0,1,1,1,1,0,0,0])=>{let Ut=[q,Y,G,gt].map(([$t,ue,De])=>n($t,ue,De)),Xt=new oe;Xt.setAttribute("position",new zt(Ut.flatMap($t=>[$t.x,$t.y,$t.z]),3)),Xt.setAttribute("uv",new zt(yt,2)),Xt.setIndex([0,1,2,0,2,3]),Xt.computeVertexNormals();let At=new It(Xt,Nt);return At.material.side=Fe,i.add(At),At},$=.64,tt=2.6;H([.432,.664,$],[.568,.664,$],[.532,.583,tt],[.468,.583,tt],B),H([.432,.664,$],[.468,.583,tt],[.452,.596,tt],[.405,.69,$],Q),H([.568,.664,$],[.532,.583,tt],[.548,.596,tt],[.595,.69,$],Q),H([.468,.583,tt],[.532,.583,tt],[.548,.596,tt],[.452,.596,tt],Q);let et=new Ht({color:10467536,metalness:1,roughness:.05,transparent:!0,opacity:.07,depthWrite:!1,side:Fe}),ft=new It(new Ce(.9,32,16,Math.PI*.12,Math.PI*1.76,0,Math.PI*.62),et);ft.position.copy(hi),ft.renderOrder=5,i.add(ft);let j=(q,Y)=>{let G=q.map(([At,$t,ue])=>n(At,$t,ue)),gt=G.reduce((At,$t)=>At.add($t),new R).multiplyScalar(1/G.length),Nt=[];for(let At=0;At<G.length;At++){let $t=G[At],ue=G[(At+1)%G.length];Nt.push(gt.x,gt.y,gt.z,$t.x,$t.y,$t.z,ue.x,ue.y,ue.z)}let yt=new oe;yt.setAttribute("position",new zt(Nt,3));let Ut=[];for(let At=0;At<Nt.length;At+=3)Ut.push(Nt[At]*4,Nt[At+1]*4);yt.setAttribute("uv",new zt(Ut,2)),yt.computeVertexNormals();let Xt=new It(yt,Y);return i.add(Xt),Xt},pt=(q,Y,G,gt,Nt,yt,Ut)=>{let Xt=new It(new ge(gt,Nt,yt),Ut);return Xt.position.copy(n(q,Y,G)),Xt.lookAt(hi),i.add(Xt),Xt},vt=new Ht({color:1974822,metalness:.4,roughness:.7,map:Vh(),side:Fe}),Bt=(q,Y)=>{let G=new It(new ge(Y[0]-q[0],Y[1]-q[1],Y[2]-q[2]),vt);G.position.set((q[0]+Y[0])/2,(q[1]+Y[1])/2,(q[2]+Y[2])/2),i.add(G)};Bt([-.56,.3,-1.12],[.56,.33,.48]),Bt([-.58,.3,-1.12],[-.55,.62,.48]),Bt([.55,.3,-1.12],[.58,.62,.48]),Bt([-.58,.3,-1.14],[.58,.6,-1.11]),Bt([-.58,.3,.46],[.58,1.1,.49]),i.userData.clipBox={min:new R(-.55,.33,-1.11),max:new R(.55,3,.46)};let kt=.58;j([[.3,.668,kt],[.7,.668,kt],[.745,.73,kt-.02],[.75,.86,kt-.03],[.25,.86,kt-.03],[.255,.73,kt-.02]],d),j([[.25,.86,kt-.03],[.75,.86,kt-.03],[.75,1.1,.68],[.25,1.1,.68]],m);let O=pt(.5,.95,.5,.075,.16,.04,d);O.rotateX(-.5);let mt=new It(new Jn(.075,.11),x);mt.position.z=.021,O.add(mt);let wt=pt(.5,.676,kt-.04,.27,.022,.08,m);for(let q=0;q<7;q++){let Y=new It(new ge(.014,.008,.006),v[[0,1,0,3,0,1,0][q]]);Y.position.set(-.045+q*.015,0,.041),wt.add(Y)}for(let q of[.36,.64]){let Y=pt(q,.676,kt-.03,.06,.014,.05,g);for(let G=0;G<4;G++){let gt=new It(new ge(.05,.0015,.002),m);gt.position.set(0,-.004+G*.003,.026),Y.add(gt)}}let Pt=[],Tt=(q,Y,G,gt,Nt,yt,Ut)=>{let Xt=new ve;Xt.position.copy(n(q,Y,kt-.02)),Xt.lookAt(hi),Xt.rotateY(Ut),i.add(Xt);let At=new It(new ge(G+.03,gt+.03,.02),g);Xt.add(At);let $t=document.createElement("canvas");$t.width=Nt,$t.height=yt;let ue=new nn($t);ue.colorSpace=Ae;let De=new It(new Jn(G,gt),new Oe({map:ue,toneMapped:!1}));De.position.z=.0105,Xt.add(De);for(let Pe of[-1,1])for(let fe=0;fe<4;fe++){let Cn=new It(new ge(.007,.007,.004),fe<2?v[2]:v[Pe<0?0:2]);Cn.position.set(Pe*(G/2+.009),gt/2-.012-fe*.013,.011),Xt.add(Cn)}for(let Pe=0;Pe<5;Pe++){let fe=new It(new ge(.012,.006,.004),g);fe.position.set(-G/2+.02+Pe*(G-.04)/4,-gt/2-.009,.012),Xt.add(fe)}return Pt.push({cv:$t,ctx:$t.getContext("2d"),tex:ue}),Xt};Tt(.392,.752,.11,.075,256,176,.25),Tt(.5,.758,.125,.09,256,184,0),Tt(.608,.752,.11,.075,256,176,-.25);let Wt=pt(.5,.835,kt-.03,.05,.012,.01,g),ie=new It(new Jn(.044,.008),v[2]);ie.position.z=.0055,Wt.add(ie);for(let q of[.455,.545]){let Y=pt(q,.835,kt-.035,.016,.016,.012,g);Y.geometry=new pe(.009,.01,.012,14).rotateX(Math.PI/2)}for(let q of[.3,.7]){let Y=pt(q,.76,kt-.03,.05,.08,.006,x)}for(let q of[-1,1]){let Y=Nt=>q<0?Nt:1-Nt;j([[Y(.255),.73,kt-.02],[Y(.25),.86,kt-.03],[Y(.2),.98,.42],[Y(.05),1.05,.3],[Y(0),.9,.32],[Y(.12),.78,.46]],d),pt(Y(.225),.86,.47,.07,.05,.005,x).rotateX(-.6);let gt=q<0?[0,2,3,1]:[2,0,3,0];for(let Nt=0;Nt<4;Nt++)pt(Y(.2+Nt%2*.035),.92+Math.floor(Nt/2)*.035,.4,.016,.012,.008,v[gt[Nt]]).rotateX(-.6)}let Ot=new ve;Ot.position.copy(n(.16,.95,.36)),Ot.lookAt(hi),i.add(Ot);let ee=new It(new pe(.032,.036,.012,24),o);ee.rotation.x=Math.PI/2,Ot.add(ee);let Jt=new It(new Ve(.028,24),new Ht({color:1052688,emissive:16777215,emissiveIntensity:.8,emissiveMap:UM()}));Jt.position.z=.007,Ot.add(Jt);let it=new It(new ge(.0025,.024,.001),v[1]);it.geometry.translate(0,.01,0),it.position.z=.008,Ot.add(it);let Lt=new Ht({color:5919814,metalness:.05,roughness:.8}),Dt=1.2,I=new ve;I.position.copy(n(.335,.97,.42)),i.add(I);let D=new It(new ge(.07,.03,.14),o);I.add(D);let U=new It(new ge(.012,.004,.11),m);U.position.y=.016,I.add(U);let X=new ve;I.add(X);let V=new It(new pe(.008,.01,.05,8),r);V.position.y=.025,X.add(V);let W=new It(new gn(.02,.06,4,12),T);W.position.y=.09,X.add(W);let k=new It(new pe(.024,.022,.016,16),v[0]);k.position.y=.135,X.add(k);let L=Z0(M,T,E,Lt);L.scale.set(-Dt,Dt,Dt),L.position.y=.088,L.rotation.y=-.25,X.add(L);let ct=new ve;ct.position.copy(n(.68,1.02,.46)),i.add(ct);let st=new It(new pe(.025,.045,.05,12),T);ct.add(st);let _t=new ve;ct.add(_t);let rt=new It(new pe(.009,.011,.1,8),r);rt.position.y=.05,_t.add(rt);let Et=new It(new gn(.019,.075,4,12),o);Et.position.y=.13,_t.add(Et);let St=new It(new gn(.024,.024,4,12),o);St.rotation.x=Math.PI/2,St.position.set(0,.19,-.01),_t.add(St);for(let[q,Y,G,gt]of[[-.012,.207,-.026,0],[.012,.207,-.022,1],[0,.214,.004,1]]){let Nt=new It(new pe(.0065,.0065,.008,10),gt===0?v[0]:g);Nt.position.set(q,Y,G),_t.add(Nt)}let qt=new It(new ge(.012,.02,.012),v[0]);qt.position.set(0,.165,-.026),_t.add(qt);let P=Z0(M,T,E,Lt);P.scale.setScalar(Dt),P.position.y=.125,P.rotation.y=.2,_t.add(P);let S=new Ht({color:4078639,metalness:0,roughness:.95}),N=new Ht({color:2894626,metalness:0,roughness:.95}),K=new Ce(1,18,12);for(let q of[.415,.585]){let Y=n(q,.965,.46),G=new R(Y.x*.85,Y.y-.1,hi.z+.15),gt=new R().subVectors(Y,G),Nt=gt.length(),yt=new It(new gn(.064,Nt,6,16),S);yt.quaternion.setFromUnitVectors(new R(0,1,0),gt.normalize()),yt.position.copy(G).addScaledVector(gt,Nt*.5),i.add(yt);let Ut=new It(K,N);Ut.scale.set(.058,.03,.05),Ut.position.copy(Y).add(new R(0,.055,.01)),i.add(Ut);for(let De=0;De<3;De++){let Pe=new It(new xn(.065,.006,6,18,Math.PI),N);Pe.quaternion.copy(yt.quaternion),Pe.rotateX(Math.PI/2),Pe.position.copy(G).addScaledVector(gt,Nt*(.55+De*.1)),i.add(Pe)}let Xt=n(q+(q<.5?.02:-.02),1.15,.75),At=new R().subVectors(Xt,Y),$t=At.length(),ue=new It(new gn(.06,$t,6,14),S);ue.quaternion.setFromUnitVectors(new R(0,1,0),At.normalize()),ue.position.copy(Y).addScaledVector(At,$t*.5),i.add(ue)}let J=new Mi(10471679,.6,2.2,1.5);J.position.set(0,1,-.2),i.userData.light=J;let xt="#5fe8ff",Mt="#1f6a7a",nt=(q,Y,G,gt)=>{let Nt=q.createRadialGradient(Y/2,G/2,10,Y/2,G/2,Y*.7);Nt.addColorStop(0,"#062a30"),Nt.addColorStop(1,"#021014"),q.fillStyle=Nt,q.fillRect(0,0,Y,G),q.strokeStyle=Mt,q.lineWidth=2,q.strokeRect(3,3,Y-6,G-6),q.lineWidth=1,q.fillStyle=xt,q.font="bold 12px monospace",q.fillText(gt,9,17)},ht=(q,Y,G,gt,Nt,yt,Ut)=>{q.fillStyle=xt,q.font="bold 12px monospace",q.fillText(Nt,Y,G-3),q.fillText(String(Math.round(yt*100)).padStart(3," ")+"%",Y+gt-36,G-3),q.strokeStyle=Mt,q.strokeRect(Y+.5,G+.5,gt,9),q.fillStyle=Ut,q.fillRect(Y+2,G+2,Math.max(0,(gt-3)*Math.min(1,yt)),6)},Rt=(q,Y,G,gt)=>{q.strokeStyle=Mt;for(let Nt of[1,.66,.33])q.beginPath(),q.arc(Y,G,gt*Nt,0,Math.PI*2),q.stroke();q.beginPath(),q.moveTo(Y-gt,G),q.lineTo(Y+gt,G),q.moveTo(Y,G-gt),q.lineTo(Y,G+gt),q.stroke()},z=new We,ut=new R,lt=new R;return i.userData.update=(q,Y)=>{let G=Pt[0].ctx;nt(G,256,176,"ZIEL"),Rt(G,128,88,60),z.copy(Y.quat).invert();let gt=Y.target;if(gt&&gt.alive){ut.copy(gt.getWorldPos(lt)).sub(Y.pos);let fe=ut.length();ut.applyQuaternion(z).normalize();let Cn=Math.acos(Bi.clamp(-ut.z,-1,1))/Math.PI,Wn=Math.hypot(ut.x,ut.y)||1,On=128+ut.x/Wn*Cn*60,ln=88-ut.y/Wn*Cn*60;G.strokeStyle="#ff5040",G.lineWidth=2,G.strokeRect(On-7,ln-7,14,14),G.lineWidth=1,G.fillStyle="#ff8060",G.font="bold 12px monospace",G.fillText(gt.name.slice(0,26),9,166),G.fillText(Math.round(fe)+" m",190,17),G.strokeStyle="#7f3f30",G.strokeRect(150.5,158.5,96,7),G.fillStyle="#ff6040",G.fillRect(152,160,93*Math.max(0,gt.hp/gt.maxHp),4)}else G.fillStyle=Mt,G.font="bold 12px monospace",G.fillText("KEIN ZIEL",9,166);Pt[0].tex.needsUpdate=!0,G=Pt[1].ctx,nt(G,256,184,"RADAR");let Nt=128,yt=96,Ut=66,Xt=4500,At=G.createRadialGradient(Nt,yt,5,Nt,yt,Ut);At.addColorStop(0,"rgba(60,220,255,0.25)"),At.addColorStop(1,"rgba(60,220,255,0.05)"),G.fillStyle=At,G.beginPath(),G.arc(Nt,yt,Ut,0,Math.PI*2),G.fill(),G.strokeStyle="#2fb8d0",G.beginPath(),G.arc(Nt,yt,Ut,0,Math.PI*2),G.stroke(),G.strokeStyle="rgba(80,210,240,0.45)";for(let fe of[.35,.7])G.beginPath(),G.ellipse(Nt,yt,Ut,Ut*fe,0,0,Math.PI*2),G.stroke(),G.beginPath(),G.ellipse(Nt,yt,Ut*fe,Ut,0,0,Math.PI*2),G.stroke();G.beginPath(),G.moveTo(Nt-Ut,yt),G.lineTo(Nt+Ut,yt),G.moveTo(Nt,yt-Ut),G.lineTo(Nt,yt+Ut),G.stroke();let $t=(fe,Cn,Wn)=>{ut.subVectors(fe,Y.pos).applyQuaternion(z);let On=ut.x/Xt,ln=ut.z/Xt,pn=Math.hypot(On,ln);pn>1&&(On/=pn,ln/=pn),G.fillStyle=Cn,G.fillRect(Nt+On*Ut-Wn/2,yt+ln*Ut*.7-Wn/2-ut.y/Xt*Ut*.3,Wn,Wn)};$t(q.carrier.center,"#4ab0ff",6),q.station&&$t(q.station.center,"#9fe8ff",6);for(let fe of q.cruisers)fe.alive&&$t(fe.center,"#ff4030",7);for(let fe of q.fighters)fe.alive&&$t(fe.pos,"#ff7060",3);for(let fe of q.wingmen)fe.alive&&$t(fe.pos,"#7fffb0",3);G.fillStyle="#ffffff",G.fillRect(Nt-2,yt-2,4,4);let ue=Y.atmoAlt??0;G.fillStyle=ue<0?"#ff5040":ue<1900?"#ffc040":xt,G.font="bold 12px monospace",G.fillText("ATM "+(ue<0?"EINTRITT":"+"+Math.round(ue)+" m"),140,17),G.fillStyle=xt,G.fillText("TEMPO "+Math.round(Y.speed)+" m/s",9,178),Pt[1].tex.needsUpdate=!0,G=Pt[2].ctx,nt(G,256,176,"SYSTEME"),ht(G,10,36,236,"SCHILD",Y.shield/100,"#4ab0ff"),ht(G,10,64,236,"RUMPF",Y.hull/100,Y.hull<30?"#ff4030":"#5ae08a"),ht(G,10,92,236,"BOOST",Y.boost/100,"#ffc040"),ht(G,10,120,236,"SCHUB",Y.throttle,"#7fe8c0"),G.strokeStyle="#6aff9a",G.strokeRect(10+236*.35,119,236*.3,12),G.font="bold 12px monospace",G.fillStyle=Y.overheated?"#ff5040":xt,G.fillText(Y.overheated?"LASER \xDCBERHITZT":"LASER "+Math.round(Y.heat)+"\xB0",10,152);for(let fe=0;fe<10;fe++)G.fillStyle=fe<Y.missiles?"#ffb040":"#1f3a40",G.fillRect(130+fe*11,142,8,12);let De=q.wingmen.filter(fe=>fe.alive).length;G.fillStyle="#7fffb0",G.fillText("STAFFEL "+De+"/4",10,170),Pt[2].tex.needsUpdate=!0,X.rotation.x=-.35+Y.throttle*.7;let Pe=Y.input||{pitch:0,roll:0,yaw:0};_t.rotation.x=Bi.clamp(-Pe.pitch,-1,1)*.25,_t.rotation.z=Bi.clamp(-Pe.roll-Pe.yaw*.5,-1,1)*.25,it.rotation.z=2.2-Y.speed/175*4.4},i.userData.eye=hi.clone(),i.userData.fov=74,i}function UM(){return _n(128,128,(i,t)=>{i.fillStyle="#000",i.fillRect(0,0,t,t),i.strokeStyle="#ffb060",i.lineWidth=3;for(let e=0;e<=10;e++){let n=Math.PI*.75+e/10*Math.PI*1.5;i.beginPath(),i.moveTo(64+Math.cos(n)*48,64+Math.sin(n)*48),i.lineTo(64+Math.cos(n)*58,64+Math.sin(n)*58),i.stroke()}i.fillStyle="#ff6030",i.font="bold 16px monospace",i.fillText("2000",44,98)})}function Z0(i,t,e,n){let s=new ve,r=new It(new Ce(1,16,12),i);r.scale.set(.026,.043,.03),r.position.set(.026,-.004,.02),s.add(r);let o=new It(new ge(.012,.06,.036),t);o.position.set(.045,-.002,.024),o.rotation.y=-.6,s.add(o);for(let g=0;g<4;g++){let p=.03-g*.02,x=.03-(g===3?.002:0),y=new It(new xn(x,.0105,8,16,Math.PI*1.05),g%2?i:t);y.rotation.set(Math.PI/2,0,0),y.rotation.order="YXZ",y.rotation.y=Math.PI*.95,y.position.y=p,s.add(y);let v=new It(new Ce(.0118,10,8),t);v.position.set(.026,p,-.016),s.add(v);let M=new It(new Ce(.0098,10,8),n);M.position.set(x*Math.cos(-Math.PI*.95),p,x*Math.sin(-Math.PI*.95)),s.add(M)}let a=new It(new gn(.009,.05,4,8),t);a.position.set(.034,0,-.02),s.add(a);for(let g=0;g<4;g++){let p=new It(new ge(.008,.012,.016),i);p.position.set(.006,.03-g*.02,-.031),p.rotation.y=.5,s.add(p)}let l=new It(new gn(.011,.035,4,10),i);l.position.set(-.004,.055,.016),l.rotation.set(.5,0,1),s.add(l);let c=new R(.35,-.5,1).normalize(),h=new R(0,1,0),f=new R(.024,-.035,.04),u=new It(new pe(.036,.034,.06,14),t);u.quaternion.setFromUnitVectors(h,c),u.position.copy(f).addScaledVector(c,.035),s.add(u);let d=new It(new xn(.036,.005,6,18),n);d.quaternion.setFromUnitVectors(new R(0,0,1),c),d.position.copy(f).addScaledVector(c,.02),s.add(d);let m=new It(new gn(.043,.28,6,14),e);return m.quaternion.setFromUnitVectors(h,c),m.position.copy(f).addScaledVector(c,.21),s.add(m),s}function He(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new oe;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=nm(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let g=0;g<o[h].length;++g)d.push(o[h][g][u]);let m=nm(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function nm(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Re(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let m=0;m<e;m++){let g=h.getComponent(u,m);a.setComponent(u+f,m,g)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function Kf(i,t){let e=-Math.PI/2+t*Math.PI*2,n=Math.cos(e),s=Math.sin(e),r=2/(s<0&&i.nb||i.n),o=(i.top+i.bot)/2,a=(i.top-i.bot)/2;return[Math.sign(n)*Math.abs(n)**r*i.hw,o+Math.sign(s)*Math.abs(s)**r*a]}function Hi(i,t){if(t<=i[0].z)return i[0];for(let e=0;e<i.length-1;e++){let n=i[e],s=i[e+1];if(t<=s.z){let r=(t-n.z)/(s.z-n.z),o=a=>(n[a]||n.n)+((s[a]||s.n)-(n[a]||n.n))*r;return{z:t,hw:o("hw"),top:o("top"),bot:o("bot"),n:o("n"),nb:o("nb")}}}return i[i.length-1]}function sl(i,t){let e=(i.top+i.bot)/2,n=(i.top-i.bot)/2,s=t<e&&i.nb||i.n,r=Math.min(1,Math.abs((t-e)/n));return i.hw*Math.pow(1-Math.pow(r,s),1/s)}function sr(i,{capStart:t=!0,capEnd:e=!0,vUnit:n=100}={}){let s=[],r=[],o=[],a=qh;for(let f of i)for(let u=0;u<=a;u++){let[d,m]=Kf(f,u/a);s.push(d,m,f.z),r.push(u/a,f.z/n)}let l=a+1;for(let f=0;f<i.length-1;f++)for(let u=0;u<a;u++){let d=f*l+u,m=d+1,g=d+l,p=g+1;o.push(d,m,g,m,p,g)}let c=(f,u)=>{let d=i[f],m=s.length/3;s.push(0,(d.top+d.bot)/2,d.z),r.push(.5,.5);for(let g=0;g<=a;g++){let[p,x]=Kf(d,g/a);s.push(p,x,d.z),r.push(p/200+.5,x/200+.5)}for(let g=0;g<a;g++)u?o.push(m,m+2+g,m+1+g):o.push(m,m+1+g,m+2+g)};t&&c(0,!0),e&&c(i.length-1,!1);let h=new oe;return h.setAttribute("position",new zt(s,3)),h.setAttribute("uv",new zt(r,2)),h.setIndex(o),h.computeVertexNormals(),h}function im(i,t,e,n=null){K0(i.map(s=>({...s,n:Math.min(s.n,s.nb||s.n)})),t,e,n)}function hs(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function us(i,t=!0){let e=new nn(i);return e.wrapS=e.wrapT=zn,t&&(e.colorSpace=Ae),e.anisotropy=8,e}function rr(i,t=6){let e=i.map(([r,o,a,l,c,h])=>({z:r,hw:o,top:a,bot:l,n:c,nb:h||c})),n=[],s=(r,o,a,l,c)=>.5*(2*o+(-r+a)*c+(2*r-5*o+4*a-l)*c*c+(-r+3*o-3*a+l)*c*c*c);for(let r=0;r<e.length-1;r++){let o=e[Math.max(0,r-1)],a=e[r],l=e[r+1],c=e[Math.min(e.length-1,r+2)],h=Math.max(1,Math.ceil((l.z-a.z)/t));for(let f=0;f<h;f++){let u=f/h,d={z:a.z+(l.z-a.z)*u};for(let m of["hw","top","bot","n","nb"])d[m]=s(o[m],a[m],l[m],c[m],u);d.hw=Math.max(.5,d.hw),d.n=Math.max(2,d.n),d.nb=Math.max(2,d.nb),d.top-d.bot<1&&(d.top=d.bot+1),n.push(d)}}return n.push({...e[e.length-1]}),n}function sm(i,t,e,n=0){let s=i.attributes.position,r=i.attributes.uv;for(let o=0;o<s.count;o++)r.setXY(o,s.getZ(o)/t,(s.getY(o)-n)/e);return r.needsUpdate=!0,i}function il(i,{vUnit:t=100,M:e=qh}={}){let n=[],s=[],r=[];for(let l of i){let c=2/l.n;for(let h=0;h<=e;h++){let f=-Math.PI/2+h/e*Math.PI*2,u=Math.cos(f),d=Math.sin(f);n.push((l.cx||0)+Math.sign(u)*Math.abs(u)**c*l.hw,(l.cy||0)+Math.sign(d)*Math.abs(d)**c*l.hh,l.z),s.push(h/e,l.z/t)}}let o=e+1;for(let l=0;l<i.length-1;l++)for(let c=0;c<e;c++){let h=l*o+c,f=h+1,u=h+o,d=u+1;r.push(h,f,u,f,d,u)}let a=new oe;return a.setAttribute("position",new zt(n,3)),a.setAttribute("uv",new zt(s,2)),a.setIndex(r),a.computeVertexNormals(),a}var Yh=class{constructor(){this.p=[],this.uv=[]}quad(t,e,n,s,r,o=20){let a=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],l=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],c=[a[1]*l[2]-a[2]*l[1],a[2]*l[0]-a[0]*l[2],a[0]*l[1]-a[1]*l[0]],f=c[0]*r[0]+c[1]*r[1]+c[2]*r[2]<0?[t,n,e,t,s,n]:[t,e,n,t,n,s],u=Math.abs(r[0])>.5?2:0;for(let d of f)this.p.push(...d),this.uv.push(d[u]/o,d[1]/o)}geo(){let t=new oe;return t.setAttribute("position",new zt(this.p,3)),t.setAttribute("uv",new zt(this.uv,2)),t.computeVertexNormals(),t}};function or(i,t,e,n,s,r=.8){let o=new Yh;for(let a of[-1,1]){let l=null;for(let c of i){let h=t(c),f=e(c),u=sl(c,h),d=sl(c,f),g=f>h&&u>1.5&&d>1.5&&h>c.bot&&f<c.top?{IB:[a*(u-r),h,c.z],OB:[a*(u+n),h,c.z],OT:[a*(d+s),f,c.z],IT:[a*(d-r),f,c.z]}:null;l&&g&&(o.quad(l.IB,l.OB,g.OB,g.IB,[0,-1,0]),o.quad(l.OB,l.OT,g.OT,g.OB,[a,0,0]),o.quad(l.OT,l.IT,g.IT,g.OT,[0,1,0])),g&&!l&&o.quad(g.IB,g.OB,g.OT,g.IT,[0,0,-1]),l&&!g&&o.quad(l.IB,l.OB,l.OT,l.IT,[0,0,1]),l=g}l&&o.quad(l.IB,l.OB,l.OT,l.IT,[0,0,1])}return o.geo()}function rm(i,t,e,n,s=2.4,r=1.4,o=10){let a=new Yh;for(let l of[-1,1]){let c=[];for(let u=0;u<=o;u++){let d=t+(e-t)*u/o;c.push([sl(i,d),d])}let h=c.map((u,d)=>{let m=c[Math.max(0,d-1)],g=c[Math.min(c.length-1,d+1)],p=g[1]-m[1],x=-(g[0]-m[0]);p<0&&(p=-p,x=-x);let y=Math.hypot(p,x)||1;return[p/y,x/y]}),f=(u,d,m)=>[l*(c[u][0]+h[u][0]*d),c[u][1]+h[u][1]*d,m];for(let u=0;u<o;u++){let d=[l*h[u][0],h[u][1],0];a.quad(f(u,r,n-s/2),f(u,r,n+s/2),f(u+1,r,n+s/2),f(u+1,r,n-s/2),d),a.quad(f(u,-.4,n-s/2),f(u,r,n-s/2),f(u+1,r,n-s/2),f(u+1,-.4,n-s/2),[0,0,-1]),a.quad(f(u,-.4,n+s/2),f(u,r,n+s/2),f(u+1,r,n+s/2),f(u+1,-.4,n+s/2),[0,0,1])}}return a.geo()}function FM(){let e=je(21),n=hs(1024,1024),s=hs(1024,1024),r=n.getContext("2d"),o=s.getContext("2d");r.fillStyle="#dfe3e8",r.fillRect(0,0,1024,1024),o.fillStyle="#808080",o.fillRect(0,0,1024,1024);let a=()=>{let u=e();if(u<.12){let m=192+Math.floor(e()*14);return[m-10,m-2,m+10]}if(u<.3){let m=208+Math.floor(e()*10);return[m-6,m,m+8]}let d=222+Math.floor(e()*14);return[d-4,d,d+4]},l=(u,d=0)=>`rgb(${u[0]+d},${u[1]+d},${u[2]+d})`,c=(u,d,m,g,p)=>{r.fillStyle=p?"rgba(58,68,84,0.75)":"rgba(80,90,106,0.55)",r.fillRect(u,d,m,g),o.fillStyle=p?"#2a2a2a":"#484848",o.fillRect(u,d,m,g)},h=64,f=256;for(let u=0;u<1024/h;u++){let d=u%2*f*.5+u%3*40;for(let m=-1;m<1024/f+1;m++){let g=u*h,p=m*f+d,x=a();if(r.fillStyle=l(x),r.fillRect(g,p,h,f),e()<.55){let v=p+Math.floor(f*(.25+e()*.5));r.fillStyle=l(a()),r.fillRect(g,v,h,p+f-v),c(g,v,h,2,!1)}if(e()<.25){let v=g+(e()<.5?h/2:h/3),M=p+Math.floor(e()*f*.5);r.fillStyle=l(x,-6),r.fillRect(v,M,g+h-v,f*.4),c(v,M,2,f*.4,!1),c(v,M,g+h-v,2,!1)}let y=r.createLinearGradient(g,0,g+h,0);if(y.addColorStop(0,"rgba(255,255,255,0.10)"),y.addColorStop(1,"rgba(60,76,100,0.08)"),r.fillStyle=y,r.fillRect(g,p,h,f),c(g,p,h,2,u%4===0),c(g,p,2,f,u%4===0),r.fillStyle="rgba(255,255,255,0.55)",r.fillRect(g+2,p+2,h-2,1),e()<.4){let v=g+8+Math.floor(e()*(h-30)),M=p+16+Math.floor(e()*(f-50)),T=10+Math.floor(e()*14),E=10+Math.floor(e()*24);r.strokeStyle="rgba(78,88,104,0.6)",r.lineWidth=1.5,r.strokeRect(v,M,T,E),o.strokeStyle="#505050",o.strokeRect(v,M,T,E)}if(e()<.14){let v=g+8+Math.floor(e()*(h-24)),M=p+10+Math.floor(e()*(f-40));for(let T=0;T<4;T++)r.fillStyle="rgba(64,72,84,0.75)",r.fillRect(v,M+T*6,14,3),o.fillStyle="#3a3a3a",o.fillRect(v,M+T*6,14,3)}e()<.05&&(r.fillStyle=e()<.5?"rgba(160,50,40,0.7)":"rgba(70,90,120,0.7)",r.fillRect(g+10,p+20+Math.floor(e()*100),4,4))}}for(let u=0;u<140;u++)r.fillStyle=`rgba(${100+Math.floor(e()*30)},${112+Math.floor(e()*30)},${134+Math.floor(e()*30)},${.025+e()*.04})`,r.beginPath(),r.ellipse(e()*1024,e()*1024,6+e()*30,20+e()*90,0,0,Math.PI*2),r.fill();return{map:us(n),bump:us(s,!1)}}function BM(){let e=je(7),n=hs(1024,512),s=hs(1024,512),r=hs(1024,512),o=n.getContext("2d"),a=s.getContext("2d"),l=r.getContext("2d");o.fillStyle="#232a33",o.fillRect(0,0,1024,512),a.fillStyle="#000",a.fillRect(0,0,1024,512),l.fillStyle="#606060",l.fillRect(0,0,1024,512);let c=64;for(let h=0;h<512;h+=c){o.fillStyle="#3b444f",o.fillRect(0,h,1024,8),l.fillStyle="#a0a0a0",l.fillRect(0,h,1024,8);let f=4;for(;f<1008;){let u=4+Math.floor(e()*14),d=e()<.78;for(let m=0;m<u&&f<1008;m++){let g=d&&e()<.8;if(o.fillStyle=g?"#cfd6dc":"#2e3742",o.fillRect(f,h+22,12,26),l.fillStyle="#404040",l.fillRect(f,h+22,12,26),g){let p=e()<.55,x=.55+e()*.45,y=p?[255,214,150]:[190,220,255];a.fillStyle=`rgb(${Math.floor(y[0]*x)},${Math.floor(y[1]*x)},${Math.floor(y[2]*x)})`,a.fillRect(f,h+22,12,26),o.fillStyle=`rgb(${y[0]},${y[1]},${y[2]})`,o.fillRect(f+1,h+23,10,24)}f+=18}f+=10+Math.floor(e()*30)}}for(let h=0;h<1024;h+=256)o.fillStyle="#151a20",o.fillRect(h,0,22,512),o.fillStyle="#4a535e",o.fillRect(h+22,0,3,512),a.fillStyle="#000",a.fillRect(h,0,25,512);for(let h=0;h<10;h++){let f=Math.floor(e()*1024),u=Math.floor(e()*512/c)*c+10;o.fillStyle="#5a636e",o.fillRect(f,u,30+e()*50,50),a.fillStyle="#000",a.fillRect(f,u,80,50)}return{map:us(n),emissive:us(s),bump:us(r,!1)}}function OM(){let e=je(13),n=hs(1024,1024),s=hs(1024,1024),r=n.getContext("2d"),o=s.getContext("2d"),a=c=>Math.round((1-(c-20)/48)*1024);r.fillStyle="#e4e8ec",r.fillRect(0,0,1024,1024);let l=(c,h,f)=>{r.fillStyle="#4a3c2c",r.fillRect(c-f*.08,h-f*.9,f*.16,f*.9);for(let u=0;u<6;u++){let d=(e()-.5)*f*1.3,m=-f*(.9+e()*.9),g=f*(.45+e()*.4),p=96+Math.floor(e()*70);r.fillStyle=`rgb(${34+Math.floor(e()*30)},${p},${38+Math.floor(e()*26)})`,r.beginPath(),r.arc(c+d,h+m,g,0,Math.PI*2),r.fill(),r.fillStyle="rgba(178,226,128,0.45)",r.beginPath(),r.arc(c+d-g*.3,h+m-g*.35,g*.42,0,Math.PI*2),r.fill()}};{let c=a(41.5),h=0,f=r.createLinearGradient(0,h,0,c);f.addColorStop(0,"#b4ccd3"),f.addColorStop(.45,"#83a3ad"),f.addColorStop(1,"#5c7c86"),r.fillStyle=f,r.fillRect(0,h,1024,c-h);for(let u of[64,56]){r.fillStyle="rgba(240,244,246,0.85)",r.fillRect(0,a(u),1024,10);for(let d=6;d<1024;d+=40)r.fillStyle="#ffffff",r.fillRect(d,a(u)+12,22,4)}for(let u=0;u<26;u++)l(e()*1024,a(50)+e()*20,22+e()*16);r.fillStyle="rgba(150,182,192,0.28)",r.fillRect(0,a(60),1024,a(48)-a(60));for(let u=0;u<22;u++)l(e()*1024,c-6-e()*26,34+e()*26);for(let u=0;u<120;u++)r.fillStyle=`rgb(${40+Math.floor(e()*30)},${110+Math.floor(e()*60)},${42+Math.floor(e()*30)})`,r.beginPath(),r.arc(e()*1024,c-e()*30,8+e()*14,0,Math.PI*2),r.fill()}{let c=a(24),h=a(38),f=r.createLinearGradient(0,h,0,c);f.addColorStop(0,"#c9d6da"),f.addColorStop(.35,"#8ea9b1"),f.addColorStop(1,"#617f88"),r.fillStyle=f,r.fillRect(0,h,1024,c-h);for(let u=8;u<1024;u+=48)r.fillStyle="#ffffff",r.fillRect(u,h+18,32,5),r.fillRect(u+6,h+44,20,4);for(let u=0;u<30;u++)l(e()*1024,c-18,14+e()*12);r.fillStyle="#c4ced2",r.fillRect(0,c-18,1024,18)}r.save();for(let c=0;c<7;c++){let h=e()*1024,f=20+e()*60;r.fillStyle=`rgba(255,255,255,${.16+e()*.18})`,r.beginPath(),r.moveTo(h,0),r.lineTo(h+f,0),r.lineTo(h+f+260,1024),r.lineTo(h+260,1024),r.closePath(),r.fill()}return r.restore(),r.fillStyle="#e8ecef",r.fillRect(0,a(41.5),1024,a(38)-a(41.5)),r.fillRect(0,a(24),1024,1024-a(24)),o.fillStyle="#000",o.fillRect(0,0,1024,1024),o.globalAlpha=.6,o.drawImage(n,0,0),o.globalAlpha=1,o.fillStyle="#000",o.fillRect(0,a(41.5),1024,a(38)-a(41.5)),o.fillRect(0,a(24),1024,1024-a(24)),{map:us(n),emissive:us(s)}}function zM(){let e=je(9),n=hs(512,512),s=hs(512,512),r=n.getContext("2d"),o=s.getContext("2d");r.fillStyle="#1e252e",r.fillRect(0,0,512,512),o.fillStyle="#000",o.fillRect(0,0,512,512);for(let a=0;a<40;a++){let l=34+Math.floor(e()*20);r.fillStyle=`rgb(${l},${l+6},${l+14})`,r.fillRect(e()*512,e()*512,20+e()*90,10+e()*60)}r.strokeStyle="#3a4552";for(let a=0;a<512;a+=64)r.strokeRect(a,0,64,512);for(let a=0;a<26;a++){let l=e()*512,c=e()*512,h=e()<.75;o.fillStyle=h?"#6ac8ff":"#ffd9a0",r.fillStyle=h?"#9fdcff":"#ffe6c0";let f=8+e()*26;o.fillRect(l,c,f,5),r.fillRect(l,c,f,5)}return{map:us(n),emissive:us(s)}}var HM=[[-252,48,46,22,3,3],[-228,60,60,26,4.4,3.4],[-180,67,70,28,5.6,3.4],[-100,70,76,30,5.8,3.4],[-56,70,80,34,5.8,3.4],[-16,70,85,52,5.8,3.4],[30,69,88,72,5.8,3.4],[80,67,87,75,5.8,3.4],[120,61,80,64,5.6,3.4],[156,50,66,46,5,3.4],[182,36,52,33,4,3.4],[200,20,41,28,2.6,2.6],[208,6,36,30,2.2,2.2]],kM=[[-252,55,24,-30,3.2,3],[-228,67,20,-31,4.6,3],[-180,74,14,-34,6.2,3],[-80,78,11,-36,6.6,3],[-46,78,20,-33,6.6,3],[-10,78,24,-24,6.6,3],[100,77,25,-18,6.6,3],[148,68,22,-18,6,3],[185,52,17,-18,4.6,3],[212,30,11,-13,3,3],[226,10,5,-6,2.4,2.4]],GM=[[-150,22,-28,-36,3,2.6],[-132,50,-26,-52,4,2.8],[-110,57,-26,-62,4.4,2.8],[-66,58,-27,-64,4.4,2.8],[-34,60,-30,-58,4.6,2.8],[0,63,-30,-54,4.8,2.8],[70,62,-30,-54,4.8,2.8],[130,57,-30,-52,4.6,2.8],[170,45,-29,-46,4,2.8],[198,29,-25,-38,2.6,2.6],[214,11,-21,-29,2.2,2.2]],VM=[[-250,46,30,-22,5],[-200,59,34,-23,6],[-140,61,35,-25,6],[-60,61,36,-38,6],[0,61,36,-36,6],[130,58,34,-36,6],[172,44,28,-34,5],[205,26,20,-26,4],[222,8,10,-16,3]],WM=[[-84,22,34,24,4],[-60,61,52,22,5],[-10,63,80,22,5],[100,62,82,22,5],[140,54,64,22,5],[170,40,48,22,4],[186,16,34,24,3]],XM=[[-130,20,-38,-50,3],[-118,57,-35,-56,5],[-100,61,-35,-57,6],[-70,61,-35,-57,6],[-46,58,-37,-55,5.4],[-32,22,-40,-50,3]],ar={x:96,z:240,yUp:16,yLo:-72,k:1.1};function om(){let i=new ve,t=FM(),e=BM(),n=OM(),s=zM(),r=(S,N,K)=>{let J=S.clone();return J.repeat.set(N,K),J},o=new Ht({color:16777215,map:r(t.map,2,.8),bumpMap:r(t.bump,2,.8),bumpScale:.7,metalness:.14,roughness:.52,vertexColors:!0});o.userData.shade=!0;let a=new Ht({color:4608094,metalness:.5,roughness:.6}),l=new Ht({color:15922422,metalness:.15,roughness:.45,vertexColors:!0});l.userData.shade=!0;let c=new Ht({color:5002334,metalness:.6,roughness:.5}),h=new Ht({color:15659250,map:t.map,bumpMap:t.bump,bumpScale:.5,metalness:.15,roughness:.5}),f=new Ht({color:16777215,map:e.map,emissive:16777215,emissiveMap:e.emissive,emissiveIntensity:1.25,bumpMap:e.bump,bumpScale:.8,metalness:.4,roughness:.6}),u=new Ht({color:16777215,map:n.map,emissive:16777215,emissiveMap:n.emissive,emissiveIntensity:.5,metalness:.45,roughness:.08}),d=new Ht({color:16777215,map:r(s.map,3,2),emissive:16777215,emissiveMap:r(s.emissive,3,2),emissiveIntensity:1.2,metalness:.6,roughness:.4}),m=new Ht({color:2501426,metalness:.7,roughness:.45}),g=new Ht({color:9278621,map:t.map,metalness:.55,roughness:.45}),p=new Ht({color:7568003,metalness:.75,roughness:.4}),x=new Ht({color:9417924,metalness:.9,roughness:.06,emissive:2775658,emissiveIntensity:.6}),y=new Oe({color:9427199}),v=new Oe({color:16728128}),M=new Oe({color:4259696}),T=new Ht({color:8029070,metalness:.5,roughness:.6,map:Vh()}),E=new Oe({color:8377599}),_=new Map,b=[.54,.6,.7],w=(S,N)=>{_.has(S)||_.set(S,[]);let K=N.index?N.toNonIndexed():N;for(let J of Object.keys(K.attributes))["position","normal","uv"].includes(J)||K.deleteAttribute(J);if(K.attributes.normal||K.computeVertexNormals(),S.userData.shade){let J=K.attributes.normal,xt=J.count,Mt=new Float32Array(xt*3);for(let nt=0;nt<xt;nt++){let ht=Math.min(1,Math.max(0,(.45-J.getY(nt))/1.3));ht=ht*ht*(3-2*ht);for(let Rt=0;Rt<3;Rt++)Mt[nt*3+Rt]=1+(b[Rt]-1)*ht}K.setAttribute("color",new Re(Mt,3))}_.get(S).push(K)},A=new Ue,F=(S,N=[0,0,0],K=[0,0,0],J=[1,1,1])=>(A.position.set(...N),A.rotation.set(...K),A.scale.set(...J),A.updateMatrix(),S.applyMatrix4(A.matrix)),B=(S,N)=>{let K=new ge(N[0]-S[0],N[1]-S[1],N[2]-S[2]);return F(K,[(S[0]+N[0])/2,(S[1]+N[1])/2,(S[2]+N[2])/2])},Q=(S,N,K=2.2)=>{let J=new R(...S),xt=new R(...N),Mt=new ge(K,K,J.distanceTo(xt));return A.position.copy(J).add(xt).multiplyScalar(.5),A.scale.set(1,1,1),A.lookAt(xt),A.updateMatrix(),Mt.applyMatrix4(A.matrix)},H=[],$=(S,N)=>H.push({min:new R(...S),max:new R(...N)}),tt=[[-35,-20,-266],[35,16,-110]],et=[[-35,-20,-400],[35,16,-110]],ft=rr(HM),j=rr(kM),pt=rr(GM),vt=rr(VM),Bt=rr(WM),kt=rr(XM);w(o,sr(ft,{capStart:!1,vUnit:100})),w(o,sr(j,{capStart:!1,vUnit:100})),w(o,sr(pt,{vUnit:100})),w(f,sm(sr(vt,{capStart:!1}),64,32)),w(u,sm(sr(Bt),44,48,20)),w(d,sr(kt,{vUnit:100}));for(let S of[ft,j,pt,vt])im(S,46,$,et);let O=S=>N=>N.bot+(N.top-N.bot)*S,mt=(S,N)=>K=>K.bot+(K.top-K.bot)*S+N,wt=(S,N,K,J)=>{w(l,or(S,O(N),mt(N,K),J,.05)),w(a,or(S,mt(N,-.7),O(N),.12,.12,.3))},Pt=(S,N,K=.5)=>w(a,or(S,O(N),mt(N,K),.1,.1,.3));wt(ft,.18,5,1.8),Pt(ft,.42),wt(j,.74,6,2.4),w(l,or(j,O(.32),mt(.32,1.6),1.1,1.1)),Pt(j,.52),w(a,or(j.filter(S=>S.z<-40),O(.1),O(.15),.15,.15,.3)),wt(pt,.6,4,1.6),Pt(pt,.32);let Tt=(S,N,K,J,xt=.55)=>{let Mt=nt=>{let ht=Math.min(1,Math.max(0,(nt-S)/(K-S)));return N+(J-N)*ht*ht*(3-2*ht)};return[nt=>nt.bot+(nt.top-nt.bot)*Mt(nt.z),nt=>nt.bot+(nt.top-nt.bot)*Mt(nt.z)+xt]},Wt=(S,N,K,J,xt,Mt=-1e9,nt=1e9)=>{let[ht,Rt]=Tt(N,K,J,xt);w(a,or(S.filter(z=>z.z>=Mt&&z.z<=nt),ht,Rt,.1,.1,.3))};Wt(j,-230,.66,40,.24,-236,120),Wt(j,-60,.92,170,.42,-40,190),Wt(ft,-240,.3,-70,.78,-246,-40),Wt(ft,20,.95,170,.45,40,186),Wt(pt,-40,.85,160,.35,-20,190);let ie=Bt[0].z+6,Ot=Bt[Bt.length-1].z-4;for(let S=ie+10;S<Ot;S+=29){let N=Hi(Bt,S),K=Math.min(N.top-1.5,Hi(ft,S).bot+3);K>45&&w(l,rm(N,41,K,S,2.6,1.6))}for(let S=ie+4;S<Ot;S+=27){let N=Hi(Bt,S),K=Math.min(N.top-1,Hi(ft,S).bot+3);w(l,rm(N,Math.max(N.bot+.5,Hi(j,S).top-1.5),Math.min(38.5,K),S,2.4,1.4,6))}w(l,or(Bt.filter(S=>S.top>44&&S.z>ie),()=>38,()=>41.6,1.8,1.8));let Jt=rr([[-268,52,40,-38,2.8],[-264,60,47,-42,3],[-256,63,50,-44,3.2],[-244,62,50,-43,3.2]],3);w(o,sr(Jt,{capStart:!1,capEnd:!1,vUnit:100})),im(Jt,12,$,et);let it=new Nn;for(let S=0;S<=64;S++){let[N,K]=Kf(Jt[0],S/64);S===0?it.moveTo(N,K):it.lineTo(N,K)}let Lt=new is;Lt.moveTo(-36,-21),Lt.lineTo(36,-21),Lt.lineTo(36,17),Lt.lineTo(-36,17),Lt.closePath(),it.holes.push(Lt);let Dt=new Ui(it,4);Dt.rotateY(Math.PI),w(h,F(Dt,[0,0,-268])),w(g,B([-44,17,-269.5],[44,23,-266])),w(g,B([-44,-27,-269.5],[44,-21,-266])),w(g,B([-44,-21,-269.5],[-36,17,-266])),w(g,B([36,-21,-269.5],[44,17,-266]));for(let[S,N]of[[[-37,16.5,-270.2],[37,18,-269]],[[-37,-22,-270.2],[37,-20.5,-269]],[[-37.5,-22,-270.2],[-36,18,-269]],[[36,-22,-270.2],[37.5,18,-269]]])w(E,B(S,N));for(let S=0;S<5;S++)for(let N of[-1,1])w(y,Q([N*(6+S*6),-31,-268.6],[N*(10+S*6),-35,-268.6],1.2));w(T,B([-36,-21,-266],[36,-20,-110])),w(T,B([-36,16,-266],[36,17,-110])),w(T,B([-36,-21,-266],[-35,17,-110])),w(T,B([35,-21,-266],[36,17,-110])),w(T,B([-35,-20,-111],[35,16,-110]));for(let S=-250;S<=-122;S+=16)w(g,B([-35,-20,S],[-33.5,16,S+2])),w(g,B([33.5,-20,S],[35,16,S+2])),w(g,B([-35,14.5,S],[35,16,S+2])),w(E,B([-20,15.6,S+6],[20,15.9,S+8]));for(let S=-262;S<=-116;S+=8){for(let N of[-28,28])w(y,B([N-.8,-19.9,S-1.5],[N+.8,-19.6,S+1.5]));w(y,B([-.4,-19.9,S-2.5],[.4,-19.7,S+2.5]))}for(let[S,N]of[[[-18,-20,-111.2],[-16,8,-111]],[[16,-20,-111.2],[18,8,-111]],[[-18,6,-111.2],[18,8,-111]]])w(E,B(S,N));let I=new Mi(12573951,3,260,1.2);I.position.set(0,10,-185),i.add(I);let D=140,U=Hi(ft,D).top;w(x,F(new Ce(16,32,12,0,Math.PI*2,0,Math.PI/2),[0,U-3,D],[0,0,0],[1,.6,1.5])),w(h,F(new xn(16,1.6,8,40),[0,U-2.6,D],[Math.PI/2,0,0],[1,1.5,1])),w(h,F(new Ce(20,28,10,0,Math.PI*2,0,Math.PI/2),[0,U-6,D],[0,0,0],[1,.4,1.7]));for(let[S,N,K]of[[-4,170,30],[3,176,42],[-1,183,24]]){let J=Hi(ft,N).top-1;w(g,F(new pe(.5,1.1,K,6),[S,J+K/2,N])),w(v,F(new Ce(1.1,8,6),[S,J+K,N]))}for(let S of[-1,1]){for(let N=-200;N<170;N+=34)for(let K=0;K<3;K++){let J=N+K*4,xt=Hi(j,J),Mt=xt.bot+(xt.top-xt.bot)*.12,nt=sl(xt,Mt)+.2;w(y,B([S*nt-.4,Mt-.5,J],[S*nt+.4,Mt+.5,J+2.4]))}for(let N=-190;N<150;N+=46){let K=Hi(ft,N),J=K.bot+3,xt=sl(K,J)+.2;w(y,B([S*xt-.4,J-.4,N],[S*xt+.4,J+.4,N+3]))}}let X=(S,N)=>{let K=new Nn,J=new is;for(let xt=0;xt<8;xt++){let Mt=Math.PI/8+xt*Math.PI/4;xt===0?(K.moveTo(Math.cos(Mt)*S,Math.sin(Mt)*S),J.moveTo(Math.cos(Mt)*N,Math.sin(Mt)*N)):(K.lineTo(Math.cos(Mt)*S,Math.sin(Mt)*S),J.lineTo(Math.cos(Mt)*N,Math.sin(Mt)*N))}return K.closePath(),J.closePath(),K.holes.push(J),K},V=(S,N,K,J)=>{for(let xt of[-2.5,2.5]){let Mt=new Ni(X(J,J-3.2),{depth:2,bevelEnabled:!1});w(p,F(Mt,[S,N,K+xt-1]))}for(let xt=0;xt<8;xt++){let Mt=Math.PI/8+xt*Math.PI/4,nt=S+Math.cos(Mt)*(J-1.6),ht=N+Math.sin(Mt)*(J-1.6);w(p,Q([nt,ht,K-3.5],[nt,ht,K+3.5],1.6));let Rt=Math.PI/8+(xt+1)*Math.PI/4;w(p,Q([nt,ht,K-2.5],[S+Math.cos(Rt)*(J-1.6),N+Math.sin(Rt)*(J-1.6),K+2.5],.9))}},W={cy:-70,R:28,zs:[-68,-36]};for(let S of W.zs)V(0,W.cy,S,W.R);for(let S of[Math.PI/8+Math.PI,-Math.PI/8,Math.PI+Math.PI*3/8,-Math.PI*3/8]){let N=Math.cos(S)*(W.R-1.6),K=W.cy+Math.sin(S)*(W.R-1.6);w(p,Q([N,K,W.zs[0]],[N,K,W.zs[1]],1.8))}w(p,Q([-W.R+3,W.cy-6,W.zs[0]],[W.R-3,W.cy+6,W.zs[1]],1.2)),$([-W.R,W.cy-W.R,W.zs[0]-4],[W.R,-52,W.zs[1]+4]);let k={cy:-76,R:35,zs:[62,90,118,146]};for(let S of k.zs)V(0,k.cy,S,k.R);for(let S=0;S<8;S++){let N=Math.PI/8+S*Math.PI/4,K=Math.cos(N)*(k.R-1.6),J=k.cy+Math.sin(N)*(k.R-1.6);w(p,Q([K,J,k.zs[0]],[K,J,k.zs[3]],1.8))}for(let S=0;S<3;S++)for(let N of[-1,1])w(p,Q([N*(k.R-2),k.cy-8,k.zs[S]],[N*(k.R-2),k.cy+8,k.zs[S+1]],1.1));w(m,B([-22,-56,56],[22,-48,152]));for(let S=60;S<150;S+=9)w(g,B([-20,-59,S],[20,-54,S+4]));w(h,F(new gn(20,74,10,24),[0,k.cy-4,104],[Math.PI/2,0,0],[1.1,1,1])),w(y,B([-22.2,k.cy-5,70],[-21.8,k.cy-3,140])),w(y,B([21.8,k.cy-5,70],[22.2,k.cy-3,140])),w(h,F(new gn(15,20,8,20),[0,-56,40],[Math.PI/2,0,0],[1.4,1,1])),$([-k.R,k.cy-k.R,k.zs[0]-4],[k.R,-52,k.zs[3]+4]);let L=[[-50,18.5,12.5,3.4],[-53,19.8,13.8,3.3],[-55.2,22.2,16.2,3.1],[-55.6,25,19,2.9],[-54.2,27.8,21.8,2.7],[-50.5,30.2,24.6,2.6],[-42,32.4,27,2.5],[-24,33.6,28.4,2.4],[-4,33.4,28.4,2.35],[14,31.4,27,2.3],[28,27,23.6,2.2],[39,20.5,18.4,2.1],[47,13,12,2]].map(([S,N,K,J])=>({z:S,hw:N,hh:K,n:J})),ct=[[-28,17,11.2,3.5],[-40,17.8,11.8,3.5],[-50,18.5,12.5,3.4]].map(([S,N,K,J])=>({z:S,hw:N,hh:K,n:J})),st=(S,N,K,J=0)=>{let xt=new Nn,Mt=new is;for(let nt=0;nt<=64;nt++){let ht=nt/64*Math.PI*2,Rt=Math.cos(ht),z=Math.sin(ht),ut=2/K,lt=Math.sign(Rt)*Math.abs(Rt)**ut,q=Math.sign(z)*Math.abs(z)**ut;nt===0?(xt.moveTo(lt*S,q*N),Mt.moveTo(lt*S*J,q*N*J)):(xt.lineTo(lt*S,q*N),Mt.lineTo(lt*S*J,q*N*J))}return J>0&&xt.holes.push(Mt),xt},_t=ar.z,rt=ar.x,Et=ar.k;for(let S of[-1,1]){let N=S*rt;for(let Rt of[{y:ar.yUp,s:1},{y:ar.yLo,s:-1}]){let z=(lt,q,Y=[0,0,0],G=[0,0,0],gt=[1,1,1])=>{F(q,Y,G,gt),w(lt,F(q,[N,Rt.y,_t],[0,0,0],[Et,Et,Et]))};z(o,il(L,{vUnit:60})),z(m,il(ct)),z(m,new Ui(st(17.2,11.4,3.5),2),[0,0,-28.2],[0,Math.PI,0]),z(c,new Ui(st(18,12,3.5,.8),2),[0,0,-41],[0,Math.PI,0]),z(c,new Ui(st(18,12,3.5,.8),2),[0,0,-41],[0,0,0]);for(let lt=-2;lt<=2;lt++){let q=lt*5.2,Y=11.8*Math.pow(1-Math.pow(Math.abs(q)/17.8,3.5),1/3.5);z(c,new ge(.9,Y*2,10),[q,0,-34])}z(c,new ge(34,1.4,8),[0,0,-33]),z(c,new Ce(4.5,16,10),[0,0,-30],[0,0,0],[1,1,1.3]),z(a,new ge(1.2,18,2),[S*32.2,0,-38]),z(a,new ge(18,1.2,1.2),[0,Rt.s*28.3,-18]),z(o,new Ce(10,20,12),[S*30.5,-Rt.s*2,20],[0,0,0],[.8,.9,2.5]),z(g,new vi(6.5,11,16),[S*30.5,-Rt.s*2,47.5],[Math.PI/2,0,0]),z(y,new ge(7,3,4),[-S*4,-Rt.s*27.6,-40]),z(g,new pe(12.5,9,10,32,1,!0),[0,0,53],[Math.PI/2,0,0]),z(m,new Ve(12.4,32),[0,0,48.5]),z(h,new vi(7,22,20),[0,0,64],[Math.PI/2,0,0]);let ut=new It(new Ve(10*Et,32),el(11066623));ut.position.set(N,Rt.y,_t+58.5*Et),i.add(ut);for(let[lt,q,Y]of[[120,92,5941503],[50,66,13626111]]){let G=an(Y,lt*Et);G.position.set(N,Rt.y,_t+q*Et),i.add(G)}$([N-33*Et,Rt.y-27*Et,_t-55*Et],[N+33*Et,Rt.y+27*Et,_t+48*Et])}let K=ar.yLo+22*Et,J=ar.yUp-22*Et,xt=(K+J)/2,Mt=[[K-4,11.5,19],[K+6,9.5,16.5],[xt,8.5,14.5],[J-6,9.5,16.5],[J+4,11.5,19]].map(([Rt,z,ut])=>({z:Rt,hw:z,hh:ut,n:3})),nt=il(Mt,{vUnit:40});nt.rotateX(-Math.PI/2),w(o,F(nt,[N,0,_t+12])),w(g,B([N-9,xt-7,_t-1],[N+9,xt+7,_t+25])),w(a,B([N-9.4,xt-1,_t-1.4],[N+9.4,xt+1,_t+25.4])),w(g,B([N-4,xt+7,_t+4],[N+4,xt+11,_t+20])),$([N-7,K,_t-3],[N+7,J,_t+27]);let ht=Rt=>{let z=Rt.map(([ut,lt,q,Y,G,gt])=>({z:ut,cx:S*lt,cy:q,hw:Y,hh:G,n:gt}));w(o,il(z,{vUnit:60}));for(let ut=0;ut<z.length-1;ut++){let lt=z[ut],q=z[ut+1],Y=Math.min(lt.hw,q.hw)*.7,G=Math.min(lt.hh,q.hh)*.7,gt=(lt.cx+q.cx)/2,Nt=(lt.cy+q.cy)/2;$([gt-Y,Nt-G,lt.z],[gt+Y,Nt+G,q.z])}};ht([[140,26,46,20,20,3],[166,36,35,17,16,2.9],[190,49,26,14,13,2.7],[208,60,20,12.5,12,2.6],[222,69,17,13,13,2.5],[234,74,16.5,15,15,2.5]]),ht([[150,26,-38,14,11,3],[178,40,-48,11,10,2.8],[204,57,-61,10,10,2.6],[222,69,-69,11,11,2.5],[234,74,-71,13,13,2.5]]),w(g,il([[218,15.6],[221,16.4],[224,16.4],[227,15.6]].map(([Rt,z])=>({z:Rt,cx:S*68,cy:17,hw:z,hh:z,n:2.5}))))}for(let[S,N,K]of[[-30,-214,24],[-22,-206,18],[-36,-160,20],[30,-214,24],[22,-206,18],[36,-160,20]]){let xt=Hi(j,N).bot+2;w(g,F(new pe(.8,1.2,K,6),[S,xt-K/2,N])),w(g,F(new pe(1.6,1.6,2,8),[S,xt-K*.7,N]))}w(v,F(new Ce(2,8,6),[-61,0,-250])),w(M,F(new Ce(2,8,6),[61,0,-250]));for(let[S,N]of _){let K=He(N,!1),J=new It(K,S);i.add(J)}i.userData.colliders=H,i.userData.hangar={min:new R(...tt[0]),max:new R(...tt[1])};let St=()=>new R(0,0,-1),qt=[[0,-8,-170],[-12,-8,-156],[12,-8,-156],[-24,-8,-142],[24,-8,-142]].map(S=>({pos:new R(...S),dir:St()}));i.userData.spawns=qt,i.userData.spawn={pos:qt[0].pos.clone(),dir:St()};let P=new ai;return i.traverse(S=>{S.isMesh&&(S.geometry.computeBoundingBox(),P.union(S.geometry.boundingBox.clone().applyMatrix4(S.matrix)))}),i.userData.radius=Math.ceil(Math.max(P.min.length(),P.max.length())+4),i}var am=-340,Ti=200,bo=260,hm=160,Ie=-36,Fn=-42,qM=46,dn=-185,Ls=-150,Ds=-38,lr=-34,cr=100,ll=140,wn={min:[-28,Ie,-140],max:[28,-13,-56]},So={min:[-12,-36,-178],max:[12,-21,-154]},Zh=-45,Un=60,Eo=i=>i<Ls?wi(29,-Ie,jh((i-dn)/(Ls-dn),0,1)):i<Ds?-Ie:i<lr?wi(-Ie,-Fn,(i-Ds)/(lr-Ds)):-Fn,al=i=>wi(28,qM,jh((i-dn)/(Ls-dn),0,1)),jh=(i,t,e)=>Math.max(t,Math.min(e,i)),wi=(i,t,e)=>i+(t-i)*e;function Qf(i,t=!0){let e=0;return(i>-180||t&&i===-180)&&(e+=2.5),(i>5||t&&i===5)&&(e+=2.5),e}function tn(i,t=Qf(i)){let e=jh((i-am)/(Ti-am),0,1),n=hm*e+t*Math.min(1,e*4),s=8*(.55+.45*e),r=s+32*e,o=s+40*e,a=Math.min(16,n*.12),l=1.4*Math.min(1,e*3),c=Math.min(5,n*.05),h=s*.22,f=0;i>dn-4&&i<ll&&(f=i<dn?(i-dn+4)/4:i>cr?(ll-i)/(ll-cr):1);let u=al(i)*f,d=Math.min(-o,wi(-o,-Eo(i),f)),m=v=>-o+(o-s)*v/Math.max(n,1e-6),g,p;u>.5&&d<m(u)-.05?(g=Math.min(n*.97,(-o-d+1.25*u)/(1.25-(o-s)/Math.max(n,1e-6))),p=m(g)):(u=0,d=-o,g=0,p=-o,f=0);let x=n-a;return{z:i,s:e,hw:n,E:s,R:r,K:o,ins:a,st:l,d:c,lip:h,kw:u,yk:d,xj:g,yj:p,xi:x,yT:v=>r-(r-s)*v/Math.max(n,1e-6),V:m,keel:f}}function fn(i,t,e=tn(t)){let n=Math.min(Math.abs(i),e.hw);return n<=e.xi?e.R-(e.R-(e.yT(e.xi)+e.st))*n/Math.max(e.xi,1e-6):e.yT(n)}function Qe(i,t,e=tn(t)){let n=Math.min(Math.abs(i),e.hw);return n<=e.kw?e.yk:n<=e.xj?e.kw===e.xj?e.yk:wi(e.yk,e.yj,(n-e.kw)/(e.xj-e.kw)):e.V(n)}var td=hm+5,rl=i=>Ti+(bo-Ti)*(1-Math.min(1,Math.abs(i)/td)),$h=null;function YM(){if($h)return $h;let i=1024,t=je(41),e=[];for(let l=0;l<340;l++){let c=[64,96,128,128,160,192,256][Math.floor(t()*7)],h=[32,48,64,64,96,128][Math.floor(t()*6)];e.push([Math.floor(t()*32)*32,Math.floor(t()*64)*16,c,h,t(),t()])}let n=[];for(let l=0;l<170;l++)n.push([Math.floor(t()*i),Math.floor(t()*i),6+Math.floor(t()*22),4+Math.floor(t()*12),t(),t()]);let s=[];for(let l=0;l<520;l++)s.push([Math.floor(t()*64)*16,Math.floor(t()*64)*16,t()<.5,16+Math.floor(t()*10)*16]);let r=l=>(c,h,f)=>{c.fillStyle=l?"#808080":"#c6cacf",c.fillRect(0,0,h,f);for(let[u,d,m,g,p,x]of e){if(l){let y=122+Math.floor(p*16);c.fillStyle=`rgb(${y},${y},${y})`}else{let y=184+Math.floor(p*30);c.fillStyle=`rgb(${y},${y+2},${y+5})`}c.fillRect(u,d,m,g),c.strokeStyle=l?"#3a3a3a":`rgba(52,56,64,${.7+x*.25})`,c.lineWidth=3,c.strokeRect(u+1.5,d+1.5,m-1,g-1)}c.strokeStyle=l?"#626262":"rgba(64,68,76,0.5)",c.lineWidth=1.5;for(let[u,d,m,g]of s)c.beginPath(),c.moveTo(u+.5,d+.5),m?c.lineTo(u+g+.5,d+.5):c.lineTo(u+.5,d+g+.5),c.stroke();c.strokeStyle=l?"#2e2e2e":"rgba(40,44,50,0.75)",c.lineWidth=4;for(let u=0;u<=i;u+=256)c.beginPath(),c.moveTo(u,0),c.lineTo(u,i),c.moveTo(0,u),c.lineTo(i,u),c.stroke();for(let[u,d,m,g,p,x]of n){let y=p>.78;if(c.fillStyle=l?y?"#b4b4b4":"#585858":y?"rgba(226,229,233,0.95)":"rgba(96,100,108,0.9)",c.fillRect(u,d,m,g),c.strokeStyle=l?"#303030":"rgba(40,44,50,0.9)",c.lineWidth=2,c.strokeRect(u+1,d+1,m-2,g-2),x<.4){c.fillStyle=l?"#404040":"rgba(30,32,36,0.65)";for(let v=d+3;v<d+g-2;v+=3)c.fillRect(u+3,v,m-6,1)}}},o=_n(i,i,r(!1)),a=_n(i,i,r(!0),!1);return $h={map:o,bump:a},$h}var Jh=null;function ZM(){if(Jh)return Jh;let i=1024,t=je(57),e=()=>{let f=document.createElement("canvas");return f.width=f.height=i,f},n=e(),s=e(),r=e(),o=n.getContext("2d"),a=s.getContext("2d"),l=r.getContext("2d");o.fillStyle="#b0b4ba",o.fillRect(0,0,i,i),a.fillStyle="#000",a.fillRect(0,0,i,i),l.fillStyle="#808080",l.fillRect(0,0,i,i);for(let f=0;f<i;f+=32){let u=160+Math.floor(t()*36);o.fillStyle=`rgb(${u},${u+2},${u+6})`,o.fillRect(f,0,32,i)}let c=i/8;for(let f=0;f<8;f++){let u=f*c+30,d=18+Math.floor(t()*8);o.fillStyle="#4a4e56",o.fillRect(0,u,i,d),l.fillStyle="#404040",l.fillRect(0,u,i,d),o.fillStyle="#d4d7dc",o.fillRect(0,u-6,i,4),o.fillRect(0,u+d+2,i,4),l.fillStyle="#c0c0c0",l.fillRect(0,u-6,i,4),l.fillRect(0,u+d+2,i,4);let m=Math.floor(t()*20);for(;m<i-12;){let g=3+Math.floor(t()*14),p=t()<.6;for(let x=0;x<g&&m<i-12;x++){let y=p&&t()<.85;o.fillStyle=y?"#cfd2d6":"#20242a",o.fillRect(m,u+5,7,d-10),y&&(a.fillStyle=t()<.2?"#bcd8ff":"#ffe0b0",a.fillRect(m,u+5,7,d-10)),m+=12}m+=16+Math.floor(t()*60)}o.fillStyle="#7c8088";for(let g=Math.floor(t()*64);g<i;g+=64+Math.floor(t()*64))o.fillRect(g,u,5,d)}for(let f=0;f<260;f++){let u=8+Math.floor(t()*40),d=6+Math.floor(t()*18),m=Math.floor(t()*(i-u)),p=Math.floor(t()*8)*c+30+40+Math.floor(t()*Math.max(1,c-60-d)),x=t()<.55;if(o.fillStyle=x?"rgba(70,74,82,0.9)":"rgba(214,217,222,0.9)",o.fillRect(m,p,u,d),l.fillStyle=x?"#5a5a5a":"#b0b0b0",l.fillRect(m,p,u,d),t()<.4){o.fillStyle="rgba(30,32,36,0.7)";for(let y=p+1;y<p+d-1;y+=3)o.fillRect(m+1,y,u-2,1)}}o.strokeStyle="rgba(40,44,50,0.7)",o.lineWidth=2;for(let f=0;f<=i;f+=128)o.beginPath(),o.moveTo(f,0),o.lineTo(f,i),o.stroke();let h=(f,u)=>{let d=new nn(f);return d.wrapS=d.wrapT=zn,u&&(d.colorSpace=Ae),d.anisotropy=8,d};return Jh={map:h(n,!0),emissive:h(s,!0),bump:h(r,!1)},Jh}var Kh=null;function $M(){return Kh||(Kh=_n(256,256,(i,t)=>{let e=t/2,n=i.createRadialGradient(e,e,0,e,e,e);n.addColorStop(0,"#ffffff"),n.addColorStop(.25,"#d8f4ff"),n.addColorStop(.6,"#4fb4ff"),n.addColorStop(.85,"#1a5aa8"),n.addColorStop(1,"#061a38"),i.fillStyle=n,i.fillRect(0,0,t,t),i.strokeStyle="rgba(0,10,30,0.55)",i.lineWidth=3;for(let s=0;s<24;s++){let r=s/24*Math.PI*2;i.beginPath(),i.moveTo(e+Math.cos(r)*e*.32,e+Math.sin(r)*e*.32),i.lineTo(e+Math.cos(r)*e*.95,e+Math.sin(r)*e*.95),i.stroke()}for(let s of[.45,.7,.93])i.beginPath(),i.arc(e,e,e*s,0,Math.PI*2),i.stroke()}),Kh)}var lm=new R,cm=new R,ol=new R,cl=class{constructor(t){this.units=t,this.data={}}tri(t,e,n,s,r){let o=this.data[t]||(this.data[t]=[]);lm.set(n[0]-e[0],n[1]-e[1],n[2]-e[2]),cm.set(s[0]-e[0],s[1]-e[1],s[2]-e[2]),ol.crossVectors(lm,cm),!(ol.lengthSq()<1e-10)&&(r&&ol.x*r[0]+ol.y*r[1]+ol.z*r[2]<0?o.push(...e,...s,...n):o.push(...e,...n,...s))}quad(t,e,n,s,r,o){this.tri(t,e,n,s,o),this.tri(t,e,s,r,o)}box(t,e,n,s=""){let[r,o,a]=e,[l,c,h]=n;s.includes("px")||this.quad(t,[l,o,a],[l,c,a],[l,c,h],[l,o,h],[1,0,0]),s.includes("nx")||this.quad(t,[r,o,a],[r,c,a],[r,c,h],[r,o,h],[-1,0,0]),s.includes("py")||this.quad(t,[r,c,a],[l,c,a],[l,c,h],[r,c,h],[0,1,0]),s.includes("ny")||this.quad(t,[r,o,a],[l,o,a],[l,o,h],[r,o,h],[0,-1,0]),s.includes("pz")||this.quad(t,[r,o,h],[l,o,h],[l,c,h],[r,c,h],[0,0,1]),s.includes("nz")||this.quad(t,[r,o,a],[l,o,a],[l,c,a],[r,c,a],[0,0,-1])}prism(t,e,n,s,r,o=null){let a=0,l=0;for(let[h,f]of t)a+=h,l+=f;a/=t.length,l/=t.length;let c=t.length;for(let h=0;h<c;h++){let[f,u]=t[h],[d,m]=t[(h+1)%c],g=[(f+d)/2-a,0,(u+m)/2-l];s&&this.quad(s,[f,e,u],[d,e,m],[d,n,m],[f,n,u],g)}for(let h=1;h<c-1;h++){let f=t[0],u=t[h],d=t[h+1];r&&this.tri(r,[f[0],n,f[1]],[u[0],n,u[1]],[d[0],n,d[1]],[0,1,0]),o&&this.tri(o,[f[0],e,f[1]],[u[0],e,u[1]],[d[0],e,d[1]],[0,-1,0])}}geo(t,e,n){let s=(e.index?e.toNonIndexed():e).clone();n&&s.applyMatrix4(n);let r=s.attributes.position.array,o=this.data[t]||(this.data[t]=[]);for(let a=0;a<r.length;a++)o.push(r[a])}build(t,e){let n={};for(let[s,r]of Object.entries(this.data)){if(!r.length)continue;let o=new oe;o.setAttribute("position",new zt(r,3)),o.computeVertexNormals(),nl(o,this.units[s]||40);let a=new It(o,e[s]);t.add(a),n[s]=a}return n}};function ed(i,t,e,n,s,r,o=6,a=6){let{z0:l,z1:c,xr:h}=s,f=r>=0?1:-1,u=(d,m,g)=>[d,n(d,m)+g,m];for(let d=0;d<o;d++){let m=wi(l,c,d/o),g=wi(l,c,(d+1)/o),[p,x]=h(m),[y,v]=h(g),M=(b,w)=>{let A=[];for(let F=0;F<=a;F++)A.push(wi(b,w,F/a));return b<0&&w>0&&(A.push(0),A.sort((F,B)=>F-B)),A},T=M(p,x),E=M(y,v),_=Math.min(T.length,E.length);for(let b=0;b<_-1;b++)i.quad(t,u(T[b],m,r),u(T[b+1],m,r),u(E[b+1],g,r),u(E[b],g,r),[0,f,0]);e&&(i.quad(e,u(p,m,-f*.6),u(y,g,-f*.6),u(y,g,r),u(p,m,r),[-1,0,0]),i.quad(e,u(x,m,-f*.6),u(v,g,-f*.6),u(v,g,r),u(x,m,r),[1,0,0]))}if(e)for(let[d,m]of[[l,-1],[c,1]]){let[g,p]=h(d),x=g<0&&p>0?[g,0,p]:[g,p];for(let y=0;y<x.length-1;y++)i.quad(e,u(x[y],d,-f*.6),u(x[y+1],d,-f*.6),u(x[y+1],d,r),u(x[y],d,r),[0,0,m])}}function ki(i,t,e,n,s,r,o){let l={z0:n.z0-1.5,z1:n.z1+1.5,xr:c=>{let[h,f]=n.xr(c);return[h-1.5,f+1.5]}};ed(i,"edge",null,e,l,s*.6,r,o),ed(i,t,"edge",e,n,s,r,o)}function jf(i,t,e,n,s,r,o,a=16){let l=s[0]-n[0],c=s[1]-n[1],h=Math.hypot(l,c),f=-c/h*r*.5,u=l/h*r*.5,d=o>=0?1:-1;for(let m=0;m<a;m++){let g=m/a,p=(m+1)/a,x=n[0]+l*g,y=n[1]+c*g,v=n[0]+l*p,M=n[1]+c*p,T=(E,_)=>[E,e(E,_)+o,_];Math.abs(e(x+f,y+u)-e(x-f,y-u))>r*.7||Math.abs(e(v,M)-e(x,y))>h/a||i.quad(t,T(x-f,y-u),T(x+f,y+u),T(v+f,M+u),T(v-f,M-u),[0,d,0])}}function um(){let i=new ve;i.name="destroyer";let t=YM(),e=ZM(),n={deck:new Ht({color:13685720,map:t.map,bumpMap:t.bump,bumpScale:1.1,metalness:.35,roughness:.78}),deckLo:new Ht({color:15264494,map:t.map,bumpMap:t.bump,bumpScale:1.1,metalness:.3,roughness:.8,emissive:16777215,emissiveMap:t.map,emissiveIntensity:.16}),deckHi:new Ht({color:16053751,map:t.map,bumpMap:t.bump,bumpScale:1.1,metalness:.3,roughness:.75}),wall:Xh(12764876,16769720,1.1),trench:Xh(6053992,16766628,1.5),dark:Xh(8159368,16765088,.35),nozzle:new Ht({color:4869976,metalness:.85,roughness:.35,side:Fe}),hangar:new Ht({color:9208968,map:t.map,bumpMap:t.bump,bumpScale:.8,metalness:.4,roughness:.7,emissive:2755076,emissiveIntensity:1}),hangarDark:new Ht({color:4867144,map:t.map,metalness:.6,roughness:.55}),hangarLight:el(16734758,.95),frame:new Oe({color:16724e3}),edge:new Ht({color:3948616,metalness:.3,roughness:.85}),void:new Ht({color:1447964,metalness:.2,roughness:.95}),tWall:new Ht({color:13817306,map:e.map,emissive:16769720,emissiveMap:e.emissive,emissiveIntensity:.55,bumpMap:e.bump,bumpScale:1,metalness:.4,roughness:.8})},s={edge:40,tWall:44,void:40,deck:96,deckLo:96,deckHi:96,wall:34,trench:30,dark:40,hangar:50,hangarDark:40,hangarLight:40,frame:40},r=new cl(s),o=[],a=(I,D)=>o.push({min:new R(...I),max:new R(...D)}),l=[[-340,0],[-310,0],[-280,0],[-250,0],[-235,0],[-210,0],[dn-4,0],[dn,0],[-180,0],[-180,2.5],[-165,2.5],[Ls,2.5],[-125,2.5],[-100,2.5],[-75,2.5],[-56,2.5],[Ds,2.5],[lr,2.5],[-20,2.5],[5,2.5],[5,5],[30,5],[60,5],[80,5],[cr,5],[120,5],[ll,5],[170,5],[200,5]],c=["deck","dark","deck","deck","dark","trench","dark","deck","deckLo","deckLo","flat"],h=I=>[[0,I.R],[I.xi,I.yT(I.xi)+I.st],[I.xi+I.ins*.18,I.yT(I.xi+I.ins*.18)],[I.hw,I.E],[I.hw,I.E-I.lip],[I.hw-I.d,I.E-I.lip],[I.hw-I.d,-I.E+I.lip],[I.hw,-I.E+I.lip],[I.hw,-I.E],[I.xj,I.yj],[I.kw,I.yk],[0,I.yk]],f=(I,D)=>{let U=h(I),X=[];for(let V=0;V<U.length;V++)X.push({p:[U[V][0],U[V][1],D(U[V][0])],seg:c[Math.min(V,10)]});for(let V=U.length-2;V>=1;V--)X.push({p:[-U[V][0],U[V][1],D(-U[V][0])],seg:c[V-1]});return X},u=l.map(([I,D])=>({z:I,prm:tn(I,D),pts:f(tn(I,D),()=>I)})),d=tn(Ti,5);u.push({z:bo,prm:d,chev:!0,pts:f(d,I=>rl(I))});for(let I=0;I<u.length-1;I++){let D=u[I],U=u[I+1],X=D.pts.length,V=D.z>=dn&&U.z<=cr;for(let W=0;W<X;W++){let k=D.pts[W],L=D.pts[(W+1)%X],ct=U.pts[W],st=U.pts[(W+1)%X],_t=k.seg;if(_t==="flat"){if(V)continue;_t="deckLo"}let rt;if(D.z===U.z&&!U.chev)rt=[0,0,-1];else{let Et=st.p[0]-ct.p[0],St=st.p[1]-ct.p[1];Math.abs(Et)+Math.abs(St)<1e-6&&(Et=L.p[0]-k.p[0],St=L.p[1]-k.p[1]),rt=[-St,Et,0]}r.quad(_t,k.p,L.p,st.p,ct.p,rt)}}{let I=u[u.length-1].pts,D=[0,0,bo];for(let U=0;U<I.length;U++)r.tri("edge",D,I[U].p,I[(U+1)%I.length].p,[0,0,1])}{let I=(bo-Ti)/td,D=Math.hypot(I,1),U=(ct,st,_t,rt)=>[ct*(st+I/D*rt),_t,rl(st)+rt/D],X=ct=>fn(ct,Ti,d),V=ct=>Qe(ct,Ti,d),W=(ct,st,_t,rt,Et,St,qt)=>{for(let P of[1,-1]){let S=[[_t,Et(_t)],[rt,Et(rt)],[rt,St(rt)],[_t,St(_t)]];if(r.quad(ct,...S.map(([J,xt])=>U(P,J,xt,qt)),[P*I,0,1]),!st)continue;let N=(_t+rt)/2,K=(Et(N)+St(N))/2;for(let J=0;J<4;J++){let[xt,Mt]=S[J],[nt,ht]=S[(J+1)%4];r.quad(st,U(P,xt,Mt,0),U(P,nt,ht,0),U(P,nt,ht,qt),U(P,xt,Mt,qt),[P*((xt+nt)/2-N),(Mt+ht)/2-K,0])}}},k=ct=>()=>ct;W("wall","dark",.4,158,ct=>X(ct)-3.2,ct=>X(ct)-.2,1.2),W("wall","dark",.4,158,ct=>V(ct)+.2,ct=>V(ct)+3.2,1.2);let L=[101,113,125,137,149];for(let ct of L)W("wall","dark",ct-.9,ct+.9,st=>V(st)+3.2,st=>X(st)-3.2,2.2);W("trench","trench",100,157,k(-.9),k(.9),1.8);for(let ct=0;ct<L.length;ct++){let st=L[ct]+1.6,_t=(L[ct+1]||158)-1.6;W("dark","edge",st,_t,k(1.8),rt=>X(rt)-4,.8),W("dark","edge",st,_t,rt=>V(rt)+4,k(-1.8),.8),W("dark",null,st,_t,rt=>X(rt)*.5-.4,rt=>X(rt)*.5+.4,1.1),W("dark",null,st,_t,rt=>V(rt)*.5-.4,rt=>V(rt)*.5+.4,1.1)}W("dark","trench",23,55,k(1.5),ct=>Math.min(26.5,X(ct)-3.2),2.4),W("dark","trench",23,55,ct=>Math.max(-33.5,V(ct)+3.2),k(-3.5),2.4),W("dark","trench",.4,9,k(17.5),ct=>X(ct)-3.2,2.6),W("dark","trench",.4,9,ct=>V(ct)+3.2,k(-25.5),2.6);for(let ct of[22,27,32])W("dark",null,1.5,8,k(ct),k(ct+1.6),2.9);for(let ct of[14,60])W("trench","trench",ct-.8,ct+.8,st=>V(st)+2.6,st=>X(st)-2.6,1.6)}let m=(I,D,U,X,V)=>[[I+V,U],[D-V,U],[D,U+V],[D,X-V],[D-V,X],[I+V,X],[I,X-V],[I,U+V]],g=m(wn.min[0],wn.max[0],wn.min[2],wn.max[2],9),p=m(So.min[0],So.max[0],So.min[2],So.max[2],4);{let I=V=>V.map(([W,k])=>new bt(W,k)),D=(V,W)=>{let k=oi.triangulateShape(I(V),W?[I(W)]:[]),L=W?[...V,...W]:V;for(let[ct,st,_t]of k){let rt=Et=>[L[Et][0],-Eo(L[Et][1]),L[Et][1]];r.tri("deckLo",rt(ct),rt(st),rt(_t),[0,-1,0])}},U=(V,W)=>[[-al(V),V],[al(V),V],[al(W),W],[-al(W),W]];D(U(dn,Ls),p),D(U(Ls,Ds),g),D(U(Ds,lr),null),D(U(lr,cr),null);let X=(V,W)=>{for(let k=0;k<V.length;k++){let[L,ct]=V[k],[st,_t]=V[(k+1)%V.length],rt=Math.hypot(st-L,_t-ct),Et=(_t-ct)/rt*W,St=-(st-L)/rt*W,qt=-Eo(ct)-.35,P=-Eo(_t)-.35;r.quad("frame",[L,qt,ct],[st,P,_t],[st+Et,P,_t+St],[L+Et,qt,ct+St],[0,-1,0])}};X(g.slice().reverse(),-2.2),X(p.slice().reverse(),-1.4)}for(let I of[1,-1]){jf(r,"dark",Qe,[I*28,Un+18],[I*150,197],4,-1.1,28),jf(r,"dark",Qe,[I*30,Un-8],[I*99,Un-52],4,-1.1,20),jf(r,"dark",Qe,[I*7,Un+31],[I*7,252],3,-1,24),ed(r,"dark","dark",Qe,{z0:70,z1:102,xr:D=>I>0?[64+(102-D)*.2,94-(102-D)*.2]:[-94+(102-D)*.2,-64-(102-D)*.2]},-.6,3,4);for(let D of[-1,0,1]){let U=I*(79+D*8),X=88,V=Qe(U,X)-.6;r.box("wall",[U-2.2,V-2.2,X-3],[U+2.2,V+1,X+3]),r.box("dark",[U-1.2,V-1.6,X-9],[U-.4,V-.8,X-3]),r.box("dark",[U+.4,V-1.6,X-9],[U+1.2,V-.8,X-3])}ki(r,"deckHi",Qe,{z0:134,z1:168,xr:()=>I>0?[88,114]:[-114,-88]},-.8,3,3),ki(r,"deckHi",Qe,{z0:-30,z1:22,xr:D=>I>0?[62+(22-D)*.1,84-(22-D)*.25]:[-84+(22-D)*.25,-62-(22-D)*.1]},-.7,3,3),ki(r,"deckHi",Qe,{z0:-128,z1:-80,xr:D=>{let U=tn(D).hw;return I>0?[U*.62,U*.82]:[-U*.82,-U*.62]}},-.7,3,3),ki(r,"deckHi",Qe,{z0:-250,z1:-205,xr:D=>{let U=tn(D).hw;return I>0?[U*.3,U*.7]:[-U*.7,-U*.3]}},-.6,3,3),ki(r,"deckHi",Qe,{z0:120,z1:186,xr:()=>I>0?[40,66]:[-66,-40]},-.7,3,3);for(let[D,U]of[[6,18],[21,31]]){let X=I>0?D:-U,V=I>0?U:-D;r.box("dark",[X,Fn-.8,-26],[V,Fn+.2,Un-31]);for(let W=-24;W<Un-32;W+=3)r.box("wall",[X+.6,Fn-1.5,W],[V-.6,Fn-.6,W+1.2])}r.box("dark",[I>0?40:-44,Fn-1,lr],[I>0?44:-40,Fn+.2,cr-4]),r.box("dark",[I>0?40:-44,Ie-1,Ls+4],[I>0?44:-40,Ie+.2,Ds])}r.box("wall",[-21,-27.6,dn-3.4],[21,-20.6,dn-.6]),r.box("void",[-18,-25.8,dn-3.9],[18,-22.2,dn-1.2]);for(let I of[1,-1])r.box("dark",[I*25-1,-28.6,dn-2],[I*25+1,-18.5,dn+2]);{let[I,,D]=wn.min,[U,,X]=wn.max;r.box("wall",[I-6,Ie-1.2,D-6],[U+6,Ie+.1,D-2.4]),r.box("wall",[I-6,Ie-1.2,X+2.4],[U+6,Ie+.1,X+6]);for(let V of[1,-1]){r.box("wall",[V>0?U+2.4:I-6,Ie-1.2,D-2.4],[V>0?U+6:I-2.4,Ie+.1,X+2.4]);for(let W=D+2;W<X-2;W+=6)r.box("dark",[V>0?U+3:I-5.4,Ie-1.9,W],[V>0?U+5.4:I-3,Ie-1.2,W+2.5])}}ki(r,"deckHi",fn,{z0:-292,z1:-240,xr:I=>[-6-(I+292)*.08,6+(I+292)*.08]},.9,4,4),ki(r,"deckHi",fn,{z0:-178,z1:-104,xr:()=>[-24,24]},.9,5,6);for(let I of[1,-1])ki(r,"deckHi",fn,{z0:-92,z1:28,xr:D=>{let U=tn(D).hw-18;return I>0?[18,Math.min(86,U)]:[-Math.min(86,U),-18]}},.9,6,6),ki(r,"deckHi",fn,{z0:-210,z1:-150,xr:()=>I>0?[20,34]:[-34,-20]},.8,3,3);for(let I of[1,-1])for(let D=-300;D<196;D+=24){let U=tn(D);if(U.hw<12)continue;let X=U.hw-U.d,V=U.hw-.4,W=U.E-U.lip;r.box("dark",[I>0?X:-V,-W,D-.8],[I>0?V:-X,W,D+.8])}let x=(I,D,U)=>Math.min(D,rl(I)-U),y=(I,D,U,X,V,W)=>{let k=[];for(let[Et,St]of X)k.push([Et,St]);for(let Et of[I,I*.5,0,-I*.5,-I])k.push([Et,x(Et,V,W)]);for(let Et=X.length-1;Et>=1;Et--)k.push([-X[Et][0],X[Et][1]]);r.prism(k,D,U-1.6,"tWall",null);let L=0,ct=0;for(let[Et,St]of k)L+=Et,ct+=St;L/=k.length,ct/=k.length;let st=k.map(([Et,St])=>{let qt=Et-L,P=St-ct,S=Math.hypot(qt,P)||1;return[Et+qt/S*2.2,St+P/S*2.2]});r.prism(st,U-1.6,U,"edge","edge"),r.prism(k,U,U+.3,"dark","deck");let _t=X[X.length-1][1];a([-I,D,_t],[I,U-.2,x(I,V,W)]);let rt=Et=>{for(let St=0;St<X.length-1;St++){let[qt,P]=X[St],[S,N]=X[St+1];if(Et<=S)return wi(P,N,jh((Et-qt)/Math.max(S-qt,1e-6),0,1))}return _t};for(let Et of[.25,.5,.75,1]){let St=I*Et,qt=rt(St);_t-qt>2&&a([-St,D,qt],[St,U-.2,_t])}for(let Et of[.35,.7]){let St=I*Et;x(St,V,W)-x(I,V,W)>2&&a([-St,D,x(I,V,W)],[St,U-.2,x(St,V,W)])}return k};y(100,6,29,[[0,32],[60,40],[100,52]],236,6),y(80,10,44,[[0,-36],[60,14],[80,14]],240,5),y(62,14,58,[[0,12],[62,24]],238,5),y(48,20,70,[[0,40],[48,46]],232,5),y(34,30,81,[[0,70],[34,74]],222,5);for(let I of[1,-1]){let D=[[0,60],[5,64],[5,160],[0,166]].map(([X,V])=>[I*(80+X),V]);I<0&&D.reverse(),r.prism(D,29,39,"tWall","deck");let U=[[0,100],[4,104],[4,200],[0,206]].map(([X,V])=>[I*(62+X),V]);I<0&&U.reverse(),r.prism(U,44,53,"tWall","deck")}for(let I of[1,-1])for(let D of[78,102,126,150]){let U=I*89;r.box("dark",[U-7,29.3,D-7],[U+7,30.6,D+7]),r.box("trench",[U-5.6,30.6,D-5],[U+5.6,34.6,D+6]),r.box("wall",[U-4,34.6,D-3.4],[U+4,35.8,D+4.6]);for(let X of[-2,2])r.box("dark",[U+X-.55,31.8,D-13],[U+X+.55,32.9,D-4.2])}let v=I=>I.map(([D,U])=>[-D,U]).reverse(),M=(I,D,U,X="deckHi",V="dark")=>{r.prism(I,D,D+U,V,X),r.prism(v(I),D,D+U,V,X)};for(let[I,D,U,X]of[[100,20,27,[[70,100],[150,186]]],[80,29,42,[[182,216]]],[62,44,56,[[38,80]]],[48,58,68,[[62,98],[140,178]]],[34,70,79,[[92,122],[160,196]]]])for(let[V,W]of X)for(let k of[1,-1]){let L=k>0?I-1:-I-3.2,ct=k>0?I+3.2:-I+1;r.box("tWall",[L,D,V],[ct,U-1.2,W],"py"),r.box("dark",[L-.4,U-1.2,V-.4],[ct+.4,U,W+.4]);for(let st=V+5;st<W-2;st+=7)r.box("dark",[k>0?ct:L-.6,D+.5,st],[k>0?ct+.6:L,U-1.4,st+1.2]);a([Math.min(L,ct),D,V],[Math.max(L,ct),U,W])}M([[6,-24],[30,-4],[30,8],[6,8]],44.3,1.1),M([[40,2],[58,12],[58,14],[40,14]],44.3,1.6,"wall"),M([[66,30],[76,30],[76,50],[66,50]],44.3,2.2,"wall"),M([[66,170],[76,170],[76,230],[66,230]],44.3,1.2),M([[16,26],[32,28],[32,36],[16,36]],58.3,1.4);for(let I of[118,150,182,214])M([[51,I],[58,I],[58,I+14],[51,I+14]],58.3,2.2,"wall");M([[8,52],[24,54],[24,62],[8,62]],70.3,1.4);for(let I of[104,132,200])M([[37,I],[44,I],[44,I+12],[37,I+12]],70.3,2,"wall");{let I=Ps([{z:84,pts:[[12,85.6],[22,81.3],[-22,81.3],[-12,85.6]]},{z:162,pts:[[12,85.6],[22,81.3],[-22,81.3],[-12,85.6]]}],{});r.geo("wall",I),a([-17,81,84],[17,85.4,162]);for(let[D,U,X,V,W]of[[0,96,10,8,1.6],[0,120,6,16,2.4],[-7,146,4,8,1.6],[7,146,4,8,1.6]])r.box("dark",[D-X/2,85.4,U-V/2],[D+X/2,85.4+W,U+V/2]);M([[24,78],[31,80],[31,100],[24,100]],81.3,1.2),M([[24,170],[31,170],[31,212],[24,212]],81.3,1.6,"wall")}for(let[I,D,U,X,V]of[[0,30,12,8,2.5],[-40,70,7,7,2],[40,70,7,7,2]]){let W=(D<60?58:70)+.3;r.box("wall",[I-U/2,W,D-X/2],[I+U/2,W+V,D+X/2])}for(let I of[1,-1])r.box("wall",[I>0?84:-92,29.3,170],[I>0?92:-84,31.5,184]);let T=(I,D,U,X,V,W)=>{let k=[[D,X],[U,X],[D,V],[U,V]].map(([L,ct])=>fn(L,ct));r.box(I,[D,Math.min(...k)-.3,X],[U,Math.max(...k)+W,V])};for(let I=-290;I<190;I+=30){let D=I+23;if(!(D>-100&&I<34))for(let U of[1,-1])ki(r,"deckHi",fn,{z0:I,z1:D,xr:X=>{let V=tn(X),W=Math.max(V.xi-17,X>26?104:4),k=V.xi-3;return U>0?[W,Math.max(W+1,k)]:[-Math.max(W+1,k),-W]}},1,2,2)}{let I=je(913),D=[];for(let W of[-250,-160,-75,30,110,170]){let k=tn(W);D.push([k.xi+k.ins*.5,W])}let U=(W,k)=>k>26&&W<106||W<82&&k>-38+50/60*W||W<8&&k>-134&&k<-106,X=0;for(let W=0;W<600&&X<46;W++){let k=-300+I()*490,L=tn(k),ct=1.6+I()*4,st=2+I()*6,_t=.5+I()*1,rt=3+I()*Math.max(1,L.xi-6-ct);if(rt+ct>L.xi-1.5||U(rt,k)||U(rt+ct,k+st)||U(rt,k+st)||U(rt+ct,k)||D.some(([St,qt])=>Math.abs(St-rt-ct/2)<10&&Math.abs(qt-k-st/2)<10))continue;let Et=I()<.5?"dark":"wall";T(Et,rt,rt+ct,k,k+st,_t),T(Et,-rt-ct,-rt,k,k+st,_t),X++}let V=(W,k,L,ct,st,_t)=>{let rt=[[k,ct],[L,ct],[k,st],[L,st]].map(([Et,St])=>Qe(Et,St));r.box(W,[k,Math.min(...rt)-_t,ct],[L,Math.max(...rt)+.3,st])};X=0;for(let W=0;W<600&&X<26;W++){let k=-300+I()*480,L=tn(k),ct=2+I()*6,st=2+I()*8,_t=.6+I()*1,rt=(L.keel>0?L.xj:4)+2,Et=rt+I()*Math.max(1,L.hw-L.d-3-ct-rt);if(Et+ct>L.hw-L.d-2||Math.hypot(Et,k-Un)<36||k>60&&k<110&&Et>58&&Et<100||[-200,-45,85,170].some(qt=>Math.abs(qt-k-st/2)<12&&Math.abs(Et+ct/2-(L.xj+(L.hw-L.xj)*.45))<16))continue;let St=I()<.4?"dark":"wall";V(St,Et,Et+ct,k,k+st,_t),V(St,-Et-ct,-Et,k,k+st,_t),X++}}for(let[I,D]of[[-176,-112],[-60,-30],[8,26],[120,150]])for(let U of[1,-1])for(let V=0;V<6;V++){let W=wi(I,D,V/6),k=wi(I,D,(V+1)/6),L=tn(W),ct=tn(k),st=Math.min(L.E,ct.E)-Math.max(L.lip,ct.lip)-.4,_t=U*(L.hw-1.4),rt=U*(ct.hw-1.4),Et=U*(L.hw-L.d),St=U*(ct.hw-ct.d);r.quad("wall",[_t,-st,W],[rt,-st,k],[rt,st,k],[_t,st,W],[U,0,0]),r.quad("dark",[Et,st,W],[St,st,k],[rt,st,k],[_t,st,W],[0,1,0]),r.quad("dark",[Et,-st,W],[St,-st,k],[rt,-st,k],[_t,-st,W],[0,-1,0]),V===0&&r.quad("dark",[Et,-st,W],[_t,-st,W],[_t,st,W],[Et,st,W],[0,0,-1]),V===5&&r.quad("dark",[St,-st,k],[rt,-st,k],[rt,st,k],[St,st,k],[0,0,1])}r.box("wall",[-2.5,fn(0,-120)-.5,-130],[2.5,fn(0,-120)+2.2,-110]),r.prism([[-11,168],[11,168],[13,200],[-13,200]],76,96,"tWall",null),a([-11,78,170],[11,95,198]);{let I=Ps([{z:196,pts:[[13,106],[13,76],[-13,76],[-13,106]]},{z:259,pts:[[24,38],[24,28],[-24,28],[-24,38]]}],{});r.geo("wall",I),a([-12,78,198],[12,90,212]),a([-14,58,212],[14,72,228]),a([-17,44,228],[17,56,244])}let E=[],_=[],b=new Oe({map:$M(),color:12576511,transparent:!0,blending:Ke,depthWrite:!1}),w=[],A=[],F=(I,D,U)=>{let X=Math.abs(I)+U+4,V=Math.min(rl(Math.max(0,Math.abs(I)-U-4)),bo),W=rl(X)-8;r.box("edge",[I-U-4,D-U-4,W],[I+U+4,D+U+4,V+2]);let k=V+2,L=U*.95,ct=new pe(U*1,U*1.12,L,32,1,!0);ct.rotateX(Math.PI/2),ct.translate(I,D,k+L/2),E.push(ct);let st=new xn(U*1.1,U*.08,6,32);st.translate(I,D,k+L),E.push(st);let _t=new Ve(U,32);_t.translate(I,D,k+1.5),_.push(_t);let rt=new Ve(U*.96,32);rt.translate(I,D,k+2),w.push(rt);let Et=an(7128831,U*4.6);Et.position.set(I,D,k+L+U*.4),i.add(Et),A.push(Et),U>10&&a([I-U*.68,D-U*.68,k-4],[I+U*.68,D+U*.68,k+L-1])};F(0,-4,19),F(-76,-4,19),F(76,-4,19);for(let I of[-1,1])F(I*38,12,8),F(I*38,-18,8);let B=I=>I.map(D=>{let U=D.index?D.toNonIndexed():D;for(let X of Object.keys(U.attributes))["position","normal","uv"].includes(X)||U.deleteAttribute(X);return U});i.add(new It(He(B(E)),n.nozzle)),i.add(new It(He(B(_)),new Oe({color:661030}))),i.add(new It(He(B(w)),b));let Q=new Ht({color:13948892,map:t.map,metalness:.45,roughness:.45,flatShading:!0});{let I=new Ce(30,32,8,0,Math.PI*2,Math.PI/2,Math.PI/2);r.geo("dark",I,new le().makeTranslation(0,Fn,Un).multiply(new le().makeScale(1,.3,1)));let D=V=>Fn-9*Math.sqrt(Math.max(0,1-(V/30)**2))-.35;for(let V=0;V<16;V++){let W=V/16*Math.PI*2,k=Math.cos(W),L=Math.sin(W),ct=.8;for(let st=0;st<4;st++){let _t=20+st*2.5,rt=_t+2.5,Et=(St,qt)=>[k*St-L*qt,D(St),Un+L*St+k*qt];r.quad("wall",Et(_t,-ct),Et(_t,ct),Et(rt,ct),Et(rt,-ct),[0,-1,0])}}let U=new xn(20.5,.9,6,32);U.rotateX(Math.PI/2),r.geo("wall",U,new le().makeTranslation(0,D(20.5)+.2,Un));let X=new It(new Ce(19,24,10,0,Math.PI*2,Math.PI/2,Math.PI/2),Q);X.scale.set(1,.62,1),X.position.set(0,Fn-2.5,Un),i.add(X),a([-13,Fn-14,Un-13],[13,Fn-4,Un+13]),a([-21,Fn-7,Un-21],[21,Fn,Un+21])}let H=(I,D)=>{let[U,,X]=I.min,[V,W,k]=I.max,L=-Eo(X),ct=-Eo(k);r.quad("hangar",[U,W,X],[V,W,X],[V,W,k],[U,W,k],[0,-1,0]),r.quad("hangar",[U,L,X],[U,W,X],[U,W,k],[U,ct,k],[1,0,0]),r.quad("hangar",[V,L,X],[V,W,X],[V,W,k],[V,ct,k],[-1,0,0]),r.quad("hangar",[U,L,X],[V,L,X],[V,W,X],[U,W,X],[0,0,1]),r.quad("hangar",[U,ct,k],[V,ct,k],[V,W,k],[U,W,k],[0,0,-1]),D&&(r.box("hangarLight",[U+.2,W-6,X+2],[U+.7,W-5,k-2]),r.box("hangarLight",[V-.7,W-6,X+2],[V-.2,W-5,k-2]))};H(wn,!0),H(So,!0);{let[I,D,U]=wn.min,[X,V,W]=wn.max;for(let k=U+10;k<W-3;k+=14)r.box("hangarDark",[I,V-2.4,k-1.4],[X,V,k+1.4]);for(let k of[-16,16])r.box("hangarDark",[k-1.4,V-2,U],[k+1.4,V,W]);for(let k=U+8;k<W-2;k+=10)r.box("hangarDark",[I,D+1,k-.9],[I+1.4,V,k+.9]),r.box("hangarDark",[X-1.4,D+1,k-.9],[X,V,k+.9]);for(let k of[-1,1]){let L=k<0?I:X-3.2,ct=k<0?I+3.2:X;r.box("hangarDark",[L,D+9,U],[ct,D+10,W]),r.box("hangarLight",[k<0?I+3.2:X-3.5,D+9.2,U+1],[k<0?I+3.5:X-3.2,D+9.8,W-1])}for(let k=U+12;k<W-26;k+=14)for(let L of[-8,8])r.box("hangarDark",[L-3,V-4.5,k-2],[L+3,V-2.4,k+2]),r.box("hangarLight",[L-2,V-4.8,k-1],[L+2,V-4.5,k+1]);for(let k of[U+17,U+45])r.box("hangarLight",[-3,V-.4,k-5],[3,V-.1,k+5]);r.box("hangarLight",[I+4,D+2,W-.6],[X-4,D+3,W-.2]),r.box("hangarLight",[I+4,D+2,U+.2],[X-4,D+3,U+.6])}let $=new Mi(16738864,3,150,1.2);$.position.set(0,-24,(wn.min[2]+wn.max[2])/2),i.add($);let tt=new ve;tt.position.set(0,-23.5,wn.max[2]-12);let et=new Ht({color:3346688,emissive:16747040,emissiveIntensity:2.5}),ft=new It(new no(6.5,1),et);tt.add(ft);let j=new Ht({color:5919832,metalness:.9,roughness:.3}),pt=[];for(let[I,D]of[[0,Math.PI/2],[Math.PI/2,0],[Math.PI/2,Math.PI/4],[Math.PI/2,-Math.PI/4]]){let U=new xn(9.2,.6,6,28);U.rotateX(I),U.rotateY(D),pt.push(U)}let vt=new pe(2.2,3.2,5,10);vt.translate(0,8.6,0),pt.push(vt);let Bt=new pe(1.2,1.2,7.5,8);Bt.rotateX(Math.PI/2),Bt.translate(0,0,12.5),pt.push(Bt),tt.add(new It(He(B(pt)),j));let kt=an(16742944,36);tt.add(kt),i.add(tt),r.build(i,n);let O=new ve;O.name="bridge";{let I=(W,k,L)=>{let ct=(k+L)/2;return[[W-7,L],[W,ct],[W-7,k],[-W+7,k],[-W,ct],[-W+7,L]]},D=Ps([{z:156,pts:I(50,108,121)},{z:165,pts:I(56,92,121.5)},{z:199,pts:I(56,92,121.5)},{z:207,pts:I(50,99,120)}],{unit:34});O.add(new It(D,n.wall));let U=new cl(s);U.prism([[-42,160],[42,160],[48,168],[48,198],[42,204],[-42,204],[-48,198],[-48,168]],121.4,122.4,"dark","deck"),U.box("wall",[-14,122.4,176],[14,125.4,194]),U.box("dark",[-9,125.4,180],[9,127,190]);for(let W of[-10,-4,4,10])U.box("dark",[W-.4,125.4,184],[W+.4,134,184.8]);U.box("dark",[-16,133.6,183.8],[16,134.4,185]),U.box("trench",[-56.4,103,170],[-55.6,109,194]),U.box("trench",[55.6,103,170],[56.4,109,194]),U.build(O,n);let X=j0(28,1,{pw:40,ph:44,frame:"#3a3e46",litProb:.8,seed:23}),V=new It(new Jn(84,8),new Ht({map:X.map,emissive:16777215,emissiveMap:X.emissive,emissiveIntensity:1.5,metalness:.7,roughness:.15}));V.position.set(0,114.6,155.8),V.rotation.y=Math.PI,O.add(V)}i.add(O),a([-54,93,166],[54,121,198]),a([-44,109,158],[44,120,166]);let mt=[],wt=new no(8.5,2);for(let I of[-1,1]){let D=new ve;D.name="shieldGen";let U=I*42,X=174,V=new It(new pe(4.2,5.6,6,12),n.dark);V.position.set(U,125,X),D.add(V);let W=new It(wt,Q);W.position.set(U,134,X),D.add(W),i.add(D),mt.push({object:D,center:new R(U,132,X),radius:11.5}),a([U-5.8,122.5,X-5.8],[U+5.8,139.5,X+5.8])}let Pt=new ve;Pt.name="hangarSystem";{let I=new cl(s),D=Zh;I.box("dark",[-14,Ie-4,D-4.5],[14,Ie,D+4.5]),I.box("wall",[-10,Ie-6,D-3],[10,Ie-4,D+3]);for(let W of[-12,12])I.box("dark",[W-1.6,Ie-8,D-2.5],[W+1.6,Ie-4,D+2.5]);I.box("frame",[-13,Ie-4.3,D-4.9],[13,Ie-3.9,D-4.5]),I.build(Pt,n);let U=[];for(let W of[-6,0,6]){let k=new pe(2.2,2.9,3,14);k.translate(W,Ie-7.5,D),U.push(k)}Pt.add(new It(He(B(U)),n.nozzle));let X=[];for(let W of[-6,0,6]){let k=new Ve(1.9,16);k.rotateX(Math.PI/2),k.translate(W,Ie-9.1,D),X.push(k)}Pt.add(new It(He(B(X)),el(16742960)));let V=an(16738856,12);V.position.set(0,Ie-10,D),Pt.add(V)}i.add(Pt),a([-14,Ie-3.8,Zh-4.5],[14,Ie,Zh+4.5]);let Tt=[wn,So].map(I=>[I.min,I.max]),Wt=(I,D)=>{let U=[[I,D]];for(let X of Tt){let V=[];for(let[W,k]of U){let L=X[0].map((st,_t)=>Math.max(st,W[_t])),ct=X[1].map((st,_t)=>Math.min(st,k[_t]));if(ct[0]-L[0]>0&&ct[1]-L[1]>0&&ct[2]-L[2]>0){let st=W,_t=k,rt=(Et,St)=>{St[0]-Et[0]>.01&&St[1]-Et[1]>.01&&St[2]-Et[2]>.01&&V.push([Et,St])};rt([st[0],st[1],st[2]],[L[0],_t[1],_t[2]]),rt([ct[0],st[1],st[2]],[_t[0],_t[1],_t[2]]),rt([L[0],st[1],st[2]],[ct[0],L[1],_t[2]]),rt([L[0],ct[1],st[2]],[ct[0],_t[1],_t[2]]),rt([L[0],L[1],st[2]],[ct[0],ct[1],L[2]]),rt([L[0],L[1],ct[2]],[ct[0],ct[1],_t[2]])}else V.push([W,k])}U=V}for(let[X,V]of U)a(X,V)},ie=[-310,-270,-235,-210,dn,-170,Ls,-125,-100,-78,-56,Ds,lr,-10,15,45,75,cr,120,ll,170,200];for(let I=0;I<ie.length-1;I++){let D=ie[I],U=ie[I+1],X=tn(D,Qf(D,!1)),V=tn(U,Qf(U,!1)),W=Math.min(X.hw,V.hw),k=st=>Math.min(fn(st,D,X),fn(st,U,V)),L=st=>Math.max(Qe(st,D,X),Qe(st,U,V)),ct=Math.min(X.E-X.lip,V.E-V.lip);W>8&&Wt([-(W-Math.max(X.d,V.d)),-ct,D],[W-Math.max(X.d,V.d),ct,U]);for(let st of W>30?[.16,.32,.48,.63,.77,.88,.96]:[.4,.8]){let _t=W*st,rt=k(_t),Et=L(_t);rt-Et>1&&Wt([-_t,Et,D],[_t,rt,U])}}for(let[I,D]of[[200,208],[208,216],[216,224],[224,232],[232,240],[240,248],[248,256]]){let U=td*(1-(D-Ti)/(bo-Ti))*.98;for(let X of[.3,.6,.82,.97]){let V=U*X,W=fn(V,Ti,d),k=Qe(V,Ti,d);V>d.hw-d.d||a([-V,k,I],[V,W,D])}}let Ot=[],ee=(I,D)=>{let X=(fn(I+.5,D)-fn(I-.5,D))/1,V=(fn(I,D+.5)-fn(I,D-.5))/(2*.5);return new R(-X,1,-V).normalize().toArray().map(k=>+k.toFixed(3))},Jt=(I,D)=>{let X=(Qe(I+.5,D)-Qe(I-.5,D))/1,V=(Qe(I,D+.5)-Qe(I,D-.5))/(2*.5);return new R(X,-1,V).normalize().toArray().map(k=>+k.toFixed(3))},it=I=>I.map(D=>+D.toFixed(2));for(let I of[-250,-160,-75,30,110,170]){let D=tn(I);for(let U of[1,-1]){let X=U*(D.xi+D.ins*.5);Ot.push({pos:it([X,fn(X,I,D),I]),up:ee(X,I)})}}for(let I of[-310,-225])Ot.push({pos:it([0,fn(0,I),I]),up:[0,1,0]});Ot.push({pos:[-96,29.3,196],up:[0,1,0]},{pos:[96,29.3,196],up:[0,1,0]}),Ot.push({pos:[-55,58.3,60],up:[0,1,0]},{pos:[55,58.3,60],up:[0,1,0]});for(let I of[-90,-20,100]){let D=tn(I);for(let U of[1,-1])Ot.push({pos:it([U*(D.hw-D.d),0,I]),up:[U,0,0]})}for(let I of[-200,-45,85,170]){let D=tn(I);for(let U of[1,-1]){let X=U*(D.xj+(D.hw-D.xj)*.45);Ot.push({pos:it([X,Qe(X,I,D),I]),up:Jt(X,I)})}}i.userData.colliders=o,i.userData.hangar={min:new R(...wn.min),max:new R(...wn.max)},i.userData.reactor={group:tt,core:ft,mat:et,glow:kt,radius:9},i.userData.launch={pos:new R(0,-27,wn.min[2]+36),dir:new R(0,-1,-.35).normalize()},i.userData.turretMounts=Ot,i.userData.subsystems={bridge:{object:O,center:new R(0,107,181),radius:30},shieldGens:mt,hangarSystem:{object:Pt,center:new R(0,Ie-5.5,Zh),radius:16}},i.userData.engines=A;let Lt=0,Dt=new R;return i.updateMatrixWorld(!0),i.traverse(I=>{if(!I.isMesh)return;let D=I.geometry.attributes.position;for(let U=0;U<D.count;U++)Dt.fromBufferAttribute(D,U).applyMatrix4(I.matrixWorld),Lt=Math.max(Lt,Dt.length())}),i.userData.radius=Math.ceil(Lt+2),i}var fi=254,fl=26,Us=25,tu=2.4,Qn=fi-fl,hl=fi+fl,ym=78,fs=[2.5,1.5,.5,-.5,-1.5,-2.5].map(i=>i*ym),JM=[2,4],ui=78,qe=33,Ns=128,hr=176,ul=40,_m=-.75*Math.PI,nd=9.5*Math.PI/180,id=7*Math.PI/180;function KM(i,t,e,n=tu){let s=Math.cos(e),r=Math.sin(e);return[fi+i*Math.sign(s)*Math.abs(s)**(2/n),t*Math.sign(r)*Math.abs(r)**(2/n)]}function vm(i,t,e=tu){let n=[];for(let s=0;s<=ul;s++)n.push(KM(i,t,_m+s/ul*Math.PI*2,e));return n}function Mm(){let i=vm(fl,Us),t=[0];for(let s=1;s<i.length;s++)t.push(t[s-1]+Math.hypot(i[s][0]-i[s-1][0],i[s][1]-i[s-1][1]));let e=t[t.length-1];return{pts:i,P:e,vAt:s=>{let r=(s-_m)/(Math.PI*2)%1;r<0&&(r+=1);let o=r*ul,a=Math.min(ul-1,Math.floor(o));return(t[a]+(t[a+1]-t[a])*(o-a))/e}}}function To(i,t,e=1){let n=i.length,s=[0];for(let h=1;h<n;h++)s.push(s[h-1]+Math.hypot(i[h][0]-i[h-1][0],i[h][1]-i[h-1][1]));let r=s[n-1]||1,o=[],a=[],l=[];for(let h=0;h<=t;h++){let f=h/t*Math.PI*2,u=Math.sin(f),d=Math.cos(f);for(let m=0;m<n;m++)o.push(i[m][0]*u,i[m][1],i[m][0]*d),a.push(h/t*e,s[m]/r)}for(let h=0;h<t;h++)for(let f=0;f<n-1;f++){let u=h*n+f,d=u+n,m=u+n+1,g=u+1;l.push(u,d,g,m,g,d)}let c=new oe;return c.setAttribute("position",new zt(o,3)),c.setAttribute("uv",new zt(a,2)),c.setIndex(l),c.computeVertexNormals(),c}function Qh(i){let t=[];for(let e of i)t.push(e,e);return t}function fm(i,t,e,n,s,r){let o=[[i,s],[i+r,1],[t-r,1],[t,s]],a=[o[0],o[1]],l=Math.max(2,Math.ceil((t-i-2*r)/.025));for(let g=1;g<l;g++)a.push([o[1][0]+(o[2][0]-o[1][0])*g/l,1]);a.push(o[2],o[3]);let c=ul+1,h=[],f=[];for(let[g,p]of a){let x=vm(fl+e*p,Us+n*p),y=Math.sin(g),v=Math.cos(g);for(let M of x)h.push(M[0]*y,M[1],M[0]*v)}for(let g=0;g<a.length-1;g++)for(let p=0;p<c-1;p++){let x=g*c+p,y=x+c,v=x+c+1,M=x+1;f.push(x,y,M,v,M,y)}let u=new oe;u.setAttribute("position",new zt(h,3)),u.setIndex(f),u.computeVertexNormals();let d=[];for(let[g,p]of[[0,-1],[a.length-1,1]]){let x=a[g][0],y=fi*Math.sin(x),v=fi*Math.cos(x),M=Math.cos(x)*p,T=-Math.sin(x)*p;for(let E=0;E<c-1;E++){let _=(g*c+E)*3,b=(g*c+E+1)*3,w=[y,0,v],A=[h[_],h[_+1],h[_+2]],F=[h[b],h[b+1],h[b+2]],B=A[0]-w[0],Q=A[1]-w[1],H=A[2]-w[2],$=F[0]-w[0],tt=F[1]-w[1],et=F[2]-w[2],ft=Q*et-H*tt,j=B*tt-Q*$;ft*M+j*T>=0?d.push(...w,...A,...F):d.push(...w,...F,...A)}}let m=new oe;return m.setAttribute("position",new zt(d,3)),m.computeVertexNormals(),[u,m]}function jM(i,t,e,n,s,r,o,a){i.fillStyle="#284a2a",i.fillRect(e,n,s,r);let l=["#3c6a33","#4f8a3c","#68a046","#82b656","#477a39","#9ccb68","#2f5a2c"],c=Math.max(8,Math.floor(s*r/9));for(let f=0;f<c;f++){i.fillStyle=l[Math.floor(o()*l.length)];let u=.7+o()*1.8;i.beginPath(),i.ellipse(e+o()*s,n+r*(.2+o()*.85),u*a,u,0,0,Math.PI*2),i.fill()}let h=i.createLinearGradient(0,n,0,n+r);h.addColorStop(0,"rgba(200,225,240,0.5)"),h.addColorStop(.28,"rgba(200,225,240,0.04)"),h.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=h,i.fillRect(e,n,s,r),t.fillStyle="#183014",t.fillRect(e,n,s,r)}function dm(i,t,e,n,s,r,o,a){if(o){let c=i.createLinearGradient(0,n,0,n+r);c.addColorStop(0,"#d2eeff"),c.addColorStop(1,"#5aa8e0"),i.fillStyle=c,i.fillRect(e,n,s,r),t.fillStyle="#4a9ae0",t.fillRect(e,n,s,r);return}let l=i.createLinearGradient(e,n,e+s*.25,n+r);l.addColorStop(0,"#c4d4e0"),l.addColorStop(.35,"#8399ad"),l.addColorStop(1,"#5d7186"),i.fillStyle=l,i.fillRect(e,n,s,r);for(let c=0;c<s/16;c++){if(a()<.4)continue;let h=e+a()*(s-10),f=r*(.2+a()*.4),u=6+a()*16;i.fillStyle=a()<.5?"rgba(220,232,242,0.25)":"rgba(52,66,84,0.3)",i.fillRect(h,n+r-f-1,u,f),t.fillStyle="rgba(40,64,92,0.6)",t.fillRect(h,n+r-f-1,u,f)}i.fillStyle="rgba(235,244,250,0.25)",i.beginPath(),i.moveTo(e+s*.1,n),i.lineTo(e+s*.22,n),i.lineTo(e+s*.12,n+r),i.lineTo(e,n+r),i.fill()}function pm(i,t,e,n){let{P:o,vAt:a}=Mm(),l=je(i),c=()=>{let b=document.createElement("canvas");return b.width=2048,b.height=768,b},h=c(),f=c(),u=c(),d=h.getContext("2d"),m=f.getContext("2d"),g=u.getContext("2d"),p=b=>b*2048,x=b=>768*(1-a(b)),y=2048/(hl*Math.PI/4)/(768/o),v=(b,w,A,F,B,Q)=>{b.fillStyle=Q;let H=x(B),$=x(F);b.fillRect(p(w),Math.min(H,$),p(A)-p(w),Math.abs($-H))};d.fillStyle="#a4abb4",d.fillRect(0,0,2048,768),m.fillStyle="#000",m.fillRect(0,0,2048,768),g.fillStyle="#808080",g.fillRect(0,0,2048,768);for(let b=0;b<520;b++){let w=Math.floor(l()*64)*32,A=Math.floor(l()*48)*16,F=32*(1+Math.floor(l()*4)),B=16*(1+Math.floor(l()*3)),Q=156+Math.floor(l()*18);d.fillStyle=`rgb(${Q},${Q+5},${Q+11})`,d.fillRect(w,A,F,B);let H=118+Math.floor(l()*20);g.fillStyle=`rgb(${H},${H},${H})`,g.fillRect(w,A,F,B)}v(d,0,1,.75*Math.PI,1.249*Math.PI,"rgba(28,38,54,0.5)"),v(d,0,1,-.75*Math.PI,-.25*Math.PI,"rgba(28,38,54,0.28)"),v(d,0,1,-.25*Math.PI,-.56,"rgba(28,38,54,0.12)");for(let b of[Math.PI/4,.75*Math.PI,-Math.PI/4])v(d,0,1,b-.2,b+.2,"rgba(28,38,54,0.16)");let M=(b,w=3)=>{let A=x(b);d.fillStyle="rgba(52,60,72,0.9)",d.fillRect(0,A-w/2,2048,w),d.fillStyle="rgba(236,240,245,0.7)",d.fillRect(0,A+w/2,2048,1.5),g.fillStyle="#383838",g.fillRect(0,A-w/2,2048,w)};for(let b of[-.56,.56,Math.PI/2-.5,Math.PI/2+.5,-Math.PI/2-.46,-Math.PI/2+.46,.92*Math.PI,1.08*Math.PI])M(b);let T=(b,w=!0)=>{for(let A of w?[-4,4]:[0])d.fillStyle="rgba(52,60,72,0.9)",d.fillRect(p(b)+A-1.5,0,3,768),d.fillStyle="rgba(236,240,245,0.55)",d.fillRect(p(b)+A+1.5,0,1.5,768),g.fillStyle="#383838",g.fillRect(p(b)+A-1.5,0,3,768)};for(let b of[.228,.772])T(b);T(.5,!1);let E=(b,w,A,F,B,Q,H,$=6)=>{let tt=p(b),et=p(w),ft=x(F),j=x(A);d.fillStyle="#2c333c",d.fillRect(tt-$-3,ft-$-3,et-tt+2*$+6,j-ft+2*$+6),d.fillStyle="#d5dade",d.fillRect(tt-$,ft-$,et-tt+2*$,j-ft+2*$),d.fillStyle="#323a44",d.fillRect(tt-2,ft-2,et-tt+4,j-ft+4),g.fillStyle="#d0d0d0",g.fillRect(tt-$,ft-$,et-tt+2*$,j-ft+2*$),g.fillStyle="#303030",g.fillRect(tt,ft,et-tt,j-ft);let pt=8,vt=(et-tt-pt*(B-1))/B,Bt=Q>=1||l()<Q;for(let kt=0;kt<B;kt++){let O=tt+kt*(vt+pt),mt=l();Bt&&mt>(Q>=1?2-Q:.3)?jM(d,m,O,ft,vt,j-ft,l,y):dm(d,m,O,ft,vt,j-ft,mt>1-H,l),d.fillStyle="#9aa3ad";for(let wt=1;wt<3;wt++)d.fillRect(O+vt*wt/3-1,ft,2,j-ft);m.fillStyle="#000";for(let wt=1;wt<3;wt++)m.fillRect(O+vt*wt/3-1,ft,2,j-ft);kt<B-1&&(d.fillStyle="#c9ced3",d.fillRect(O+vt,ft,pt,j-ft),d.fillStyle="#2c333c",d.fillRect(O+vt,ft,2,j-ft),d.fillRect(O+vt+pt-2,ft,2,j-ft))}};for(let[b,w]of[[Math.PI/2-.4,Math.PI/2+.4],[-Math.PI/2-.36,-Math.PI/2+.36]])v(d,0,1,b,w,"#8a939d"),v(g,0,1,b,w,"#5a5a5a");E(.255,.745,-.36,.36,5+Math.floor(l()*2),t,n),E(.245,.755,Math.PI/2-.24,Math.PI/2+.24,7,1+e,.05,4),E(.25,.75,-Math.PI/2-.26,-Math.PI/2+.26,6,0,.12,4);for(let b=.26;b<.74;b+=.03){let w=x(Math.PI+.1),A=x(Math.PI-.1);d.fillStyle="#2c333c",d.fillRect(p(b)-2,w-2,26,A-w+4),dm(d,m,p(b),w,22,A-w,l()<.35,l)}let _=(b,w)=>{let A=new nn(b);return A.wrapS=A.wrapT=zn,w&&(A.colorSpace=Ae),A.anisotropy=8,A};return{map:_(h,!0),emissive:_(f,!0),bump:_(u,!1)}}function QM(){let i=je(77),t=_n(512,512,(n,s,r)=>{n.fillStyle="#aeb5bd",n.fillRect(0,0,s,r);for(let o=0;o<170;o++){let a=Math.floor(i()*16)*32,l=Math.floor(i()*16)*32,c=170+Math.floor(i()*16);n.fillStyle=`rgb(${c},${c+4},${c+9})`,n.fillRect(a,l,32*(1+Math.floor(i()*3)),32*(1+Math.floor(i()*2)))}n.strokeStyle="rgba(58,66,78,0.8)",n.lineWidth=2.5;for(let o=0;o<=s;o+=128)n.beginPath(),n.moveTo(o,0),n.lineTo(o,r),n.moveTo(0,o),n.lineTo(s,o),n.stroke();n.strokeStyle="rgba(58,66,78,0.45)",n.lineWidth=1.5;for(let o=64;o<=s;o+=128)n.beginPath(),n.moveTo(o,0),n.lineTo(o,r),n.stroke();for(let o=0;o<30;o++)n.fillStyle="rgba(120,128,140,0.85)",n.fillRect(Math.floor(i()*30)*16+4,Math.floor(i()*30)*16+4,10+Math.floor(i()*20),6+Math.floor(i()*8))}),e=_n(512,512,(n,s,r)=>{n.fillStyle="#808080",n.fillRect(0,0,s,r),n.strokeStyle="#303030",n.lineWidth=2.5;for(let o=0;o<=s;o+=128)n.beginPath(),n.moveTo(o,0),n.lineTo(o,r),n.moveTo(0,o),n.lineTo(s,o),n.stroke()},!1);return{map:t,bump:e}}function t2(){return _n(256,64,(i,t,e)=>{let n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"#2f78c0"),n.addColorStop(.25,"#8fd2ff"),n.addColorStop(.5,"#e8f8ff"),n.addColorStop(.75,"#8fd2ff"),n.addColorStop(1,"#2f78c0"),i.fillStyle=n,i.fillRect(0,0,t,e),i.fillStyle="rgba(20,60,110,0.45)";for(let s=8;s<e;s+=14)i.fillRect(0,s,t,2)})}function ur(){let i=[];return{list:i,add:(e,n)=>{let s=e.index?e.toNonIndexed():e;n&&s.applyMatrix4(n);for(let r of Object.keys(s.attributes))r!=="position"&&r!=="normal"&&s.deleteAttribute(r);return s.attributes.normal||s.computeVertexNormals(),i.push(s),s}}}var mm=new We,gm=new Hn;function wo(i,t){return gm.set(0,i,0),mm.setFromEuler(gm),new le().compose(new R(0,t,0),mm,new R(1,1,1))}function me(i,t,e,n,s,r,o,a,l){let c=new ge(o,a,l);c.translate(n,s,r),i.add(c,wo(t,e))}function xm(i,t,e,n,s,r,o,a,l=16){let c=new pe(o,o,a,l);c.rotateZ(Math.PI/2),c.translate(n,s,r),i.add(c,wo(t,e))}function e2(i,t,e,n){me(i,e,n,0,0,289,16,12,10);let s=new gn(10,62,4,16);s.rotateZ(Math.PI/2),s.translate(0,0,298),i.add(s,wo(e,n));for(let r of[-26,26])xm(t,e,n,r,0,298,10.6,2.5);for(let r of[-40.5,40.5])xm(i,e,n,r,0,298,4.5,3,12);me(i,e,n,0,0,302,26,22,14),me(t,e,n,0,0,309.1,18,13,.6),me(i,e,n,0,0,309.6,12,7,.8)}function n2(i,t,e,n,s){let r=To([[0,309],[5.5,309],[7.5,313],[9,321],[8.6,333],[6,343],[2.4,350],[0,352]],16);r.rotateX(Math.PI/2),i.add(r,wo(n,s));for(let o of[1,-1]){let a=new Nn,l=[[309,5],[329,5],[314,19],[309,19]];a.moveTo(l[0][0],l[0][1]*o);for(let h=1;h<l.length;h++)a.lineTo(l[h][0],l[h][1]*o);let c=new Ni(a,{depth:2.2,bevelEnabled:!1});c.translate(0,0,-1.1),c.rotateY(-Math.PI/2),i.add(c,wo(n,s))}me(i,n,s,0,0,318,32,1.8,10),me(t,n,s,0,1,332,17.6,3,12),me(t,n,s,0,0,330,4,17.6,8),me(e,n,s,0,3.5,337,4.6,2.4,6)}function Sm(){let i=new ve;i.name="station";let{pts:t}=Mm(),e=pm(31,0,.85,.14),n=pm(57,1.7,.85,.08),s=O=>new Ht({color:16777215,map:O.map,emissive:16777215,emissiveMap:O.emissive,emissiveIntensity:1,bumpMap:O.bump,bumpScale:1.4,metalness:.22,roughness:.58}),r=[s(e),s(n)],o=QM(),a=new Ht({color:14541285,map:o.map,bumpMap:o.bump,bumpScale:1.2,metalness:.22,roughness:.6}),l=new Ht({color:3423303,metalness:.4,roughness:.55}),c=new Ht({color:8160914,metalness:.3,roughness:.62}),h=new Oe({color:6734068}),f=new Oe({map:t2()}),u=[],d=(O,mt,wt,Pt=0)=>{if(!mt.list.length)return null;let Tt=He(mt.list,!1);Pt&&nl(Tt,Pt);let Wt=new It(Tt,wt);return O.add(Wt),Wt},m=To(t,168,8),g=Qh([[Ns,2.5],[Ns,-2.5],[Ns+3,-4],[hr-3,-4],[hr,-2.5],[hr,2.5],[hr-3,4],[Ns+3,4],[Ns,2.5]]),p=fm(-nd,nd,5.5,4.5,.3,.03),x=fm(-id,id,4.5,3.5,.3,.028),y=(O,mt,wt)=>(Us+wt)*(1-Math.abs(O/(fl+mt))**tu)**(1/tu),v=[];fs.forEach((O,mt)=>{let wt=new ve;wt.name="ring"+mt;let Pt=ur(),Tt=ur(),Wt=ur(),ie=ur(),Ot=new It(m,r[mt===1||mt===3?1:0]);Ot.position.y=O,wt.add(Ot),ie.add(To(g,96),new le().makeTranslation(0,O-4,0));for(let Jt=0;Jt<16;Jt++){let it=(Jt+.5)/16*Math.PI*2;me(Tt,it,O-4,0,0,(Ns+hr)/2,38,8.6,34),me(Pt,it,O-4,0,0,(Ns+hr)/2,34,9,30)}for(let Jt=0;Jt<8;Jt++){let it=Jt/8*Math.PI*2,Lt=Jt%2===0,Dt=wo(it,O),[I,D]=Lt?p:x;Pt.add(I.clone(),Dt),Tt.add(D.clone(),Dt);let U=Lt?5.5:4.5,X=Lt?4.5:3.5,V=hl+U,W=ui-3,k=Qn+3,L=k-W,ct=(W+k)/2;me(Pt,it,O,0,0,ct,22,9,L),me(Tt,it,O,0,0,ct,12,9.8,L-16),me(ie,it,O,0,0,ct,9,10.2,L-18);for(let st=W+16;st<k-10;st+=13)me(Pt,it,O,0,0,st,9,10.6,2.2);me(Pt,it,O,0,0,W+6,28,15,12),me(Pt,it,O,0,0,k-6,28,15,12);for(let st of[1,-1]){let _t=Us+X;Lt?(me(Tt,it,O,0,st*(_t-2),fi-1,44,4.2,30),me(Pt,it,O,0,st*(_t-1.3),fi-1,38,4.2,25),me(Tt,it,O,0,st*(_t-.9),fi-1,24,4.2,3)):(me(Tt,it,O,0,st*(_t-2),fi-1,22,4.2,22),me(Pt,it,O,0,st*(_t-1.2),fi-1,14,4.2,14))}if(Lt){for(let st of[-36,36])me(Tt,it,O,st,0,V-.6,8,18,2),me(Pt,it,O,st,0,V-.2,4.5,13,2);if(mt===0)me(Tt,it,O,0,0,V-.4,34,17,2),me(Wt,it,O,0,0,V,27,11,2);else if(mt===5){me(Tt,it,O,0,0,V-.4,34,19,2);for(let st=-6;st<=6;st+=3)me(Pt,it,O,0,st,V,28,1.2,2)}else JM.includes(mt)?(e2(Pt,Tt,it,O),n2(Pt,Tt,Wt,it,O)):(me(Tt,it,O,0,0,V-.4,36,24,2),me(Pt,it,O,0,0,V,29,18,2.4),me(Tt,it,O,0,0,V+.4,20,10,2.4))}else if(me(Tt,it,O,0,0,V-.4,17,14,2),me(Wt,it,O,0,0,V,12,9,2),mt<fs.length-1){let st=-y(Qn+8-fi,U,X)+3,_t=-ym+y(Qn+8-fi,0,0)-3,rt=st-_t,Et=(st+_t)/2;me(Pt,it,O,0,Et,Qn+8,13,rt,11);for(let St of[-3.5,3.5])me(Tt,it,O,St,Et,Qn+8,1.6,rt,11.6);for(let St=.25;St<1;St+=.25)me(ie,it,O,0,_t+rt*St,Qn+8,22,2.5,12)}}d(wt,Pt,a,90),d(wt,Tt,l),d(wt,ie,c);let ee=d(wt,Wt,h);ee&&u.push(ee),i.add(wt),v.push(wt)});let M=ur(),T=ur(),E=ur(),_=fs[0],b=fs[fs.length-1],w=new pe(24,24,_-b,32,1,!0);w.translate(0,(_+b)/2,0),M.add(w);for(let O=0;O<4;O++)me(T,O/4*Math.PI*2+Math.PI/4,(_+b)/2,0,0,24,6,_-b,3);let A=O=>[[0,O-qe],[60,O-qe],[70,O-qe+3],[76,O-qe+9],[ui,O-qe+16],[ui,O+qe-16],[76,O+qe-9],[70,O+qe-3],[60,O+qe],[0,O+qe]];for(let O=1;O<fs.length;O++)M.add(To(Qh(A(fs[O])),48));M.add(To(Qh([...A(_).slice(0,5),[ui,_+26],[74,_+34],[64,_+40],[60,_+41],[56,_+47],[44,_+56],[36,_+59],[30,_+60],[24,_+62],[14,_+64],[12,_+80],[8,_+82],[0,_+82]]),56));let F=(O,mt,wt=.9)=>{let Pt=new xn(O,wt,4,72);Pt.rotateX(Math.PI/2),Pt.translate(0,mt,0),T.add(Pt)};fs.forEach((O,mt)=>{F(ui,O-qe+16,1.1),mt>0&&F(ui,O+qe-16,1.1);for(let wt=0;wt<8;wt++){let Pt=(wt+.5)/8*Math.PI*2;for(let Tt of mt===0?[-24,16]:[-24,24])me(T,Pt,O+Tt,0,0,(Tt>0,69),18,6,10);mt===0&&(me(T,Pt,O+14,0,0,ui,24,14,2),me(E,Pt,O+14,0,0,ui+.4,18,9,2))}});let B=new pe(1.5,2.6,50,8);B.translate(0,_+107,0),M.add(B);let Q=new Ce(2.8,10,8);Q.translate(0,_+133,0),M.add(Q);for(let O of[-20,20]){let mt=new pe(1.1,1.7,44,6);mt.translate(O,_+82,0),M.add(mt);let wt=new pe(3.4,4,4,8);wt.translate(O,_+61,0),M.add(wt)}for(let O=0;O<4;O++)me(T,O/4*Math.PI*2,_+50,0,0,50,16,6,7);for(let[O,mt]of[[64,40.5],[56,47],[44,56],[36,59],[24,62],[14,64]])F(O,_+mt);M.add(To(Qh([[0,b-100],[24,b-100],[32,b-96],[44,b-88],[56,b-76],[58,b-74],[58,b-46],[62,b-44],[70,b-42],[72,b-36],[64,b-qe],[0,b-qe]]),56));let H=new pe(59.5,59.5,24,48,1,!0);H.translate(0,b-60,0);let $=new It(H,f);i.add($),u.push($);for(let O=0;O<12;O++){let mt=(O+.5)/12*Math.PI*2;me(M,mt,b-60,0,0,60,11,30,6),me(T,mt,b-60,0,0,60.4,13.5,28,4.6)}F(59,b-73,1.6),F(59,b-47,1.6),F(71,b-39,1.4);for(let[O,mt]of[[56,-76],[44,-88],[32,-96]])F(O,b+mt);let tt=new pe(14,14,2,24);tt.translate(0,b-100.5,0),M.add(tt),F(14,b-101.5,1.2),F(6,b-101.5,1);for(let O=0;O<8;O++)me(T,O/8*Math.PI*2+Math.PI/8,b-92,0,0,38,7,3,10);d(i,M,a,90),d(i,T,l);let et=d(i,E,h);et&&u.push(et);let ft=[],j=(O,mt)=>ft.push({min:new R(...O),max:new R(...mt)}),pt=(O,mt,wt,Pt,Tt,Wt)=>{let ie=1/0,Ot=-1/0,ee=1/0,Jt=-1/0;for(let it=0;it<=4;it++){let Lt=O+(mt-O)*it/4;for(let Dt of[wt,Pt]){let I=Math.sin(Lt)*Dt,D=Math.cos(Lt)*Dt;ie=Math.min(ie,I),Ot=Math.max(Ot,I),ee=Math.min(ee,D),Jt=Math.max(Jt,D)}}j([ie,Tt,ee],[Ot,Wt,Jt])},vt=Math.PI*2;for(let O of fs){for(let mt=0;mt<32;mt++)pt(mt/32*vt,(mt+1)/32*vt,Qn,hl,O-Us,O+Us);for(let mt=0;mt<8;mt++){let wt=mt/8*vt,Pt=mt%2?id:nd,Tt=mt%2?4.5:5.5,Wt=mt%2?2:1;for(let ie=0;ie<3;ie++)for(let Ot=0;Ot<Wt;Ot++){let ee=Qn-Tt+(hl-Qn+2*Tt)*Ot/Wt,Jt=Qn-Tt+(hl-Qn+2*Tt)*(Ot+1)/Wt;pt(wt-Pt+2*Pt*ie/3,wt-Pt+2*Pt*(ie+1)/3,ee,Jt,O-Us-Tt+1,O+Us+Tt-1)}for(let ie=0;ie<3;ie++){let Ot=ui+(Qn-ui)*ie/3,ee=ui+(Qn-ui)*(ie+1)/3,Jt=12/((Ot+ee)/2);pt(wt-Jt,wt+Jt,Ot,ee,O-6,O+6)}}for(let mt=0;mt<16;mt++)pt(mt/16*vt,(mt+1)/16*vt,Ns,hr,O-9,O+1);j([-72,O-qe,-32],[72,O+qe,32]),j([-32,O-qe,-72],[32,O+qe,72]),j([-56,O-qe,-56],[56,O+qe,56])}j([-22,b,-22],[22,_,22]),j([-60,_+qe,-60],[60,_+47,60]),j([-36,_+47,-36],[36,_+64,36]),j([-10,_+64,-10],[10,_+82,10]),j([-58,b-76,-58],[58,b-qe,58]),j([-34,b-100,-34],[34,b-76,34]);let Bt=0,kt=new R;return i.updateMatrixWorld(!0),i.traverse(O=>{if(!O.isMesh)return;let mt=O.geometry.attributes.position;for(let wt=0;wt<mt.count;wt++)kt.fromBufferAttribute(mt,wt).applyMatrix4(O.matrixWorld),Bt=Math.max(Bt,kt.lengthSq())}),i.userData.rotors=v,i.userData.colliders=ft,i.userData.hangar={min:new R,max:new R},i.userData.radius=Math.ceil(Math.sqrt(Bt))+2,i.userData.lights=u,i}var eu=class{constructor(t,e=4e3){this.max=e,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.base=new Float32Array(e*3),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.next=0;let n=new oe;n.setAttribute("position",new Re(this.pos,3)),n.setAttribute("color",new Re(this.col,3)),this.geo=n;let s=new Xs({size:2.2,map:Mo(),vertexColors:!0,transparent:!0,blending:Ke,depthWrite:!1,sizeAttenuation:!0});this.points=new Qr(n,s),this.points.frustumCulled=!1,t.add(this.points);for(let r=0;r<e;r++)this.pos[r*3+1]=-1e6;this.flashes=[],this.scene=t,this.ringGeo=new Es(.85,1,40)}emit(t,e,n,s){let r=this.next;this.next=(this.next+1)%this.max,this.pos[r*3]=t.x,this.pos[r*3+1]=t.y,this.pos[r*3+2]=t.z,this.vel[r*3]=e.x,this.vel[r*3+1]=e.y,this.vel[r*3+2]=e.z,this.base[r*3]=n.r,this.base[r*3+1]=n.g,this.base[r*3+2]=n.b,this.life[r]=s,this.maxLife[r]=s}explosion(t,e=1,n="fire"){let s=Math.floor(60*e+20),r=new ne,o=new R;for(let a=0;a<s;a++)o.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize(),o.multiplyScalar((10+Math.random()*40)*Math.sqrt(e)),n==="fire"?r.setHSL(.03+Math.random()*.1,1,.5+Math.random()*.3):n==="blue"?r.setHSL(.55+Math.random()*.05,1,.6):r.setHSL(0,0,.8),this.emit(t,o,r,.6+Math.random()*.9*Math.sqrt(e));for(let a=0;a<s/2;a++)o.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize(),o.multiplyScalar((50+Math.random()*80)*Math.sqrt(e)),r.setRGB(1,.9,.6),this.emit(t,o,r,.3+Math.random()*.4);this.flash(t,e)}sparks(t,e=16764006,n=10){let s=new ne(e),r=new R;for(let o=0;o<n;o++)r.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize().multiplyScalar(20+Math.random()*40),this.emit(t,r,s,.2+Math.random()*.3)}trail(t,e,n=.5){bm.set(e),Em.set((Math.random()-.5)*2,(Math.random()-.5)*2,(Math.random()-.5)*2),this.emit(t,Em,bm,n)}flash(t,e){let n=new Ms(new es({map:Mo(),color:16765072,blending:Ke,depthWrite:!1,transparent:!0}));n.position.copy(t),n.scale.setScalar(10*e),this.scene.add(n);let s=new It(this.ringGeo,new Oe({color:16756848,transparent:!0,blending:Ke,depthWrite:!1,side:Fe}));s.position.copy(t),s.lookAt(t.x+Math.random()-.5,t.y+1,t.z+Math.random()-.5),this.scene.add(s),this.flashes.push({s:n,ring:s,t:0,dur:.5+e*.25,size:e})}update(t){for(let e=0;e<this.max;e++){if(this.life[e]<=0)continue;this.life[e]-=t;let n=e*3;if(this.life[e]<=0){this.pos[n+1]=-1e6,this.col[n]=this.col[n+1]=this.col[n+2]=0;continue}let s=1-1.2*t;this.vel[n]*=s,this.vel[n+1]*=s,this.vel[n+2]*=s,this.pos[n]+=this.vel[n]*t,this.pos[n+1]+=this.vel[n+1]*t,this.pos[n+2]+=this.vel[n+2]*t;let r=this.life[e]/this.maxLife[e];this.col[n]=this.base[n]*r,this.col[n+1]=this.base[n+1]*r,this.col[n+2]=this.base[n+2]*r}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0;for(let e=this.flashes.length-1;e>=0;e--){let n=this.flashes[e];n.t+=t;let s=n.t/n.dur;if(s>=1){this.scene.remove(n.s),this.scene.remove(n.ring),n.s.material.dispose(),n.ring.material.dispose(),this.flashes.splice(e,1);continue}n.s.material.opacity=1-s,n.s.scale.setScalar(10*n.size*(1+s)),n.ring.scale.setScalar(4+s*30*n.size),n.ring.material.opacity=(1-s)*.8}}},bm=new ne,Em=new R,fr=class{constructor(t,e,n=300){this.items=[];let s=new pe(.18,.18,7,5);s.rotateX(Math.PI/2);let r=new pe(.07,.07,6,4);r.rotateX(Math.PI/2);let o=new Oe({color:e,transparent:!0,blending:Ke,depthWrite:!1}),a=new Oe({color:16777215});for(let l=0;l<n;l++){let c=new It(s,o);c.add(new It(r,a)),c.visible=!1,t.add(c),this.items.push({mesh:c,vel:new R,prev:new R,life:0,damage:0,active:!1,owner:null})}this.next=0}fire(t,e,n,s,r,o,a){let l=this.items[this.next];return this.next=(this.next+1)%this.items.length,l.active=!0,l.life=s,l.damage=r,l.owner=o,l.vel.copy(e).multiplyScalar(n),a&&l.vel.add(a),l.mesh.position.copy(t),l.prev.copy(t),l.mesh.visible=!0,Tm.setFromUnitVectors(i2,e),l.mesh.quaternion.copy(Tm),l}kill(t){t.active=!1,t.mesh.visible=!1}update(t){for(let e of this.items)if(e.active){if(e.life-=t,e.life<=0){this.kill(e);continue}e.prev.copy(e.mesh.position),e.mesh.position.addScaledVector(e.vel,t)}}clear(){for(let t of this.items)this.kill(t)}},Tm=new We,i2=new R(0,0,-1),s2=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 p = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * p;
  }
`,r2=`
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
`;function sd(i,t,e,n,s){let r=new Float32Array(i*3),o=new Float32Array(i*3),a=new ne,l=new R,c=new R(.25,1,.35).normalize();for(let u=0;u<i;u++){do l.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1);while(l.lengthSq()>1||l.lengthSq()<.01);l.normalize(),Math.random()<.45&&l.addScaledVector(c,-l.dot(c)*.85).normalize(),l.multiplyScalar(t),r.set([l.x,l.y,l.z],u*3);let d=Math.random();a.setHSL(d<.6?.6:d<.85?.1:0,.25+Math.random()*.45,.65+Math.random()*.3);let m=n+Math.random()*(s-n);o.set([a.r*m,a.g*m,a.b*m],u*3)}let h=new oe;h.setAttribute("position",new Re(r,3)),h.setAttribute("color",new Re(o,3));let f=new Qr(h,new Xs({size:e,sizeAttenuation:!1,vertexColors:!0,depthWrite:!1,fog:!1,map:Mo(),transparent:!0,blending:Ke}));return f.renderOrder=-9,f}var nu=new R(5e3,2400,-4e3);function Rm(i){let t=new ve,e=new It(new Ce(9500,48,32),new Xe({vertexShader:s2,fragmentShader:r2,side:sn,depthWrite:!1,fog:!1}));e.renderOrder=-10,t.add(e),t.add(sd(9e3,9e3,2.2,.25,.7)),t.add(sd(2200,9e3,3.6,.5,1)),t.add(sd(160,9e3,7.5,.8,1.4));let n=wm(16773328,1400);n.position.copy(nu),t.add(n);let s=wm(16777215,380);s.position.copy(n.position),t.add(s),i.add(t);let r=new wa(10139880,3153960,.7);i.add(r);let o=new so(16773853,2.3);o.position.copy(nu),i.add(o);let a=new so(7312592,.75);a.position.set(0,-1,0),i.add(a);let l=new Ca(3158080,.4);return i.add(l),t}function wm(i,t){let e=new Ms(new es({map:Mo(),color:i,transparent:!0,blending:Ke,depthWrite:!1,fog:!1}));return e.scale.setScalar(t),e}var iu=class{constructor(t,e=700,n=220){this.count=e,this.range=n,this.pts=new Float32Array(e*3),this.pos=new Float32Array(e*6),this.col=new Float32Array(e*6);let s=new oe;s.setAttribute("position",new Re(this.pos,3)),s.setAttribute("color",new Re(this.col,3)),this.geo=s,this.mat=new jr({vertexColors:!0,transparent:!0,opacity:0,blending:Ke,depthWrite:!1}),this.lines=new ua(s,this.mat),this.lines.frustumCulled=!1,t.add(this.lines),this.initialized=!1}respawn(t,e,n,s){let r=this.range,o,a,l;do o=Math.random()*2-1,a=Math.random()*2-1,l=Math.random()*2-1;while(o*o+a*a+l*l>1);let c=o2.set(o*r,a*r,l*r).add(e);s&&c.addScaledVector(n,r*(.6+Math.random()*.5)),this.pts[t*3]=c.x,this.pts[t*3+1]=c.y,this.pts[t*3+2]=c.z}update(t,e,n){let s=a2.copy(e).normalize(),r=e.length();if(!this.initialized){for(let c=0;c<this.count;c++)this.respawn(c,t,s,!1);this.initialized=!0}let o=this.range*this.range,a=.02+r*(.012+n*.09),l=Math.min(1,r/150)*.1+n*.9;this.mat.opacity=l,this.lines.visible=l>.01;for(let c=0;c<this.count;c++){let h=c*3,f=this.pts[h]-t.x,u=this.pts[h+1]-t.y,d=this.pts[h+2]-t.z;f*f+u*u+d*d>o&&this.respawn(c,t,s,r>1);let m=this.pts[h],g=this.pts[h+1],p=this.pts[h+2],x=c*6;this.pos[x]=m,this.pos[x+1]=g,this.pos[x+2]=p,this.pos[x+3]=m-e.x*a,this.pos[x+4]=g-e.y*a,this.pos[x+5]=p-e.z*a;let y=.5+c*37%50/100;this.col[x]=.75*y,this.col[x+1]=.85*y,this.col[x+2]=1*y,this.col[x+3]=0,this.col[x+4]=0,this.col[x+5]=0}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0}hide(){this.lines.visible=!1}},o2=new R,a2=new R,Am={uniforms:{tDiffuse:{value:null},strength:{value:0},center:{value:new bt(.5,.5)}},vertexShader:`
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
  `};var su={hull:"#e8eaec",hull2:"#cfd4d9",panel:"rgba(70,78,88,0.55)",panelLight:"rgba(255,255,255,0.55)",nose:"#6a7179",noseDark:"#4a5058",accent:"#ec8a2e",blue:"#5f87a3",blueDark:"#4b6d86",dark:"#41464d",darker:"#272b30",metal:"#9097a0",edge:"#aab1b9",engRear:"#555b63",lip:"#8fb6d6",glowCol:"#7cc8f0",glowEm:"#1d6fb8",flame:5618687,glass:1979728,glassEm:397338,frame:9344413,seatLight:"#ffb040"},Dm={leader:su,wing:{...su,accent:"#d8402a"},grau:{...su,hull:"#e1e4e7",hull2:"#ccd1d6",nose:"#c3c8cd",noseDark:"#9ba2a9",accent:"#8ea6be",blue:"#93a9c0",blueDark:"#7a91a9",engRear:"#80878f",lip:"#a9b8c6"},enemy:{...su,hull:"#5c6169",hull2:"#4c5158",panel:"rgba(20,22,26,0.6)",panelLight:"rgba(255,255,255,0.12)",nose:"#2c2f35",noseDark:"#1f2226",accent:"#d02a2a",blue:"#8a2a30",blueDark:"#6a2025",dark:"#24272c",darker:"#16181b",metal:"#4f545c",edge:"#454a52",engRear:"#33373d",lip:"#a04040",glowCol:"#ffb0a0",glowEm:"#ff5a40",flame:16726562,glass:3804172,glassEm:3147270,frame:4869975,seatLight:"#ff4030"}},l2=.32,Cm=.015,Im={x:.8,y:.12},hd=.45,Gn={x:1.5,y:.48},Gi={x:6,y:.22},c2=-2.47,uu=5.88,Nm=i=>1.85+.5*i/uu,Um=i=>4.72-1.06*i/uu,h2=i=>.118-.052*i/uu,u2=.48,f2=[[1.45,1.7,4.64,.5],[3.05,2.1,4.2,.095]],Ro=[[-6.62,.12,0,.03,.05,.07,.09,.05,.06,-.06,.02,.07],[-6.35,.27,0,.05,.12,.17,.22,.12,.15,-.16,.05,.17],[-5.7,.43,0,.07,.2,.29,.37,.2,.25,-.3,.08,.29],[-5,.56,0,.09,.26,.4,.48,.27,.32,-.44,.1,.4],[-3.5,.72,0,.1,.34,.56,.62,.37,.42,-.53,.12,.56],[-2.2,.82,0,.11,.44,.7,.72,.45,.5,-.58,.15,.7],[-1.26,.88,0,.12,.6,.735,.8,.5,.55,-.62,.3,.735],[-1.18,.885,0,.12,.6,.735,.805,.5,.55,-.625,.5,.46],[.4,.98,0,.14,.6,.76,.9,.52,.62,-.72,.5,.46],[.48,.99,0,.15,.55,.86,.91,.53,.62,-.73,.3,.88],[1.25,1.12,0,.2,.58,1.02,1.02,.62,.68,-.98,.42,1.1],[4.45,1.12,0,.2,.58,1,1.02,.6,.68,-.96,.42,1.08],[5.05,.95,0,.16,.5,.84,.86,.52,.56,-.8,.36,.9]],Ao=(i,t)=>{for(let e=0;e<Ro.length-1;e++){let n=Ro[e],s=Ro[e+1];if(i<=s[0]){let r=Math.max(0,(i-n[0])/(s[0]-n[0]));return n[t]+(s[t]-n[t])*r}}return Ro[Ro.length-1][t]},rd=[{z:-2.05,b:.3,by:.715,s:[.2,.76],t:[.07,.775]},{z:-1.25,b:.615,by:.73,s:[.53,.97],t:[.29,1.08]},{z:-.3,b:.64,by:.735,s:[.56,1.03],t:[.35,1.15]},{z:.62,b:.61,by:.76,s:[.53,1.01],t:[.33,1.12]},{z:.92,b:.48,by:.88,s:[.42,.98],t:[.25,1.03]}],Fm=[[1.34,.43,"intake"],[1.2,.54,"lip"],[1.18,.59,"lip2"],[1.27,.6,"band"],[1.9,.6,"white"],[3.4,.59,"white2"],[3.58,.48,"step"],[3.6,.45,"rear"],[5.16,.45,"blue"],[5.32,.45,null]],Bm=[[5.3,.41,"collar"],[5.3,.535,"nozzle"],[5.9,.5,"rim"],[5.9,.39,"inner"],[5.8,.38,null]],Om=[[-1.97,0,"metal"],[-1.97,.042,"metal"],[.3,.046,"dark"],[.3,.082,"collar"],[.52,.082,"dark"],[.52,.066,"dark"],[.95,.066,"glow"],[1.7,.066,"dark"],[1.7,.115,"cone"],[1.84,.19,"rib"],[2.12,.19,"white2"],[2.18,.23,"white"],[3.32,.23,"white2"],[3.4,.2,"white"],[3.95,.2,"ring"],[4,.22,"white"],[4.1,.22,"cap"],[4.34,.17,"dark"],[4.36,0,null]],zm=i=>{let t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+Math.hypot(i[e][0]-i[e-1][0],i[e][1]-i[e-1][1]));return t.map(e=>e/t[t.length-1])},Hm={W:2048,H:1536,S:160},ud=["hull","hull2","dark","darker","metal","nose","edge","blue"],od=i=>[916+ud.indexOf(i)*40,1166],km={W:2048,H:1024,SW:115},Gm={x:760,y:0,w:400,h:1024},Vm={x:1170,y:0,w:108,h:400},Wm={x:1290,y:0,w:256,h:1024},Xm={cx:1720,cy:140,r:120},qm={cx:1720,cy:410,r:120},di={x:1580,y:700,S:120},fd=["hull","hull2","dark","darker","metal","edge"],ad=i=>[1616+fd.indexOf(i)*40,620],Ft=(i,t,e,n,s,r)=>{i.fillStyle=t,i.fillRect(e,n,s,r)},Vn=(i,t,e)=>{i.fillStyle=t,i.beginPath(),e.forEach(([n,s],r)=>r?i.lineTo(n,s):i.moveTo(n,s)),i.closePath(),i.fill()},ae=(i,t,e,n,s=!1)=>{i.strokeStyle=t,i.lineWidth=e,i.beginPath(),n.forEach(([r,o],a)=>a?i.lineTo(r,o):i.moveTo(r,o)),s&&i.closePath(),i.stroke()},ti=(i,t,e,n,s,r,o)=>{i.strokeStyle=t,i.lineWidth=e,i.strokeRect(n,s,r,o)},dr=(i,t,e,n,s,r=0)=>{i.beginPath(),i.arc(e,n,s,0,Math.PI*2),r?(i.strokeStyle=t,i.lineWidth=r,i.stroke()):(i.fillStyle=t,i.fill())},Ri=(i,t,e,n=0)=>Array.from({length:6},(s,r)=>[i+e*Math.cos(n+r*Math.PI/3),t+e*Math.sin(n+r*Math.PI/3)]);function Co(i,t,e,n,s,r,o,a){for(let l=0;l<o;l++){i.fillStyle=t()<.5?"rgba(0,0,0,0.035)":"rgba(255,255,255,0.05)";let c=a*(.3+t()),h=a*(.2+t()*.6);i.fillRect(e+t()*s,n+t()*r,c,h)}}function dd(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function pd(i,t=!0){let e=new nn(i);return t&&(e.colorSpace=Ae),e.anisotropy=8,e}function d2(i){let{W:t,H:e,S:n}=Hm,s=dd(t,e),r=s.getContext("2d"),o=je(11);Ft(r,i.hull,0,0,t,e),ud.forEach(g=>Ft(r,i[g],900+ud.indexOf(g)*40,1150,32,32));let a=.013,l="rgba(52,58,66,0.75)",c=(g,p,x)=>r.setTransform(n,0,0,x?-n:n,g,p),h=(g,p,x,y)=>{r.save(),r.beginPath(),r.rect(g,p,x,y),r.clip()},f=(g,p,x=40)=>Array.from({length:x+1},(y,v)=>g+(p-g)*v/x),u=(g,p,x,y,v=l,M=.016)=>ae(r,v,M,f(x,y).map(T=>[T,p*Ao(T,g)]));h(0,0,t,384),c(6.7*n,192,!1),Co(r,o,-6.7,-1.2,11.8,2.4,320,.25),Ft(r,i.hull2,-4.7,-.2,2.45,.4);for(let g of[1,-1]){ae(r,i.panel,a,[[-4.7,g*.2],[-2.25,g*.2]]),ae(r,i.panel,a,[[-4.7,g*.36],[-2.25,g*.5],[-1.3,g*.62]]),Vn(r,i.blue,f(-3.9,-1.35,12).map(p=>[p,g*(Ao(p,4)-.02)]).concat(f(-1.35,-3.9,12).map(p=>[p,g*(Ao(p,4)-.13)])));for(let[p,x]of[[.55,.65],[1.25,1.2],[2.5,1],[3.55,.88]])ti(r,i.panel,a,p,g*.6,x,g*.4);Ft(r,i.accent,1.45,g*.66,.42,g*.1),Ft(r,i.panel,2.7,g*.7,.3,g*.07),Ft(r,i.hull2,4.45,g*.58,.6,g*.5),u(4,g,-4.9,5.05),u(6,g,-4.9,5.05)}for(let g of[-3.6,-2.9])ae(r,i.panel,a,[[g,-.36],[g,.36]]);Vn(r,i.nose,[[-6.8,-1.2],[-5.22,-1.2],[-4.8,0],[-5.22,1.2],[-6.8,1.2]]),ae(r,i.noseDark,.03,[[-5.22,-1.2],[-4.8,0],[-5.22,1.2]]);for(let g of[1,-1])ae(r,i.noseDark,a,[[-4.9,g*.25],[-6.45,g*.07]]);Ft(r,i.noseDark,-5.62,-.085,.52,.17),Ft(r,"#8a929b",-5.56,-.04,.4,.08),Ft(r,i.accent,-4.5,-.16,.46,.32),ti(r,"rgba(120,60,10,0.5)",a,-4.5,-.16,.46,.32),Ft(r,i.blue,-2.45,-.11,.3,.22),Ft(r,i.panel,-3.3,-.04,.12,.08),Ft(r,i.darker,-1.25,-.6,1.75,1.2),Ft(r,"#3a3f46",-.2,-.22,.6,.44),Ft(r,"#4a5058",-.15,-.16,.45,.32),Ft(r,"#30343a",.3,-.18,.12,.36),Ft(r,"#2f3338",-1.18,-.46,.3,.92);for(let g=0;g<9;g++)Ft(r,g%3?i.seatLight:"#60c0ff",-1.12+g%3*.08,-.38+Math.floor(g/3)*.3,.05,.1);for(let g of[1,-1]){Ft(r,"#30343a",-.85,g*.3,.85,g*.17);for(let p=0;p<5;p++)Ft(r,p%2?i.seatLight:"#d0d8e0",-.8+p*.16,g*.36,.06,g*.05)}Ft(r,i.metal,.5,-.6,4.6,1.2),Ft(r,i.dark,.62,-.4,4.4,.8),ti(r,i.darker,.02,.62,-.4,4.4,.8);for(let g of[1,-1]){ae(r,"#7a828b",.03,[[.7,g*.33],[4.95,g*.33]]);for(let p of[1.75,3,3.6,4.15])Ft(r,i.darker,p,g*.08,.3,g*.18);for(let p=0;p<6;p++)Ft(r,"#5a6068",.64+p*.075,g*.12,.045,g*.16)}Ft(r,"#5a6068",3.2,-.14,.5,.28);for(let g=0;g<4;g++)Ft(r,i.darker,3.95+g*.24,-.22,.15,.44);ae(r,i.darker,.02,[[.7,0],[1.3,0]]),ae(r,i.darker,.02,[[3.1,0],[3.8,0]]),ae(r,i.panel,a,[[4.45,-1.2],[4.45,1.2]]),r.restore(),h(0,384,t,384),r.setTransform(1,0,0,1,0,0),Ft(r,i.hull2,0,384,t,384),c(6.7*n,576,!1),Co(r,o,-6.7,-1.2,11.8,2.4,320,.25),Ft(r,i.hull,-4.6,-.27,9.6,.54),Ft(r,i.nose,-6.8,-1.2,2.2,2.4),ae(r,i.noseDark,.03,[[-4.6,-.9],[-4.6,.9]]),Ft(r,i.noseDark,-5.6,-.05,.4,.1);for(let g of[1,-1])ae(r,i.panel,a,[[-4.6,g*.27],[5,g*.27]]),Ft(r,i.darker,-3.7,g*.4,3.4,g*.06),ae(r,i.panelLight,.01,[[-3.7,g*.39],[-.3,g*.39]]),r.fillStyle=i.dark,r.beginPath(),r.roundRect(4.4,g>0?.08:-.3,.45,.22,.06),r.fill(),r.strokeStyle=i.panel,r.lineWidth=a,r.beginPath(),r.roundRect(1.9,g>0?.05:-.3,1.4,.25,.08),r.stroke(),ti(r,i.panel,a,.55,g*.3,1.2,g*.32),Ft(r,i.panel,2.3,g*.5,.3,g*.06),u(8,g,-4.6,5.05);for(let g of[-3,-1,.5,1.6,3.5,4.4])ae(r,i.panel,a,[[g,-.62],[g,.62]]);ti(r,i.panel,a,-3.7,-.13,1.1,.26),ti(r,i.panel,a,-3.62,-.08,.94,.16),ti(r,i.panel,a,-1.7,-.1,.35,.2),ae(r,i.panel,a,[[1.6,0],[4.4,0]]),Ft(r,i.darker,-2.25,-.09,.42,.18),Ft(r,i.dark,-1.75,-.08,.22,.16),r.restore(),h(0,768,t,352),c(6.7*n,768+1.2*n,!0),Ft(r,i.hull2,-6.75,-.12,12,-.9),Co(r,o,-6.7,-1,11.8,2.2,260,.25),Vn(r,i.nose,[[-6.8,1.2],[-5,1.2],[-5,.42],[-4.58,-.55],[-4.52,-1],[-6.8,-1]]),ae(r,i.noseDark,.025,[[-5,.42],[-4.58,-.55]]),ae(r,i.noseDark,a,[[-6.6,0],[-4.8,0]]),Ft(r,i.noseDark,-5.6,-.2,.35,.06);let d=g=>Ao(g,7);Vn(r,i.accent,[[-4.98,d(-4.98)-.03],[-3.9,d(-3.9)-.03],[-3.9,d(-3.9)-.09],[-4.98,d(-4.98)-.09]]),Ft(r,i.blue,-4.88,0,.78,.2),Ft(r,i.blue,-3.4,.02,1.9,.24),Ft(r,i.blueDark,-3.4,.23,1.9,.03),Ft(r,i.accent,-4.55,-.14,.42,-.06),Ft(r,i.accent,-.22,.05,.5,.38),Ft(r,i.accent,-.22,-.08,.5,-.18),Ft(r,i.accent,.62,d(.62)-.12,.3,.08),ae(r,i.panel,a,[[-4.6,.28],[-1.3,.46]]),ti(r,i.panel,a,-1.3,.18,.95,.24),Ft(r,i.panel,-1,.26,.1,.05),Ft(r,i.panel,-.85,.26,.1,.05),r.fillStyle=i.darker,r.beginPath(),r.roundRect(-3.4,-.35,1.85,.12,.06),r.fill(),dr(r,"#6a7079",-1.82,-.29,.04),dr(r,"#6a7079",-1.7,-.29,.04);for(let g of[-3.6,-1.45,-.28,.48,1.2])ae(r,i.panel,a,[[g,-1],[g,1.2]]);ae(r,i.panel,a,[[-4.8,0],[5.05,0]]),ae(r,i.panel,a,[[-4.8,-.12],[5.05,-.12]]),Ft(r,i.edge,1.2,-.66,3.85,1.32),Ft(r,i.metal,1.3,-.42,3.65,.84);for(let g=0;g<9;g++)Ft(r,i.dark,1.45+g*.39,-.3,.22,.6);ae(r,i.darker,.02,[[1.2,.62],[5.05,.62]]),ae(r,i.darker,.02,[[1.2,-.62],[5.05,-.62]]),Ft(r,"#7a828b",1.3,-.04,3.65,.08),Ft(r,i.hull2,4.45,-.9,.6,2.1);for(let g of[1,-1])ae(r,l,.016,f(-4.9,5.05).map(p=>[p,g*Ao(p,3)]));ae(r,l,.016,f(-4.9,5.05).map(g=>[g,d(g)])),ae(r,i.darker,.02,[[-1.26,.735],[.48,.76]]),r.restore(),h(0,1136,384,352),c(192,1136+1.2*n,!0),Ft(r,i.nose,-1.2,-1,2.4,2.2),ae(r,i.noseDark,a,[[-.3,0],[.3,0]]),r.restore(),h(400,1136,384,352),c(592,1136+1.2*n,!0),Ft(r,i.edge,-1.2,-1,2.4,2.2),ae(r,l,.02,Ri(0,.06,.86),!0);let m=.06;Vn(r,i.dark,Ri(0,m,.74));for(let g=0;g<72;g++){let p=g/72*Math.PI*2;ae(r,g%2?i.darker:"#5a6068",.018,[[Math.cos(p)*.38,m+Math.sin(p)*.38],[Math.cos(p)*.66,m+Math.sin(p)*.66]])}return ae(r,"#6a7079",.022,Ri(0,m,.67),!0),Vn(r,"#3a3f46",Ri(0,m,.38)),ae(r,"#6a7079",.02,Ri(0,m,.38),!0),Vn(r,"#2c3035",Ri(0,m,.26)),ae(r,"#5a6068",.015,Ri(0,m,.26),!0),Vn(r,i.darker,Ri(0,m,.14)),Ft(r,i.edge,-.22,.7,.44,.12),Ft(r,i.dark,-.3,-.66,.6,.06),r.restore(),pd(s)}function p2(i){let{W:t,H:e,SW:n}=km,s=dd(t,e),r=dd(t,e),o=s.getContext("2d"),a=r.getContext("2d"),l=je(23);Ft(o,i.hull,0,0,t,e),Ft(a,"#000",0,0,t,e),fd.forEach(E=>Ft(o,i[E],1600+fd.indexOf(E)*40,604,32,32));let c=.014,h="rgba(52,58,66,0.75)",f=E=>Um(E),u=E=>Nm(E),d=6.1,m=E=>o.setTransform(n,0,0,n,16,E-1.75*n);m(16),Co(o,l,0,1.75,d,3.1,220,.25),Ft(o,i.hull2,0,1.75,1.45,3.1),Vn(o,i.edge,[[0,u(0)-.05],[d,u(d)-.05],[d,u(d)+.22],[0,u(0)+.22]]),ae(o,i.panel,c,[[0,u(0)+.22],[d,u(d)+.22]]),Ft(o,i.hull,1.55,2.12,.95,1.12),ti(o,i.panel,c,1.55,2.12,.95,1.12);for(let E of[1.7,1.86,2.02,2.18])Ft(o,i.dark,E,2.68,.08,.46);Vn(o,i.dark,[[1.5,3.32],[2.95,3.32],[2.95,3.92],[1.5,4.55]]);for(let E=0;E<30;E++)for(let _=0;_<26;_++){let b=1.53+E*.047,w=3.35+_*.047;w<3.92+(4.55-3.92)*(2.95-b)/1.45-.03&&dr(o,i.darker,b,w,.014)}ae(o,h,.02,[[3.05,u(3.05)],[3.05,f(3.05)]]),ae(o,i.panel,c,[[2.22,2.12],[3.05,2.2]]),ae(o,i.panel,c,[[3.85,u(3.85)+.22],[3.85,f(3.85)]]),ae(o,i.panel,c,[[5.15,u(5.15)+.22],[5.15,f(5.15)]]),ae(o,i.panel,c,[[5.72,u(5.72)+.22],[5.72,f(5.72)]]),ae(o,i.panel,c,[[3.05,3.3],[3.85,3.3],[3.85,3.6],[5.15,3.6]]),ae(o,i.panel,c,[[3.4,u(3.4)+.22],[3.4,2.95]]),ti(o,i.panel,c,3.15,3.85,.4,.22);let g=[[4.42,2.53],[4.97,2.55],[4.97,3.3],[3.9,3.3],[3.9,3.13],[4.42,3.13]];Vn(o,i.blue,g),ae(o,i.blueDark,c,g,!0),ae(o,"rgba(255,255,255,0.8)",.02,[[4.54,3.02],[4.76,2.8]]),ae(o,"rgba(255,255,255,0.8)",.02,[[4.66,2.8],[4.76,2.8],[4.76,2.9]]);let p=(E,_)=>Vn(o,_,[[E,f(E)-.6],[E+.14,f(E+.14)-.6],[E+.14,f(E+.14)+.1],[E,f(E)+.1]]);p(3.45,i.accent);for(let E of[3.71,3.97,4.23])p(E,i.blue);Ft(o,i.panel,3.25,2.55,.18,.06),Ft(o,i.accent,5.3,f(5.3)-.32,.22,.08),Ft(o,i.hull2,5.72,1.75,.4,3.1),ae(o,i.dark,.035,[[0,f(0)-.02],[d,f(d)-.02]]),o.setTransform(1,0,0,1,0,0),o.save(),o.beginPath(),o.rect(0,420,760,400),o.clip(),Ft(o,i.hull2,0,420,760,400),m(436),Co(o,l,0,1.75,d,3.1,220,.25),Vn(o,i.edge,[[0,u(0)-.05],[d,u(d)-.05],[d,u(d)+.22],[0,u(0)+.22]]);for(let[E,_,b,w]of[[3.1,3,.65,.55],[4.1,2.62,.5,.45],[4.35,3.3,.45,.3],[1.6,2.4,.5,.55],[1.6,3.4,.9,.5]])Ft(o,i.dark,E,_,b,w),ae(o,i.metal,.02,[[E,_],[E+b,_]]),Ft(o,i.darker,E+.05,_+.08,b-.1,.06);Ft(o,i.accent,5.05,u(5.05)+.3,.1,.26),Ft(o,i.accent,3.9,f(3.9)-.25,.25,.08),ae(o,i.panel,c,[[1.3,u(1.3)+.22],[d,u(d)+.22]]);for(let E of[1.45,3.05,3.85,5.15,5.72])ae(o,i.panel,c,[[E,u(E)+.22],[E,f(E)]]);ae(o,i.dark,.035,[[0,f(0)-.02],[d,f(d)-.02]]),o.restore(),o.save(),o.beginPath(),o.rect(di.x,di.y,220,90),o.clip(),o.setTransform(di.S,0,0,-di.S,di.x-1.4*di.S,di.y+.45*di.S),Ft(o,i.hull2,1.4,-.3,1.6,.8),Vn(o,i.dark,[[2.12,.34],[2.9,.12],[2.12,.09]]),ae(o,i.metal,.014,[[2.12,.34],[2.9,.12],[2.12,.09]],!0),ae(o,h,.012,[[1.4,0],[2.9,0]]),o.restore(),o.setTransform(1,0,0,1,0,0);let x=(E,_,b)=>{let w=zm(_);for(let A=0;A<_.length-1;A++){let F=E.y+w[A]*E.h,B=E.y+w[A+1]*E.h;b(_[A][2],E.x,F,E.w,Math.max(1,B-F))}},y="rgba(60,66,74,0.6)";x(Gm,Fm,(E,_,b,w,A)=>{let F={intake:"#34495c",lip:i.lip,lip2:"#7fa6c6",band:i.blue,white:i.hull,white2:i.hull2,step:i.dark,rear:i.engRear,blue:"#6aa8d8"}[E];if(Ft(o,F,_,b-.5,w,A+1),E==="band"&&(Ft(o,i.accent,_,b+A*.6,w,A*.14),Ft(o,"rgba(255,255,255,0.18)",_,b,w,A*.08),Ft(o,"rgba(0,0,0,0.25)",_,b+A*.96,w,A*.04)),E==="white"){for(let B=0;B<8;B++)Ft(o,y,_+B/8*w,b,2,A);Ft(o,y,_,b+A*.45,w,2);for(let B of[.25,.75])Ft(o,i.dark,_+(B-.035)*w,b+A*.08,.07*w,A*.12),ti(o,y,2,_+(B-.07)*w,b+A*.55,.14*w,A*.3),Ft(o,i.dark,_+(B-.025)*w,b+A*.82,.05*w,A*.1);Ft(o,i.dark,_+.47*w,b+A*.2,.06*w,A*.5),Co(o,l,_,b,w,A,60,18)}if(E==="white2"&&Ft(o,"rgba(0,0,0,0.25)",_,b+A*.9,w,A*.1),E==="rear"){for(let B=0;B<4;B++)Ft(o,"rgba(30,34,40,0.45)",_+(B+.5)/4*w,b,2,A);for(let B of[.12,.3,.33,.55,.58,.8,.83])Ft(o,"rgba(30,34,40,0.7)",_,b+B*A,w,3);for(let B of[.25,.75])ti(o,"rgba(160,170,180,0.5)",2,_+(B-.06)*w,b+A*.24,.12*w,A*.12)}E==="blue"&&Ft(o,"rgba(255,255,255,0.3)",_,b+A*.2,w,A*.2)}),x(Vm,Bm,(E,_,b,w,A)=>{let F={collar:"#30343a",nozzle:"#3a3f46",rim:"#4f555d",inner:"#1c1f23"}[E];if(Ft(o,F,_,b-.5,w,A+1),E==="nozzle")for(let B=0;B<A;B+=9)Ft(o,"#50565e",_,b+B,w,3);E==="inner"&&Ft(a,"#103050",_,b,w,A)}),x(Wm,Om,(E,_,b,w,A)=>{let F={metal:"#a3aab2",dark:"#3a3f46",collar:"#5c636c",glow:i.glowCol,cone:"#4a5058",rib:"#3a3f46",white:i.hull,white2:i.hull2,ring:"#3a3f46",cap:i.hull2}[E];if(Ft(o,F,_,b-.5,w,A+1),E==="glow"){Ft(a,i.glowEm,_,b,w,A);for(let B of[.2,.7])Ft(o,"#e8f8ff",_+B*w,b,.1*w,A),Ft(a,"#8ad4ff",_+B*w,b,.1*w,A)}if(E==="rib")for(let B=0;B<A;B+=8)Ft(o,"#8a929b",_,b+B,w,3);if(E==="white"){for(let B of[0,.25,.5,.75])Ft(o,y,_+B*w,b,2,A);Ft(o,y,_,b+A*.5,w,2);for(let B of[.25,.75])ti(o,y,2,_+(B-.08)*w,b+A*.12,.16*w,A*.3),Ft(o,i.dark,_+(B-.03)*w,b+A*.62,.06*w,A*.2);for(let B=0;B<6;B++)Ft(o,"#6a7079",_,b+A*(.86+B*.02),w,1)}});let v=Xm;dr(o,"#24282d",v.cx,v.cy,v.r+4);for(let E=0;E<40;E++){let _=E/40*Math.PI*2;o.strokeStyle=E%2?"#3c4248":"#4c535b",o.lineWidth=3,o.beginPath(),o.moveTo(v.cx+Math.cos(_)*28,v.cy+Math.sin(_)*28),o.lineTo(v.cx+Math.cos(_+.25)*v.r,v.cy+Math.sin(_+.25)*v.r),o.stroke()}dr(o,"#5a6068",v.cx,v.cy,v.r*.98,6),dr(o,"#6a7079",v.cx,v.cy,30);let M=qm;o.setTransform(1,0,0,1,0,0),dr(o,"#1c2a3a",M.cx,M.cy,M.r+4);let T=(E,_,b,w)=>{let A=E.createRadialGradient(M.cx,M.cy,0,M.cx,M.cy,M.r);return A.addColorStop(0,_),A.addColorStop(.55,b),A.addColorStop(1,w),A};o.fillStyle=T(o,"#ffffff",i.glowCol,"#3a7fc0"),o.beginPath(),Ri(M.cx,M.cy,M.r*.92).forEach(([E,_],b)=>b?o.lineTo(E,_):o.moveTo(E,_)),o.closePath(),o.fill(),ae(o,"rgba(20,40,70,0.6)",3,Ri(M.cx,M.cy,M.r*.62),!0);for(let E=0;E<24;E++){let _=E/24*Math.PI*2;ae(o,"rgba(30,60,100,0.35)",2,[[M.cx+Math.cos(_)*M.r*.62,M.cy+Math.sin(_)*M.r*.62],[M.cx+Math.cos(_)*M.r*.88,M.cy+Math.sin(_)*M.r*.88]])}return a.fillStyle=T(a,"#ffffff",i.glowEm,"#0a2a50"),a.beginPath(),Ri(M.cx,M.cy,M.r*.92).forEach(([E,_],b)=>b?a.lineTo(E,_):a.moveTo(E,_)),a.closePath(),a.fill(),{map:pd(s),emissiveMap:pd(r)}}var dl=new R,ru=new R,ou=new R,Pm=new R,Lm=new R,m2=new R;function ei(i,t,e,n){let s=i.attributes.position,r=new Float32Array(s.count*2);for(let o=0;o<s.count;o+=3){dl.fromBufferAttribute(s,o),ru.fromBufferAttribute(s,o+1),ou.fromBufferAttribute(s,o+2),Pm.subVectors(ru,dl).cross(m2.subVectors(ou,dl)).normalize(),Lm.copy(dl).add(ru).add(ou).multiplyScalar(1/3);for(let a=0;a<3;a++){let[l,c]=n(Pm,Lm,a===0?dl:a===1?ru:ou);r[(o+a)*2]=l/t,r[(o+a)*2+1]=1-c/e}}return i.setAttribute("uv",new Re(r,2)),i}var Vi=i=>{let t=i.index?i.toNonIndexed():i;return t.deleteAttribute("uv"),t},Wi=(i,t,e,n)=>i.translate(t,e,n);function g2(i,t=!0,e=!0){let n=[],s=(a,l)=>{let c=i[a],h=c.pts[(l+c.pts.length)%c.pts.length];return[h[0],h[1],c.z]};for(let a=0;a<i.length-1;a++)for(let l=0;l<i[a].pts.length;l++){let c=s(a,l),h=s(a+1,l),f=s(a+1,l+1),u=s(a,l+1);n.push(...c,...h,...u,...h,...f,...u)}let r=(a,l)=>{let c=i[a].pts.length,h=0,f=0;for(let d of i[a].pts)h+=d[0]/c,f+=d[1]/c;let u=[h,f,i[a].z];for(let d=0;d<c;d++)n.push(...u,...l?s(a,d+1):s(a,d),...l?s(a,d):s(a,d+1))};t&&r(0,!1),e&&r(i.length-1,!0);let o=new oe;return o.setAttribute("position",new zt(n,3)),o.computeVertexNormals(),o}function hu(i,t,e,n,s,r,o){let a=zm(i),l=[],c=[],h=[];for(let u=0;u<i.length-1;u++){let[d,m]=i[u],[g,p]=i[u+1],x=Math.hypot(g-d,p-m)||1,y=(g-d)/x,v=-(p-m)/x,M=1-(s.y+a[u]*s.h)/o,T=1-(s.y+a[u+1]*s.h)/o;for(let E=0;E<n;E++){let _=E/n*Math.PI*2,b=(E+1)/n*Math.PI*2,w=(s.x+E/n*s.w)/r,A=(s.x+(E+1)/n*s.w)/r,F=[t+m*Math.cos(_),e+m*Math.sin(_),d,_,w,M],B=[t+m*Math.cos(b),e+m*Math.sin(b),d,b,A,M],Q=[t+p*Math.cos(b),e+p*Math.sin(b),g,b,A,T],H=[t+p*Math.cos(_),e+p*Math.sin(_),g,_,w,T];for(let $ of[F,B,H,B,Q,H])l.push($[0],$[1],$[2]),c.push(y*Math.cos($[3]),y*Math.sin($[3]),v),h.push($[4],$[5])}}let f=new oe;return f.setAttribute("position",new zt(l,3)),f.setAttribute("normal",new zt(c,3)),f.setAttribute("uv",new zt(h,2)),f}var au=null;function x2(){if(au)return au;let{W:i,H:t,S:e}=Hm,n=Ro.map(([c,h,f,u,d,m,g,p,x,y,v,M])=>{let T=[[v,M],[d,m],[g,p],[h,f+u],[h,f-u],[x,y]];return{z:c,pts:[...T,...T.slice().reverse().map(([E,_])=>[-E,_])]}}),s=g2(n),r=c=>()=>od(c);ei(s,i,t,(c,h,f)=>{let u=Math.abs(c.x),d=Math.abs(c.y),m=Math.abs(c.z);return Math.abs(h.x)<.59&&h.y>.42&&h.y<.85&&h.z>-1.32&&h.z<.52&&d<.9?od("darker"):m>u&&m>d?h.z>4.95?[592+f.x*e,1136+(1.2-f.y)*e]:h.z<-4.6?[192+f.x*e,1136+(1.2-f.y)*e]:od("hull2"):d>=u?[(f.z+6.7)*e,(c.y>0?0:384)+192+f.x*e]:[(f.z+6.7)*e,768+(1.2-f.y)*e]});let o=[s],a=c=>Ao(c,11);for(let[c,h]of[[1.35,.21],[2.55,.19]]){let f=a(c);o.push(ei(Vi(Wi(new pe(h+.05,h+.08,.1,16),0,f+.03,c)),i,t,r("darker")));let u=Vi(new Ce(h,16,6,0,Math.PI*2,0,Math.PI/2));u.scale(1,.75,1),o.push(ei(Wi(u,0,f+.07,c),i,t,r("metal"))),o.push(ei(Vi(Wi(new pe(h*.45,h*.45,.04,12),0,f+.07+h*.75,c)),i,t,r("dark")))}for(let c of[1,-1]){let h=Vi(new pe(.035,.035,3.7,6));h.rotateX(Math.PI/2),o.push(ei(Wi(h,c*.33,1.115,3),i,t,r("metal")))}let l=hu([[4.98,.8,0],[5.1,.79,0],[5.1,.69,0],[5,.68,null]],0,.06,6,{x:1068,y:1156,w:8,h:20},i,t);return l.deleteAttribute("normal"),l.computeVertexNormals(),o.push(l),au=He(o.map(c=>(c.attributes.normal||c.computeVertexNormals(),c))),au}var lu=null,ld=null;function y2(){if(lu)return[lu,ld];let i=rd.map(o=>({z:o.z,pts:[[o.b,o.by],o.s,o.t,[-o.t[0],o.t[1]],[-o.s[0],o.s[1]],[-o.b,o.by]]}));lu=Ps(i);let t=[],e=(o,a,l)=>[o*1.025,.6+(a-.6)*1.03,l],n=new Ue,s=(o,a,l)=>{let c=new R(...o),h=new R(...a),f=new ge(l,l,c.distanceTo(h)+l*.6);n.position.copy(c).add(h).multiplyScalar(.5),n.lookAt(h),n.updateMatrix(),f.applyMatrix4(n.matrix),t.push(f)},r=rd.map(o=>[e(o.b,o.by,o.z),e(o.s[0],o.s[1],o.z),e(o.t[0],o.t[1],o.z),e(-o.t[0],o.t[1],o.z),e(-o.s[0],o.s[1],o.z),e(-o.b,o.by,o.z)]);for(let o of[1,2,3,4])for(let a=0;a<5;a++)s(r[o][a],r[o][a+1],o===1?.055:.045);for(let o=0;o<rd.length-1;o++)for(let a=0;a<6;a++)s(r[o][a],r[o+1][a],a===0||a===5?.06:.04);return ld=He(t),[lu,ld]}var cu=null;function _2(){if(cu)return cu;let{W:i,H:t,SW:e}=km,n=m=>()=>ad(m),s=[],r=(m,g,p)=>Math.abs(m.y)>.7?[16+p.x*e,(m.y>0?16:436)+(p.z-1.75)*e]:ad("edge"),o=(m,g=h2(m))=>{let p=g,x=Nm(m),y=Um(m);return{z:m,pts:[[-x,0],[-(x+.18),p],[-(y-.14),p*.65],[-y,0],[-(y-.14),-p*.65],[-(x+.18),-p]]}},a=Ps([o(u2,.085),o(.8),o(uu)]);a.rotateY(Math.PI/2),s.push(ei(a,i,t,r));let l=([m,g,p,x])=>({z:m,pts:[[-g,0],[-(g+.3),x],[-(p-.25),x],[-p,.03],[-(p-.1),-.04],[-(g+.1),-.04]]}),c=Ps(f2.map(l));c.rotateY(Math.PI/2),s.push(ei(c,i,t,(m,g,p)=>m.y>.6?[16+p.x*e,16+(p.z-1.75)*e]:m.z<-.4?[di.x+(p.x-1.4)*di.S,di.y+(.45-p.y)*di.S]:ad("hull2"))),s.push(hu(Fm,Gn.x,Gn.y,24,Gm,i,t));let h=hu(Bm,Gn.x,Gn.y,6,Vm,i,t);h.deleteAttribute("normal"),h.computeVertexNormals(),s.push(h);let f=(m,g,p,x,y)=>{let v=Vi(new Ve(m,y));return p&&v.rotateY(Math.PI),Wi(v,Gn.x,Gn.y,g),ei(v,i,t,(M,T,E)=>[x.cx+(E.x-Gn.x)/m*x.r,x.cy-(E.y-Gn.y)/m*x.r])};s.push(f(.43,1.34,!0,Xm,24)),s.push(f(.38,5.8,!1,qm,6));let u=Vi(new vi(.11,.2,12));u.rotateX(-Math.PI/2),s.push(ei(Wi(u,Gn.x,Gn.y,1.24),i,t,n("metal")));for(let m=0;m<3;m++){let g=Vi(new ge(.33,.05,.025));g.translate(.2,0,0),g.rotateZ(Math.PI/2+m*Math.PI*2/3),s.push(ei(Wi(g,Gn.x,Gn.y,1.3),i,t,n("metal")))}s.push(hu(Om,Gi.x,Gi.y,14,Wm,i,t));let d=Vi(new vi(.03,.5,8));d.rotateX(-Math.PI/2),s.push(ei(Wi(d,Gi.x,Gi.y,-2.22),i,t,n("metal")));for(let m=0;m<3;m++){let g=Math.PI/2+m*Math.PI*2/3,p=Vi(new ge(.16,.035,.045));p.translate(.08,0,0),p.rotateZ(g),s.push(ei(Wi(p,Gi.x,Gi.y,-1.97),i,t,n("metal")));let x=Vi(new ge(.03,.03,.4));x.translate(.155,0,-.17),x.rotateZ(g),s.push(ei(Wi(x,Gi.x,Gi.y,-1.97),i,t,n("metal")))}return cu=He(s).translate(-hd,0,0),cu}var cd={};function v2(i){if(!cd[i]){let t=Dm[i];cd[i]={hull:d2(t),quarter:p2(t)}}return cd[i]}function M2(i){let t=Dm[i],e=v2(i),n=new ve,s=new Ht({map:e.hull,metalness:.25,roughness:.5}),r=new Ht({map:e.quarter.map,emissiveMap:e.quarter.emissiveMap,emissive:16777215,emissiveIntensity:1.2,metalness:.3,roughness:.48}),o=new Ht({color:t.glass,metalness:.55,roughness:.1,emissive:t.glassEm,transparent:!0,opacity:.9,flatShading:!0}),a=new Ht({color:t.frame,metalness:.35,roughness:.45});n.add(new It(x2(),s));let[l,c]=y2(),h=new It(l,o);h.renderOrder=1;let f=new It(c,a);n.add(h,f),n.userData.canopyParts=[h,f];let u=_2(),d=[],m=[],g=[];for(let y of[1,-1])for(let v of[1,-1]){let M=new ve;M.position.set(y*Im.x,v*Im.y,0),M.userData.sign=y*v,n.add(M),d.push(M);let T=new It(u,r);T.scale.set(y,v,1),M.add(T);let E=an(t.flame,1.5);E.position.set(y*(Gn.x-hd),v*Gn.y,6.3),M.add(E),m.push(E);let _=new Ue;_.position.set(y*(Gi.x-hd),v*Gi.y,c2),M.add(_),g.push(_)}let p=g.map(()=>new R),x=-1;return n.userData.setFoil=y=>{if(Math.abs(y-x)<1e-4)return;x=y;let v=Cm+(l2-Cm)*y;for(let M of d)M.rotation.z=M.userData.sign*v,M.updateMatrix();g.forEach((M,T)=>p[T].copy(M.position).applyMatrix4(M.parent.matrix))},n.userData.setFoil(1),n.userData.foil=1,n.userData.engines=m,n.userData.muzzles=[p[0],p[3],p[1],p[2]],n.userData.missileMuzzle=new R(0,-.68,-2),n}function md(i="leader"){return M2(i==="wing"||i==="grau"?i:"leader")}var S2=[[0,-6],[.3,-5.62],[.6,-5.05],[.88,-4.5],[1.1,-4],[1.28,-3.5],[1.45,-3],[1.65,-2.5],[1.9,-2],[2.2,-1.5],[2.56,-1],[3.05,-.5],[3.55,0],[4.05,.5],[4.55,1],[5,1.5],[5.42,2],[5.76,2.46],[6,2.86],[6.14,3.16],[6.21,3.42],[6.25,3.64],[6.27,3.86]],b2=[[0,5],[.8,5],[2.3,4.95],[2.8,4.74],[3.3,4.42],[3.9,4.13],[4.6,4.24],[5.2,4.34],[5.75,4.47],[6,4.64],[6.12,4.76],[6.18,4.86],[6.21,4.74],[6.24,4.4],[6.26,4.1],[6.27,3.86]],E2=[[0,-.12],[.3,-.08],[.6,0],[1,.14],[1.45,.27],[2.2,.4],[2.8,.4],[3.5,.3],[4.3,.12],[5,-.06],[5.6,-.21],[6,-.3],[6.27,-.33]],T2=[[0,.06],[.5,.09],[1,.16],[1.6,.27],[2.2,.33],[3,.3],[4,.24],[5,.17],[5.8,.11],[6.27,.06]];function mu(i,t){if(t<=i[0][0])return i[0][1];for(let e=0;e<i.length-1;e++){let n=i[e],s=i[e+1];if(t<=s[0])return n[1]+(s[1]-n[1])*((t-n[0])/(s[0]-n[0]))}return i[i.length-1][1]}var pr=null;function Km(i){if(!pr){pr=new qs(S2.map(e=>new bt(e[0],e[1]))).getPoints(500).map(e=>[e.x,e.y]);for(let e=1;e<pr.length;e++)pr[e][0]=Math.max(pr[e][0],pr[e-1][0]+1e-5)}return mu(pr,i)}var w2=i=>mu(b2,i),R2=[{z:-6,hw:.03,top:-.13,bot:-.23,n:2},{z:-5.75,hw:.24,top:.04,bot:-.36,n:2.2},{z:-5.45,hw:.4,top:.22,bot:-.44,n:2.3},{z:-5.2,hw:.5,top:.36,bot:-.5,n:2.3}],A2=[{z:-5.2,hw:.5,top:.36,bot:-.5,n:2.3},{z:-4.6,hw:.66,top:.55,bot:-.56,n:2.4},{z:-3.8,hw:.82,top:.72,bot:-.62,n:2.5},{z:-3,hw:.92,top:.83,bot:-.68,n:2.5},{z:-2.2,hw:.95,top:.93,bot:-.75,n:2.6},{z:-1.5,hw:.94,top:1.28,bot:-.8,n:2.6},{z:-.9,hw:.9,top:1.6,bot:-.86,n:2.6},{z:-.3,hw:.86,top:1.7,bot:-.9,n:2.6},{z:.6,hw:.82,top:1.7,bot:-.92,n:2.6},{z:2,hw:.78,top:1.72,bot:-.9,n:2.6},{z:3.5,hw:.68,top:1.64,bot:-.82,n:2.6},{z:4.6,hw:.58,top:1.52,bot:-.74,n:2.6},{z:5.3,hw:.5,top:1.4,bot:-.66,n:2.6}],Xi=[{z:-4.55,hw:.1,top:.64,bot:.5},{z:-4.25,hw:.36,top:.86,bot:.5},{z:-3.8,hw:.55,top:1.15,bot:.52},{z:-3.3,hw:.66,top:1.4,bot:.58},{z:-2.8,hw:.71,top:1.58,bot:.62},{z:-2.3,hw:.71,top:1.7,bot:.68},{z:-1.8,hw:.65,top:1.77,bot:.78},{z:-1.45,hw:.53,top:1.78,bot:.9},{z:-1.2,hw:.33,top:1.73,bot:1},{z:-1.02,hw:.06,top:1.66,bot:1.1}],gu=[[1,0],[1,.32],[.92,.58],[.74,.8],[.45,.95],[0,1]],pl=1.5,C2=[{z:-.5,hw:.6,top:.3,bot:-.62,n:3},{z:-.15,hw:.68,top:.7,bot:-.76,n:3},{z:.5,hw:.73,top:1.4,bot:-.8,n:2.85},{z:1.3,hw:.74,top:1.6,bot:-.82,n:2.85},{z:3.5,hw:.74,top:1.62,bot:-.78,n:2.85},{z:4.5,hw:.74,top:1.58,bot:-.64,n:2.85},{z:4.95,hw:.72,top:1.52,bot:-.52,n:3}],gr=1.45,xr=.42,yr={x:1.64,y:-.06,muzzle:-3.4},_r={x:3.68,y:-.55,muzzle:-.5},pi=2048,An=1024,Ym=80,Zm=6.4,$m=[[0,0],[An,0],[0,An],[An,An]];function gl(i,t,e,n){let s,r;i===0||i===1?(s=t,r=n):i===2?(s=n,r=-e):(s=t,r=-e);let o=Math.min(An-2,Math.max(2,(s+Zm)*Ym)),a=Math.min(An-2,Math.max(2,(r+Zm)*Ym));return[$m[i][0]+o,$m[i][1]+a]}var fu=new R,gd=new R,xd=new R,ml=new R,I2=new R;function jm(i,t=!1){let e=i.attributes.position,n=new Float32Array(e.count*2);for(let s=0;s<e.count;s+=3){fu.fromBufferAttribute(e,s),gd.fromBufferAttribute(e,s+1),xd.fromBufferAttribute(e,s+2),ml.subVectors(gd,fu).cross(I2.subVectors(xd,fu));let r=Math.abs(ml.x),o=Math.abs(ml.y),a=Math.abs(ml.z),l;t||o>=Math.max(r,a)*.9?l=ml.y>=0?0:1:l=r>=a?2:3;for(let c=0;c<3;c++){let h=c===0?fu:c===1?gd:xd,[f,u]=gl(l,h.x,h.y,h.z);n[(s+c)*2]=f/pi,n[(s+c)*2+1]=1-u/pi}}return i.setAttribute("uv",new Re(n,2)),i}var Fs=null;function P2(){if(Fs)return Fs;let i={top:(a,l)=>gl(0,a,0,l),bot:(a,l)=>gl(1,a,0,l),side:(a,l)=>gl(2,0,l,a),front:(a,l)=>gl(3,a,l,0)},t=(a,l,c,h)=>{a.beginPath(),c.forEach((f,u)=>{let[d,m]=l(f[0],f[1]);u?a.lineTo(d,m):a.moveTo(d,m)}),h&&a.closePath()},e=a=>a.map(l=>[-l[0],l[1]]),n=[];for(let a=.45;a<=6.27;a+=.03)n.push([a,Km(a)]);let s=(a,l,c=.45,h=6.27)=>{let f=[];for(let u=0;u<n.length;u++){let d=n[u];if(d[0]<c||d[0]>h)continue;let m=n[Math.min(n.length-1,u+1)],g=n[Math.max(0,u-1)],p=m[0]-g[0],x=m[1]-g[1],y=Math.hypot(p,x)||1;p/=y,x/=y;let v=(d[0]-.45)/5.8,M=a+(l-a)*v;f.push([d[0]-x*M,d[1]+p*M])}return f},r=(a,l=0)=>{let c=[];for(let f of Xi)c.push([f.hw*a+l,f.z]);let h=Xi.slice().reverse().map(f=>[-(f.hw*a+l),f.z]);return[[0,Xi[0].z-l*1.5],...c,[0,Xi[Xi.length-1].z+l*1.2],...h]},o=(a,l)=>{let c=je(7);if(l)a.fillStyle="#000",a.fillRect(0,0,pi,pi);else{a.fillStyle="#6a2220",a.fillRect(0,0,pi,pi),a.fillStyle="#a8443f",a.fillRect(An,0,An,An),a.fillStyle="#7e2a27",a.fillRect(0,An,An,An),a.fillStyle="#8a2e2a",a.fillRect(An,An,An,An);for(let v=0;v<9e3;v++){let M=c()*pi,T=c()*pi,E=2+c()*26,_=2+c()*10;a.fillStyle=c()<.5?"rgba(40,6,6,0.06)":"rgba(255,140,120,0.045)",a.fillRect(M,T,E,_)}}let h=(v,M,T=!1,E=2)=>{l||(t(a,v,M,T),a.strokeStyle="rgba(38,6,6,0.95)",a.lineWidth=E+1,a.stroke(),a.save(),a.translate(1.5,1.5),t(a,v,M,T),a.strokeStyle="rgba(255,150,130,0.2)",a.lineWidth=1,a.stroke(),a.restore())},f=(v,M,T,E=null)=>{l||(t(a,v,M,!0),a.fillStyle=T,a.fill(),E&&(a.strokeStyle=E,a.lineWidth=2,a.stroke()))},u=(v,M,T=5)=>{l?(a.save(),a.shadowColor="#ff2010",a.shadowBlur=14,t(a,v,M,!1),a.strokeStyle="#ff2a12",a.lineWidth=T+2,a.lineCap="round",a.lineJoin="round",a.stroke(),a.restore(),t(a,v,M,!1),a.strokeStyle="#ffb49a",a.lineWidth=Math.max(1.5,T*.4),a.stroke()):(t(a,v,M,!1),a.strokeStyle="#ff6a50",a.lineWidth=T,a.lineCap="round",a.lineJoin="round",a.stroke())},d=(v,M,T,E,_)=>h(v,[[M,T],[E,T],[E,_],[M,_]],!0),m=v=>{v(M=>M),v(e)},g=i.top;f(g,r(1,.1),"#323238","rgba(15,15,18,0.95)"),f(g,[[-.16,-5.25],[.16,-5.25],[.12,-4.5],[-.12,-4.5]],"#38383e"),m(v=>{let M=s(-.03,-.03),T=s(.24,.42,.45,6.2);f(g,v([...M,...T.reverse()]),"#303036","rgba(15,15,18,0.95)"),l||(t(a,g,v(s(.22,.4,.5,6.15)),!1),a.strokeStyle="rgba(130,130,140,0.55)",a.lineWidth=2,a.stroke()),h(g,v(s(1.15,1,2.4,5.9))),h(g,v([[2.44,3.36],[3.93,2.87],[5.8,3.68]])),h(g,v([[2.62,3.95],[3.93,3.42],[5.6,4.08],[5.7,4.4]])),h(g,v([[3,3.25],[3,1.6]])),h(g,v([[4.3,3],[4.35,1.7]])),h(g,v([[5.8,2.75],[5.82,4.45]])),h(g,v([[3.38,3.05],[3.45,3.3]])),h(g,v([[4.65,3.15],[4.7,3.42]])),d(g,3.2,1.9,3.35,2.1),d(g,4.8,2.6,4.95,2.85),h(g,v([[.95,-4.3],[1.15,-2.6],[1.4,-1.4],[2.2,-.35]])),h(g,v([[.62,-4.5],[.78,-1]])),h(g,v([[.78,-1],[.62,.4],[.5,2],[.42,5.2]])),h(g,v([[0,-.75],[.3,-.75]])),h(g,v([[0,.4],[.36,.4]])),h(g,v([[0,2.1],[.4,2.1]])),h(g,v([[0,3.7],[.4,3.7]])),d(g,.12,-.55,.34,-.25),d(g,.06,4.2,.2,4.45);for(let[E,_]of[[1.02,-.7],[1.3,-.62]])f(g,v([[E-.05,_-.18],[E+.05,_-.18],[E+.06,_+.18],[E-.06,_+.18]]),"#4a1614");if(h(g,v([[1.15,1.55],[1.85,1.55],[1.85,2.9],[1.15,2.9]]),!0),h(g,v([[1.05,3.2],[1.95,3.2]])),h(g,v([[.8,4.4],[2.2,4.4]])),h(g,v([[.8,4.7],[2.2,4.7]])),f(g,v([[.5,2.1],[.72,2.1],[.72,3.8],[.5,3.8]]),"#38383e"),f(g,v([[2.08,1.35],[2.24,1.4],[2.24,2.95],[2.08,2.95]]),"#38383e"),!l){a.strokeStyle="rgba(15,15,18,0.8)",a.lineWidth=2;for(let E=2.2;E<3.75;E+=.12)t(a,g,v([[.52,E],[.7,E]]),!1),a.stroke();for(let E=1.45;E<2.9;E+=.12)t(a,g,v([[2.1,E],[2.22,E]]),!1),a.stroke()}u(g,v([[.64,-1.35],[.52,-.3],[.4,.7],[.32,1.6]])),u(g,v([[.26,1.9],[.22,2.6]]),3),u(g,v(s(.5,.52,2,4.25)));{let E=s(.5,.52,2,4.25).reduce((_,b)=>Math.abs(b[0]-2.85)<Math.abs(_[0]-2.85)?b:_);u(g,v([E,[E[0]+.08,E[1]+.5],[E[0]+.12,E[1]+1.15],[E[0]+.28,E[1]+1.38]]))}u(g,v([[.62,-4.45],[.7,-4.1]]),5),u(g,v([[6.12,3.05],[6.22,3.4],[6.26,3.7]]),6),u(g,v([[2.02,1.75],[2.02,2.3]]),3)});let p=i.bot;m(v=>{let M=s(-.03,-.03),T=s(.24,.42,.45,6.2);f(p,v([...M,...T.reverse()]),"#3a3a40","rgba(20,20,24,0.9)"),h(p,v(s(1.15,1,2.4,5.9))),h(p,v([[2.44,3.36],[3.93,2.87],[5.8,3.68]])),h(p,v([[3,3.25],[3,1.6]])),h(p,v([[4.5,3.05],[4.55,1.85]])),h(p,v([[.42,-4.2],[.5,-2],[.5,5.2]])),h(p,v([[.78,-3],[.82,-.6]]));for(let E of[-3.6,-2,-.8,1.2,3,4.3])h(p,v([[0,E],[.5,E]]));d(p,.1,-3.2,.36,-2.3),d(p,.12,1.5,.4,2.6),h(p,v([[1.1,1.6],[1.95,1.6],[1.95,3],[1.1,3]]),!0),h(p,v([[1,3.5],[2.1,3.5]])),f(p,v([[1.12,-.42],[1.95,-.45],[2.25,-.1],[2.15,1.15],[1.85,1.2],[1.05,.95]]),"#4a4a52","#1a1a1e"),f(p,v([[1.24,-.28],[1.9,-.3],[2.1,-.02],[2.02,1],[1.85,1.04],[1.18,.84]]),"#0e0e10"),f(p,v([[.78,4.6],[2.2,4.6],[2.2,5],[.78,5]]),"#3a3a40"),u(p,v(s(.42,.48,2.1,3.35))),u(p,v(s(.42,.48,3.95,5.95))),u(p,v([[.83,-4.55],[.86,-4.15]]),6),u(p,v([[1.8,3.95],[1.8,4.2]]),5),u(p,v([[6.12,3.05],[6.22,3.4],[6.26,3.7]]),6)});let x=i.side;if(f(x,[[-5.6,-.16],[-4.4,-.02],[-3,.16],[-1.6,.26],[-1.6,.06],[-3,-.06],[-4.4,-.24],[-5.5,-.34]],"#3a3a40","rgba(20,20,24,0.9)"),f(x,[[2.85,1.35],[3.25,1.35],[4.95,2.95],[4.6,2.95]],"#3a3a40"),f(x,[[3.6,1.35],[3.85,1.35],[5.4,2.85],[5.2,2.9]],"#45454c"),f(x,[[2.95,-.65],[3.3,-.65],[4.6,-1.6],[4.35,-1.65]],"#3a3a40"),h(x,[[-4.5,.5],[-4.3,.05],[-1.6,0]]),h(x,[[-.5,1.15],[3,1.15],[4.9,1.05]]),h(x,[[-.4,.2],[4.9,.25]]),h(x,[[.6,-.7],[.6,1.3]]),h(x,[[2.2,-.7],[2.2,1.35]]),h(x,[[3.8,-.6],[3.8,1.3]]),h(x,[[4.55,-.5],[4.55,1.3]]),h(x,[[1,.55],[2,.55],[2,.9],[1,.9]],!0),h(x,[[2.5,-.45],[3.5,-.45],[3.5,-.1],[2.5,-.1]],!0),f(x,[[1.4,.6],[2.95,.6],[2.95,.95],[1.4,.95]],"#38383e"),!l){a.strokeStyle="rgba(15,15,18,0.8)",a.lineWidth=2;for(let v=1.5;v<2.95;v+=.11)t(a,x,[[v,.62],[v,.93]],!1),a.stroke()}u(x,[[-1,1.32],[.2,1.36],[.9,1.3]]),u(x,[[-.6,.42],[.8,.44],[2,.4]]),u(x,[[2.4,.42],[3.6,.34],[4.4,.2]]),u(x,[[-4.65,-.1],[-4.3,-.08]],7),u(x,[[1.6,1.2],[2.2,1.2]],4),u(x,[[3.95,-.6],[4.25,-.6]],6);let y=i.front;m(v=>{h(y,v([[.3,.6],[.36,-.3],[.2,-.55]])),f(y,v([[.64,.2],[.76,.2],[.78,.36],[.66,.36]]),"#2e0c0b"),u(y,v([[.46,-.12],[.64,-.06]]),7),u(y,v([[1,.24],[1.12,.2]]),6)})};Fs={map:_n(pi,pi,a=>o(a,!1)),emissive:_n(pi,pi,a=>o(a,!0))};for(let a of[Fs.map,Fs.emissive])a.wrapS=a.wrapT=si;return Fs.nozzle=_n(128,128,a=>{let l=a.createRadialGradient(64,64,0,64,64,64);l.addColorStop(0,"#fff2e0"),l.addColorStop(.25,"#ffa888"),l.addColorStop(.55,"#ff4428"),l.addColorStop(.8,"#a81208"),l.addColorStop(1,"#3a0404"),a.fillStyle=l,a.fillRect(0,0,128,128)}),Fs.canopy=_n(256,512,(a,l,c)=>{let h=Xi[0].z,f=Xi[Xi.length-1].z,u=g=>(g-h)/(f-h)*c,d=a.createLinearGradient(0,0,l,0);d.addColorStop(0,"#2a0606"),d.addColorStop(.3,"#6e1a18"),d.addColorStop(.5,"#8e2c28"),d.addColorStop(.7,"#6e1a18"),d.addColorStop(1,"#2a0606"),a.fillStyle=d,a.fillRect(0,0,l,c),a.fillStyle="rgba(40,6,6,0.5)",a.beginPath(),a.ellipse(l/2,u(-2),l*.12,c*.07,0,0,Math.PI*2),a.fill(),a.fillRect(l*.38,u(-2.6),l*.24,u(-1.95)-u(-2.6)),a.fillStyle="rgba(30,4,4,0.8)",a.fillRect(l*.32,u(-3.4),l*.36,u(-3.15)-u(-3.4)),a.fillStyle="#ff6040";for(let g of[.4,.5,.6])a.fillRect(l*g-3,u(-3.32),6,5);a.fillStyle="rgba(255,200,190,0.18)",a.fillRect(l*.6,u(-4.2),l*.04,u(-1.8)-u(-4.2)),a.fillStyle="#2c2c32",a.fillRect(0,0,l*.11,c),a.fillRect(l*.89,0,l*.11,c),a.fillRect(0,0,l,u(-4.4)),a.fillRect(0,u(-1.12),l,c);let m=(g,p,x)=>{a.beginPath();for(let y=0;y<=20;y++){let v=y/20,M=1-Math.abs(2*v-1);a.lineTo(v*l,u(g+(p-g)*M))}a.strokeStyle="#2c2c32",a.lineWidth=x,a.stroke()};m(-3.42,-3.72,13),m(-2.3,-2.42,12),m(-1.62,-1.45,11),a.fillRect(l*.37,u(-2.42),l*.05,c),a.fillRect(l*.58,u(-2.42),l*.05,c),a.strokeStyle="rgba(160,160,170,0.5)",a.lineWidth=2,a.strokeRect(l*.11,u(-4.4),l*.78,u(-1.12)-u(-4.4))}),Fs}function Rn(i){let t=i.index?i.toNonIndexed():i;t.attributes.normal||t.computeVertexNormals(),t.attributes.uv||t.setAttribute("uv",new Re(new Float32Array(t.attributes.position.count*2),2));for(let e of Object.keys(t.attributes))e!=="position"&&e!=="normal"&&e!=="uv"&&t.deleteAttribute(e);return t.clearGroups(),t}function L2(i){let t=Rn(i.clone());t.applyMatrix4(new le().makeScale(-1,1,1));for(let e of["position","normal","uv"]){let n=t.attributes[e],s=n.itemSize,r=n.array;for(let o=0;o<n.count;o+=3)for(let a=0;a<s;a++){let l=r[(o+1)*s+a];r[(o+1)*s+a]=r[(o+2)*s+a],r[(o+2)*s+a]=l}}return t}var Ee=i=>[Rn(i),L2(i)];function yd(i,t=3){let e=[];for(let s=0;s<i.length-1;s++)for(let r=0;r<t;r++)e.push(tl(i,i[s].z+(i[s+1].z-i[s].z)*r/t));e.push(i[i.length-1]);let n=e.map(s=>({...s}));for(let s=1;s<e.length-1;s++)for(let r of["hw","top","bot"])n[s][r]=(e[s-1][r]+2*e[s][r]+e[s+1][r])/4;return n}var mr=(i,t=0,e={})=>J0(i,e).translate(t,0,0);function Bn(i,t=16){let e=new Sa(i.map(n=>new bt(n[0],n[1])).reverse(),t);return e.rotateX(Math.PI/2),e}function _d(i,t,e,n,s,r,o=!1){let a=new Nn;for(let c=0;c<=32;c++){let[h,f]=Wh({hw:i,top:t,bot:-t,n:e},c/32);c?a.lineTo(h,f):a.moveTo(h,f)}let l=new Ui(a);return o||l.rotateY(Math.PI),l.translate(n,s,r),l}function Jm(i,t,e,n){let s=new Nn;e.forEach((c,h)=>h?s.lineTo(c[0],c[1]):s.moveTo(c[0],c[1])),s.closePath();let r=new Ni(s,{depth:n,bevelEnabled:!0,bevelThickness:.025,bevelSize:.03,bevelSegments:1});r.translate(0,0,-n/2);let o=new R(0,0,1),a=new R(t[0],t[1],0).normalize(),l=new R().crossVectors(o,a);return r.applyMatrix4(new le().makeBasis(o,a,l).setPosition(i[0],i[1],0)),r}var du=null;function D2(){if(du)return du;let i=[];for(let p=0;p<5.9;p+=.14)i.push(p);i.push(5.9,6,6.08,6.14,6.18,6.21,6.24,6.26,6.27);let t=[...i.slice(1).reverse().map(p=>-p),...i],e=14,n=[],s=[],r=p=>p<.55?1-(1-p/.55)**2:1-.72*((p-.55)/.45)**2,o=p=>p<.3?1-(1-p/.3)**2.4:1-.72*((p-.3)/.7)**2,a=[],l=[],c=.42,h=.4,f=[],u=[];for(let p of t){let x=Math.abs(p),y=Km(x),v=Math.max(y,w2(x)),M=mu(E2,x),T=mu(T2,x),E=n.length/3;for(let F=0;F<=e;F++){let B=(1-Math.cos(Math.PI*F/e))/2;n.push(p,M+T*(c+(1-c)*r(B)),y+B*(v-y))}let _=n.length/3;for(let F=0;F<=e;F++){let B=(1-Math.cos(Math.PI*F/e))/2;n.push(p,M-T*.75*(h+(1-h)*o(B)),y+B*(v-y))}let b=M+T*c,w=M-T*.75*h,A=b-w;f.push(p,b+.004,y-.004,p,(b+w)/2,y-A*.32,p,w-.004,y-.004),a.push(E),l.push(_)}for(let p=0;p<t.length-1;p++){for(let T=0;T<e;T++){let E=a[p]+T,_=a[p+1]+T,b=_+1,w=E+1;s.push(E,w,_,_,w,b),E=l[p]+T,_=l[p+1]+T,b=_+1,w=E+1,s.push(E,_,w,_,b,w)}let x=a[p]+e,y=a[p+1]+e,v=l[p+1]+e,M=l[p]+e;s.push(x,M,y,y,M,v)}for(let p=0;p<t.length-1;p++)for(let x=0;x<2;x++){let y=p*3+x,v=(p+1)*3+x;u.push(y,v,y+1,v,v+1,y+1)}let d=t.length-1;for(let p=0;p<e;p++){let x=a[d]+p,y=l[d]+p;s.push(x,x+1,y,x+1,y+1,y),x=a[0]+p,y=l[0]+p,s.push(x,y,x+1,x+1,y,y+1)}let m=new oe;m.setAttribute("position",new zt(n,3)),m.setIndex(s),m.computeVertexNormals(),m=Rn(m),m.scale(.995,1,1),jm(m,!0);let g=new oe;return g.setAttribute("position",new zt(f,3)),g.setIndex(u),g.scale(.995,1,1),g.computeVertexNormals(),du={wing:m,le:Rn(g)},du}function N2(){let i=Xi,t=[...gu,...gu.slice(0,-1).reverse().map(h=>[-h[0],h[1]])],e=t.length-1,n=i[0].z,s=i[i.length-1].z,r=[],o=[],a=[];for(let h of i)for(let f=0;f<=e;f++)r.push(t[f][0]*h.hw,h.bot+t[f][1]*(h.top-h.bot),h.z),o.push(f/e,1-(h.z-n)/(s-n));let l=e+1;for(let h=0;h<i.length-1;h++)for(let f=0;f<e;f++){let u=h*l+f,d=u+1,m=u+l,g=m+1;a.push(u,d,g,u,g,m)}for(let[h,f]of[[0,!1],[i.length-1,!0]]){let u=h*l,d=i[h],m=r.length/3;r.push(0,d.bot,d.z),o.push(.5,f?0:1);for(let g=0;g<e;g++)a.push(...f?[m,u+g,u+g+1]:[m,u+g+1,u+g])}let c=new oe;return c.setAttribute("position",new zt(r,3)),c.setAttribute("uv",new zt(o,2)),c.setIndex(a),c.computeVertexNormals(),c}var pu=null;function U2(){if(pu)return pu;let i=[],t=[],e=[],n=[],s=[],r=[],o=[];i.push(Rn(mr(yd(A2,2),0,{capStart:!1}))),t.push(Rn(mr(yd(R2,2),0,{capEnd:!1}))),i.push(Rn(mr([{z:3.8,hw:.64,top:-.1,bot:-.86,n:2.6},{z:4.6,hw:.6,top:-.3,bot:-.8,n:2.6},{z:5.3,hw:.52,top:-.58,bot:-.76,n:2.6},{z:5.6,hw:.4,top:-.6,bot:-.72,n:2.4},{z:5.85,hw:.16,top:-.62,bot:-.68,n:2.2}],0,{capStart:!1}))),s.push(Rn(N2()));{let p=[...gu,...gu.slice(0,-1).reverse().map(v=>[-v[0],v[1]])],x=(v,M,T=1.03)=>{let E=tl(Xi,v),_=M*(p.length-1),b=Math.min(p.length-2,Math.floor(_)),w=_-b,A=p[b][0]+(p[b+1][0]-p[b][0])*w,F=p[b][1]+(p[b+1][1]-p[b][1])*w,B=E.bot+(E.top-E.bot)*.35,Q=E.bot+F*(E.top-E.bot);return new R(A*E.hw*T,B+(Q-B)*T,v)},y=[];for(let v=0;v<=16;v++){let M=.08+.84*v/16,T=1-Math.abs(2*M-1);y.push(x(-3.42-.3*T,M))}t.push(Rn(new ba(new bs(y),24,.045,5,!1)))}let{wing:a,le:l}=D2();t.push(l),i.push(...Ee(mr(yd(C2,2),pl)));let c=[{z:-.66,hw:.64,top:.26,bot:-.68,n:2.6},{z:-.42,hw:.66,top:.3,bot:-.7,n:2.6}];t.push(...Ee(mr(c,pl,{capStart:!1,capEnd:!1}))),n.push(...Ee(_d(.56,.38,2.4,pl,-.2,-.56)));{let x=mr([{z:-.05,hw:.62,top:1.68,bot:.8,n:3.4},{z:.15,hw:.64,top:1.7,bot:.84,n:3.4},{z:.6,hw:.64,top:1.68,bot:.95,n:3.4},{z:1.1,hw:.6,top:1.64,bot:1.2,n:3.2}],pl,{capStart:!1}),y=x.attributes.position;for(let M=0;M<y.count;M++)y.getZ(M)<0&&y.setZ(M,y.getZ(M)+(y.getY(M)-1.24)*.75);x.computeVertexNormals(),t.push(...Ee(x));let v=_d(.46,.42,3.2,0,0,0);v.rotateX(Math.atan(.75)),v.translate(pl,1.24,.03),n.push(...Ee(v))}i.push(...Ee(Jm([1.82,1.3],[.47,.88],[[2.85,0],[4.55,1.62],[5.8,1.62],[5.75,0]],.2))),i.push(...Ee(Jm([1.75,-.6],[.6,-.8],[[2.95,0],[4.4,1.22],[4.78,1.22],[4.95,0]],.17)));{let p=[[0,1.03],[.55,1.03],[.82,1.2],[2.02,1.2],[2.32,.86],[2.52,.44],[2.32,.04],[2.02,-.3],[.95,-.32],[.55,-.5],[0,-.5]],x=new Nn;[...p,...p.slice(1,-1).reverse().map(M=>[-M[0],M[1]])].forEach((M,T)=>T?x.lineTo(M[0],M[1]):x.moveTo(M[0],M[1])),x.closePath();let v=new Ni(x,{depth:.18,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04,bevelSegments:1});v.translate(0,0,5.08),e.push(Rn(v))}for(let[p,x,y,v,M]of[[gr,xr,.8,8,Math.PI/8],[0,.66,.44,6,0],[0,-.1,.44,6,0]]){let T=new Ve(y*.92,v).rotateZ(M).translate(p,x,5.31),E=new Es(y*.92,y*1.04,v).rotateZ(M).translate(p,x,5.315);p?(n.push(...Ee(T)),t.push(...Ee(E))):(n.push(Rn(T)),t.push(Rn(E)))}for(let p of[.66,-.1])for(let x=-3;x<=3;x++){if(Math.abs(x)<=1)continue;let y=new ge(.62-Math.abs(x)*.06,.025,.02).translate(0,p+x*.1,5.33);t.push(Rn(y))}t.push(...Ee(mr([{z:4.9,hw:.68,top:1.18,bot:-.36,n:2.8},{z:5.32,hw:.68,top:1.16,bot:-.34,n:2.8}],gr,{capStart:!1,capEnd:!1}).translate(0,0,0)));let h=Bn([[.66,5.3],[.66,5.42],[.62,5.44],[.62,5.6],[.6,5.62],[.58,6],[.54,6.08],[.47,6.06],[.47,5.7]],16);e.push(...Ee(h.clone().translate(gr,xr,0))),n.push(...Ee(_d(.47,.47,2,gr,xr,5.66,!0))),o.push(...Ee(new Ve(.44,20).translate(gr,xr,5.74))),r.push(...Ee(new Es(.44,.47,20).translate(gr,xr,5.75)));let f=Bn([[.31,5.28],[.32,5.48],[.27,5.5],[.24,5.38]],14);for(let p of[.66,-.1])e.push(Rn(f.clone().translate(0,p,0))),o.push(Rn(new Ve(.25,16).translate(0,p,5.42)));for(let p of[1,-1]){let x=new Ve(.1,3);x.rotateZ(p>0?0:Math.PI),r.push(Rn(x.translate(p*2.32,xr+.02,5.33)))}let u=yr;t.push(...Ee(Bn([[.02,-2.85],[.18,-2.72],[.26,-2.4],[.27,-1.6],[.22,-1.2],[.02,-1.05]],14).translate(u.x,u.y,0))),r.push(...Ee(Bn([[.275,-2.05],[.275,-1.95]],14).translate(u.x,u.y,0))),t.push(...Ee(Bn([[.065,u.muzzle],[.075,u.muzzle+.15],[.075,-2.6]],8).translate(u.x,u.y,0))),t.push(...Ee(Bn([[.1,u.muzzle-.02],[.1,u.muzzle+.14]],8).translate(u.x,u.y,0))),t.push(...Ee(Bn([[.1,u.muzzle+.5],[.1,u.muzzle+.62]],8).translate(u.x,u.y,0))),r.push(...Ee(Bn([[.09,u.muzzle+.3],[.09,u.muzzle+.42]],8).translate(u.x,u.y,0))),r.push(...Ee(new Ve(.05,8).rotateY(Math.PI).translate(u.x,u.y,u.muzzle-.025)));let d=_r;i.push(...Ee(Bn([[.2,.62],[.3,.95],[.31,2.5],[.26,2.8],[.02,2.85]],14).translate(d.x,d.y,0))),t.push(...Ee(Bn([[.02,.5],[.22,.55],[.31,.8],[.32,1.05],[.29,1.08]],14).translate(d.x,d.y,0))),t.push(...Ee(Bn([[.25,2.55],[.27,2.8],[.2,3.05],[.02,3.1]],12).translate(d.x,d.y,0))),t.push(...Ee(Bn([[.08,d.muzzle],[.085,d.muzzle+.2],[.085,.6]],8).translate(d.x,d.y,0))),t.push(...Ee(Bn([[.11,d.muzzle-.02],[.11,d.muzzle+.14]],8).translate(d.x,d.y,0))),t.push(...Ee(Bn([[.12,d.muzzle+.48],[.12,d.muzzle+.6]],8).translate(d.x,d.y,0))),r.push(...Ee(Bn([[.1,d.muzzle+.3],[.1,d.muzzle+.42]],8).translate(d.x,d.y,0))),r.push(...Ee(new Ve(.06,8).rotateY(Math.PI).translate(d.x,d.y,d.muzzle-.025))),r.push(...Ee(new xn(.24,.04,6,18).translate(d.x,d.y,.52))),o.push(...Ee(new Ve(.18,16).rotateY(Math.PI).translate(d.x,d.y,.48))),o.push(...Ee(new Ve(.2,16).translate(d.x,d.y,3.11)));let m=new ge(.12,.62,1.6);return m.translate(d.x,d.y+.44,1.75),i.push(...Ee(m)),pu={hull:He([jm(He(i)),a]),dark:He(t),plate:He(e),black:He(n),glass:He(s),glow:He(r),nozzle:He(o)},pu}function Qm(){let i=P2(),t=U2(),e=new ve,n=new Ht({color:16777215,map:i.map,emissive:16777215,emissiveMap:i.emissive,emissiveIntensity:1.6,metalness:.15,roughness:.6,envMapIntensity:.6}),s=new Ht({color:4079173,metalness:.55,roughness:.5,side:Fe}),r=new Ht({color:3421242,metalness:.5,roughness:.55,flatShading:!0}),o=new Ht({color:921105,metalness:.2,roughness:.85,side:Fe}),a=new Ht({color:16777215,map:i.canopy,metalness:.1,roughness:.24,envMapIntensity:.45,emissive:16777215,emissiveMap:i.canopy,emissiveIntensity:.2}),l=new Ht({color:4198416,emissive:16723992,emissiveIntensity:2.2}),c=new Ht({color:2098694,emissive:16777215,emissiveMap:i.nozzle,emissiveIntensity:1.8,side:Fe});for(let[f,u]of[["hull",n],["dark",s],["plate",r],["black",o],["glass",a],["glow",l],["nozzle",c]])e.add(new It(t[f],u));let h=[];for(let f of[1,-1]){let u=an(16728096,1.6);u.position.set(f*gr,xr,6.3),e.add(u),h.push(u)}return e.userData.engines=h,e.userData.muzzles=[new R(yr.x,yr.y,yr.muzzle-.05),new R(-yr.x,yr.y,yr.muzzle-.05),new R(_r.x,_r.y,_r.muzzle-.05),new R(-_r.x,_r.y,_r.muzzle-.05)],e.userData.missileMuzzle=new R(0,-1,-2),e}var Bs=Ct.planet,vd=new R(0,-(Bs.radius+Bs.atmosphere+Bs.clearance),0),tg=new R;function F2(i){return tg.subVectors(i,vd).length()-Bs.radius}function vr(i){return F2(i)-Bs.atmosphere}function xl(i,t){return t.subVectors(vd,i).normalize()}var B2=`
  varying vec2 vNdc;
  void main() {
    vNdc = position.xy;
    gl_Position = vec4(position.xy, 1.0, 1.0); // ganz hinten (Tiefe 1): nur dort sichtbar, wo nichts anderes ist
  }
`,O2=`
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
`,xu=class{constructor(t,e){this.uniforms={uInvProj:{value:new le},uCamWorld:{value:new le},uUp:{value:new R(0,1,0)},uH:{value:1e5},uR:{value:Bs.radius},uA:{value:Bs.atmosphere},uSun:{value:e.clone().normalize()},uAxis:{value:new R(0,.57,.82).normalize()},uTime:{value:0}},this.mesh=new It(new Jn(2,2),new Xe({uniforms:this.uniforms,vertexShader:B2,fragmentShader:O2,transparent:!0,premultipliedAlpha:!0,blending:Hc,blendSrc:kc,blendDst:La,depthWrite:!1,depthTest:!0,fog:!1})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-8,t.add(this.mesh)}update(t,e){let n=this.uniforms;t.updateMatrixWorld(),n.uInvProj.value.copy(t.projectionMatrixInverse),n.uCamWorld.value.copy(t.matrixWorld);let s=tg.subVectors(t.position,vd),r=s.length();n.uUp.value.copy(s).divideScalar(r),n.uH.value=Math.max(1,r-Bs.radius),n.uTime.value=e}};var Io=new R(0,0,-1),Ed=new R(0,1,0),Ai=new R,Sr=new R,Ze=new R,Md=new R,Po=new We,ag=new Hn,eg=new le;function Ci(i,t,e,n){Ai.subVectors(t,i);let s=Ai.lengthSq(),r=0;return s>0&&(r=Math.max(0,Math.min(1,Sr.subVectors(e,i).dot(Ai)/s))),Ze.copy(i).addScaledVector(Ai,r),Ze.distanceToSquared(e)<=n*n}var ng=20,z2=[],Lo=class{constructor(t){this.group=t,this.colliders=t.userData.colliders,this.hangarBox=t.userData.hangar,this.scale=t.scale.x,this.radius=t.userData.radius*this.scale,this.center=new R,this.inv=new le,this.normalMat=new he,this.buildGrid(),this.refresh()}buildGrid(){let t=this.colliders;if(!t||t.length<24){this.grid=null;return}let e=ng,n=new R(1/0,1/0,1/0),s=new R(-1/0,-1/0,-1/0);for(let h of t)n.min(h.min),s.max(h.max);n.subScalar(e),s.addScalar(e);let r=[12,12,12],o=new R().subVectors(s,n),a=[o.x/r[0],o.y/r[1],o.z/r[2]],l=new Array(r[0]*r[1]*r[2]);for(let h=0;h<l.length;h++)l[h]=[];let c=(h,f)=>Math.max(0,Math.min(r[f]-1,Math.floor((h-n.getComponent(f))/a[f])));for(let h of t){let f=c(h.min.x-e,0),u=c(h.max.x+e,0),d=c(h.min.y-e,1),m=c(h.max.y+e,1),g=c(h.min.z-e,2),p=c(h.max.z+e,2);for(let x=f;x<=u;x++)for(let y=d;y<=m;y++)for(let v=g;v<=p;v++)l[(x*r[1]+y)*r[2]+v].push(h)}this.grid={min:n,max:s,n:r,cell:a,cells:l}}candidates(t,e){let n=this.grid;if(!n||e>ng)return this.colliders;if(t.x<n.min.x||t.y<n.min.y||t.z<n.min.z||t.x>=n.max.x||t.y>=n.max.y||t.z>=n.max.z)return z2;let s=Math.min(n.n[0]-1,Math.floor((t.x-n.min.x)/n.cell[0])),r=Math.min(n.n[1]-1,Math.floor((t.y-n.min.y)/n.cell[1])),o=Math.min(n.n[2]-1,Math.floor((t.z-n.min.z)/n.cell[2]));return n.cells[(s*n.n[1]+r)*n.n[2]+o]}refresh(){this.group.updateMatrixWorld(!0),this.inv.copy(this.group.matrixWorld).invert(),this.normalMat.setFromMatrix4(this.group.matrixWorld),this.group.getWorldPosition(this.center)}near(t,e=0){let n=this.radius+e;return t.distanceToSquared(this.center)<n*n}toLocal(t,e){return e.copy(t).applyMatrix4(this.inv)}pointInside(t,e=0){if(!this.near(t,e))return!1;let n=this.toLocal(t,Ai);e/=this.scale;for(let s of this.candidates(n,e))if(n.x>s.min.x-e&&n.x<s.max.x+e&&n.y>s.min.y-e&&n.y<s.max.y+e&&n.z>s.min.z-e&&n.z<s.max.z+e)return!0;return!1}pushOut(t,e){if(!this.near(t,e+5))return null;let n=this.toLocal(t,Sr);e/=this.scale;let s=null;for(let r=0;r<3;r++){let o=null;for(let a of this.candidates(n,e)){if(n.x<=a.min.x-e||n.x>=a.max.x+e||n.y<=a.min.y-e||n.y>=a.max.y+e||n.z<=a.min.z-e||n.z>=a.max.z+e)continue;let l=[[n.x-(a.min.x-e),-1,0,0],[a.max.x+e-n.x,1,0,0],[n.y-(a.min.y-e),0,-1,0],[a.max.y+e-n.y,0,1,0],[n.z-(a.min.z-e),0,0,-1],[a.max.z+e-n.z,0,0,1]],c=l[0];for(let h of l)h[0]<c[0]&&(c=h);o=c;break}if(!o)break;n.x+=o[1]*o[0],n.y+=o[2]*o[0],n.z+=o[3]*o[0],s=new R(o[1],o[2],o[3])}return s?(t.copy(n).applyMatrix4(this.group.matrixWorld),s.applyMatrix3(this.normalMat).normalize()):null}inHangar(t){if(!this.near(t))return!1;let e=this.toLocal(t,Ai),n=this.hangarBox;return e.x>n.min.x&&e.x<n.max.x&&e.y>n.min.y&&e.y<n.max.y&&e.z>n.min.z&&e.z<n.max.z}},yu=class{constructor(t){this.mesh=md("leader"),this.type="player",this.name="Falke 1",t.add(this.mesh),this.radius=Ct.player.radius,this.vel=new R,this.angVel=new R,this.lives=Ct.player.lives,this.score=0,this.reset()}get pos(){return this.mesh.position}get quat(){return this.mesh.quaternion}forward(t=new R){return t.copy(Io).applyQuaternion(this.mesh.quaternion)}reset(){this.alive=!0,this.shield=Ct.player.shieldMax,this.hull=Ct.player.hullMax,this.missiles=Ct.missile.max,this.heat=0,this.overheated=!1,this.laserCd=0,this.missileCd=0,this.muzzleIdx=0,this.speed=0,this.throttle=0,this.input={pitch:0,yaw:0,roll:0},this.boost=Ct.player.boostMax,this.boosting=!1,this.drifting=!1,this.driftAfter=0,this.moveDir=this.moveDir||new R,this.moveDir.set(0,0,0),this.power=[2,2,2],this.powerTarget=[2,2,2],this.powerMode="balance",this.countermeasures=Ct.countermeasure.max,this.cmCd=0,this.lockWarn=0,this.jamUntil=0,this.inHangar=!1,this.lastDamage=-99,this.target=null,this.vel.set(0,0,0),this.angVel.set(0,0,0),this.mesh.visible=!0}spawnAt(t,e){this.reset(),this.mesh.position.copy(t),this.mesh.quaternion.setFromUnitVectors(Io,e.clone().normalize())}powerFactor(t){return this.power[t]/2}setPower(t){let e=Ct.power.presets[t];e&&(this.powerMode=t,this.powerTarget=e.slice())}get engineMul(){return 1-Ct.power.speedPerFactor+Ct.power.speedPerFactor*this.powerFactor(0)}get weaponMul(){return 1-Ct.power.damagePerFactor+Ct.power.damagePerFactor*this.powerFactor(1)}get maxShield(){return Ct.player.shieldMax*(1-Ct.power.shieldPerFactor+Ct.power.shieldPerFactor*this.powerFactor(2))}getWorldPos(t){return t.copy(this.mesh.position)}maneuver(){let t=Ct.player;if(this.boosting)return t.turnAtBoost;let e=this.speed/t.maxSpeed,[n,s]=t.sweetSpot;return e<n?.85+.15*(e/n):e<=s?1:1-(1-t.turnAtFull)*Math.min(1,(e-s)/(1-s))}updateFlight(t,e,n){let s=Ct.player,r=Ct.drift,o=n.sensitivity,a=n.invertPitch?-1:1;for(let T=0;T<3;T++){let E=this.powerTarget[T]-this.power[T];this.power[T]+=Math.sign(E)*Math.min(Math.abs(E),Ct.power.blend*t)}let l=e.value("brake")>.3;e.value("boost")>.3&&l&&this.boost>0&&!this.inHangar&&(this.drifting||this.speed>r.minSpeed)?(this.drifting||this.forward(this.moveDir),this.drifting=!0):(this.drifting&&(this.driftAfter=.7),this.drifting=!1);let h=this.drifting?r.turnMul:this.maneuver(),f=e.axis("pitchUp","pitchDown")*s.pitchRate*o*a*h,u=e.axis("yawLeft","yawRight")*s.yawRate*o*h,d=e.axis("rollLeft","rollRight")*s.rollRate*o;this.input={pitch:f/s.pitchRate,yaw:u/s.yawRate,roll:d/s.rollRate};let m=1-Math.exp(-8*t);this.angVel.x+=(f-this.angVel.x)*m,this.angVel.y+=(u-this.angVel.y)*m,this.angVel.z+=(d-this.angVel.z)*m,Po.setFromEuler(ag.set(this.angVel.x*t,this.angVel.y*t,this.angVel.z*t,"XYZ")),this.mesh.quaternion.multiply(Po).normalize();let g=this.engineMul;this.throttle+=e.axis("throttleUp","throttleDown")*.7*t,l&&!this.drifting&&(this.throttle-=1.2*t),this.throttle=Math.max(0,Math.min(1,this.throttle));let p=this.throttle*s.maxSpeed*g;if(this.boosting=!1,this.drifting)this.boost=Math.max(0,this.boost-r.boostDrain*t),this.speed=Math.max(0,this.speed-r.decel*t);else{e.value("boost")>.3&&this.boost>0?(p=s.boostSpeed*g,this.boosting=!0,this.boost=Math.max(0,this.boost-s.boostDrain*t)):this.boost=Math.min(s.boostMax,this.boost+s.boostRegen*this.powerFactor(0)*t),l&&(p=0);let T=(this.boosting?s.accel*1.8:s.accel)*(l?1.5:1);this.speed<p?this.speed=Math.min(p,this.speed+T*t):this.speed=Math.max(p,this.speed-T*t)}let x=this.forward(Md);this.drifting||(this.driftAfter>0&&this.moveDir.lengthSq()>.5?(this.driftAfter-=t,this.moveDir.lerp(x,1-Math.exp(-5*t)),this.moveDir.lengthSq()<.01?this.moveDir.copy(x):this.moveDir.normalize()):this.moveDir.copy(x)),this.vel.copy(this.moveDir).multiplyScalar(this.speed),this.mesh.position.addScaledVector(this.vel,t);let y=.5+this.speed/s.boostSpeed*1.6+(this.boosting?.9:0);for(let T of this.mesh.userData.engines)T.scale.setScalar(y*(.9+Math.random()*.2));let v=this.boosting||this.inHangar?0:1,M=this.mesh.userData;if(M.setFoil){let T=1.6*t;M.foil+=Math.max(-T,Math.min(T,v-M.foil)),M.setFoil(M.foil*M.foil*(3-2*M.foil))}}muzzleWorld(t,e){return e.copy(this.mesh.userData.muzzles[t]).applyMatrix4(this.mesh.matrixWorld)}},Ye=new R,ds=new R,Mr=new R,ig=new R;function sg(i,t){return i.fwd?t.copy(i.fwd):i.forward?i.forward(t):t.set(0,0,-1)}var _u=class{constructor(t,e,n){this.scene=t,this.mesh=e,t.add(e),this.radius=n.radius,this.turnRate=n.turnRate,this.cruise=n.speed,this.maxSpeed=n.maxSpeed,this.fireRange=n.fireRange,this.laserSpeed=n.laserSpeed,this.alive=!0,this.speed=40,this.fwd=new R(0,0,-1),this.prevFwd=new R(0,0,-1),this.vel=new R,this.target=null,this.mode="idle",this.timer=0,this.evadeTimer=0,this.evadeCd=1+Math.random()*2,this.evadeDir=new R,this.mergeTimer=0,this.mergeSide=new R,this.fireCd=1+Math.random(),this.skill=.75+Math.random()*.4,this.lastHit=-99}get pos(){return this.mesh.position}getWorldPos(t){return t.copy(this.mesh.position)}forward(t=new R){return t.copy(this.fwd)}steer(t,e,n){let s=this.fwd.angleTo(t);if(s<1e-4)return;let r=Math.min(1,e*n/s);this.fwd.lerp(t,r).normalize()}startEvade(t=1.4+Math.random()*1.2){this.evadeCd>0||(this.evadeTimer=t,this.evadeCd=t+2.5+Math.random()*2.5,Ye.set(Math.random()-.5,Math.random()-.5,Math.random()-.5),Ye.addScaledVector(this.fwd,-Ye.dot(this.fwd)).normalize(),this.evadeDir.copy(this.fwd).multiplyScalar(.25).add(Ye).normalize())}threatenedBy(t){for(let e of t){if(!e||!e.alive)continue;Ye.subVectors(this.pos,e.pos);let n=Ye.length();if(!(n>520||n<1)&&sg(e,ds).dot(Ye.divideScalar(n))>.96)return e}return null}pursue(t,e,n){let s=Ye.subVectors(t.pos,this.pos),r=s.length(),o=ds.copy(s).divideScalar(r||1),a=sg(t,Mr),l=t.vel||ig.set(0,0,0),c=t.speed!==void 0?t.speed:l.length(),f=ig.copy(t.pos).addScaledVector(l,r/this.laserSpeed*this.skill).sub(this.pos),u=f.length();f.divideScalar(u||1);let d=this.fwd.dot(f),m=-a.dot(o),g=this.cruise;if(this.canFire=r<this.fireRange&&d>.993,this.mergeTimer>0)return e.copy(this.mergeSide),g=this.cruise,this.canFire=!1,g;if(r<320&&m>.55&&this.fwd.dot(o)>.4)return this.mergeTimer=1.6+Math.random()*.8,Mr.set(Math.random()-.5,Math.random()-.5,Math.random()-.5),Mr.addScaledVector(o,-Mr.dot(o)).normalize(),this.mergeSide.copy(o).multiplyScalar(.35).add(Mr).normalize(),e.copy(this.mergeSide),g;if(r>900)e.copy(f),g=this.maxSpeed;else{let p=Mr.copy(t.pos).addScaledVector(a,-110).sub(this.pos).normalize(),x=d>.95?1:.55;e.copy(p).multiplyScalar(1-x).addScaledVector(f,x).normalize(),d>.7&&r<420?g=Bi.clamp(c+(r-170)*.25,35,this.maxSpeed):m<-.3?g=this.maxSpeed*.95:g=this.cruise*.85}return g}strafe(t,e,n){let s=Ye.subVectors(t,this.pos),r=s.length();return s.divideScalar(r||1),this.mode==="egress"?(e.copy(this.evadeDir),this.canFire=!1,this.timer<=0&&(this.mode="attack"),this.maxSpeed):(e.copy(s),this.canFire=r<n+this.fireRange&&this.fwd.dot(s)>.985,r<n+160&&(this.mode="egress",this.timer=4+Math.random()*2,ds.set(Math.random()-.5,Math.random()-.5,Math.random()-.5),ds.addScaledVector(s,-ds.dot(s)).normalize(),this.evadeDir.copy(s).multiplyScalar(-.6).add(ds).normalize()),r>1200?this.maxSpeed:this.cruise)}avoid(t,e,n,s){let r=50+this.speed*.9;for(let a of e.hulls)a.near(this.pos,200)&&(Ye.copy(this.pos).addScaledVector(this.fwd,r),a.pointInside(Ye,18)&&a!==n&&(ds.subVectors(this.pos,a.center).normalize(),t.addScaledVector(ds,2.5).normalize(),this.mergeTimer=0));if(s)for(let a of s){if(a===this||!a.alive)continue;Ye.subVectors(this.pos,a.pos);let l=Ye.length();l<30&&l>.01&&t.addScaledVector(Ye,(30-l)/(30*l)).normalize()}let o=vr(this.pos);o<700&&t.addScaledVector(xl(this.pos,Ye),-3*(1-o/700)).normalize(),this.pos.length()>Ct.arenaRadius-300&&t.copy(this.pos).negate().normalize()}move(t,e,n,s,r=1){this.steer(t,this.turnRate*r,n),this.speed+=(e-this.speed)*Math.min(1,1.2*n),this.vel.copy(this.fwd).multiplyScalar(this.speed),this.pos.addScaledVector(this.vel,n);for(let l of s.hulls)l.pushOut(this.pos,this.radius);let o=Ye.subVectors(this.fwd,this.prevFwd).divideScalar(Math.max(n,.001));this.prevFwd.copy(this.fwd);let a=ds.set(0,1,0).applyQuaternion(this.mesh.quaternion);a.addScaledVector(o,.8).addScaledVector(this.fwd,-a.dot(this.fwd)).normalize(),eg.lookAt(Mr.set(0,0,0),this.fwd,a),Po.setFromRotationMatrix(eg),this.mesh.quaternion.slerp(Po,Math.min(1,7*n)),this.mesh.updateMatrixWorld()}fireAt(t,e,n,s,r){let a=this.mesh.userData.muzzles;this.muzzleIdx=((this.muzzleIdx||0)+1)%a.length;let l=a[this.muzzleIdx].clone().applyMatrix4(this.mesh.matrixWorld);Ye.copy(e);let c=.03/this.skill;Ye.x+=(Math.random()-.5)*c,Ye.y+=(Math.random()-.5)*c,Ye.z+=(Math.random()-.5)*c,Ye.normalize(),n.fire(l,Ye,r,1.5,s,this.team),t.audio.laser(this.team==="enemy",l.distanceTo(t.camera.position))}updateEngines(){let t=.5+this.speed/this.maxSpeed*1.4;for(let e of this.mesh.userData.engines||[])e.scale.setScalar(t*1.6*(.9+Math.random()*.2))}},H2=0,vu=class extends _u{constructor(t,e,n){let s=Ct.enemyFighter;super(t,Qm(),{radius:s.radius,turnRate:s.turnRate,speed:s.speed,maxSpeed:s.maxSpeed,fireRange:s.fireRange,laserSpeed:s.laserSpeed}),this.id=++H2,this.team="enemy",this.cruiser=e,this.type="fighter",this.bomber=!!(n&&n.station&&n.station.alive&&Math.random()<s.bomberShare),this.name=this.bomber?"Blutfalke-Bomber":"Blutfalke-J\xE4ger",this.hp=s.hp,this.maxHp=this.hp,this.mode="launch",this.timer=2.2,this.retarget=0,this.lock=0,this.missileCd=6+Math.random()*8;let r=e.group.userData.launch,o=r.pos.clone().add(new R((Math.random()-.5)*20,0,(Math.random()-.5)*40));o.applyMatrix4(e.group.matrixWorld),this.mesh.position.copy(o),this.fwd.copy(r.dir).transformDirection(e.group.matrixWorld),this.prevFwd.copy(this.fwd),this.mesh.quaternion.setFromUnitVectors(Io,this.fwd),this.speed=60}damage(t,e){this.alive&&(this.hp-=t,this.lastHit=e.time,this.hp<=0?(this.alive=!1,e.onFighterDestroyed(this)):Math.random()<.6&&this.startEvade())}chooseTarget(t){if(this.bomber&&t.station&&t.station.alive)return t.station;let e=null,n=1/0;for(let s of t.friendlies()){let r=s.pos.distanceTo(this.pos)*(s===t.player?.75:1);r<n&&(n=r,e=s)}return e}update(t,e){let n=Ct.enemyFighter,s=Sr;this.timer-=t,this.fireCd-=t,this.evadeCd-=t,this.evadeTimer-=t,this.mergeTimer-=t,this.retarget-=t,this.missileCd-=t;let r=this.cruise;this.canFire=!1;let o=!1;if(this.mode==="launch")s.copy(this.fwd),r=n.speed,this.timer<=0&&(this.mode="attack");else{(this.retarget<=0||!this.target||!this.target.alive||this.target===e.player&&e.playerInOwnHangar)&&(this.target=this.chooseTarget(e),this.retarget=4+Math.random()*3),this.evadeTimer<=0&&Math.random()<t*1.5&&this.threatenedBy(e.friendlies())&&this.startEvade();let a=this.target;if(this.evadeTimer>0)s.copy(this.evadeDir),r=this.maxSpeed,Math.random()<t*.8&&this.evadeDir.applyAxisAngle(this.fwd,Math.PI*(.5+Math.random()));else if(a)if(a.type==="station")r=this.strafe(a.center,s,a.size),this.canFire&&this.fireCd<=0&&(this.fireCd=n.fireCooldown*(.7+Math.random()*.5),this.fireAt(e,Ze.subVectors(a.center,this.pos).normalize(),e.enemyLasers,n.laserDamage,n.laserSpeed));else{if(r=this.pursue(a,s,t),this.canFire&&this.fireCd<=0){this.fireCd=n.fireCooldown*(.8+Math.random()*.6);let l=a.pos.distanceTo(this.pos);Ze.copy(a.pos).addScaledVector(a.vel,l/n.laserSpeed*this.skill).sub(this.pos).normalize(),this.fireAt(e,Ze,e.enemyLasers,n.laserDamage,n.laserSpeed)}if(a===e.player&&!this.bomber&&e.player.alive&&!e.player.inHangar){let l=Ct.enemyMissile;Ze.subVectors(a.pos,this.pos);let c=Ze.length();!(e.time<(e.player.jamUntil||0))&&c<l.lockRange&&this.fwd.dot(Ze.divideScalar(c||1))>l.lockCone&&(o=!0,this.lock+=t,this.lock>=l.lockTime&&this.missileCd<=0&&e.fireEnemyMissile(this)&&(this.lock=0,this.missileCd=l.cooldown*(.8+Math.random()*.5)))}}else{Ze.subVectors(this.cruiser.center,this.pos);let l=Ze.length();s.copy(Ze).normalize(),l<this.cruiser.hull.radius+300&&s.cross(Ed).normalize(),r=this.cruise*.8}}o?e.player&&(e.player.lockWarn=Math.max(e.player.lockWarn,Math.min(1,this.lock/Ct.enemyMissile.lockTime))):this.lock=Math.max(0,this.lock-t*2),this.avoid(s,e,this.mode==="launch"?this.cruiser.hull:null,e.fighters),this.move(s,r,t,e,this.evadeTimer>0?1.25:1),this.updateEngines()}dispose(){this.wrecked||this.scene.remove(this.mesh)}},rg=[[-26,2,22],[26,2,22],[-52,4,44],[52,4,44]],Mu=class extends _u{constructor(t,e){let n=Ct.wingman;super(t,md("wing"),{radius:n.radius,turnRate:n.turnRate,speed:n.speed,maxSpeed:n.maxSpeed,fireRange:n.fireRange,laserSpeed:Ct.laser.speed}),this.index=e,this.team="friend",this.type="wingman",this.name=n.callsigns[e]||"Falke "+(e+2),this.shield=n.shield,this.hull=n.hull,this.hp=n.shield+n.hull,this.maxHp=this.hp,this.order="cover",this.orderTarget=null,this.kills=0,this.skill=.85+Math.random()*.25}dock(t,e,n){this.mesh.position.copy(t),this.fwd.copy(e),this.prevFwd.copy(e),this.launchDir=n.clone(),this.mesh.quaternion.setFromUnitVectors(Io,e),this.mode="docked",this.speed=0,this.vel.set(0,0,0),this.mesh.userData.setFoil&&(this.mesh.userData.foil=0,this.mesh.userData.setFoil(0)),this.mesh.updateMatrixWorld()}launch(t){this.mode="launchWait",this.timer=t}damage(t,e){!this.alive||this.mode==="docked"||(this.lastHit=e.time,this.shield>0?(this.shield-=t,this.shield<0&&(this.hull+=this.shield,this.shield=0)):this.hull-=t,this.hp=Math.max(0,this.shield)+Math.max(0,this.hull),this.hull<=0?(this.alive=!1,e.onWingmanDestroyed(this)):Math.random()<.5&&this.startEvade())}chooseTarget(t){let e=t.fighters.filter(f=>f.alive),n=t.player,s=(f,u,d=null)=>{let m=null,g=u;for(let p of e){if(d&&!d(p))continue;let x=p.pos.distanceTo(f);x<g&&(g=x,m=p)}return m};if(this.order==="attack"&&this.orderTarget&&this.orderTarget.alive)return this.orderTarget;this.order==="attack"&&(this.order="free");let r=n.alive&&!t.playerInOwnHangar;if(this.order==="cover"&&r)return s(n.pos,900,f=>f.target===n)||s(this.pos,600,f=>f.target===this);if(this.order==="defend"&&t.station&&t.station.alive)return s(t.station.center,2200)||s(this.pos,1200);let o=t.station&&t.station.alive?s(t.station.center,1100):null,a=n.alive?s(n.pos,700,f=>f.target===n):null,l=s(this.pos,900);if(l)return l;let c=s(this.pos,3200),h=[a,o,c].filter(Boolean);return h.length?h[this.index%h.length]:null}update(t,e){let n=Ct.wingman,s=Sr,r=e.player;this.timer-=t,this.fireCd-=t,this.evadeCd-=t,this.evadeTimer-=t,this.mergeTimer-=t,this.retarget=(this.retarget||0)-t,this.canFire=!1;let o=this.cruise;if(this.mode==="docked"){this.updateEngines();return}if(this.mode==="launchWait"){this.timer<=0&&(this.mode="launch",this.timer=5),this.updateEngines();return}if(this.mode==="launch"){s.copy(this.launchDir),o=n.speed,this.speed=Math.min(this.speed+35*t,n.speed),this.timer<=0&&!e.carrier.inHangar(this.pos)&&(this.mode="fly"),this.fwd.copy(this.launchDir),this.vel.copy(this.fwd).multiplyScalar(this.speed),this.pos.addScaledVector(this.vel,t),this.mesh.updateMatrixWorld(),this.updateEngines(),this.updateFoil(t,0);return}if(this.evadeTimer<=0&&Math.random()<t*1.2&&this.threatenedBy(e.fighters)&&this.startEvade(),this.retarget<=0||!this.target||!this.target.alive){let c=this.target;c&&c.alive&&c.type==="fighter"&&c.pos.distanceTo(this.pos)<1e3&&(this.order!=="attack"||c===this.orderTarget)||(this.target=this.chooseTarget(e)),this.retarget=2+Math.random()*1.5}let a=this.target;if(this.evadeTimer>0)s.copy(this.evadeDir),o=this.maxSpeed;else if(a&&a.type==="fighter"){if(o=this.pursue(a,s,t),this.canFire&&this.fireCd<=0){this.fireCd=n.fireCooldown*(.8+Math.random()*.5);let c=a.pos.distanceTo(this.pos);Ze.copy(a.pos).addScaledVector(a.vel,c/Ct.laser.speed).sub(this.pos).normalize(),this.fireAt(e,Ze,e.wingLasers,n.laserDamage,Ct.laser.speed)}}else if(a){let c=a.getWorldPos(Md);o=this.strafe(c,s,(a.radius||10)+40),this.canFire&&this.fireCd<=0&&(this.fireCd=n.fireCooldown,this.fireAt(e,Ze.subVectors(c,this.pos).normalize(),e.wingLasers,n.laserDamage,Ct.laser.speed))}else if(r.alive&&!e.playerInOwnHangar){let c=rg[this.index%rg.length],h=Ze.set(c[0],c[1],c[2]).applyQuaternion(r.quat).add(r.pos),f=r.forward(Md);h.addScaledVector(f,40);let u=h.sub(this.pos),d=u.length();s.copy(u).divideScalar(d||1),d<60&&s.lerp(f,1-d/60).normalize();let m=u.dot(f);this.catchUp=d>250,o=Bi.clamp(r.speed+m*.6,20,this.catchUp?Ct.player.boostSpeed:this.maxSpeed),r.boosting&&(o=Math.max(o,r.speed))}else{let c=e.station&&e.station.alive?e.station.center:e.carrier.center;Ze.subVectors(c,this.pos),s.copy(Ze).normalize(),Ze.length()<900&&s.cross(Ed).normalize()}if(this.avoid(s,e,null,e.wingmen),r.alive){Ze.subVectors(this.pos,r.pos);let c=Ze.length();c<18&&c>.01&&s.addScaledVector(Ze,1/c).normalize()}let l=r.boosting||this.catchUp&&!a&&this.evadeTimer<=0;(a||this.evadeTimer>0)&&(this.catchUp=!1),this.move(s,Math.min(o,l?Ct.player.boostSpeed:this.maxSpeed),t,e,this.evadeTimer>0?1.25:1),this.updateEngines(),this.updateFoil(t,a||this.evadeTimer>0?1:r.boosting?0:1),e.time-this.lastHit>3&&(this.shield=Math.min(n.shield,this.shield+10*t)),this.hp=Math.max(0,this.shield)+Math.max(0,this.hull)}updateFoil(t,e){let n=this.mesh.userData;if(!n.setFoil)return;let s=1.6*t;n.foil+=Math.max(-s,Math.min(s,e-n.foil)),n.setFoil(n.foil*n.foil*(3-2*n.foil))}dispose(){this.wrecked||this.scene.remove(this.mesh)}},Sd=class{constructor(t,e){this.cruiser=t,this.type="turret",this.name="Gesch\xFCtzturm",this.mesh=Q0(),this.mesh.position.set(...e.pos),this.mesh.quaternion.setFromUnitVectors(Ed,new R(...e.up));let n=1.5;this.mesh.scale.setScalar(n/t.group.scale.x),t.group.add(this.mesh),this.radius=6*n,this.hp=Ct.cruiser.turretHp,this.maxHp=this.hp,this.alive=!0,this.cd=Math.random()*Ct.cruiser.turretCooldown,this.worldPos=new R,this.inv=new le}refresh(){this.mesh.updateMatrixWorld(!0),this.mesh.localToWorld(this.worldPos.set(0,5,0)),this.inv.copy(this.mesh.matrixWorld).invert()}getWorldPos(t){return t.copy(this.worldPos)}damage(t,e){this.alive&&(this.hp-=t,this.hp<=0&&(this.alive=!1,this.mesh.userData.head.visible=!1,e.onTurretDestroyed(this)))}update(t,e){if(!this.alive)return;this.cd-=t;let n=null,s=Ct.cruiser.turretRange;for(let u of e.friendlies()){let d=this.worldPos.distanceTo(u.pos);d<s&&(s=d,n=u)}if(!n)return;let r=s/420,o=Ai.copy(n.pos).addScaledVector(n.vel,r*.85),a=Sr.copy(o).applyMatrix4(this.inv);a.y-=5;let l=this.mesh.userData.head,c=this.mesh.userData.barrels;l.rotation.y=Math.atan2(-a.x,-a.z);let h=Math.hypot(a.x,a.z),f=Math.atan2(a.y,h);if(c.rotation.x=Math.max(-.05,f),!(f<.04)&&this.cd<=0){this.cd=Ct.cruiser.turretCooldown*(.7+Math.random()*.6);let u=Ze.subVectors(o,this.worldPos).normalize();u.x+=(Math.random()-.5)*.03,u.y+=(Math.random()-.5)*.03,u.z+=(Math.random()-.5)*.03,u.normalize();let d=this.worldPos.clone().addScaledVector(u,9);e.fireTurretLaser(d,u,Ct.cruiser.turretDamage)}}},bd=class{constructor(t){this.cruiser=t,this.type="reactor",this.name="Reaktorkern";let e=t.group.userData.reactor;this.data=e,this.radius=e.radius*t.group.scale.x,this.hp=Ct.cruiser.reactorHp,this.maxHp=this.hp,this.alive=!0,this.worldPos=new R}refresh(){this.data.group.getWorldPosition(this.worldPos)}getWorldPos(t){return t.copy(this.worldPos)}damage(t,e){this.alive&&(this.hp-=t,this.hp<=0&&(this.alive=!1,this.cruiser.startDying(e,"reactor")))}update(t,e){let n=2+Math.sin(e*(this.hp<this.maxHp?12:3))*.8;this.data.mat.emissiveIntensity=n,this.data.core.rotation.y+=t*.6,this.data.core.rotation.x+=t*.3}},og={shield:{name:"Schildgenerator",hp:()=>Ct.cruiser.shieldGenHp},bridge:{name:"Br\xFCcke",hp:()=>Ct.cruiser.bridgeHp},hangar:{name:"Hangar",hp:()=>Ct.cruiser.hangarHp}},yl=class{constructor(t,e,n){this.cruiser=t,this.type="subsystem",this.kind=e,this.name=og[e].name+" \xB7 "+t.name,this.object=n.object||null,this.local=n.center&&n.center.isVector3?n.center.clone():new R(...n.center||[0,0,0]),this.radius=(n.radius||10)*t.group.scale.x,this.hp=og[e].hp(),this.maxHp=this.hp,this.alive=!0,this.worldPos=new R,this.refresh()}refresh(){this.worldPos.copy(this.local).applyMatrix4(this.cruiser.group.matrixWorld)}getWorldPos(t){return t.copy(this.worldPos)}get shielded(){return this.kind==="bridge"&&this.cruiser.shieldGens.some(t=>t.alive)}damage(t,e,n=!0){if(!(!this.alive||!this.cruiser.alive||this.cruiser.dying)){if(this.shielded){n&&e.hud.message("Br\xFCcke ist abgeschirmt \u2013 zerst\xF6re zuerst beide Schildgeneratoren (Kuppeln)!",2,"warn","bridgeShield");return}this.hp-=t,this.hp<=0&&(this.hp=0,this.alive=!1,e.onSubsystemDestroyed(this))}}},Do=class{constructor(t,e,n){this.scene=t,this.group=e,this.index=n,this.type="cruiser",this.name="Zerst\xF6rer "+["Alpha","Beta","Gamma","Delta","Epsilon"][n%5],t.add(e),this.hull=new Lo(e),this.center=this.hull.center,this.radius=e.userData.radius*e.scale.x*.35,this.wreck=!1,this.hp=Ct.cruiser.hullHp,this.maxHp=this.hp,this.alive=!0,this.dying=!1,this.dieTimer=0,this.spawnTimer=3+n*2.5,this.fighters=new Set,this.turrets=e.userData.turretMounts.map(r=>new Sd(this,r)),this.reactor=new bd(this),e.updateMatrixWorld(!0);let s=e.userData.subsystems||{};this.shieldGens=(s.shieldGens||[]).map(r=>new yl(this,"shield",r)),this.bridge=s.bridge?new yl(this,"bridge",s.bridge):null,this.hangarSys=s.hangarSystem?new yl(this,"hangar",s.hangarSystem):null,this.subsystems=[...this.shieldGens,this.bridge,this.hangarSys].filter(Boolean),this.hangarDestroyed=!1;for(let r of this.turrets)r.refresh();this.reactor.refresh()}getWorldPos(t){return t.copy(this.center)}damage(t,e){!this.alive||this.dying||(this.hp-=t,this.hp<=0&&this.startDying(e,"hull"))}startDying(t,e){this.dying||!this.alive||(this.dying=!0,this.dieTimer=3.2,t.onCruiserDying(this,e))}randomHullPoint(t){let e=this.hull.colliders[Math.floor(Math.random()*this.hull.colliders.length)];return t.set(e.min.x+Math.random()*(e.max.x-e.min.x),e.max.y,e.min.z+Math.random()*(e.max.z-e.min.z)),Math.random()<.5&&(t.y=e.min.y),t.applyMatrix4(this.group.matrixWorld)}update(t,e,n){if(this.wreck){this.updateWreck(t,e);return}if(this.alive){if(this.reactor.update(t,n),this.dying){if(this.dieTimer-=t,Math.random()<t*10){let s=this.randomHullPoint(new R);e.effects.explosion(s,2+Math.random()*2),e.audio.explosion(1.5,s.distanceTo(e.camera.position))}this.dieTimer<=0&&e.onCruiserDestroyed(this);return}for(let s of this.turrets)s.update(t,e);this.spawnTimer-=t,this.spawnTimer<=0&&(this.spawnTimer=Ct.cruiser.spawnInterval*(.8+Math.random()*.4),!this.hangarDestroyed&&this.fighters.size<Ct.cruiser.maxFightersPerCruiser&&e.fighters.length<Ct.cruiser.maxFightersTotal&&e.spawnFighter(this))}}};Do.prototype.becomeWreck=function(i){this.alive=!1,this.dying=!1,this.wreck=!0,this.wreckTime=0,this.falling=!1,this.burnedUp=!1,this.vel=new R((Math.random()-.5)*4,(Math.random()-.5)*2,(Math.random()-.5)*4),this.tumble=new R((Math.random()-.5)*.012,(Math.random()-.5)*.006,(Math.random()-.5)*.01);for(let e of this.turrets)e.alive=!1;for(let e of this.subsystems)e.alive=!1;this.materials=new Set,this.group.traverse(e=>{e.isPointLight&&(e.visible=!1),e.isSprite&&(e.visible=!1),e.material&&e.material.blending===Ke&&(e.visible=!1),e.isMesh&&e.material&&this.materials.add(e.material)});for(let e of this.materials)e.isMeshBasicMaterial&&e.color.multiplyScalar(.15),e.isMeshStandardMaterial&&(e.color.multiplyScalar(.6),e.emissiveIntensity=0);this.fires=[];let t=new le().copy(this.group.matrixWorld).invert();for(let e=0;e<7;e++){let n=an(16742954,40+Math.random()*50);n.position.copy(this.randomHullPoint(new R).applyMatrix4(t)),this.group.add(n),this.fires.push(n)}this.heatGlow=an(16738848,1),this.heatGlow.visible=!1,this.group.add(this.heatGlow),this.heat=0};Do.prototype.updateWreck=function(i,t){let e=Ct.planet;this.wreckTime+=i;let n=vr(this.center);if(!this.falling&&n<e.fallZone&&(this.falling=!0,t.hud.message(this.name+" ist man\xF6vrierunf\xE4hig und st\xFCrzt auf den Planeten!",3.5,"alert")),this.falling){let s=e.gravity*(n<0?2.2:1);this.vel.addScaledVector(xl(this.center,Ai),s*i),n<0&&this.vel.multiplyScalar(1-.08*i),this.tumble.x+=(.015-this.tumble.x)*i*.2}this.group.position.addScaledVector(this.vel,i),this.group.rotateX(this.tumble.x*i),this.group.rotateY(this.tumble.y*i),this.group.rotateZ(this.tumble.z*i),this.hull.refresh();for(let s of this.fires)s.material.opacity=.55+Math.random()*.45;if(Math.random()<i*(this.falling&&n<0?4:1.4)){let s=this.randomHullPoint(new R);t.effects.explosion(s,1.5+Math.random()*2),t.audio.explosion(1.2,s.distanceTo(t.camera.position))}if(n<0){this.heat=Math.min(1,-n/1500);let s=this.group.scale.x;this.heatGlow.visible=!0,this.heatGlow.scale.setScalar((300+this.heat*500)/s),this.heatGlow.material.opacity=.35+this.heat*.6,this.heatGlow.position.copy(this.group.worldToLocal(Ai.copy(this.center).addScaledVector(xl(this.center,Sr),120)));for(let o of this.materials)o.isMeshStandardMaterial&&(o.emissiveMap&&(o.emissiveMap=null,o.needsUpdate=!0),o.emissive.setRGB(1,.35,.08),o.emissiveIntensity=this.heat*1.4);if(Math.random()<i*12){let o=this.randomHullPoint(new R);t.effects.explosion(o,1+this.heat*1.5)}let r=Math.max(0,Math.min(1,(-n-2200)/1500));if(r>0){for(let o of this.materials)o.transparent=!0,o.opacity=1-r;for(let o of this.fires)o.material.opacity*=1-r;this.heatGlow.material.opacity*=1-r*.7}r>=1&&(this.burnedUp=!0,t.onWreckGone(this,"burned"))}else!this.falling&&this.wreckTime>30&&(this.burnedUp=!0,t.onWreckGone(this,"breakup"))};var _l=class{constructor(t,e,n){this.scene=t,this.mesh=e,this.vel=n.clone(),this.spin=new R((Math.random()-.5)*4,(Math.random()-.5)*3,(Math.random()-.5)*6),this.alive=!0,this.life=2.5+Math.random()*2.5,this.falling=!1,this.heat=0;for(let s of e.userData.engines||[])s.visible=!1;this.mats=new Set,e.traverse(s=>{s.isMesh&&s.material&&s.material.isMeshStandardMaterial&&this.mats.add(s.material)});for(let s of this.mats)s.color.multiplyScalar(.5);this.fire=an(16740384,6),e.add(this.fire),this.plasma=an(16742960,1),this.plasma.visible=!1,e.add(this.plasma)}get pos(){return this.mesh.position}update(t,e){let n=Ct.planet,s=vr(this.mesh.position);if(!this.falling&&s<n.fallZone&&(this.falling=!0),this.falling?this.vel.addScaledVector(xl(this.mesh.position,Ai),n.gravity*(s<0?3:1.5)*t):this.life-=t,this.mesh.position.addScaledVector(this.vel,t),Po.setFromEuler(ag.set(this.spin.x*t,this.spin.y*t,this.spin.z*t)),this.mesh.quaternion.multiply(Po),this.fire.material.opacity=.5+Math.random()*.5,Math.random()<.7&&e.effects.trail(this.mesh.position,s<0?16756832:9079434,s<0?1.4:1),s<0){this.heat=Math.min(1,-s/600),this.plasma.visible=!0,this.plasma.scale.setScalar(8+this.heat*22),this.plasma.material.opacity=.5+this.heat*.5;for(let r of this.mats)r.emissive.setRGB(1,.4,.1),r.emissiveIntensity=this.heat*1.5;e.effects.trail(this.mesh.position,16736288,1.8),s<-1400&&(e.effects.explosion(this.mesh.position.clone(),.8),this.alive=!1)}else!this.falling&&this.life<=0&&(e.effects.explosion(this.mesh.position.clone(),1.4),e.audio.explosion(1.1,this.mesh.position.distanceTo(e.camera.position)),this.alive=!1);for(let r of e.hulls)if(r.pointInside(this.mesh.position,2)){e.effects.explosion(this.mesh.position.clone(),1.4),this.alive=!1;break}}dispose(){this.scene.remove(this.mesh)}},vl=class{constructor(t,e,n,s,r,o=Ct.missile,a=16752720){this.cfg=o,this.color=a,this.mesh=tm(),this.scene=t,t.add(this.mesh),this.mesh.position.copy(e),this.prev=e.clone(),this.dir=n.clone().normalize(),this.target=s,this.speed=Math.max(60,r),this.life=o.life,this.alive=!0,this.mesh.quaternion.setFromUnitVectors(Io,this.dir),this.arm=.15}update(t,e){let n=this.cfg;if(this.life-=t,this.arm-=t,this.speed=Math.min(n.speed,this.speed+260*t),this.target&&this.target.alive&&this.arm<=0){let s=this.target.getWorldPos(Ai),r=Sr.subVectors(s,this.mesh.position).normalize(),o=this.dir.angleTo(r);if(o>1e-4){let a=Math.min(1,n.turnRate*t/o);this.dir.lerp(r,a).normalize()}}this.prev.copy(this.mesh.position),this.mesh.position.addScaledVector(this.dir,this.speed*t),this.mesh.quaternion.setFromUnitVectors(Io,this.dir),Math.random()<.9&&e.effects.trail(this.mesh.position,this.color,.6),this.life<=0&&e.explodeMissile(this,null)}dispose(){this.scene.remove(this.mesh)}},Su=class{constructor(t,e){this.scene=t,this.group=e,t.add(e),e.updateMatrixWorld(!0),this.hull=new Lo(e),this.center=this.hull.center,this.type="station",this.name="Raumstation Kranich",this.size=e.userData.radius*e.scale.x*.75,this.radius=this.size,this.hp=Ct.station.hp,this.maxHp=this.hp,this.alive=!0,this.vel=new R,this.rotors=e.userData.rotors||[],this.fires=[],this.lastWarn=-99}get pos(){return this.center}getWorldPos(t){return t.copy(this.center)}damage(t,e,n){if(this.alive){if(this.hp-=t,n&&this.fires.length<14&&Math.random()<.04){let s=an(16742954,25+Math.random()*25);s.position.copy(this.group.worldToLocal(n.clone())),this.group.add(s),this.fires.push(s)}e.time-this.lastWarn>12&&(this.lastWarn=e.time,e.hud.message("Die Station wird angegriffen! ("+Math.max(0,Math.round(100*this.hp/this.maxHp))+" %)",2.5,"alert"),e.audio.alarm()),this.hp<=0&&(this.hp=0,this.alive=!1,e.onStationDestroyed(this))}}update(t){this.rotors.forEach((e,n)=>{e.rotation.y+=t*(n%2?-.02:.025)});for(let e of this.fires)e.material.opacity=.5+Math.random()*.5}};var ps=new R,Ml=new R,Td=new R,wd=new We,Rd=Ct.arenaRadius;function lg(i,t){i.scale.setScalar(t),i.traverse(e=>{e.isPointLight&&(e.distance*=t)}),i.updateMatrixWorld(!0)}var bu=class{constructor(t,e,n,s,r){this.settings=e,this.input=n,this.audio=s,this.hud=r,this.state="menu",this.time=0,this.cameraMode="chase",this.renderer=new Lh({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.toneMapping=Ks,this.renderer.toneMappingExposure=1.05,this.scene=new Ws,this.scene.background=new ne(131850),this.camera=new En(70,window.innerWidth/window.innerHeight,.5,3e4),this.sky=Rm(this.scene),this.planet=new xu(this.scene,nu);let o=new uo(this.renderer);this.scene.environment=o.fromScene(new kh,.04).texture,this.scene.environmentIntensity=.35,o.dispose(),this.composer=new Oh(this.renderer),this.composer.addPass(new zh(this.scene,this.camera)),this.bloom=new xo(new bt(window.innerWidth,window.innerHeight),.7,.45,.92),this.composer.addPass(this.bloom),this.zoomBlur=new go(Am),this.composer.addPass(this.zoomBlur),this.composer.addPass(new Hh),this.speedLines=new iu(this.scene),this.boostFx=0,this.effects=new eu(this.scene),this.playerLasers=new fr(this.scene,4251903,160),this.wingLasers=new fr(this.scene,5298431,200),this.enemyLasers=new fr(this.scene,16724e3,220),this.turretLasers=new fr(this.scene,16734752,120);for(let a of this.turretLasers.items)a.mesh.scale.set(2.2,2.2,1.6);this.player=new yu(this.scene),this.cockpit=em(),this.cockpit.visible=!1,this.player.mesh.add(this.cockpit),this.cockpitLight=this.cockpit.userData.light,this.renderer.localClippingEnabled=!0,this.cockpitClip=[0,1,2,3,4,5].map(()=>new Zn),this.applyCockpitClip(),this.player.mesh.add(this.cockpitLight),this.cockpitTimer=0,this.carrierGroup=null,this.cruisers=[],this.fighters=[],this.wingmen=[],this.station=null,this.wrecks=[],this.missiles=[],this.enemyMissiles=[],this.flares=[],this.hulls=[],this.endReason="",window.addEventListener("resize",()=>this.onResize()),this.buildWorld(),this.player.mesh.visible=!1}onResize(){let t=window.innerWidth,e=window.innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.composer.setSize(t,e)}clearWorld(){this.carrierGroup&&this.scene.remove(this.carrierGroup),this.station&&this.scene.remove(this.station.group),this.station=null;for(let t of this.cruisers)this.scene.remove(t.group);for(let t of this.fighters)t.dispose();for(let t of this.wingmen)t.dispose();this.wingmen=[];for(let t of this.missiles)t.dispose();for(let t of this.enemyMissiles)t.dispose();for(let t of this.wrecks)t.dispose();this.cruisers=[],this.fighters=[],this.missiles=[],this.enemyMissiles=[],this.flares=[],this.wrecks=[],this.hulls=[],this.playerLasers.clear(),this.wingLasers.clear(),this.enemyLasers.clear(),this.turretLasers.clear()}buildWorld(){this.clearWorld(),this.carrierGroup=om(),lg(this.carrierGroup,Ct.scale.carrier),this.scene.add(this.carrierGroup),this.carrier=new Lo(this.carrierGroup),this.carrier.name="Tr\xE4ger Bastion",this.hulls.push(this.carrier);let t=Sm();t.position.set(...Ct.station.position),this.station=new Su(this.scene,t),this.hulls.push(this.station.hull);let e=[new R(-2900,450,-5200),new R(2900,-150,-5600),new R(300,-1500,-6900),new R(-4200,300,-1800),new R(4500,200,-2500)],n=Math.min(Ct.cruiser.count,e.length);for(let s=0;s<n;s++){let r=um(),o=e[s];r.position.copy(o),lg(r,Ct.scale.cruiser);let a=ps.copy(this.station.center).sub(o).setY(0).normalize();r.rotation.y=Math.atan2(-a.x,-a.z)+(s%2?.3:-.3);let l=new Do(this.scene,r,s);this.cruisers.push(l),this.hulls.push(l.hull)}}carrierSpawn(t){let e=this.carrierGroup.userData,n=e.spawns&&e.spawns[t]||e.spawn,s=n.pos.clone().applyMatrix4(this.carrierGroup.matrixWorld),r=n.dir.clone().transformDirection(this.carrierGroup.matrixWorld);return e.spawns||(s.x+=(t%2?1:-1)*Math.ceil(t/2)*16),{pos:s,dir:r}}friendlies(){if(this._friendliesTime===this.time&&this._friendlies)return this._friendlies;let t=[];this._friendliesTime=this.time,this._friendlies=t,this.player.alive&&!this.playerInOwnHangar&&t.push(this.player);for(let e of this.wingmen)e.alive&&e.mode!=="docked"&&e.mode!=="launchWait"&&t.push(e);return t}newGame(){this.buildWorld(),this.player.lives=Ct.player.lives,this.player.score=0,this.kills={fighters:0,turrets:0,cruisers:0,subsystems:0,squad:0},this.endReason="";let t=new R(0,0,-1).transformDirection(this.carrierGroup.matrixWorld);for(let e=0;e<Ct.wingman.count;e++){let n=new Mu(this.scene,e),s=this.carrierSpawn(e+1);n.dock(s.pos,s.dir,t),this.wingmen.push(n)}this.squadLaunched=!1,this.respawnPlayer(),this.state="playing",this.endTimer=0,this.pendingEnd=null,this.time=0,this.hud.message("Staffel Falke: Starte aus dem Hangar! Schub mit "+this.hud.bindingHint("throttleUp")+" \u2013 deine 4 Fl\xFCgelm\xE4nner folgen dir.",6),this.hud.message("Verteidige die Raumstation und vernichte die feindlichen Zerst\xF6rer (Reaktor im Hangar oder Br\xFCcke nach den Schildgeneratoren)!",8)}respawnPlayer(){let{pos:t,dir:e}=this.carrierSpawn(0);this.player.spawnAt(t,e),this.player.mesh.updateMatrixWorld(!0),this.playerInOwnHangar=!0,this.enemyHangar=null,this.respawnTimer=0,this.snapCamera()}firePlayerLaser(){let t=this.player,e=Ct.laser;if(t.laserCd>0)return;if(this.enemyHangar){this.audio.denied(),this.hud.message("Im feindlichen Hangar: nur Raketen einsetzbar!",1.5,"warn","onlyMissiles"),t.laserCd=.4;return}if(t.overheated){this.audio.denied(),t.laserCd=.3;return}t.laserCd=1/e.fireRate,t.heat+=e.heatPerShot,t.heat>=100&&(t.heat=100,t.overheated=!0,this.hud.message("Laser \xFCberhitzt!",1.5,"warn","overheat"));let n=t.muzzleWorld(t.muzzleIdx,ps);t.muzzleIdx=(t.muzzleIdx+1)%t.mesh.userData.muzzles.length;let s=t.forward(Ml),r=Td.copy(t.pos).addScaledVector(s,350),o=this.leadPoint(t.target);if(o){let l=o.clone().sub(t.pos);l.length()<900&&l.normalize().dot(s)>.985&&(r=o)}let a=r.clone().sub(n).normalize();this.playerLasers.fire(n,a,e.speed,e.life,e.damage*t.weaponMul,"player",t.vel),this.audio.laser(!1)}firePlayerMissile(){let t=this.player;if(t.missileCd>0)return;if(t.missiles<=0){this.audio.denied(),this.hud.message("Keine Raketen mehr \u2013 fliege zum Hangar des Tr\xE4gers zum Aufmunitionieren!",3,"warn","noMissiles"),t.missileCd=.5;return}t.missileCd=Ct.missile.cooldown,t.missiles--;let e=null;this.enemyHangar&&this.enemyHangar.reactor.alive?e=this.enemyHangar.reactor:t.target&&t.target.alive&&this.isLockable(t.target)&&(e=t.target);let n=t.mesh.userData.missileMuzzle.clone().applyMatrix4(t.mesh.matrixWorld),s=new vl(this.scene,n,t.forward(ps),e,t.speed+40);this.missiles.push(s),this.audio.missile(),t.missiles===0&&this.hud.message("Letzte Rakete abgefeuert!",2,"warn")}fireEnemyMissile(t){let e=Ct.enemyMissile,n=this.player;if(!n.alive||this.playerInOwnHangar||this.enemyMissiles.filter(o=>o.alive).length>=e.maxActive)return!1;let s=t.mesh.userData.missileMuzzle?t.mesh.userData.missileMuzzle.clone().applyMatrix4(t.mesh.matrixWorld):t.pos.clone(),r=new vl(this.scene,s,t.fwd,n,t.speed+30,e,16732224);return r.shooter=t,this.enemyMissiles.push(r),this.audio.missile(),this.hud.message("RAKETE IM ANFLUG! T\xE4uschk\xF6rper mit "+this.hud.bindingHint("countermeasure")+"!",2.5,"alert","incoming"),!0}fireCountermeasure(){let t=this.player;if(t.cmCd>0)return;if(t.countermeasures<=0){this.audio.denied(),this.hud.message("Keine T\xE4uschk\xF6rper mehr \u2013 Hangar des Tr\xE4gers f\xFCllt auf",2,"warn","cm"),t.cmCd=.5;return}t.countermeasures--,t.cmCd=Ct.countermeasure.cooldown;let e={alive:!0,pos:t.forward(new R).multiplyScalar(-10).add(t.pos),vel:t.vel.clone().multiplyScalar(.25),life:Ct.countermeasure.flareLife,getWorldPos(r){return r.copy(this.pos)}};this.flares.push(e);let n=0;for(let r of this.enemyMissiles)r.alive&&r.target===t&&(r.target=e,r.decoyed=!0,n++);for(let r of this.fighters)r.lock=0;t.jamUntil=this.time+Ct.countermeasure.jamTime;let s=e.pos;for(let r=0;r<4;r++)Ml.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(10).add(s),this.effects.flash(Ml.clone(),6),this.effects.sparks(Ml.clone(),16769184,14);this.audio.beep(1500,.12,.25,"square"),this.hud.message(n?"T\xE4uschk\xF6rper \u2013 "+n+(n>1?" Raketen":" Rakete")+" abgelenkt!":"T\xE4uschk\xF6rper ausgesto\xDFen ("+t.countermeasures+" \xFCbrig)",2,"good","cm")}powerControls(t){let e=this.player,n=[["powerEngines","engines","Energie: ANTRIEB \u2013 mehr Tempo und Boost"],["powerWeapons","weapons","Energie: WAFFEN \u2013 mehr Laserschaden, schnellere K\xFChlung"],["powerShields","shields","Energie: SCHILDE \u2013 st\xE4rkere Schilde, schnelleres Aufladen"],["powerBalance","balance","Energie: AUSGEGLICHEN"]];for(let[s,r,o]of n)if(t.pressed(s)){let a=e.powerMode===r&&r!=="balance"?"balance":r;e.setPower(a),this.hud.message(a===r?o:"Energie: AUSGEGLICHEN",1.8,"good","power"),this.audio.beep(a==="balance"?660:880,.08,.2,"triangle")}}isLockable(t){let e=this.player,n=t.getWorldPos(ps),s=Ml.subVectors(n,e.pos);return s.length()>2500?!1:s.normalize().dot(e.forward(Td))>.5}fireEnemyLaser(t,e,n){this.enemyLasers.fire(t,e,420,1.6,n,"enemy"),this.audio.laser(!0,t.distanceTo(this.camera.position))}fireTurretLaser(t,e,n){this.turretLasers.fire(t,e,420,2,n,"turret"),this.audio.laser(!0,t.distanceTo(this.camera.position)*.8)}leadPoint(t){if(!t||!t.alive)return null;let e=t.getWorldPos(new R);if(t.vel){let n=e.distanceTo(this.player.pos);e.addScaledVector(t.vel,n/Ct.laser.speed)}return e}explodeMissile(t,e){let n=e||t.mesh.position;this.effects.explosion(n.clone(),1.2),this.audio.explosion(1,n.distanceTo(this.camera.position)),t.alive=!1}allTargets(){let t=[];for(let e of this.fighters)e.alive&&t.push(e);for(let e of this.cruisers)if(!(!e.alive||e.dying)){t.push(e);for(let n of e.subsystems)n.alive&&t.push(n);for(let n of e.turrets)n.alive&&t.push(n)}return t}cycleTarget(){let t=this.player,e=t.forward(new R),n=this.allTargets().map(r=>{let o=r.getWorldPos(new R).sub(t.pos),a=o.length(),c=(1-o.normalize().dot(e))*3+a/1500+(r.type==="fighter"?0:r.type==="subsystem"?.3:r.type==="turret"?.5:.8);return{t:r,score:c}}).sort((r,o)=>r.score-o.score);if(!n.length){t.target=null;return}let s=n.findIndex(r=>r.t===t.target);t.target=n[(s+1)%Math.min(n.length,8)].t,this.audio.lock()}autoTarget(){let t=this.player;if(t.target&&t.target.alive&&!t.target.dying)return;t.target=null;let e=t.forward(new R),n=null,s=1/0;for(let r of this.fighters){if(!r.alive)continue;let o=r.pos.clone().sub(t.pos),a=o.length(),l=o.normalize().dot(e);if(l<.8||a>1200)continue;let c=(1-l)*5+a/1200;c<s&&(s=c,n=r)}t.target=n}spawnFighter(t){let e=new vu(this.scene,t,this);this.fighters.push(e),t.fighters.add(e)}onFighterDestroyed(t){let e=vr(t.pos)<Ct.planet.fallZone+400;if(Math.random()<(e?.8:.45)?(t.wrecked=!0,this.wrecks.push(new _l(this.scene,t.mesh,t.vel)),this.effects.explosion(t.pos.clone(),.6)):this.effects.explosion(t.pos.clone(),1.4),this.audio.explosion(1.2,t.pos.distanceTo(this.camera.position)),t.killedByWing){this.kills.squad++;return}this.player.score+=Ct.enemyFighter.score,this.kills.fighters++,this.hud.message("J\xE4ger zerst\xF6rt +"+Ct.enemyFighter.score,1.2,"good")}onWingmanDestroyed(t){Math.random()<.5?(t.wrecked=!0,this.wrecks.push(new _l(this.scene,t.mesh,t.vel)),this.effects.explosion(t.pos.clone(),.7,"blue")):this.effects.explosion(t.pos.clone(),1.4,"blue"),this.audio.explosion(1.2,t.pos.distanceTo(this.camera.position));let e=this.wingmen.filter(n=>n.alive).length;this.hud.message(t.name+" abgeschossen! Staffel: "+e+" Fl\xFCgelm\xE4nner \xFCbrig",3,"alert")}onSubsystemDestroyed(t){let e=t.cruiser,n=Ct.cruiser;this.kills.subsystems++,this.effects.explosion(t.worldPos.clone(),t.kind==="bridge"?6:3.5),this.audio.explosion(2.5,t.worldPos.distanceTo(this.camera.position)),this.player.target===t&&(this.player.target=null),t.kind==="shield"?(t.object&&(t.object.visible=!1),this.player.score+=n.shieldGenScore,e.shieldGens.every(s=>!s.alive)?this.hud.message("Schild der Br\xFCcke von "+e.name+" ausgefallen \u2013 die Br\xFCcke ist jetzt angreifbar!",3.5,"good"):this.hud.message("Schildgenerator zerst\xF6rt +"+n.shieldGenScore+" \u2013 noch einer!",2.5,"good")):t.kind==="hangar"?(e.hangarDestroyed=!0,this.player.score+=n.hangarScore,this.hud.message("Hangar von "+e.name+" zerst\xF6rt +"+n.hangarScore+" \u2013 dort starten keine J\xE4ger mehr!",3.5,"good"),this.addFires(e,t,5)):t.kind==="bridge"&&(this.addFires(e,t,6),e.startDying(this,"bridge"))}addFires(t,e,n){let s=new le().copy(t.group.matrixWorld).invert();for(let r=0;r<n;r++){let o=an(16742954,(20+Math.random()*30)/t.group.scale.x),a=e.worldPos.clone().add(new R(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(e.radius*1.2));o.position.copy(a.applyMatrix4(s)),t.group.add(o)}}onStationDestroyed(t){for(let e=0;e<8;e++){let n=t.center.clone().add(new R(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(t.size*1.4));this.effects.explosion(n,6)}this.effects.explosion(t.center.clone(),12),this.audio.explosion(5,t.center.distanceTo(this.camera.position)*.5),this.hud.message("DIE RAUMSTATION IST ZERST\xD6RT!",5,"alert"),t.group.traverse(e=>{e.isMesh&&e.material&&e.material.isMeshStandardMaterial&&(e.material.color.multiplyScalar(.35),e.material.emissiveIntensity=0)}),this.pendingEnd||(this.endReason="station",this.endTimer=5,this.pendingEnd="gameover")}onTurretDestroyed(t){this.effects.explosion(t.worldPos.clone(),1.6),this.audio.explosion(1.3,t.worldPos.distanceTo(this.camera.position)),this.player.score+=Ct.cruiser.turretScore,this.kills.turrets++,this.hud.message("Gesch\xFCtzturm zerst\xF6rt +"+Ct.cruiser.turretScore,1.2,"good")}onCruiserDying(t,e){e==="reactor"?this.hud.message("REAKTOR ZERST\xD6RT! "+t.name+" explodiert \u2013 raus aus dem Hangar!",3.5,"alert"):e==="bridge"?this.hud.message("BR\xDCCKE ZERST\xD6RT! "+t.name+" ist f\xFChrungslos und bricht auseinander!",3.5,"good"):this.hud.message(t.name+" bricht auseinander!",3,"alert"),this.effects.explosion(t.reactor.worldPos.clone(),4),this.audio.explosion(3,t.reactor.worldPos.distanceTo(this.camera.position)),t.reactor.data.group.visible=!1}onCruiserDestroyed(t){t.alive=!1,t.dying=!1;for(let e=0;e<6;e++){let n=t.randomHullPoint(new R);this.effects.explosion(n,5)}this.effects.explosion(t.reactor.worldPos.clone(),10),this.audio.explosion(5,t.center.distanceTo(this.camera.position)*.5),t.becomeWreck(this),this.player.score+=Ct.cruiser.score,this.kills.cruisers++,this.hud.message(t.name+" vernichtet! +"+Ct.cruiser.score,3,"good"),this.player.alive&&t.hull.inHangar(this.player.pos)&&this.killPlayer("Mit dem Zerst\xF6rer explodiert"),this.enemyHangar===t&&(this.enemyHangar=null),(this.player.target===t||this.player.target&&this.player.target.cruiser===t)&&(this.player.target=null),this.cruisers.every(e=>!e.alive)&&this.pendingEnd!=="gameover"&&(this.endTimer=7,this.pendingEnd="victory")}onWreckGone(t,e){if(e==="breakup"){for(let n=0;n<6;n++)this.effects.explosion(t.randomHullPoint(new R),5);this.audio.explosion(4,t.center.distanceTo(this.camera.position)*.5)}else this.hud.message("Wrack von "+t.name+" ist in der Atmosph\xE4re vergl\xFCht",3);t.wreck=!1,this.scene.remove(t.group),this.hulls=this.hulls.filter(n=>n!==t.hull)}damagePlayer(t){let e=this.player;!e.alive||this.playerInOwnHangar||(e.lastDamage=this.time,this.hud.flashDamage(),e.shield>0?(e.shield-=t,this.audio.hit(!0),e.shield<0&&(e.hull+=e.shield,e.shield=0)):(e.hull-=t,this.audio.hit(!1)),e.hull<30&&this.audio.alarm(),e.hull<=0&&this.killPlayer("Abgeschossen"))}killPlayer(t){let e=this.player;e.alive&&(e.alive=!1,e.hull=0,e.mesh.visible=!1,this.effects.explosion(e.pos.clone(),2.5,"blue"),this.audio.explosion(2.5,0),e.lives--,this.hud.message(t+"!",3,"alert"),e.lives>0?(this.respawnTimer=3.5,this.hud.message("Neuer J\xE4ger startet aus dem Hangar\u2026 ("+e.lives+" \xFCbrig)",3.5)):(this.endTimer=3,this.pendingEnd||(this.pendingEnd="gameover",this.endReason="lives")))}update(t){if(this.input.update(),this.state==="playing"){if(this.input.pressed("pause")){this.hud.showPause();return}this.time+=t,this.updatePlaying(t)}else this.state==="menu"?(this.time+=t,this.updateMenuCamera(t),this.effects.update(t)):this.state==="paused"&&this.input.pressed("pause")&&!this.hud.adminOpen()&&this.hud.resume();this.render()}updatePlaying(t){let e=this.player,n=this.input;if(n.pressed("camera")&&this.setCameraMode(this.cameraMode==="chase"?"cockpit":"chase"),e.alive){e.inHangar=this.playerInOwnHangar,e.updateFlight(t,n,this.settings);for(let a of this.hulls){let l=a.pushOut(e.pos,e.radius);if(l){let c=-e.vel.dot(l);c>25&&!this.playerInOwnHangar?(this.damagePlayer(c*.35),this.effects.sparks(e.pos.clone(),16765056,20)):c>25&&this.effects.sparks(e.pos.clone(),16765056,8),c>5&&(e.speed*=.5)}}let s=e.pos.length();s>Rd&&(this.hud.message("Einsatzgebiet verlassen \u2013 kehre um!",1.5,"warn","arena"),s>Rd+300&&e.pos.setLength(Rd+300)),this.updateAtmosphere(t),e.mesh.updateMatrixWorld();let r=this.playerInOwnHangar;this.playerInOwnHangar=this.carrier.inHangar(e.pos),this.playerInOwnHangar&&this.serviceInHangar(t,!r);let o=this.enemyHangar;this.enemyHangar=null;for(let a of this.cruisers)a.alive&&a.hull.inHangar(e.pos)&&(this.enemyHangar=a);this.enemyHangar&&this.enemyHangar!==o&&(this.hud.message("Feindlicher Hangar! Nur Raketen \u2013 ziele auf den Reaktorkern!",3,"alert"),this.enemyHangar.reactor.alive&&(e.target=this.enemyHangar.reactor)),!this.enemyHangar&&e.target&&e.target.type==="reactor"&&(e.target=null),e.laserCd-=t,e.missileCd-=t,e.cmCd-=t,this.powerControls(n),e.heat=Math.max(0,e.heat-Ct.laser.coolRate*e.powerFactor(1)*t*(n.value("fireLaser")>.3?.35:1)),e.overheated&&e.heat<=Ct.laser.overheatResume&&(e.overheated=!1),e.alive&&n.value("fireLaser")>.3&&this.firePlayerLaser(),e.alive&&n.pressed("fireMissile")&&this.firePlayerMissile(),e.alive&&n.pressed("countermeasure")&&this.fireCountermeasure(),n.pressed("nextTarget")&&this.cycleTarget(),this.autoTarget(),this.squadCommands(n),this.time-e.lastDamage>Ct.player.shieldRegenDelay&&(e.shield=Math.min(e.maxShield,e.shield+Ct.player.shieldRegenRate*e.powerFactor(2)*t)),e.shield>e.maxShield&&(e.shield=e.maxShield),this.audio.setEngine(!0,e.speed/Ct.player.boostSpeed,e.boosting)}else this.audio.setEngine(!1,0,!1),this.respawnTimer>0&&(this.respawnTimer-=t,this.respawnTimer<=0&&(this.respawnPlayer(),this.hud.message("Bereit zum Start!",2,"good")));!this.squadLaunched&&e.alive&&!this.playerInOwnHangar&&(this.squadLaunched=!0,this.wingmen.forEach((s,r)=>s.launch(.6+r*.55)),this.hud.message("Falke 2 bis 5: Starten \u2013 wir folgen dir, Anf\xFChrer!",3,"good"));for(let s of this.wingmen)s.alive&&s.update(t,this);this.station&&this.station.update(t);for(let s of this.cruisers)s.update(t,this,this.time);e.lockWarn=0;for(let s of this.fighters)s.alive&&s.update(t,this);for(let s of this.missiles)s.alive&&s.update(t,this);for(let s of this.flares)s.life-=t,s.pos.addScaledVector(s.vel,t),s.life<=0?s.alive=!1:Math.random()<.7&&this.effects.trail(s.pos,16769184,.5);this.flares=this.flares.filter(s=>s.alive);for(let s of this.enemyMissiles)s.alive&&s.update(t,this);for(let s of this.wrecks)s.alive&&s.update(t,this);this.playerLasers.update(t),this.wingLasers.update(t),this.enemyLasers.update(t),this.turretLasers.update(t),this.collisions(),this.fighters=this.fighters.filter(s=>s.alive?!0:(s.dispose(),s.cruiser.fighters.delete(s),!1)),this.wingmen=this.wingmen.filter(s=>s.alive?!0:(s.dispose(),!1)),this.missiles=this.missiles.filter(s=>s.alive?!0:(s.dispose(),!1)),this.enemyMissiles=this.enemyMissiles.filter(s=>s.alive?!0:(s.dispose(),!1)),this.wrecks=this.wrecks.filter(s=>s.alive?!0:(s.dispose(),!1)),this.effects.update(t),this.updateCamera(t),this.endTimer>0&&(this.endTimer-=t,this.endTimer<=0&&(this.state=this.pendingEnd,this.audio.setEngine(!1,0,!1),this.hud.showEnd(this.pendingEnd==="victory",this))),this.hud.update(this,t)}squadCommands(t){let e=this.player,n=this.wingmen.filter(r=>r.alive),s=(r,o,a)=>{for(let l of n)l.order=r,l.orderTarget=o,l.retarget=0,r!=="attack"&&(l.target=null);this.hud.message(a,2.5,"good","squadCmd"),this.audio.lock()};if(!n.length){(t.pressed("cmdAttack")||t.pressed("cmdCover")||t.pressed("cmdDefend"))&&this.hud.message("Keine Fl\xFCgelm\xE4nner mehr",2,"warn","squadCmd");return}t.pressed("cmdAttack")&&(e.target&&e.target.alive?s("attack",e.target,"Staffel: Greift mein Ziel an \u2013 "+e.target.name+"!"):s("free",null,"Staffel: Freie Jagd \u2013 greift jeden Gegner an!")),t.pressed("cmdCover")&&s("cover",null,"Staffel: Formation \u2013 gebt mir Deckung!"),t.pressed("cmdDefend")&&s("defend",null,"Staffel: Verteidigt die Station!")}updateAtmosphere(t){let e=this.player,n=Ct.planet,s=vr(e.pos);if(e.atmoAlt=s,s<0){this.hud.message("ATMOSPH\xC4RE! H\xFClle \xFCberhitzt \u2013 steig auf!",1.2,"alert","atmo");let r=n.heatDamage*(1+Math.min(3,-s/500))*t;e.lastDamage=this.time,e.shield>0?e.shield=Math.max(0,e.shield-r*2):e.hull-=r,Math.random()<.8&&this.effects.trail(e.pos,16742960,.6),Math.random()<t*3&&this.audio.hit(e.shield>0),e.hull<30&&this.audio.alarm(),e.hull<=0&&this.killPlayer("In der Atmosph\xE4re vergl\xFCht")}else s<n.fallZone&&this.hud.message("Planetenn\xE4he \u2013 Atmosph\xE4re "+Math.round(s)+" m unter dir",1.2,"warn","atmo")}serviceInHangar(t,e){let n=this.player;n.missiles<Ct.missile.max?(n.missiles=Ct.missile.max,this.audio.refill(),this.hud.message("Hangar: Raketen aufmunitioniert ("+Ct.missile.max+"/"+Ct.missile.max+")",2.5,"good")):e&&this.time>3&&this.hud.message("Im Hangar des Tr\xE4gers \u2013 Schiff wird gewartet",2),n.shield=n.maxShield,n.countermeasures<Ct.countermeasure.max&&(n.countermeasures=Ct.countermeasure.max),n.hull=Math.min(Ct.player.hullMax,n.hull+30*t),n.heat=Math.max(0,n.heat-60*t)}friendlyLaserHit(t,e){let n=t.prev,s=t.mesh.position;for(let r of this.fighters)if(r.alive&&Ci(n,s,r.pos,r.radius+.5))return!e&&r.hp<=t.damage&&(r.killedByWing=!0),r.damage(t.damage,this),this.effects.sparks(s.clone(),8448255,8),this.audio.impact(s.distanceTo(this.camera.position)),!0;for(let r of this.cruisers)if(!(!r.alive||!r.hull.near(s,40))){for(let o of r.turrets)if(o.alive&&Ci(n,s,o.worldPos,o.radius))return o.damage(t.damage,this),this.effects.sparks(s.clone(),8448255,8),!0;for(let o of r.subsystems)if(o.alive&&Ci(n,s,o.worldPos,o.radius))return o.damage(t.damage,this,e),this.effects.sparks(s.clone(),o.shielded?6336767:16755296,o.shielded?6:10),!0;if(r.reactor.alive&&Ci(n,s,r.reactor.worldPos,r.reactor.radius))return this.effects.sparks(s.clone(),16777215,6),e&&this.hud.message("Reaktor ist abgeschirmt \u2013 nur Raketen wirken!",2,"warn","reactorShield"),!0;if(r.hull.pointInside(s))return r.damage(e?2:1,this),this.effects.sparks(s.clone(),16755296,5),!0}for(let r of this.hulls)if(r.pointInside(s))return this.effects.sparks(s.clone(),8438015,4),!0;return!1}collisions(){let t=this.player;for(let e of this.playerLasers.items)e.active&&this.friendlyLaserHit(e,!0)&&this.playerLasers.kill(e);for(let e of this.wingLasers.items)e.active&&this.friendlyLaserHit(e,!1)&&this.wingLasers.kill(e);for(let e of[this.enemyLasers,this.turretLasers])for(let n of e.items){if(!n.active)continue;let s=n.mesh.position;if(t.alive&&Ci(n.prev,s,t.pos,t.radius+.8)){this.damagePlayer(n.damage),this.effects.sparks(s.clone(),t.shield>0?6336767:16752704,10),e.kill(n);continue}let r=!1;for(let o of this.wingmen)if(o.alive&&o.mode!=="docked"&&Ci(n.prev,s,o.pos,o.radius+.8)){o.damage(n.damage,this),this.effects.sparks(s.clone(),o.shield>0?6336767:16752704,8),r=!0;break}if(!r&&this.station&&this.station.alive&&this.station.hull.pointInside(s)&&(this.station.damage(n.damage*Ct.station.laserMul,this,s),this.effects.sparks(s.clone(),16744512,6),r=!0),!r){for(let o of this.hulls)if(o.pointInside(s)){this.effects.sparks(s.clone(),16736320,3),r=!0;break}}r&&e.kill(n)}for(let e of this.missiles){if(!e.alive)continue;let n=e.prev,s=e.mesh.position;for(let r of this.cruisers)if(!(!r.alive||!r.reactor.alive)&&Ci(n,s,r.reactor.worldPos,r.reactor.radius+1)){r.reactor.damage(Ct.missile.damage*(5/6),this),r.reactor.alive&&this.hud.message("Reaktor getroffen! Noch ein Treffer!",2,"good"),this.explodeMissile(e,s);break}if(e.alive){for(let r of this.allTargets()){if(r.type==="cruiser")continue;let o=r.getWorldPos(ps);if(Ci(n,s,o,r.radius+1.5)){r.damage(Ct.missile.damage,this),this.explodeMissile(e,s);break}}if(e.alive){for(let r of this.cruisers)if(r.alive&&r.hull.pointInside(s)){r.damage(Ct.missile.damage*.8,this),this.explodeMissile(e,s);break}e.alive&&this.hulls.some(r=>r.pointInside(s))&&this.explodeMissile(e,s)}}}for(let e of this.enemyMissiles){if(!e.alive)continue;e.target===t&&(!t.alive||this.playerInOwnHangar)&&(e.target=null,e.decoyed=!0);let n=e.prev,s=e.mesh.position;if(e.decoyed){if(e.target&&e.target.alive&&Ci(n,s,e.target.pos,8)?this.explodeMissile(e,s):e.target&&!e.target.alive&&(e.target=null),!e.alive)continue}else if(t.alive&&!this.playerInOwnHangar&&Ci(n,s,t.pos,t.radius+3)){this.explodeMissile(e,s),this.damagePlayer(Ct.enemyMissile.damage),this.hud.message("Raketentreffer!",1.5,"alert","incoming");continue}this.hulls.some(r=>r.pointInside(s))&&this.explodeMissile(e,s)}if(t.alive)for(let e of this.fighters)e.alive&&e.pos.distanceToSquared(t.pos)<(e.radius+t.radius)**2&&(e.damage(999,this),this.damagePlayer(40))}chaseTarget(t,e){let n=this.player;if(this.cameraMode==="cockpit")t.copy(this.cockpit.userData.eye).applyQuaternion(n.quat).add(n.pos),e.copy(n.quat);else{let s=13+n.speed/Ct.player.boostSpeed*4;t.set(0,3.6,s).applyQuaternion(n.quat).add(n.pos),wd.setFromAxisAngle(Td.set(1,0,0),-.06),e.copy(n.quat).multiply(wd)}}snapCamera(){this.chaseTarget(this.camera.position,this.camera.quaternion)}updateCamera(t){let e=this.player;if(e.alive){let n=ps,s=wd.clone();this.chaseTarget(n,s),this.cameraMode==="cockpit"?(this.camera.position.copy(n),this.camera.quaternion.copy(s)):(this.camera.position.lerp(n,1-Math.exp(-10*t)),this.camera.quaternion.slerp(s,1-Math.exp(-8*t)));let r=this.cameraMode==="cockpit";e.mesh.visible=!0,this.cockpit.visible=r;for(let a of e.mesh.userData.canopyParts)a.visible=!r;if(this.setHullHidden(r),e.mesh.updateMatrixWorld(),this.updateCockpitClip(r),r&&(this.cockpitTimer-=t,this.cockpitTimer<=0&&(this.cockpitTimer=.1,this.cockpit.userData.update(this,e))),this.boostFx+=((e.boosting?1:0)-this.boostFx)*Math.min(1,(e.boosting?3:2)*t),this.boostFx>.05){let a=this.boostFx*.06;this.camera.position.x+=(Math.random()-.5)*a,this.camera.position.y+=(Math.random()-.5)*a}this.speedLines.update(this.camera.position,e.vel,this.boostFx),this.cockpitLight.intensity=r?.6:0;let o=(r?this.cockpit.userData.fov:68)+e.speed/Ct.player.boostSpeed*(r?4:10)+this.boostFx*8;Math.abs(this.camera.fov-o)>.05&&(this.camera.fov+=(o-this.camera.fov)*Math.min(1,3*t),this.camera.updateProjectionMatrix())}else this.boostFx=0,this.speedLines.hide(),this.camera.position.addScaledVector(ps.subVectors(this.camera.position,e.pos).normalize(),8*t),this.camera.lookAt(e.pos)}setHullHidden(t){let e=this.player;if(t!==!!this.hullHidden){this.hullHidden=t;for(let n of e.mesh.children)n===this.cockpit||n===this.cockpitLight||(t?(n.userData.visBeforeCockpit=n.visible,n.visible=!1):n.userData.visBeforeCockpit!==void 0&&(n.visible=n.userData.visBeforeCockpit,delete n.userData.visBeforeCockpit))}}applyCockpitClip(){let t=new Set;this.player.mesh.traverse(e=>{if(e===this.cockpit)return;let n=e;for(;n;){if(n===this.cockpit)return;n=n.parent}if(e.isMesh&&e.material)for(let s of Array.isArray(e.material)?e.material:[e.material])t.add(s)});for(let e of t)e.clippingPlanes=this.cockpitClip,e.clipIntersection=!0}updateCockpitClip(t){let e=this.cockpit.userData.clipBox,n=this.cockpitClip;if(!t){for(let o=0;o<6;o++)n[o].set(ps.set(0,1,0),1e9);return}let s=this.player.mesh.matrixWorld;[[[1,0,0],e.min.x],[[-1,0,0],-e.max.x],[[0,1,0],e.min.y],[[0,-1,0],-e.max.y],[[0,0,1],e.min.z],[[0,0,-1],-e.max.z]].forEach(([o,a],l)=>{n[l].set(ps.set(-o[0],-o[1],-o[2]),a).applyMatrix4(s)})}setCameraMode(t){this.cameraMode=t,this.camera.near=t==="cockpit"?.05:.5,this.camera.updateProjectionMatrix()}updateMenuCamera(t){let e=this.time*.04;this.camera.position.set(-600+Math.sin(e)*2600,300+Math.sin(e*.7)*250,-900+Math.cos(e)*2600),this.camera.lookAt(-650,-250,-900),this.station&&this.station.update(t);for(let n of this.cruisers)n.reactor.update(t,this.time)}render(){this.sky.position.copy(this.camera.position),this.planet.update(this.camera,this.time);let t=this.state==="playing"?this.boostFx*.11:0;this.zoomBlur.uniforms.strength.value=t,this.zoomBlur.enabled=t>.002,this.state!=="playing"&&this.speedLines.hide(),this.bloom.enabled=!!this.settings.bloom,this.settings.bloom||this.zoomBlur.enabled?this.composer.render():this.renderer.render(this.scene,this.camera)}};function cg(){let i=Fd(),t=new El(i),e=new Tl(i),n=new Uh(i,t,e),s=new bu(document.getElementById("game-canvas"),i,t,e,n);n.game=s,n.admin=new Fh(i,t,e,n),window.__spaceRangers={game:s,ui:n,input:t,audio:e,settings:i};let r=performance.now();function o(a){let l=Math.min(.05,(a-r)/1e3);r=a;try{s.update(l),n.updateMenus()}catch(c){console.error(c)}requestAnimationFrame(o)}requestAnimationFrame(o),document.getElementById("loading").classList.add("hidden")}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",cg):cg();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
