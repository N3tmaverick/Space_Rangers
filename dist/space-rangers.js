(()=>{var tp="spaceRangers.settings.v1",Vr=[{id:"pitchUp",label:"Nase hoch"},{id:"pitchDown",label:"Nase runter"},{id:"yawLeft",label:"Gieren links"},{id:"yawRight",label:"Gieren rechts"},{id:"rollLeft",label:"Rollen links"},{id:"rollRight",label:"Rollen rechts"},{id:"throttleUp",label:"Schub erh\xF6hen"},{id:"throttleDown",label:"Schub verringern"},{id:"boost",label:"Boost (Nachbrenner)"},{id:"brake",label:"Bremsen"},{id:"fireLaser",label:"Laser feuern"},{id:"fireMissile",label:"Rakete abfeuern"},{id:"nextTarget",label:"N\xE4chstes Ziel"},{id:"camera",label:"Kamera wechseln"},{id:"cmdAttack",label:"Staffel: Mein Ziel angreifen / freie Jagd"},{id:"cmdCover",label:"Staffel: Formation / Deckung"},{id:"cmdDefend",label:"Staffel: Station verteidigen"},{id:"powerEngines",label:"Energie: Antrieb"},{id:"powerWeapons",label:"Energie: Waffen"},{id:"powerShields",label:"Energie: Schilde"},{id:"powerBalance",label:"Energie: Ausgleich"},{id:"countermeasure",label:"T\xE4uschk\xF6rper"},{id:"pause",label:"Pause / Men\xFC"}],ep={keys:{pitchUp:["ArrowDown",null],pitchDown:["ArrowUp",null],yawLeft:["ArrowLeft","KeyA"],yawRight:["ArrowRight","KeyD"],rollLeft:["KeyQ",null],rollRight:["KeyE",null],throttleUp:["KeyW",null],throttleDown:["KeyS",null],boost:["ShiftLeft","ShiftRight"],brake:["KeyC",null],fireLaser:["Space","KeyJ"],fireMissile:["KeyF","KeyK"],nextTarget:["KeyT",null],camera:["KeyV",null],cmdAttack:["KeyG",null],cmdCover:["KeyH",null],cmdDefend:["KeyR",null],powerEngines:["Digit1",null],powerWeapons:["Digit2",null],powerShields:["Digit3",null],powerBalance:["Digit4",null],countermeasure:["KeyX",null],pause:["Escape","KeyP"]},pad:{pitchUp:{type:"axis",index:1,sign:1},pitchDown:{type:"axis",index:1,sign:-1},yawLeft:{type:"axis",index:0,sign:-1},yawRight:{type:"axis",index:0,sign:1},rollLeft:{type:"button",index:4},rollRight:{type:"button",index:5},throttleUp:{type:"axis",index:3,sign:-1},throttleDown:{type:"axis",index:3,sign:1},boost:{type:"button",index:0},brake:{type:"button",index:6},fireLaser:{type:"button",index:7},fireMissile:{type:"button",index:2},nextTarget:{type:"button",index:3},camera:{type:"button",index:1},cmdAttack:{type:"button",index:12},cmdCover:{type:"button",index:13},cmdDefend:{type:"button",index:14},powerEngines:{type:"button",index:10},powerWeapons:{type:"button",index:8},powerShields:{type:"button",index:11},powerBalance:null,countermeasure:{type:"button",index:15},pause:{type:"button",index:9}},invertPitch:!1,sensitivity:1,deadzone:.18,volumeMaster:.8,volumeSfx:.9,volumeMusic:.5,bloom:!0};function np(i){return JSON.parse(JSON.stringify(i))}function ip(){let i=np(ep);try{let t=localStorage.getItem(tp);if(t){let e=JSON.parse(t);for(let n of Object.keys(i))e[n]!==void 0&&(n==="keys"||n==="pad"?Object.assign(i[n],e[n]):i[n]=e[n])}}catch{}return i}function sp(i){try{localStorage.setItem(tp,JSON.stringify(i))}catch{}}function rp(){return np(ep)}var jd={Space:"Leertaste",ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",ShiftLeft:"Shift links",ShiftRight:"Shift rechts",ControlLeft:"Strg links",ControlRight:"Strg rechts",AltLeft:"Alt",AltRight:"AltGr",Escape:"Esc",Enter:"Enter",Tab:"Tab",Backspace:"R\xFCck"};function na(i){return i?jd[i]?jd[i]:i.startsWith("Key")?i.slice(3):i.startsWith("Digit")?i.slice(5):i.startsWith("Numpad")?"Num "+i.slice(6):i:"\u2014"}var Lg=["A","B","X","Y","LB","RB","LT","RT","Select","Start","L3","R3","D\u2191","D\u2193","D\u2190","D\u2192","Home"],Dg=["Linker Stick X","Linker Stick Y","Rechter Stick X","Rechter Stick Y"];function ia(i){return i?i.type==="button"?"Taste "+(Lg[i.index]||i.index):(Dg[i.index]||"Achse "+i.index)+(i.sign>0?" +":" \u2212"):"\u2014"}var kl=class{constructor(t){this.settings=t,this.keysDown=new Set,this.values={},this.prev={},this.pressedEdge={},this.capture=null,this.gamepadConnected=!1;for(let e of Vr)this.values[e.id]=0,this.prev[e.id]=0,this.pressedEdge[e.id]=!1;window.addEventListener("keydown",e=>this.onKeyDown(e)),window.addEventListener("keyup",e=>this.keysDown.delete(e.code)),window.addEventListener("blur",()=>this.keysDown.clear()),window.addEventListener("gamepadconnected",()=>this.gamepadConnected=!0),window.addEventListener("gamepaddisconnected",()=>this.gamepadConnected=!!this.getPad())}onKeyDown(t){if(this.capture&&this.capture.kind==="key"){t.preventDefault();let e=this.capture.cb;this.capture=null,e(t.code);return}["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(t.code)&&t.preventDefault(),this.keysDown.add(t.code)}getPad(){let t=navigator.getGamepads?navigator.getGamepads():[];for(let e of t)if(e&&e.connected)return e;return null}startCapture(t,e){this.capture={kind:t,cb:e,baseline:null}}cancelCapture(){this.capture=null}pollCapture(){if(!this.capture||this.capture.kind!=="pad")return;let t=this.getPad();if(!t)return;if(!this.capture.baseline){this.capture.baseline={buttons:t.buttons.map(n=>n.value>.5),axes:t.axes.slice()};return}let e=this.capture.baseline;for(let n=0;n<t.buttons.length;n++)if(t.buttons[n].value>.5&&!e.buttons[n]){let s=this.capture.cb;this.capture=null,s({type:"button",index:n});return}for(let n=0;n<t.axes.length;n++){let s=t.axes[n];if(Math.abs(s)>.65&&Math.abs(s-e.axes[n])>.5){let r=this.capture.cb;this.capture=null,r({type:"axis",index:n,sign:s>0?1:-1});return}}}padValue(t,e){if(!t||!e)return 0;if(e.type==="button"){let o=t.buttons[e.index];return o?o.value:0}let s=(t.axes[e.index]||0)*e.sign,r=this.settings.deadzone;return s<=r?0:Math.min(1,(s-r)/(1-r))}update(){this.pollCapture();let t=this.getPad();this.gamepadConnected=!!t;let e=this.settings;for(let n of Vr){let s=0,r=e.keys[n.id]||[];for(let o of r)o&&this.keysDown.has(o)&&(s=1);t&&(s=Math.max(s,this.padValue(t,e.pad[n.id]))),this.capture&&(s=0),this.pressedEdge[n.id]=s>.5&&this.prev[n.id]<=.5,this.prev[n.id]=s,this.values[n.id]=s}}value(t){return this.values[t]||0}pressed(t){return!!this.pressedEdge[t]}axis(t,e){return this.value(t)-this.value(e)}};var Rt={player:{maxSpeed:95,boostSpeed:175,accel:48,pitchRate:1.9,yawRate:1.3,rollRate:2.8,sweetSpot:[.35,.65],turnAtFull:.72,turnAtBoost:.5,radius:4,shieldMax:100,hullMax:100,shieldRegenDelay:3,shieldRegenRate:12,lives:3,boostMax:100,boostDrain:30,boostRegen:15},laser:{fireRate:8,speed:700,life:1.4,damage:10,heatPerShot:4,coolRate:28,overheatResume:40},power:{presets:{balance:[2,2,2],engines:[4,1,1],weapons:[1,4,1],shields:[1,1,4]},blend:3,speedPerFactor:.1,damagePerFactor:.15,shieldPerFactor:.15},drift:{minSpeed:60,turnMul:1.7,decel:10,boostDrain:22},enemyMissile:{lockRange:1300,lockCone:.96,lockTime:2.5,cooldown:16,maxActive:2,speed:150,turnRate:1.5,life:7,damage:35},countermeasure:{max:6,cooldown:1,jamTime:3,flareLife:4},missile:{max:10,speed:190,turnRate:3.2,life:6,damage:60,cooldown:.45},enemyFighter:{hp:40,speed:82,maxSpeed:100,turnRate:1.85,fireRange:480,fireCooldown:.5,laserSpeed:520,laserDamage:5,radius:5.5,score:100,bomberShare:.35},wingman:{count:4,shield:90,hull:100,speed:88,maxSpeed:115,turnRate:1.9,fireRange:450,fireCooldown:.42,laserDamage:10,radius:4.5,callsigns:["Falke 2","Falke 3","Falke 4","Falke 5"]},station:{hp:6e3,laserMul:2,position:[-1300,-260,-1500]},scale:{cruiser:4,carrier:1.6},planet:{radius:6371e3,atmosphere:1e5,clearance:3200,fallZone:1900,gravity:9.8,heatDamage:14},arenaRadius:9e3,cruiser:{count:3,hullHp:2500,reactorHp:100,turretHp:30,turretRange:1300,turretCooldown:2,turretDamage:7,spawnInterval:8,maxFightersPerCruiser:4,maxFightersTotal:12,score:2500,turretScore:150,shieldGenHp:400,bridgeHp:900,hangarHp:600,shieldGenScore:300,hangarScore:500},music:["music/Space%20Fight.mp3"]};var Gl=class{constructor(t){this.settings=t,this.ctx=null,this.ready=!1,this.lastPlay={},this.music=null,this.musicIndex=0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;let e=this.ctx;this.master=e.createGain(),this.master.connect(e.destination),this.sfx=e.createGain(),this.sfx.connect(this.master),this.musicGain=e.createGain(),this.musicGain.connect(this.master);let n=e.sampleRate*2;this.noise=e.createBuffer(1,n,e.sampleRate);let s=this.noise.getChannelData(0);for(let r=0;r<n;r++)s[r]=Math.random()*2-1;this.buildEngine(),this.applyVolumes(),this.ready=!0,this.startMusic()}applyVolumes(){if(!this.ctx)return;let t=this.settings;this.master.gain.value=t.volumeMaster,this.sfx.gain.value=t.volumeSfx,this.musicGain.gain.value=t.volumeMusic,this.music&&(this.music.volume=Math.max(0,Math.min(1,t.volumeMusic*t.volumeMaster)),this.music.paused&&this.music.volume>0&&this.music.play().catch(()=>{}))}buildEngine(){let t=this.ctx;this.engineGain=t.createGain(),this.engineGain.gain.value=0,this.engineGain.connect(this.sfx),this.engineOsc=t.createOscillator(),this.engineOsc.type="sawtooth",this.engineOsc.frequency.value=55;let e=t.createBiquadFilter();e.type="lowpass",e.frequency.value=300;let n=t.createGain();n.gain.value=.35,this.engineOsc.connect(e).connect(n).connect(this.engineGain),this.engineOsc.start(),this.engineOsc2=t.createOscillator(),this.engineOsc2.type="triangle",this.engineOsc2.frequency.value=82;let s=t.createGain();s.gain.value=.25,this.engineOsc2.connect(s).connect(this.engineGain),this.engineOsc2.start();let r=t.createBufferSource();r.buffer=this.noise,r.loop=!0,this.engineNoiseFilter=t.createBiquadFilter(),this.engineNoiseFilter.type="bandpass",this.engineNoiseFilter.frequency.value=400,this.engineNoiseFilter.Q.value=.7;let o=t.createGain();o.gain.value=.6,r.connect(this.engineNoiseFilter).connect(o).connect(this.engineGain),r.start()}setEngine(t,e,n){if(!this.ready)return;let s=this.ctx.currentTime,r=t?.06+e*.16+(n?.1:0):0;this.engineGain.gain.setTargetAtTime(r,s,.15),this.engineOsc.frequency.setTargetAtTime(45+e*70+(n?30:0),s,.2),this.engineOsc2.frequency.setTargetAtTime(70+e*110+(n?50:0),s,.2),this.engineNoiseFilter.frequency.setTargetAtTime(250+e*900+(n?900:0),s,.2)}distGain(t){return t===void 0?1:Math.max(0,Math.min(1,1-t/900))**1.5}throttle(t,e){let n=this.ctx.currentTime;return this.lastPlay[t]&&n-this.lastPlay[t]<e?!1:(this.lastPlay[t]=n,!0)}envGain(t,e,n){let s=this.ctx,r=s.createGain(),o=s.currentTime;return r.gain.setValueAtTime(1e-4,o),r.gain.exponentialRampToValueAtTime(Math.max(2e-4,t),o+e),r.gain.exponentialRampToValueAtTime(1e-4,o+e+n),r.connect(this.sfx),r}laser(t=!1,e){if(!this.ready)return;let n=this.distGain(e)*(t?.22:.28);if(n<.01||t&&!this.throttle("elaser",.05))return;let s=this.ctx,r=s.currentTime,o=s.createOscillator();o.type=t?"sawtooth":"square";let a=t?620:1300,l=t?140:260;o.frequency.setValueAtTime(a,r),o.frequency.exponentialRampToValueAtTime(l,r+.16);let c=s.createBiquadFilter();c.type="lowpass",c.frequency.value=t?1800:3200;let h=this.envGain(n,.005,.17);o.connect(c).connect(h),o.start(r),o.stop(r+.2)}missile(){if(!this.ready)return;let t=this.ctx,e=t.currentTime,n=t.createBufferSource();n.buffer=this.noise;let s=t.createBiquadFilter();s.type="bandpass",s.Q.value=1.5,s.frequency.setValueAtTime(300,e),s.frequency.exponentialRampToValueAtTime(2500,e+.35),s.frequency.exponentialRampToValueAtTime(600,e+.9);let r=this.envGain(.7,.02,.9);n.connect(s).connect(r),n.start(e),n.stop(e+1);let o=t.createOscillator();o.type="triangle",o.frequency.setValueAtTime(180,e),o.frequency.exponentialRampToValueAtTime(60,e+.15);let a=this.envGain(.4,.003,.15);o.connect(a),o.start(e),o.stop(e+.2)}explosion(t=1,e){if(!this.ready)return;let n=this.distGain(e*.6)*Math.min(1,.35+t*.25);if(n<.01||!this.throttle("expl",.04))return;let s=this.ctx,r=s.currentTime,o=.6+t*.6,a=s.createBufferSource();a.buffer=this.noise,a.playbackRate.value=.6;let l=s.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(1800,r),l.frequency.exponentialRampToValueAtTime(80,r+o);let c=this.envGain(n,.01,o);a.connect(l).connect(c),a.start(r),a.stop(r+o+.1);let h=s.createOscillator();h.type="sine",h.frequency.setValueAtTime(90,r),h.frequency.exponentialRampToValueAtTime(30,r+o*.8);let u=this.envGain(n*.9,.01,o*.8);h.connect(u),h.start(r),h.stop(r+o)}hit(t){if(!this.ready||!this.throttle("hit",.08))return;let e=this.ctx,n=e.currentTime;if(t){let s=e.createOscillator();s.type="sine",s.frequency.setValueAtTime(900,n),s.frequency.exponentialRampToValueAtTime(300,n+.2);let r=this.envGain(.25,.005,.22);s.connect(r),s.start(n),s.stop(n+.25)}else{let s=e.createBufferSource();s.buffer=this.noise;let r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=600;let o=this.envGain(.6,.003,.25);s.connect(r).connect(o),s.start(n),s.stop(n+.3)}}impact(t){if(!this.ready||!this.throttle("impact",.05))return;let e=this.distGain(t)*.18;if(e<.01)return;let n=this.ctx,s=n.currentTime,r=n.createOscillator();r.type="square",r.frequency.setValueAtTime(220,s),r.frequency.exponentialRampToValueAtTime(90,s+.08);let o=this.envGain(e,.002,.09);r.connect(o),r.start(s),r.stop(s+.12)}beep(t=880,e=.08,n=.15,s="sine"){if(!this.ready)return;let r=this.ctx,o=r.currentTime,a=r.createOscillator();a.type=s,a.frequency.value=t;let l=this.envGain(n,.005,e);a.connect(l),a.start(o),a.stop(o+e+.05)}lock(){!this.ready||!this.throttle("lock",.1)||(this.beep(1400,.06,.12),setTimeout(()=>this.beep(1800,.06,.12),70))}refill(){this.ready&&[660,880,1100].forEach((t,e)=>setTimeout(()=>this.beep(t,.12,.15,"triangle"),e*110))}alarm(){!this.ready||!this.throttle("alarm",1.2)||(this.beep(440,.25,.12,"square"),setTimeout(()=>this.beep(330,.25,.12,"square"),300))}denied(){!this.ready||!this.throttle("denied",.3)||this.beep(160,.15,.18,"square")}startMusic(){!Rt.music||Rt.music.length===0||this.music||(this.music=new Audio,this.music.preload="auto",this.music.loop=Rt.music.length===1,this.music.addEventListener("ended",()=>this.nextTrack()),this.music.addEventListener("error",()=>this.nextTrack()),this.musicIndex=0,this.playTrack())}playTrack(){this.music&&(this.music.src=Rt.music[this.musicIndex%Rt.music.length],this.applyVolumes(),this.music.play().catch(()=>{}))}nextTrack(){this.musicIndex++,!(this.musicIndex>Rt.music.length*3)&&this.playTrack()}};var Yp=0,wf=1,Zp=2;var Qa=1,$p=2,Ro=3,Xs=0,Mn=1,Qe=2,ys=0,Ao=1,mn=2,Rf=3,Af=4,ih=5;var gr=100,Jp=101,Kp=102,Qp=103,jp=104,t0=200,sh=201,e0=202,n0=203,Cf=204,ja=205,i0=206,s0=207,r0=208,o0=209,a0=210,l0=211,c0=212,h0=213,u0=214,Mc=0,Sc=1,bc=2,co=3,Ec=4,Tc=5,wc=6,Rc=7,rh=0,f0=1,d0=2,ji=0,tl=1,el=2,nl=3,xr=4,il=5,sl=6,rl=7;var If=300,yr=301,Co=302,oh=303,ah=304,ei=1e3,_i=1001,Ac=1002,An=1003,p0=1004;var ol=1005;var Yn=1006,lh=1007;var _s=1008;var si=1009,Pf=1010,Lf=1011,Io=1012,ch=1013,Ui=1014,Ti=1015,Nn=1016,hh=1017,uh=1018,_r=1020,Df=35902,Nf=35899,Uf=1021,Ff=1022,Fi=1023,ps=1026,vs=1027,fh=1028,dh=1029,qs=1030,ph=1031;var mh=1033,al=33776,ll=33777,cl=33778,hl=33779,gh=35840,xh=35841,yh=35842,_h=35843,vh=36196,Mh=37492,Sh=37496,bh=37488,Eh=37489,ul=37490,Th=37491,wh=37808,Rh=37809,Ah=37810,Ch=37811,Ih=37812,Ph=37813,Lh=37814,Dh=37815,Nh=37816,Uh=37817,Fh=37818,Bh=37819,Oh=37820,zh=37821,Hh=36492,kh=36494,Gh=36495,Vh=36283,Wh=36284,fl=36285,Xh=36286;var va=2300,Cc=2301,_c=2302,pf=2303,mf=2400,gf=2401,xf=2402;var m0=3200;var dl=0,g0=1,Ms="",Ge="srgb",Ma="srgb-linear",Sa="linear",Ue="srgb";var vc=7680;var x0=519,y0=512,_0=513,v0=514,Bf=515,M0=516,S0=517,Of=518,zf=519,Hf=35044;var kf="300 es",vi=2e3,ho=2001;function Ng(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ug(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ba(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function b0(){let i=ba("canvas");return i.style.display="block",i}var op={},uo=null;function Ea(...i){let t="THREE."+i.shift();uo?uo("log",t,...i):console.log(t,...i)}function E0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function pe(...i){i=E0(i);let t="THREE."+i.shift();if(uo)uo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function xe(...i){i=E0(i);let t="THREE."+i.shift();if(uo)uo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ma(...i){let t=i.join(" ");t in op||(op[t]=!0,pe(...i))}function T0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var w0={[Mc]:Mc,[bc]:wc,[Ec]:Ec,[co]:Tc,[Sc]:Sc,[wc]:bc,[Rc]:Rc,[Tc]:co},Zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ap=1234567,ga=Math.PI/180,fo=180/Math.PI;function Ss(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]+"-"+On[t&255]+On[t>>8&255]+"-"+On[t>>16&15|64]+On[t>>24&255]+"-"+On[e&63|128]+On[e>>8&255]+"-"+On[e>>16&255]+On[e>>24&255]+On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]).toLowerCase()}function Ae(i,t,e){return Math.max(t,Math.min(e,i))}function Gf(i,t){return(i%t+t)%t}function Fg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Bg(i,t,e){return i!==t?(e-i)/(t-i):0}function xa(i,t,e){return(1-e)*i+e*t}function Og(i,t,e,n){return xa(i,t,1-Math.exp(-e*n))}function zg(i,t=1){return t-Math.abs(Gf(i,t*2)-t)}function Hg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function kg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Gg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Vg(i,t){return i+Math.random()*(t-i)}function Wg(i){return i*(.5-Math.random())}function Xg(i){i!==void 0&&(ap=i);let t=ap+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function qg(i){return i*ga}function Yg(i){return i*fo}function Zg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function $g(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Vf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Jg(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wf(i,t){if(t.constructor===Float32Array)return i;let e=qh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Xf(i,t){if(t.constructor===Float32Array)return i;let e=qh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var di={DEG2RAD:ga,RAD2DEG:fo,generateUUID:Ss,clamp:Ae,euclideanModulo:Gf,mapLinear:Fg,inverseLerp:Bg,lerp:xa,damp:Og,pingpong:zg,smoothstep:Hg,smootherstep:kg,randInt:Gg,randFloat:Vg,randFloatSpread:Wg,seededRandom:Xg,degToRad:qg,radToDeg:Yg,isPowerOfTwo:Zg,ceilPowerOfTwo:$g,floorPowerOfTwo:Vf,setQuaternionFromProperEuler:Jg,normalize:Xf,denormalize:Wf},Kf=class Kf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Kf.prototype.isVector2=!0;var bt=Kf,Ke=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(u!==x||l!==f||c!==d||h!==g){let p=l*f+c*d+h*g+u*x;p<0&&(f=-f,d=-d,g=-g,x=-x,p=-p);let m=1-a;if(p<.9995){let _=Math.acos(p),y=Math.sin(_);m=Math.sin(m*_)/y,a=Math.sin(a*_)/y,l=l*m+f*a,c=c*m+d*a,h=h*m+g*a,u=u*m+x*a}else{l=l*m+f*a,c=c*m+d*a,h=h*m+g*a,u=u*m+x*a;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:pe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Qf=class Qf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gu.copy(this).projectOnVector(t),this.sub(Gu)}reflect(t){return this.sub(Gu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Qf.prototype.isVector3=!0;var R=Qf,Gu=new R,lp=new Ke,jf=class jf{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],p=s[3],m=s[6],_=s[1],y=s[4],M=s[7],S=s[2],b=s[5],v=s[8];return r[0]=o*x+a*_+l*S,r[3]=o*p+a*y+l*b,r[6]=o*m+a*M+l*v,r[1]=c*x+h*_+u*S,r[4]=c*p+h*y+u*b,r[7]=c*m+h*M+u*v,r[2]=f*x+d*_+g*S,r[5]=f*p+d*y+g*b,r[8]=f*m+d*M+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ma("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vu.makeScale(t,e)),this}rotate(t){return ma("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vu.makeRotation(-t)),this}translate(t,e){return ma("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};jf.prototype.isMatrix3=!0;var _e=jf,Vu=new _e,cp=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hp=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kg(){let i={enabled:!0,workingColorSpace:Ma,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ue&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ue&&(s.r=lo(s.r),s.g=lo(s.g),s.b=lo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ms?Sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ma]:{primaries:t,whitePoint:n,transfer:Sa,toXYZ:cp,fromXYZ:hp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:n,transfer:Ue,toXYZ:cp,fromXYZ:hp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),i}var Ce=Kg();function ds(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Wr,Ic=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Wr===void 0&&(Wr=ba("canvas")),Wr.width=t.width,Wr.height=t.height;let s=Wr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Wr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ba("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ds(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ds(e[n]/255)*255):e[n]=ds(e[n]);return{data:e,width:t.width,height:t.height}}else return pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qg=0,po=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=Ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wu(s[o].image)):r.push(Wu(s[o]))}else r=Wu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ic.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(pe("Texture: Unable to serialize Texture."),{})}var jg=0,Xu=new R,Zn=class i extends Zi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=_i,s=_i,r=Yn,o=_s,a=Fi,l=si,c=i.DEFAULT_ANISOTROPY,h=Ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=Ss(),this.name="",this.source=new po(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xu).x}get height(){return this.source.getSize(Xu).y}get depth(){return this.source.getSize(Xu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){pe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){pe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==If)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ei:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case Ac:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ei:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case Ac:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=If;Zn.DEFAULT_ANISOTROPY=1;var td=class td{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(d+1)/2,S=(m+1)/2,b=(h+f)/4,v=(u+x)/4,E=(g+p)/4;return y>M&&y>S?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=b/n,r=v/n):M>S?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=E/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=v/r,s=E/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this.w=Ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this.w=Ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};td.prototype.isVector4=!0;var tn=td,Pc=class extends Zi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new tn(0,0,t,e),this.scissorTest=!1,this.viewport=new tn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Zn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new po(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends Pc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ta=class extends Zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lc=class extends Zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var nh=class nh{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,x,p)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nh().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Xr.setFromMatrixColumn(t,0).length(),r=1/Xr.setFromMatrixColumn(t,1).length(),o=1/Xr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tx,t,ex)}lookAt(t,e,n){let s=this.elements;return ai.subVectors(t,e),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),Ns.crossVectors(n,ai),Ns.lengthSq()===0&&(Math.abs(n.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),Ns.crossVectors(n,ai)),Ns.normalize(),Vl.crossVectors(ai,Ns),s[0]=Ns.x,s[4]=Vl.x,s[8]=ai.x,s[1]=Ns.y,s[5]=Vl.y,s[9]=ai.y,s[2]=Ns.z,s[6]=Vl.z,s[10]=ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],p=n[10],m=n[14],_=n[3],y=n[7],M=n[11],S=n[15],b=s[0],v=s[4],E=s[8],P=s[12],N=s[1],I=s[5],k=s[9],K=s[13],F=s[2],H=s[6],nt=s[10],j=s[14],pt=s[3],Q=s[7],gt=s[11],mt=s[15];return r[0]=o*b+a*N+l*F+c*pt,r[4]=o*v+a*I+l*H+c*Q,r[8]=o*E+a*k+l*nt+c*gt,r[12]=o*P+a*K+l*j+c*mt,r[1]=h*b+u*N+f*F+d*pt,r[5]=h*v+u*I+f*H+d*Q,r[9]=h*E+u*k+f*nt+d*gt,r[13]=h*P+u*K+f*j+d*mt,r[2]=g*b+x*N+p*F+m*pt,r[6]=g*v+x*I+p*H+m*Q,r[10]=g*E+x*k+p*nt+m*gt,r[14]=g*P+x*K+p*j+m*mt,r[3]=_*b+y*N+M*F+S*pt,r[7]=_*v+y*I+M*H+S*Q,r[11]=_*E+y*k+M*nt+S*gt,r[15]=_*P+y*K+M*j+S*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],p=t[11],m=t[15],_=l*d-c*f,y=a*d-c*u,M=a*f-l*u,S=o*d-c*h,b=o*f-l*h,v=o*u-a*h;return e*(x*_-p*y+m*M)-n*(g*_-p*S+m*b)+s*(g*y-x*S+m*v)-r*(g*M-x*b+p*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],p=t[14],m=t[15],_=e*a-n*o,y=e*l-s*o,M=e*c-r*o,S=n*l-s*a,b=n*c-r*a,v=s*c-r*l,E=h*x-u*g,P=h*p-f*g,N=h*m-d*g,I=u*p-f*x,k=u*m-d*x,K=f*m-d*p,F=_*K-y*k+M*I+S*N-b*P+v*E;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/F;return t[0]=(a*K-l*k+c*I)*H,t[1]=(s*k-n*K-r*I)*H,t[2]=(x*v-p*b+m*S)*H,t[3]=(f*b-u*v-d*S)*H,t[4]=(l*N-o*K-c*P)*H,t[5]=(e*K-s*N+r*P)*H,t[6]=(p*M-g*v-m*y)*H,t[7]=(h*v-f*M+d*y)*H,t[8]=(o*k-a*N+c*E)*H,t[9]=(n*N-e*k-r*E)*H,t[10]=(g*b-x*M+m*_)*H,t[11]=(u*M-h*b-d*_)*H,t[12]=(a*P-o*I-l*E)*H,t[13]=(e*I-n*P+s*E)*H,t[14]=(x*y-g*S-p*_)*H,t[15]=(h*S-u*y+f*_)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,x=o*h,p=o*u,m=a*u,_=l*c,y=l*h,M=l*u,S=n.x,b=n.y,v=n.z;return s[0]=(1-(x+m))*S,s[1]=(d+M)*S,s[2]=(g-y)*S,s[3]=0,s[4]=(d-M)*b,s[5]=(1-(f+m))*b,s[6]=(p+_)*b,s[7]=0,s[8]=(g+y)*v,s[9]=(p-_)*v,s[10]=(1-(f+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Xr.set(s[0],s[1],s[2]).length(),a=Xr.set(s[4],s[5],s[6]).length(),l=Xr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Pi.copy(this);let c=1/o,h=1/a,u=1/l;return Pi.elements[0]*=c,Pi.elements[1]*=c,Pi.elements[2]*=c,Pi.elements[4]*=h,Pi.elements[5]*=h,Pi.elements[6]*=h,Pi.elements[8]*=u,Pi.elements[9]*=u,Pi.elements[10]*=u,e.setFromRotationMatrix(Pi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=vi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===vi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ho)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=vi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===vi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===ho)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};nh.prototype.isMatrix4=!0;var fe=nh,Xr=new R,Pi=new fe,tx=new R(0,0,0),ex=new R(1,1,1),Ns=new R,Vl=new R,ai=new R,up=new fe,fp=new Ke,ni=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return up.makeRotationFromQuaternion(t),this.setFromRotationMatrix(up,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fp.setFromEuler(this),this.setFromQuaternion(fp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var wa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},nx=0,dp=new R,qr=new Ke,as=new fe,Wl=new R,sa=new R,ix=new R,sx=new Ke,pp=new R(1,0,0),mp=new R(0,1,0),gp=new R(0,0,1),xp={type:"added"},rx={type:"removed"},Yr={type:"childadded",child:null},qu={type:"childremoved",child:null},Xe=class i extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nx++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new R,e=new ni,n=new Ke,s=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new _e}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qr.setFromAxisAngle(t,e),this.quaternion.multiply(qr),this}rotateOnWorldAxis(t,e){return qr.setFromAxisAngle(t,e),this.quaternion.premultiply(qr),this}rotateX(t){return this.rotateOnAxis(pp,t)}rotateY(t){return this.rotateOnAxis(mp,t)}rotateZ(t){return this.rotateOnAxis(gp,t)}translateOnAxis(t,e){return dp.copy(t).applyQuaternion(this.quaternion),this.position.add(dp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pp,t)}translateY(t){return this.translateOnAxis(mp,t)}translateZ(t){return this.translateOnAxis(gp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(as.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wl.copy(t):Wl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?as.lookAt(sa,Wl,this.up):as.lookAt(Wl,sa,this.up),this.quaternion.setFromRotationMatrix(as),s&&(as.extractRotation(s.matrixWorld),qr.setFromRotationMatrix(as),this.quaternion.premultiply(qr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(xe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xp),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null):xe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rx),qu.child=t,this.dispatchEvent(qu),qu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),as.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),as.multiply(t.parent.matrixWorld)),t.applyMatrix4(as),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xp),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,t,ix),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,sx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Xe.DEFAULT_UP=new R(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ee=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},ox={type:"move"},mo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ox)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},R0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Us={h:0,s:0,l:0},Xl={h:0,s:0,l:0};function Yu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var le=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ce.workingColorSpace){if(t=Gf(t,1),e=Ae(e,0,1),n=Ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Yu(o,r,t+1/3),this.g=Yu(o,r,t),this.b=Yu(o,r,t-1/3)}return Ce.colorSpaceToWorking(this,s),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&pe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:pe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);pe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let n=R0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):pe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}copyLinearToSRGB(t){return this.r=lo(t.r),this.g=lo(t.g),this.b=lo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return Ce.workingToColorSpace(zn.copy(this),t),Math.round(Ae(zn.r*255,0,255))*65536+Math.round(Ae(zn.g*255,0,255))*256+Math.round(Ae(zn.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.workingToColorSpace(zn.copy(this),e);let n=zn.r,s=zn.g,r=zn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ce.workingColorSpace){return Ce.workingToColorSpace(zn.copy(this),e),t.r=zn.r,t.g=zn.g,t.b=zn.b,t}getStyle(t=Ge){Ce.workingToColorSpace(zn.copy(this),t);let e=zn.r,n=zn.g,s=zn.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Us),this.setHSL(Us.h+t,Us.s+e,Us.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Us),t.getHSL(Xl);let n=xa(Us.h,Xl.h,e),s=xa(Us.s,Xl.s,e),r=xa(Us.l,Xl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new le;le.NAMES=R0;var hr=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Li=new R,ls=new R,Zu=new R,cs=new R,Zr=new R,$r=new R,yp=new R,$u=new R,Ju=new R,Ku=new R,Qu=new tn,ju=new tn,tf=new tn,fs=class i{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Li.subVectors(t,e),s.cross(Li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Li.subVectors(s,e),ls.subVectors(n,e),Zu.subVectors(t,e);let o=Li.dot(Li),a=Li.dot(ls),l=Li.dot(Zu),c=ls.dot(ls),h=ls.dot(Zu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,cs.x),l.addScaledVector(o,cs.y),l.addScaledVector(a,cs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Qu.setScalar(0),ju.setScalar(0),tf.setScalar(0),Qu.fromBufferAttribute(t,e),ju.fromBufferAttribute(t,n),tf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Qu,r.x),o.addScaledVector(ju,r.y),o.addScaledVector(tf,r.z),o}static isFrontFacing(t,e,n,s){return Li.subVectors(n,e),ls.subVectors(t,e),Li.cross(ls).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Li.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),Li.cross(ls).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Zr.subVectors(s,n),$r.subVectors(r,n),$u.subVectors(t,n);let l=Zr.dot($u),c=$r.dot($u);if(l<=0&&c<=0)return e.copy(n);Ju.subVectors(t,s);let h=Zr.dot(Ju),u=$r.dot(Ju);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Zr,o);Ku.subVectors(t,r);let d=Zr.dot(Ku),g=$r.dot(Ku);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector($r,a);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return yp.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(yp,a);let m=1/(p+x+f);return o=x*m,a=f*m,e.copy(n).addScaledVector(Zr,o).addScaledVector($r,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Si=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Di):Di.fromBufferAttribute(r,o),Di.applyMatrix4(t.matrixWorld),this.expandByPoint(Di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ql.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ql.copy(n.boundingBox)),ql.applyMatrix4(t.matrixWorld),this.union(ql)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Di),Di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ra),Yl.subVectors(this.max,ra),Jr.subVectors(t.a,ra),Kr.subVectors(t.b,ra),Qr.subVectors(t.c,ra),Fs.subVectors(Kr,Jr),Bs.subVectors(Qr,Kr),or.subVectors(Jr,Qr);let e=[0,-Fs.z,Fs.y,0,-Bs.z,Bs.y,0,-or.z,or.y,Fs.z,0,-Fs.x,Bs.z,0,-Bs.x,or.z,0,-or.x,-Fs.y,Fs.x,0,-Bs.y,Bs.x,0,-or.y,or.x,0];return!ef(e,Jr,Kr,Qr,Yl)||(e=[1,0,0,0,1,0,0,0,1],!ef(e,Jr,Kr,Qr,Yl))?!1:(Zl.crossVectors(Fs,Bs),e=[Zl.x,Zl.y,Zl.z],ef(e,Jr,Kr,Qr,Yl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hs=[new R,new R,new R,new R,new R,new R,new R,new R],Di=new R,ql=new Si,Jr=new R,Kr=new R,Qr=new R,Fs=new R,Bs=new R,or=new R,ra=new R,Yl=new R,Zl=new R,ar=new R;function ef(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ar.fromArray(i,r);let a=s.x*Math.abs(ar.x)+s.y*Math.abs(ar.y)+s.z*Math.abs(ar.z),l=t.dot(ar),c=e.dot(ar),h=n.dot(ar);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var pn=new R,$l=new bt,ax=0,Fe=class extends Zi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ax++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hf,this.updateRanges=[],this.gpuType=Ti,this.version=0,this._normalizationScale=t!==void 0?qh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$l.fromBufferAttribute(this,e),$l.applyMatrix3(t),this.setXY(e,$l.x,$l.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix3(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Wf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Xf(t,this.array)}};var Ra=class extends Fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Aa=class extends Fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Vt=class extends Fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},lx=new Si,oa=new R,nf=new R,$i=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):lx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;oa.subVectors(t,this.center);let e=oa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(oa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(oa.copy(t.center).add(nf)),this.expandByPoint(oa.copy(t.center).sub(nf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},cx=0,yi=new fe,sf=new Xe,jr=new R,li=new Si,aa=new Si,Rn=new R,me=class i extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cx++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ng(t)?Aa:Ra)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new _e().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return yi.makeRotationFromQuaternion(t),this.applyMatrix4(yi),this}rotateX(t){return yi.makeRotationX(t),this.applyMatrix4(yi),this}rotateY(t){return yi.makeRotationY(t),this.applyMatrix4(yi),this}rotateZ(t){return yi.makeRotationZ(t),this.applyMatrix4(yi),this}translate(t,e,n){return yi.makeTranslation(t,e,n),this.applyMatrix4(yi),this}scale(t,e,n){return yi.makeScale(t,e,n),this.applyMatrix4(yi),this}lookAt(t){return sf.lookAt(t),sf.updateMatrix(),this.applyMatrix4(sf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];li.setFromBufferAttribute(r),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let n=this.boundingSphere.center;if(li.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];aa.setFromBufferAttribute(a),this.morphTargetsRelative?(Rn.addVectors(li.min,aa.min),li.expandByPoint(Rn),Rn.addVectors(li.max,aa.max),li.expandByPoint(Rn)):(li.expandByPoint(aa.min),li.expandByPoint(aa.max))}li.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Rn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Rn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Rn.fromBufferAttribute(a,c),l&&(jr.fromBufferAttribute(t,c),Rn.add(jr)),s=Math.max(s,n.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Fe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new R,l[P]=new R;let h=new R,u=new R,f=new R,d=new bt,g=new bt,x=new bt,p=new R,m=new R;function _(P,N,I){c[P]=c[N]=c[I]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,N),f.fromBufferAttribute(n,I),d.fromBufferAttribute(r,P),g.fromBufferAttribute(r,N),x.fromBufferAttribute(r,I),u.sub(h),f.sub(h),g.sub(d),x.sub(d);let k=1/(g.x*x.y-x.x*g.y);isFinite(k)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(k),m.copy(f).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(k),a[P].add(p),a[N].add(p),a[I].add(p),l[P].add(m),l[N].add(m),l[I].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,N=y.length;P<N;++P){let I=y[P],k=I.start,K=I.count;for(let F=k,H=k+K;F<H;F+=3)_(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let M=new R,S=new R,b=new R,v=new R;function E(P){b.fromBufferAttribute(s,P),v.copy(b);let N=a[P];M.copy(N),M.sub(b.multiplyScalar(b.dot(N))).normalize(),S.crossVectors(v,N);let k=S.dot(l[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,k)}for(let P=0,N=n.count;P<N;++P)c[P]&&E(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new R,r=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Rn.fromBufferAttribute(t,e),Rn.normalize(),t.setXYZ(e,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new Fe(f,h,u)}if(this.index===null)return pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ca=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Hf,this.updateRanges=[],this.version=0,this.uuid=Ss()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=_p(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=_p(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function _p(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ss()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var qn=new R,go=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?qh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)qn.fromBufferAttribute(this,e),qn.applyMatrix4(t),this.setXYZ(e,qn.x,qn.y,qn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qn.fromBufferAttribute(this,e),qn.applyNormalMatrix(t),this.setXYZ(e,qn.x,qn.y,qn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qn.fromBufferAttribute(this,e),qn.transformDirection(t),this.setXYZ(e,qn.x,qn.y,qn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ea("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Fe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ea("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Wf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Xf(t,this.data.array)}},rf=new R,hx=new R,ux=new _e,ci=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=rf.subVectors(n,e).cross(hx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(rf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ux.getNormalMatrix(t),s=this.coplanarPoint(rf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},fx=0,bi=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=Ss(),this.name="",this.type="Material",this.blending=Ao,this.side=Xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cf,this.blendDst=ja,this.blendEquation=gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=x0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vc,this.stencilZFail=vc,this.stencilZPass=vc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){pe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){pe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new le().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ci().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ms=class extends bi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},to,la=new R,eo=new R,no=new R,io=new bt,ca=new bt,A0=new fe,Jl=new R,ha=new R,Kl=new R,vp=new bt,of=new bt,Mp=new bt,zs=class extends Xe{constructor(t=new ms){if(super(),this.isSprite=!0,this.type="Sprite",to===void 0){to=new me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ca(e,5);to.setIndex([0,1,2,0,2,3]),to.setAttribute("position",new go(n,3,0,!1)),to.setAttribute("uv",new go(n,2,3,!1))}this.geometry=to,this.material=t,this.center=new bt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&xe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),eo.setFromMatrixScale(this.matrixWorld),A0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),no.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&eo.multiplyScalar(-no.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ql(Jl.set(-.5,-.5,0),no,o,eo,s,r),Ql(ha.set(.5,-.5,0),no,o,eo,s,r),Ql(Kl.set(.5,.5,0),no,o,eo,s,r),vp.set(0,0),of.set(1,0),Mp.set(1,1);let a=t.ray.intersectTriangle(Jl,ha,Kl,!1,la);if(a===null&&(Ql(ha.set(-.5,.5,0),no,o,eo,s,r),of.set(0,1),a=t.ray.intersectTriangle(Jl,Kl,ha,!1,la),a===null))return;let l=t.ray.origin.distanceTo(la);l<t.near||l>t.far||e.push({distance:l,point:la.clone(),uv:fs.getInterpolation(la,Jl,ha,Kl,vp,of,Mp,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Ql(i,t,e,n,s,r){io.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ca.x=r*io.x-s*io.y,ca.y=s*io.x+r*io.y):ca.copy(io),i.copy(t),i.x+=ca.x,i.y+=ca.y,i.applyMatrix4(A0)}var us=new R,af=new R,jl=new R,tc=new R,xo=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,us)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=us.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(us.copy(this.origin).addScaledVector(this.direction,e),us.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){af.copy(t).add(e).multiplyScalar(.5),jl.copy(e).sub(t).normalize(),tc.copy(this.origin).sub(af);let r=t.distanceTo(e)*.5,o=-this.direction.dot(jl),a=tc.dot(this.direction),l=-tc.dot(jl),c=tc.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(af).addScaledVector(jl,f),d}intersectSphere(t,e){if(t.radius<0)return null;us.subVectors(t.center,this.origin);let n=us.dot(this.direction),s=us.dot(us)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,us)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,g=e.x-o.x,x=e.y-o.y,p=e.z-o.z,m=n.x-o.x,_=n.y-o.y,y=n.z-o.z,M=Math.abs(l),S=Math.abs(c),b=Math.abs(h),v,E,P,N,I,k,K,F,H,nt,j,pt;if(M>=S&&M>=b?(P=l,k=u,H=g,pt=m,l>=0?(v=c,E=h,N=f,I=d,K=x,F=p,nt=_,j=y):(v=h,E=c,N=d,I=f,K=p,F=x,nt=y,j=_)):S>=b?(P=c,k=f,H=x,pt=_,c>=0?(v=h,E=l,N=d,I=u,K=p,F=g,nt=y,j=m):(v=l,E=h,N=u,I=d,K=g,F=p,nt=m,j=y)):(P=h,k=d,H=p,pt=y,h>=0?(v=l,E=c,N=u,I=f,K=g,F=x,nt=m,j=_):(v=c,E=l,N=f,I=u,K=x,F=g,nt=_,j=m)),P===0)return null;let Q=v/P,gt=E/P,mt=1/P,Ht=N-Q*k,Yt=I-gt*k,z=K-Q*H,dt=F-gt*H,St=nt-Q*pt,At=j-gt*pt,vt=St*dt-At*z,Ot=Ht*At-Yt*St,ae=z*Yt-dt*Ht;if(s){if(vt<0||Ot<0||ae<0)return null}else if((vt<0||Ot<0||ae<0)&&(vt>0||Ot>0||ae>0))return null;let Wt=vt+Ot+ae;if(Wt===0)return null;let jt=mt*(vt*k+Ot*H+ae*pt);return(Wt>0?jt<0:jt>0)?null:this.at(jt/Wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qe=class extends bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Sp=new fe,lr=new xo,ec=new $i,bp=new R,nc=new R,ic=new R,sc=new R,lf=new R,rc=new R,Ep=new R,oc=new R,Nt=class extends Xe{constructor(t=new me,e=new qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){rc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(lf.fromBufferAttribute(u,t),o?rc.addScaledVector(lf,h):rc.addScaledVector(lf.sub(e),h))}e.add(rc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ec.copy(n.boundingSphere),ec.applyMatrix4(r),lr.copy(t.ray).recast(t.near),!(ec.containsPoint(lr.origin)===!1&&(lr.intersectSphere(ec,bp)===null||lr.origin.distanceToSquared(bp)>(t.far-t.near)**2))&&(Sp.copy(r).invert(),lr.copy(t.ray).applyMatrix4(Sp),!(n.boundingBox!==null&&lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,lr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,S=y;M<S;M+=3){let b=a.getX(M),v=a.getX(M+1),E=a.getX(M+2);s=ac(this,m,t,n,c,h,u,b,v,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let _=a.getX(p),y=a.getX(p+1),M=a.getX(p+2);s=ac(this,o,t,n,c,h,u,_,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,S=y;M<S;M+=3){let b=M,v=M+1,E=M+2;s=ac(this,m,t,n,c,h,u,b,v,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let _=p,y=p+1,M=p+2;s=ac(this,o,t,n,c,h,u,_,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function dx(i,t,e,n,s,r,o,a){let l;if(t.side===Mn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Xs,a),l===null)return null;oc.copy(a),oc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(oc);return c<e.near||c>e.far?null:{distance:c,point:oc.clone(),object:i}}function ac(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,nc),i.getVertexPosition(l,ic),i.getVertexPosition(c,sc);let h=dx(i,t,e,n,nc,ic,sc,Ep);if(h){let u=new R;fs.getBarycoord(Ep,nc,ic,sc,u),s&&(h.uv=fs.getInterpolatedAttribute(s,a,l,c,u,new bt)),r&&(h.uv1=fs.getInterpolatedAttribute(r,a,l,c,u,new bt)),o&&(h.normal=fs.getInterpolatedAttribute(o,a,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new R,materialIndex:0};fs.getNormal(nc,ic,sc,f.normal),h.face=f,h.barycoord=u}return h}var Ia=class extends Zn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=An,h=An,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yo=class extends Fe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},so=new fe,Tp=new fe,lc=[],wp=new Si,px=new fe,ua=new Nt,fa=new $i,Pa=class extends Nt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,px)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,so),wp.copy(t.boundingBox).applyMatrix4(so),this.boundingBox.union(wp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,so),fa.copy(t.boundingSphere).applyMatrix4(so),this.boundingSphere.union(fa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ua.geometry=this.geometry,ua.material=this.material,ua.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fa.copy(this.boundingSphere),fa.applyMatrix4(n),t.ray.intersectsSphere(fa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,so),Tp.multiplyMatrices(n,so),ua.matrixWorld=Tp,ua.raycast(t,lc);for(let o=0,a=lc.length;o<a;o++){let l=lc[o];l.instanceId=r,l.object=this,e.push(l)}lc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new yo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ia(new Float32Array(s*this.count),s,this.count,fh,Ti));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cr=new $i,mx=new bt(.5,.5),cc=new R,Hs=class{constructor(t=new ci,e=new ci,n=new ci,s=new ci,r=new ci,o=new ci){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],p=r[10],m=r[11],_=r[12],y=r[13],M=r[14],S=r[15];if(s[0].setComponents(c-o,d-h,m-g,S-_).normalize(),s[1].setComponents(c+o,d+h,m+g,S+_).normalize(),s[2].setComponents(c+a,d+u,m+x,S+y).normalize(),s[3].setComponents(c-a,d-u,m-x,S-y).normalize(),n)s[4].setComponents(l,f,p,M).normalize(),s[5].setComponents(c-l,d-f,m-p,S-M).normalize();else if(s[4].setComponents(c-l,d-f,m-p,S-M).normalize(),e===vi)s[5].setComponents(c+l,d+f,m+p,S+M).normalize();else if(e===ho)s[5].setComponents(l,f,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(t){cr.center.set(0,0,0);let e=mx.distanceTo(t.center);return cr.radius=.7071067811865476+e,cr.applyMatrix4(t.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(cc.x=s.normal.x>0?t.max.x:t.min.x,cc.y=s.normal.y>0?t.max.y:t.min.y,cc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(cc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rp=new fe,Dc=class i{constructor(){this.coordinateSystem=vi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Rp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Hs),n[s].setFromProjectionMatrix(Rp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Hs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var _o=class extends bi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Nc=new R,Uc=new R,Ap=new fe,da=new xo,hc=new $i,cf=new R,Cp=new R,Fc=class extends Xe{constructor(t=new me,e=new _o){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Nc.fromBufferAttribute(e,s-1),Uc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Nc.distanceTo(Uc);t.setAttribute("lineDistance",new Vt(n,1))}else pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hc.copy(n.boundingSphere),hc.applyMatrix4(s),hc.radius+=r,t.ray.intersectsSphere(hc)===!1)return;Ap.copy(s).invert(),da.copy(t.ray).applyMatrix4(Ap);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,p=g-1;x<p;x+=c){let m=h.getX(x),_=h.getX(x+1),y=uc(this,t,da,l,m,_,x);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(g-1),p=h.getX(d),m=uc(this,t,da,l,x,p,g-1);m&&e.push(m)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,p=g-1;x<p;x+=c){let m=uc(this,t,da,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=uc(this,t,da,l,g-1,d,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function uc(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Nc.fromBufferAttribute(a,s),Uc.fromBufferAttribute(a,r),e.distanceSqToSegment(Nc,Uc,cf,Cp)>n)return;cf.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(cf);if(!(c<t.near||c>t.far))return{distance:c,point:Cp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Ip=new R,Pp=new R,La=class extends Fc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ip.fromBufferAttribute(e,s),Pp.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ip.distanceTo(Pp);t.setAttribute("lineDistance",new Vt(n,1))}else pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ur=class extends bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Lp=new fe,yf=new xo,fc=new $i,dc=new R,vo=class extends Xe{constructor(t=new me,e=new ur){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fc.copy(n.boundingSphere),fc.applyMatrix4(s),fc.radius+=r,t.ray.intersectsSphere(fc)===!1)return;Lp.copy(s).invert(),yf.copy(t.ray).applyMatrix4(Lp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let p=c.getX(g);dc.fromBufferAttribute(u,p),Dp(dc,p,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)dc.fromBufferAttribute(u,g),Dp(dc,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Dp(i,t,e,n,s,r,o){let a=yf.distanceSqToPoint(i);if(a<e){let l=new R;yf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Da=class extends Zn{constructor(t=[],e=yr,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Dn=class extends Zn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gs=class extends Zn{constructor(t,e,n=Ui,s,r,o,a=An,l=An,c,h=ps,u=1){if(h!==ps&&h!==vs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new po(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Na=class extends gs{constructor(t,e=Ui,n=yr,s,r,o=An,a=An,l,c=ps){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ua=class extends Zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Te=class i extends me{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2));function g(x,p,m,_,y,M,S,b,v,E,P){let N=M/v,I=S/E,k=M/2,K=S/2,F=b/2,H=v+1,nt=E+1,j=0,pt=0,Q=new R;for(let gt=0;gt<nt;gt++){let mt=gt*I-K;for(let Ht=0;Ht<H;Ht++){let Yt=Ht*N-k;Q[x]=Yt*_,Q[p]=mt*y,Q[m]=F,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[p]=0,Q[m]=b>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(Ht/v),u.push(1-gt/E),j+=1}}for(let gt=0;gt<E;gt++)for(let mt=0;mt<v;mt++){let Ht=f+mt+H*gt,Yt=f+mt+H*(gt+1),z=f+(mt+1)+H*(gt+1),dt=f+(mt+1)+H*gt;l.push(Ht,Yt,dt),l.push(Yt,z,dt),pt+=6}a.addGroup(d,pt,P),d+=pt,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},hi=class i extends me{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,g=n*2+r,x=s+1,p=new R,m=new R;for(let _=0;_<=g;_++){let y=0,M=0,S=0,b=0;if(_<=n){let P=_/n,N=P*Math.PI/2;M=-h-t*Math.cos(N),S=t*Math.sin(N),b=-t*Math.cos(N),y=P*u}else if(_<=n+r){let P=(_-n)/r;M=-h+P*e,S=t,b=0,y=u+P*f}else{let P=(_-n-r)/n,N=P*Math.PI/2;M=h+t*Math.sin(N),S=t*Math.cos(N),b=t*Math.sin(N),y=u+f+P*u}let v=Math.max(0,Math.min(1,y/d)),E=0;_===0?E=.5/s:_===g&&(E=-.5/s);for(let P=0;P<=s;P++){let N=P/s,I=N*Math.PI*2,k=Math.sin(I),K=Math.cos(I);m.x=-S*K,m.y=M,m.z=S*k,a.push(m.x,m.y,m.z),p.set(-S*K,b,S*k),p.normalize(),l.push(p.x,p.y,p.z),c.push(N+E,v)}if(_>0){let P=(_-1)*x;for(let N=0;N<s;N++){let I=P+N,k=P+N+1,K=_*x+N,F=_*x+N+1;o.push(I,k,K),o.push(k,F,K)}}}this.setIndex(o),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},on=class i extends me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new R,h=new bt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(a,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ge=class i extends me{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],p=n/2,m=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(d,2));function _(){let M=new R,S=new R,b=0,v=(e-t)/n;for(let E=0;E<=r;E++){let P=[],N=E/r,I=N*(e-t)+t;for(let k=0;k<=s;k++){let K=k/s,F=K*l+a,H=Math.sin(F),nt=Math.cos(F);S.x=I*H,S.y=-N*n+p,S.z=I*nt,u.push(S.x,S.y,S.z),M.set(H,v,nt).normalize(),f.push(M.x,M.y,M.z),d.push(K,1-N),P.push(g++)}x.push(P)}for(let E=0;E<s;E++)for(let P=0;P<r;P++){let N=x[P][E],I=x[P+1][E],k=x[P+1][E+1],K=x[P][E+1];(t>0||P!==0)&&(h.push(N,I,K),b+=3),(e>0||P!==r-1)&&(h.push(I,k,K),b+=3)}c.addGroup(m,b,0),m+=b}function y(M){let S=g,b=new bt,v=new R,E=0,P=M===!0?t:e,N=M===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,p*N,0),f.push(0,N,0),d.push(.5,.5),g++;let I=g;for(let k=0;k<=s;k++){let F=k/s*l+a,H=Math.cos(F),nt=Math.sin(F);v.x=P*nt,v.y=p*N,v.z=P*H,u.push(v.x,v.y,v.z),f.push(0,N,0),b.x=H*.5+.5,b.y=nt*.5*N+.5,d.push(b.x,b.y),g++}for(let k=0;k<s;k++){let K=S+k,F=I+k;M===!0?h.push(F,F+1,K):h.push(F+1,F,K),E+=3}c.addGroup(m,E,M===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ji=class i extends ge{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Bc=class i extends me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new R,M=new R,S=new R;for(let b=0;b<e.length;b+=3)d(e[b+0],y),d(e[b+1],M),d(e[b+2],S),l(y,M,S,_)}function l(_,y,M,S){let b=S+1,v=[];for(let E=0;E<=b;E++){v[E]=[];let P=_.clone().lerp(M,E/b),N=y.clone().lerp(M,E/b),I=b-E;for(let k=0;k<=I;k++)k===0&&E===b?v[E][k]=P:v[E][k]=P.clone().lerp(N,k/I)}for(let E=0;E<b;E++)for(let P=0;P<2*(b-E)-1;P++){let N=Math.floor(P/2);P%2===0?(f(v[E][N+1]),f(v[E+1][N]),f(v[E][N])):(f(v[E][N+1]),f(v[E+1][N+1]),f(v[E+1][N]))}}function c(_){let y=new R;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(_),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){let _=new R;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let M=p(_)/2/Math.PI+.5,S=m(_)/Math.PI+.5;o.push(M,1-S)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],M=o[_+2],S=o[_+4],b=Math.max(y,M,S),v=Math.min(y,M,S);b>.9&&v<.1&&(y<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),S<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,y){let M=_*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function g(){let _=new R,y=new R,M=new R,S=new R,b=new bt,v=new bt,E=new bt;for(let P=0,N=0;P<r.length;P+=9,N+=6){_.set(r[P+0],r[P+1],r[P+2]),y.set(r[P+3],r[P+4],r[P+5]),M.set(r[P+6],r[P+7],r[P+8]),b.set(o[N+0],o[N+1]),v.set(o[N+2],o[N+3]),E.set(o[N+4],o[N+5]),S.copy(_).add(y).add(M).divideScalar(3);let I=p(S);x(b,N+0,_,I),x(v,N+2,y,I),x(E,N+4,M,I)}}function x(_,y,M,S){S<0&&_.x===1&&(o[y]=_.x-1),M.x===0&&M.z===0&&(o[y]=S/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){pe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new bt:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new R,s=[],r=[],o=[],a=new R,l=new fe;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ae(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ae(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Mo=class extends ui{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new bt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Oc=class extends Mo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function qf(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Np=new R,Up=new R,hf=new qf,uf=new qf,ff=new qf,ks=class extends ui{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new R){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Up.subVectors(s[0],s[1]).add(s[0]),c=Up);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Np.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Np),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),hf.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,p),uf.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,p),ff.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(hf.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),uf.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),ff.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(hf.calc(l),uf.calc(l),ff.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Fp(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function gx(i,t){let e=1-i;return e*e*t}function xx(i,t){return 2*(1-i)*i*t}function yx(i,t){return i*i*t}function ya(i,t,e,n){return gx(i,t)+xx(i,e)+yx(i,n)}function _x(i,t){let e=1-i;return e*e*e*t}function vx(i,t){let e=1-i;return 3*e*e*i*t}function Mx(i,t){return 3*(1-i)*i*i*t}function Sx(i,t){return i*i*i*t}function _a(i,t,e,n,s){return _x(i,t)+vx(i,e)+Mx(i,n)+Sx(i,s)}var Fa=class extends ui{constructor(t=new bt,e=new bt,n=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_a(t,s.x,r.x,o.x,a.x),_a(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zc=class extends ui{constructor(t=new R,e=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new R){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_a(t,s.x,r.x,o.x,a.x),_a(t,s.y,r.y,o.y,a.y),_a(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ba=class extends ui{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hc=class extends ui{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oa=class extends ui{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ya(t,s.x,r.x,o.x),ya(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends ui{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ya(t,s.x,r.x,o.x),ya(t,s.y,r.y,o.y),ya(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fr=class extends ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Fp(a,l.x,c.x,h.x,u.x),Fp(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},kc=Object.freeze({__proto__:null,ArcCurve:Oc,CatmullRomCurve3:ks,CubicBezierCurve:Fa,CubicBezierCurve3:zc,EllipseCurve:Mo,LineCurve:Ba,LineCurve3:Hc,QuadraticBezierCurve:Oa,QuadraticBezierCurve3:za,SplineCurve:fr}),Gc=class extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new kc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},xs=class extends Gc{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ba(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Oa(this.currentPoint.clone(),new bt(t,e),new bt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Fa(this.currentPoint.clone(),new bt(t,e),new bt(n,s),new bt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new fr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Mo(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},$n=class extends xs{constructor(t){super(t),this.uuid=Ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new xs().fromJSON(s))}return this}};function bx(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=C0(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Ax(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let f=e;f<s;f+=e){let d=i[f],g=i[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ha(r,o,e,a,l,c,0),o}function C0(i,t,e,n,s){let r;if(s===zx(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Bp(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Bp(o/n|0,i[o],i[o+1],r);return r&&So(r,r.next)&&(Ga(r),r=r.next),r}function dr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(So(e,e.next)||rn(e.prev,e,e.next)===0)){if(Ga(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ha(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Dx(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Tx(i,n,s,r):Ex(i)){t.push(l.i,i.i,c.i),Ga(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=wx(dr(i),t),Ha(i,t,e,n,s,r,2)):o===2&&Rx(i,t,e,n,s,r):Ha(dr(i),t,e,n,s,r,1);break}}}function Ex(i){let t=i.prev,e=i,n=i.next;if(rn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&pa(s,a,r,l,o,c,g.x,g.y)&&rn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Tx(i,t,e,n){let s=i.prev,r=i,o=i.next;if(rn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),x=Math.max(a,l,c),p=Math.max(h,u,f),m=_f(d,g,t,e,n),_=_f(x,p,t,e,n),y=i.prevZ,M=i.nextZ;for(;y&&y.z>=m&&M&&M.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&pa(a,h,l,u,c,f,y.x,y.y)&&rn(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=x&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&pa(a,h,l,u,c,f,M.x,M.y)&&rn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&pa(a,h,l,u,c,f,y.x,y.y)&&rn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&pa(a,h,l,u,c,f,M.x,M.y)&&rn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function wx(i,t){let e=i;do{let n=e.prev,s=e.next.next;!So(n,s)&&P0(n,e,e.next,s)&&ka(n,s)&&ka(s,n)&&(t.push(n.i,e.i,s.i),Ga(e),Ga(e.next),e=i=s),e=e.next}while(e!==i);return dr(e)}function Rx(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Fx(o,a)){let l=L0(o,a);o=dr(o,o.next),l=dr(l,l.next),Ha(o,t,e,n,s,r,0),Ha(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Ax(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=C0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Ux(c))}s.sort(Cx);for(let r=0;r<s.length;r++)e=Ix(s[r],e);return e}function Cx(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Ix(i,t){let e=Px(i,t);if(!e)return t;let n=L0(e,i);return dr(n,n.next),dr(e,e.next)}function Px(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(So(i,e))return e;do{if(So(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&I0(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ka(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Lx(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Lx(i,t){return rn(i.prev,i,t.prev)<0&&rn(t.next,i,i.next)<0}function Dx(i,t,e,n){let s=i;do s.z===0&&(s.z=_f(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Nx(s)}function Nx(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function _f(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ux(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function I0(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function pa(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&I0(i,t,e,n,s,r,o,a)}function Fx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Bx(i,t)&&(ka(i,t)&&ka(t,i)&&Ox(i,t)&&(rn(i.prev,i,t.prev)||rn(i,t.prev,t))||So(i,t)&&rn(i.prev,i,i.next)>0&&rn(t.prev,t,t.next)>0)}function rn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function So(i,t){return i.x===t.x&&i.y===t.y}function P0(i,t,e,n){let s=mc(rn(i,t,e)),r=mc(rn(i,t,n)),o=mc(rn(e,n,i)),a=mc(rn(e,n,t));return!!(s!==r&&o!==a||s===0&&pc(i,e,t)||r===0&&pc(i,n,t)||o===0&&pc(e,i,n)||a===0&&pc(e,t,n))}function pc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function mc(i){return i>0?1:i<0?-1:0}function Bx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&P0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ka(i,t){return rn(i.prev,i,i.next)<0?rn(i,t,i.next)>=0&&rn(i,i.prev,t)>=0:rn(i,t,i.prev)<0||rn(i,i.next,t)<0}function Ox(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function L0(i,t){let e=vf(i.i,i.x,i.y),n=vf(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Bp(i,t,e,n){let s=vf(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ga(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function vf(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Mf=class{static triangulate(t,e,n=2){return bx(t,e,n)}},Mi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Op(t),zp(n,t);let o=t.length;e.forEach(Op);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,zp(n,e[l]);let a=Mf.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Op(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function zp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ki=class i extends me{constructor(t=new $n([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Vt(s,3)),this.setAttribute("uv",new Vt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Hx,y,M=!1,S,b,v,E;if(m){y=m.getSpacedPoints(h),M=!0,f=!1;let xt=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,xt),b=new R,v=new R,E=new R}f||(p=0,d=0,g=0,x=0);let P=a.extractPoints(c),N=P.shape,I=P.holes;if(!Mi.isClockWise(N)){N=N.reverse();for(let xt=0,st=I.length;xt<st;xt++){let Tt=I[xt];Mi.isClockWise(Tt)&&(I[xt]=Tt.reverse())}}function K(xt){let Tt=10000000000000001e-36,kt=xt[0];for(let It=1;It<=xt.length;It++){let ue=It%xt.length,Qt=xt[ue],ve=Qt.x-kt.x,L=Qt.y-kt.y,B=ve*ve+L*L,w=Math.max(Math.abs(Qt.x),Math.abs(Qt.y),Math.abs(kt.x),Math.abs(kt.y)),q=Tt*w*w;if(B<=q){xt.splice(ue,1),It--;continue}kt=Qt}}K(N),I.forEach(K);let F=I.length,H=N;for(let xt=0;xt<F;xt++){let st=I[xt];N=N.concat(st)}function nt(xt,st,Tt){return st||xe("ExtrudeGeometry: vec does not exist"),xt.clone().addScaledVector(st,Tt)}let j=N.length;function pt(xt,st,Tt){let kt,It,ue,Qt=xt.x-st.x,ve=xt.y-st.y,L=Tt.x-xt.x,B=Tt.y-xt.y,w=Qt*Qt+ve*ve,q=Qt*B-ve*L;if(Math.abs(q)>Number.EPSILON){let V=Math.sqrt(w),W=Math.sqrt(L*L+B*B),U=st.x-ve/V,lt=st.y+Qt/V,$=Tt.x-B/W,J=Tt.y+L/W,A=(($-U)*B-(J-lt)*L)/(Qt*B-ve*L);kt=U+Qt*A-xt.x,It=lt+ve*A-xt.y;let T=kt*kt+It*It;if(T<=2)return new bt(kt,It);ue=Math.sqrt(T/2)}else{let V=!1;Qt>Number.EPSILON?L>Number.EPSILON&&(V=!0):Qt<-Number.EPSILON?L<-Number.EPSILON&&(V=!0):Math.sign(ve)===Math.sign(B)&&(V=!0),V?(kt=-ve,It=Qt,ue=Math.sqrt(w)):(kt=Qt,It=ve,ue=Math.sqrt(w/2))}return new bt(kt/ue,It/ue)}let Q=[];for(let xt=0,st=H.length,Tt=st-1,kt=xt+1;xt<st;xt++,Tt++,kt++)Tt===st&&(Tt=0),kt===st&&(kt=0),Q[xt]=pt(H[xt],H[Tt],H[kt]);let gt=[],mt,Ht=Q.concat();for(let xt=0,st=F;xt<st;xt++){let Tt=I[xt];mt=[];for(let kt=0,It=Tt.length,ue=It-1,Qt=kt+1;kt<It;kt++,ue++,Qt++)ue===It&&(ue=0),Qt===It&&(Qt=0),mt[kt]=pt(Tt[kt],Tt[ue],Tt[Qt]);gt.push(mt),Ht=Ht.concat(mt)}let Yt;if(p===0)Yt=Mi.triangulateShape(H,I);else{let xt=[],st=[];for(let Tt=0;Tt<p;Tt++){let kt=Tt/p,It=d*Math.cos(kt*Math.PI/2),ue=g*Math.sin(kt*Math.PI/2)+x;for(let Qt=0,ve=H.length;Qt<ve;Qt++){let L=nt(H[Qt],Q[Qt],ue);Ot(L.x,L.y,-It),kt===0&&xt.push(L)}for(let Qt=0,ve=F;Qt<ve;Qt++){let L=I[Qt];mt=gt[Qt];let B=[];for(let w=0,q=L.length;w<q;w++){let V=nt(L[w],mt[w],ue);Ot(V.x,V.y,-It),kt===0&&B.push(V)}kt===0&&st.push(B)}}Yt=Mi.triangulateShape(xt,st)}let z=Yt.length,dt=g+x;for(let xt=0;xt<j;xt++){let st=f?nt(N[xt],Ht[xt],dt):N[xt];M?(v.copy(S.normals[0]).multiplyScalar(st.x),b.copy(S.binormals[0]).multiplyScalar(st.y),E.copy(y[0]).add(v).add(b),Ot(E.x,E.y,E.z)):Ot(st.x,st.y,0)}for(let xt=1;xt<=h;xt++)for(let st=0;st<j;st++){let Tt=f?nt(N[st],Ht[st],dt):N[st];M?(v.copy(S.normals[xt]).multiplyScalar(Tt.x),b.copy(S.binormals[xt]).multiplyScalar(Tt.y),E.copy(y[xt]).add(v).add(b),Ot(E.x,E.y,E.z)):Ot(Tt.x,Tt.y,u/h*xt)}for(let xt=p-1;xt>=0;xt--){let st=xt/p,Tt=d*Math.cos(st*Math.PI/2),kt=g*Math.sin(st*Math.PI/2)+x;for(let It=0,ue=H.length;It<ue;It++){let Qt=nt(H[It],Q[It],kt);Ot(Qt.x,Qt.y,u+Tt)}for(let It=0,ue=I.length;It<ue;It++){let Qt=I[It];mt=gt[It];for(let ve=0,L=Qt.length;ve<L;ve++){let B=nt(Qt[ve],mt[ve],kt);M?Ot(B.x,B.y+y[h-1].y,y[h-1].x+Tt):Ot(B.x,B.y,u+Tt)}}}St(),At();function St(){let xt=s.length/3;if(f){let st=0,Tt=j*st;for(let kt=0;kt<z;kt++){let It=Yt[kt];ae(It[2]+Tt,It[1]+Tt,It[0]+Tt)}st=h+p*2,Tt=j*st;for(let kt=0;kt<z;kt++){let It=Yt[kt];ae(It[0]+Tt,It[1]+Tt,It[2]+Tt)}}else{for(let st=0;st<z;st++){let Tt=Yt[st];ae(Tt[2],Tt[1],Tt[0])}for(let st=0;st<z;st++){let Tt=Yt[st];ae(Tt[0]+j*h,Tt[1]+j*h,Tt[2]+j*h)}}n.addGroup(xt,s.length/3-xt,0)}function At(){let xt=s.length/3,st=0;vt(H,st),st+=H.length;for(let Tt=0,kt=I.length;Tt<kt;Tt++){let It=I[Tt];vt(It,st),st+=It.length}n.addGroup(xt,s.length/3-xt,1)}function vt(xt,st){let Tt=xt.length;for(;--Tt>=0;){let kt=Tt,It=Tt-1;It<0&&(It=xt.length-1);for(let ue=0,Qt=h+p*2;ue<Qt;ue++){let ve=j*ue,L=j*(ue+1),B=st+kt+ve,w=st+It+ve,q=st+It+L,V=st+kt+L;Wt(B,w,q,V)}}}function Ot(xt,st,Tt){l.push(xt),l.push(st),l.push(Tt)}function ae(xt,st,Tt){jt(xt),jt(st),jt(Tt);let kt=s.length/3,It=_.generateTopUV(n,s,kt-3,kt-2,kt-1);te(It[0]),te(It[1]),te(It[2])}function Wt(xt,st,Tt,kt){jt(xt),jt(st),jt(kt),jt(st),jt(Tt),jt(kt);let It=s.length/3,ue=_.generateSideWallUV(n,s,It-6,It-3,It-2,It-1);te(ue[0]),te(ue[1]),te(ue[3]),te(ue[1]),te(ue[2]),te(ue[3])}function jt(xt){s.push(l[xt*3+0]),s.push(l[xt*3+1]),s.push(l[xt*3+2])}function te(xt){r.push(xt.x),r.push(xt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return kx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new kc[s.type]().fromJSON(s)),new i(n,t.options)}},Hx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new bt(r,o),new bt(a,l),new bt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],x=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new bt(o,1-l),new bt(c,1-u),new bt(f,1-g),new bt(x,1-m)]:[new bt(a,1-l),new bt(h,1-u),new bt(d,1-g),new bt(p,1-m)]}};function kx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var bo=class i extends Bc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Va=class i extends me{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ae(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new R,f=new bt,d=new R,g=new R,x=new R,p=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let _=0;_<=e;_++){let y=n+_*h*s,M=Math.sin(y),S=Math.cos(y);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*M,u.y=t[b].y,u.z=t[b].x*S,o.push(u.x,u.y,u.z),f.x=_/e,f.y=b/(t.length-1),a.push(f.x,f.y);let v=l[3*b+0]*M,E=l[3*b+1],P=l[3*b+0]*S;c.push(v,E,P)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){let M=y+_*t.length,S=M,b=M+t.length,v=M+t.length+1,E=M+1;r.push(S,b,E),r.push(v,E,b)}this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("uv",new Vt(a,2)),this.setAttribute("normal",new Vt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ii=class i extends me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let _=m*f-o;for(let y=0;y<c;y++){let M=y*u-r;g.push(M,-_,0),x.push(0,0,1),p.push(y/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let y=_+c*m,M=_+c*(m+1),S=_+1+c*(m+1),b=_+1+c*m;d.push(y,M,b),d.push(M,S,b)}this.setIndex(d),this.setAttribute("position",new Vt(g,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ei=class i extends me{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new R,g=new bt;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){let m=r+p/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let p=x*(n+1);for(let m=0;m<n;m++){let _=m+p,y=_,M=_+n+1,S=_+n+2,b=_+1;a.push(y,M,b),a.push(M,S,b)}}this.setIndex(a),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Qi=class i extends me{constructor(t=new $n([new bt(0,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Vt(s,3)),this.setAttribute("normal",new Vt(r,3)),this.setAttribute("uv",new Vt(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,g=f.holes;Mi.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){let _=g[p];Mi.isClockWise(_)===!0&&(g[p]=_.reverse())}let x=Mi.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){let _=g[p];d=d.concat(_)}for(let p=0,m=d.length;p<m;p++){let _=d[p];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let p=0,m=x.length;p<m;p++){let _=x[p],y=_[0]+u,M=_[1]+u,S=_[2]+u;n.push(y,M,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Gx(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Gx(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var en=class i extends me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new R,f=new R,d=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let _=[],y=m/n,M=o+y*a,S=t*Math.cos(M),b=Math.sqrt(t*t-S*S),v=0;m===0&&o===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){let P=E/e,N=s+P*r;u.x=-b*Math.cos(N),u.y=S,u.z=b*Math.sin(N),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(P+v,1-y),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let y=h[m][_+1],M=h[m][_],S=h[m+1][_],b=h[m+1][_+1];(m!==0||o>0)&&d.push(y,M,b),(m!==n-1||l<Math.PI)&&d.push(M,S,b)}this.setIndex(d),this.setAttribute("position",new Vt(g,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Jn=class i extends me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new R,d=new R,g=new R;for(let x=0;x<=n;x++){let p=o+x/n*a;for(let m=0;m<=s;m++){let _=m/s*r;d.x=(t+e*Math.cos(p))*Math.cos(_),d.y=(t+e*Math.cos(p))*Math.sin(_),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),g.subVectors(d,f).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=s;p++){let m=(s+1)*x+p-1,_=(s+1)*(x-1)+p-1,y=(s+1)*(x-1)+p,M=(s+1)*x+p;l.push(m,_,M),l.push(_,y,M)}this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Wa=class i extends me{constructor(t=new za(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new R,l=new R,c=new bt,h=new R,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(d,2));function x(){for(let y=0;y<e;y++)p(y);p(r===!1?e:0),_(),m()}function p(y){h=t.getPointAt(y/e,h);let M=o.normals[y],S=o.binormals[y];for(let b=0;b<=s;b++){let v=b/s*Math.PI*2,E=Math.sin(v),P=-Math.cos(v);l.x=P*M.x+E*S.x,l.y=P*M.y+E*S.y,l.z=P*M.z+E*S.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=e;y++)for(let M=1;M<=s;M++){let S=(s+1)*(y-1)+(M-1),b=(s+1)*y+(M-1),v=(s+1)*y+M,E=(s+1)*(y-1)+M;g.push(S,b,E),g.push(b,v,E)}}function _(){for(let y=0;y<=e;y++)for(let M=0;M<=s;M++)c.x=y/e,c.y=M/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new kc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function vr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Hp(s))s.isRenderTargetTexture?(pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Hp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function kn(i){let t={};for(let e=0;e<i.length;e++){let n=vr(i[e]);for(let s in n)t[s]=n[s]}return t}function Hp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Vx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}var bs={clone:vr,merge:kn},Wx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wx,this.fragmentShader=Xx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vr(t.uniforms),this.uniformsGroups=Vx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new le().setHex(s.value);break;case"v2":this.uniforms[n].value=new bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new R().fromArray(s.value);break;case"v4":this.uniforms[n].value=new tn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new _e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new fe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Eo=class extends an{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ut=class extends bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dl,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Xa=class extends bi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dl,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=rh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Vc=class extends bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=m0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wc=class extends bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ro(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function gc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Gs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xc=class extends Gs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mf,endingEnd:mf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case gf:r=t,a=2*e-n;break;case xf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case gf:o=t,l=2*n-e;break;case xf:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,_=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*p+(1.5+d)*x+.5*g,M=d*p-d*x;for(let S=0;S!==a;++S)r[S]=m*o[h+S]+_*o[c+S]+y*o[l+S]+M*o[u+S];return r}},qc=class extends Gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Yc=class extends Gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zc=class extends Gs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),x=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*x+o[l+p]*g;return r}let f=a*2,d=t-1;for(let g=0;g!==a;++g){let x=o[c+g],p=o[l+g],m=d*f+g*2,_=u[m],y=u[m+1],M=t*f+g*2,S=h[M],b=h[M+1],v=Yx(n,e,_,S,s);r[g]=D0(v,x,y,b,p)}return r}};function D0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function qx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Yx(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=D0(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=qx(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var fi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ro(e,this.TimeBufferType),this.values=ro(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ro(t.times,Array),values:ro(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),gc(t.settings)&&(n.settings={inTangents:ro(t.settings.inTangents,Array),outTangents:ro(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Yc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Zc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case va:e=this.InterpolantFactoryMethodDiscrete;break;case Cc:e=this.InterpolantFactoryMethodLinear;break;case _c:e=this.InterpolantFactoryMethodSmooth;break;case pf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return pe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return va;case this.InterpolantFactoryMethodLinear:return Cc;case this.InterpolantFactoryMethodSmooth:return _c;case this.InterpolantFactoryMethodBezier:return pf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;gc(this.settings)&&(kp(this.settings.inTangents,t),kp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;gc(this.settings)&&(Gp(this.settings.inTangents,t),Gp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(xe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(xe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){xe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){xe("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Ug(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){xe("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_c,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,gc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function kp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Gp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=Cc;var Vs=class extends fi{constructor(t,e,n){super(t,e,n)}};Vs.prototype.ValueTypeName="bool";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=va;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var $c=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}};$c.prototype.ValueTypeName="color";var Jc=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}};Jc.prototype.ValueTypeName="number";var Kc=class extends Gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ke.slerpFlat(r,0,o,c-a,o,c,l);return r}},qa=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Kc(this.times,this.values,this.getValueSize(),t)}};qa.prototype.ValueTypeName="quaternion";qa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ws=class extends fi{constructor(t,e,n){super(t,e,n)}};Ws.prototype.ValueTypeName="string";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=va;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Qc=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}};Qc.prototype.ValueTypeName="vector";var jc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},N0=new jc,th=class{constructor(t){this.manager=t!==void 0?t:N0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};th.DEFAULT_MATERIAL_NAME="__DEFAULT";var pr=class extends Xe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new le(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ya=class extends pr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},df=new fe,Vp=new R,Wp=new R,Za=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hs,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Vp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vp),Wp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){df.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(df,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ho||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(df)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},xc=new R,yc=new Ke,Yi=new R,$a=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(xc,yc,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xc,yc,Yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(xc,yc,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xc,yc,Yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Os=new R,Xp=new bt,qp=new bt,Hn=class extends $a{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fo*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Os.x,Os.y).multiplyScalar(-t/Os.z),Os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Os.x,Os.y).multiplyScalar(-t/Os.z)}getViewSize(t,e){return this.getViewBounds(t,Xp,qp),e.subVectors(qp,Xp)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ga*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Sf=class extends Za{constructor(){super(new Hn(90,1,.5,500)),this.isPointLightShadow=!0}},Ni=class extends pr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Sf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},mr=class extends $a{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bf=class extends Za{constructor(){super(new mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},To=class extends pr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new bf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Ja=class extends pr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var oo=-90,ao=1,wo=class extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Hn(oo,ao,t,e);s.layers=this.layers,this.add(s);let r=new Hn(oo,ao,t,e);r.layers=this.layers,this.add(r);let o=new Hn(oo,ao,t,e);o.layers=this.layers,this.add(o);let a=new Hn(oo,ao,t,e);a.layers=this.layers,this.add(a);let l=new Hn(oo,ao,t,e);l.layers=this.layers,this.add(l);let c=new Hn(oo,ao,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ho)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},eh=class extends Hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ka=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Zx.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Zx(){this._document.hidden===!1&&this.reset()}var Zf="\\[\\]\\.:\\/",$x=new RegExp("["+Zf+"]","g"),$f="[^"+Zf+"]",Jx="[^"+Zf.replace("\\.","")+"]",Kx=/((?:WC+[\/:])*)/.source.replace("WC",$f),Qx=/(WCOD+)?/.source.replace("WCOD",Jx),jx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$f),t1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$f),e1=new RegExp("^"+Kx+Qx+jx+t1+"$"),n1=["material","materials","bones","map"],Ef=class{constructor(t,e,n){let s=n||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($x,"")}static parseTrackName(t){let e=e1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);n1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;xe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=Ef;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pS=new Float32Array(1);var ed=class ed{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};ed.prototype.isMatrix2=!0;var Tf=ed;function Jf(i,t,e,n){let s=i1(n);switch(e){case Uf:return i*t;case fh:return i*t/s.components*s.byteLength;case dh:return i*t/s.components*s.byteLength;case qs:return i*t*2/s.components*s.byteLength;case ph:return i*t*2/s.components*s.byteLength;case Ff:return i*t*3/s.components*s.byteLength;case Fi:return i*t*4/s.components*s.byteLength;case mh:return i*t*4/s.components*s.byteLength;case al:case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cl:case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xh:case _h:return Math.max(i,16)*Math.max(t,8)/4;case gh:case yh:return Math.max(i,8)*Math.max(t,8)/2;case vh:case Mh:case bh:case Eh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sh:case ul:case Th:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ah:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ch:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ih:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ph:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Lh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Dh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Nh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Uh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Oh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case zh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Hh:case kh:case Gh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Vh:case Wh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fl:case Xh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function i1(i){switch(i){case si:case Pf:return{byteLength:1,components:1};case Io:case Lf:case Nn:return{byteLength:2,components:1};case hh:case uh:return{byteLength:2,components:4};case Ui:case ch:case Ti:return{byteLength:4,components:1};case Df:case Nf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function nm(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function l1(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var c1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h1=`#ifdef USE_ALPHAHASH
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
#endif`,u1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,f1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,p1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,m1=`#ifdef USE_AOMAP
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
#endif`,g1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x1=`#ifdef USE_BATCHING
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
#endif`,y1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,v1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,S1=`#ifdef USE_IRIDESCENCE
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
#endif`,b1=`#ifdef USE_BUMPMAP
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
#endif`,E1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,T1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,w1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,C1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,I1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,P1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,L1=`#define PI 3.141592653589793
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
} // validated`,D1=`vec3 transformedNormal = objectNormal;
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
#endif`,N1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,U1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O1="gl_FragColor = linearToOutputTexel( gl_FragColor );",z1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H1=`#ifdef USE_ENVMAP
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
#endif`,k1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,G1=`#ifdef USE_ENVMAP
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
#endif`,V1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W1=`#ifdef USE_ENVMAP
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
#endif`,X1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$1=`#ifdef USE_GRADIENTMAP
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
}`,J1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ty=`#ifdef USE_ENVMAP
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
#endif`,ey=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ry=`PhysicalMaterial material;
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
#endif`,oy=`uniform sampler2D dfgLUT;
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
}`,ay=`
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
#endif`,ly=`#if defined( RE_IndirectDiffuse )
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
#endif`,cy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,uy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,py=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,my=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yy=`#if defined( USE_POINTS_UV )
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
#endif`,_y=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,My=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sy=`#if defined( USE_MORPHCOLORS )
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
#endif`,by=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ey=`#ifdef USE_MORPHTARGETS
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
#endif`,Ty=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ry=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ay=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Py=`#ifdef USE_NORMALMAP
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
#endif`,Ly=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ny=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,By=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Oy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ky=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yy=`float getShadowMask() {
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
}`,Zy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$y=`#ifdef USE_SKINNING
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
#endif`,Jy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ky=`#ifdef USE_SKINNING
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
#endif`,Qy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n_=`#ifdef USE_TRANSMISSION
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
#endif`,i_=`#ifdef USE_TRANSMISSION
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
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,l_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c_=`uniform sampler2D t2D;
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
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u_=`uniform float backgroundBlurriness;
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
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p_=`#include <common>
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
}`,m_=`#if DEPTH_PACKING == 3200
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
}`,g_=`#define DISTANCE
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
}`,x_=`#define DISTANCE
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
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,__=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v_=`uniform float scale;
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
}`,M_=`uniform vec3 diffuse;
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
}`,S_=`#include <common>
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
}`,b_=`uniform vec3 diffuse;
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
}`,E_=`#define LAMBERT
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
}`,T_=`#define LAMBERT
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
}`,w_=`#define MATCAP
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
}`,R_=`#define MATCAP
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
}`,A_=`#define NORMAL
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
}`,C_=`#define NORMAL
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
}`,I_=`#define PHONG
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
}`,P_=`#define PHONG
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
}`,L_=`#define STANDARD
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
}`,D_=`#define STANDARD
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
}`,N_=`#define TOON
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
}`,U_=`#define TOON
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
}`,F_=`uniform float size;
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
}`,B_=`uniform vec3 diffuse;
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
}`,O_=`#include <common>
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
}`,z_=`uniform vec3 color;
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
}`,H_=`uniform float rotation;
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
}`,k_=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:c1,alphahash_pars_fragment:h1,alphamap_fragment:u1,alphamap_pars_fragment:f1,alphatest_fragment:d1,alphatest_pars_fragment:p1,aomap_fragment:m1,aomap_pars_fragment:g1,batching_pars_vertex:x1,batching_vertex:y1,begin_vertex:_1,beginnormal_vertex:v1,bsdfs:M1,iridescence_fragment:S1,bumpmap_pars_fragment:b1,clipping_planes_fragment:E1,clipping_planes_pars_fragment:T1,clipping_planes_pars_vertex:w1,clipping_planes_vertex:R1,color_fragment:A1,color_pars_fragment:C1,color_pars_vertex:I1,color_vertex:P1,common:L1,defaultnormal_vertex:D1,displacementmap_pars_vertex:N1,displacementmap_vertex:U1,emissivemap_fragment:F1,emissivemap_pars_fragment:B1,colorspace_fragment:O1,colorspace_pars_fragment:z1,envmap_fragment:H1,envmap_common_pars_fragment:k1,envmap_pars_fragment:G1,envmap_pars_vertex:V1,envmap_physical_pars_fragment:ty,envmap_vertex:W1,fog_vertex:X1,fog_pars_vertex:q1,fog_fragment:Y1,fog_pars_fragment:Z1,gradientmap_pars_fragment:$1,lightmap_pars_fragment:J1,lights_lambert_fragment:K1,lights_lambert_pars_fragment:Q1,lights_pars_begin:j1,lights_toon_fragment:ey,lights_toon_pars_fragment:ny,lights_phong_fragment:iy,lights_phong_pars_fragment:sy,lights_physical_fragment:ry,lights_physical_pars_fragment:oy,lights_fragment_begin:ay,lights_fragment_maps:ly,lights_fragment_end:cy,lightprobes_pars_fragment:hy,logdepthbuf_fragment:uy,logdepthbuf_pars_fragment:fy,logdepthbuf_pars_vertex:dy,logdepthbuf_vertex:py,map_fragment:my,map_pars_fragment:gy,map_particle_fragment:xy,map_particle_pars_fragment:yy,metalnessmap_fragment:_y,metalnessmap_pars_fragment:vy,morphinstance_vertex:My,morphcolor_vertex:Sy,morphnormal_vertex:by,morphtarget_pars_vertex:Ey,morphtarget_vertex:Ty,normal_fragment_begin:wy,normal_fragment_maps:Ry,normal_pars_fragment:Ay,normal_pars_vertex:Cy,normal_vertex:Iy,normalmap_pars_fragment:Py,clearcoat_normal_fragment_begin:Ly,clearcoat_normal_fragment_maps:Dy,clearcoat_pars_fragment:Ny,iridescence_pars_fragment:Uy,opaque_fragment:Fy,packing:By,premultiplied_alpha_fragment:Oy,project_vertex:zy,dithering_fragment:Hy,dithering_pars_fragment:ky,roughnessmap_fragment:Gy,roughnessmap_pars_fragment:Vy,shadowmap_pars_fragment:Wy,shadowmap_pars_vertex:Xy,shadowmap_vertex:qy,shadowmask_pars_fragment:Yy,skinbase_vertex:Zy,skinning_pars_vertex:$y,skinning_vertex:Jy,skinnormal_vertex:Ky,specularmap_fragment:Qy,specularmap_pars_fragment:jy,tonemapping_fragment:t_,tonemapping_pars_fragment:e_,transmission_fragment:n_,transmission_pars_fragment:i_,uv_pars_fragment:s_,uv_pars_vertex:r_,uv_vertex:o_,worldpos_vertex:a_,background_vert:l_,background_frag:c_,backgroundCube_vert:h_,backgroundCube_frag:u_,cube_vert:f_,cube_frag:d_,depth_vert:p_,depth_frag:m_,distance_vert:g_,distance_frag:x_,equirect_vert:y_,equirect_frag:__,linedashed_vert:v_,linedashed_frag:M_,meshbasic_vert:S_,meshbasic_frag:b_,meshlambert_vert:E_,meshlambert_frag:T_,meshmatcap_vert:w_,meshmatcap_frag:R_,meshnormal_vert:A_,meshnormal_frag:C_,meshphong_vert:I_,meshphong_frag:P_,meshphysical_vert:L_,meshphysical_frag:D_,meshtoon_vert:N_,meshtoon_frag:U_,points_vert:F_,points_frag:B_,shadow_vert:O_,shadow_frag:z_,sprite_vert:H_,sprite_frag:k_},Zt={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},es={basic:{uniforms:kn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:kn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new le(0)},envMapIntensity:{value:1}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:kn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:kn([Zt.common,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.roughnessmap,Zt.metalnessmap,Zt.fog,Zt.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:kn([Zt.common,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.gradientmap,Zt.fog,Zt.lights,{emissive:{value:new le(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:kn([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:kn([Zt.points,Zt.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:kn([Zt.common,Zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:kn([Zt.common,Zt.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:kn([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:kn([Zt.sprite,Zt.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distance:{uniforms:kn([Zt.common,Zt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distance_vert,fragmentShader:we.distance_frag},shadow:{uniforms:kn([Zt.lights,Zt.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};es.physical={uniforms:kn([es.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};var Yh={r:0,b:0,g:0},G_=new fe,im=new _e;im.set(-1,0,0,0,1,0,0,0,1);function V_(i,t,e,n,s,r){let o=new le(0),a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){let M=_.backgroundBlurriness>0;y=t.get(y,M)}return y}function g(_){let y=!1,M=d(_);M===null?p(o,a):M&&M.isColor&&(p(M,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,y){let M=d(y);M&&M.isCubeTexture?(c===void 0&&(c=new Nt(new Te(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:vr(es.backgroundCube.uniforms),vertexShader:es.backgroundCube.vertexShader,fragmentShader:es.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,b,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(G_.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(im),c.material.toneMapped=Ce.getTransfer(M.colorSpace)!==Ue,(h!==M||u!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Nt(new ii(2,2),new an({name:"BackgroundMaterial",uniforms:vr(es.background.uniforms),vertexShader:es.background.vertexShader,fragmentShader:es.background.fragmentShader,side:Xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ce.getTransfer(M.colorSpace)!==Ue,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,y){_.getRGB(Yh,Yf(i)),e.buffers.color.setClear(Yh.r,Yh.g,Yh.b,y,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),a=y,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,p(o,a)},render:g,addToRenderList:x,dispose:m}}function W_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(I,k,K,F,H){let nt=!1,j=u(I,F,K,k);r!==j&&(r=j,c(r.object)),nt=d(I,F,K,H),nt&&g(I,F,K,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(nt||o)&&(o=!1,M(I,k,K,F),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,k,K,F){let H=F.wireframe===!0,nt=n[k.id];nt===void 0&&(nt={},n[k.id]=nt);let j=I.isInstancedMesh===!0?I.id:0,pt=nt[j];pt===void 0&&(pt={},nt[j]=pt);let Q=pt[K.id];Q===void 0&&(Q={},pt[K.id]=Q);let gt=Q[H];return gt===void 0&&(gt=f(l()),Q[H]=gt),gt}function f(I){let k=[],K=[],F=[];for(let H=0;H<e;H++)k[H]=0,K[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:K,attributeDivisors:F,object:I,attributes:{},index:null}}function d(I,k,K,F){let H=r.attributes,nt=k.attributes,j=0,pt=K.getAttributes();for(let Q in pt)if(pt[Q].location>=0){let mt=H[Q],Ht=nt[Q];if(Ht===void 0&&(Q==="instanceMatrix"&&I.instanceMatrix&&(Ht=I.instanceMatrix),Q==="instanceColor"&&I.instanceColor&&(Ht=I.instanceColor)),mt===void 0||mt.attribute!==Ht||Ht&&mt.data!==Ht.data)return!0;j++}return r.attributesNum!==j||r.index!==F}function g(I,k,K,F){let H={},nt=k.attributes,j=0,pt=K.getAttributes();for(let Q in pt)if(pt[Q].location>=0){let mt=nt[Q];mt===void 0&&(Q==="instanceMatrix"&&I.instanceMatrix&&(mt=I.instanceMatrix),Q==="instanceColor"&&I.instanceColor&&(mt=I.instanceColor));let Ht={};Ht.attribute=mt,mt&&mt.data&&(Ht.data=mt.data),H[Q]=Ht,j++}r.attributes=H,r.attributesNum=j,r.index=F}function x(){let I=r.newAttributes;for(let k=0,K=I.length;k<K;k++)I[k]=0}function p(I){m(I,0)}function m(I,k){let K=r.newAttributes,F=r.enabledAttributes,H=r.attributeDivisors;K[I]=1,F[I]===0&&(i.enableVertexAttribArray(I),F[I]=1),H[I]!==k&&(i.vertexAttribDivisor(I,k),H[I]=k)}function _(){let I=r.newAttributes,k=r.enabledAttributes;for(let K=0,F=k.length;K<F;K++)k[K]!==I[K]&&(i.disableVertexAttribArray(K),k[K]=0)}function y(I,k,K,F,H,nt,j){j===!0?i.vertexAttribIPointer(I,k,K,H,nt):i.vertexAttribPointer(I,k,K,F,H,nt)}function M(I,k,K,F){x();let H=F.attributes,nt=K.getAttributes(),j=k.defaultAttributeValues;for(let pt in nt){let Q=nt[pt];if(Q.location>=0){let gt=H[pt];if(gt===void 0&&(pt==="instanceMatrix"&&I.instanceMatrix&&(gt=I.instanceMatrix),pt==="instanceColor"&&I.instanceColor&&(gt=I.instanceColor)),gt!==void 0){let mt=gt.normalized,Ht=gt.itemSize,Yt=t.get(gt);if(Yt===void 0)continue;let z=Yt.buffer,dt=Yt.type,St=Yt.bytesPerElement,At=dt===i.INT||dt===i.UNSIGNED_INT||gt.gpuType===ch;if(gt.isInterleavedBufferAttribute){let vt=gt.data,Ot=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,ae=gt.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Wt=0;Wt<Q.locationSize;Wt++)m(Q.location+Wt,vt.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Wt=0;Wt<Q.locationSize;Wt++)p(Q.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,z);for(let Wt=0;Wt<Q.locationSize;Wt++)y(Q.location+Wt,Ht/Q.locationSize,dt,mt,Ot*St,(ae+Ht/Q.locationSize*Wt)*St,At)}else{if(gt.isInstancedBufferAttribute){for(let vt=0;vt<Q.locationSize;vt++)m(Q.location+vt,gt.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let vt=0;vt<Q.locationSize;vt++)p(Q.location+vt);i.bindBuffer(i.ARRAY_BUFFER,z);for(let vt=0;vt<Q.locationSize;vt++)y(Q.location+vt,Ht/Q.locationSize,dt,mt,Ht*St,Ht/Q.locationSize*vt*St,At)}}else if(j!==void 0){let mt=j[pt];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv(Q.location,mt);break;case 3:i.vertexAttrib3fv(Q.location,mt);break;case 4:i.vertexAttrib4fv(Q.location,mt);break;default:i.vertexAttrib1fv(Q.location,mt)}}}}_()}function S(){P();for(let I in n){let k=n[I];for(let K in k){let F=k[K];for(let H in F){let nt=F[H];for(let j in nt)h(nt[j].object),delete nt[j];delete F[H]}}delete n[I]}}function b(I){if(n[I.id]===void 0)return;let k=n[I.id];for(let K in k){let F=k[K];for(let H in F){let nt=F[H];for(let j in nt)h(nt[j].object),delete nt[j];delete F[H]}}delete n[I.id]}function v(I){for(let k in n){let K=n[k];for(let F in K){let H=K[F];if(H[I.id]===void 0)continue;let nt=H[I.id];for(let j in nt)h(nt[j].object),delete nt[j];delete H[I.id]}}}function E(I){for(let k in n){let K=n[k],F=I.isInstancedMesh===!0?I.id:0,H=K[F];if(H!==void 0){for(let nt in H){let j=H[nt];for(let pt in j)h(j[pt].object),delete j[pt];delete H[nt]}delete K[F],Object.keys(K).length===0&&delete n[k]}}}function P(){N(),o=!0,r!==s&&(r=s,c(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:N,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function X_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function q_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Fi&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let E=v===Nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==si&&v!==Ti&&!E&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(pe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,maxSamples:S,samples:b}}function Y_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ci,a=new _e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let _=r?0:n,y=_*4,M=m.clippingState||null;l.value=M,M=h(g,f,y,d);for(let S=0;S!==y;++S)M[S]=e[S];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,M=d;y!==x;++y,M+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var gl=class extends vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Da(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Te(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:ys});r.uniforms.tEquirect.value=e;let o=new Nt(s,r),a=e.minFilter;return e.minFilter===_s&&(e.minFilter=Yn),new wo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},U0=256,Z_=3,$_=20,sm=256,rm=16,J_=3,K_=new R,Q_=new le,Lo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new wo(1,10,null),this._boxMesh=new Nt(new Te(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=K_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Q_));let p=new wo(n,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=O0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=B0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(U0,Vf(t))}_fromTexture(t,e){t.mapping===yr||t.mapping===Co?this._setSize(t.image.length===0?U0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=F0(t,!1,!1),n=Math.log2(t)-Z_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=F0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===yr||t.mapping===Co?(this._cubemapMaterial===null&&(this._cubemapMaterial=O0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=B0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=j_(),this._integrationMaterial=tv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/rm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-J_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(sm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ev());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function F0(i,t,e){return new gl(i,{minFilter:_s,generateMipmaps:t,type:Nn,colorSpace:Ma,depthBuffer:e})}function xl(i,t,e){return new an({name:i,uniforms:t,vertexShader:we.cube_vert,fragmentShader:e,side:Mn,blending:ys,depthTest:!1,depthWrite:!1})}function j_(){return xl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sm}u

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
	`)}function tv(){return xl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rm}},`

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
	`)}function ev(){return xl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$_}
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
	`)}function B0(){return xl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function O0(){return xl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function nv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===oh||d===ah)if(t.has(f)){let g=t.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let x=new gl(g.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===oh||d===ah,x=d===yr||d===Co;if(g||x){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Lo(i)),p=g?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let _=f.image;return g&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new Lo(i)),p=g?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,d){return d===oh?f.mapping=yr:d===ah&&(f.mapping=Co),f}function l(f){let d=0,g=6;for(let x=0;x<g;x++)f[x]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function iv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ma("WebGLRenderer: "+n+" extension not supported."),s}}}function sv(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function u(g){let x=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let _=x!==null?x.array.length:p.array.length/3-1,y=p.count>=65535?Aa:Ra,M=new y(Math.ceil(_/3)*6,1),S=M.array;if(x!==null){let v=x.array;m=x.version;for(let E=0,P=0;E<_;E+=3){let N=v[E+0],I=v[E+1],k=v[E+2];S[P++]=N,S[P++]=I,S[P++]=I,S[P++]=k,S[P++]=k,S[P++]=N}}else{m=p.version;for(let v=0,E=0;v<_;v+=3){let P=v+0,N=v+1,I=v+2;S[E++]=P,S[E++]=N,S[E++]=N,S[E++]=I,S[E++]=I,S[E++]=P}}M.version=m;let b=r.get(g);b&&t.remove(b),r.set(g,M)}function f(g){let x=r.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function rv(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let p=0;p<d;p++)x+=f[p];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ov(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:xe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function av(i,t,e){let n=new WeakMap,s=new tn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let P=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let M=a.attributes.position.count*y,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*S*4*u),v=new Ta(b,M,S,u);v.type=Ti,v.needsUpdate=!0;let E=y*4;for(let N=0;N<u;N++){let I=p[N],k=m[N],K=_[N],F=M*S*4*N;for(let H=0;H<I.count;H++){let nt=H*E;d===!0&&(s.fromBufferAttribute(I,H),b[F+nt+0]=s.x,b[F+nt+1]=s.y,b[F+nt+2]=s.z,b[F+nt+3]=0),g===!0&&(s.fromBufferAttribute(k,H),b[F+nt+4]=s.x,b[F+nt+5]=s.y,b[F+nt+6]=s.z,b[F+nt+7]=0),x===!0&&(s.fromBufferAttribute(K,H),b[F+nt+8]=s.x,b[F+nt+9]=s.y,b[F+nt+10]=s.z,b[F+nt+11]=K.itemSize===4?s.w:1)}}f={count:u,texture:v,size:new bt(M,S)},n.set(a,f),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function lv(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var cv={[tl]:"LINEAR_TONE_MAPPING",[el]:"REINHARD_TONE_MAPPING",[nl]:"CINEON_TONE_MAPPING",[xr]:"ACES_FILMIC_TONE_MAPPING",[sl]:"AGX_TONE_MAPPING",[rl]:"NEUTRAL_TONE_MAPPING",[il]:"CUSTOM_TONE_MAPPING"};function hv(i,t,e,n,s,r){let o=new vn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new me;h.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Vt([0,2,0,0,2,0],2));let u=new Eo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Nt(h,u),d=new mr(-1,1,1,-1,0,1),g=null,x=null,p=!1,m,_=null,y=[],M=!1;this.setSize=function(S,b){o.setSize(S,b),a!==null&&a.setSize(S,b),l!==null&&l.setSize(S,b);for(let v=0;v<y.length;v++){let E=y[v];E.setSize&&E.setSize(S,b)}},this.setEffects=function(S){y=S,M=y.length>0&&y[0].isRenderPass===!0;let b=o.width,v=o.height;y.length>0&&a===null&&(a=new vn(b,v,{type:Nn,depthBuffer:!1,stencilBuffer:!1}),l=new vn(b,v,{type:Nn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&y.some(P=>P.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new gs(b,v),r===!0&&(c.format=vs,c.type=_r)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let P=0;P<y.length;P++){let N=y[P];N.setSize&&N.setSize(b,v),E&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(S,b){if(p||S.toneMapping===ji&&y.length===0)return!1;if(_=b,b!==null){let v=b.width,E=b.height;(o.width!==v||o.height!==E)&&this.setSize(v,E)}return M===!1&&S.setRenderTarget(o),m=S.toneMapping,S.toneMapping=ji,!0},this.hasRenderPass=function(){return M},this.end=function(S,b){S.toneMapping=m,p=!0;let v=o,E=a;for(let P=0;P<y.length;P++){let N=y[P];N.enabled!==!1&&(N.render(S,E,v,b),N.needsSwap!==!1&&(v=E,E=E===a?l:a))}if(g!==S.outputColorSpace||x!==S.toneMapping){g=S.outputColorSpace,x=S.toneMapping,u.defines={},Ce.getTransfer(g)===Ue&&(u.defines.SRGB_TRANSFER="");let P=cv[x];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,S.setRenderTarget(_),S.render(f,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var om=new Zn,am=new gs(1,1),lm=new Na(1),cm=new Ta,hm=new Lc,um=new Da,z0=[],H0=[],k0=new Float32Array(16),G0=new Float32Array(9),V0=new Float32Array(4);function Do(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=z0[s];if(r===void 0&&(r=new Float32Array(s),z0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function bn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Jh(i,t){let e=H0[t];e===void 0&&(e=new Int32Array(t),H0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function uv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2fv(this.addr,t),bn(e,t)}}function dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Sn(e,t))return;i.uniform3fv(this.addr,t),bn(e,t)}}function pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4fv(this.addr,t),bn(e,t)}}function mv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),bn(e,t)}else{if(Sn(e,n))return;V0.set(n),i.uniformMatrix2fv(this.addr,!1,V0),bn(e,n)}}function gv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),bn(e,t)}else{if(Sn(e,n))return;G0.set(n),i.uniformMatrix3fv(this.addr,!1,G0),bn(e,n)}}function xv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),bn(e,t)}else{if(Sn(e,n))return;k0.set(n),i.uniformMatrix4fv(this.addr,!1,k0),bn(e,n)}}function yv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function _v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2iv(this.addr,t),bn(e,t)}}function vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;i.uniform3iv(this.addr,t),bn(e,t)}}function Mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4iv(this.addr,t),bn(e,t)}}function Sv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2uiv(this.addr,t),bn(e,t)}}function Ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;i.uniform3uiv(this.addr,t),bn(e,t)}}function Tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4uiv(this.addr,t),bn(e,t)}}function Kh(i){return i.version===0&&(i.compareFunction=zf,i.needsUpdate=!0),i}function wv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Kh(am):r=om,e.setTexture2D(t||r,s)}function Rv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||hm,s)}function Av(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Kh(lm):r=um,e.setTextureCube(t||r,s)}function Cv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||cm,s)}function Iv(i){switch(i){case 5126:return uv;case 35664:return fv;case 35665:return dv;case 35666:return pv;case 35674:return mv;case 35675:return gv;case 35676:return xv;case 5124:case 35670:return yv;case 35667:case 35671:return _v;case 35668:case 35672:return vv;case 35669:case 35673:return Mv;case 5125:return Sv;case 36294:return bv;case 36295:return Ev;case 36296:return Tv;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return Rv;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return Cv}}function Pv(i,t){i.uniform1fv(this.addr,t)}function Lv(i,t){let e=Do(t,this.size,2);i.uniform2fv(this.addr,e)}function Dv(i,t){let e=Do(t,this.size,3);i.uniform3fv(this.addr,e)}function Nv(i,t){let e=Do(t,this.size,4);i.uniform4fv(this.addr,e)}function Uv(i,t){let e=Do(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Fv(i,t){let e=Do(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Bv(i,t){let e=Do(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ov(i,t){i.uniform1iv(this.addr,t)}function zv(i,t){i.uniform2iv(this.addr,t)}function Hv(i,t){i.uniform3iv(this.addr,t)}function kv(i,t){i.uniform4iv(this.addr,t)}function Gv(i,t){i.uniform1uiv(this.addr,t)}function Vv(i,t){i.uniform2uiv(this.addr,t)}function Wv(i,t){i.uniform3uiv(this.addr,t)}function Xv(i,t){i.uniform4uiv(this.addr,t)}function qv(i,t,e){let n=this.cache,s=t.length,r=Jh(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Kh(am):o=om;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Yv(i,t,e){let n=this.cache,s=t.length,r=Jh(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||hm,r[o])}function Zv(i,t,e){let n=this.cache,s=t.length,r=Jh(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Kh(lm):o=um;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function $v(i,t,e){let n=this.cache,s=t.length,r=Jh(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||cm,r[o])}function Jv(i){switch(i){case 5126:return Pv;case 35664:return Lv;case 35665:return Dv;case 35666:return Nv;case 35674:return Uv;case 35675:return Fv;case 35676:return Bv;case 5124:case 35670:return Ov;case 35667:case 35671:return zv;case 35668:case 35672:return Hv;case 35669:case 35673:return kv;case 5125:return Gv;case 36294:return Vv;case 36295:return Wv;case 36296:return Xv;case 35678:case 36198:case 36298:case 36306:case 35682:return qv;case 35679:case 36299:case 36307:return Yv;case 35680:case 36300:case 36308:case 36293:return Zv;case 36289:case 36303:case 36311:case 36292:return $v}}var sd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Iv(e.type)}},rd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jv(e.type)}},od=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},nd=/(\w+)(\])?(\[|\.)?/g;function W0(i,t){i.seq.push(t),i.map[t.id]=t}function Kv(i,t,e){let n=i.name,s=n.length;for(nd.lastIndex=0;;){let r=nd.exec(n),o=nd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){W0(e,c===void 0?new sd(a,i,t):new rd(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new od(a),W0(e,u)),e=u}}}var Po=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Kv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function X0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Qv=37297,jv=0;function tM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var q0=new _e;function eM(i){Ce._getMatrix(q0,Ce.workingColorSpace,i);let t=`mat3( ${q0.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(i)){case Sa:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return pe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Y0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+tM(i.getShaderSource(t),a)}else return r}function nM(i,t){let e=eM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var iM={[tl]:"Linear",[el]:"Reinhard",[nl]:"Cineon",[xr]:"ACESFilmic",[sl]:"AgX",[rl]:"Neutral",[il]:"Custom"};function sM(i,t){let e=iM[t];return e===void 0?(pe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zh=new R;function rM(){Ce.getLuminanceCoefficients(Zh);let i=Zh.x.toFixed(4),t=Zh.y.toFixed(4),e=Zh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ml).join(`
`)}function aM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function lM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ml(i){return i!==""}function Z0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cM=/^[ \t]*#include +<([\w\d./]+)>/gm;function ad(i){return i.replace(cM,hM)}function hM(i,t){let e=we[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ad(e)}var uM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function J0(i){return i.replace(uM,fM)}function fM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function K0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var dM={[Qa]:"SHADOWMAP_TYPE_PCF",[Ro]:"SHADOWMAP_TYPE_VSM"};function pM(i){return dM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mM={[Co]:"ENVMAP_MODE_REFRACTION"};function gM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":mM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xM={[rh]:"ENVMAP_BLENDING_MULTIPLY",[f0]:"ENVMAP_BLENDING_MIX",[d0]:"ENVMAP_BLENDING_ADD"};function yM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":xM[i.combine]||"ENVMAP_BLENDING_NONE"}function _M(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=pM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=gM(e),u=yM(e),f=oM(e),d=aM(r),g=s.createProgram(),x,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ml).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ml).join(`
`),p.length>0&&(p+=`
`)):(x=[K0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ml).join(`
`),p=[K0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ji?"#define TONE_MAPPING":"",e.toneMapping!==ji?we.tonemapping_pars_fragment:"",e.toneMapping!==ji?sM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,nM("linearToOutputTexel",e.outputColorSpace),rM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ml).join(`
`)),o=ad(o),o=Z0(o,e),o=$0(o,e),a=ad(a),a=Z0(a,e),a=$0(a,e),o=J0(o),a=J0(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===kf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=m+x+o,y=m+p+a,M=X0(s,s.VERTEX_SHADER,_),S=X0(s,s.FRAGMENT_SHADER,y);s.attachShader(g,M),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(N){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",k=s.getShaderInfoLog(M)||"",K=s.getShaderInfoLog(S)||"",F=I.trim(),H=k.trim(),nt=K.trim(),j=!0,pt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,S);else{let Q=Y0(s,M,"vertex"),gt=Y0(s,S,"fragment");xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+F+`
`+Q+`
`+gt)}else F!==""?pe("WebGLProgram: Program Info Log:",F):(H===""||nt==="")&&(pt=!1);pt&&(N.diagnostics={runnable:j,programLog:F,vertexShader:{log:H,prefix:x},fragmentShader:{log:nt,prefix:p}})}s.deleteShader(M),s.deleteShader(S),v=new Po(s,g),E=lM(s,g)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,Qv)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=S,this}var vM=0,ld=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new cd(t),e.set(t,n)),n}},cd=class{constructor(t){this.id=vM++,this.code=t,this.usedTimes=0}};function MM(i){return i===qs||i===ul||i===fl}function SM(i,t,e,n,s,r){let o=new wa,a=new ld,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,E,P,N,I,k){let K=N.fog,F=I.geometry,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?N.environment:null,nt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,j=t.get(v.envMap||H,nt),pt=f[v.type],Q=n.precision;v.precision!==null&&(Q=n.getMaxPrecision(v.precision),Q!==v.precision&&pe("WebGLProgram.getParameters:",v.precision,"not supported, using",Q,"instead."));let gt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,mt=gt!==void 0?gt.length:0,Ht=0;F.morphAttributes.position!==void 0&&(Ht=1),F.morphAttributes.normal!==void 0&&(Ht=2),F.morphAttributes.color!==void 0&&(Ht=3);let Yt,z,dt,St;if(pt){let zt=es[pt];Yt=zt.vertexShader,z=zt.fragmentShader}else{Yt=v.vertexShader,z=v.fragmentShader;let zt=a.getVertexShaderStage(v),ce=a.getFragmentShaderStage(v);a.update(v,zt,ce),dt=zt.id,St=ce.id}let At=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),Ot=I.isInstancedMesh===!0,ae=I.isBatchedMesh===!0,Wt=!!v.map,jt=!!v.matcap,te=!!j,xt=te&&j.isPMREMTexture===!0,st=!!v.aoMap,Tt=!!v.lightMap,kt=!!v.bumpMap&&v.wireframe===!1,It=!!v.normalMap,ue=!!v.displacementMap,Qt=!!v.emissiveMap,ve=!!v.metalnessMap,L=!!v.roughnessMap,B=v.anisotropy>0,w=v.clearcoat>0,q=v.diffuseRoughness>0,V=v.dispersion>0,W=v.retroreflectivity>0,U=v.iridescence>0,lt=v.sheen>0,$=v.transmission>0,J=B&&!!v.anisotropyMap,A=w&&!!v.clearcoatMap,T=w&&!!v.clearcoatNormalMap,X=w&&!!v.clearcoatRoughnessMap,ct=q&&!!v.diffuseRoughnessMap,ut=U&&!!v.iridescenceMap,Mt=U&&!!v.iridescenceThicknessMap,Pt=lt&&!!v.sheenColorMap,ft=lt&&!!v.sheenRoughnessMap,yt=!!v.specularMap,Lt=!!v.specularColorMap,G=!!v.specularIntensityMap,D=$&&!!v.transmissionMap,O=$&&!!v.thicknessMap,tt=!!v.gradientMap,at=!!v.alphaMap,_t=v.alphaTest>0,Ct=!!v.alphaHash,Xt=!!v.extensions,Et=ji;v.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(Et=i.toneMapping);let Jt=xt?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,se={shaderID:pt,shaderType:v.type,shaderName:v.name,vertexShader:Yt,fragmentShader:z,defines:v.defines,customVertexShaderID:dt,customFragmentShaderID:St,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Q,batching:ae,batchingColor:ae&&I._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&I.instanceColor!==null,instancingMorph:Ot&&I.morphTexture!==null,outputColorSpace:At===null?i.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Ce.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Wt,matcap:jt,envMap:te,envMapMode:te&&j.mapping,envMapPMREM:xt,envMapMaxLod:xt?Jt.length-1:null,envMapSize:xt?Jt[0].width:null,aoMap:st,lightMap:Tt,bumpMap:kt,normalMap:It,displacementMap:ue,emissiveMap:Qt,normalMapObjectSpace:It&&v.normalMapType===g0,normalMapTangentSpace:It&&v.normalMapType===dl,packedNormalMap:It&&v.normalMapType===dl&&MM(v.normalMap.format),metalnessMap:ve,roughnessMap:L,anisotropy:B,anisotropyMap:J,clearcoat:w,clearcoatMap:A,clearcoatNormalMap:T,clearcoatRoughnessMap:X,diffuseRoughness:q,diffuseRoughnessMap:ct,dispersion:V,retroreflection:W,iridescence:U,iridescenceMap:ut,iridescenceThicknessMap:Mt,sheen:lt,sheenColorMap:Pt,sheenRoughnessMap:ft,specularMap:yt,specularColorMap:Lt,specularIntensityMap:G,transmission:$,transmissionMap:D,thicknessMap:O,gradientMap:tt,opaque:v.transparent===!1&&v.blending===Ao&&v.alphaToCoverage===!1,alphaMap:at,alphaTest:_t,alphaHash:Ct,combine:v.combine,mapUv:Wt&&d(v.map.channel),aoMapUv:st&&d(v.aoMap.channel),lightMapUv:Tt&&d(v.lightMap.channel),bumpMapUv:kt&&d(v.bumpMap.channel),normalMapUv:It&&d(v.normalMap.channel),displacementMapUv:ue&&d(v.displacementMap.channel),emissiveMapUv:Qt&&d(v.emissiveMap.channel),metalnessMapUv:ve&&d(v.metalnessMap.channel),roughnessMapUv:L&&d(v.roughnessMap.channel),anisotropyMapUv:J&&d(v.anisotropyMap.channel),clearcoatMapUv:A&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:ft&&d(v.sheenRoughnessMap.channel),specularMapUv:yt&&d(v.specularMap.channel),specularColorMapUv:Lt&&d(v.specularColorMap.channel),specularIntensityMapUv:G&&d(v.specularIntensityMap.channel),transmissionMapUv:D&&d(v.transmissionMap.channel),thicknessMapUv:O&&d(v.thicknessMap.channel),alphaMapUv:at&&d(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(It||B),vertexNormals:!!F.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(Wt||at),fog:!!K,useFog:v.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||F.attributes.normal===void 0&&It===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:Ht,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:k.filter(zt=>zt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Et,decodeVideoTexture:Wt&&v.map.isVideoTexture===!0&&Ce.getTransfer(v.map.colorSpace)===Ue,decodeVideoTextureEmissive:Qt&&v.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(v.emissiveMap.colorSpace)===Ue,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Qe,flipSided:v.side===Mn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Xt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&v.extensions.multiDraw===!0||ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return se.vertexUv1s=l.has(1),se.vertexUv2s=l.has(2),se.vertexUv3s=l.has(3),l.clear(),se}function x(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)E.push(P),E.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(p(E,v),m(E,v),E.push(i.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function p(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function m(v,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){let E=f[v.type],P;if(E){let N=es[E];P=bs.clone(N.uniforms)}else P=v.uniforms;return P}function y(v,E){let P=h.get(E);return P!==void 0?++P.usedTimes:(P=new _M(i,E,v,s),c.push(P),h.set(E,P)),P}function M(v){if(--v.usedTimes===0){let E=c.indexOf(v);c[E]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function S(v){a.remove(v)}function b(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:_,acquireProgram:y,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:b}}function bM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function EM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Q0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function j0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,g,x,p,m){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:m},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=g,_.materialVariant=o(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=p,_.group=m),t++,_}function l(f,d,g,x,p,m,_){_.reversedDepth===!0&&(p=-p);let y=a(f,d,g,x,p,m);g.transmission>0?n.push(y):g.transparent===!0?s.push(y):e.push(y)}function c(f,d,g,x,p,m){let _=a(f,d,g,x,p,m);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||EM),n.length>1&&n.sort(d||Q0),s.length>1&&s.sort(d||Q0)}function u(){for(let f=t,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function TM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new j0,i.set(n,[o])):s>=r.length?(o=new j0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function wM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new R,color:new le};break;case"SpotLight":e={position:new R,direction:new R,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function RM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var AM=0;function CM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function IM(i){let t=new wM,e=RM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);let s=new R,r=new fe,o=new fe;function a(c){let h=0,u=0,f=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,_=0,y=0,M=0,S=0,b=0,v=0,E=0,P=0,N=0;c.sort(CM);for(let k=0,K=c.length;k<K;k++){let F=c[k],H=F.color,nt=F.intensity,j=F.distance,pt=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===qs?pt=F.shadow.map.texture:pt=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=H.r*nt,u+=H.g*nt,f+=H.b*nt;else if(F.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(F.sh.coefficients[Q],nt);N++}else if(F.isSunLight){let Q=t.get(F);if(Q.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let gt=F.shadow,mt=e.get(F);mt.shadowIntensity=gt.intensity,mt.shadowBias=gt.bias,mt.shadowNormalBias=gt.normalBias,mt.shadowRadius=gt.radius,mt.shadowMapSize.copy(gt.mapSize).multiply(gt.getFrameExtents()),n.sunShadow[g]=mt,n.sunShadowMap[g]=pt;let Ht=gt.getViewportCount();for(let Yt=0;Yt<Ht;Yt++)n.sunShadowMatrix[x+Yt]=gt.getMatrix(Yt),n.sunShadowCascade[x+Yt]=gt._cascadeData[Yt];x+=Ht,g++}n.sun[d]=Q,d++}else if(F.isDirectionalLight){let Q=t.get(F);if(Q.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let gt=F.shadow,mt=e.get(F);mt.shadowIntensity=gt.intensity,mt.shadowBias=gt.bias,mt.shadowNormalBias=gt.normalBias,mt.shadowRadius=gt.radius,mt.shadowMapSize=gt.mapSize,n.directionalShadow[p]=mt,n.directionalShadowMap[p]=pt,n.directionalShadowMatrix[p]=F.shadow.matrix,S++}n.directional[p]=Q,p++}else if(F.isSpotLight){let Q=t.get(F);Q.position.setFromMatrixPosition(F.matrixWorld),Q.color.copy(H).multiplyScalar(nt),Q.distance=j,Q.coneCos=Math.cos(F.angle),Q.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),Q.decay=F.decay,n.spot[_]=Q;let gt=F.shadow;if(F.map&&(n.spotLightMap[E]=F.map,E++,gt.updateMatrices(F),F.castShadow&&P++),n.spotLightMatrix[_]=gt.matrix,F.castShadow){let mt=e.get(F);mt.shadowIntensity=gt.intensity,mt.shadowBias=gt.bias,mt.shadowNormalBias=gt.normalBias,mt.shadowRadius=gt.radius,mt.shadowMapSize=gt.mapSize,n.spotShadow[_]=mt,n.spotShadowMap[_]=pt,v++}_++}else if(F.isRectAreaLight){let Q=t.get(F);Q.color.copy(H).multiplyScalar(nt),Q.halfWidth.set(F.width*.5,0,0),Q.halfHeight.set(0,F.height*.5,0),n.rectArea[y]=Q,y++}else if(F.isPointLight){let Q=t.get(F);if(Q.color.copy(F.color).multiplyScalar(F.intensity),Q.distance=F.distance,Q.decay=F.decay,F.castShadow){let gt=F.shadow,mt=e.get(F);mt.shadowIntensity=gt.intensity,mt.shadowBias=gt.bias,mt.shadowNormalBias=gt.normalBias,mt.shadowRadius=gt.radius,mt.shadowMapSize=gt.mapSize,mt.shadowCameraNear=gt.camera.near,mt.shadowCameraFar=gt.camera.far,n.pointShadow[m]=mt,n.pointShadowMap[m]=pt,n.pointShadowMatrix[m]=F.shadow.matrix,b++}n.point[m]=Q,m++}else if(F.isHemisphereLight){let Q=t.get(F);Q.skyColor.copy(F.color).multiplyScalar(nt),Q.groundColor.copy(F.groundColor).multiplyScalar(nt),n.hemi[M]=Q,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Zt.LTC_FLOAT_1,n.rectAreaLTC2=Zt.LTC_FLOAT_2):(n.rectAreaLTC1=Zt.LTC_HALF_1,n.rectAreaLTC2=Zt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.sunLength!==d||I.directionalLength!==p||I.pointLength!==m||I.spotLength!==_||I.rectAreaLength!==y||I.hemiLength!==M||I.numSunShadows!==g||I.numDirectionalShadows!==S||I.numPointShadows!==b||I.numSpotShadows!==v||I.numSpotMaps!==E||I.numLightProbes!==N)&&(n.sun.length=d,n.directional.length=p,n.spot.length=_,n.rectArea.length=y,n.point.length=m,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+E-P,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=N,I.sunLength=d,I.directionalLength=p,I.pointLength=m,I.spotLength=_,I.rectAreaLength=y,I.hemiLength=M,I.numSunShadows=g,I.numDirectionalShadows=S,I.numPointShadows=b,I.numSpotShadows=v,I.numSpotMaps=E,I.numLightProbes=N,n.version=AM++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,p=0,m=h.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){let M=c[_];if(M.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(M.isSpotLight){let S=n.spot[g];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let S=n.hemi[p];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function tm(i){let t=new IM(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function PM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new tm(i),t.set(s,[a])):r>=o.length?(a=new tm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var LM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DM=`uniform sampler2D shadow_pass;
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
}`,NM=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],UM=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],em=new fe,pl=new R,id=new R;function FM(i,t,e){let n=new Hs,s=new bt,r=new bt,o=new tn,a=new Vc,l=new Wc,c={},h=e.maxTextureSize,u={[Xs]:Mn,[Mn]:Xs,[Qe]:Qe},f=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:LM,fragmentShader:DM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new me;g.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Nt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qa;let m=this.type;this.render=function(b,v,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===$p&&(pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qa);let P=i.getRenderTarget(),N=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),k=i.state;k.setBlending(ys),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let K=m!==this.type;K&&v.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(H=>H.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,H=b.length;F<H;F++){let nt=b[F],j=nt.shadow;if(j===void 0){pe("WebGLShadowMap:",nt,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let pt=j.getFrameExtents();s.multiply(pt),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pt.x),s.x=r.x*pt.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pt.y),s.y=r.y*pt.y,j.mapSize.y=r.y));let Q=i.state.buffers.depth.getReversed();if(j.camera._reversedDepth=Q,j.map===null||K===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===Ro){if(nt.isPointLight){pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new vn(s.x,s.y,{format:qs,type:Nn,minFilter:Yn,magFilter:Yn,generateMipmaps:!1}),j.map.texture.name=nt.name+".shadowMap",j.map.depthTexture=new gs(s.x,s.y,Ti),j.map.depthTexture.name=nt.name+".shadowMapDepth",j.map.depthTexture.format=ps,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=An,j.map.depthTexture.magFilter=An}else nt.isPointLight?(j.map=new gl(s.x),j.map.depthTexture=new Na(s.x,Ui)):(j.map=new vn(s.x,s.y),j.map.depthTexture=new gs(s.x,s.y,Ui)),j.map.depthTexture.name=nt.name+".shadowMap",j.map.depthTexture.format=ps,this.type===Qa?(j.map.depthTexture.compareFunction=Q?Of:Bf,j.map.depthTexture.minFilter=Yn,j.map.depthTexture.magFilter=Yn):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=An,j.map.depthTexture.magFilter=An);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let gt=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();nt.isPointLight!==!0&&j.updateMatrices(nt,E);let mt=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:E.layers;for(let Ht=0;Ht<gt;Ht++){let Yt=j.getCamera(Ht);if(nt.isPointLight){let z=j.camera,dt=j.matrix,St=nt.distance||z.far;St!==z.far&&(z.far=St,z.updateProjectionMatrix()),pl.setFromMatrixPosition(nt.matrixWorld),z.position.copy(pl),id.copy(z.position),id.add(NM[Ht]),z.up.copy(UM[Ht]),z.lookAt(id),z.updateMatrixWorld(),dt.makeTranslation(-pl.x,-pl.y,-pl.z),em.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),j._frustum.setFromProjectionMatrix(em,z.coordinateSystem,z.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)i.setRenderTarget(j.map,Ht),i.clear();else{Ht===0&&(i.setRenderTarget(j.map),i.clear());let z=j.getViewport(Ht);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),k.viewport(o)}n=j.getFrustum(Ht),M(v,E,Yt,nt,mt,this.type)}j.isPointLightShadow!==!0&&this.type===Ro&&_(j,E),j.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(P,N,I)};function _(b,v){let E=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new vn(s.x,s.y,{format:qs,type:Nn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(v,null,E,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(v,null,E,d,x,null)}function y(b,v,E,P){let N=null,I=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)N=I;else if(N=E.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let k=N.uuid,K=v.uuid,F=c[k];F===void 0&&(F={},c[k]=F);let H=F[K];H===void 0&&(H=N.clone(),F[K]=H,v.addEventListener("dispose",S)),N=H}if(N.visible=v.visible,N.wireframe=v.wireframe,P===Ro?N.side=v.shadowSide!==null?v.shadowSide:v.side:N.side=v.shadowSide!==null?v.shadowSide:u[v.side],N.alphaMap=v.alphaMap,N.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,N.map=v.map,N.clipShadows=v.clipShadows,N.clippingPlanes=v.clippingPlanes,N.clipIntersection=v.clipIntersection,N.displacementMap=v.displacementMap,N.displacementScale=v.displacementScale,N.displacementBias=v.displacementBias,N.wireframeLinewidth=v.wireframeLinewidth,N.linewidth=v.linewidth,E.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let k=i.properties.get(N);k.light=E}return N}function M(b,v,E,P,N,I){if(b.visible===!1)return;if(b.layers.test(N)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===Ro)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let F=t.update(b),H=b.material;if(Array.isArray(H)){let nt=F.groups;for(let j=0,pt=nt.length;j<pt;j++){let Q=nt[j],gt=H[Q.materialIndex];if(gt&&gt.visible){let mt=y(b,gt,P,I);b.onBeforeShadow(i,b,v,E,F,mt,Q),i.renderBufferDirect(E,null,F,mt,b,Q),b.onAfterShadow(i,b,v,E,F,mt,Q)}}}else if(H.visible){let nt=y(b,H,P,I);b.onBeforeShadow(i,b,v,E,F,nt,null),i.renderBufferDirect(E,null,F,nt,b,null),b.onAfterShadow(i,b,v,E,F,nt,null)}}let K=b.children;for(let F=0,H=K.length;F<H;F++)M(K[F],v,E,P,N,I)}function S(b){b.target.removeEventListener("dispose",S);for(let E in c){let P=c[E],N=b.target.uuid;N in P&&(P[N].dispose(),delete P[N])}}}function BM(i,t){function e(){let G=!1,D=new tn,O=null,tt=new tn(0,0,0,0);return{setMask:function(at){O!==at&&!G&&(i.colorMask(at,at,at,at),O=at)},setLocked:function(at){G=at},setClear:function(at,_t,Ct,Xt,Et){Et===!0&&(at*=Xt,_t*=Xt,Ct*=Xt),D.set(at,_t,Ct,Xt),tt.equals(D)===!1&&(i.clearColor(at,_t,Ct,Xt),tt.copy(D))},reset:function(){G=!1,O=null,tt.set(-1,0,0,0)}}}function n(){let G=!1,D=!1,O=null,tt=null,at=null;return{setReversed:function(_t){if(D!==_t){let Ct=t.get("EXT_clip_control");_t?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),D=_t;let Xt=at;at=null,this.setClear(Xt)}},getReversed:function(){return D},setTest:function(_t){_t?vt(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(_t){O!==_t&&!G&&(i.depthMask(_t),O=_t)},setFunc:function(_t){if(D&&(_t=w0[_t]),tt!==_t){switch(_t){case Mc:i.depthFunc(i.NEVER);break;case Sc:i.depthFunc(i.ALWAYS);break;case bc:i.depthFunc(i.LESS);break;case co:i.depthFunc(i.LEQUAL);break;case Ec:i.depthFunc(i.EQUAL);break;case Tc:i.depthFunc(i.GEQUAL);break;case wc:i.depthFunc(i.GREATER);break;case Rc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=_t}},setLocked:function(_t){G=_t},setClear:function(_t){at!==_t&&(at=_t,D&&(_t=1-_t),i.clearDepth(_t))},reset:function(){G=!1,O=null,tt=null,at=null,D=!1}}}function s(){let G=!1,D=null,O=null,tt=null,at=null,_t=null,Ct=null,Xt=null,Et=null;return{setTest:function(Jt){G||(Jt?vt(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(Jt){D!==Jt&&!G&&(i.stencilMask(Jt),D=Jt)},setFunc:function(Jt,se,zt){(O!==Jt||tt!==se||at!==zt)&&(i.stencilFunc(Jt,se,zt),O=Jt,tt=se,at=zt)},setOp:function(Jt,se,zt){(_t!==Jt||Ct!==se||Xt!==zt)&&(i.stencilOp(Jt,se,zt),_t=Jt,Ct=se,Xt=zt)},setLocked:function(Jt){G=Jt},setClear:function(Jt){Et!==Jt&&(i.clearStencil(Jt),Et=Jt)},reset:function(){G=!1,D=null,O=null,tt=null,at=null,_t=null,Ct=null,Xt=null,Et=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],x=null,p=!1,m=null,_=null,y=null,M=null,S=null,b=null,v=null,E=new le(0,0,0),P=0,N=!1,I=null,k=null,K=null,F=null,H=null,nt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,pt=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(pt=parseFloat(/^WebGL (\d)/.exec(Q)[1]),j=pt>=1):Q.indexOf("OpenGL ES")!==-1&&(pt=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),j=pt>=2);let gt=null,mt={},Ht=i.getParameter(i.SCISSOR_BOX),Yt=i.getParameter(i.VIEWPORT),z=new tn().fromArray(Ht),dt=new tn().fromArray(Yt);function St(G,D,O,tt){let at=new Uint8Array(4),_t=i.createTexture();i.bindTexture(G,_t),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ct=0;Ct<O;Ct++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(D,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,at):i.texImage2D(D+Ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,at);return _t}let At={};At[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),vt(i.DEPTH_TEST),o.setFunc(co),kt(!1),It(wf),vt(i.CULL_FACE),st(ys);function vt(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function Ot(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function ae(G,D){return f[G]!==D?(i.bindFramebuffer(G,D),f[G]=D,G===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=D),G===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=D),!0):!1}function Wt(G,D){let O=g,tt=!1;if(G){O=d.get(D),O===void 0&&(O=[],d.set(D,O));let at=G.textures;if(O.length!==at.length||O[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Ct=at.length;_t<Ct;_t++)O[_t]=i.COLOR_ATTACHMENT0+_t;O.length=at.length,tt=!0}}else O[0]!==i.BACK&&(O[0]=i.BACK,tt=!0);tt&&i.drawBuffers(O)}function jt(G){return x!==G?(i.useProgram(G),x=G,!0):!1}let te={[gr]:i.FUNC_ADD,[Jp]:i.FUNC_SUBTRACT,[Kp]:i.FUNC_REVERSE_SUBTRACT};te[Qp]=i.MIN,te[jp]=i.MAX;let xt={[t0]:i.ZERO,[sh]:i.ONE,[e0]:i.SRC_COLOR,[Cf]:i.SRC_ALPHA,[a0]:i.SRC_ALPHA_SATURATE,[r0]:i.DST_COLOR,[i0]:i.DST_ALPHA,[n0]:i.ONE_MINUS_SRC_COLOR,[ja]:i.ONE_MINUS_SRC_ALPHA,[o0]:i.ONE_MINUS_DST_COLOR,[s0]:i.ONE_MINUS_DST_ALPHA,[l0]:i.CONSTANT_COLOR,[c0]:i.ONE_MINUS_CONSTANT_COLOR,[h0]:i.CONSTANT_ALPHA,[u0]:i.ONE_MINUS_CONSTANT_ALPHA};function st(G,D,O,tt,at,_t,Ct,Xt,Et,Jt){if(G===ys){p===!0&&(Ot(i.BLEND),p=!1);return}if(p===!1&&(vt(i.BLEND),p=!0),G!==ih){if(G!==m||Jt!==N){if((_!==gr||S!==gr)&&(i.blendEquation(i.FUNC_ADD),_=gr,S=gr),Jt)switch(G){case Ao:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mn:i.blendFunc(i.ONE,i.ONE);break;case Rf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Af:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:xe("WebGLState: Invalid blending: ",G);break}else switch(G){case Ao:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rf:xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Af:xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xe("WebGLState: Invalid blending: ",G);break}y=null,M=null,b=null,v=null,E.set(0,0,0),P=0,m=G,N=Jt}return}at=at||D,_t=_t||O,Ct=Ct||tt,(D!==_||at!==S)&&(i.blendEquationSeparate(te[D],te[at]),_=D,S=at),(O!==y||tt!==M||_t!==b||Ct!==v)&&(i.blendFuncSeparate(xt[O],xt[tt],xt[_t],xt[Ct]),y=O,M=tt,b=_t,v=Ct),(Xt.equals(E)===!1||Et!==P)&&(i.blendColor(Xt.r,Xt.g,Xt.b,Et),E.copy(Xt),P=Et),m=G,N=!1}function Tt(G,D){G.side===Qe?Ot(i.CULL_FACE):vt(i.CULL_FACE);let O=G.side===Mn;D&&(O=!O),kt(O),G.blending===Ao&&G.transparent===!1?st(ys):st(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let tt=G.stencilWrite;a.setTest(tt),tt&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Qt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function kt(G){I!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),I=G)}function It(G){G!==Yp?(vt(i.CULL_FACE),G!==k&&(G===wf?i.cullFace(i.BACK):G===Zp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),k=G}function ue(G){G!==K&&(j&&i.lineWidth(G),K=G)}function Qt(G,D,O){G?(vt(i.POLYGON_OFFSET_FILL),(F!==D||H!==O)&&(F=D,H=O,o.getReversed()&&(D=-D,O=-O),i.polygonOffset(D,O))):Ot(i.POLYGON_OFFSET_FILL)}function ve(G){G?vt(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function L(G){G===void 0&&(G=i.TEXTURE0+nt-1),gt!==G&&(i.activeTexture(G),gt=G)}function B(G,D,O){O===void 0&&(gt===null?O=i.TEXTURE0+nt-1:O=gt);let tt=mt[O];tt===void 0&&(tt={type:void 0,texture:void 0},mt[O]=tt),(tt.type!==G||tt.texture!==D)&&(gt!==O&&(i.activeTexture(O),gt=O),i.bindTexture(G,D||At[G]),tt.type=G,tt.texture=D)}function w(){let G=mt[gt];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function q(){try{i.compressedTexImage2D(...arguments)}catch(G){xe("WebGLState:",G)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(G){xe("WebGLState:",G)}}function W(){try{i.texSubImage2D(...arguments)}catch(G){xe("WebGLState:",G)}}function U(){try{i.texSubImage3D(...arguments)}catch(G){xe("WebGLState:",G)}}function lt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){xe("WebGLState:",G)}}function $(){try{i.compressedTexSubImage3D(...arguments)}catch(G){xe("WebGLState:",G)}}function J(){try{i.texStorage2D(...arguments)}catch(G){xe("WebGLState:",G)}}function A(){try{i.texStorage3D(...arguments)}catch(G){xe("WebGLState:",G)}}function T(){try{i.texImage2D(...arguments)}catch(G){xe("WebGLState:",G)}}function X(){try{i.texImage3D(...arguments)}catch(G){xe("WebGLState:",G)}}function ct(G){return u[G]!==void 0?u[G]:i.getParameter(G)}function ut(G,D){u[G]!==D&&(i.pixelStorei(G,D),u[G]=D)}function Mt(G){z.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),z.copy(G))}function Pt(G){dt.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),dt.copy(G))}function ft(G,D){let O=c.get(D);O===void 0&&(O=new WeakMap,c.set(D,O));let tt=O.get(G);tt===void 0&&(tt=i.getUniformBlockIndex(D,G.name),i.uniformBlockBinding(D,tt,tt),O.set(G,tt))}function yt(G,D,O){let at=c.get(D).get(G);l[at]!==O&&(i.bindBufferBase(i.UNIFORM_BUFFER,at,O),l[at]=O)}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},gt=null,mt={},f={},l={},d=new WeakMap,g=[],x=null,p=!1,m=null,_=null,y=null,M=null,S=null,b=null,v=null,E=new le(0,0,0),P=0,N=!1,I=null,k=null,K=null,F=null,H=null,z.set(0,0,i.canvas.width,i.canvas.height),dt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:vt,disable:Ot,bindFramebuffer:ae,drawBuffers:Wt,useProgram:jt,setBlending:st,setMaterial:Tt,setFlipSided:kt,setCullFace:It,setLineWidth:ue,setPolygonOffset:Qt,setScissorTest:ve,activeTexture:L,bindTexture:B,unbindTexture:w,compressedTexImage2D:q,compressedTexImage3D:V,texImage2D:T,texImage3D:X,pixelStorei:ut,getParameter:ct,updateUBOMapping:ft,uniformBlockBinding:yt,texStorage2D:J,texStorage3D:A,texSubImage2D:W,texSubImage3D:U,compressedTexSubImage2D:lt,compressedTexSubImage3D:$,scissor:Mt,viewport:Pt,reset:Lt}}function OM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,x=new FinalizationRegistry(A=>g.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,T){return p?new OffscreenCanvas(A,T):ba("canvas")}function _(A,T,X){let ct=1,ut=J(A);if((ut.width>X||ut.height>X)&&(ct=X/Math.max(ut.width,ut.height)),ct<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Mt=Math.floor(ct*ut.width),Pt=Math.floor(ct*ut.height);f===void 0&&(f=m(Mt,Pt));let ft=T?m(Mt,Pt):f;return ft.width=Mt,ft.height=Pt,ft.getContext("2d").drawImage(A,0,0,Mt,Pt),pe("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+Mt+"x"+Pt+")."),ft}else return"data"in A&&pe("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),A;return A}function y(A){return A.generateMipmaps}function M(A){i.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(A,T,X,ct,ut,Mt=!1){if(A!==null){if(i[A]!==void 0)return i[A];pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Pt;ct&&(Pt=t.get("EXT_texture_norm16"),Pt||pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ft=T;if(T===i.RED&&(X===i.FLOAT&&(ft=i.R32F),X===i.HALF_FLOAT&&(ft=i.R16F),X===i.UNSIGNED_BYTE&&(ft=i.R8),X===i.UNSIGNED_SHORT&&Pt&&(ft=Pt.R16_EXT),X===i.SHORT&&Pt&&(ft=Pt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(ft=i.R8UI),X===i.UNSIGNED_SHORT&&(ft=i.R16UI),X===i.UNSIGNED_INT&&(ft=i.R32UI),X===i.BYTE&&(ft=i.R8I),X===i.SHORT&&(ft=i.R16I),X===i.INT&&(ft=i.R32I)),T===i.RG&&(X===i.FLOAT&&(ft=i.RG32F),X===i.HALF_FLOAT&&(ft=i.RG16F),X===i.UNSIGNED_BYTE&&(ft=i.RG8),X===i.UNSIGNED_SHORT&&Pt&&(ft=Pt.RG16_EXT),X===i.SHORT&&Pt&&(ft=Pt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(ft=i.RG8UI),X===i.UNSIGNED_SHORT&&(ft=i.RG16UI),X===i.UNSIGNED_INT&&(ft=i.RG32UI),X===i.BYTE&&(ft=i.RG8I),X===i.SHORT&&(ft=i.RG16I),X===i.INT&&(ft=i.RG32I)),T===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(ft=i.RGB8UI),X===i.UNSIGNED_SHORT&&(ft=i.RGB16UI),X===i.UNSIGNED_INT&&(ft=i.RGB32UI),X===i.BYTE&&(ft=i.RGB8I),X===i.SHORT&&(ft=i.RGB16I),X===i.INT&&(ft=i.RGB32I)),T===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(ft=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(ft=i.RGBA16UI),X===i.UNSIGNED_INT&&(ft=i.RGBA32UI),X===i.BYTE&&(ft=i.RGBA8I),X===i.SHORT&&(ft=i.RGBA16I),X===i.INT&&(ft=i.RGBA32I)),T===i.RGB&&(X===i.UNSIGNED_SHORT&&Pt&&(ft=Pt.RGB16_EXT),X===i.SHORT&&Pt&&(ft=Pt.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(ft=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(ft=i.R11F_G11F_B10F)),T===i.RGBA){let yt=Mt?Sa:Ce.getTransfer(ut);X===i.FLOAT&&(ft=i.RGBA32F),X===i.HALF_FLOAT&&(ft=i.RGBA16F),X===i.UNSIGNED_BYTE&&(ft=yt===Ue?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&Pt&&(ft=Pt.RGBA16_EXT),X===i.SHORT&&Pt&&(ft=Pt.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(ft=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(ft=i.RGB5_A1)}return(ft===i.R16F||ft===i.R32F||ft===i.RG16F||ft===i.RG32F||ft===i.RGBA16F||ft===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function v(A,T){let X;return A?T===null||T===Ui||T===_r?X=i.DEPTH24_STENCIL8:T===Ti?X=i.DEPTH32F_STENCIL8:T===Io&&(X=i.DEPTH24_STENCIL8,pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ui||T===_r?X=i.DEPTH_COMPONENT24:T===Ti?X=i.DEPTH_COMPONENT32F:T===Io&&(X=i.DEPTH_COMPONENT16),X}function E(A,T){return y(A)===!0||A.isFramebufferTexture&&A.minFilter!==An&&A.minFilter!==Yn?Math.log2(Math.max(T.width,T.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?T.mipmaps.length:1}function P(A){let T=new WeakRef(A);n.get(A).__ref=T,g.add(T),x.register(A,T,T)}function N(A){let T=n.get(A).__ref;T!==void 0&&(g.delete(T),x.unregister(T))}function I(A){K(A.target)}function k(A){F(A.target)}function K(A){A.removeEventListener("dispose",I),N(A),nt(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function F(A){A.removeEventListener("dispose",k),N(A),pt(A)}function H(){for(let A of g){let T=A.deref();T!==void 0&&(T.isRenderTarget===!0?F(T):K(T))}g.clear(),u.clear()}function nt(A){let T=n.get(A);if(T.__webglInit===void 0)return;let X=A.source,ct=d.get(X);if(ct){let ut=ct[T.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&j(A),Object.keys(ct).length===0&&d.delete(X)}n.remove(A)}function j(A){let T=n.get(A);i.deleteTexture(T.__webglTexture);let X=A.source,ct=d.get(X);delete ct[T.__cacheKey],o.memory.textures--}function pt(A){let T=n.get(A);T.__depthDisposeCallback&&T.__depthDisposeCallback();let X=A.depthTexture;if(X&&X.renderTarget===A&&K(X),A.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(T.__webglFramebuffer[ut]))for(let Mt=0;Mt<T.__webglFramebuffer[ut].length;Mt++)i.deleteFramebuffer(T.__webglFramebuffer[ut][Mt]);else i.deleteFramebuffer(T.__webglFramebuffer[ut]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ut])}else{if(Array.isArray(T.__webglFramebuffer))for(let ut=0;ut<T.__webglFramebuffer.length;ut++)i.deleteFramebuffer(T.__webglFramebuffer[ut]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ut=0;ut<T.__webglColorRenderbuffer.length;ut++)T.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ut]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ct=A.textures;for(let ut=0,Mt=ct.length;ut<Mt;ut++){let Pt=n.get(ct[ut]);Pt.__webglTexture&&(i.deleteTexture(Pt.__webglTexture),o.memory.textures--),n.remove(ct[ut])}n.remove(A)}let Q=0;function gt(){Q=0}function mt(){return Q}function Ht(A){Q=A}function Yt(){let A=Q;return A>=s.maxTextures&&pe("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,A}function z(A){let T=[];return T.push(A.wrapS),T.push(A.wrapT),T.push(A.wrapR||0),T.push(A.magFilter),T.push(A.minFilter),T.push(A.anisotropy),T.push(A.internalFormat),T.push(A.format),T.push(A.type),T.push(A.generateMipmaps),T.push(A.mipmapsAutoUpdate),T.push(A.premultiplyAlpha),T.push(A.flipY),T.push(A.unpackAlignment),T.push(A.colorSpace),T.join()}function dt(A,T){let X=n.get(A);if(A.isVideoTexture&&lt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&X.__version!==A.version){let ct=A.image;if(ct===null)pe("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)pe("WebGLRenderer: Texture marked for update but image is incomplete");else{Tt(X,A,T);return}}else A.isExternalTexture&&(X.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+T)}function St(A,T){let X=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&X.__version!==A.version){Tt(X,A,T);return}else A.isExternalTexture&&(X.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+T)}function At(A,T){let X=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&X.__version!==A.version){Tt(X,A,T);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+T)}function vt(A,T){let X=n.get(A);if(A.version>0&&X.__version!==A.version){kt(X,A,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+T)}let Ot={[ei]:i.REPEAT,[_i]:i.CLAMP_TO_EDGE,[Ac]:i.MIRRORED_REPEAT},ae={[An]:i.NEAREST,[p0]:i.NEAREST_MIPMAP_NEAREST,[ol]:i.NEAREST_MIPMAP_LINEAR,[Yn]:i.LINEAR,[lh]:i.LINEAR_MIPMAP_NEAREST,[_s]:i.LINEAR_MIPMAP_LINEAR},Wt={[y0]:i.NEVER,[zf]:i.ALWAYS,[_0]:i.LESS,[Bf]:i.LEQUAL,[v0]:i.EQUAL,[Of]:i.GEQUAL,[M0]:i.GREATER,[S0]:i.NOTEQUAL};function jt(A,T){if(T.type===Ti&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Yn||T.magFilter===lh||T.magFilter===ol||T.magFilter===_s||T.minFilter===Yn||T.minFilter===lh||T.minFilter===ol||T.minFilter===_s)&&pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Ot[T.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Ot[T.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Ot[T.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ae[T.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ae[T.minFilter]),T.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Wt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===An||T.minFilter!==ol&&T.minFilter!==_s||T.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function te(A,T){let X=!1;A.__webglInit===void 0&&(A.__webglInit=!0,T.addEventListener("dispose",I),P(T));let ct=T.source,ut=d.get(ct);ut===void 0&&(ut={},d.set(ct,ut));let Mt=z(T);if(Mt!==A.__cacheKey){ut[Mt]===void 0&&(ut[Mt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ut[Mt].usedTimes++;let Pt=ut[A.__cacheKey];Pt!==void 0&&(ut[A.__cacheKey].usedTimes--,Pt.usedTimes===0&&j(T)),A.__cacheKey=Mt,A.__webglTexture=ut[Mt].texture}return X}function xt(A,T,X){return Math.floor(Math.floor(A/X)/T)}function st(A,T,X,ct){let Mt=A.updateRanges;if(Mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,X,ct,T.data);else{Mt.sort((G,D)=>G.start-D.start);let Pt=0;for(let G=1;G<Mt.length;G++){let D=Mt[Pt],O=Mt[G],tt=D.start+D.count,at=xt(O.start,T.width,4),_t=xt(D.start,T.width,4);O.start<=tt+1&&at===_t&&xt(O.start+O.count-1,T.width,4)===at?D.count=Math.max(D.count,O.start+O.count-D.start):(++Pt,Mt[Pt]=O)}Mt.length=Pt+1;let ft=e.getParameter(i.UNPACK_ROW_LENGTH),yt=e.getParameter(i.UNPACK_SKIP_PIXELS),Lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let G=0,D=Mt.length;G<D;G++){let O=Mt[G],tt=Math.floor(O.start/4),at=Math.ceil(O.count/4),_t=tt%T.width,Ct=Math.floor(tt/T.width),Xt=at,Et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(i.TEXTURE_2D,0,_t,Ct,Xt,Et,X,ct,T.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ft),e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt)}}function Tt(A,T,X){let ct=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ct=i.TEXTURE_3D);let ut=te(A,T),Mt=T.source;e.bindTexture(ct,A.__webglTexture,i.TEXTURE0+X);let Pt=n.get(Mt);if(Mt.version!==Pt.__version||ut===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Et=Ce.getPrimaries(Ce.workingColorSpace),Jt=T.colorSpace===Ms?null:Ce.getPrimaries(T.colorSpace),se=T.colorSpace===Ms||Et===Jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let yt=_(T.image,!1,s.maxTextureSize);yt=$(T,yt);let Lt=r.convert(T.format,T.colorSpace),G=r.convert(T.type),D=b(T.internalFormat,Lt,G,T.normalized,T.colorSpace,T.isVideoTexture);jt(ct,T);let O,tt=T.mipmaps,at=T.isVideoTexture!==!0,_t=Pt.__version===void 0||ut===!0,Ct=Mt.dataReady,Xt=E(T,yt);if(T.isDepthTexture)D=v(T.format===vs,T.type),_t&&(at?e.texStorage2D(i.TEXTURE_2D,1,D,yt.width,yt.height):e.texImage2D(i.TEXTURE_2D,0,D,yt.width,yt.height,0,Lt,G,null));else if(T.isDataTexture)if(tt.length>0){at&&_t&&e.texStorage2D(i.TEXTURE_2D,Xt,D,tt[0].width,tt[0].height);for(let Et=0,Jt=tt.length;Et<Jt;Et++)O=tt[Et],at?Ct&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,O.width,O.height,Lt,G,O.data):e.texImage2D(i.TEXTURE_2D,Et,D,O.width,O.height,0,Lt,G,O.data);T.generateMipmaps=!1}else at?(_t&&e.texStorage2D(i.TEXTURE_2D,Xt,D,yt.width,yt.height),Ct&&st(T,yt,Lt,G)):e.texImage2D(i.TEXTURE_2D,0,D,yt.width,yt.height,0,Lt,G,yt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){at&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,D,tt[0].width,tt[0].height,yt.depth);for(let Et=0,Jt=tt.length;Et<Jt;Et++)if(O=tt[Et],T.format!==Fi)if(Lt!==null)if(at){if(Ct)if(T.layerUpdates.size>0){let se=Jf(O.width,O.height,T.format,T.type);for(let zt of T.layerUpdates){let ce=O.data.subarray(zt*se/O.data.BYTES_PER_ELEMENT,(zt+1)*se/O.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,zt,O.width,O.height,1,Lt,ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,O.width,O.height,yt.depth,Lt,O.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Et,D,O.width,O.height,yt.depth,0,O.data,0,0);else pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?Ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,O.width,O.height,yt.depth,Lt,G,O.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Et,D,O.width,O.height,yt.depth,0,Lt,G,O.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{at&&_t&&e.texStorage2D(i.TEXTURE_2D,Xt,D,tt[0].width,tt[0].height);for(let Et=0,Jt=tt.length;Et<Jt;Et++)O=tt[Et],T.format!==Fi?Lt!==null?at?Ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,Et,0,0,O.width,O.height,Lt,O.data):e.compressedTexImage2D(i.TEXTURE_2D,Et,D,O.width,O.height,0,O.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?Ct&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,O.width,O.height,Lt,G,O.data):e.texImage2D(i.TEXTURE_2D,Et,D,O.width,O.height,0,Lt,G,O.data)}else if(T.isDataArrayTexture)if(at){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,D,yt.width,yt.height,yt.depth),Ct)if(T.layerUpdates.size>0){let Et=Jf(yt.width,yt.height,T.format,T.type);for(let Jt of T.layerUpdates){let se=yt.data.subarray(Jt*Et/yt.data.BYTES_PER_ELEMENT,(Jt+1)*Et/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Jt,yt.width,yt.height,1,Lt,G,se)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Lt,G,yt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,yt.width,yt.height,yt.depth,0,Lt,G,yt.data);else if(T.isData3DTexture)at?(_t&&e.texStorage3D(i.TEXTURE_3D,Xt,D,yt.width,yt.height,yt.depth),Ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Lt,G,yt.data)):e.texImage3D(i.TEXTURE_3D,0,D,yt.width,yt.height,yt.depth,0,Lt,G,yt.data);else if(T.isFramebufferTexture){if(_t)if(at)e.texStorage2D(i.TEXTURE_2D,Xt,D,yt.width,yt.height);else{let Et=yt.width,Jt=yt.height;for(let se=0;se<Xt;se++)e.texImage2D(i.TEXTURE_2D,se,D,Et,Jt,0,Lt,G,null),Et>>=1,Jt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let Et=i.canvas;if(Et.hasAttribute("layoutsubtree")||Et.setAttribute("layoutsubtree","true"),yt.parentNode!==Et){Et.appendChild(yt),u.add(T),Et.onpaint=Jt=>{let se=Jt.changedElements;for(let zt of u)se.includes(zt.image)&&(zt.needsUpdate=!0)},Et.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,yt);else{let se=i.RGBA,zt=i.RGBA,ce=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,se,zt,ce,yt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(tt.length>0){if(at&&_t){let Et=J(tt[0]);e.texStorage2D(i.TEXTURE_2D,Xt,D,Et.width,Et.height)}for(let Et=0,Jt=tt.length;Et<Jt;Et++)O=tt[Et],at?Ct&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,Lt,G,O):e.texImage2D(i.TEXTURE_2D,Et,D,Lt,G,O);T.generateMipmaps=!1}else if(at){if(_t){let Et=J(yt);e.texStorage2D(i.TEXTURE_2D,Xt,D,Et.width,Et.height)}Ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Lt,G,yt)}else e.texImage2D(i.TEXTURE_2D,0,D,Lt,G,yt);y(T)&&T.mipmapsAutoUpdate===!0&&M(ct),Pt.__version=Mt.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function kt(A,T,X){if(T.image.length!==6)return;let ct=te(A,T),ut=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+X);let Mt=n.get(ut);if(ut.version!==Mt.__version||ct===!0){e.activeTexture(i.TEXTURE0+X);let Pt=Ce.getPrimaries(Ce.workingColorSpace),ft=T.colorSpace===Ms?null:Ce.getPrimaries(T.colorSpace),yt=T.colorSpace===Ms||Pt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Lt=T.isCompressedTexture||T.image[0].isCompressedTexture,G=T.image[0]&&T.image[0].isDataTexture,D=[];for(let zt=0;zt<6;zt++)!Lt&&!G?D[zt]=_(T.image[zt],!0,s.maxCubemapSize):D[zt]=G?T.image[zt].image:T.image[zt],D[zt]=$(T,D[zt]);let O=D[0],tt=r.convert(T.format,T.colorSpace),at=r.convert(T.type),_t=b(T.internalFormat,tt,at,T.normalized,T.colorSpace),Ct=T.isVideoTexture!==!0,Xt=Mt.__version===void 0||ct===!0,Et=ut.dataReady,Jt=E(T,O);jt(i.TEXTURE_CUBE_MAP,T);let se;if(T.isDepthTexture){if(_t=v(T.format===vs,T.type),Xt)if(Ct)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,O.width,O.height);else for(let zt=0;zt<6;zt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,_t,O.width,O.height,0,tt,at,null)}else if(Lt){Ct&&Xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,_t,O.width,O.height);for(let zt=0;zt<6;zt++){se=D[zt].mipmaps;for(let ce=0;ce<se.length;ce++){let he=se[ce];T.format!==Fi?tt!==null?Ct?Et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ce,0,0,he.width,he.height,tt,he.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ce,_t,he.width,he.height,0,he.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ce,0,0,he.width,he.height,tt,at,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ce,_t,he.width,he.height,0,tt,at,he.data)}}}else{if(se=T.mipmaps,Ct&&Xt){se.length>0&&Jt++;let zt=J(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,_t,zt.width,zt.height)}for(let zt=0;zt<6;zt++)if(G){Ct?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,D[zt].width,D[zt].height,tt,at,D[zt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,_t,D[zt].width,D[zt].height,0,tt,at,D[zt].data);for(let ce=0;ce<se.length;ce++){let Ye=se[ce].image[zt].image;Ct?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ce+1,0,0,Ye.width,Ye.height,tt,at,Ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ce+1,_t,Ye.width,Ye.height,0,tt,at,Ye.data)}}else{Ct?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,tt,at,D[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,_t,tt,at,D[zt]);for(let ce=0;ce<se.length;ce++){let he=se[ce];Ct?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ce+1,0,0,tt,at,he.image[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ce+1,_t,tt,at,he.image[zt])}}}y(T)&&T.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Mt.__version=ut.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function It(A,T,X,ct,ut,Mt){let Pt=r.convert(X.format,X.colorSpace),ft=r.convert(X.type),yt=b(X.internalFormat,Pt,ft,X.normalized,X.colorSpace),Lt=n.get(T),G=n.get(X);if(G.__renderTarget=T,!Lt.__hasExternalTextures){let D=Math.max(1,T.width>>Mt),O=Math.max(1,T.height>>Mt);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,Mt,yt,D,O,T.depth,0,Pt,ft,null):e.texImage2D(ut,Mt,yt,D,O,0,Pt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),U(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,ut,G.__webglTexture,0,W(T)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,ut,G.__webglTexture,Mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(A,T,X){if(i.bindRenderbuffer(i.RENDERBUFFER,A),T.depthBuffer){let ct=T.depthTexture,ut=ct&&ct.isDepthTexture?ct.type:null,Mt=v(T.stencilBuffer,ut),Pt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;U(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,W(T),Mt,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,W(T),Mt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,A)}else{let ct=T.textures;for(let ut=0;ut<ct.length;ut++){let Mt=ct[ut],Pt=r.convert(Mt.format,Mt.colorSpace),ft=r.convert(Mt.type),yt=b(Mt.internalFormat,Pt,ft,Mt.normalized,Mt.colorSpace);U(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,W(T),yt,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,W(T),yt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,yt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Qt(A,T,X){let ct=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=n.get(T.depthTexture);ut.__renderTarget=T;let Mt=ct?T.depthTexture.image[0]:T.depthTexture.image;(!ut.__webglTexture||Mt.width!==T.width||Mt.height!==T.height)&&(Mt.width=T.width,Mt.height=T.height,T.depthTexture.needsUpdate=!0),ct?vt(T.depthTexture,0):dt(T.depthTexture,0);let Pt=ut.__webglTexture,ft=W(T),yt=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,Lt=T.depthTexture.format===vs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===ps)U(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Lt,yt,Pt,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,Lt,yt,Pt,0);else if(T.depthTexture.format===vs)U(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Lt,yt,Pt,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,Lt,yt,Pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ve(A){let T=n.get(A),X=A.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==A.depthTexture){let ct=A.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ct){let ut=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ct.removeEventListener("dispose",ut)};ct.addEventListener("dispose",ut),T.__depthDisposeCallback=ut}T.__boundDepthTexture=ct}if(A.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let ct=0;ct<6;ct++)Qt(T.__webglFramebuffer[ct],A,ct);else A.texture.mipmaps.length>0?Qt(T.__webglFramebuffer[0],A,0):Qt(T.__webglFramebuffer,A,0);else if(X){T.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ct]),T.__webglDepthbuffer[ct]===void 0)T.__webglDepthbuffer[ct]=i.createRenderbuffer(),ue(T.__webglDepthbuffer[ct],A,!1);else{let ut=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=T.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,Mt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ue(T.__webglDepthbuffer,A,!1);else{let ut=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,Mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function L(A,T,X){let ct=n.get(A);T!==void 0&&It(ct.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&ve(A)}function B(A){let T=A.texture,X=n.get(A),ct=n.get(T);A.addEventListener("dispose",k),P(A);let ut=A.textures,Mt=A.isWebGLCubeRenderTarget===!0,Pt=ut.length>1;if(Pt||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=T.version,o.memory.textures++),Mt){X.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(T.mipmaps.length>0){X.__webglFramebuffer[ft]=[];for(let yt=0;yt<T.mipmaps.length;yt++)X.__webglFramebuffer[ft][yt]=i.createFramebuffer()}else X.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(T.mipmaps.length>0){X.__webglFramebuffer=[];for(let ft=0;ft<T.mipmaps.length;ft++)X.__webglFramebuffer[ft]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let ft=0,yt=ut.length;ft<yt;ft++){let Lt=n.get(ut[ft]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&U(A)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ft=0;ft<ut.length;ft++){let yt=ut[ft];X.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[ft]);let Lt=r.convert(yt.format,yt.colorSpace),G=r.convert(yt.type),D=b(yt.internalFormat,Lt,G,yt.normalized,yt.colorSpace,A.isXRRenderTarget===!0),O=W(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,O,D,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,X.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),ue(X.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),jt(i.TEXTURE_CUBE_MAP,T);for(let ft=0;ft<6;ft++)if(T.mipmaps.length>0)for(let yt=0;yt<T.mipmaps.length;yt++)It(X.__webglFramebuffer[ft][yt],A,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,yt);else It(X.__webglFramebuffer[ft],A,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);y(T)?M(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Pt){for(let ft=0,yt=ut.length;ft<yt;ft++){let Lt=ut[ft],G=n.get(Lt),D=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(D=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,G.__webglTexture),jt(D,Lt),It(X.__webglFramebuffer,A,Lt,i.COLOR_ATTACHMENT0+ft,D,0),y(Lt)&&M(D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ft=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,ct.__webglTexture),jt(ft,T),T.mipmaps.length>0)for(let yt=0;yt<T.mipmaps.length;yt++)It(X.__webglFramebuffer[yt],A,T,i.COLOR_ATTACHMENT0,ft,yt);else It(X.__webglFramebuffer,A,T,i.COLOR_ATTACHMENT0,ft,0);y(T)?M(ft):T.mipmaps.length>0&&i.texParameteri(ft,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&ve(A)}function w(A){let T=A.textures;for(let X=0,ct=T.length;X<ct;X++){let ut=T[X];if(y(ut)&&ut.mipmapsAutoUpdate===!0){let Mt=S(A),Pt=n.get(ut).__webglTexture;e.bindTexture(Mt,Pt),M(Mt),e.unbindTexture()}}}let q=[];function V(A){if(A.samples>0){if(U(A)===!1){let T=A.textures,X=A.width,ct=A.height,ut=i.COLOR_BUFFER_BIT,Mt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(A),ft=T.length>1;if(ft)for(let Lt=0;Lt<T.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Lt=0;Lt<T.length;Lt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Lt]);let G=n.get(T[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,G,0)}i.blitFramebuffer(0,0,X,ct,0,0,X,ct,ut,i.NEAREST),l===!0&&(q.length=0,q.push(i.COLOR_ATTACHMENT0+Lt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&q.push(Mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,q))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let Lt=0;Lt<T.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Lt]);let G=n.get(T[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,G,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let T=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function W(A){return Math.min(s.maxSamples,A.samples)}function U(A){let T=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function lt(A){let T=o.render.frame;h.get(A)!==T&&(h.set(A,T),A.update())}function $(A,T){let X=A.colorSpace,ct=A.format,ut=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||X!==Ma&&X!==Ms&&(Ce.getTransfer(X)===Ue?(ct!==Fi||ut!==si)&&pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xe("WebGLTextures: Unsupported texture color space:",X)),T}function J(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Yt,this.resetTextureUnits=gt,this.getTextureUnits=mt,this.setTextureUnits=Ht,this.setTexture2D=dt,this.setTexture2DArray=St,this.setTexture3D=At,this.setTextureCube=vt,this.rebindTextures=L,this.setupRenderTarget=B,this.updateRenderTargetMipmap=w,this.updateMultisampleRenderTarget=V,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=It,this.useMultisampledRTT=U,this.dispose=H}function zM(i,t){function e(n,s=Ms){let r,o=Ce.getTransfer(s);if(n===si)return i.UNSIGNED_BYTE;if(n===hh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Df)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Pf)return i.BYTE;if(n===Lf)return i.SHORT;if(n===Io)return i.UNSIGNED_SHORT;if(n===ch)return i.INT;if(n===Ui)return i.UNSIGNED_INT;if(n===Ti)return i.FLOAT;if(n===Nn)return i.HALF_FLOAT;if(n===Uf)return i.ALPHA;if(n===Ff)return i.RGB;if(n===Fi)return i.RGBA;if(n===ps)return i.DEPTH_COMPONENT;if(n===vs)return i.DEPTH_STENCIL;if(n===fh)return i.RED;if(n===dh)return i.RED_INTEGER;if(n===qs)return i.RG;if(n===ph)return i.RG_INTEGER;if(n===mh)return i.RGBA_INTEGER;if(n===al||n===ll||n===cl||n===hl)if(o===Ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===al)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===al)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ll)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gh||n===xh||n===yh||n===_h)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_h)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vh||n===Mh||n===Sh||n===bh||n===Eh||n===ul||n===Th)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vh||n===Mh)return o===Ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sh)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===bh)return r.COMPRESSED_R11_EAC;if(n===Eh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ul)return r.COMPRESSED_RG11_EAC;if(n===Th)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wh||n===Rh||n===Ah||n===Ch||n===Ih||n===Ph||n===Lh||n===Dh||n===Nh||n===Uh||n===Fh||n===Bh||n===Oh||n===zh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wh)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rh)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ah)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ch)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ih)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ph)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lh)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dh)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nh)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uh)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fh)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bh)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oh)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zh)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hh||n===kh||n===Gh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Hh)return o===Ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vh||n===Wh||n===fl||n===Xh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_r?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var HM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kM=`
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

}`,hd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ua(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new an({vertexShader:HM,fragmentShader:kM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Nt(new ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ud=class extends Zi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",p=new hd,m={},_=e.getContextAttributes(),y=null,M=null,S=[],b=[],v=new bt,E=null,P=null,N=new Hn;N.viewport=new tn;let I=new Hn;I.viewport=new tn;let k=[N,I],K=new eh,F=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let dt=S[z];return dt===void 0&&(dt=new mo,S[z]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(z){let dt=S[z];return dt===void 0&&(dt=new mo,S[z]=dt),dt.getGripSpace()},this.getHand=function(z){let dt=S[z];return dt===void 0&&(dt=new mo,S[z]=dt),dt.getHandSpace()};function nt(z){let dt=b.indexOf(z.inputSource);if(dt===-1)return;let St=S[dt];St!==void 0&&(St.update(z.inputSource,z.frame,c||o),St.dispatchEvent({type:z.type,data:z.inputSource}))}function j(){s.removeEventListener("select",nt),s.removeEventListener("selectstart",nt),s.removeEventListener("selectend",nt),s.removeEventListener("squeeze",nt),s.removeEventListener("squeezestart",nt),s.removeEventListener("squeezeend",nt),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",pt);for(let z=0;z<S.length;z++){let dt=b[z];dt!==null&&(b[z]=null,S[z].disconnect(dt))}F=null,H=null,p.reset();for(let z in m)delete m[z];if(t.setRenderTarget(y),d=null,f=null,u=null,s=null,M=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(v.width,v.height,!1),P!==null){let z=P.camera;z.fov=P.fov,z.zoom=P.zoom,z.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",nt),s.addEventListener("selectstart",nt),s.addEventListener("selectend",nt),s.addEventListener("squeeze",nt),s.addEventListener("squeezestart",nt),s.addEventListener("squeezeend",nt),s.addEventListener("end",j),s.addEventListener("inputsourceschange",pt),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,At=null,vt=null;_.depth&&(vt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=_.stencil?vs:ps,At=_.stencil?_r:Ui);let Ot={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ot),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new vn(f.textureWidth,f.textureHeight,{format:Fi,type:si,depthTexture:new gs(f.textureWidth,f.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let St={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new vn(d.framebufferWidth,d.framebufferHeight,{format:Fi,type:si,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function pt(z){for(let dt=0;dt<z.removed.length;dt++){let St=z.removed[dt],At=b.indexOf(St);At>=0&&(b[At]=null,S[At].disconnect(St))}for(let dt=0;dt<z.added.length;dt++){let St=z.added[dt],At=b.indexOf(St);if(At===-1){for(let Ot=0;Ot<S.length;Ot++)if(Ot>=b.length){b.push(St),At=Ot;break}else if(b[Ot]===null){b[Ot]=St,At=Ot;break}if(At===-1)break}let vt=S[At];vt&&vt.connect(St)}}function Q(z,dt){dt===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(dt.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let dt=z.near,St=z.far;p.texture!==null&&(p.depthNear>0&&(dt=p.depthNear),p.depthFar>0&&(St=p.depthFar)),K.near=I.near=N.near=dt,K.far=I.far=N.far=St,(F!==K.near||H!==K.far)&&(s.updateRenderState({depthNear:K.near,depthFar:K.far}),F=K.near,H=K.far),K.layers.mask=z.layers.mask|6,N.layers.mask=K.layers.mask&-5,I.layers.mask=K.layers.mask&-3;let At=z.parent,vt=K.cameras;Q(K,At);for(let Ot=0;Ot<vt.length;Ot++)Q(vt[Ot],At);K.projectionMatrix.copy(N.projectionMatrix),K.projectionMatrixInverse.copy(N.projectionMatrixInverse),P===null&&z.isPerspectiveCamera&&(P={camera:z,fov:z.fov,zoom:z.zoom}),gt(z,K,At)};function gt(z,dt,St){St===null?z.matrix.copy(dt.matrixWorld):(z.matrix.copy(St.matrixWorld),z.matrix.invert(),z.matrix.multiply(dt.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(dt.projectionMatrix),z.projectionMatrixInverse.copy(dt.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=fo*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(z){l=z,f!==null&&(f.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(K)},this.getCameraTexture=function(z){return m[z]};let mt=null;function Ht(z,dt){if(h=dt.getViewerPose(c||o),g=dt,h!==null){let St=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let At=!1;St.length!==K.cameras.length&&(K.cameras.length=0,At=!0);for(let Wt=0;Wt<St.length;Wt++){let jt=St[Wt],te=null;if(d!==null)te=d.getViewport(jt);else{let st=u.getViewSubImage(f,jt);te=st.viewport,Wt===0&&(t.setRenderTargetTextures(M,st.colorTexture,st.depthStencilTexture),t.setRenderTarget(M))}let xt=k[Wt];xt===void 0&&(xt=new Hn,xt.layers.enable(Wt),xt.viewport=new tn,k[Wt]=xt),xt.matrix.fromArray(jt.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(jt.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(te.x,te.y,te.width,te.height),Wt===0&&(K.matrix.copy(xt.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),At===!0&&K.cameras.push(xt)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Wt=u.getDepthInformation(St[0]);Wt&&Wt.isValid&&Wt.texture&&p.init(Wt,s.renderState)}if(vt&&vt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Wt=0;Wt<St.length;Wt++){let jt=St[Wt].camera;if(jt){let te=m[jt];te||(te=new Ua,m[jt]=te);let xt=u.getCameraImage(jt);te.sourceTexture=xt}}}}for(let St=0;St<S.length;St++){let At=b[St],vt=S[St];At!==null&&vt!==void 0&&vt.update(At,dt,c||o)}mt&&mt(z,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),g=null}let Yt=new nm;Yt.setAnimationLoop(Ht),this.setAnimationLoop=function(z){mt=z},this.dispose=function(){}}},GM=new fe,fm=new _e;fm.set(-1,0,0,0,1,0,0,0,1);function VM(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Yf(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,y,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,_,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Mn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Mn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=t.get(m),y=_.envMap,M=_.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(GM.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(fm),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Mn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function WM(i,t,e,n){let s={},r={};function o(_,y){let M=y.program;n.uniformBlockBinding(_,M,s[_.id])}function a(_,y){let M=s[_.id];M===void 0&&(g(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",p));let S=y.program;n.updateUBOMapping(_,S);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let y=i.createBuffer(),M=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(_){let y=s[_.id],M=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let b=0,v=M.length;b<v;b++){let E=M[b];if(Array.isArray(E))for(let P=0,N=E.length;P<N;P++)h(E[P],b,P,S);else h(E,b,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,y,M,S){if(f(_,y,M,S)===!0){let b=_.__offset,v=_.value;if(Array.isArray(v)){let E=0;for(let P=0;P<v.length;P++){let N=v[P],I=x(N,!0);u(N,_.__data,E),E+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function u(_,y,M){typeof _=="number"||typeof _=="boolean"?y[M]=_:_.isMatrix3?(y[M]=_.elements[0],y[M+1]=_.elements[1],y[M+2]=_.elements[2],y[M+3]=0,y[M+4]=_.elements[3],y[M+5]=_.elements[4],y[M+6]=_.elements[5],y[M+7]=0,y[M+8]=_.elements[6],y[M+9]=_.elements[7],y[M+10]=_.elements[8],y[M+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-M),M):_.toArray(y,M)}function f(_,y,M,S){let b=_.value,v=y+"_"+M;if(Array.isArray(b)){S[v]===void 0&&(S[v]=[]);let E=S[v],P=!1;for(let N=0;N<b.length;N++)d(b[N],E,N)===!0&&(P=!0);return P}return d(b,S,v)}function d(_,y,M){if(y[M]===void 0)return typeof _=="number"||typeof _=="boolean"?y[M]=_:ArrayBuffer.isView(_)?y[M]=_.slice():y[M]=_.clone(),!0;{let S=y[M];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return y[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function g(_){let y=_.uniforms,M=0,S=16;for(let v=0,E=y.length;v<E;v++){let P=Array.isArray(y[v])?y[v]:[y[v]];for(let N=0,I=P.length;N<I;N++){let k=P[N],K=Array.isArray(k.value)?k.value:[k.value],F=Array.isArray(y[v])||Array.isArray(k.value),H=M;for(let j=0,pt=K.length;j<pt;j++){let Q=K[j],gt=x(Q,F),mt=M%S,Ht=mt%gt.boundary,Yt=mt+Ht;M+=Ht,Yt!==0&&S-Yt<gt.storage&&(M+=S-Yt),j===0&&(H=M),M+=gt.storage}let nt=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new nt((M-H)/Float32Array.BYTES_PER_ELEMENT),k.__offset=H}}let b=M%S;return b>0&&(M+=S-b),_.__size=M,_.__cache={},this}function x(_,y){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):pe("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(_){let y=_.target;y.removeEventListener("dispose",p),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:m}}var XM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ts=null;function qM(){return ts===null&&(ts=new Ia(XM,16,16,qs,Nn),ts.name="DFG_LUT",ts.minFilter=Yn,ts.magFilter=Yn,ts.wrapS=_i,ts.wrapT=_i,ts.generateMipmaps=!1,ts.needsUpdate=!0),ts}var $h=class{constructor(t={}){let{canvas:e=b0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=si}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let x=d,p=new Set([mh,ph,dh]),m=new Set([si,Ui,Io,_r,hh,uh]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},S=null,b=null,v=[],E=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,I=!1,k=null,K=null,F=null,H=null;this._outputColorSpace=Ge;let nt=0,j=0,pt=null,Q=-1,gt=null,mt=new tn,Ht=new tn,Yt=null,z=new le(0),dt=0,St=e.width,At=e.height,vt=1,Ot=null,ae=null,Wt=new tn(0,0,St,At),jt=new tn(0,0,St,At),te=!1,xt=new Hs,st=new Dc,Tt=!1,kt=!1,It=new fe,ue=new R,Qt=new tn,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},L=!1;function B(){return pt===null?vt:1}let w=n;function q(C,Z){return e.getContext(C,Z)}let V,W,U,lt,$,J,A,T,X,ct,ut,Mt,Pt,ft,yt,Lt,G,D,O,tt,at,_t,Ct;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",se,!1),e.addEventListener("webglcontextcreationerror",zt,!1),w===null){let Z="webgl2";if(w=q(Z,C),w===null)throw q(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(C){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),xe("WebGLRenderer: "+C.message),C}function Xt(){V=new iv(w),V.init(),at=new zM(w,V),W=new q_(w,V,t,at),U=new BM(w,V),W.reversedDepthBuffer&&f&&U.buffers.depth.setReversed(!0),K=w.createFramebuffer(),F=w.createFramebuffer(),H=w.createFramebuffer(),lt=new ov(w),$=new bM,J=new OM(w,V,U,$,W,at,lt),A=new nv(N),T=new l1(w),_t=new W_(w,T),X=new sv(w,T,lt,_t),ct=new lv(w,X,T,_t,lt),D=new av(w,W,J),yt=new Y_($),ut=new SM(N,A,V,W,_t,yt),Mt=new VM(N,$),Pt=new TM,ft=new PM(V),G=new V_(N,A,U,ct,g,l),Lt=new FM(N,ct,W),Ct=new WM(w,lt,W,U),O=new X_(w,V,lt),tt=new rv(w,V,lt),lt.programs=ut.programs,N.capabilities=W,N.extensions=V,N.properties=$,N.renderLists=Pt,N.shadowMap=Lt,N.state=U,N.info=lt}x!==si&&(P=new hv(x,e.width,e.height,a,s,r));let Et=new ud(N,w);this.xr=Et,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let C=V.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=V.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(C){C!==void 0&&(vt=C,this.setSize(St,At,!1))},this.getSize=function(C){return C.set(St,At)},this.setSize=function(C,Z,ht=!0){if(Et.isPresenting){pe("WebGLRenderer: Can't change size while VR device is presenting.");return}St=C,At=Z,e.width=Math.floor(C*vt),e.height=Math.floor(Z*vt),ht===!0&&(e.style.width=C+"px",e.style.height=Z+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(St*vt,At*vt).floor()},this.setDrawingBufferSize=function(C,Z,ht){St=C,At=Z,vt=ht,e.width=Math.floor(C*ht),e.height=Math.floor(Z*ht),this.setViewport(0,0,C,Z)},this.setEffects=function(C){if(x===si){xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let Z=0;Z<C.length;Z++)if(C[Z].isOutputPass===!0){pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(mt)},this.getViewport=function(C){return C.copy(Wt)},this.setViewport=function(C,Z,ht,rt){C.isVector4?Wt.set(C.x,C.y,C.z,C.w):Wt.set(C,Z,ht,rt),U.viewport(mt.copy(Wt).multiplyScalar(B()).round())},this.getScissor=function(C){return C.copy(jt)},this.setScissor=function(C,Z,ht,rt){C.isVector4?jt.set(C.x,C.y,C.z,C.w):jt.set(C,Z,ht,rt),U.scissor(Ht.copy(jt).multiplyScalar(B()).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(C){U.setScissorTest(te=C)},this.setOpaqueSort=function(C){Ot=C},this.setTransparentSort=function(C){ae=C},this.getClearColor=function(C){return C.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(C=!0,Z=!0,ht=!0){let rt=0;if(C){let ot=!1;if(pt!==null){let Bt=pt.texture.format;ot=p.has(Bt)}if(ot){let Bt=pt.texture.type,Kt=m.has(Bt),Gt=G.getClearColor(),$t=G.getClearAlpha(),ie=Gt.r,be=Gt.g,Ie=Gt.b;Kt?(_[0]=ie,_[1]=be,_[2]=Ie,_[3]=$t,w.clearBufferuiv(w.COLOR,0,_)):(y[0]=ie,y[1]=be,y[2]=Ie,y[3]=$t,w.clearBufferiv(w.COLOR,0,y))}else rt|=w.COLOR_BUFFER_BIT}Z&&(rt|=w.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ht&&(rt|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),rt!==0&&w.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),k=C},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),G.dispose(),Pt.dispose(),ft.dispose(),J.dispose(),$.dispose(),A.dispose(),ct.dispose(),X.dispose(),_t.dispose(),Ct.dispose(),ut.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",Pn),Et.removeEventListener("sessionend",Y),it.stop()};function Jt(C){C.preventDefault(),Ea("WebGLRenderer: Context Lost."),I=!0}function se(){Ea("WebGLRenderer: Context Restored."),I=!1;let C=lt.autoReset,Z=Lt.enabled,ht=Lt.autoUpdate,rt=Lt.needsUpdate,ot=Lt.type;Xt(),lt.autoReset=C,Lt.enabled=Z,Lt.autoUpdate=ht,Lt.needsUpdate=rt,Lt.type=ot}function zt(C){xe("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ce(C){let Z=C.target;Z.removeEventListener("dispose",ce),he(Z)}function he(C){Ye(C),$.remove(C)}function Ye(C){let Z=$.get(C).programs;Z!==void 0&&(Z.forEach(function(ht){ut.releaseProgram(ht)}),C.isShaderMaterial&&ut.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,ht,rt,ot,Bt){Z===null&&(Z=ve);let Kt=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,Gt=fn(C,Z,ht,rt,ot);U.setMaterial(rt,Kt);let $t=ht.index,ie=1;if(rt.wireframe===!0){if($t=X.getWireframeAttribute(ht),$t===void 0)return;ie=2}let be=ht.drawRange,Ie=ht.attributes.position,ee=be.start*ie,Pe=(be.start+be.count)*ie;Bt!==null&&(ee=Math.max(ee,Bt.start*ie),Pe=Math.min(Pe,(Bt.start+Bt.count)*ie)),$t!==null?(ee=Math.max(ee,0),Pe=Math.min(Pe,$t.count)):Ie!=null&&(ee=Math.max(ee,0),Pe=Math.min(Pe,Ie.count));let dn=Pe-ee;if(dn<0||dn===1/0)return;_t.setup(ot,rt,Gt,ht,$t);let We,ke=O;if($t!==null&&(We=T.get($t),ke=tt,ke.setIndex(We)),ot.isMesh)rt.wireframe===!0?(U.setLineWidth(rt.wireframeLinewidth*B()),ke.setMode(w.LINES)):ke.setMode(w.TRIANGLES);else if(ot.isLine){let Fn=rt.linewidth;Fn===void 0&&(Fn=1),U.setLineWidth(Fn*B()),ot.isLineSegments?ke.setMode(w.LINES):ot.isLineLoop?ke.setMode(w.LINE_LOOP):ke.setMode(w.LINE_STRIP)}else ot.isPoints?ke.setMode(w.POINTS):ot.isSprite&&ke.setMode(w.TRIANGLES);if(ot.isBatchedMesh)if(V.get("WEBGL_multi_draw"))ke.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let Fn=ot._multiDrawStarts,ne=ot._multiDrawCounts,Xn=ot._multiDrawCount,Oe=$t?T.get($t).bytesPerElement:1,sr=$.get(rt).currentProgram.getUniforms();for(let Bn=0;Bn<Xn;Bn++)sr.setValue(w,"_gl_DrawID",Bn),ke.render(Fn[Bn]/Oe,ne[Bn])}else if(ot.isInstancedMesh)ke.renderInstances(ee,dn,ot.count);else if(ht.isInstancedBufferGeometry){let Fn=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,ne=Math.min(ht.instanceCount,Fn);ke.renderInstances(ee,dn,ne)}else ke.render(ee,dn)};function Ze(C,Z,ht,rt){k!==null&&C.isNodeMaterial&&k.setObject(rt,C),Tt===!0&&yt.setState(C,ht,!1),C.transparent===!0&&C.side===Qe&&C.forceSinglePass===!1?(C.side=Mn,C.needsUpdate=!0,Re(C,Z,rt),C.side=Xs,C.needsUpdate=!0,Re(C,Z,rt),C.side=Qe):Re(C,Z,rt)}this.compile=function(C,Z,ht=null){ht===null&&(ht=C),k!==null&&k.renderStart(C,Z,ht),b=ft.get(ht),b.init(Z),E.push(b),ht.traverseVisible(function(ot){ot.isLight&&ot.layers.test(Z.layers)&&(b.pushLight(ot),ot.castShadow&&b.pushShadow(ot))}),C!==ht&&C.traverseVisible(function(ot){ot.isLight&&ot.layers.test(Z.layers)&&(b.pushLight(ot),ot.castShadow&&b.pushShadow(ot))}),b.setupLights(),k!==null&&k.updateLights(b.state.lightsArray),kt=this.localClippingEnabled,Tt=yt.init(this.clippingPlanes,kt),Tt===!0&&yt.setGlobalState(this.clippingPlanes,Z),k!==null&&Lt.render(b.state.shadowsArray,ht,Z);let rt=new Set;return C.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let Bt=ot.material;if(Bt)if(Array.isArray(Bt))for(let Kt=0;Kt<Bt.length;Kt++){let Gt=Bt[Kt];Ze(Gt,ht,Z,ot),rt.add(Gt)}else Ze(Bt,ht,Z,ot),rt.add(Bt)}),b=E.pop(),k!==null&&k.renderEnd(),rt},this.compileAsync=function(C,Z,ht=null){let rt=this.compile(C,Z,ht);return new Promise(ot=>{function Bt(){if(rt.forEach(function(Kt){let $t=$.get(Kt).currentProgram;($t===void 0||$t.isReady())&&rt.delete(Kt)}),rt.size===0){ot(C);return}setTimeout(Bt,10)}V.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let je=null;function Ve(C){je&&je(C)}function Pn(){it.stop()}function Y(){it.start()}let it=new nm;it.setAnimationLoop(Ve),typeof self<"u"&&it.setContext(self),this.setAnimationLoop=function(C){je=C,Et.setAnimationLoop(C),C===null?it.stop():it.start()},Et.addEventListener("sessionstart",Pn),Et.addEventListener("sessionend",Y),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;k!==null&&k.renderStart(C,Z);let ht=Et.enabled===!0&&Et.isPresenting===!0,rt=P!==null&&(pt===null||ht)&&P.begin(N,pt);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(Z),Z=Et.getCamera()),C.isScene===!0&&C.onBeforeRender(N,C,Z,pt),b=ft.get(C,E.length),b.init(Z),b.state.textureUnits=J.getTextureUnits(),E.push(b),It.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?st.setFromArrayCamera(Z):xt.setFromProjectionMatrix(It,vi,Z.reversedDepth),kt=this.localClippingEnabled,Tt=yt.init(this.clippingPlanes,kt),S=Pt.get(C,v.length),S.init(),v.push(S),this.info.render.frame++,Et.enabled===!0&&Et.isPresenting===!0){let Kt=N.xr.getDepthSensingMesh();Kt!==null&&et(Kt,Z,-1/0,N.sortObjects)}et(C,Z,0,N.sortObjects),S.finish(),k!==null&&k.updateLights(b.state.lightsArray),N.sortObjects===!0&&S.sort(Ot,ae),L=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,L&&G.addToRenderList(S,C),this.info.autoReset===!0&&this.info.reset(),Tt===!0&&yt.beginShadows();let ot=b.state.shadowsArray;if(Lt.render(ot,C,Z),Tt===!0&&yt.endShadows(),(rt&&P.hasRenderPass())===!1){let Kt=S.opaque,Gt=S.transmissive;if(b.setupLights(),Z.isArrayCamera){let $t=Z.cameras;if(Gt.length>0)for(let ie=0,be=$t.length;ie<be;ie++){let Ie=$t[ie];Ft(Kt,Gt,C,Ie)}L&&G.render(C);for(let ie=0,be=$t.length;ie<be;ie++){let Ie=$t[ie];wt(S,C,Ie,Ie.viewport)}}else Gt.length>0&&Ft(Kt,Gt,C,Z),L&&G.render(C),wt(S,C,Z)}pt!==null&&j===0&&(J.updateMultisampleRenderTarget(pt),J.updateRenderTargetMipmap(pt)),rt&&P.end(N),C.isScene===!0&&C.onAfterRender(N,C,Z),_t.resetDefaultState(),Q=-1,gt=null,E.pop(),E.length>0?(b=E[E.length-1],J.setTextureUnits(b.state.textureUnits),Tt===!0&&yt.setGlobalState(N.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?S=v[v.length-1]:S=null,k!==null&&k.renderEnd()};function et(C,Z,ht,rt){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)ht=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)b.pushLight(C),C.castShadow&&b.pushShadow(C);else if(C.isSprite){let Kt=Z.isArrayCamera?st:xt;if(!C.frustumCulled||C.intersectsFrustum(Kt)){rt&&Qt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(It);let Gt=ct.update(C),$t=C.material;$t.visible&&S.push(C,Gt,$t,ht,Qt.z,null,Z)}}else if(C.isMesh||C.isLine||C.isPoints){let Kt=Z.isArrayCamera?st:xt;if(!C.frustumCulled||C.intersectsFrustum(Kt)){let Gt=ct.update(C),$t=C.material;if(rt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Qt.copy(C.boundingSphere.center)):(Gt.boundingSphere===null&&Gt.computeBoundingSphere(),Qt.copy(Gt.boundingSphere.center)),Qt.applyMatrix4(C.matrixWorld).applyMatrix4(It)),Array.isArray($t)){let ie=Gt.groups;for(let be=0,Ie=ie.length;be<Ie;be++){let ee=ie[be],Pe=$t[ee.materialIndex];Pe&&Pe.visible&&S.push(C,Gt,Pe,ht,Qt.z,ee,Z)}}else $t.visible&&S.push(C,Gt,$t,ht,Qt.z,null,Z)}}}let Bt=C.children;for(let Kt=0,Gt=Bt.length;Kt<Gt;Kt++)et(Bt[Kt],Z,ht,rt)}function wt(C,Z,ht,rt){let{opaque:ot,transmissive:Bt,transparent:Kt}=C;b.setupLightsView(ht),Tt===!0&&yt.setGlobalState(N.clippingPlanes,ht),rt&&U.viewport(mt.copy(rt)),ot.length>0&&qt(ot,Z,ht),Bt.length>0&&qt(Bt,Z,ht),Kt.length>0&&qt(Kt,Z,ht),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function Ft(C,Z,ht,rt){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[rt.id]===void 0){let ee=V.has("EXT_color_buffer_half_float")||V.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[rt.id]=new vn(1,1,{generateMipmaps:!0,type:ee?Nn:si,minFilter:_s,samples:Math.max(4,W.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ce.workingColorSpace})}let Bt=b.state.transmissionRenderTarget[rt.id],Kt=rt.viewport||mt;Bt.setSize(Kt.z*N.transmissionResolutionScale,Kt.w*N.transmissionResolutionScale);let Gt=N.getRenderTarget(),$t=N.getActiveCubeFace(),ie=N.getActiveMipmapLevel();N.setRenderTarget(Bt),N.getClearColor(z),dt=N.getClearAlpha(),dt<1&&N.setClearColor(16777215,.5),N.clear(),L&&G.render(ht);let be=N.toneMapping;N.toneMapping=ji;let Ie=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),b.setupLightsView(rt),Tt===!0&&yt.setGlobalState(N.clippingPlanes,rt),qt(C,ht,rt),J.updateMultisampleRenderTarget(Bt),J.updateRenderTargetMipmap(Bt),V.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let Pe=0,dn=Z.length;Pe<dn;Pe++){let We=Z[Pe],{object:ke,geometry:Fn,material:ne,group:Xn}=We;if(ne.side===Qe&&ke.layers.test(rt.layers)){let Oe=ne.side;ne.side=Mn,ne.needsUpdate=!0,re(ke,ht,rt,Fn,ne,Xn),ne.side=Oe,ne.needsUpdate=!0,ee=!0}}ee===!0&&(J.updateMultisampleRenderTarget(Bt),J.updateRenderTargetMipmap(Bt))}N.setRenderTarget(Gt,$t,ie),N.setClearColor(z,dt),Ie!==void 0&&(rt.viewport=Ie),N.toneMapping=be}function qt(C,Z,ht){let rt=Z.isScene===!0?Z.overrideMaterial:null;for(let ot=0,Bt=C.length;ot<Bt;ot++){let Kt=C[ot],{object:Gt,geometry:$t,group:ie}=Kt,be=Kt.material;be.allowOverride===!0&&rt!==null&&(be=rt),Gt.layers.test(ht.layers)&&re(Gt,Z,ht,$t,be,ie)}}function re(C,Z,ht,rt,ot,Bt){k!==null&&ot.isNodeMaterial&&k.setObject(C,ot),C.onBeforeRender(N,Z,ht,rt,ot,Bt),C.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ot.onBeforeRender(N,Z,ht,rt,C,Bt),ot.transparent===!0&&ot.side===Qe&&ot.forceSinglePass===!1?(ot.side=Mn,ot.needsUpdate=!0,N.renderBufferDirect(ht,Z,rt,ot,C,Bt),ot.side=Xs,ot.needsUpdate=!0,N.renderBufferDirect(ht,Z,rt,ot,C,Bt),ot.side=Qe):N.renderBufferDirect(ht,Z,rt,ot,C,Bt),C.onAfterRender(N,Z,ht,rt,ot,Bt)}function Me(C){let Z=0;for(let ht of C)ht.texture!==null&&Z++;return Z}function Re(C,Z,ht){Z.isScene!==!0&&(Z=ve);let rt=$.get(C),ot=b.state.lights,Bt=b.state.shadowsArray,Kt=ot.state.version,Gt=ut.getParameters(C,ot.state,Bt,Z,ht,b.state.lightProbeGridArray),$t=ut.getProgramCacheKey(Gt),ie=rt.programs;rt.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?Z.environment:null,rt.fog=Z.fog;let be=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;rt.envMap=A.get(C.envMap||rt.environment,be),rt.envMapRotation=rt.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,ie===void 0&&(C.addEventListener("dispose",ce),ie=new Map,rt.programs=ie,rt.programVariants=new Map);let Ie=ie.get($t);if(Ie!==void 0){if(rt.currentProgram===Ie&&rt.lightsStateVersion===Kt)return un(C,Gt),Ie}else Gt.uniforms=ut.getUniforms(C),k!==null&&C.isNodeMaterial&&k.build(C,ht,Gt),C.onBeforeCompile(Gt,N),Ie=ut.acquireProgram(Gt,$t),ie.set($t,Ie),rt.uniforms=Gt.uniforms;let ee=rt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ee.clippingPlanes=yt.uniform),un(C,Gt),rt.needsLights=$e(C),rt.lightsStateVersion=Kt,rt.needsLights&&(ee.ambientLightColor.value=ot.state.ambient,ee.lightProbe.value=ot.state.probe,ee.sunLights.value=ot.state.sun,ee.sunLightShadows.value=ot.state.sunShadow,ee.directionalLights.value=ot.state.directional,ee.directionalLightShadows.value=ot.state.directionalShadow,ee.spotLights.value=ot.state.spot,ee.spotLightShadows.value=ot.state.spotShadow,ee.rectAreaLights.value=ot.state.rectArea,ee.ltc_1.value=ot.state.rectAreaLTC1,ee.ltc_2.value=ot.state.rectAreaLTC2,ee.pointLights.value=ot.state.point,ee.pointLightShadows.value=ot.state.pointShadow,ee.hemisphereLights.value=ot.state.hemi,ee.sunShadowMatrix.value=ot.state.sunShadowMatrix,ee.sunShadowCascade.value=ot.state.sunShadowCascade,ee.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,ee.spotLightMatrix.value=ot.state.spotLightMatrix,ee.spotLightMap.value=ot.state.spotLightMap,ee.pointShadowMatrix.value=ot.state.pointShadowMatrix),rt.numLightProbeGrids=Me(b.state.lightProbeGridArray),rt.currentProgram=Ie,rt.uniformsList=null,Ie}function De(C,Z,ht,rt,ot){let Bt=$.get(C),Kt=Bt.currentProgram.id+","+rt+","+ot,Gt=Bt.programVariants.get(Kt);return Gt===void 0?(Gt=Re(C,Z,ht),Bt.programVariants.set(Kt,Gt)):(Bt.currentProgram=Gt,Bt.uniformsList=null,Bt.outputColorSpace=rt,Bt.toneMapping=ot),Gt}function ze(C){if(C.uniformsList===null){let Z=C.currentProgram.getUniforms();C.uniformsList=Po.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function un(C,Z){let ht=$.get(C);ht.outputColorSpace=Z.outputColorSpace,ht.batching=Z.batching,ht.batchingColor=Z.batchingColor,ht.instancing=Z.instancing,ht.instancingColor=Z.instancingColor,ht.instancingMorph=Z.instancingMorph,ht.skinning=Z.skinning,ht.morphTargets=Z.morphTargets,ht.morphNormals=Z.morphNormals,ht.morphColors=Z.morphColors,ht.morphTargetsCount=Z.morphTargetsCount,ht.numClippingPlanes=Z.numClippingPlanes,ht.numIntersection=Z.numClipIntersection,ht.vertexAlphas=Z.vertexAlphas,ht.vertexTangents=Z.vertexTangents,ht.toneMapping=Z.toneMapping}function fn(C,Z,ht,rt,ot){Z.isScene!==!0&&(Z=ve),J.resetTextureUnits();let Bt=Z.fog,Kt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial?Z.environment:null,Gt=pt===null?N.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:Ce.workingColorSpace,$t=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial&&!rt.envMap||rt.isMeshPhongMaterial&&!rt.envMap,ie=A.get(rt.envMap||Kt,$t),be=rt.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,Ie=!!ht.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),ee=!!ht.morphAttributes.position,Pe=!!ht.morphAttributes.normal,dn=!!ht.morphAttributes.color,We=ji;rt.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(We=N.toneMapping);let ke=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,Fn=ke!==void 0?ke.length:0,ne=$.get(rt),Xn=b.state.lights;if(Tt===!0&&(kt===!0||C!==gt)){let sn=C===gt&&rt.id===Q;yt.setState(rt,C,sn)}let Oe=!1,sr=!1;rt.version===ne.__version?ne.needsLights&&ne.lightsStateVersion!==Xn.state.version||ot.isBatchedMesh&&ne.batching===!1||!ot.isBatchedMesh&&ne.batching===!0||ot.isBatchedMesh&&ne.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&ne.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&ne.instancing===!1||!ot.isInstancedMesh&&ne.instancing===!0||ot.isSkinnedMesh&&ne.skinning===!1||!ot.isSkinnedMesh&&ne.skinning===!0||ot.isInstancedMesh&&ne.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&ne.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&ne.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&ne.instancingMorph===!1&&ot.morphTexture!==null||ne.envMap!==ie||rt.fog===!0&&ne.fog!==Bt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==yt.numPlanes||ne.numIntersection!==yt.numIntersection)||ne.vertexAlphas!==be||ne.vertexTangents!==Ie||ne.morphTargets!==ee||ne.morphNormals!==Pe||ne.morphColors!==dn||ne.morphTargetsCount!==Fn||ne.numLightProbeGrids!==Me(b.state.lightProbeGridArray)?Oe=!0:(ne.outputColorSpace!==Gt||ne.toneMapping!==We)&&(sr=!0):(Oe=!0,ne.__version=rt.version);let Bn=ne.currentProgram;(Oe===!0||sr===!0)&&(Bn=sr===!0?De(rt,Z,ot,Gt,We):Re(rt,Z,ot),k&&rt.isNodeMaterial&&k.onUpdateProgram(rt,Bn,ne));let Hl=!1,Ds=!1,rr=!1,Ne=Bn.getUniforms(),Ln=ne.uniforms;if(U.useProgram(Bn.program)&&(Hl=!0,Ds=!0,rr=!0),rt.id!==Q&&(Q=rt.id,Ds=!0),Hl||gt!==C){U.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ne.setValue(w,"projectionMatrix",C.projectionMatrix),Ne.setValue(w,"viewMatrix",C.matrixWorldInverse);let wn=Ne.map.cameraPosition;wn!==void 0&&wn.setValue(w,ue.setFromMatrixPosition(C.matrixWorld)),W.logarithmicDepthBuffer&&Ne.setValue(w,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Ne.setValue(w,"isOrthographic",C.isOrthographicCamera===!0),gt!==C&&(gt=C,Ds=!0,rr=!0)}if(ne.needsLights&&(Xn.state.sunShadowMap.length>0&&Ne.setValue(w,"sunShadowMap",Xn.state.sunShadowMap,J),Xn.state.directionalShadowMap.length>0&&Ne.setValue(w,"directionalShadowMap",Xn.state.directionalShadowMap,J),Xn.state.spotShadowMap.length>0&&Ne.setValue(w,"spotShadowMap",Xn.state.spotShadowMap,J),Xn.state.pointShadowMap.length>0&&Ne.setValue(w,"pointShadowMap",Xn.state.pointShadowMap,J)),ot.isSkinnedMesh){Ne.setOptional(w,ot,"bindMatrix"),Ne.setOptional(w,ot,"bindMatrixInverse");let sn=ot.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Ne.setValue(w,"boneTexture",sn.boneTexture,J))}ot.isBatchedMesh&&(Ne.setOptional(w,ot,"batchingTexture"),Ne.setValue(w,"batchingTexture",ot._matricesTexture,J),Ne.setOptional(w,ot,"batchingIdTexture"),Ne.setValue(w,"batchingIdTexture",ot._indirectTexture,J),Ne.setOptional(w,ot,"batchingColorTexture"),ot._colorsTexture!==null&&Ne.setValue(w,"batchingColorTexture",ot._colorsTexture,J));let Ii=ht.morphAttributes;if((Ii.position!==void 0||Ii.normal!==void 0||Ii.color!==void 0)&&D.update(ot,ht,Bn),(Ds||ne.receiveShadow!==ot.receiveShadow)&&(ne.receiveShadow=ot.receiveShadow,Ne.setValue(w,"receiveShadow",ot.receiveShadow)),(rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial)&&rt.envMap===null&&Z.environment!==null&&(Ln.envMapIntensity.value=Z.environmentIntensity),Ln.dfgLUT!==void 0&&(Ln.dfgLUT.value=qM()),Ds){if(Ne.setValue(w,"toneMappingExposure",N.toneMappingExposure),ne.needsLights&&Se(Ln,rr),Bt&&rt.fog===!0&&Mt.refreshFogUniforms(Ln,Bt),Mt.refreshMaterialUniforms(Ln,rt,vt,At,b.state.transmissionRenderTarget[C.id]),ne.needsLights&&ne.numLightProbeGrids>0){let sn=M,wn=0;for(let os of b.state.lightProbeGridArray)os.texture!==null&&(sn.textures[wn]=os.texture,sn.min[wn]=os.boundingBox.min,sn.max[wn]=os.boundingBox.max,sn.resolution[wn]=os.resolution,wn++);for(let os in sn)sn[os].length=wn;Ln.probesSH.value=sn.textures,Ln.probesMin.value=sn.min,Ln.probesMax.value=sn.max,Ln.probesResolution.value=sn.resolution}Po.upload(w,ze(ne),Ln,J)}if(rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Po.upload(w,ze(ne),Ln,J),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Ne.setValue(w,"center",ot.center),Ne.setValue(w,"modelViewMatrix",ot.modelViewMatrix),Ne.setValue(w,"normalMatrix",ot.normalMatrix),Ne.setValue(w,"modelMatrix",ot.matrixWorld),rt.uniformsGroups!==void 0){let sn=rt.uniformsGroups;for(let wn=0,os=sn.length;wn<os;wn++){let Qd=sn[wn];Ct.update(Qd,Bn),Ct.bind(Qd,Bn)}}return Bn}function Se(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.sunLights.needsUpdate=Z,C.sunLightShadows.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function $e(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return nt},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return pt},this.setRenderTargetTextures=function(C,Z,ht){let rt=$.get(C);rt.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),$.get(C.texture).__webglTexture=Z,$.get(C.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:ht,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Z){let ht=$.get(C);ht.__webglFramebuffer=Z,ht.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(C,Z=0,ht=0){pt=C,nt=Z,j=ht;let rt=null,ot=!1,Bt=!1;if(C){let Gt=$.get(C);if(Gt.__useDefaultFramebuffer!==void 0){U.bindFramebuffer(w.FRAMEBUFFER,Gt.__webglFramebuffer),mt.copy(C.viewport),Ht.copy(C.scissor),Yt=C.scissorTest,U.viewport(mt),U.scissor(Ht),U.setScissorTest(Yt),Q=-1;return}else if(Gt.__webglFramebuffer===void 0)J.setupRenderTarget(C);else if(Gt.__hasExternalTextures)J.rebindTextures(C,$.get(C.texture).__webglTexture,$.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let be=C.depthTexture;if(Gt.__boundDepthTexture!==be){if(be!==null&&$.has(be)&&(C.width!==be.image.width||C.height!==be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(C)}}let $t=C.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Bt=!0);let ie=$.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ie[Z])?rt=ie[Z][ht]:rt=ie[Z],ot=!0):C.samples>0&&J.useMultisampledRTT(C)===!1?rt=$.get(C).__webglMultisampledFramebuffer:Array.isArray(ie)?rt=ie[ht]:rt=ie,mt.copy(C.viewport),Ht.copy(C.scissor),Yt=C.scissorTest}else mt.copy(Wt).multiplyScalar(vt).floor(),Ht.copy(jt).multiplyScalar(vt).floor(),Yt=te;if(ht!==0&&(rt=K),U.bindFramebuffer(w.FRAMEBUFFER,rt)&&U.drawBuffers(C,rt),U.viewport(mt),U.scissor(Ht),U.setScissorTest(Yt),ot){let Gt=$.get(C.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Gt.__webglTexture,ht)}else if(Bt){let Gt=Z;for(let $t=0;$t<C.textures.length;$t++){let ie=$.get(C.textures[$t]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+$t,ie.__webglTexture,ht,Gt)}}else if(C!==null&&ht!==0){let Gt=$.get(C.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Gt.__webglTexture,ht)}Q=-1};function Un(C){let Z=$.get(C);return(Z.__readFormat!==C.format||Z.__readType!==C.type)&&(Z.__readFormat=C.format,Z.__readType=C.type,Z.__formatReadable=W.textureFormatReadable(C.format),Z.__typeReadable=W.textureTypeReadable(C.type)),Z}this.readRenderTargetPixels=function(C,Z,ht,rt,ot,Bt,Kt,Gt=0){if(!(C&&C.isWebGLRenderTarget)){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=$.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Kt!==void 0&&($t=$t[Kt],Array.isArray($t)&&($t=$t[0])),$t){U.bindFramebuffer(w.FRAMEBUFFER,$t);try{let ie=C.textures[Gt],be=ie.format,Ie=ie.type;C.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Gt);let ee=Un(ie);if(ee.__formatReadable===!1){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ee.__typeReadable===!1){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-rt&&ht>=0&&ht<=C.height-ot&&w.readPixels(Z,ht,rt,ot,at.convert(be),at.convert(Ie),Bt)}finally{let ie=pt!==null?$.get(pt).__webglFramebuffer:null;U.bindFramebuffer(w.FRAMEBUFFER,ie)}}},this.readRenderTargetPixelsAsync=async function(C,Z,ht,rt,ot,Bt,Kt,Gt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=$.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Kt!==void 0&&($t=$t[Kt],Array.isArray($t)&&($t=$t[0])),$t)if(Z>=0&&Z<=C.width-rt&&ht>=0&&ht<=C.height-ot){U.bindFramebuffer(w.FRAMEBUFFER,$t);let ie=C.textures[Gt],be=ie.format,Ie=ie.type;C.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Gt);let ee=Un(ie);if(ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pe=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,Pe),w.bufferData(w.PIXEL_PACK_BUFFER,Bt.byteLength,w.STREAM_READ),w.readPixels(Z,ht,rt,ot,at.convert(be),at.convert(Ie),0),w.bindBuffer(w.PIXEL_PACK_BUFFER,null);let dn=pt!==null?$.get(pt).__webglFramebuffer:null;U.bindFramebuffer(w.FRAMEBUFFER,dn);let We=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await T0(w,We,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,Pe),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,Bt),w.bindBuffer(w.PIXEL_PACK_BUFFER,null),w.deleteBuffer(Pe),w.deleteSync(We),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Z=null,ht=0){let rt=Math.pow(2,-ht),ot=Math.floor(C.image.width*rt),Bt=Math.floor(C.image.height*rt),Kt=Z!==null?Z.x:0,Gt=Z!==null?Z.y:0;J.setTexture2D(C,0),w.copyTexSubImage2D(w.TEXTURE_2D,ht,0,0,Kt,Gt,ot,Bt),U.unbindTexture()},this.copyTextureToTexture=function(C,Z,ht=null,rt=null,ot=0,Bt=0){let Kt,Gt,$t,ie,be,Ie,ee,Pe,dn,We=C.isCompressedTexture?C.mipmaps[Bt]:C.image;if(ht!==null)Kt=ht.max.x-ht.min.x,Gt=ht.max.y-ht.min.y,$t=ht.isBox3?ht.max.z-ht.min.z:1,ie=ht.min.x,be=ht.min.y,Ie=ht.isBox3?ht.min.z:0;else{let Ne=Math.pow(2,-ot);Kt=Math.floor(We.width*Ne),Gt=Math.floor(We.height*Ne),C.isDataArrayTexture?$t=We.depth:C.isData3DTexture?$t=Math.floor(We.depth*Ne):$t=1,ie=0,be=0,Ie=0}rt!==null?(ee=rt.x,Pe=rt.y,dn=rt.z):(ee=0,Pe=0,dn=0);let ke=at.convert(Z.format),Fn=at.convert(Z.type),ne;Z.isData3DTexture?(J.setTexture3D(Z,0),ne=w.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(J.setTexture2DArray(Z,0),ne=w.TEXTURE_2D_ARRAY):(J.setTexture2D(Z,0),ne=w.TEXTURE_2D),U.activeTexture(w.TEXTURE0),U.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,Z.flipY),U.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),U.pixelStorei(w.UNPACK_ALIGNMENT,Z.unpackAlignment);let Xn=U.getParameter(w.UNPACK_ROW_LENGTH),Oe=U.getParameter(w.UNPACK_IMAGE_HEIGHT),sr=U.getParameter(w.UNPACK_SKIP_PIXELS),Bn=U.getParameter(w.UNPACK_SKIP_ROWS),Hl=U.getParameter(w.UNPACK_SKIP_IMAGES);U.pixelStorei(w.UNPACK_ROW_LENGTH,We.width),U.pixelStorei(w.UNPACK_IMAGE_HEIGHT,We.height),U.pixelStorei(w.UNPACK_SKIP_PIXELS,ie),U.pixelStorei(w.UNPACK_SKIP_ROWS,be),U.pixelStorei(w.UNPACK_SKIP_IMAGES,Ie);let Ds=C.isDataArrayTexture||C.isData3DTexture,rr=Z.isDataArrayTexture||Z.isData3DTexture;if(C.isDepthTexture){let Ne=$.get(C),Ln=$.get(Z),Ii=$.get(Ne.__renderTarget),sn=$.get(Ln.__renderTarget);U.bindFramebuffer(w.READ_FRAMEBUFFER,Ii.__webglFramebuffer),U.bindFramebuffer(w.DRAW_FRAMEBUFFER,sn.__webglFramebuffer);for(let wn=0;wn<$t;wn++)Ds&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,$.get(C).__webglTexture,ot,Ie+wn),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,$.get(Z).__webglTexture,Bt,dn+wn)),w.blitFramebuffer(ie,be,ie+Kt,be+Gt,ee,Pe,ee+Kt,Pe+Gt,w.DEPTH_BUFFER_BIT,w.NEAREST);U.bindFramebuffer(w.READ_FRAMEBUFFER,null),U.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(ot!==0||C.isRenderTargetTexture||$.has(C)){let Ne=$.get(C),Ln=$.get(Z);U.bindFramebuffer(w.READ_FRAMEBUFFER,F),U.bindFramebuffer(w.DRAW_FRAMEBUFFER,H);for(let Ii=0;Ii<$t;Ii++)Ds?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ne.__webglTexture,ot,Ie+Ii):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Ne.__webglTexture,ot),rr?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ln.__webglTexture,Bt,dn+Ii):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Ln.__webglTexture,Bt),ot!==0?w.blitFramebuffer(ie,be,ie+Kt,be+Gt,ee,Pe,ee+Kt,Pe+Gt,w.COLOR_BUFFER_BIT,w.NEAREST):rr?w.copyTexSubImage3D(ne,Bt,ee,Pe,dn+Ii,ie,be,Kt,Gt):w.copyTexSubImage2D(ne,Bt,ee,Pe,ie,be,Kt,Gt);U.bindFramebuffer(w.READ_FRAMEBUFFER,null),U.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else rr?C.isDataTexture||C.isData3DTexture?w.texSubImage3D(ne,Bt,ee,Pe,dn,Kt,Gt,$t,ke,Fn,We.data):Z.isCompressedArrayTexture?w.compressedTexSubImage3D(ne,Bt,ee,Pe,dn,Kt,Gt,$t,ke,We.data):w.texSubImage3D(ne,Bt,ee,Pe,dn,Kt,Gt,$t,ke,Fn,We):C.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,Bt,ee,Pe,Kt,Gt,ke,Fn,We.data):C.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,Bt,ee,Pe,We.width,We.height,ke,We.data):w.texSubImage2D(w.TEXTURE_2D,Bt,ee,Pe,Kt,Gt,ke,Fn,We);U.pixelStorei(w.UNPACK_ROW_LENGTH,Xn),U.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Oe),U.pixelStorei(w.UNPACK_SKIP_PIXELS,sr),U.pixelStorei(w.UNPACK_SKIP_ROWS,Bn),U.pixelStorei(w.UNPACK_SKIP_IMAGES,Hl),Bt===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&w.generateMipmap(ne),U.unbindTexture()},this.initRenderTarget=function(C){$.get(C).__webglFramebuffer===void 0&&J.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?J.setTextureCube(C,0):C.isData3DTexture?J.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?J.setTexture2DArray(C,0):J.setTexture2D(C,0),U.unbindTexture()},this.resetState=function(){nt=0,j=0,pt=null,U.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}};var de=i=>document.getElementById(i),No=new R,YM=new R,dm=new Ke,Qh=class{constructor(t,e,n){this.settings=t,this.input=e,this.audio=n,this.game=null,this.admin=null,this.messages=[],this.damageFlash=0,this.adminReturn="main",this.el={hud:de("hud"),shield:de("bar-shield"),hull:de("bar-hull"),boost:de("bar-boost"),heat:de("bar-heat"),heatLabel:de("heat-label"),speed:de("speed"),throttle:de("bar-throttle"),missiles:de("missiles"),missileCount:de("missile-count"),score:de("score"),lives:de("lives"),cruisers:de("cruisers-left"),fightersCount:de("fighters-count"),status:de("status"),msgs:de("messages"),target:de("target-box"),targetName:de("target-name"),targetDist:de("target-dist"),targetHp:de("target-hp"),lead:de("lead-pip"),arrow:de("target-arrow"),lock:de("lock-indicator"),damage:de("damage-flash"),radar:de("radar"),mainMenu:de("main-menu"),pauseMenu:de("pause-menu"),endMenu:de("end-menu"),adminPanel:de("admin-panel"),endTitle:de("end-title"),endStats:de("end-stats"),padStatus:de("pad-status-menu"),crosshair:de("crosshair"),targetInfo:de("target-info"),squadCount:de("squad-count"),squadOrder:de("squad-order"),stationHp:de("station-hp"),brackets:de("brackets"),holoShield:de("holo-shield"),holoHull:de("holo-hull"),holoSpeed:de("holo-speed"),holoWeapons:de("holo-weapons-state"),holoFoils:de("holo-foils-state"),holoReticle:document.querySelector("#holo-svg .reticle"),missileWarn:de("missile-warn"),drift:de("drift-ind"),cmCount:de("cm-count")},this.powerPips=["pw-e","pw-w","pw-s"].map(s=>{let r=de(s),o=[];for(let a=0;a<4;a++){let l=document.createElement("span");l.className="pip",r.appendChild(l),o.push(l)}return o}),this.lockBeep=0,this.bracketPool=[],this.radarCtx=this.el.radar.getContext("2d");for(let s=0;s<Rt.missile.max;s++){let r=document.createElement("div");r.className="missile-icon",this.el.missiles.appendChild(r)}this.missileIcons=[...this.el.missiles.children],de("btn-start").onclick=()=>this.startGame(),de("btn-admin-main").onclick=()=>this.openAdmin("main"),de("btn-resume").onclick=()=>this.resume(),de("btn-admin-pause").onclick=()=>this.openAdmin("pause"),de("btn-quit").onclick=()=>this.toMainMenu(),de("btn-restart").onclick=()=>this.startGame(),de("btn-end-menu").onclick=()=>this.toMainMenu()}bindingHint(t){let e=this.settings.keys[t],n=[];return e&&e[0]&&n.push(na(e[0])),this.input.gamepadConnected&&this.settings.pad[t]&&n.push(ia(this.settings.pad[t])),n.join(" / ")||"\u2014"}show(t,e){t.classList.toggle("hidden",!e)}startGame(){this.audio.init(),this.show(this.el.mainMenu,!1),this.show(this.el.pauseMenu,!1),this.show(this.el.endMenu,!1),this.show(this.el.adminPanel,!1),this.show(this.el.hud,!0),this.clearMessages(),this.game.newGame()}showPause(){this.game.state="paused",this.audio.setEngine(!1,0,!1),this.show(this.el.pauseMenu,!0)}resume(){this.audio.init(),this.show(this.el.pauseMenu,!1),this.show(this.el.adminPanel,!1),this.game.state="playing"}toMainMenu(){this.show(this.el.pauseMenu,!1),this.show(this.el.endMenu,!1),this.show(this.el.adminPanel,!1),this.show(this.el.hud,!1),this.show(this.el.mainMenu,!0),this.audio.setEngine(!1,0,!1),this.game.state="menu",this.game.buildWorld(),this.game.player.mesh.visible=!1,this.clearMessages()}showEnd(t,e){this.show(this.el.hud,!1),this.show(this.el.endMenu,!0),this.el.endTitle.textContent=t?"SIEG! Alle Zerst\xF6rer vernichtet":e.endReason==="station"?"MISSION GESCHEITERT \u2013 Station verloren":"MISSION GESCHEITERT",this.el.endTitle.className=t?"good":"alert";let n=e.kills;this.el.endStats.innerHTML=`Punkte: <b>${e.player.score}</b><br>Zerst\xF6rer: ${n.cruisers} \xB7 J\xE4ger: ${n.fighters} \xB7 Gesch\xFCtzt\xFCrme: ${n.turrets} \xB7 Teilsysteme: ${n.subsystems}<br>Absch\xFCsse der Staffel: ${n.squad} \xB7 Fl\xFCgelm\xE4nner \xFCbrig: ${e.wingmen.filter(s=>s.alive).length} / ${Rt.wingman.count}<br>`+(e.station?`Station: ${Math.max(0,Math.round(100*e.station.hp/e.station.maxHp))} %<br>`:"")+`Einsatzzeit: ${Math.floor(e.time/60)}:${String(Math.floor(e.time%60)).padStart(2,"0")}`}openAdmin(t){this.adminReturn=t,this.audio.init(),this.show(this.el.mainMenu,!1),this.show(this.el.pauseMenu,!1),this.admin.open(),this.show(this.el.adminPanel,!0)}closeAdmin(){this.admin.close(),this.show(this.el.adminPanel,!1),this.adminReturn==="pause"?this.show(this.el.pauseMenu,!0):this.show(this.el.mainMenu,!0)}adminOpen(){return!this.el.adminPanel.classList.contains("hidden")}updateMenus(){let t=this.game;if(this.adminOpen()){this.admin.tick();return}t.state==="menu"?(this.el.padStatus.textContent=this.input.gamepadConnected?"\u{1F3AE} Gamepad verbunden \u2013 Start/Feuer-Taste zum Starten":"Kein Gamepad erkannt (Taste am Gamepad dr\xFCcken, um es zu aktivieren)",(this.input.pressed("pause")||this.input.pressed("fireMissile"))&&this.startGame()):(t.state==="victory"||t.state==="gameover")&&(this.input.pressed("fireMissile")&&this.startGame(),this.input.pressed("pause")&&this.toMainMenu())}message(t,e=2.5,n="",s=null){if(s){let o=this.messages.find(a=>a.key===s);if(o){o.t=e;return}}let r=document.createElement("div");for(r.className="msg "+n,r.textContent=t,this.el.msgs.appendChild(r),this.messages.push({div:r,t:e,key:s});this.messages.length>5;)this.messages.shift().div.remove()}clearMessages(){for(let t of this.messages)t.div.remove();this.messages=[]}flashDamage(){this.damageFlash=.5}update(t,e){let n=t.player,s=Rt.player,r=this.el;for(let u=this.messages.length-1;u>=0;u--){let f=this.messages[u];f.t-=e,f.div.style.opacity=Math.min(1,f.t*2),f.t<=0&&(f.div.remove(),this.messages.splice(u,1))}this.damageFlash=Math.max(0,this.damageFlash-e),r.damage.style.opacity=this.damageFlash,r.shield.style.width=100*Math.max(0,n.shield)/n.maxShield+"%",r.hull.style.width=100*Math.max(0,n.hull)/s.hullMax+"%",r.hull.classList.toggle("critical",n.hull<30),r.boost.style.width=100*n.boost/s.boostMax+"%",r.heat.style.width=n.heat+"%",r.heat.classList.toggle("overheat",n.overheated),r.heatLabel.textContent=n.overheated?"LASER \xDCBERHITZT":"LASER-HITZE",r.speed.textContent=Math.round(n.speed),r.throttle.style.width=n.throttle*100+"%",r.missileCount.textContent=n.missiles+" / "+Rt.missile.max,this.missileIcons.forEach((u,f)=>u.classList.toggle("empty",f>=n.missiles)),r.score.textContent=n.score,r.lives.textContent="\u25B2".repeat(Math.max(0,n.lives));let o=t.cruisers.filter(u=>u.alive).length;r.cruisers.textContent=o+" / "+t.cruisers.length,r.fightersCount.textContent=t.fighters.length;let a=t.wingmen.filter(u=>u.alive);r.squadCount.textContent=a.length+" / "+Rt.wingman.count;let l={free:"FREI",attack:"ANGRIFF",cover:"DECKUNG",defend:"STATION"};if(r.squadOrder.textContent=a.length&&l[a[0].order]||"",t.station){let u=Math.max(0,Math.round(100*t.station.hp/t.station.maxHp));r.stationHp.textContent=u+" %",r.stationHp.style.color=u<30?"#ff6a50":u<60?"#ffd040":"#7fffb0"}let c="",h="";t.playerInOwnHangar&&n.alive?(c="HANGAR \xB7 TR\xC4GER BASTION \u2013 Raketen & Rumpf werden aufgef\xFCllt",h="good"):t.enemyHangar?(c="FEINDLICHER HANGAR \xB7 NUR RAKETEN \u2013 Reaktor zerst\xF6ren!",h="alert"):n.missiles===0&&(c="RAKETEN LEER \u2013 zur\xFCck zum Hangar des Tr\xE4gers",h="warn"),r.status.textContent=c,r.status.className=h,r.crosshair.classList.toggle("blocked",!!t.enemyHangar),this.updatePower(t,e),document.getElementById("hud").classList.toggle("cockpit",t.cameraMode==="cockpit"),this.updateTarget(t),this.updateBrackets(t),this.drawRadar(t),t.cameraMode==="cockpit"&&this.updateHolo(t)}updatePower(t,e){let n=t.player,s=this.el;this.powerPips.forEach((l,c)=>{let h=Math.round(n.power[c]);l.forEach((u,f)=>u.classList.toggle("on",f<h))}),s.cmCount.textContent=n.countermeasures+" / "+Rt.countermeasure.max,this.show(s.drift,n.alive&&n.drifting);let r=1/0;for(let l of t.enemyMissiles)l.alive&&l.target===n&&(r=Math.min(r,l.mesh.position.distanceTo(n.pos)));this.lockBeep-=e;let o="",a="";n.alive&&r<1/0?(o="RAKETE "+Math.round(r)+" m \xB7 "+this.bindingHint("countermeasure")+": T\xC4USCHK\xD6RPER",a="incoming",this.lockBeep<=0&&(this.audio.beep(1700,.05,.14,"square"),this.lockBeep=Math.max(.08,Math.min(.5,r/1500)))):n.alive&&n.lockWarn>.15&&(o="ZIELERFASSUNG "+Math.round(n.lockWarn*100)+" %",a="lock",this.lockBeep<=0&&(this.audio.beep(1100,.04,.08,"square"),this.lockBeep=.55-.4*n.lockWarn)),s.missileWarn.textContent=o,s.missileWarn.className=o?a:"hidden"}project(t,e){No.copy(t).project(e);let n=YM.copy(t).applyMatrix4(e.matrixWorldInverse).z>0;return{x:(No.x*.5+.5)*window.innerWidth,y:(-No.y*.5+.5)*window.innerHeight,ndcX:No.x,ndcY:No.y,behind:n}}updateTarget(t){let e=this.el,n=t.player,s=n.target;if(this.show(this.el.targetInfo,!!(n.alive&&s&&s.alive)),!n.alive||!s||!s.alive){this.show(e.target,!1),this.show(e.lead,!1),this.show(e.arrow,!1),this.show(e.lock,!1);return}let r=t.camera,o=s.getWorldPos(new R),a=o.distanceTo(n.pos),l=this.project(o,r);if(!l.behind&&Math.abs(l.ndcX)<.95&&Math.abs(l.ndcY)<.95){this.show(e.target,!0),this.show(e.arrow,!1);let f=Math.max(34,Math.min(220,s.radius*2*window.innerHeight/(a*Math.tan(r.fov*Math.PI/360)*2)*1.6));e.target.style.transform=`translate(${l.x-f/2}px, ${l.y-f/2}px)`,e.target.style.width=e.target.style.height=f+"px"}else{this.show(e.target,!1),this.show(e.arrow,!0);let f=l.ndcX,d=l.ndcY;l.behind&&(f=-f,d=-d);let g=Math.atan2(d,f),x=window.innerWidth*.42,p=window.innerHeight*.4,m=window.innerWidth/2+Math.cos(g)*x,_=window.innerHeight/2-Math.sin(g)*p;e.arrow.style.transform=`translate(${m-14}px, ${_-14}px) rotate(${-g}rad)`}e.targetName.textContent=s.name,e.targetDist.textContent=Math.round(a)+" m",e.targetHp.style.width=Math.max(0,100*s.hp/s.maxHp)+"%";let h=t.leadPoint(s);if(h&&s.vel&&a<1e3){let f=this.project(h,r);f.behind?this.show(e.lead,!1):(this.show(e.lead,!0),e.lead.style.transform=`translate(${f.x-7}px, ${f.y-7}px)`)}else this.show(e.lead,!1);let u=t.isLockable(s)||s.type==="reactor";this.show(e.lock,u&&n.missiles>0),e.target.classList.toggle("locked",u)}updateHolo(t){let e=t.player,n=Rt.player,s=this.el;s.holoShield.style.strokeDasharray=`${100*Math.max(0,e.shield)/e.maxShield} 100`,s.holoHull.style.strokeDasharray=`${100*Math.max(0,e.hull)/n.hullMax} 100`,s.holoHull.classList.toggle("critical",e.hull<30),s.holoSpeed.textContent=Math.round(e.speed)+" m/s";let r=!!t.enemyHangar;s.holoWeapons.textContent=r?"[GESPERRT]":e.overheated?"[\xDCBERHITZT]":"[BEREIT]",s.holoWeapons.classList.toggle("hot",r||e.overheated);let o=e.mesh.userData.foil??1;s.holoFoils.textContent=o>.95?"ANGRIFFSSTELLUNG":o<.05?"REISESTELLUNG":"IN BEWEGUNG",s.holoReticle.classList.toggle("blocked",r)}updateBrackets(t){let e=t.camera,n=t.player,s=[];if(n.alive){for(let o of t.fighters)o.alive&&o!==n.target&&s.push([o,!1]);for(let o of t.wingmen)o.alive&&o.mode!=="docked"&&o.mode!=="launchWait"&&s.push([o,!0])}let r=0;for(let[o,a]of s){let l=o.pos.distanceTo(n.pos);if(l>2500)continue;let c=this.project(o.pos,e);if(c.behind||Math.abs(c.ndcX)>1||Math.abs(c.ndcY)>1)continue;let h=this.bracketPool[r];h||(h=document.createElement("div"),h.innerHTML='<span class="c tl"></span><span class="c tr"></span><span class="c bl"></span><span class="c br"></span><span class="tag"></span>',this.el.brackets.appendChild(h),this.bracketPool.push(h)),r++;let u=Math.max(18,Math.min(70,2600/Math.max(l,1)+14));h.className="bracket"+(a?" friend":""),h.style.display="block",h.style.width=h.style.height=u+"px",h.style.transform=`translate(${c.x-u/2}px, ${c.y-u/2}px)`,h.lastChild.textContent=a?o.name:""}for(let o=r;o<this.bracketPool.length;o++)this.bracketPool[o].style.display="none"}drawRadar(t){let e=this.radarCtx,n=this.el.radar.width,s=this.el.radar.height,r=n/2,o=s/2,a=n/2-4,l=4e3;e.clearRect(0,0,n,s),e.fillStyle="rgba(10,30,50,0.55)",e.beginPath(),e.arc(r,o,a,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(90,200,255,0.5)",e.lineWidth=1;for(let u of[1,.66,.33])e.beginPath(),e.arc(r,o,a*u,0,Math.PI*2),e.stroke();e.beginPath(),e.moveTo(r,o-a),e.lineTo(r,o+a),e.moveTo(r-a,o),e.lineTo(r+a,o),e.stroke();let c=t.player;dm.copy(c.quat).invert();let h=(u,f,d,g="dot",x=!1)=>{let p=No.subVectors(u,c.pos).applyQuaternion(dm),m=p.x/l,_=p.z/l,y=Math.hypot(m,_);y>1&&(m/=y,_/=y);let M=r+m*a,S=o+_*a;e.globalAlpha=p.y<-40?.5:1,e.fillStyle=f,g==="square"?e.fillRect(M-d,S-d,d*2,d*2):(e.beginPath(),e.arc(M,S,d,0,Math.PI*2),e.fill()),Math.abs(p.y)>40&&(e.strokeStyle=f,e.beginPath(),e.moveTo(M,S),e.lineTo(M,S+(p.y>0?-6:6)),e.stroke()),x&&(e.strokeStyle="#fff",e.beginPath(),e.arc(M,S,d+3,0,Math.PI*2),e.stroke()),e.globalAlpha=1};h(t.carrier.center,"#4ab0ff",6,"square"),t.station&&h(t.station.center,t.station.alive?"#7fd8ff":"#777",5,"square");for(let u of t.wingmen)u.alive&&u.mode!=="docked"&&h(u.pos,"#7fffb0",2.5);for(let u of t.cruisers)if(u.wreck&&h(u.center,"#777",5,"square"),!!u.alive){h(u.center,"#ff4030",6,"square",c.target===u);for(let f of u.turrets)f.alive&&c.target===f&&h(f.worldPos,"#ffa040",2.5,"dot",!0)}for(let u of t.fighters)u.alive&&h(u.pos,"#ff7070",2.5,"dot",c.target===u);for(let u of t.missiles)u.alive&&h(u.mesh.position,"#ffd070",1.5);e.fillStyle="#7fffb0",e.beginPath(),e.moveTo(r,o-6),e.lineTo(r-4,o+4),e.lineTo(r+4,o+4),e.closePath(),e.fill()}};var Mr=i=>document.getElementById(i),jh=class{constructor(t,e,n,s){this.settings=t,this.input=e,this.audio=n,this.ui=s,this.activeBtn=null,this.tbody=Mr("bind-table-body"),this.notice=Mr("admin-notice"),this.padStatus=Mr("pad-status"),Mr("btn-admin-back").onclick=()=>{this.cancelCapture(),s.closeAdmin()},Mr("btn-admin-reset").onclick=()=>{this.cancelCapture();let r=rp();for(let o of Object.keys(r))this.settings[o]=r[o];this.save(),this.render(),this.setNotice("Standardbelegung wiederhergestellt.")},this.bindSetting("opt-invert","invertPitch","checkbox"),this.bindSetting("opt-bloom","bloom","checkbox"),this.bindSetting("opt-sens","sensitivity","range"),this.bindSetting("opt-deadzone","deadzone","range"),this.bindSetting("opt-vol-master","volumeMaster","range"),this.bindSetting("opt-vol-sfx","volumeSfx","range"),this.bindSetting("opt-vol-music","volumeMusic","range"),this.render()}bindSetting(t,e,n){let s=Mr(t),r=Mr(t+"-val"),o=()=>{this.settings[e]=n==="checkbox"?s.checked:parseFloat(s.value),r&&(r.textContent=Math.round(this.settings[e]*100)+"%"),this.save()};s.addEventListener("input",o),s.addEventListener("change",o),this.syncers=this.syncers||[],this.syncers.push(()=>{n==="checkbox"?s.checked=!!this.settings[e]:s.value=this.settings[e],r&&(r.textContent=Math.round(this.settings[e]*100)+"%")})}save(){sp(this.settings),this.audio.applyVolumes()}setNotice(t){this.notice.textContent=t}open(){this.render(),this.setNotice("Klick auf eine Belegung und dr\xFCcke dann die gew\xFCnschte Taste bzw. Gamepad-Taste/-Achse. Rechtsklick l\xF6scht eine Belegung.")}close(){this.cancelCapture()}cancelCapture(){this.input.cancelCapture(),this.activeBtn&&this.activeBtn.classList.remove("capturing"),this.activeBtn=null,this.render()}render(){for(let t of this.syncers||[])t();this.tbody.innerHTML="";for(let t of Vr){let e=document.createElement("tr"),n=document.createElement("td");n.textContent=t.label,e.appendChild(n);for(let o=0;o<2;o++){let a=document.createElement("td"),l=document.createElement("button");l.className="bind",l.textContent=na(this.settings.keys[t.id][o]),l.onclick=()=>this.captureKey(t,o,l),l.oncontextmenu=c=>{c.preventDefault(),this.settings.keys[t.id][o]=null,this.save(),this.render()},a.appendChild(l),e.appendChild(a)}let s=document.createElement("td"),r=document.createElement("button");r.className="bind pad",r.textContent=ia(this.settings.pad[t.id]),r.onclick=()=>this.capturePad(t,r),r.oncontextmenu=o=>{o.preventDefault(),this.settings.pad[t.id]=null,this.save(),this.render()},s.appendChild(r),e.appendChild(s),this.tbody.appendChild(e)}}beginCapture(t){return this.activeBtn===t?(this.cancelCapture(),!1):(this.activeBtn&&this.cancelCapture(),this.activeBtn=t,t.classList.add("capturing"),!0)}captureKey(t,e,n){this.beginCapture(n)&&(n.textContent="Taste dr\xFCcken\u2026",this.input.startCapture("key",s=>{this.activeBtn=null;let r=null;for(let o of Vr){let a=this.settings.keys[o.id];for(let l=0;l<2;l++)a[l]===s&&!(o.id===t.id&&l===e)&&(a[l]=null,r=o.label)}this.settings.keys[t.id][e]=s,this.save(),this.render(),this.setNotice(`\u201E${t.label}\u201C \u2192 ${na(s)}`+(r?` (von \u201E${r}\u201C entfernt)`:""))}))}capturePad(t,e){if(!this.input.getPad()){this.setNotice("Kein Gamepad erkannt. Gamepad verbinden und eine Taste darauf dr\xFCcken.");return}this.beginCapture(e)&&(e.textContent="Gamepad-Taste/Achse\u2026",this.input.startCapture("pad",n=>{this.activeBtn=null;let s=null;for(let r of Vr){let o=this.settings.pad[r.id];r.id!==t.id&&o&&o.type===n.type&&o.index===n.index&&(o.type==="button"||o.sign===n.sign)&&(this.settings.pad[r.id]=null,s=r.label)}this.settings.pad[t.id]=n,this.save(),this.render(),this.setNotice(`\u201E${t.label}\u201C \u2192 ${ia(n)}`+(s?` (von \u201E${s}\u201C entfernt)`:""))}))}tick(){let t=this.input.getPad();this.padStatus.textContent=t?`\u{1F3AE} Verbunden: ${t.id}`:"Kein Gamepad verbunden \u2013 Gamepad anschlie\xDFen und eine Taste dr\xFCcken."}};var Uo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var pi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},ZM=new mr(-1,1,1,-1,0,1),fd=class extends me{constructor(){super(),this.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Vt([0,2,0,0,2,0],2))}},$M=new fd,Ys=class{constructor(t){this._mesh=new Nt($M,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,ZM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Fo=class extends pi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof an?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=bs.clone(t.uniforms),this.material=new an({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ys(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var yl=class extends pi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},tu=class extends pi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var eu=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new bt);this._width=n.width,this._height=n.height,e=new vn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Nn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Fo(Uo),this.copyPass.material.blending=ys,this.timer=new Ka}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}yl!==void 0&&(o instanceof yl?n=!0:o instanceof tu&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new bt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var nu=class extends pi{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new le}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var pm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new le(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Bo=class i extends pi{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new bt(t.x,t.y):new bt(256,256),this.clearColor=new le(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new vn(r,o,{type:Nn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new vn(r,o,{type:Nn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new vn(r,o,{type:Nn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=pm;this.highPassUniforms=bs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new an({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new bt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=bs.clone(Uo.uniforms),this.blendMaterial=new an({uniforms:this.copyUniforms,vertexShader:Uo.vertexShader,fragmentShader:Uo.fragmentShader,premultipliedAlpha:!0,blending:mn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new le,this._oldClearAlpha=1,this._basic=new qe,this._fsQuad=new Ys(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new bt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new an({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new bt(.5,.5)},direction:{value:new bt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new an({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Bo.BlurDirectionX=new bt(1,0);Bo.BlurDirectionY=new bt(0,1);var _l={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var iu=class extends pi{constructor(){super(),this.isOutputPass=!0,this.uniforms=bs.clone(_l.uniforms),this.material=new Eo({name:_l.name,uniforms:this.uniforms,vertexShader:_l.vertexShader,fragmentShader:_l.fragmentShader}),this._fsQuad=new Ys(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ce.getTransfer(this._outputColorSpace)===Ue&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===tl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===el?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===nl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===xr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===sl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===rl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===il&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var su=class extends hr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Te;t.deleteAttribute("uv");let e=new Ut({side:Mn}),n=new Ut,s=new Ni(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Nt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Pa(t,n,6),a=new Xe;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Nt(t,Oo(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Nt(t,Oo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Nt(t,Oo(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Nt(t,Oo(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new Nt(t,Oo(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Nt(t,Oo(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Oo(i){return new Xa({color:0,emissive:16777215,emissiveIntensity:i})}function En(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Dn(s);return r.wrapS=r.wrapT=ei,n&&(r.colorSpace=Ge),r.anisotropy=8,r}function gn(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function dd(i,t,e,n,s,r,o,a={}){let{c:l,e:c,b:h,ro:u}=i,f=a.frame||"#6a707a";l.fillStyle=f,l.fillRect(t-1,e-1,n+2,s+2);let d=l.createLinearGradient(t,e,t+n*.4,e+s);d.addColorStop(0,"#5d7088"),d.addColorStop(.35,"#18232f"),d.addColorStop(1,"#0b1118"),l.fillStyle=d,l.fillRect(t,e,n,s);let g=a.mullions||(n>=9?Math.floor(n/6):0);l.fillStyle=f;for(let x=1;x<=g;x++)l.fillRect(t+Math.round(n*x/(g+1)),e,1,s);if(a.transom&&s>=8&&l.fillRect(t,e+Math.round(s*.38),n,1),h&&(h.fillStyle="#c8c8c8",h.fillRect(t-1,e-1,n+2,s+2),h.fillStyle="#3a3a3a",h.fillRect(t,e,n,s)),u&&(u.fillStyle="#1c1c1c",u.fillRect(t,e,n,s)),r&&c){let x=o()<.72,p=.45+o()*.55,m=x?[255,196,120]:[165,205,255],_=c.createLinearGradient(t,e,t,e+s),y=M=>`rgb(${Math.floor(m[0]*p*M)},${Math.floor(m[1]*p*M)},${Math.floor(m[2]*p*M)})`;_.addColorStop(0,y(.55)),_.addColorStop(1,y(1)),c.fillStyle=_,c.fillRect(t,e,n,s),c.fillStyle="#000";for(let M=1;M<=g;M++)c.fillRect(t+Math.round(n*M/(g+1)),e,1,s);a.transom&&s>=8&&c.fillRect(t,e+Math.round(s*.38),n,1),o()<.12&&c.fillRect(t+Math.floor(o()*(n-2)),e+Math.floor(s*.35),2,s-Math.floor(s*.35))}}var ru={};function xm(i="grey"){if(ru[i])return ru[i];let t=1024,e=i==="white",n=gn(e?21:7),s=()=>{let p=document.createElement("canvas");return p.width=p.height=t,p},r=s(),o=s(),a=s(),l=s(),c={c:r.getContext("2d"),e:o.getContext("2d"),b:a.getContext("2d"),ro:l.getContext("2d")},{c:h,e:u,b:f,ro:d}=c;h.fillStyle=e?"#e4e6e9":"#bcbfc4",h.fillRect(0,0,t,t),u.fillStyle="#000",u.fillRect(0,0,t,t),f.fillStyle="#808080",f.fillRect(0,0,t,t),d.fillStyle="#909090",d.fillRect(0,0,t,t);let g=[32,64,64,96,128,192];for(let p=0;p<700;p++){let m=g[Math.floor(n()*g.length)],_=g[Math.floor(n()*4)]/(n()<.5?1:2),y=Math.floor(n()*(t/32))*32,M=Math.floor(n()*(t/32))*32,S=e?218+Math.floor(n()*26):176+Math.floor(n()*40);h.fillStyle=`rgb(${S},${S+1},${S+3})`,h.fillRect(y,M,m,_);let b=118+Math.floor(n()*20);f.fillStyle=`rgb(${b},${b},${b})`,f.fillRect(y,M,m,_);let v=110+Math.floor(n()*70);d.fillStyle=`rgb(${v},${v},${v})`,d.fillRect(y,M,m,_)}h.strokeStyle=e?"rgba(110,116,126,0.55)":"rgba(40,42,48,0.6)",f.strokeStyle="#3a3a3a",h.lineWidth=f.lineWidth=1;for(let p=0;p<360;p++){let m=Math.floor(n()*(t/32))*32+.5,_=Math.floor(n()*(t/32))*32+.5,y=g[Math.floor(n()*g.length)],M=g[Math.floor(n()*4)]/2;h.strokeRect(m,_,y,M),f.strokeRect(m,_,y,M)}for(let p=0;p<=t;p+=128)for(let m of[h,f])m.beginPath(),m.moveTo(p+.5,0),m.lineTo(p+.5,t),m.moveTo(0,p+.5),m.lineTo(t,p+.5),m.stroke();h.fillStyle=e?"rgba(120,126,136,0.6)":"rgba(60,62,68,0.7)",f.fillStyle="#b0b0b0";for(let p=0;p<40;p++){let m=Math.floor(n()*(t/32))*32+3,_=Math.floor(n()*t);for(let y=_;y<Math.min(t,_+120);y+=6)h.fillRect(y,m,1,1),f.fillRect(y,m,1,1)}for(let p=0;p<120;p++){let m=6+Math.floor(n()*26),_=4+Math.floor(n()*10),y=Math.floor(n()*(t-m)),M=Math.floor(n()*(t-_));if(h.fillStyle=e?"rgba(150,156,166,0.8)":"rgba(70,72,80,0.85)",h.fillRect(y,M,m,_),f.fillStyle=n()<.5?"#606060":"#a0a0a0",f.fillRect(y,M,m,_),n()<.5){h.fillStyle="rgba(20,22,26,0.6)",f.fillStyle="#505050";for(let S=M+1;S<M+_-1;S+=2)h.fillRect(y+1,S,m-2,1),f.fillRect(y+1,S,m-2,1)}}for(let p=0;p<9;p++){let m=48+p*112+Math.floor(n()*10),_=n()<.5,y=Math.floor(n()*60);for(;y<t-20;){let M=n()<.08,S=M?26:9,b=M?13:10,v=M?1+Math.floor(n()*3):4+Math.floor(n()*18),E=n()<.8;for(let P=0;P<v&&y+S<t-2;P++)dd(c,y,m,S,b,E&&n()<.82,n,{mullions:M?3:0,transom:M}),_&&dd(c,y,m+18,S,b,E&&n()<.75,n),y+=S+(M?4:6);y+=24+Math.floor(n()*140)}}let x=(p,m)=>{let _=new Dn(p);return _.wrapS=_.wrapT=ei,m&&(_.colorSpace=Ge),_.anisotropy=8,_};return ru[i]={map:x(r,!0),emissive:x(o,!0),bump:x(a,!1),rough:x(l,!1)},ru[i]}function md(){return xm("grey").map}function au(i,t=16769184,e=.8,n="grey"){let s=xm(n);return new Ut({color:i,map:s.map,emissive:t,emissiveMap:s.emissive,emissiveIntensity:e,bumpMap:s.bump,bumpScale:1.2,roughnessMap:s.rough,metalness:.45,roughness:.9})}function JM(i,t){let[e,n]=i,[s,r]=t,o=[],a=(l,c)=>{c[0]-l[0]>.01&&c[1]-l[1]>.01&&c[2]-l[2]>.01&&o.push([l,c])};return a([e[0],e[1],e[2]],[s[0],n[1],n[2]]),a([r[0],e[1],e[2]],[n[0],n[1],n[2]]),a([s[0],e[1],e[2]],[r[0],s[1],n[2]]),a([s[0],r[1],e[2]],[r[0],n[1],n[2]]),a([s[0],s[1],e[2]],[r[0],r[1],s[2]]),a([s[0],s[1],r[2]],[r[0],r[1],n[2]]),o}function Ml(i,t=1){return new qe({color:i,transparent:!0,opacity:t,blending:mn,depthWrite:!1})}var vl=null;function Go(){if(vl)return vl;let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,0.6)"),e.addColorStop(.6,"rgba(255,255,255,0.12)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),vl=new Dn(i),vl.colorSpace=Ge,vl}function Tn(i,t){let e=new zs(new ms({map:Go(),color:i,blending:mn,depthWrite:!1,transparent:!0}));return e.scale.set(t,t,t),e}var Sr=new R,br=new R,Ho=new R,zo=new R,pd=new R;function Sl(i,t){let e=i.attributes.position,n=new Float32Array(e.count*2);for(let s=0;s<e.count;s+=3){Sr.fromBufferAttribute(e,s),br.fromBufferAttribute(e,s+1),Ho.fromBufferAttribute(e,s+2),zo.subVectors(Ho,br).cross(pd.subVectors(Sr,br));let r=Math.abs(zo.x),o=Math.abs(zo.y),a=Math.abs(zo.z);for(let l=0;l<3;l++){let c=l===0?Sr:l===1?br:Ho,h,u;o>=r&&o>=a?(h=c.x,u=c.z):r>=a?(h=c.z,u=c.y):(h=c.x,u=c.y),n[(s+l)*2]=h/t,n[(s+l)*2+1]=u/t}}i.setAttribute("uv",new Fe(n,2))}function Es(i,{capStart:t=!0,capEnd:e=!0,unit:n=0}={}){let s=[],r=i.map(u=>{let f=0,d=0;for(let g of u.pts)f+=g[0],d+=g[1];return new R(f/u.pts.length,d/u.pts.length,u.z)}),o=(u,f,d,g)=>{Sr.set(...u),br.set(...f),Ho.set(...d),zo.subVectors(br,Sr).cross(pd.subVectors(Ho,Sr));let x=pd.copy(Sr).add(br).add(Ho).multiplyScalar(1/3).sub(g);zo.dot(x)<0?s.push(...u,...d,...f):s.push(...u,...f,...d)},a=(u,f)=>{let d=i[u],g=d.pts[(f+d.pts.length)%d.pts.length];return[g[0],g[1],d.z]};for(let u=0;u<i.length-1;u++){let f=i[u].pts.length,d=r[u].clone().lerp(r[u+1],.5);for(let g=0;g<f;g++){let x=a(u,g),p=a(u,g+1),m=a(u+1,g+1),_=a(u+1,g),y=(x[2]+m[2])/2,M=i[u+1].z===i[u].z?.5:(y-i[u].z)/(i[u+1].z-i[u].z),S=r[u].clone().lerp(r[u+1],M);o(x,p,m,S),o(x,m,_,S)}}let l=(u,f)=>{let d=i[u].pts.length,g=r[u],x=g.clone().addScaledVector(new R(0,0,1),-f*10);for(let p=0;p<d;p++)o([g.x,g.y,g.z],a(u,p),a(u,p+1),x)},c=Math.sign(i[i.length-1].z-i[0].z)||1;t&&l(0,-c),e&&l(i.length-1,c);let h=new me;return h.setAttribute("position",new Vt(s,3)),h.computeVertexNormals(),n&&Sl(h,n),h}var lu=48;function ou(i,t){let e=-Math.PI/2+t*Math.PI*2,n=Math.cos(e),s=Math.sin(e),r=2/i.n,o=(i.top+i.bot)/2,a=(i.top-i.bot)/2;return[Math.sign(n)*Math.abs(n)**r*i.hw,o+Math.sign(s)*Math.abs(s)**r*a]}function ko(i,t){if(t<=i[0].z)return i[0];for(let e=0;e<i.length-1;e++){let n=i[e],s=i[e+1];if(t<=s.z){let r=(t-n.z)/(s.z-n.z),o=a=>n[a]+(s[a]-n[a])*r;return{z:t,hw:o("hw"),top:o("top"),bot:o("bot"),n:o("n")}}}return i[i.length-1]}function KM(i,t){let e=(i.top+i.bot)/2,n=(i.top-i.bot)/2,s=Math.min(1,Math.abs((t-e)/n));return i.hw*Math.pow(1-Math.pow(s,i.n),1/i.n)}function ym(i,{capStart:t=!0,capEnd:e=!0,vUnit:n=100}={}){let s=[],r=[],o=[],a=lu;for(let u of i)for(let f=0;f<=a;f++){let[d,g]=ou(u,f/a);s.push(d,g,u.z),r.push(f/a,u.z/n)}let l=a+1;for(let u=0;u<i.length-1;u++)for(let f=0;f<a;f++){let d=u*l+f,g=d+1,x=d+l,p=x+1;o.push(d,g,x,g,p,x)}let c=(u,f)=>{let d=i[u],g=s.length/3;s.push(0,(d.top+d.bot)/2,d.z),r.push(.5,.5);for(let x=0;x<=a;x++){let[p,m]=ou(d,x/a);s.push(p,m,d.z),r.push(p/200+.5,m/200+.5)}for(let x=0;x<a;x++)f?o.push(g,g+2+x,g+1+x):o.push(g,g+1+x,g+2+x)};t&&c(0,!0),e&&c(i.length-1,!1);let h=new me;return h.setAttribute("position",new Vt(s,3)),h.setAttribute("uv",new Vt(r,2)),h.setIndex(o),h.computeVertexNormals(),h}function _m(i,t,e,n=null){let s=i[0].z,r=i[i.length-1].z;for(let o=s;o<r-.01;o+=t){let a=Math.min(r,o+t),l=ko(i,o),c=ko(i,a),h={hw:Math.min(l.hw,c.hw),top:Math.min(l.top,c.top),bot:Math.max(l.bot,c.bot),n:Math.min(l.n,c.n)},u=(h.top+h.bot)/2,f=(h.top-h.bot)/2;for(let d of[.25,.55,.92]){let g=f*d,x=KM(h,u+g)*.97,p=[[-x,u-g,o],[x,u+g,a]];if(n){let m=[n[0].map((_,y)=>Math.max(_,p[0][y])),n[1].map((_,y)=>Math.min(_,p[1][y]))];if(m[1][0]-m[0][0]>0&&m[1][1]-m[0][1]>0)for(let[_,y]of JM(p,m))e(_,y);else e(p[0],p[1])}else e(p[0],p[1])}}}function vm(i,t,{pw:e=64,ph:n=48,frame:s="#6a707a",litProb:r=.85,seed:o=3,tint:a=null}={}){let l=i*e,c=t*n,h=gn(o),u=()=>{let m=document.createElement("canvas");return m.width=l,m.height=c,m},f=u(),d=u(),g={c:f.getContext("2d"),e:d.getContext("2d")};g.c.fillStyle=s,g.c.fillRect(0,0,l,c),g.e.fillStyle="#000",g.e.fillRect(0,0,l,c);let x=Math.max(3,Math.round(e*.08));for(let m=0;m<t;m++)for(let _=0;_<i;_++)dd(g,_*e+x,m*n+x,e-2*x,n-2*x,h()<r,h,{frame:s,mullions:1,transom:!0});a&&(g.e.globalCompositeOperation="multiply",g.e.fillStyle=a,g.e.fillRect(0,0,l,c));let p=m=>{let _=new Dn(m);return _.colorSpace=Ge,_.anisotropy=8,_};return{map:p(f),emissive:p(d)}}function Mm(){let i=new Ee,t=new Ut({color:4865088,metalness:.8,roughness:.4}),e=new Nt(new ge(4,5,3,10),t);e.position.y=1.5,i.add(e);let n=new Ee;n.position.y=4.5;let s=new Nt(new en(3.2,12,8,0,Math.PI*2,0,Math.PI/2),t);n.add(s);let r=new Ee;r.position.y=1.2;let o=new Ut({color:2236450,metalness:.9,roughness:.3});for(let l of[-1.1,1.1]){let c=new Nt(new ge(.4,.5,7,6),o);c.rotation.x=Math.PI/2,c.position.set(l,0,-3.5),r.add(c)}let a=new Nt(new en(.7,8,6),new Ut({color:2228224,emissive:16719888,emissiveIntensity:2}));return a.position.set(0,.8,-1.5),n.add(a),n.add(r),i.add(n),i.userData.head=n,i.userData.barrels=r,i}function Sm(){let i=new Ee,t=new Nt(new ge(.18,.18,1.6,6),new Ut({color:14540253,metalness:.5,roughness:.4}));t.rotation.x=Math.PI/2,i.add(t);let e=new Nt(new Ji(.18,.5,6),new Ut({color:16734746,emissive:4198400}));e.rotation.x=-Math.PI/2,e.position.z=-1.05,i.add(e);let n=Tn(16755268,2.4);return n.position.z=1.1,i.add(n),i}var mi=new R(0,.85,-.45);function bm(){let i=new Ee,t=Math.tan(di.degToRad(37)),e=t*16/9,n=(Y,it,et)=>new R(mi.x+(Y-.5)*2*e*et,mi.y+(.5-it)*2*t*et,mi.z-et),s=En(64,512,(Y,it,et)=>{Y.fillStyle="#808080",Y.fillRect(0,0,it,et);for(let wt=0;wt<et;wt+=8)wt%256>64||(Y.fillStyle="#9a9a9a",Y.fillRect(0,wt,it,4),Y.fillStyle="#5a5a5a",Y.fillRect(0,wt+4,it,2));Y.fillStyle="#5a5a5a",Y.fillRect(it/2-2,0,4,et)},!1),r=new Ut({color:6975608,metalness:.45,roughness:.58,bumpMap:s,bumpScale:.6}),o=new Ut({color:3949129,metalness:.45,roughness:.6,bumpMap:s,bumpScale:.5}),a=new Ut({color:2895926,metalness:.35,roughness:.62}),l=new Ut({color:5660006,metalness:.35,roughness:.58}),c=new Ut({color:1842979,metalness:.3,roughness:.7}),h=new Ut({color:10133930,metalness:.8,roughness:.3}),u=En(64,256,(Y,it,et)=>{for(let wt=0;wt<et;wt+=8)Y.fillStyle="#9a9a9a",Y.fillRect(0,wt,it,5),Y.fillStyle="#3a3a3a",Y.fillRect(0,wt+5,it,3)},!1);u.wrapS=u.wrapT=ei;let f=new Ut({color:2895926,metalness:.5,roughness:.45,bumpMap:u,bumpScale:1.2}),d=En(256,256,(Y,it,et)=>{let wt=gn(7);Y.fillStyle="#9aa0a8",Y.fillRect(0,0,it,et);for(let Ft=0;Ft<260;Ft++)Y.fillStyle=wt()<.5?"rgba(0,0,0,0.05)":"rgba(255,255,255,0.05)",Y.fillRect(wt()*it,wt()*et,2+wt()*30,1+wt()*2);Y.strokeStyle="#4a4f55",Y.lineWidth=3,Y.strokeRect(1.5,1.5,it-3,et-3),Y.beginPath(),Y.moveTo(0,et*.55),Y.lineTo(it,et*.55),Y.stroke(),Y.fillStyle="#5c6168";for(let[Ft,qt]of[[10,10],[it-10,10],[10,et-10],[it-10,et-10],[10,et*.55-9],[it-10,et*.55-9]])Y.beginPath(),Y.arc(Ft,qt,3,0,Math.PI*2),Y.fill()}),g=new Ut({color:5922920,metalness:.5,roughness:.58,map:d,side:Qe}),x=new Ut({color:2303788,metalness:.5,roughness:.55,side:Qe}),p=new Ut({color:2764597,metalness:.6,roughness:.45}),m=Y=>new Ut({color:1118481,emissive:Y,emissiveIntensity:2.2}),_=[m(16724e3),m(16748576),m(3211120),m(16764992)],y=(Y,it,et=it*.8,wt=r,Ft=48)=>{let qt=new ks(Y.map(([ht,rt,ot])=>n(ht,rt,ot))),re=[[-1,-.6],[-.7,-1],[.7,-1],[1,-.6],[1,.6],[.7,1],[-.7,1],[-1,.6]],Me=[],Re=[],De=[],ze=qt.getLength(),un=new R,fn=new R,Se=new R,$e=new R;for(let ht=0;ht<=Ft;ht++){let rt=ht/Ft;qt.getPointAt(rt,$e),qt.getTangentAt(rt,un),fn.subVectors($e,mi).normalize(),Se.crossVectors(un,fn).normalize(),fn.crossVectors(Se,un).normalize();for(let ot=0;ot<=re.length;ot++){let[Bt,Kt]=re[ot%re.length];Me.push($e.x+Se.x*Bt*it+fn.x*Kt*et,$e.y+Se.y*Bt*it+fn.y*Kt*et,$e.z+Se.z*Bt*it+fn.z*Kt*et),Re.push(ot/re.length,rt*ze*.9)}}let Un=re.length+1;for(let ht=0;ht<Ft;ht++)for(let rt=0;rt<re.length;rt++){let ot=ht*Un+rt,Bt=ot+1,Kt=ot+Un,Gt=Kt+1;De.push(ot,Kt,Bt,Bt,Kt,Gt)}let C=new me;C.setAttribute("position",new Vt(Me,3)),C.setAttribute("uv",new Vt(Re,2)),C.setIndex(De),C.computeVertexNormals();let Z=new Nt(C,wt.isMeshStandardMaterial&&wt.bumpMap?new Ut().copy(wt):wt);return Z.material.side=Qe,Z.userData.curve=qt,i.add(Z),Z},M=new ge(1,1,1,8).rotateX(Math.PI/2),S=(Y,it,et=it*.8,wt=8)=>{let Ft=y(Y,it,et,a);y(Y,it*.74,et*1.2,l),y(Y,it*.12,et*1.32,c);let qt=Ft.userData.curve,re=new R,Me=new R,Re=new R,De=new R;for(let ze=1;ze<wt;ze++){let un=ze/wt;qt.getPointAt(un,De),qt.getTangentAt(un,re),Re.subVectors(mi,De).normalize(),Me.crossVectors(re,Re).normalize();for(let fn of[-1,1]){let Se=new Nt(M,h);Se.scale.set(it*.09,it*.09,it*.12),Se.position.copy(De).addScaledVector(Me,fn*it*.78).addScaledVector(Re,et*.92),Se.lookAt(mi),i.add(Se)}}return Ft},b=(Y,it,et,wt)=>y(Y.map(([Ft,qt,re])=>[Ft+it,qt+et,re*.985]),wt,wt,f,40);S([[.232,.7,.76],[.24,.52,.78],[.265,.38,.8],[.3,.29,.82],[.4,.25,.85],[.5,.242,.86],[.6,.25,.85],[.7,.29,.82],[.735,.38,.8],[.76,.52,.78],[.768,.7,.76]],.044,.04,14),S([[.352,.67,.84],[.354,.45,.86],[.37,.35,.88],[.42,.29,.9],[.5,.278,.9],[.58,.29,.9],[.63,.35,.88],[.646,.45,.86],[.648,.67,.84]],.026,.026,12);for(let Y of[-1,1]){let it=wt=>Y<0?wt:1-wt,et=[[it(.3),.295,.82],[it(.24),.16,.8],[it(.14),0,.74],[it(.02),-.2,.64],[it(-.05),-.5,.5]];S(et,.05,.045,8),b(et,-Y*.03,-.012,.014),b(et,-Y*.045,-.004,.009),S([[it(.232),.7,.74],[it(.16),.72,.66],[it(.08),.76,.56],[it(0),.8,.46],[it(-.15),.88,.34]],.036,.034,6)}S([[.02,-.2,.64],[.25,-.12,.74],[.5,-.1,.76],[.75,-.12,.74],[.98,-.2,.64]],.036,.035,10),b([[.1,-.17,.68],[.3,-.11,.74],[.5,-.095,.76],[.7,-.11,.74],[.9,-.17,.68]],0,.035,.011);let v=En(256,512,(Y,it,et)=>{Y.fillStyle="#464c53",Y.fillRect(0,0,it,et),Y.fillStyle="#545b63",Y.fillRect(it*.3,0,it*.4,et),Y.strokeStyle="#2c3036",Y.lineWidth=3;for(let wt of[90,200,330,440])Y.beginPath(),Y.moveTo(0,wt),Y.lineTo(it,wt),Y.stroke();for(let wt of[it*.3,it*.7])Y.beginPath(),Y.moveTo(wt,0),Y.lineTo(wt,et),Y.stroke();Y.fillStyle="#c86a2a",Y.fillRect(it*.36,18,it*.12,40),Y.fillStyle="#3f7fb8",Y.fillRect(it*.52,18,it*.12,40),Y.fillStyle="#2a2e33";for(let wt=0;wt<14;wt++)Y.fillRect(20+wt*53%200,110+wt*26,14,6)});v.anisotropy=4;let E=new Ut({color:16777215,map:v,metalness:.45,roughness:.55}),P=new Ut({color:4212044,metalness:.45,roughness:.6}),N=(Y,it,et,wt,Ft,qt=[0,1,1,1,1,0,0,0])=>{let re=[Y,it,et,wt].map(([De,ze,un])=>n(De,ze,un)),Me=new me;Me.setAttribute("position",new Vt(re.flatMap(De=>[De.x,De.y,De.z]),3)),Me.setAttribute("uv",new Vt(qt,2)),Me.setIndex([0,1,2,0,2,3]),Me.computeVertexNormals();let Re=new Nt(Me,Ft);return Re.material.side=Qe,i.add(Re),Re},I=.64,k=2.6;N([.432,.664,I],[.568,.664,I],[.532,.583,k],[.468,.583,k],E),N([.432,.664,I],[.468,.583,k],[.452,.596,k],[.405,.69,I],P),N([.568,.664,I],[.532,.583,k],[.548,.596,k],[.595,.69,I],P),N([.468,.583,k],[.532,.583,k],[.548,.596,k],[.452,.596,k],P);let K=new Ut({color:10467536,metalness:1,roughness:.05,transparent:!0,opacity:.07,depthWrite:!1,side:Qe}),F=new Nt(new en(.9,32,16,Math.PI*.12,Math.PI*1.76,0,Math.PI*.62),K);F.position.copy(mi),F.renderOrder=5,i.add(F);let H=(Y,it)=>{let et=Y.map(([Re,De,ze])=>n(Re,De,ze)),wt=et.reduce((Re,De)=>Re.add(De),new R).multiplyScalar(1/et.length),Ft=[];for(let Re=0;Re<et.length;Re++){let De=et[Re],ze=et[(Re+1)%et.length];Ft.push(wt.x,wt.y,wt.z,De.x,De.y,De.z,ze.x,ze.y,ze.z)}let qt=new me;qt.setAttribute("position",new Vt(Ft,3));let re=[];for(let Re=0;Re<Ft.length;Re+=3)re.push(Ft[Re]*4,Ft[Re+1]*4);qt.setAttribute("uv",new Vt(re,2)),qt.computeVertexNormals();let Me=new Nt(qt,it);return i.add(Me),Me},nt=(Y,it,et,wt,Ft,qt,re)=>{let Me=new Nt(new Te(wt,Ft,qt),re);return Me.position.copy(n(Y,it,et)),Me.lookAt(mi),i.add(Me),Me},j=new Ut({color:1974822,metalness:.4,roughness:.7,map:md(),side:Qe}),pt=(Y,it)=>{let et=new Nt(new Te(it[0]-Y[0],it[1]-Y[1],it[2]-Y[2]),j);et.position.set((Y[0]+it[0])/2,(Y[1]+it[1])/2,(Y[2]+it[2])/2),i.add(et)};pt([-.56,.3,-1.12],[.56,.33,.48]),pt([-.58,.3,-1.12],[-.55,.62,.48]),pt([.55,.3,-1.12],[.58,.62,.48]),pt([-.58,.3,-1.14],[.58,.6,-1.11]),pt([-.58,.3,.46],[.58,1.1,.49]),i.userData.clipBox={min:new R(-.55,.33,-1.11),max:new R(.55,3,.46)};let Q=.58,gt=g.clone();gt.color.setHex(4080715),H([[.3,.668,Q],[.7,.668,Q],[.745,.73,Q-.02],[.75,.86,Q-.03],[.25,.86,Q-.03],[.255,.73,Q-.02]],gt),H([[.25,.86,Q-.03],[.75,.86,Q-.03],[.75,1.1,.68],[.25,1.1,.68]],x);let mt=nt(.5,.95,.5,.075,.16,.04,g);mt.rotateX(-.5);let Ht=nt(.5,.676,Q-.04,.27,.022,.08,x);for(let Y=0;Y<7;Y++){let it=new Nt(new Te(.014,.008,.006),_[[0,1,0,3,0,1,0][Y]]);it.position.set(-.045+Y*.015,0,.041),Ht.add(it)}for(let Y of[.36,.64]){let it=nt(Y,.676,Q-.03,.06,.014,.05,p);for(let et=0;et<4;et++){let wt=new Nt(new Te(.05,.0015,.002),x);wt.position.set(0,-.004+et*.003,.026),it.add(wt)}}let Yt=[],z=(Y,it,et,wt,Ft,qt,re)=>{let Me=new Ee;Me.position.copy(n(Y,it,Q-.02)),Me.lookAt(mi),Me.rotateY(re),i.add(Me);let Re=new Nt(Be(et+.05,wt+.048,.034,.008),l);Re.position.z=-.01,Me.add(Re);let De=new Nt(Be(et+.02,wt+.018,.012,.003),p);De.position.z=.004,Me.add(De);let ze=document.createElement("canvas");ze.width=Ft,ze.height=qt;let un=new Dn(ze);un.colorSpace=Ge;let fn=new Nt(new ii(et,wt),new qe({map:un,toneMapped:!1}));fn.position.z=.0105,Me.add(fn);for(let Se of[-1,1])for(let $e=0;$e<4;$e++){let Un=new Nt(new Te(.007,.007,.004),$e<2?_[2]:_[Se<0?0:2]);Un.position.set(Se*(et/2+.009),wt/2-.012-$e*.013,.011),Me.add(Un)}for(let Se=0;Se<5;Se++){let $e=new Nt(new Te(.012,.006,.004),p);$e.position.set(-et/2+.02+Se*(et-.04)/4,-wt/2-.009,.012),Me.add($e)}return Yt.push({cv:ze,ctx:ze.getContext("2d"),tex:un}),Me};z(.392,.752,.11,.075,256,176,.25),z(.5,.758,.125,.09,256,184,0),z(.608,.752,.11,.075,256,176,-.25);let dt=nt(.5,.835,Q-.03,.05,.012,.01,p),St=new Nt(new ii(.044,.008),_[2]);St.position.z=.0055,dt.add(St);for(let Y of[.455,.545]){let it=nt(Y,.835,Q-.035,.016,.016,.012,p);it.geometry=new ge(.009,.01,.012,14).rotateX(Math.PI/2)}let At=(Y,it=.45)=>new Ut({color:Y,emissive:Y,emissiveIntensity:it,metalness:.1,roughness:.65}),vt={red:At(16726570),green:At(5957792,.35),yellow:At(15784080,.4),orange:At(16747056),blue:At(3838207),grey:new Ut({color:9080984,metalness:.5,roughness:.45})},Ot=new Ut({color:3225149,metalness:.45,roughness:.6}),ae=new Ut({color:2895926,metalness:.45,roughness:.55}),Wt=new Ut({color:6712694,metalness:.4,roughness:.58}),jt=new Ut({color:1382170,metalness:.4,roughness:.45}),te=new Ut({color:14540253,emissive:16777215,emissiveIntensity:.4}),xt=(Y,it,et,wt=0,Ft=0)=>{let qt=new Ee;return qt.position.copy(n(Y,it,et)),qt.lookAt(mi),qt.rotateX(wt),qt.rotateY(Ft),i.add(qt),qt},st=(Y,it,et,wt=0,Ft=0,qt=0)=>{let re=new Nt(it,et);return re.position.set(wt,Ft,qt),Y.add(re),re},Tt=(Y,it,et,wt,Ft=.0022)=>{for(let qt of[-1,1])for(let re of[-1,1])st(Y,M,h,qt*it/2,re*et/2,wt).scale.set(Ft,Ft,Ft*1.2)},kt=(Y,it,et,wt,Ft,qt=.02,re=.017)=>{st(Y,Be(qt+.007,re+.007,.007,.002),jt,it,et,wt),st(Y,Be(qt,re,.008,.0025),vt[Ft],it,et,wt+.003)},It=(Y,it,et,wt=16)=>new ge(Y,it,et,wt).rotateX(Math.PI/2),ue=(Y,it,et,wt,Ft=.011,qt=.6)=>{st(Y,It(Ft*1.5,Ft*1.5,.002,20),ae,it,et,wt);let re=st(Y,new Ei(Ft*1.55,Ft*1.75,20,1,Math.PI*.75,Math.PI*1.5),te,it,et,wt+.0015);re.rotation.z=-Math.PI*.25+0,st(Y,It(Ft,Ft*1.08,Ft*1.2,16),jt,it,et,wt+Ft*.6);let Me=st(Y,new Te(Ft*.2,Ft*.8,.001),te,it,et,wt+Ft*1.21);Me.geometry.translate(0,Ft*.45,0),Me.rotation.z=qt};["red","yellow","red","red"].forEach((Y,it)=>kt(mt,-.024+it*.016,.055,.021,Y,.011,.016)),["grey","blue","grey","green"].forEach((Y,it)=>kt(mt,-.024+it*.016,.028,.021,Y,.011,.012));for(let Y=0;Y<4;Y++)st(mt,It(.004,.004,.004,10),h,-.024+Y*.016,.002,.021),st(mt,new ge(.0013,.0018,.014,6),h,-.024+Y*.016,.007,.026).rotation.x=-.6;st(mt,Be(.06,.03,.006,.002),Ot,0,-.035,.021);let Qt=En(128,40,(Y,it,et)=>{Y.fillStyle="#140604",Y.fillRect(0,0,it,et),Y.fillStyle="#ff5a20",Y.font="bold 26px monospace",Y.fillText("1:0 8.80",6,30)}),ve=xt(.322,.8,Q-.04,0,.35);st(ve,Be(.07,.026,.02,.004),Ot,0,0,-.008),st(ve,new ii(.056,.016),new qe({map:Qt,toneMapped:!1}),0,0,.0025);let L=xt(.33,.755,Q-.03,0,.35);st(L,Be(.05,.04,.014,.005),Ot,0,0,-.006),st(L,It(.013,.014,.006,20),o,.006,0,.002),st(L,new on(.011,20),new Ut({color:1052688,emissive:16777215,emissiveIntensity:.5,emissiveMap:mm()}),.006,0,.0055),st(L,It(.004,.004,.006,12),vt.red,-.016,-.01,.002);let B=xt(.678,.78,Q-.04,0,-.35);st(B,Be(.03,.07,.016,.004),Ot,0,0,-.007);for(let Y=0;Y<4;Y++)st(B,Be(.01,.008,.006,.002),Y<3?vt.green:vt.orange,-.006,.024-Y*.014,.002);for(let Y=0;Y<3;Y++){st(B,It(.003,.003,.004,10),h,.008,.02-Y*.018,.002);let it=st(B,new ge(.0012,.0016,.012,6),h,.008,.02-Y*.018+.004,.006);it.rotation.x=-.7}for(let Y of[-1,1]){let it=qt=>Y<0?qt:1-qt;H([[it(.255),.73,Q-.02],[it(.25),.86,Q-.03],[it(.2),.98,.42],[it(.05),1.05,.3],[it(0),.9,.32],[it(.12),.78,.46]],g);let et=xt(it(Y<0?.236:.24),.895,.43,-.55,-Y*.28);st(et,Be(.2,.13,.07,.01),Wt,Y*.012,0,-.035),st(et,Be(.205,.012,.075,.005),l,Y*.012,.068,-.033),st(et,Be(.125,.09,.01,.004),ae,0,-.003,.002),Tt(et,.11,.075,.0075);let wt=Y<0?[[-.008,.012,"green"],[.022,.026,"red"],[.032,-.004,"orange"],[.004,-.02,"yellow"]]:[[.008,.026,"green"],[-.026,.006,"red"],[.03,.008,"yellow"],[.002,-.012,"yellow"]];for(let[qt,re,Me]of wt)kt(et,qt,re,.008,Me,.021,.018);ue(et,Y<0?-.04:.034,Y<0?-.006:-.026,.007,.011,Y*.8);for(let qt=0;qt<2;qt++)st(et,new ii(.03,.002),te,Y<0?-.004:.034,-.036+qt*.004,.0075);let Ft=xt(it(.16),.875,.34,0,Y*.7);st(Ft,Be(.04,.044,.035,.005),l,0,0,-.012),st(Ft,Be(.028,.03,.01,.002),c,0,0,.004);for(let qt=0;qt<5;qt++)st(Ft,new Te(.0022,.026,.008),l,-.0112+qt*.0056,0,.006);b([[it(.155),.9,.33],[it(.12),.94,.33],[it(.06),.98,.32],[it(-.02),1.02,.3]],0,0,.011)}let w=xt(.183,.962,.37,-.45,.3);st(w,Be(.085,.075,.04,.008),Wt,0,0,-.02),st(w,Be(.072,.062,.008,.003),ae,0,0,.001),Tt(w,.06,.05,.0055);let q=new Ee;q.position.set(0,0,.004),w.add(q);let V=new Nt(new ge(.026,.028,.008,24),o);V.rotation.x=Math.PI/2,q.add(V);let W=new Nt(new on(.022,24),new Ut({color:1052688,emissive:16777215,emissiveIntensity:.8,emissiveMap:mm()}));W.position.z=.0045,q.add(W);let U=new Nt(new Te(.002,.019,.001),_[1]);U.geometry.translate(0,.008,0),U.position.z=.005,q.add(U);let lt=xt(.812,.955,.38,-.5,-.3);st(lt,Be(.1,.075,.045,.008),Wt,0,0,-.022),st(lt,Be(.088,.062,.008,.003),ae,0,0,.001),Tt(lt,.078,.052,.0055),ue(lt,-.02,.008,.005,.01,-.5);let $=["orange","grey","yellow","grey","orange","grey"];for(let Y=0;Y<6;Y++)kt(lt,.006+Y%3*.014,.012-Math.floor(Y/3)*.014-Y%3*.004,.004,$[Y],.009,.007);let J=(Y,it,et=.85,wt=.05)=>new Ut({color:Y,emissive:Y,emissiveIntensity:it,metalness:wt,roughness:et}),A={glove:J(4867384,.12),gloveLight:J(5919296,.12),guard:J(1776412,.15,.45,.35),skin:J(12094060,.12,.7,0),sleeve:J(5459516,.12,.95,.02),cuff:J(2696991,.15,.7,.15)},T=1.35,X=.019*T,ct=new Ee;ct.position.copy(n(.318,.975,.5)),i.add(ct),st(ct,Be(.075,.04,.15,.008),Ot,0,-.01,0),st(ct,new Te(.014,.004,.12),x,0,.011,0);let ut=new Ee;ct.add(ut),st(ut,new ge(.008,.011,.07,8),r,0,.035,0);let Mt=new Ee;Mt.position.set(.012,.075,0),Mt.rotation.set(0,-.3,-Math.PI/2+.15),ut.add(Mt),st(Mt,new ge(X*.95,X,.12,14),A.guard,0,0,0),st(Mt,new ge(X*1.25,X*1.15,.026,18),jt,0,.07,0),st(Mt,new ge(X,X*1.2,.005,18),l,0,.085,0),st(Mt,new ge(X*.58,X*.58,.007,16),vt.red,0,.087,0);let Pt=new Ee;Pt.scale.set(-T,T,T),Pt.position.y=-.012,Mt.add(Pt);let ft=new Ke().setFromAxisAngle(new R(0,1,0),-.6),yt=new R(-.5,-1,.45).normalize().applyQuaternion(Mt.quaternion.clone().invert());yt.x=-yt.x,yt.applyQuaternion(ft.clone().invert());let Lt=gm(A,.019,yt);Lt.quaternion.copy(ft),Pt.add(Lt);let G=new Ee;G.position.copy(n(.663,1.12,.44)),i.add(G),st(G,Be(.09,.03,.09,.008),Ot,0,-.012,0),st(G,new ge(.024,.042,.04,12),jt,0,.012,0);let D=new Ee;G.add(D),st(D,new ge(.009,.011,.08,8),r,0,.05,0),st(D,new hi(X,.085,4,14),A.guard,0,.13,0);let O=new Ee;O.position.set(0,.195,-.004),O.rotation.x=.25,O.scale.setScalar(1.3),D.add(O),st(O,Be(.046,.05,.044,.014),A.guard,0,0,0),st(O,Be(.05,.016,.03,.006),jt,0,-.026,.004);let tt=(Y,it,et,wt)=>{let Ft=st(O,et,wt,Y,.025+it,.008-it*.3);return Ft.rotation.x=.3,Ft};tt(-.011,0,new ge(.0065,.0065,.006,14),vt.red),tt(.011,.001,new ge(.0075,.0085,.006,14),h),tt(.011,.005,new en(.005,10,6),r);for(let[Y,it,et]of[[-.011,-.012,0],[.011,-.014,1]]){let wt=st(O,It(.0065,.0065,.006,14),et?o:jt,Y,it,.023);if(et)for(let Ft=0;Ft<3;Ft++)st(O,new Te(.009,.0012,.002),h,Y,it-.003+Ft*.003,.0265)}st(D,Be(.012,.022,.012,.004),vt.red,0,.17,-X-.004);let at=new Ke().setFromAxisAngle(new R(0,1,0),-1),_t=at.clone().invert(),Ct=gm(A,.019,new R(.55,-1,.5).normalize().applyQuaternion(_t),new R(.55,-.45,.7).applyQuaternion(_t));Ct.position.y=.12,Ct.scale.setScalar(T),Ct.quaternion.copy(at),D.add(Ct);let Xt=new Ut({color:4868148,metalness:0,roughness:.95}),Et=new Ut({color:3486762,metalness:0,roughness:.95}),Jt=new Ut({color:2762272,metalness:.1,roughness:.8});for(let Y of[.418,.588]){let it=n(Y,.93,.56),et=new R(it.x*1.15,it.y-.12,mi.z+.2),wt=new R().subVectors(it,et),Ft=wt.length(),qt=new Nt(new hi(.058,Ft,6,16),Xt);qt.quaternion.setFromUnitVectors(new R(0,1,0),wt.normalize()),qt.position.copy(et).addScaledVector(wt,Ft*.5),i.add(qt);let re=new Nt(Be(.07,.02,.06,.01),Et);re.quaternion.copy(qt.quaternion),re.position.copy(it).addScaledVector(wt,-.03).add(new R(0,.05,0)),i.add(re);let Me=new Nt(Be(.05,.08,.02,.006),Et);Me.quaternion.copy(qt.quaternion),Me.position.copy(et).addScaledVector(wt,Ft*.62).add(new R(Y<.5?-.05:.05,.02,0)),Me.rotateY(Y<.5?-1.1:1.1),i.add(Me);for(let Se=0;Se<3;Se++){let $e=new Nt(new Jn(.058,.005,6,18,Math.PI),Et);$e.quaternion.copy(qt.quaternion),$e.rotateX(Math.PI/2),$e.position.copy(et).addScaledVector(wt,Ft*(.45+Se*.12)),i.add($e)}let Re=n(Y+(Y<.5?.02:-.02),1.15,.85),De=new R().subVectors(Re,it),ze=De.length(),un=new Nt(new hi(.052,ze,6,14),Xt);un.quaternion.setFromUnitVectors(new R(0,1,0),De.normalize()),un.position.copy(it).addScaledVector(De,ze*.5),i.add(un);let fn=new Nt(Be(.09,.07,.14,.03),Jt);fn.position.copy(n(Y+(Y<.5?.01:-.01),.885,.95)),fn.lookAt(mi),i.add(fn)}let se=new Ni(10471679,.6,2.2,1.5);se.position.set(0,1,-.2),i.userData.light=se;let zt="#5fe8ff",ce="#1f6a7a",he=(Y,it,et,wt)=>{let Ft=Y.createRadialGradient(it/2,et/2,10,it/2,et/2,it*.7);Ft.addColorStop(0,"#062a30"),Ft.addColorStop(1,"#021014"),Y.fillStyle=Ft,Y.fillRect(0,0,it,et),Y.strokeStyle=ce,Y.lineWidth=2,Y.strokeRect(3,3,it-6,et-6),Y.lineWidth=1,Y.fillStyle=zt,Y.font="bold 12px monospace",Y.fillText(wt,9,17)},Ye=(Y,it,et,wt,Ft,qt,re)=>{Y.fillStyle=zt,Y.font="bold 12px monospace",Y.fillText(Ft,it,et-3),Y.fillText(String(Math.round(qt*100)).padStart(3," ")+"%",it+wt-36,et-3),Y.strokeStyle=ce,Y.strokeRect(it+.5,et+.5,wt,9),Y.fillStyle=re,Y.fillRect(it+2,et+2,Math.max(0,(wt-3)*Math.min(1,qt)),6)},Ze=(Y,it,et,wt)=>{Y.strokeStyle=ce;for(let Ft of[1,.66,.33])Y.beginPath(),Y.arc(it,et,wt*Ft,0,Math.PI*2),Y.stroke();Y.beginPath(),Y.moveTo(it-wt,et),Y.lineTo(it+wt,et),Y.moveTo(it,et-wt),Y.lineTo(it,et+wt),Y.stroke()},je=new Ke,Ve=new R,Pn=new R;return i.userData.update=(Y,it)=>{let et=Yt[0].ctx;he(et,256,176,"ZIEL"),Ze(et,128,88,60),je.copy(it.quat).invert();let wt=it.target;if(wt&&wt.alive){Ve.copy(wt.getWorldPos(Pn)).sub(it.pos);let Se=Ve.length();Ve.applyQuaternion(je).normalize();let $e=Math.acos(di.clamp(-Ve.z,-1,1))/Math.PI,Un=Math.hypot(Ve.x,Ve.y)||1,C=128+Ve.x/Un*$e*60,Z=88-Ve.y/Un*$e*60;et.strokeStyle="#ff5040",et.lineWidth=2,et.strokeRect(C-7,Z-7,14,14),et.lineWidth=1,et.fillStyle="#ff8060",et.font="bold 12px monospace",et.fillText(wt.name.slice(0,26),9,166),et.fillText(Math.round(Se)+" m",190,17),et.strokeStyle="#7f3f30",et.strokeRect(150.5,158.5,96,7),et.fillStyle="#ff6040",et.fillRect(152,160,93*Math.max(0,wt.hp/wt.maxHp),4)}else et.fillStyle=ce,et.font="bold 12px monospace",et.fillText("KEIN ZIEL",9,166);Yt[0].tex.needsUpdate=!0,et=Yt[1].ctx,he(et,256,184,"RADAR");let Ft=128,qt=96,re=66,Me=4500,Re=et.createRadialGradient(Ft,qt,5,Ft,qt,re);Re.addColorStop(0,"rgba(60,220,255,0.25)"),Re.addColorStop(1,"rgba(60,220,255,0.05)"),et.fillStyle=Re,et.beginPath(),et.arc(Ft,qt,re,0,Math.PI*2),et.fill(),et.strokeStyle="#2fb8d0",et.beginPath(),et.arc(Ft,qt,re,0,Math.PI*2),et.stroke(),et.strokeStyle="rgba(80,210,240,0.45)";for(let Se of[.35,.7])et.beginPath(),et.ellipse(Ft,qt,re,re*Se,0,0,Math.PI*2),et.stroke(),et.beginPath(),et.ellipse(Ft,qt,re*Se,re,0,0,Math.PI*2),et.stroke();et.beginPath(),et.moveTo(Ft-re,qt),et.lineTo(Ft+re,qt),et.moveTo(Ft,qt-re),et.lineTo(Ft,qt+re),et.stroke();let De=(Se,$e,Un)=>{Ve.subVectors(Se,it.pos).applyQuaternion(je);let C=Ve.x/Me,Z=Ve.z/Me,ht=Math.hypot(C,Z);ht>1&&(C/=ht,Z/=ht),et.fillStyle=$e,et.fillRect(Ft+C*re-Un/2,qt+Z*re*.7-Un/2-Ve.y/Me*re*.3,Un,Un)};De(Y.carrier.center,"#4ab0ff",6),Y.station&&De(Y.station.center,"#9fe8ff",6);for(let Se of Y.cruisers)Se.alive&&De(Se.center,"#ff4030",7);for(let Se of Y.fighters)Se.alive&&De(Se.pos,"#ff7060",3);for(let Se of Y.wingmen)Se.alive&&De(Se.pos,"#7fffb0",3);et.fillStyle="#ffffff",et.fillRect(Ft-2,qt-2,4,4);let ze=it.atmoAlt??0;et.fillStyle=ze<0?"#ff5040":ze<1900?"#ffc040":zt,et.font="bold 12px monospace",et.fillText("ATM "+(ze<0?"EINTRITT":"+"+Math.round(ze)+" m"),140,17),et.fillStyle=zt,et.fillText("TEMPO "+Math.round(it.speed)+" m/s",9,178),Yt[1].tex.needsUpdate=!0,et=Yt[2].ctx,he(et,256,176,"SYSTEME"),Ye(et,10,36,236,"SCHILD",it.shield/100,"#4ab0ff"),Ye(et,10,64,236,"RUMPF",it.hull/100,it.hull<30?"#ff4030":"#5ae08a"),Ye(et,10,92,236,"BOOST",it.boost/100,"#ffc040"),Ye(et,10,120,236,"SCHUB",it.throttle,"#7fe8c0"),et.strokeStyle="#6aff9a",et.strokeRect(10+236*.35,119,236*.3,12),et.font="bold 12px monospace",et.fillStyle=it.overheated?"#ff5040":zt,et.fillText(it.overheated?"LASER \xDCBERHITZT":"LASER "+Math.round(it.heat)+"\xB0",10,152);for(let Se=0;Se<10;Se++)et.fillStyle=Se<it.missiles?"#ffb040":"#1f3a40",et.fillRect(130+Se*11,142,8,12);let un=Y.wingmen.filter(Se=>Se.alive).length;et.fillStyle="#7fffb0",et.fillText("STAFFEL "+un+"/4",10,170),Yt[2].tex.needsUpdate=!0,ut.rotation.x=.35-it.throttle*.7;let fn=it.input||{pitch:0,roll:0,yaw:0};D.rotation.x=di.clamp(fn.pitch,-1,1)*.25,D.rotation.z=di.clamp(fn.roll+fn.yaw*.5,-1,1)*.25,U.rotation.z=2.2-it.speed/175*4.4},i.userData.eye=mi.clone(),i.userData.fov=74,i}function mm(){return En(128,128,(i,t)=>{i.fillStyle="#000",i.fillRect(0,0,t,t),i.strokeStyle="#ffb060",i.lineWidth=3;for(let e=0;e<=10;e++){let n=Math.PI*.75+e/10*Math.PI*1.5;i.beginPath(),i.moveTo(64+Math.cos(n)*48,64+Math.sin(n)*48),i.lineTo(64+Math.cos(n)*58,64+Math.sin(n)*58),i.stroke()}i.fillStyle="#ff6030",i.font="bold 16px monospace",i.fillText("2000",44,98)})}function Be(i,t,e,n,s=4){let r=new Te(i,t,e,s,s,s),o=r.attributes.position,a=r.attributes.normal,l=Math.max(0,i/2-n),c=Math.max(0,t/2-n),h=Math.max(0,e/2-n),u=new R,f=new R;for(let d=0;d<o.count;d++)u.fromBufferAttribute(o,d),f.set(di.clamp(u.x,-l,l),di.clamp(u.y,-c,c),di.clamp(u.z,-h,h)),u.sub(f),!(u.lengthSq()<1e-14)&&(u.normalize(),a.setXYZ(d,u.x,u.y,u.z),o.setXYZ(d,f.x+u.x*n,f.y+u.y*n,f.z+u.z*n));return r}function gm(i,t,e,n=null){let s=new Ee,r=new R(0,1,0),o=new R,a=(v,E,P,N)=>{o.subVectors(E,v);let I=o.length(),k=new Nt(new hi(P,I,3,8),N);return k.quaternion.setFromUnitVectors(r,o.normalize()),k.position.addVectors(v,E).multiplyScalar(.5),s.add(k),k},l=(v,E,P,N,I)=>{let k=new Nt(v,E),K=N.clone().normalize(),F=new R().crossVectors(K,I).normalize(),H=new R().crossVectors(F,K);return k.quaternion.setFromRotationMatrix(new fe().makeBasis(K,H,F)),k.position.copy(P),s.add(k),k},c=(v,E,P)=>new R(E*Math.cos(v),P,E*Math.sin(v)),h=[[.026,.0077,[.04,.025,.019]],[.009,.0081,[.044,.028,.02]],[-.008,.0077,[.041,.026,.019]],[-.024,.0068,[.032,.02,.017]]],u=-.25,f=t+.017;for(let[v,E,P]of h){let N=t+E*.6,I=[c(u,f,v)],k=u;for(let Q of P)k-=2*Math.asin(Math.min(.98,Q/(2*N))),I.push(c(k,N,v-.001*I.length));a(I[0],I[1],E,i.glove),a(I[1],I[2],E*.93,i.glove);let K=I[2].clone().lerp(I[3],.12);a(K,I[3],E*.82,i.skin);let F=new Nt(new ge(E*.98,E*.98,.004,10),i.gloveLight);F.quaternion.setFromUnitVectors(r,o.subVectors(I[3],I[2]).normalize()),F.position.copy(I[2]).lerp(I[3],.08),s.add(F);let H=c(u,1,0).setY(0),nt=new R(-H.z,0,H.x);l(Be(.018,.0155,.011,.0045),i.guard,c(u,f+.008,v),nt,r);let j=I[0].clone().lerp(I[1],.55),pt=j.clone().setY(0).normalize();l(Be(.012,.012,.005,.0022),i.guard,j.clone().addScaledVector(pt,E*.9),new R(-pt.z,0,pt.x),r)}let d=c(u+.25,1,0);l(Be(.016,.068,.008,.004),i.guard,c(u+.25,f+.003,.001),new R(-d.z,0,d.x),r);let g=c(u,f-.004,0),x=n?g.clone().addScaledVector(n.clone().normalize(),.088):new R(.042,-.026,.078),p=new R().subVectors(x,g).normalize(),m=new R(1,0,0).addScaledVector(p,-p.x).normalize(),_=new R().crossVectors(p,m),y=l(Be(.08,.072,.026,.011),i.glove,g.clone().addScaledVector(p,.04),p,_);l(Be(.05,.048,.006,.003),i.gloveLight,g.clone().addScaledVector(p,.044).addScaledVector(m,.012),p,_),l(Be(.04,.046,.026,.012),i.glove,new R(.03,-.012,.03),new R(1,0,-.6),r);let M=[new R(.026,.02,.036),new R(.006,.042,.03),new R(-.018,.05,.022),new R(-.031,.053,.004)];a(M[0],M[1],.0112,i.glove),a(M[1],M[2],.0098,i.glove),a(M[2].clone().lerp(M[3],.15),M[3],.0086,i.skin);let S=e.clone().normalize(),b=(v,E,P,N,I)=>{let k=new Nt(new ge(v,E,P,14),N);return k.quaternion.setFromUnitVectors(r,S),k.position.copy(x).addScaledVector(S,I),s.add(k),k};b(.03,.033,.055,i.glove,.008),b(.0345,.0345,.016,i.cuff,.022),b(.037,.046,.3,i.sleeve,.185);for(let v=0;v<3;v++)b(.04+v*.002,.041+v*.002,.01,i.sleeve,.07+v*.07);return s}function nn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new me;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Em(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=Em(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Em(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Fe(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function gd(i,t){let e=-Math.PI/2+t*Math.PI*2,n=Math.cos(e),s=Math.sin(e),r=2/(s<0&&i.nb||i.n),o=(i.top+i.bot)/2,a=(i.top-i.bot)/2;return[Math.sign(n)*Math.abs(n)**r*i.hw,o+Math.sign(s)*Math.abs(s)**r*a]}function Ts(i,t){if(t<=i[0].z)return i[0];for(let e=0;e<i.length-1;e++){let n=i[e],s=i[e+1];if(t<=s.z){let r=(t-n.z)/(s.z-n.z),o=a=>(n[a]||n.n)+((s[a]||s.n)-(n[a]||n.n))*r;return{z:t,hw:o("hw"),top:o("top"),bot:o("bot"),n:o("n"),nb:o("nb")}}}return i[i.length-1]}function wr(i,t){let e=(i.top+i.bot)/2,n=(i.top-i.bot)/2,s=t<e&&i.nb||i.n,r=Math.min(1,Math.abs((t-e)/n));return i.hw*Math.pow(1-Math.pow(r,s),1/s)}function ws(i,{capStart:t=!0,capEnd:e=!0,vUnit:n=100}={}){let s=[],r=[],o=[],a=lu;for(let u of i)for(let f=0;f<=a;f++){let[d,g]=gd(u,f/a);s.push(d,g,u.z),r.push(f/a,u.z/n)}let l=a+1;for(let u=0;u<i.length-1;u++)for(let f=0;f<a;f++){let d=u*l+f,g=d+1,x=d+l,p=x+1;o.push(d,g,x,g,p,x)}let c=(u,f)=>{let d=i[u],g=s.length/3;s.push(0,(d.top+d.bot)/2,d.z),r.push(.5,.5);for(let x=0;x<=a;x++){let[p,m]=gd(d,x/a);s.push(p,m,d.z),r.push(p/200+.5,m/200+.5)}for(let x=0;x<a;x++)f?o.push(g,g+2+x,g+1+x):o.push(g,g+1+x,g+2+x)};t&&c(0,!0),e&&c(i.length-1,!1);let h=new me;return h.setAttribute("position",new Vt(s,3)),h.setAttribute("uv",new Vt(r,2)),h.setIndex(o),h.computeVertexNormals(),h}function cu(i,t,e,n=null){_m(i.map(s=>({...s,n:Math.min(s.n,s.nb||s.n)})),t,e,n)}function As(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function Cs(i,t=!0){let e=new Dn(i);return e.wrapS=e.wrapT=ei,t&&(e.colorSpace=Ge),e.anisotropy=8,e}function Rs(i,t=6){let e=i.map(([r,o,a,l,c,h])=>({z:r,hw:o,top:a,bot:l,n:c,nb:h||c})),n=[],s=(r,o,a,l,c)=>.5*(2*o+(-r+a)*c+(2*r-5*o+4*a-l)*c*c+(-r+3*o-3*a+l)*c*c*c);for(let r=0;r<e.length-1;r++){let o=e[Math.max(0,r-1)],a=e[r],l=e[r+1],c=e[Math.min(e.length-1,r+2)],h=Math.max(1,Math.ceil((l.z-a.z)/t));for(let u=0;u<h;u++){let f=u/h,d={z:a.z+(l.z-a.z)*f};for(let g of["hw","top","bot","n","nb"])d[g]=s(o[g],a[g],l[g],c[g],f);d.hw=Math.max(.5,d.hw),d.n=Math.max(2,d.n),d.nb=Math.max(2,d.nb),d.top-d.bot<1&&(d.top=d.bot+1),n.push(d)}}return n.push({...e[e.length-1]}),n}function Tm(i,t,e,n=0){let s=i.attributes.position,r=i.attributes.uv;for(let o=0;o<s.count;o++)r.setXY(o,s.getZ(o)/t,(s.getY(o)-n)/e);return r.needsUpdate=!0,i}function Er(i,{vUnit:t=100,M:e=lu}={}){let n=[],s=[],r=[];for(let l of i){let c=2/l.n;for(let h=0;h<=e;h++){let u=-Math.PI/2+h/e*Math.PI*2,f=Math.cos(u),d=Math.sin(u);n.push((l.cx||0)+Math.sign(f)*Math.abs(f)**c*l.hw,(l.cy||0)+Math.sign(d)*Math.abs(d)**c*l.hh,l.z),s.push(h/e,l.z/t)}}let o=e+1;for(let l=0;l<i.length-1;l++)for(let c=0;c<e;c++){let h=l*o+c,u=h+1,f=h+o,d=f+1;r.push(h,u,f,u,d,f)}let a=new me;return a.setAttribute("position",new Vt(n,3)),a.setAttribute("uv",new Vt(s,2)),a.setIndex(r),a.computeVertexNormals(),a}var hu=class{constructor(){this.p=[],this.uv=[]}quad(t,e,n,s,r,o=20){let a=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],l=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],c=[a[1]*l[2]-a[2]*l[1],a[2]*l[0]-a[0]*l[2],a[0]*l[1]-a[1]*l[0]],u=c[0]*r[0]+c[1]*r[1]+c[2]*r[2]<0?[t,n,e,t,s,n]:[t,e,n,t,n,s],f=Math.abs(r[0])>.5?2:0;for(let d of u)this.p.push(...d),this.uv.push(d[f]/o,d[1]/o)}geo(){let t=new me;return t.setAttribute("position",new Vt(this.p,3)),t.setAttribute("uv",new Vt(this.uv,2)),t.computeVertexNormals(),t}};function Oi(i,t,e,n,s,r=.8){let o=new hu,a=typeof n=="function"?n:()=>n,l=typeof s=="function"?s:()=>s;for(let c of[-1,1]){let h=null;for(let u of i){let f=t(u),d=e(u),g=a(u),x=l(u),p=wr(u,f),m=wr(u,d),y=d>f&&p>1.5&&m>1.5&&f>u.bot&&d<u.top?{IB:[c*(p-r),f,u.z],OB:[c*(p+g),f,u.z],OT:[c*(m+x),d,u.z],IT:[c*(m-r),d,u.z]}:null;h&&y&&(o.quad(h.IB,h.OB,y.OB,y.IB,[0,-1,0]),o.quad(h.OB,h.OT,y.OT,y.OB,[c,0,0]),o.quad(h.OT,h.IT,y.IT,y.OT,[0,1,0])),y&&!h&&o.quad(y.IB,y.OB,y.OT,y.IT,[0,0,-1]),h&&!y&&o.quad(h.IB,h.OB,h.OT,h.IT,[0,0,1]),h=y}h&&o.quad(h.IB,h.OB,h.OT,h.IT,[0,0,1])}return o.geo()}function QM(i,t,e,n,s=2.4,r=1.4,o=10){let a=new hu;for(let l of[-1,1]){let c=[];for(let f=0;f<=o;f++){let d=t+(e-t)*f/o;c.push([wr(i,d),d])}let h=c.map((f,d)=>{let g=c[Math.max(0,d-1)],x=c[Math.min(c.length-1,d+1)],p=x[1]-g[1],m=-(x[0]-g[0]);p<0&&(p=-p,m=-m);let _=Math.hypot(p,m)||1;return[p/_,m/_]}),u=(f,d,g)=>[l*(c[f][0]+h[f][0]*d),c[f][1]+h[f][1]*d,g];for(let f=0;f<o;f++){let d=[l*h[f][0],h[f][1],0];a.quad(u(f,r,n-s/2),u(f,r,n+s/2),u(f+1,r,n+s/2),u(f+1,r,n-s/2),d),a.quad(u(f,-.4,n-s/2),u(f,r,n-s/2),u(f+1,r,n-s/2),u(f+1,-.4,n-s/2),[0,0,-1]),a.quad(u(f,-.4,n+s/2),u(f,r,n+s/2),u(f+1,r,n+s/2),u(f+1,-.4,n+s/2),[0,0,1])}}return a.geo()}function jM(){let e=gn(21),n=As(1024,1024),s=As(1024,1024),r=n.getContext("2d"),o=s.getContext("2d");r.fillStyle="#dfe3e8",r.fillRect(0,0,1024,1024),o.fillStyle="#808080",o.fillRect(0,0,1024,1024);let a=()=>{let f=e();if(f<.12){let g=192+Math.floor(e()*14);return[g-10,g-2,g+10]}if(f<.3){let g=208+Math.floor(e()*10);return[g-6,g,g+8]}let d=222+Math.floor(e()*14);return[d-4,d,d+4]},l=(f,d=0)=>`rgb(${f[0]+d},${f[1]+d},${f[2]+d})`,c=(f,d,g,x,p)=>{r.fillStyle=p?"rgba(58,68,84,0.75)":"rgba(80,90,106,0.55)",r.fillRect(f,d,g,x),o.fillStyle=p?"#2a2a2a":"#484848",o.fillRect(f,d,g,x)},h=64,u=256;for(let f=0;f<1024/h;f++){let d=f%2*u*.5+f%3*40;for(let g=-1;g<1024/u+1;g++){let x=f*h,p=g*u+d,m=a();if(r.fillStyle=l(m),r.fillRect(x,p,h,u),e()<.55){let y=p+Math.floor(u*(.25+e()*.5));r.fillStyle=l(a()),r.fillRect(x,y,h,p+u-y),c(x,y,h,2,!1)}if(e()<.25){let y=x+(e()<.5?h/2:h/3),M=p+Math.floor(e()*u*.5);r.fillStyle=l(m,-6),r.fillRect(y,M,x+h-y,u*.4),c(y,M,2,u*.4,!1),c(y,M,x+h-y,2,!1)}let _=r.createLinearGradient(x,0,x+h,0);if(_.addColorStop(0,"rgba(255,255,255,0.10)"),_.addColorStop(1,"rgba(60,76,100,0.08)"),r.fillStyle=_,r.fillRect(x,p,h,u),c(x,p,h,2,f%4===0),c(x,p,2,u,f%4===0),r.fillStyle="rgba(255,255,255,0.55)",r.fillRect(x+2,p+2,h-2,1),e()<.4){let y=x+8+Math.floor(e()*(h-30)),M=p+16+Math.floor(e()*(u-50)),S=10+Math.floor(e()*14),b=10+Math.floor(e()*24);r.strokeStyle="rgba(78,88,104,0.6)",r.lineWidth=1.5,r.strokeRect(y,M,S,b),o.strokeStyle="#505050",o.strokeRect(y,M,S,b)}if(e()<.14){let y=x+8+Math.floor(e()*(h-24)),M=p+10+Math.floor(e()*(u-40));for(let S=0;S<4;S++)r.fillStyle="rgba(64,72,84,0.75)",r.fillRect(y,M+S*6,14,3),o.fillStyle="#3a3a3a",o.fillRect(y,M+S*6,14,3)}e()<.05&&(r.fillStyle=e()<.5?"rgba(160,50,40,0.7)":"rgba(70,90,120,0.7)",r.fillRect(x+10,p+20+Math.floor(e()*100),4,4))}}for(let f=0;f<140;f++)r.fillStyle=`rgba(${100+Math.floor(e()*30)},${112+Math.floor(e()*30)},${134+Math.floor(e()*30)},${.025+e()*.04})`,r.beginPath(),r.ellipse(e()*1024,e()*1024,6+e()*30,20+e()*90,0,0,Math.PI*2),r.fill();return{map:Cs(n),bump:Cs(s,!1)}}function t2(){let e=gn(7),n=As(1024,512),s=As(1024,512),r=As(1024,512),o=n.getContext("2d"),a=s.getContext("2d"),l=r.getContext("2d");o.fillStyle="#232a33",o.fillRect(0,0,1024,512),a.fillStyle="#000",a.fillRect(0,0,1024,512),l.fillStyle="#606060",l.fillRect(0,0,1024,512);let c=64;for(let h=0;h<512;h+=c){o.fillStyle="#3b444f",o.fillRect(0,h,1024,8),l.fillStyle="#a0a0a0",l.fillRect(0,h,1024,8);let u=4;for(;u<1008;){let f=4+Math.floor(e()*14),d=e()<.78;for(let g=0;g<f&&u<1008;g++){let x=d&&e()<.8;if(o.fillStyle=x?"#cfd6dc":"#2e3742",o.fillRect(u,h+22,12,26),l.fillStyle="#404040",l.fillRect(u,h+22,12,26),x){let p=e()<.55,m=.55+e()*.45,_=p?[255,214,150]:[190,220,255];a.fillStyle=`rgb(${Math.floor(_[0]*m)},${Math.floor(_[1]*m)},${Math.floor(_[2]*m)})`,a.fillRect(u,h+22,12,26),o.fillStyle=`rgb(${_[0]},${_[1]},${_[2]})`,o.fillRect(u+1,h+23,10,24)}u+=18}u+=10+Math.floor(e()*30)}}for(let h=0;h<1024;h+=256)o.fillStyle="#151a20",o.fillRect(h,0,22,512),o.fillStyle="#4a535e",o.fillRect(h+22,0,3,512),a.fillStyle="#000",a.fillRect(h,0,25,512);for(let h=0;h<10;h++){let u=Math.floor(e()*1024),f=Math.floor(e()*512/c)*c+10;o.fillStyle="#5a636e",o.fillRect(u,f,30+e()*50,50),a.fillStyle="#000",a.fillRect(u,f,80,50)}return{map:Cs(n),emissive:Cs(s),bump:Cs(r,!1)}}function e2(){let e=gn(13),n=As(1024,1024),s=As(1024,1024),r=n.getContext("2d"),o=s.getContext("2d"),a=h=>Math.round((1-(h-30)/52)*1024),l=r.createLinearGradient(0,0,0,1024);l.addColorStop(0,"#d6e2e6"),l.addColorStop(.3,"#a9c2c9"),l.addColorStop(.62,"#7c9ea6"),l.addColorStop(1,"#4f6e66"),r.fillStyle=l,r.fillRect(0,0,1024,1024);for(let h of[76,71])for(let u=4;u<1024;u+=36)r.fillStyle="#ffffff",r.fillRect(u,a(h),24,5);for(let h of[64,58]){r.fillStyle="rgba(236,242,244,0.9)",r.fillRect(0,a(h),1024,9);for(let u=0;u<1024;u+=64)r.fillStyle="rgba(120,140,148,0.8)",r.fillRect(u,a(h)+9,4,a(h-6)-a(h)-9)}let c=(h,u,f,d)=>{r.fillStyle="#4a3c2c",r.fillRect(h-f*.07,u-f*1,f*.14,f*1);for(let g=0;g<7;g++){let x=(e()-.5)*f*1.4,p=-f*(.95+e()*.9),m=f*(.42+e()*.4),_=(d?118:82)+Math.floor(e()*50);r.fillStyle=d?`rgb(${78+Math.floor(e()*30)},${_},${74+Math.floor(e()*20)})`:`rgb(${44+Math.floor(e()*30)},${_},${40+Math.floor(e()*22)})`,r.beginPath(),r.arc(h+x,u+p,m,0,Math.PI*2),r.fill(),r.fillStyle="rgba(176,214,136,0.32)",r.beginPath(),r.arc(h+x-m*.3,u+p-m*.35,m*.4,0,Math.PI*2),r.fill()}};for(let h=0;h<22;h++)c(e()*1024,a(48)+e()*16,34+e()*20,!0);r.fillStyle="rgba(160,190,198,0.3)",r.fillRect(0,a(64),1024,a(47)-a(64)),r.fillStyle="#d0d8dc",r.fillRect(0,a(44.5),1024,10);for(let h=0;h<20;h++)c(e()*1024,a(39)-e()*12,50+e()*34,!1);for(let h=0;h<160;h++)r.fillStyle=`rgb(${36+Math.floor(e()*30)},${104+Math.floor(e()*70)},${40+Math.floor(e()*30)})`,r.beginPath(),r.arc(e()*1024,a(39)-e()*40,8+e()*16,0,Math.PI*2),r.fill();r.fillStyle="#c4ced2",r.fillRect(0,a(38.5),1024,1024-a(38.5));for(let h=0;h<6;h++){let u=e()*1024,f=24+e()*70;r.fillStyle=`rgba(255,255,255,${.14+e()*.16})`,r.beginPath(),r.moveTo(u,0),r.lineTo(u+f,0),r.lineTo(u+f+300,1024),r.lineTo(u+300,1024),r.closePath(),r.fill()}return o.fillStyle="#000",o.fillRect(0,0,1024,1024),o.globalAlpha=.6,o.drawImage(n,0,0),o.globalAlpha=1,{map:Cs(n),emissive:Cs(s)}}function n2(){let e=gn(9),n=As(512,512),s=As(512,512),r=n.getContext("2d"),o=s.getContext("2d");r.fillStyle="#1e252e",r.fillRect(0,0,512,512),o.fillStyle="#000",o.fillRect(0,0,512,512);for(let a=0;a<40;a++){let l=34+Math.floor(e()*20);r.fillStyle=`rgb(${l},${l+6},${l+14})`,r.fillRect(e()*512,e()*512,20+e()*90,10+e()*60)}r.strokeStyle="#3a4552";for(let a=0;a<512;a+=64)r.strokeRect(a,0,64,512);for(let a=0;a<26;a++){let l=e()*512,c=e()*512,h=e()<.75;o.fillStyle=h?"#6ac8ff":"#ffd9a0",r.fillStyle=h?"#9fdcff":"#ffe6c0";let u=8+e()*26;o.fillRect(l,c,u,5),r.fillRect(l,c,u,5)}return{map:Cs(n),emissive:Cs(s)}}var i2=[[-258,64,50,24,4.6,3.2],[-240,69,60,26,5.4,3.4],[-200,71,68,28,5.8,3.4],[-110,71,76,30,5.8,3.4],[-74,70,80,32,5.8,3.4],[-60,69,82,52,5.7,3.4],[-40,68,85,63,5.6,3.4],[30,63,89,68,5.4,3.4],[80,57,85,66,5.1,3.4],[120,49,76,58,4.8,3.4],[150,41,66,50,4.4,3.2],[176,33,56,40,3.8,3],[196,26,47,32,3.2,2.8],[210,19,42,30,2.8,2.6],[220,6,37,31,2.2,2.2]],s2=[[-262,66,24,-32,4.6,3.6],[-242,74,20,-33,5.6,4.2],[-196,77,15,-35,6.4,4.4],[-80,78,11,-36,6.6,4.2],[-46,77,20,-33,6.6,3.6],[-10,75,24,-24,6.4,3],[50,70,25,-20,6,3],[100,63,24,-18,5.6,3],[148,51,21,-17,4.8,3],[184,38,16,-15,4,3],[212,27,11,-12,3.2,3],[238,12,6,-6,2.4,2.4]],r2=[[-250,46,-33,-42,4.6,2.2],[-238,64,-34,-50,5.8,2.3],[-204,70,-35,-56,6,2.3],[-140,71,-36,-59,6,2.3],[-74,70,-36,-60,6,2.3],[-30,66,-34,-58,5.6,2.4],[0,62,-32,-55,5,2.6],[30,58,-30,-54,4.8,2.8],[54,56,-30,-53,4.8,2.8]],o2=[[152,46,-29,-47,4.4,2.8],[170,39,-27,-43,4,2.8],[192,29,-24,-36,3,2.6],[208,19,-21,-30,2.6,2.4],[220,8,-20,-27,2.2,2.2]],a2=[[184,27,34,-30,3.8,3.2],[214,23,27,-25,3.6,3],[240,18,21,-19,3.4,3],[254,15,17,-15,3.2,3]],l2=[[50,52,-28,-42,4.6],[100,50,-28,-42,4.6],[156,44,-28,-42,4.4]],c2=[[-256,58,30,-24,5],[-238,64,33,-38,5.6],[-200,67,34,-42,6],[-140,68,35,-43,6],[-60,66,36,-43,6],[0,64,36,-38,6],[80,57,34,-36,6],[140,45,32,-34,5.4],[180,33,26,-30,4.6],[212,22,18,-22,3.6],[244,9,9,-10,2.6]],h2=[[-74,30,40,31,3.6],[-56,62,72,31,5.4],[-24,63,82,31,5.4],[30,59,84,31,5.2],[80,53,82,31,5],[120,45,71,31,4.6],[150,37,61,31,4.2],[176,29,50,31,3.6],[194,12,40,31,2.8]],Tr={x:96,z:240,yUp:16,yLo:-72,k:1.1};function wm(){let i=new Ee,t=jM(),e=t2(),n=e2(),s=n2(),r=(D,O,tt)=>{let at=D.clone();return at.repeat.set(O,tt),at},o=new Ut({color:16777215,map:r(t.map,2,.8),bumpMap:r(t.bump,2,.8),bumpScale:.7,metalness:.14,roughness:.52,vertexColors:!0});o.userData.shade=!0;let a=new Ut({color:4608094,metalness:.5,roughness:.6}),l=new Ut({color:15922422,metalness:.15,roughness:.45,vertexColors:!0});l.userData.shade=!0;let c=new Ut({color:5002334,metalness:.6,roughness:.5}),h=new Ut({color:15659250,map:t.map,bumpMap:t.bump,bumpScale:.5,metalness:.15,roughness:.5}),u=new Ut({color:16777215,map:e.map,emissive:16777215,emissiveMap:e.emissive,emissiveIntensity:1.25,bumpMap:e.bump,bumpScale:.8,metalness:.4,roughness:.6}),f=new Ut({color:16777215,map:n.map,emissive:16777215,emissiveMap:n.emissive,emissiveIntensity:.5,metalness:.45,roughness:.08}),d=new Ut({color:16777215,map:r(s.map,3,2),emissive:16777215,emissiveMap:r(s.emissive,3,2),emissiveIntensity:1.2,metalness:.6,roughness:.4}),g=new Ut({color:2501426,metalness:.7,roughness:.45}),x=new Ut({color:9278621,map:t.map,metalness:.55,roughness:.45}),p=new Ut({color:7568003,metalness:.75,roughness:.4}),m=new Ut({color:9417924,metalness:.9,roughness:.06,emissive:2775658,emissiveIntensity:.6}),_=new qe({color:9427199}),y=new qe({color:16728128}),M=new qe({color:4259696}),S=new Ut({color:8029070,metalness:.5,roughness:.6,map:md()}),b=new qe({color:8377599}),v=new Ut({color:16185337,map:r(t.map,1,.45),metalness:.16,roughness:.42,vertexColors:!0});v.userData.shade=!0;let E=new Ut({color:8160398,metalness:.65,roughness:.38}),P=new Map,N=[.54,.6,.7],I=(D,O)=>{P.has(D)||P.set(D,[]);let tt=O.index?O.toNonIndexed():O;for(let at of Object.keys(tt.attributes))["position","normal","uv"].includes(at)||tt.deleteAttribute(at);if(tt.attributes.normal||tt.computeVertexNormals(),D.userData.shade){let at=tt.attributes.normal,_t=at.count,Ct=new Float32Array(_t*3);for(let Xt=0;Xt<_t;Xt++){let Et=Math.min(1,Math.max(0,(.45-at.getY(Xt))/1.3));Et=Et*Et*(3-2*Et);for(let Jt=0;Jt<3;Jt++)Ct[Xt*3+Jt]=1+(N[Jt]-1)*Et}tt.setAttribute("color",new Fe(Ct,3))}P.get(D).push(tt)},k=new Xe,K=(D,O=[0,0,0],tt=[0,0,0],at=[1,1,1])=>(k.position.set(...O),k.rotation.set(...tt),k.scale.set(...at),k.updateMatrix(),D.applyMatrix4(k.matrix)),F=(D,O)=>{let tt=new Te(O[0]-D[0],O[1]-D[1],O[2]-D[2]);return K(tt,[(D[0]+O[0])/2,(D[1]+O[1])/2,(D[2]+O[2])/2])},H=(D,O,tt=2.2)=>{let at=new R(...D),_t=new R(...O),Ct=new Te(tt,tt,at.distanceTo(_t));return k.position.copy(at).add(_t).multiplyScalar(.5),k.scale.set(1,1,1),k.lookAt(_t),k.updateMatrix(),Ct.applyMatrix4(k.matrix)},nt=[],j=(D,O)=>nt.push({min:new R(...D),max:new R(...O)}),pt=[[-35,-20,-266],[35,16,-110]],Q=[[-35,-20,-400],[35,16,-110]],gt=Rs(i2),mt=Rs(s2),Ht=Rs(r2),Yt=Rs(o2),z=Rs(c2),dt=Rs(h2),St=Rs(l2,8);I(o,ws(gt,{capStart:!1,vUnit:100})),I(o,ws(mt,{capStart:!1,vUnit:100})),I(o,ws(Ht,{vUnit:100})),I(o,ws(Yt,{vUnit:100})),I(u,Tm(ws(z,{capStart:!1}),64,32)),I(f,Tm(ws(dt),44,52,30)),I(d,ws(St,{vUnit:100}));let At=Rs(a2,6);I(o,ws(At,{capStart:!1,vUnit:100}));for(let D of[gt,mt,Ht,Yt,z,St,At])cu(D,46,j,Q);cu(gt.filter(D=>D.z<=-186),14,j,Q),cu(Ht.filter(D=>D.z<=-190),14,j,Q),I(x,K(new ge(11,12.5,3,32),[0,1,255.5],[Math.PI/2,0,0],[1,1.1,1])),I(a,Oi(At.filter(D=>D.z>226&&D.z<236),D=>D.bot+3,D=>D.top-3,.15,.15,.3));for(let D of[-1,1])I(_,F([D*8-1.5,-3,257],[D*8+1.5,5,257.6]));let vt=D=>O=>O.bot+(O.top-O.bot)*D,Ot=(D,O)=>tt=>tt.bot+(tt.top-tt.bot)*D+O,ae=(D,O,tt,at)=>{I(l,Oi(D,vt(O),Ot(O,tt),at,.05)),I(a,Oi(D,Ot(O,-.7),vt(O),.12,.12,.3))},Wt=(D,O,tt=.5)=>I(a,Oi(D,vt(O),Ot(O,tt),.1,.1,.3));Wt(gt,.42),ae(mt,.74,6,2.4),I(l,Oi(mt,vt(.32),Ot(.32,1.6),1.1,1.1)),Wt(mt,.52),I(a,Oi(mt.filter(D=>D.z<-40),vt(.1),vt(.15),.15,.15,.3));for(let D of[Ht,Yt])ae(D,.6,4,1.6),Wt(D,.32);let jt=(D,O,tt,at,_t=.55)=>{let Ct=Xt=>{let Et=Math.min(1,Math.max(0,(Xt-D)/(tt-D)));return O+(at-O)*Et*Et*(3-2*Et)};return[Xt=>Xt.bot+(Xt.top-Xt.bot)*Ct(Xt.z),Xt=>Xt.bot+(Xt.top-Xt.bot)*Ct(Xt.z)+_t]},te=(D,O,tt,at,_t,Ct=-1e9,Xt=1e9)=>{let[Et,Jt]=jt(O,tt,at,_t);I(a,Oi(D.filter(se=>se.z>=Ct&&se.z<=Xt),Et,Jt,.1,.1,.3))};te(mt,-230,.66,40,.24,-236,120),te(mt,-60,.92,170,.42,-40,190),te(gt,-240,.3,-70,.78,-246,-40),te(gt,20,.95,170,.45,40,186),te(Ht,-40,.85,160,.35,-20,190),Wt(Ht.filter(D=>D.z>-240&&D.z<50),.05,.45),te(Ht,-240,.14,-60,.45,-240,-40),te(Yt,-40,.85,160,.35,-20,190);let xt=dt[0].z,st=dt[dt.length-1].z,Tt=[29,37.5],kt=D=>{if(D<xt+2||D>st-2)return null;let O=Ts(dt,D),tt=Ts(gt,D);for(let at=(tt.top+tt.bot)/2;at>Tt[1];at-=.25)if(wr(tt,at)<wr(O,at)+.6)return at;return Tt[1]},It=D=>{let O=kt(D.z),tt=D.bot+(D.top-D.bot)*.18;return O===null?tt:Math.max(Tt[1]+.5,Math.min(O,tt+40))};I(l,Oi(gt,It,D=>It(D)+4.5,D=>kt(D.z)===null?1.8:3.2,.05)),I(a,Oi(gt,D=>It(D)-.7,It,.12,.12,.3));let Qt=dt.filter(D=>D.z>xt+3&&D.z<st-2);I(l,Oi(Qt,()=>Tt[0],()=>Tt[1],5.2,4.2,.5)),I(a,Oi(Qt,()=>Tt[0]-.6,()=>Tt[0],5.3,5.3,.5));for(let D=xt+14;D<st-6;D+=23){let O=kt(D);O===null||O<Tt[1]+4||I(E,QM(Ts(dt,D),Tt[1]-1,O+1.5,D,4.2,2.8,8))}let L=Rs([[-268,60,42,-40,4],[-265,65,47,-43,4.4],[-258,67,50,-45,4.6],[-246,67,50,-44,4.6]],3);I(o,ws(L,{capStart:!1,capEnd:!1,vUnit:100})),cu(L,12,j,Q);let B=new $n;for(let D=0;D<=64;D++){let[O,tt]=gd(L[0],D/64);D===0?B.moveTo(O,tt):B.lineTo(O,tt)}let w=new xs;w.moveTo(-36,-21),w.lineTo(36,-21),w.lineTo(36,17),w.lineTo(-36,17),w.closePath(),B.holes.push(w);let q=new Qi(B,4);q.rotateY(Math.PI),I(h,K(q,[0,0,-268])),I(x,F([-44,17,-269.5],[44,23,-266])),I(x,F([-44,-27,-269.5],[44,-21,-266])),I(x,F([-44,-21,-269.5],[-36,17,-266])),I(x,F([36,-21,-269.5],[44,17,-266]));for(let[D,O]of[[[-37,16.5,-270.2],[37,18,-269]],[[-37,-22,-270.2],[37,-20.5,-269]],[[-37.5,-22,-270.2],[-36,18,-269]],[[36,-22,-270.2],[37.5,18,-269]]])I(b,F(D,O));for(let D=0;D<5;D++)for(let O of[-1,1])I(_,H([O*(6+D*6),-31,-268.6],[O*(10+D*6),-35,-268.6],1.2));I(S,F([-36,-21,-266],[36,-20,-110])),I(S,F([-36,16,-266],[36,17,-110])),I(S,F([-36,-21,-266],[-35,17,-110])),I(S,F([35,-21,-266],[36,17,-110])),I(S,F([-35,-20,-111],[35,16,-110]));for(let D=-250;D<=-122;D+=16)I(x,F([-35,-20,D],[-33.5,16,D+2])),I(x,F([33.5,-20,D],[35,16,D+2])),I(x,F([-35,14.5,D],[35,16,D+2])),I(b,F([-20,15.6,D+6],[20,15.9,D+8]));for(let D=-262;D<=-116;D+=8){for(let O of[-28,28])I(_,F([O-.8,-19.9,D-1.5],[O+.8,-19.6,D+1.5]));I(_,F([-.4,-19.9,D-2.5],[.4,-19.7,D+2.5]))}for(let[D,O]of[[[-18,-20,-111.2],[-16,8,-111]],[[16,-20,-111.2],[18,8,-111]],[[-18,6,-111.2],[18,8,-111]]])I(b,F(D,O));let V=new Ni(12573951,3,260,1.2);V.position.set(0,10,-185),i.add(V);let W=140,U=Ts(gt,W).top;I(m,K(new en(16,32,12,0,Math.PI*2,0,Math.PI/2),[0,U-3,W],[0,0,0],[1,.6,1.5])),I(h,K(new Jn(16,1.6,8,40),[0,U-2.6,W],[Math.PI/2,0,0],[1,1.5,1])),I(h,K(new en(20,28,10,0,Math.PI*2,0,Math.PI/2),[0,U-6,W],[0,0,0],[1,.4,1.7]));for(let[D,O,tt]of[[-4,170,30],[3,176,42],[-1,183,24]]){let at=Ts(gt,O).top-1;I(x,K(new ge(.5,1.1,tt,6),[D,at+tt/2,O])),I(y,K(new en(1.1,8,6),[D,at+tt,O]))}for(let D of[-1,1]){for(let O=-200;O<170;O+=34)for(let tt=0;tt<3;tt++){let at=O+tt*4,_t=Ts(mt,at),Ct=_t.bot+(_t.top-_t.bot)*.12,Xt=wr(_t,Ct)+.2;I(_,F([D*Xt-.4,Ct-.5,at],[D*Xt+.4,Ct+.5,at+2.4]))}for(let O=-190;O<-80;O+=46){let tt=Ts(gt,O),at=tt.bot+3,_t=wr(tt,at)+.2;I(_,F([D*_t-.4,at-.4,O],[D*_t+.4,at+.4,O+3]))}}let lt=(D,O)=>{let tt=new $n,at=new xs;for(let _t=0;_t<8;_t++){let Ct=Math.PI/8+_t*Math.PI/4;_t===0?(tt.moveTo(Math.cos(Ct)*D,Math.sin(Ct)*D),at.moveTo(Math.cos(Ct)*O,Math.sin(Ct)*O)):(tt.lineTo(Math.cos(Ct)*D,Math.sin(Ct)*D),at.lineTo(Math.cos(Ct)*O,Math.sin(Ct)*O))}return tt.closePath(),at.closePath(),tt.holes.push(at),tt},$=(D,O,tt,at)=>{for(let _t of[-2.5,2.5]){let Ct=new Ki(lt(at,at-3.2),{depth:2,bevelEnabled:!1});I(p,K(Ct,[D,O,tt+_t-1]))}for(let _t=0;_t<8;_t++){let Ct=Math.PI/8+_t*Math.PI/4,Xt=D+Math.cos(Ct)*(at-1.6),Et=O+Math.sin(Ct)*(at-1.6);I(p,H([Xt,Et,tt-3.5],[Xt,Et,tt+3.5],1.6));let Jt=Math.PI/8+(_t+1)*Math.PI/4;I(p,H([Xt,Et,tt-2.5],[D+Math.cos(Jt)*(at-1.6),O+Math.sin(Jt)*(at-1.6),tt+2.5],.9))}},J={cy:-70,R:28,zs:[-68,-36]};for(let D of J.zs)$(0,J.cy,D,J.R);for(let D of[Math.PI/8+Math.PI,-Math.PI/8,Math.PI+Math.PI*3/8,-Math.PI*3/8]){let O=Math.cos(D)*(J.R-1.6),tt=J.cy+Math.sin(D)*(J.R-1.6);I(p,H([O,tt,J.zs[0]],[O,tt,J.zs[1]],1.8))}I(p,H([-J.R+3,J.cy-6,J.zs[0]],[J.R-3,J.cy+6,J.zs[1]],1.2)),j([-J.R,J.cy-J.R,J.zs[0]-4],[J.R,-52,J.zs[1]+4]);let A={cy:-70,R:33,zs:[64,90,116,142]};for(let D of A.zs)$(0,A.cy,D,A.R);for(let D=0;D<8;D++){let O=Math.PI/8+D*Math.PI/4,tt=Math.cos(O)*(A.R-1.6),at=A.cy+Math.sin(O)*(A.R-1.6);I(p,H([tt,at,A.zs[0]],[tt,at,A.zs[3]],1.8))}for(let D=0;D<3;D++)for(let O of[-1,1])I(p,H([O*(A.R-2),A.cy-8,A.zs[D]],[O*(A.R-2),A.cy+8,A.zs[D+1]],1.1));I(g,F([-26,-47,58],[26,-41,150]));for(let D=60;D<150;D+=9)I(x,F([-24,-50,D],[24,-46,D+4]));for(let D of[-40,-32,32,40])I(p,F([D-1.5,-44,54],[D+1.5,-41,152]));for(let[D,O]of[[53,57],[149,153]]){for(let tt=-44;tt<=44;tt+=11)I(x,F([tt-1.6,-52,D],[tt+1.6,-30,O]));I(_,F([-40,-36,D-.3],[40,-35,O+.3]))}I(h,K(new hi(20,74,10,24),[0,A.cy+4,103],[Math.PI/2,0,0],[1.1,1,1])),I(_,F([-22.2,A.cy+3,70],[-21.8,A.cy+5,136])),I(_,F([21.8,A.cy+3,70],[22.2,A.cy+5,136])),I(h,K(new hi(15,20,8,20),[0,-58,40],[Math.PI/2,0,0],[1.4,1,1])),j([-A.R,A.cy-A.R,A.zs[0]-4],[A.R,-42,A.zs[3]+4]);let T=[[-51,22.4,15.8,2.6],[-54.5,24,17.6,2.55],[-56.3,26.4,20,2.5],[-56.2,29,22.6,2.45],[-54.6,31.2,24.8,2.4],[-51.5,32.6,26.4,2.35],[-48.4,32.9,26.8,2.3],[-47.2,32.2,26.1,2.3],[-45.8,32.3,26.2,2.3],[-44.4,33.1,27,2.3],[-38,34,28.2,2.25],[-24,34.6,28.8,2.2],[-8,34,28.4,2.15],[8,31.8,26.6,2.1],[22,27.4,23,2.05],[33,21.4,18.2,2],[41,15,13,2],[46,10.5,9.4,2],[48.5,8.8,8,2]].map(([D,O,tt,at])=>({z:D,hw:O,hh:tt,n:at})),X=[[-34,20.6,14.2,2.6],[-44,21.4,14.8,2.6],[-51,22.4,15.8,2.6]].map(([D,O,tt,at])=>({z:D,hw:O,hh:tt,n:at})),ct=(D,O,tt,at=0)=>{let _t=new $n,Ct=new xs;for(let Xt=0;Xt<=64;Xt++){let Et=Xt/64*Math.PI*2,Jt=Math.cos(Et),se=Math.sin(Et),zt=2/tt,ce=Math.sign(Jt)*Math.abs(Jt)**zt,he=Math.sign(se)*Math.abs(se)**zt;Xt===0?(_t.moveTo(ce*D,he*O),Ct.moveTo(ce*D*at,he*O*at)):(_t.lineTo(ce*D,he*O),Ct.lineTo(ce*D*at,he*O*at))}return at>0&&_t.holes.push(Ct),_t},ut=D=>{let O=Ts(T.map(tt=>({...tt,top:tt.hh,bot:-tt.hh})),D);return Er([[D-.5],[D+.5]].map(([tt])=>({z:tt,hw:O.hw+.12,hh:O.top+.12,n:O.n})),{M:40})},Mt=Tr.z,Pt=Tr.x,ft=Tr.k;for(let D of[-1,1]){let O=D*Pt;for(let ce of[{y:Tr.yUp,s:1},{y:Tr.yLo,s:-1}]){let he=(Ze,je,Ve=[0,0,0],Pn=[0,0,0],Y=[1,1,1])=>{K(je,Ve,Pn,Y),I(Ze,K(je,[O,ce.y,Mt],[0,0,0],[ft,ft,ft]))};he(v,Er(T,{vUnit:60})),he(g,Er(X));for(let Ze of[-20,12])he(a,ut(Ze));he(g,new Qi(ct(20.6,14.2,2.6),2),[0,0,-34.2],[0,Math.PI,0]),he(c,new Qi(ct(21,14.5,2.6,.82),2),[0,0,-42],[0,Math.PI,0]),he(c,new Qi(ct(21,14.5,2.6,.82),2),[0,0,-42],[0,0,0]);for(let Ze of[-6,0,6]){let je=20.4*Math.pow(1-Math.pow(Math.abs(Ze)/14.4,2.6),.3846153846153846);he(c,new Te(je*2,.9,7),[0,Ze,-38])}he(a,new Te(1.4,9,2.6),[D*33.4,0,-40]),he(a,new Te(12,1,3),[0,ce.s*28.5,-36]),he(_,new Te(7,2.4,4),[-D*4,-ce.s*28.1,-36]),he(x,new ge(9.4,8.4,6,32,1,!0),[0,0,50.5],[Math.PI/2,0,0]),he(g,new on(9.3,32),[0,0,49]),he(h,new en(6.2,20,12),[0,0,54],[0,0,0],[1,1,1.5]),he(x,new Ji(4,12,16),[0,0,66],[Math.PI/2,0,0]);let Ye=new Nt(new Ei(6.4*ft,9*ft,32),Ml(11066623));Ye.position.set(O,ce.y,Mt+53.6*ft),i.add(Ye);for(let[Ze,je,Ve]of[[120,92,5941503],[50,66,13626111]]){let Pn=Tn(Ve,Ze*ft);Pn.position.set(O,ce.y,Mt+je*ft),i.add(Pn)}for(let[Ze,je,Ve,Pn]of[[-56,-30,29,23],[-30,14,32,26],[14,46,24,19]])j([O-Ve*ft,ce.y-Pn*ft,Mt+Ze*ft],[O+Ve*ft,ce.y+Pn*ft,Mt+je*ft])}let tt=O-D*9,at=Mt+16*ft,_t=Tr.yLo+18*ft,Ct=Tr.yUp-18*ft,Xt=(_t+Ct)/2,Et=[[_t-6,0,10,15],[_t+6,-2,8.5,13],[Xt,-4,7.8,12],[Ct-6,-2,8.5,13],[Ct+6,0,10,15]].map(([ce,he,Ye,Ze])=>({z:ce,cx:D*he,hw:Ye,hh:Ze,n:3.2})),Jt=Er(Et,{vUnit:40});Jt.rotateX(-Math.PI/2),I(l,K(Jt,[tt,0,at]));let se=tt-D*4;I(x,F([se-3,_t+8,at-12.6],[se+3,Ct-8,at-10])),I(x,F([se-9.5,Xt-6,at-10],[se+9.5,Xt+6,at+10])),I(a,F([se-9.9,Xt-.8,at-10.4],[se+9.9,Xt+.8,at+10.4])),j([Math.min(tt,se)-6,_t,at-9],[Math.max(tt,se)+6,Ct,at+9]);let zt=ce=>{let he=ce.map(([Ye,Ze,je,Ve,Pn,Y])=>({z:Ye,cx:D*Ze,cy:je,hw:Ve,hh:Pn,n:Y}));I(o,Er(he,{vUnit:60}));for(let Ye=0;Ye<he.length-1;Ye++){let Ze=he[Ye],je=he[Ye+1],Ve=Math.min(Ze.hw,je.hw)*.7,Pn=Math.min(Ze.hh,je.hh)*.7,Y=(Ze.cx+je.cx)/2,it=(Ze.cy+je.cy)/2;j([Y-Ve,it-Pn,Ze.z],[Y+Ve,it+Pn,je.z])}};zt([[170,12,42,19,17,3],[188,25,35,18,16,2.8],[202,40,27,17,15.5,2.6],[214,54,21,16.5,15,2.5],[224,66,17.5,16.5,15.5,2.4],[232,76,16.5,17,16,2.4]]),zt([[172,12,-30,16,13,3],[190,27,-42,15.5,13,2.8],[205,44,-55,15,13,2.6],[218,60,-65,15,13.5,2.5],[230,76,-71,15.5,14,2.4]]),I(x,Er([[217,17.6],[219.5,18.4],[222,18.4],[224.5,17.6]].map(([ce,he])=>({z:ce,cx:D*61,cy:19,hw:he,hh:he*.94,n:2.4})))),I(x,Er([[220,16],[222.5,16.8],[225,16.8],[227.5,16]].map(([ce,he])=>({z:ce,cx:D*64,cy:-66.5,hw:he,hh:he*.9,n:2.4}))))}for(let[D,O,tt]of[[-30,-214,24],[-22,-206,18],[-36,-160,20],[30,-214,24],[22,-206,18],[36,-160,20]]){let at=Ts(Ht,O),_t=at.bot+(at.top-at.bot)*.12;I(x,K(new ge(.8,1.2,tt,6),[D,_t-tt/2,O])),I(x,K(new ge(1.6,1.6,2,8),[D,_t-tt*.7,O]))}I(y,K(new en(2,8,6),[-67.5,0,-252])),I(M,K(new en(2,8,6),[67.5,0,-252]));for(let[D,O]of P){let tt=nn(O,!1),at=new Nt(tt,D);i.add(at)}i.userData.colliders=nt,i.userData.hangar={min:new R(...pt[0]),max:new R(...pt[1])};let yt=()=>new R(0,0,-1),Lt=[[0,-8,-170],[-12,-8,-156],[12,-8,-156],[-24,-8,-142],[24,-8,-142]].map(D=>({pos:new R(...D),dir:yt()}));i.userData.spawns=Lt,i.userData.spawn={pos:Lt[0].pos.clone(),dir:yt()};let G=new Si;return i.traverse(D=>{D.isMesh&&(D.geometry.computeBoundingBox(),G.union(D.geometry.boundingBox.clone().applyMatrix4(D.matrix)))}),i.userData.radius=Math.ceil(Math.max(G.min.length(),G.max.length())+4),i}var Rm=-340,zi=200,Wo=260,Im=160,He=-36,Qn=-42,u2=46,In=-185,Zs=-150,$s=-38,Rr=-34,Ar=100,wl=140,Gn={min:[-28,He,-140],max:[28,-13,-56]},Vo={min:[-12,-36,-178],max:[12,-21,-154]},uu=-45,Kn=60,Xo=i=>i<Zs?jn(29,-He,mu((i-In)/(Zs-In),0,1)):i<$s?-He:i<Rr?jn(-He,-Qn,(i-$s)/(Rr-$s)):-Qn,Tl=i=>jn(28,u2,mu((i-In)/(Zs-In),0,1)),mu=(i,t,e)=>Math.max(t,Math.min(e,i)),jn=(i,t,e)=>i+(t-i)*e;function yd(i,t=!0){let e=0;return(i>-180||t&&i===-180)&&(e+=2.5),(i>5||t&&i===5)&&(e+=2.5),e}function yn(i,t=yd(i)){let e=mu((i-Rm)/(zi-Rm),0,1),n=Im*e+t*Math.min(1,e*4),s=8*(.55+.45*e),r=s+32*e,o=s+40*e,a=Math.min(16,n*.12),l=1.4*Math.min(1,e*3),c=Math.min(5,n*.05),h=s*.22,u=0;i>In-4&&i<wl&&(u=i<In?(i-In+4)/4:i>Ar?(wl-i)/(wl-Ar):1);let f=Tl(i)*u,d=Math.min(-o,jn(-o,-Xo(i),u)),g=y=>-o+(o-s)*y/Math.max(n,1e-6),x,p;f>.5&&d<g(f)-.05?(x=Math.min(n*.97,(-o-d+1.25*f)/(1.25-(o-s)/Math.max(n,1e-6))),p=g(x)):(f=0,d=-o,x=0,p=-o,u=0);let m=n-a;return{z:i,s:e,hw:n,E:s,R:r,K:o,ins:a,st:l,d:c,lip:h,kw:f,yk:d,xj:x,yj:p,xi:m,yT:y=>r-(r-s)*y/Math.max(n,1e-6),V:g,keel:u}}function Cn(i,t,e=yn(t)){let n=Math.min(Math.abs(i),e.hw);return n<=e.xi?e.R-(e.R-(e.yT(e.xi)+e.st))*n/Math.max(e.xi,1e-6):e.yT(n)}function xn(i,t,e=yn(t)){let n=Math.min(Math.abs(i),e.hw);return n<=e.kw?e.yk:n<=e.xj?e.kw===e.xj?e.yk:jn(e.yk,e.yj,(n-e.kw)/(e.xj-e.kw)):e.V(n)}var _d=Im+5,bl=i=>zi+(Wo-zi)*(1-Math.min(1,Math.abs(i)/_d)),fu=null;function f2(){if(fu)return fu;let i=1024,t=gn(41),e=[];for(let l=0;l<340;l++){let c=[64,96,128,128,160,192,256][Math.floor(t()*7)],h=[32,48,64,64,96,128][Math.floor(t()*6)];e.push([Math.floor(t()*32)*32,Math.floor(t()*64)*16,c,h,t(),t()])}let n=[];for(let l=0;l<170;l++)n.push([Math.floor(t()*i),Math.floor(t()*i),6+Math.floor(t()*22),4+Math.floor(t()*12),t(),t()]);let s=[];for(let l=0;l<520;l++)s.push([Math.floor(t()*64)*16,Math.floor(t()*64)*16,t()<.5,16+Math.floor(t()*10)*16]);let r=l=>(c,h,u)=>{c.fillStyle=l?"#808080":"#c6cacf",c.fillRect(0,0,h,u);for(let[f,d,g,x,p,m]of e){if(l){let _=122+Math.floor(p*16);c.fillStyle=`rgb(${_},${_},${_})`}else{let _=184+Math.floor(p*30);c.fillStyle=`rgb(${_},${_+2},${_+5})`}c.fillRect(f,d,g,x),c.strokeStyle=l?"#3a3a3a":`rgba(52,56,64,${.7+m*.25})`,c.lineWidth=3,c.strokeRect(f+1.5,d+1.5,g-1,x-1)}c.strokeStyle=l?"#626262":"rgba(64,68,76,0.5)",c.lineWidth=1.5;for(let[f,d,g,x]of s)c.beginPath(),c.moveTo(f+.5,d+.5),g?c.lineTo(f+x+.5,d+.5):c.lineTo(f+.5,d+x+.5),c.stroke();c.strokeStyle=l?"#2e2e2e":"rgba(40,44,50,0.75)",c.lineWidth=4;for(let f=0;f<=i;f+=256)c.beginPath(),c.moveTo(f,0),c.lineTo(f,i),c.moveTo(0,f),c.lineTo(i,f),c.stroke();for(let[f,d,g,x,p,m]of n){let _=p>.78;if(c.fillStyle=l?_?"#b4b4b4":"#585858":_?"rgba(226,229,233,0.95)":"rgba(96,100,108,0.9)",c.fillRect(f,d,g,x),c.strokeStyle=l?"#303030":"rgba(40,44,50,0.9)",c.lineWidth=2,c.strokeRect(f+1,d+1,g-2,x-2),m<.4){c.fillStyle=l?"#404040":"rgba(30,32,36,0.65)";for(let y=d+3;y<d+x-2;y+=3)c.fillRect(f+3,y,g-6,1)}}},o=En(i,i,r(!1)),a=En(i,i,r(!0),!1);return fu={map:o,bump:a},fu}var du=null;function d2(){if(du)return du;let i=1024,t=gn(57),e=()=>{let u=document.createElement("canvas");return u.width=u.height=i,u},n=e(),s=e(),r=e(),o=n.getContext("2d"),a=s.getContext("2d"),l=r.getContext("2d");o.fillStyle="#b0b4ba",o.fillRect(0,0,i,i),a.fillStyle="#000",a.fillRect(0,0,i,i),l.fillStyle="#808080",l.fillRect(0,0,i,i);for(let u=0;u<i;u+=32){let f=160+Math.floor(t()*36);o.fillStyle=`rgb(${f},${f+2},${f+6})`,o.fillRect(u,0,32,i)}let c=i/8;for(let u=0;u<8;u++){let f=u*c+30,d=18+Math.floor(t()*8);o.fillStyle="#4a4e56",o.fillRect(0,f,i,d),l.fillStyle="#404040",l.fillRect(0,f,i,d),o.fillStyle="#d4d7dc",o.fillRect(0,f-6,i,4),o.fillRect(0,f+d+2,i,4),l.fillStyle="#c0c0c0",l.fillRect(0,f-6,i,4),l.fillRect(0,f+d+2,i,4);let g=Math.floor(t()*20);for(;g<i-12;){let x=3+Math.floor(t()*14),p=t()<.6;for(let m=0;m<x&&g<i-12;m++){let _=p&&t()<.85;o.fillStyle=_?"#cfd2d6":"#20242a",o.fillRect(g,f+5,7,d-10),_&&(a.fillStyle=t()<.2?"#bcd8ff":"#ffe0b0",a.fillRect(g,f+5,7,d-10)),g+=12}g+=16+Math.floor(t()*60)}o.fillStyle="#7c8088";for(let x=Math.floor(t()*64);x<i;x+=64+Math.floor(t()*64))o.fillRect(x,f,5,d)}for(let u=0;u<150;u++){let f=8+Math.floor(t()*40),d=6+Math.floor(t()*18),g=Math.floor(t()*(i-f)),p=Math.floor(t()*8)*c+30+40+Math.floor(t()*Math.max(1,c-60-d)),m=t()<.35;if(o.fillStyle=m?"rgba(70,74,82,0.9)":"rgba(214,217,222,0.9)",o.fillRect(g,p,f,d),l.fillStyle=m?"#5a5a5a":"#b0b0b0",l.fillRect(g,p,f,d),t()<.4){o.fillStyle="rgba(30,32,36,0.7)";for(let _=p+1;_<p+d-1;_+=3)o.fillRect(g+1,_,f-2,1)}}o.strokeStyle="rgba(40,44,50,0.7)",o.lineWidth=2;for(let u=0;u<=i;u+=128)o.beginPath(),o.moveTo(u,0),o.lineTo(u,i),o.stroke();let h=(u,f)=>{let d=new Dn(u);return d.wrapS=d.wrapT=ei,f&&(d.colorSpace=Ge),d.anisotropy=8,d};return du={map:h(n,!0),emissive:h(s,!0),bump:h(r,!1)},du}var pu=null;function p2(){return pu||(pu=En(256,256,(i,t)=>{let e=t/2,n=i.createRadialGradient(e,e,0,e,e,e);n.addColorStop(0,"#ffffff"),n.addColorStop(.25,"#d8f4ff"),n.addColorStop(.6,"#4fb4ff"),n.addColorStop(.85,"#1a5aa8"),n.addColorStop(1,"#061a38"),i.fillStyle=n,i.fillRect(0,0,t,t),i.strokeStyle="rgba(0,10,30,0.55)",i.lineWidth=3;for(let s=0;s<24;s++){let r=s/24*Math.PI*2;i.beginPath(),i.moveTo(e+Math.cos(r)*e*.32,e+Math.sin(r)*e*.32),i.lineTo(e+Math.cos(r)*e*.95,e+Math.sin(r)*e*.95),i.stroke()}for(let s of[.45,.7,.93])i.beginPath(),i.arc(e,e,e*s,0,Math.PI*2),i.stroke()}),pu)}var Am=new R,Cm=new R,El=new R,Rl=class{constructor(t){this.units=t,this.data={}}tri(t,e,n,s,r){let o=this.data[t]||(this.data[t]=[]);Am.set(n[0]-e[0],n[1]-e[1],n[2]-e[2]),Cm.set(s[0]-e[0],s[1]-e[1],s[2]-e[2]),El.crossVectors(Am,Cm),!(El.lengthSq()<1e-10)&&(r&&El.x*r[0]+El.y*r[1]+El.z*r[2]<0?o.push(...e,...s,...n):o.push(...e,...n,...s))}quad(t,e,n,s,r,o){this.tri(t,e,n,s,o),this.tri(t,e,s,r,o)}box(t,e,n,s=""){let[r,o,a]=e,[l,c,h]=n;s.includes("px")||this.quad(t,[l,o,a],[l,c,a],[l,c,h],[l,o,h],[1,0,0]),s.includes("nx")||this.quad(t,[r,o,a],[r,c,a],[r,c,h],[r,o,h],[-1,0,0]),s.includes("py")||this.quad(t,[r,c,a],[l,c,a],[l,c,h],[r,c,h],[0,1,0]),s.includes("ny")||this.quad(t,[r,o,a],[l,o,a],[l,o,h],[r,o,h],[0,-1,0]),s.includes("pz")||this.quad(t,[r,o,h],[l,o,h],[l,c,h],[r,c,h],[0,0,1]),s.includes("nz")||this.quad(t,[r,o,a],[l,o,a],[l,c,a],[r,c,a],[0,0,-1])}prism(t,e,n,s,r,o=null){let a=0,l=0;for(let[h,u]of t)a+=h,l+=u;a/=t.length,l/=t.length;let c=t.length;for(let h=0;h<c;h++){let[u,f]=t[h],[d,g]=t[(h+1)%c],x=[(u+d)/2-a,0,(f+g)/2-l];s&&this.quad(s,[u,e,f],[d,e,g],[d,n,g],[u,n,f],x)}for(let h=1;h<c-1;h++){let u=t[0],f=t[h],d=t[h+1];r&&this.tri(r,[u[0],n,u[1]],[f[0],n,f[1]],[d[0],n,d[1]],[0,1,0]),o&&this.tri(o,[u[0],e,u[1]],[f[0],e,f[1]],[d[0],e,d[1]],[0,-1,0])}}geo(t,e,n){let s=(e.index?e.toNonIndexed():e).clone();n&&s.applyMatrix4(n);let r=s.attributes.position.array,o=this.data[t]||(this.data[t]=[]);for(let a=0;a<r.length;a++)o.push(r[a])}build(t,e){let n={};for(let[s,r]of Object.entries(this.data)){if(!r.length)continue;let o=new me;o.setAttribute("position",new Vt(r,3)),o.computeVertexNormals(),Sl(o,this.units[s]||40);let a=new Nt(o,e[s]);t.add(a),n[s]=a}return n}};function vd(i,t,e,n,s,r,o=6,a=6){let{z0:l,z1:c,xr:h}=s,u=r>=0?1:-1,f=(d,g,x)=>[d,n(d,g)+x,g];for(let d=0;d<o;d++){let g=jn(l,c,d/o),x=jn(l,c,(d+1)/o),[p,m]=h(g),[_,y]=h(x),M=(E,P)=>{let N=[];for(let I=0;I<=a;I++)N.push(jn(E,P,I/a));return E<0&&P>0&&(N.push(0),N.sort((I,k)=>I-k)),N},S=M(p,m),b=M(_,y),v=Math.min(S.length,b.length);for(let E=0;E<v-1;E++)i.quad(t,f(S[E],g,r),f(S[E+1],g,r),f(b[E+1],x,r),f(b[E],x,r),[0,u,0]);e&&(i.quad(e,f(p,g,-u*.6),f(_,x,-u*.6),f(_,x,r),f(p,g,r),[-1,0,0]),i.quad(e,f(m,g,-u*.6),f(y,x,-u*.6),f(y,x,r),f(m,g,r),[1,0,0]))}if(e)for(let[d,g]of[[l,-1],[c,1]]){let[x,p]=h(d),m=x<0&&p>0?[x,0,p]:[x,p];for(let _=0;_<m.length-1;_++)i.quad(e,f(m[_],d,-u*.6),f(m[_+1],d,-u*.6),f(m[_+1],d,r),f(m[_],d,r),[0,0,g])}}function ns(i,t,e,n,s,r,o){let l={z0:n.z0-1.5,z1:n.z1+1.5,xr:c=>{let[h,u]=n.xr(c);return[h-1.5,u+1.5]}};vd(i,"edge",null,e,l,s*.6,r,o),vd(i,t,"edge",e,n,s,r,o)}function xd(i,t,e,n,s,r,o,a=16){let l=s[0]-n[0],c=s[1]-n[1],h=Math.hypot(l,c),u=-c/h*r*.5,f=l/h*r*.5,d=o>=0?1:-1;for(let g=0;g<a;g++){let x=g/a,p=(g+1)/a,m=n[0]+l*x,_=n[1]+c*x,y=n[0]+l*p,M=n[1]+c*p,S=(b,v)=>[b,e(b,v)+o,v];Math.abs(e(m+u,_+f)-e(m-u,_-f))>r*.7||Math.abs(e(y,M)-e(m,_))>h/a||i.quad(t,S(m-u,_-f),S(m+u,_+f),S(y+u,M+f),S(y-u,M-f),[0,d,0])}}function Pm(){let i=new Ee;i.name="destroyer";let t=f2(),e=d2(),n={deck:new Ut({color:13685720,map:t.map,bumpMap:t.bump,bumpScale:1.1,metalness:.35,roughness:.78}),deckLo:new Ut({color:15264494,map:t.map,bumpMap:t.bump,bumpScale:1.1,metalness:.3,roughness:.8,emissive:16777215,emissiveMap:t.map,emissiveIntensity:.16}),deckHi:new Ut({color:16053751,map:t.map,bumpMap:t.bump,bumpScale:1.1,metalness:.3,roughness:.75}),wall:au(12764876,16769720,1.1),trench:au(6053992,16766628,1.5),dark:au(8159368,16765088,.35),nozzle:new Ut({color:4869976,metalness:.85,roughness:.35,side:Qe}),hangar:new Ut({color:9208968,map:t.map,bumpMap:t.bump,bumpScale:.8,metalness:.4,roughness:.7,emissive:2755076,emissiveIntensity:1}),hangarDark:new Ut({color:4867144,map:t.map,metalness:.6,roughness:.55}),hangarLight:Ml(16734758,.95),frame:new qe({color:16724e3}),edge:new Ut({color:3948616,metalness:.3,roughness:.85}),void:new Ut({color:1447964,metalness:.2,roughness:.95}),tWall:new Ut({color:13817306,map:e.map,emissive:16769720,emissiveMap:e.emissive,emissiveIntensity:.55,bumpMap:e.bump,bumpScale:1,metalness:.4,roughness:.8})},s={edge:40,tWall:44,void:40,deck:96,deckLo:96,deckHi:96,wall:34,trench:30,dark:40,hangar:50,hangarDark:40,hangarLight:40,frame:40},r=new Rl(s),o=[],a=(L,B)=>o.push({min:new R(...L),max:new R(...B)}),l=[[-340,0],[-310,0],[-280,0],[-250,0],[-235,0],[-210,0],[In-4,0],[In,0],[-180,0],[-180,2.5],[-165,2.5],[Zs,2.5],[-125,2.5],[-100,2.5],[-75,2.5],[-56,2.5],[$s,2.5],[Rr,2.5],[-20,2.5],[5,2.5],[5,5],[30,5],[60,5],[80,5],[Ar,5],[120,5],[wl,5],[170,5],[200,5]],c=["deck","dark","deck","deck","dark","trench","dark","deck","deckLo","deckLo","flat"],h=L=>[[0,L.R],[L.xi,L.yT(L.xi)+L.st],[L.xi+L.ins*.18,L.yT(L.xi+L.ins*.18)],[L.hw,L.E],[L.hw,L.E-L.lip],[L.hw-L.d,L.E-L.lip],[L.hw-L.d,-L.E+L.lip],[L.hw,-L.E+L.lip],[L.hw,-L.E],[L.xj,L.yj],[L.kw,L.yk],[0,L.yk]],u=(L,B)=>{let w=h(L),q=[];for(let V=0;V<w.length;V++)q.push({p:[w[V][0],w[V][1],B(w[V][0])],seg:c[Math.min(V,10)]});for(let V=w.length-2;V>=1;V--)q.push({p:[-w[V][0],w[V][1],B(-w[V][0])],seg:c[V-1]});return q},f=l.map(([L,B])=>({z:L,prm:yn(L,B),pts:u(yn(L,B),()=>L)})),d=yn(zi,5);f.push({z:Wo,prm:d,chev:!0,pts:u(d,L=>bl(L))});for(let L=0;L<f.length-1;L++){let B=f[L],w=f[L+1],q=B.pts.length,V=B.z>=In&&w.z<=Ar;for(let W=0;W<q;W++){let U=B.pts[W],lt=B.pts[(W+1)%q],$=w.pts[W],J=w.pts[(W+1)%q],A=U.seg;if(A==="flat"){if(V)continue;A="deckLo"}let T;if(B.z===w.z&&!w.chev)T=[0,0,-1];else{let X=J.p[0]-$.p[0],ct=J.p[1]-$.p[1];Math.abs(X)+Math.abs(ct)<1e-6&&(X=lt.p[0]-U.p[0],ct=lt.p[1]-U.p[1]),T=[-ct,X,0]}r.quad(A,U.p,lt.p,J.p,$.p,T)}}{let L=f[f.length-1].pts,B=[0,0,Wo];for(let w=0;w<L.length;w++)r.tri("edge",B,L[w].p,L[(w+1)%L.length].p,[0,0,1])}{let L=(Wo-zi)/_d,B=Math.hypot(L,1),w=($,J,A,T)=>[$*(J+L/B*T),A,bl(J)+T/B],q=$=>Cn($,zi,d),V=$=>xn($,zi,d),W=($,J,A,T,X,ct,ut)=>{for(let Mt of[1,-1]){let Pt=[[A,X(A)],[T,X(T)],[T,ct(T)],[A,ct(A)]];if(r.quad($,...Pt.map(([Lt,G])=>w(Mt,Lt,G,ut)),[Mt*L,0,1]),!J)continue;let ft=(A+T)/2,yt=(X(ft)+ct(ft))/2;for(let Lt=0;Lt<4;Lt++){let[G,D]=Pt[Lt],[O,tt]=Pt[(Lt+1)%4];r.quad(J,w(Mt,G,D,0),w(Mt,O,tt,0),w(Mt,O,tt,ut),w(Mt,G,D,ut),[Mt*((G+O)/2-ft),(D+tt)/2-yt,0])}}},U=$=>()=>$;W("wall","dark",.4,158,$=>q($)-3.2,$=>q($)-.2,1.2),W("wall","dark",.4,158,$=>V($)+.2,$=>V($)+3.2,1.2);let lt=[101,113,125,137,149];for(let $ of lt)W("wall","dark",$-.9,$+.9,J=>V(J)+3.2,J=>q(J)-3.2,2.2);W("trench","trench",100,157,U(-.9),U(.9),1.8);for(let $=0;$<lt.length;$++){let J=lt[$]+1.6,A=(lt[$+1]||158)-1.6;W("dark","edge",J,A,U(1.8),T=>q(T)-4,.8),W("dark","edge",J,A,T=>V(T)+4,U(-1.8),.8),W("dark",null,J,A,T=>q(T)*.5-.4,T=>q(T)*.5+.4,1.1),W("dark",null,J,A,T=>V(T)*.5-.4,T=>V(T)*.5+.4,1.1)}W("dark","trench",23,55,U(1.5),$=>Math.min(26.5,q($)-3.2),2.4),W("dark","trench",23,55,$=>Math.max(-33.5,V($)+3.2),U(-3.5),2.4),W("dark","trench",.4,9,U(17.5),$=>q($)-3.2,2.6),W("dark","trench",.4,9,$=>V($)+3.2,U(-25.5),2.6);for(let $ of[22,27,32])W("dark",null,1.5,8,U($),U($+1.6),2.9);for(let $ of[14,60])W("trench","trench",$-.8,$+.8,J=>V(J)+2.6,J=>q(J)-2.6,1.6)}let g=(L,B,w,q,V)=>[[L+V,w],[B-V,w],[B,w+V],[B,q-V],[B-V,q],[L+V,q],[L,q-V],[L,w+V]],x=g(Gn.min[0],Gn.max[0],Gn.min[2],Gn.max[2],9),p=g(Vo.min[0],Vo.max[0],Vo.min[2],Vo.max[2],4);{let L=V=>V.map(([W,U])=>new bt(W,U)),B=(V,W)=>{let U=Mi.triangulateShape(L(V),W?[L(W)]:[]),lt=W?[...V,...W]:V;for(let[$,J,A]of U){let T=X=>[lt[X][0],-Xo(lt[X][1]),lt[X][1]];r.tri("deckLo",T($),T(J),T(A),[0,-1,0])}},w=(V,W)=>[[-Tl(V),V],[Tl(V),V],[Tl(W),W],[-Tl(W),W]];B(w(In,Zs),p),B(w(Zs,$s),x),B(w($s,Rr),null),B(w(Rr,Ar),null);let q=(V,W)=>{for(let U=0;U<V.length;U++){let[lt,$]=V[U],[J,A]=V[(U+1)%V.length],T=Math.hypot(J-lt,A-$),X=(A-$)/T*W,ct=-(J-lt)/T*W,ut=-Xo($)-.35,Mt=-Xo(A)-.35;r.quad("frame",[lt,ut,$],[J,Mt,A],[J+X,Mt,A+ct],[lt+X,ut,$+ct],[0,-1,0])}};q(x.slice().reverse(),-2.2),q(p.slice().reverse(),-1.4)}for(let L of[1,-1]){xd(r,"dark",xn,[L*28,Kn+18],[L*150,197],4,-1.1,28),xd(r,"dark",xn,[L*30,Kn-8],[L*99,Kn-52],4,-1.1,20),xd(r,"dark",xn,[L*7,Kn+31],[L*7,252],3,-1,24),vd(r,"dark","dark",xn,{z0:70,z1:102,xr:B=>L>0?[64+(102-B)*.2,94-(102-B)*.2]:[-94+(102-B)*.2,-64-(102-B)*.2]},-.6,3,4);for(let B of[-1,0,1]){let w=L*(79+B*8),q=88,V=xn(w,q)-.6;r.box("wall",[w-2.2,V-2.2,q-3],[w+2.2,V+1,q+3]),r.box("dark",[w-1.2,V-1.6,q-9],[w-.4,V-.8,q-3]),r.box("dark",[w+.4,V-1.6,q-9],[w+1.2,V-.8,q-3])}ns(r,"deckHi",xn,{z0:134,z1:168,xr:()=>L>0?[88,114]:[-114,-88]},-.8,3,3),ns(r,"deckHi",xn,{z0:-30,z1:22,xr:B=>L>0?[62+(22-B)*.1,84-(22-B)*.25]:[-84+(22-B)*.25,-62-(22-B)*.1]},-.7,3,3),ns(r,"deckHi",xn,{z0:-128,z1:-80,xr:B=>{let w=yn(B).hw;return L>0?[w*.62,w*.82]:[-w*.82,-w*.62]}},-.7,3,3),ns(r,"deckHi",xn,{z0:-250,z1:-205,xr:B=>{let w=yn(B).hw;return L>0?[w*.3,w*.7]:[-w*.7,-w*.3]}},-.6,3,3),ns(r,"deckHi",xn,{z0:120,z1:186,xr:()=>L>0?[40,66]:[-66,-40]},-.7,3,3);for(let[B,w]of[[6,18],[21,31]]){let q=L>0?B:-w,V=L>0?w:-B;r.box("dark",[q,Qn-.8,-26],[V,Qn+.2,Kn-31]);for(let W=-24;W<Kn-32;W+=3)r.box("wall",[q+.6,Qn-1.5,W],[V-.6,Qn-.6,W+1.2])}r.box("dark",[L>0?40:-44,Qn-1,Rr],[L>0?44:-40,Qn+.2,Ar-4]),r.box("dark",[L>0?40:-44,He-1,Zs+4],[L>0?44:-40,He+.2,$s])}r.box("wall",[-21,-27.6,In-3.4],[21,-20.6,In-.6]),r.box("void",[-18,-25.8,In-3.9],[18,-22.2,In-1.2]);for(let L of[1,-1])r.box("dark",[L*25-1,-28.6,In-2],[L*25+1,-18.5,In+2]);{let[L,,B]=Gn.min,[w,,q]=Gn.max;r.box("wall",[L-6,He-1.2,B-6],[w+6,He+.1,B-2.4]),r.box("wall",[L-6,He-1.2,q+2.4],[w+6,He+.1,q+6]);for(let V of[1,-1]){r.box("wall",[V>0?w+2.4:L-6,He-1.2,B-2.4],[V>0?w+6:L-2.4,He+.1,q+2.4]);for(let W=B+2;W<q-2;W+=6)r.box("dark",[V>0?w+3:L-5.4,He-1.9,W],[V>0?w+5.4:L-3,He-1.2,W+2.5])}}ns(r,"deckHi",Cn,{z0:-292,z1:-240,xr:L=>[-6-(L+292)*.08,6+(L+292)*.08]},.9,4,4),ns(r,"deckHi",Cn,{z0:-178,z1:-104,xr:()=>[-24,24]},.9,5,6);for(let L of[1,-1])ns(r,"deckHi",Cn,{z0:-92,z1:28,xr:B=>{let w=yn(B).hw-18;return L>0?[18,Math.min(86,w)]:[-Math.min(86,w),-18]}},.9,6,6),ns(r,"deckHi",Cn,{z0:-210,z1:-150,xr:()=>L>0?[20,34]:[-34,-20]},.8,3,3);for(let L of[1,-1])for(let B=-300;B<196;B+=24){let w=yn(B);if(w.hw<12)continue;let q=w.hw-w.d,V=w.hw-.4,W=w.E-w.lip;r.box("dark",[L>0?q:-V,-W,B-.8],[L>0?V:-q,W,B+.8])}let m=(L,B,w)=>Math.min(B,bl(L)-w),_=(L,B)=>{let w=L.filter(([lt,$],J)=>{let[A,T]=L[(J+L.length-1)%L.length];return Math.hypot(lt-A,$-T)>1e-6}),q=w.length,V=0,W=0;for(let[lt,$]of w)V+=lt,W+=$;V/=q,W/=q;let U=w.map(([lt,$],J)=>{let[A,T]=w[(J+1)%q],X=Math.hypot(A-lt,T-$),ct=(A-lt)/X,ut=(T-$)/X,Mt=ut,Pt=-ct;return Mt*((lt+A)/2-V)+Pt*(($+T)/2-W)<0&&(Mt=-Mt,Pt=-Pt),{px:lt+Mt*B,pz:$+Pt*B,dx:ct,dz:ut}});return w.map(([lt,$],J)=>{let A=U[(J+q-1)%q],T=U[J],X=A.dx*T.dz-A.dz*T.dx;if(Math.abs(X)<1e-6)return[T.px,T.pz];let ct=((T.px-A.px)*T.dz-(T.pz-A.pz)*T.dx)/X;return[A.px+A.dx*ct,A.pz+A.dz*ct]})},y=(L,B,w,q,V)=>{let W=0,U=0;for(let[lt,$]of B)W+=lt,U+=$;W/=B.length,U/=B.length;for(let lt=0;lt<B.length;lt++){let $=(lt+1)%B.length,J=[(B[lt][0]+B[$][0])/2-W,0,(B[lt][1]+B[$][1])/2-U],A=Math.hypot(J[0],J[2])||1;r.quad(L,[B[lt][0],w,B[lt][1]],[B[$][0],w,B[$][1]],[q[$][0],V,q[$][1]],[q[lt][0],V,q[lt][1]],[J[0]/A,1,J[2]/A])}},M=(L,B,w,q,V,W,U=2.4)=>{let lt=[];for(let[ct,ut]of q)lt.push([ct,ut]);for(let ct of[L,L*.5,0,-L*.5,-L])lt.push([ct,m(ct,V,W)]);for(let ct=q.length-1;ct>=1;ct--)lt.push([-q[ct][0],q[ct][1]]);let $=w-U-1.3;r.prism(lt,B,$,"tWall",null),r.prism(_(lt,2.6),$,w-U,"edge","edge");let J=_(lt,1),A=_(lt,-U*1.3);y("wall",J,w-U,A,w),r.prism(A,w-.05,w,null,"deck");let T=q[q.length-1][1];a([-L,B,T],[L,w-.2,m(L,V,W)]);let X=ct=>{for(let ut=0;ut<q.length-1;ut++){let[Mt,Pt]=q[ut],[ft,yt]=q[ut+1];if(ct<=ft)return jn(Pt,yt,mu((ct-Mt)/Math.max(ft-Mt,1e-6),0,1))}return T};for(let ct of[.1,.25,.5,.75,1]){let ut=L*ct,Mt=X(ut);T-Mt>2&&a([-ut,B,Mt],[ut,w-.2,T])}for(let ct of[.3,.6,.85]){let ut=L*ct;m(ut,V,W)-m(L,V,W)>2&&a([-ut,B,m(L,V,W)],[ut,w-.2,m(ut,V,W)])}return lt},S=[27,39,50,60,68],b=84,v=b+26;M(104,6,S[0],[[0,30],[60,36],[104,48]],236,6),M(70,8,S[1],[[0,-34],[50,14],[70,18]],240,5),M(62,16,S[2],[[0,16],[62,19]],204,5),M(52,24,S[3],[[0,25],[52,29]],224,5),M(44,32,S[4],[[0,62],[44,66]],208,5);for(let[L,B,w,q,V,W]of[[70,11,S[0],S[0]+8,62,148],[70,9,S[0],S[0]+9.5,154,214],[62,7,S[1],S[1]+6,108,204],[52,6,S[2],S[2]+5,38,94],[44,5,S[3],S[3]+4.5,120,196]])for(let U of[1,-1]){let lt=[[0,V],[B,V+B*.8],[B,W-B*.5],[0,W]].map(([$,J])=>[U*(L-1+$),J]);U<0&&lt.reverse(),r.prism(lt,w,q-1.2,"tWall",null),r.prism(_(lt,.8),q-1.2,q,"edge","deck"),a([Math.min(U*(L-1),U*(L-1+B)),w,V],[Math.max(U*(L-1),U*(L-1+B)),q,W])}for(let L of[1,-1])for(let B of[78,102,126,150]){let w=L*89,q=S[0]+.3;r.box("dark",[w-7,q,B-7],[w+7,q+1.3,B+7]),r.box("trench",[w-5.6,q+1.3,B-5],[w+5.6,q+5.3,B+6]),r.box("wall",[w-4,q+5.3,B-3.4],[w+4,q+6.5,B+4.6]);for(let V of[-2,2])r.box("dark",[w+V-.55,q+2.5,B-13],[w+V+.55,q+3.6,B-4.2])}let E=L=>L.map(([B,w])=>[-B,w]).reverse(),P=(L,B,w,q="deckHi",V="dark")=>{r.prism(L,B,B+w,V,q),r.prism(E(L),B,B+w,V,q)};for(let[L,B,w,q]of[[104,17,24,[[64,92],[166,190]]],[70,26,34,[[168,196]]],[62,37,43,[[30,58],[200,222]]],[52,45,51,[[60,86],[204,226]]],[44,53,58,[[90,112],[150,176]]]])for(let[V,W]of q)for(let U of[1,-1]){let lt=U>0?L-1:-L-3.2,$=U>0?L+3.2:-L+1;r.box("tWall",[lt,B,V],[$,w-1.2,W],"py"),r.box("dark",[lt-.4,w-1.2,V-.4],[$+.4,w,W+.4]);for(let J=V+5;J<W-2;J+=7)r.box("dark",[U>0?$:lt-.6,B+.5,J],[U>0?$+.6:lt,w-1.4,J+1.2]);a([Math.min(lt,$),B,V],[Math.max(lt,$),w,W])}P([[4,-18],[22,0],[22,10],[4,10]],S[1],1),P([[30,4],[46,12],[46,16],[30,16]],S[1],1.4,"wall"),P([[56,24],[66,24],[66,44],[56,44]],S[1],2,"wall"),P([[56,150],[64,150],[64,210],[56,210]],S[1],1.2),P([[14,21],[30,21],[30,24],[14,24]],S[2],.8);for(let L of[104,136,214])P([[48,L],[56,L],[56,L+14],[48,L+14]],S[2],2,"wall");P([[8,34],[22,36],[22,46],[8,46]],S[3],1.2);for(let L of[80,108,200])P([[34,L],[42,L],[42,L+12],[34,L+12]],S[3],1.8,"wall");{let L=S[4],B=Es([{z:80,pts:[[12,L+3.6],[22,L],[-22,L],[-12,L+3.6]]},{z:164,pts:[[12,L+3.6],[22,L],[-22,L],[-12,L+3.6]]}],{});r.geo("wall",B),a([-17,L,80],[17,L+3.4,164]);for(let[w,q,V,W,U]of[[0,92,10,8,1.4],[0,116,6,16,2],[-7,142,4,8,1.4],[7,142,4,8,1.4]])r.box("dark",[w-V/2,L+3.4,q-W/2],[w+V/2,L+3.4+U,q+W/2]);P([[26,82],[34,84],[34,102],[26,102]],L,1.2),P([[26,170],[34,170],[34,200],[26,200]],L,1.4,"wall")}for(let[L,B,w,q,V,W]of[[0,22.5,12,3,1.4,S[2]],[-38,52,7,7,2,S[3]],[38,52,7,7,2,S[3]]])r.box("wall",[L-w/2,W,B-q/2],[L+w/2,W+V,B+q/2]);for(let L of[1,-1])r.box("wall",[L>0?84:-92,S[0]+.3,170],[L>0?92:-84,S[0]+2.5,184]);let N=(L,B,w,q,V,W)=>{let U=[[B,q],[w,q],[B,V],[w,V]].map(([lt,$])=>Cn(lt,$));r.box(L,[B,Math.min(...U)-.3,q],[w,Math.max(...U)+W,V])};for(let L=-290;L<190;L+=30){let B=L+23;if(!(B>-100&&L<34))for(let w of[1,-1])ns(r,"deckHi",Cn,{z0:L,z1:B,xr:q=>{let V=yn(q),W=Math.max(V.xi-17,q>26?104:4),U=V.xi-3;return w>0?[W,Math.max(W+1,U)]:[-Math.max(W+1,U),-W]}},1,2,2)}{let L=gn(913),B=[];for(let W of[-250,-160,-75,30,110,170]){let U=yn(W);B.push([U.xi+U.ins*.5,W])}let w=(W,U)=>U>26&&W<108||W<74&&U>-38+48/50*W||W<8&&U>-134&&U<-106,q=0;for(let W=0;W<600&&q<46;W++){let U=-300+L()*490,lt=yn(U),$=1.6+L()*4,J=2+L()*6,A=.5+L()*1,T=3+L()*Math.max(1,lt.xi-6-$);if(T+$>lt.xi-1.5||w(T,U)||w(T+$,U+J)||w(T,U+J)||w(T+$,U)||B.some(([ct,ut])=>Math.abs(ct-T-$/2)<10&&Math.abs(ut-U-J/2)<10))continue;let X=L()<.5?"dark":"wall";N(X,T,T+$,U,U+J,A),N(X,-T-$,-T,U,U+J,A),q++}let V=(W,U,lt,$,J,A)=>{let T=[[U,$],[lt,$],[U,J],[lt,J]].map(([X,ct])=>xn(X,ct));r.box(W,[U,Math.min(...T)-A,$],[lt,Math.max(...T)+.3,J])};q=0;for(let W=0;W<600&&q<26;W++){let U=-300+L()*480,lt=yn(U),$=2+L()*6,J=2+L()*8,A=.6+L()*1,T=(lt.keel>0?lt.xj:4)+2,X=T+L()*Math.max(1,lt.hw-lt.d-3-$-T);if(X+$>lt.hw-lt.d-2||Math.hypot(X,U-Kn)<36||U>60&&U<110&&X>58&&X<100||[-200,-45,85,170].some(ut=>Math.abs(ut-U-J/2)<12&&Math.abs(X+$/2-(lt.xj+(lt.hw-lt.xj)*.45))<16))continue;let ct=L()<.4?"dark":"wall";V(ct,X,X+$,U,U+J,A),V(ct,-X-$,-X,U,U+J,A),q++}}for(let[L,B]of[[-176,-112],[-60,-30],[8,26],[120,150]])for(let w of[1,-1])for(let V=0;V<6;V++){let W=jn(L,B,V/6),U=jn(L,B,(V+1)/6),lt=yn(W),$=yn(U),J=Math.min(lt.E,$.E)-Math.max(lt.lip,$.lip)-.4,A=w*(lt.hw-1.4),T=w*($.hw-1.4),X=w*(lt.hw-lt.d),ct=w*($.hw-$.d);r.quad("wall",[A,-J,W],[T,-J,U],[T,J,U],[A,J,W],[w,0,0]),r.quad("dark",[X,J,W],[ct,J,U],[T,J,U],[A,J,W],[0,1,0]),r.quad("dark",[X,-J,W],[ct,-J,U],[T,-J,U],[A,-J,W],[0,-1,0]),V===0&&r.quad("dark",[X,-J,W],[A,-J,W],[A,J,W],[X,J,W],[0,0,-1]),V===5&&r.quad("dark",[ct,-J,U],[T,-J,U],[T,J,U],[ct,J,U],[0,0,1])}r.box("wall",[-2.5,Cn(0,-120)-.5,-130],[2.5,Cn(0,-120)+2.2,-110]),r.prism([[-12,156],[12,156],[14,190],[-14,190]],S[4]-2,b+4,"tWall",null),a([-12,S[4]-2,158],[12,b+2,188]);{let w=W=>jn(v-1,40,(W-188)/71),q=Es([{z:188,pts:[[14,v-1],[14,S[4]-8],[-14,S[4]-8],[-14,v-1]]},{z:259,pts:[[24,40],[24,28],[-24,28],[-24,40]]}],{});r.geo("wall",q);let V=Es([{z:198,pts:[[3,w(198)+1.2],[3,w(198)-1],[-3,w(198)-1],[-3,w(198)+1.2]]},{z:255,pts:[[3,w(255)+1.2],[3,w(255)-1],[-3,w(255)-1],[-3,w(255)+1.2]]}],{});r.geo("dark",V);for(let W=198;W<255;W+=10){let U=(W-188)/71;a([-jn(14,24,U)+1,jn(S[4]-8,28,U),W-10],[jn(14,24,U)-1,w(W+10),W])}}let I=[],k=[],K=new qe({map:p2(),color:12576511,transparent:!0,blending:mn,depthWrite:!1}),F=[],H=[],nt=(L,B,w)=>{let q=Math.abs(L)+w+4,V=Math.min(bl(Math.max(0,Math.abs(L)-w-4)),Wo),W=bl(q)-8;r.box("edge",[L-w-4,B-w-4,W],[L+w+4,B+w+4,V+2]);let U=V+2,lt=w*.95,$=new ge(w*1,w*1.12,lt,32,1,!0);$.rotateX(Math.PI/2),$.translate(L,B,U+lt/2),I.push($);let J=new Jn(w*1.1,w*.08,6,32);J.translate(L,B,U+lt),I.push(J);let A=new on(w,32);A.translate(L,B,U+1.5),k.push(A);let T=new on(w*.96,32);T.translate(L,B,U+2),F.push(T);let X=Tn(7128831,w*4.6);X.position.set(L,B,U+lt+w*.4),i.add(X),H.push(X),w>10&&a([L-w*.68,B-w*.68,U-4],[L+w*.68,B+w*.68,U+lt-1])};nt(0,-4,19),nt(-76,-4,19),nt(76,-4,19);for(let L of[-1,1])nt(L*38,12,8),nt(L*38,-18,8);let j=L=>L.map(B=>{let w=B.index?B.toNonIndexed():B;for(let q of Object.keys(w.attributes))["position","normal","uv"].includes(q)||w.deleteAttribute(q);return w});i.add(new Nt(nn(j(I)),n.nozzle)),i.add(new Nt(nn(j(k)),new qe({color:661030}))),i.add(new Nt(nn(j(F)),K));let pt=new Ut({color:13948892,map:t.map,metalness:.45,roughness:.45,flatShading:!0});{let L=new en(30,32,8,0,Math.PI*2,Math.PI/2,Math.PI/2);r.geo("dark",L,new fe().makeTranslation(0,Qn,Kn).multiply(new fe().makeScale(1,.3,1)));let B=V=>Qn-9*Math.sqrt(Math.max(0,1-(V/30)**2))-.35;for(let V=0;V<16;V++){let W=V/16*Math.PI*2,U=Math.cos(W),lt=Math.sin(W),$=.8;for(let J=0;J<4;J++){let A=20+J*2.5,T=A+2.5,X=(ct,ut)=>[U*ct-lt*ut,B(ct),Kn+lt*ct+U*ut];r.quad("wall",X(A,-$),X(A,$),X(T,$),X(T,-$),[0,-1,0])}}let w=new Jn(20.5,.9,6,32);w.rotateX(Math.PI/2),r.geo("wall",w,new fe().makeTranslation(0,B(20.5)+.2,Kn));let q=new Nt(new en(19,24,10,0,Math.PI*2,Math.PI/2,Math.PI/2),pt);q.scale.set(1,.62,1),q.position.set(0,Qn-2.5,Kn),i.add(q),a([-13,Qn-14,Kn-13],[13,Qn-4,Kn+13]),a([-21,Qn-7,Kn-21],[21,Qn,Kn+21])}let Q=(L,B)=>{let[w,,q]=L.min,[V,W,U]=L.max,lt=-Xo(q),$=-Xo(U);r.quad("hangar",[w,W,q],[V,W,q],[V,W,U],[w,W,U],[0,-1,0]),r.quad("hangar",[w,lt,q],[w,W,q],[w,W,U],[w,$,U],[1,0,0]),r.quad("hangar",[V,lt,q],[V,W,q],[V,W,U],[V,$,U],[-1,0,0]),r.quad("hangar",[w,lt,q],[V,lt,q],[V,W,q],[w,W,q],[0,0,1]),r.quad("hangar",[w,$,U],[V,$,U],[V,W,U],[w,W,U],[0,0,-1]),B&&(r.box("hangarLight",[w+.2,W-6,q+2],[w+.7,W-5,U-2]),r.box("hangarLight",[V-.7,W-6,q+2],[V-.2,W-5,U-2]))};Q(Gn,!0),Q(Vo,!0);{let[L,B,w]=Gn.min,[q,V,W]=Gn.max;for(let U=w+10;U<W-3;U+=14)r.box("hangarDark",[L,V-2.4,U-1.4],[q,V,U+1.4]);for(let U of[-16,16])r.box("hangarDark",[U-1.4,V-2,w],[U+1.4,V,W]);for(let U=w+8;U<W-2;U+=10)r.box("hangarDark",[L,B+1,U-.9],[L+1.4,V,U+.9]),r.box("hangarDark",[q-1.4,B+1,U-.9],[q,V,U+.9]);for(let U of[-1,1]){let lt=U<0?L:q-3.2,$=U<0?L+3.2:q;r.box("hangarDark",[lt,B+9,w],[$,B+10,W]),r.box("hangarLight",[U<0?L+3.2:q-3.5,B+9.2,w+1],[U<0?L+3.5:q-3.2,B+9.8,W-1])}for(let U=w+12;U<W-26;U+=14)for(let lt of[-8,8])r.box("hangarDark",[lt-3,V-4.5,U-2],[lt+3,V-2.4,U+2]),r.box("hangarLight",[lt-2,V-4.8,U-1],[lt+2,V-4.5,U+1]);for(let U of[w+17,w+45])r.box("hangarLight",[-3,V-.4,U-5],[3,V-.1,U+5]);r.box("hangarLight",[L+4,B+2,W-.6],[q-4,B+3,W-.2]),r.box("hangarLight",[L+4,B+2,w+.2],[q-4,B+3,w+.6])}let gt=new Ni(16738864,3,150,1.2);gt.position.set(0,-24,(Gn.min[2]+Gn.max[2])/2),i.add(gt);let mt=new Ee;mt.position.set(0,-23.5,Gn.max[2]-12);let Ht=new Ut({color:3346688,emissive:16747040,emissiveIntensity:2.5}),Yt=new Nt(new bo(6.5,1),Ht);mt.add(Yt);let z=new Ut({color:5919832,metalness:.9,roughness:.3}),dt=[];for(let[L,B]of[[0,Math.PI/2],[Math.PI/2,0],[Math.PI/2,Math.PI/4],[Math.PI/2,-Math.PI/4]]){let w=new Jn(9.2,.6,6,28);w.rotateX(L),w.rotateY(B),dt.push(w)}let St=new ge(2.2,3.2,5,10);St.translate(0,8.6,0),dt.push(St);let At=new ge(1.2,1.2,7.5,8);At.rotateX(Math.PI/2),At.translate(0,0,12.5),dt.push(At),mt.add(new Nt(nn(j(dt)),z));let vt=Tn(16742944,36);mt.add(vt),i.add(mt),r.build(i,n);let Ot=new Ee;Ot.name="bridge";{let L=(U,lt,$)=>{let J=lt+($-lt)*.62;return[[U-6,$],[U,J],[U-20,lt],[-U+20,lt],[-U,J],[-U+6,$]]},B=Es([{z:140,pts:L(48,b+12,v-.5)},{z:148,pts:L(56,b,v)},{z:190,pts:L(56,b,v)},{z:200,pts:L(46,b+8,v-2)}],{unit:34});Ot.add(new Nt(B,n.wall));let w=new Rl(s),q=v+.9;w.prism([[-42,144],[42,144],[48,152],[48,188],[42,196],[-42,196],[-48,188],[-48,152]],v-.1,q,"dark","deck"),w.box("wall",[-14,q,164],[14,q+3,184]),w.box("dark",[-9,q+3,168],[9,q+4.6,180]);for(let U of[-10,-4,4,10])w.box("dark",[U-.4,q+3,174],[U+.4,q+11.6,174.8]);w.box("dark",[-16,q+11.2,173.8],[16,q+12,175]);for(let U of[1,-1])w.box("wall",[U*20-5,q,182],[U*20+5,q+1.7,192]),w.box("dark",[U*30-3,q,174],[U*30+3,q+1.3,188]);w.box("trench",[-56.4,b+10.5,152],[-55.6,b+15.5,186]),w.box("trench",[55.6,b+10.5,152],[56.4,b+15.5,186]),w.build(Ot,n);let V=vm(28,1,{pw:40,ph:44,frame:"#3a3e46",litProb:.8,seed:23}),W=new Nt(new ii(84,7),new Ut({map:V.map,emissive:16777215,emissiveMap:V.emissive,emissiveIntensity:1.5,metalness:.7,roughness:.15}));W.position.set(0,b+19.2,139.8),W.rotation.y=Math.PI,Ot.add(W)}i.add(Ot),a([-54,b+1,150],[54,v-.5,188]),a([-46,b+13,141],[46,v-1,150]),a([-46,b+9,188],[46,v-3,199]);let ae=[],Wt=new bo(8.5,2);for(let L of[-1,1]){let B=new Ee;B.name="shieldGen";let w=L*42,q=162,V=new Nt(new ge(4.2,5.6,6,12),n.dark);V.position.set(w,v+3.5,q),B.add(V);let W=new Nt(Wt,pt);W.position.set(w,v+12.4,q),B.add(W),i.add(B),ae.push({object:B,center:new R(w,v+10.5,q),radius:11.5}),a([w-5.8,v+1,q-5.8],[w+5.8,v+18,q+5.8])}let jt=new Ee;jt.name="hangarSystem";{let L=new Rl(s),B=uu;L.box("dark",[-14,He-4,B-4.5],[14,He,B+4.5]),L.box("wall",[-10,He-6,B-3],[10,He-4,B+3]);for(let W of[-12,12])L.box("dark",[W-1.6,He-8,B-2.5],[W+1.6,He-4,B+2.5]);L.box("frame",[-13,He-4.3,B-4.9],[13,He-3.9,B-4.5]),L.build(jt,n);let w=[];for(let W of[-6,0,6]){let U=new ge(2.2,2.9,3,14);U.translate(W,He-7.5,B),w.push(U)}jt.add(new Nt(nn(j(w)),n.nozzle));let q=[];for(let W of[-6,0,6]){let U=new on(1.9,16);U.rotateX(Math.PI/2),U.translate(W,He-9.1,B),q.push(U)}jt.add(new Nt(nn(j(q)),Ml(16742960)));let V=Tn(16738856,12);V.position.set(0,He-10,B),jt.add(V)}i.add(jt),a([-14,He-3.8,uu-4.5],[14,He,uu+4.5]);let te=[Gn,Vo].map(L=>[L.min,L.max]),xt=(L,B)=>{let w=[[L,B]];for(let q of te){let V=[];for(let[W,U]of w){let lt=q[0].map((J,A)=>Math.max(J,W[A])),$=q[1].map((J,A)=>Math.min(J,U[A]));if($[0]-lt[0]>0&&$[1]-lt[1]>0&&$[2]-lt[2]>0){let J=W,A=U,T=(X,ct)=>{ct[0]-X[0]>.01&&ct[1]-X[1]>.01&&ct[2]-X[2]>.01&&V.push([X,ct])};T([J[0],J[1],J[2]],[lt[0],A[1],A[2]]),T([$[0],J[1],J[2]],[A[0],A[1],A[2]]),T([lt[0],J[1],J[2]],[$[0],lt[1],A[2]]),T([lt[0],$[1],J[2]],[$[0],A[1],A[2]]),T([lt[0],lt[1],J[2]],[$[0],$[1],lt[2]]),T([lt[0],lt[1],$[2]],[$[0],$[1],A[2]])}else V.push([W,U])}w=V}for(let[q,V]of w)a(q,V)},st=[-310,-270,-235,-210,In,-170,Zs,-125,-100,-78,-56,$s,Rr,-10,15,45,75,Ar,120,wl,170,200];for(let L=0;L<st.length-1;L++){let B=st[L],w=st[L+1],q=yn(B,yd(B,!1)),V=yn(w,yd(w,!1)),W=Math.min(q.hw,V.hw),U=J=>Math.min(Cn(J,B,q),Cn(J,w,V)),lt=J=>Math.max(xn(J,B,q),xn(J,w,V)),$=Math.min(q.E-q.lip,V.E-V.lip);W>8&&xt([-(W-Math.max(q.d,V.d)),-$,B],[W-Math.max(q.d,V.d),$,w]);for(let J of W>30?[.16,.32,.48,.63,.77,.88,.96]:[.4,.8]){let A=W*J,T=U(A),X=lt(A);T-X>1&&xt([-A,X,B],[A,T,w])}}for(let[L,B]of[[200,208],[208,216],[216,224],[224,232],[232,240],[240,248],[248,256]]){let w=_d*(1-(B-zi)/(Wo-zi))*.98;for(let q of[.3,.6,.82,.97]){let V=w*q,W=Cn(V,zi,d),U=xn(V,zi,d);V>d.hw-d.d||a([-V,U,L],[V,W,B])}}let Tt=[],kt=(L,B)=>{let q=(Cn(L+.5,B)-Cn(L-.5,B))/1,V=(Cn(L,B+.5)-Cn(L,B-.5))/(2*.5);return new R(-q,1,-V).normalize().toArray().map(U=>+U.toFixed(3))},It=(L,B)=>{let q=(xn(L+.5,B)-xn(L-.5,B))/1,V=(xn(L,B+.5)-xn(L,B-.5))/(2*.5);return new R(q,-1,V).normalize().toArray().map(U=>+U.toFixed(3))},ue=L=>L.map(B=>+B.toFixed(2));for(let L of[-250,-160,-75,30,110,170]){let B=yn(L);for(let w of[1,-1]){let q=w*(B.xi+B.ins*.5);Tt.push({pos:ue([q,Cn(q,L,B),L]),up:kt(q,L)})}}for(let L of[-310,-225])Tt.push({pos:ue([0,Cn(0,L),L]),up:[0,1,0]});Tt.push({pos:[-96,S[0]+.3,196],up:[0,1,0]},{pos:[96,S[0]+.3,196],up:[0,1,0]}),Tt.push({pos:[-57,S[2]+.3,62],up:[0,1,0]},{pos:[57,S[2]+.3,62],up:[0,1,0]});for(let L of[-90,-20,100]){let B=yn(L);for(let w of[1,-1])Tt.push({pos:ue([w*(B.hw-B.d),0,L]),up:[w,0,0]})}for(let L of[-200,-45,85,170]){let B=yn(L);for(let w of[1,-1]){let q=w*(B.xj+(B.hw-B.xj)*.45);Tt.push({pos:ue([q,xn(q,L,B),L]),up:It(q,L)})}}i.userData.colliders=o,i.userData.hangar={min:new R(...Gn.min),max:new R(...Gn.max)},i.userData.reactor={group:mt,core:Yt,mat:Ht,glow:vt,radius:9},i.userData.launch={pos:new R(0,-27,Gn.min[2]+36),dir:new R(0,-1,-.35).normalize()},i.userData.turretMounts=Tt,i.userData.subsystems={bridge:{object:Ot,center:new R(0,b+13,170),radius:32},shieldGens:ae,hangarSystem:{object:jt,center:new R(0,He-5.5,uu),radius:16}},i.userData.engines=H;let Qt=0,ve=new R;return i.updateMatrixWorld(!0),i.traverse(L=>{if(!L.isMesh)return;let B=L.geometry.attributes.position;for(let w=0;w<B.count;w++)ve.fromBufferAttribute(B,w).applyMatrix4(L.matrixWorld),Qt=Math.max(Qt,ve.length())}),i.userData.radius=Math.ceil(Qt+2),i}var Ri=254,Il=26,Ks=24,yu=2.4,gi=Ri-Il,Al=Ri+Il,Bm=90,Hi=[2.5,1.5,.5,-.5,-1.5,-2.5].map(i=>i*Bm),m2=[2,4],wi=78,ln=35,Js=128,Cr=176,Cl=40,Om=-.75*Math.PI,Md=9.5*Math.PI/180,Sd=7*Math.PI/180;function g2(i,t,e,n=yu){let s=Math.cos(e),r=Math.sin(e);return[Ri+i*Math.sign(s)*Math.abs(s)**(2/n),t*Math.sign(r)*Math.abs(r)**(2/n)]}function zm(i,t,e=yu){let n=[];for(let s=0;s<=Cl;s++)n.push(g2(i,t,Om+s/Cl*Math.PI*2,e));return n}function Hm(){let i=zm(Il,Ks),t=[0];for(let s=1;s<i.length;s++)t.push(t[s-1]+Math.hypot(i[s][0]-i[s-1][0],i[s][1]-i[s-1][1]));let e=t[t.length-1];return{pts:i,P:e,vAt:s=>{let r=(s-Om)/(Math.PI*2)%1;r<0&&(r+=1);let o=r*Cl,a=Math.min(Cl-1,Math.floor(o));return(t[a]+(t[a+1]-t[a])*(o-a))/e}}}function qo(i,t,e=1){let n=i.length,s=[0];for(let h=1;h<n;h++)s.push(s[h-1]+Math.hypot(i[h][0]-i[h-1][0],i[h][1]-i[h-1][1]));let r=s[n-1]||1,o=[],a=[],l=[];for(let h=0;h<=t;h++){let u=h/t*Math.PI*2,f=Math.sin(u),d=Math.cos(u);for(let g=0;g<n;g++)o.push(i[g][0]*f,i[g][1],i[g][0]*d),a.push(h/t*e,s[g]/r)}for(let h=0;h<t;h++)for(let u=0;u<n-1;u++){let f=h*n+u,d=f+n,g=f+n+1,x=f+1;l.push(f,d,x,g,x,d)}let c=new me;return c.setAttribute("position",new Vt(o,3)),c.setAttribute("uv",new Vt(a,2)),c.setIndex(l),c.computeVertexNormals(),c}function gu(i){let t=[];for(let e of i)t.push(e,e);return t}function Lm(i,t,e,n,s,r){let o=[[i,s],[i+r,1],[t-r,1],[t,s]],a=[o[0],o[1]],l=Math.max(2,Math.ceil((t-i-2*r)/.034));for(let x=1;x<l;x++)a.push([o[1][0]+(o[2][0]-o[1][0])*x/l,1]);a.push(o[2],o[3]);let c=Cl+1,h=[],u=[];for(let[x,p]of a){let m=zm(Il+e*p,Ks+n*p),_=Math.sin(x),y=Math.cos(x);for(let M of m)h.push(M[0]*_,M[1],M[0]*y)}for(let x=0;x<a.length-1;x++)for(let p=0;p<c-1;p++){let m=x*c+p,_=m+c,y=m+c+1,M=m+1;u.push(m,_,M,y,M,_)}let f=new me;f.setAttribute("position",new Vt(h,3)),f.setIndex(u),f.computeVertexNormals();let d=[];for(let[x,p]of[[0,-1],[a.length-1,1]]){let m=a[x][0],_=Ri*Math.sin(m),y=Ri*Math.cos(m),M=Math.cos(m)*p,S=-Math.sin(m)*p;for(let b=0;b<c-1;b++){let v=(x*c+b)*3,E=(x*c+b+1)*3,P=[_,0,y],N=[h[v],h[v+1],h[v+2]],I=[h[E],h[E+1],h[E+2]],k=N[0]-P[0],K=N[1]-P[1],F=N[2]-P[2],H=I[0]-P[0],nt=I[1]-P[1],j=I[2]-P[2],pt=K*j-F*nt,Q=k*nt-K*H;pt*M+Q*S>=0?d.push(...P,...N,...I):d.push(...P,...I,...N)}}let g=new me;return g.setAttribute("position",new Vt(d,3)),g.computeVertexNormals(),[f,g]}function x2(i,t,e,n,s,r,o,a){i.fillStyle="#284a2a",i.fillRect(e,n,s,r);let l=["#3c6a33","#4f8a3c","#68a046","#82b656","#477a39","#9ccb68","#2f5a2c"],c=Math.max(8,Math.floor(s*r/9));for(let u=0;u<c;u++){i.fillStyle=l[Math.floor(o()*l.length)];let f=.7+o()*1.8;i.beginPath(),i.ellipse(e+o()*s,n+r*(.2+o()*.85),f*a,f,0,0,Math.PI*2),i.fill()}let h=i.createLinearGradient(0,n,0,n+r);h.addColorStop(0,"rgba(200,225,240,0.5)"),h.addColorStop(.28,"rgba(200,225,240,0.04)"),h.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=h,i.fillRect(e,n,s,r),t.fillStyle="#183014",t.fillRect(e,n,s,r)}function Dm(i,t,e,n,s,r,o,a){if(o){let c=i.createLinearGradient(0,n,0,n+r);c.addColorStop(0,"#d2eeff"),c.addColorStop(1,"#5aa8e0"),i.fillStyle=c,i.fillRect(e,n,s,r),t.fillStyle="#4a9ae0",t.fillRect(e,n,s,r);return}let l=i.createLinearGradient(e,n,e+s*.25,n+r);l.addColorStop(0,"#c4d4e0"),l.addColorStop(.35,"#8399ad"),l.addColorStop(1,"#5d7186"),i.fillStyle=l,i.fillRect(e,n,s,r);for(let c=0;c<s/16;c++){if(a()<.4)continue;let h=e+a()*(s-10),u=r*(.2+a()*.4),f=6+a()*16;i.fillStyle=a()<.5?"rgba(220,232,242,0.25)":"rgba(52,66,84,0.3)",i.fillRect(h,n+r-u-1,f,u),t.fillStyle="rgba(40,64,92,0.6)",t.fillRect(h,n+r-u-1,f,u)}i.fillStyle="rgba(235,244,250,0.25)",i.beginPath(),i.moveTo(e+s*.1,n),i.lineTo(e+s*.22,n),i.lineTo(e+s*.12,n+r),i.lineTo(e,n+r),i.fill()}function Nm(i,t,e,n){let{P:o,vAt:a}=Hm(),l=gn(i),c=()=>{let E=document.createElement("canvas");return E.width=2048,E.height=768,E},h=c(),u=c(),f=c(),d=h.getContext("2d"),g=u.getContext("2d"),x=f.getContext("2d"),p=E=>E*2048,m=E=>768*(1-a(E)),_=2048/(Al*Math.PI/4)/(768/o),y=(E,P,N,I,k,K)=>{E.fillStyle=K;let F=m(k),H=m(I);E.fillRect(p(P),Math.min(F,H),p(N)-p(P),Math.abs(H-F))};d.fillStyle="#a4abb4",d.fillRect(0,0,2048,768),g.fillStyle="#000",g.fillRect(0,0,2048,768),x.fillStyle="#808080",x.fillRect(0,0,2048,768);for(let E=0;E<520;E++){let P=Math.floor(l()*64)*32,N=Math.floor(l()*48)*16,I=32*(1+Math.floor(l()*4)),k=16*(1+Math.floor(l()*3)),K=156+Math.floor(l()*18);d.fillStyle=`rgb(${K},${K+5},${K+11})`,d.fillRect(P,N,I,k);let F=118+Math.floor(l()*20);x.fillStyle=`rgb(${F},${F},${F})`,x.fillRect(P,N,I,k)}y(d,0,1,.75*Math.PI,1.249*Math.PI,"rgba(28,38,54,0.5)");for(let E=0;E<6;E++)y(d,0,1,Math.PI/2+.5+E*.045,.75*Math.PI,"rgba(22,30,44,0.07)");y(d,0,1,-.75*Math.PI,-.25*Math.PI,"rgba(28,38,54,0.28)"),y(d,0,1,-.25*Math.PI,-.56,"rgba(28,38,54,0.12)");for(let E=0;E<6;E++)y(d,0,1,-1.12,-.42-E*.09,"rgba(22,30,44,0.07)");for(let E of[Math.PI/4,.75*Math.PI,-Math.PI/4])y(d,0,1,E-.2,E+.2,"rgba(28,38,54,0.16)");let M=(E,P=5)=>{let N=m(E);d.fillStyle="rgba(26,31,40,0.95)",d.fillRect(0,N-P/2,2048,P),d.fillStyle="rgba(236,240,245,0.7)",d.fillRect(0,N+P/2,2048,1.5),x.fillStyle="#383838",x.fillRect(0,N-P/2,2048,P)};for(let E of[-.56,.56,Math.PI/2-.5,Math.PI/2+.5,-Math.PI/2-.46,-Math.PI/2+.46,.92*Math.PI,1.08*Math.PI])M(E);let S=(E,P=!0)=>{for(let N of P?[-4,4]:[0])d.fillStyle="rgba(26,31,40,0.95)",d.fillRect(p(E)+N-2,0,4,768),d.fillStyle="rgba(236,240,245,0.55)",d.fillRect(p(E)+N+1.5,0,1.5,768),x.fillStyle="#383838",x.fillRect(p(E)+N-1.5,0,3,768)};for(let E of[.228,.772])S(E);S(.5,!1);let b=(E,P,N,I,k,K,F,H=6)=>{let nt=p(E),j=p(P),pt=m(I),Q=m(N);d.fillStyle="#181d24",d.fillRect(nt-H-5,pt-H-5,j-nt+2*H+10,Q-pt+2*H+10),d.fillStyle="#d5dade",d.fillRect(nt-H,pt-H,j-nt+2*H,Q-pt+2*H),d.fillStyle="#1e242c",d.fillRect(nt-3,pt-3,j-nt+6,Q-pt+6),x.fillStyle="#d0d0d0",x.fillRect(nt-H,pt-H,j-nt+2*H,Q-pt+2*H),x.fillStyle="#303030",x.fillRect(nt,pt,j-nt,Q-pt);let gt=8,mt=(j-nt-gt*(k-1))/k,Ht=K>=1||l()<K;for(let Yt=0;Yt<k;Yt++){let z=nt+Yt*(mt+gt),dt=l();Ht&&dt>(K>=1?2-K:.3)?x2(d,g,z,pt,mt,Q-pt,l,_):Dm(d,g,z,pt,mt,Q-pt,dt>1-F,l),d.fillStyle="#9aa3ad";for(let St=1;St<3;St++)d.fillRect(z+mt*St/3-1,pt,2,Q-pt);g.fillStyle="#000";for(let St=1;St<3;St++)g.fillRect(z+mt*St/3-1,pt,2,Q-pt);Yt<k-1&&(d.fillStyle="#c9ced3",d.fillRect(z+mt,pt,gt,Q-pt),d.fillStyle="#2c333c",d.fillRect(z+mt,pt,2,Q-pt),d.fillRect(z+mt+gt-2,pt,2,Q-pt))}};for(let[E,P]of[[Math.PI/2-.4,Math.PI/2+.4],[-Math.PI/2-.36,-Math.PI/2+.36]])y(d,0,1,E,P,"#8a939d"),y(x,0,1,E,P,"#5a5a5a");b(.255,.745,-.36,.36,5+Math.floor(l()*2),t,n),b(.245,.755,Math.PI/2-.24,Math.PI/2+.24,7,1+e,.05,4),b(.25,.75,-Math.PI/2-.26,-Math.PI/2+.26,6,0,.12,4);for(let E=.26;E<.74;E+=.03){let P=m(Math.PI+.1),N=m(Math.PI-.1);d.fillStyle="#2c333c",d.fillRect(p(E)-2,P-2,26,N-P+4),Dm(d,g,p(E),P,22,N-P,l()<.35,l)}let v=(E,P)=>{let N=new Dn(E);return N.wrapS=N.wrapT=ei,P&&(N.colorSpace=Ge),N.anisotropy=8,N};return{map:v(h,!0),emissive:v(u,!0),bump:v(f,!1)}}function y2(){let i=gn(77),t=En(512,512,(n,s,r)=>{n.fillStyle="#aeb5bd",n.fillRect(0,0,s,r);for(let o=0;o<170;o++){let a=Math.floor(i()*16)*32,l=Math.floor(i()*16)*32,c=170+Math.floor(i()*16);n.fillStyle=`rgb(${c},${c+4},${c+9})`,n.fillRect(a,l,32*(1+Math.floor(i()*3)),32*(1+Math.floor(i()*2)))}n.strokeStyle="rgba(30,36,46,0.92)",n.lineWidth=3.5;for(let o=0;o<=s;o+=128)n.beginPath(),n.moveTo(o,0),n.lineTo(o,r),n.moveTo(0,o),n.lineTo(s,o),n.stroke();n.strokeStyle="rgba(40,46,58,0.55)",n.lineWidth=1.5;for(let o=64;o<=s;o+=128)n.beginPath(),n.moveTo(o,0),n.lineTo(o,r),n.stroke();for(let o=0;o<30;o++)n.fillStyle="rgba(120,128,140,0.85)",n.fillRect(Math.floor(i()*30)*16+4,Math.floor(i()*30)*16+4,10+Math.floor(i()*20),6+Math.floor(i()*8))}),e=En(512,512,(n,s,r)=>{n.fillStyle="#808080",n.fillRect(0,0,s,r),n.strokeStyle="#303030",n.lineWidth=2.5;for(let o=0;o<=s;o+=128)n.beginPath(),n.moveTo(o,0),n.lineTo(o,r),n.moveTo(0,o),n.lineTo(s,o),n.stroke()},!1);return{map:t,bump:e}}function _2(){return En(256,64,(i,t,e)=>{let n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"#2f78c0"),n.addColorStop(.25,"#8fd2ff"),n.addColorStop(.5,"#e8f8ff"),n.addColorStop(.75,"#8fd2ff"),n.addColorStop(1,"#2f78c0"),i.fillStyle=n,i.fillRect(0,0,t,e),i.fillStyle="rgba(20,60,110,0.45)";for(let s=8;s<e;s+=14)i.fillRect(0,s,t,2)})}function Ir(){let i=[];return{list:i,add:(e,n,s)=>{let r=e.index?e.toNonIndexed():e;n&&r.applyMatrix4(n);for(let l of Object.keys(r.attributes))l!=="position"&&l!=="normal"&&r.deleteAttribute(l);r.attributes.normal||r.computeVertexNormals();let o=r.attributes.normal,a=new Float32Array(o.count*3);for(let l=0;l<o.count;l++){let c=1,h=o.getY(l);typeof s=="function"?c=s(h):s&&(c=s[1]+(s[0]-s[1])*Math.max(0,h)+(s[2]-s[1])*Math.max(0,-h)),a[l*3]=a[l*3+1]=a[l*3+2]=c}return r.setAttribute("color",new Fe(a,3)),i.push(r),r}}}var Um=new Ke,Fm=new ni;function Dr(i,t){return Fm.set(0,i,0),Um.setFromEuler(Fm),new fe().compose(new R(0,t,0),Um,new R(1,1,1))}function ye(i,t,e,n,s,r,o,a,l,c){let h=new Te(o,a,l);h.translate(n,s,r),i.add(h,Dr(t,e),c)}var bd=new R,Ed=new R,Td=new R,v2=new R(0,1,0);function wd(i,t,e,n,s,r,o){bd.set(...n),Ed.set(...s),Td.subVectors(Ed,bd);let a=Td.length(),l=new Te(r,a,r),c=new Ke().setFromUnitVectors(v2,Td.normalize());l.applyMatrix4(new fe().compose(bd.add(Ed).multiplyScalar(.5),c,new R(1,1,1))),i.add(l,Dr(t,e),o)}function Rd(i,t,e,n,s,r,o,a,l=16){let c=new ge(o,o,a,l);c.rotateZ(Math.PI/2),c.translate(n,s,r),i.add(c,Dr(t,e))}var is=14,xu=287,Ad=338,Pr=347,Lr=11;function M2(i,t,e,n,s,r){ye(i,s,r,0,4,288,22,30,6),ye(t,s,r,0,4,288,24,32,4.5),ye(t,s,r,0,is,291,14,12,6);let o=4.5,a=4,l=6,c=(Ad-xu)/l;for(let u of[-o,o])for(let f of[-a,a])ye(e,s,r,u,is+f,(xu+Ad)/2,1.8,1.8,Ad-xu);for(let u=0;u<=l;u++){let f=xu+u*c;if(ye(i,s,r,0,is,f,2*o+1.8,2*a+1.8,1.4),ye(t,s,r,0,is,f,2*o-1.6,2*a-1.6,1.6),u===l)break;let d=f+c,g=u%2?1:-1;for(let x of[-o,o])wd(t,s,r,[x,is-a*g,f],[x,is+a*g,d],1.2);wd(t,s,r,[-o*g,is+a,f],[o*g,is+a,d],1.2),wd(t,s,r,[o*g,is-a,f],[-o*g,is-a,d],1.2)}let h=new hi(9.5,48,4,14);h.rotateZ(Math.PI/2),h.translate(0,Lr,Pr),i.add(h,Dr(s,r));for(let u of[-21,21])Rd(t,s,r,u,Lr,Pr,10.1,2.4,14);for(let u of[-33.5,33.5])Rd(t,s,r,u,Lr,Pr,4.6,3,10);for(let u of[-35.5,35.5])Rd(n,s,r,u,Lr,Pr,3.2,1.4,10);ye(i,s,r,0,Lr,Pr-1,22,24,14),ye(t,s,r,0,Lr,Pr+6.2,15,12,.6),ye(n,s,r,0,Lr,Pr+6.5,10,6,.6)}var S2=-5,b2=290;function E2(i,t,e,n,s){let r=b2,o=s+S2,a=qo([[0,0],[5.5,0],[7.8,5],[9.4,14],[9,27],[6.2,38],[2.4,46],[0,49]].map(([l,c])=>[l,r+c]),14);a.rotateX(Math.PI/2),i.add(a,Dr(n,o));for(let[l,c]of[[1,6],[-1,14]]){let h=new $n,u=[[r+1,5.5],[r+22,5.5],[r+7,5.5+c],[r+1,5.5+c]];h.moveTo(u[0][0],u[0][1]*l);for(let d=1;d<u.length;d++)h.lineTo(u[d][0],u[d][1]*l);let f=new Ki(h,{depth:2,bevelEnabled:!1});f.translate(0,0,-1),f.rotateY(-Math.PI/2),i.add(f,Dr(n,o))}ye(i,n,o,0,0,r+12,36,1.8,13);for(let l of[-18,18])ye(t,n,o,l,0,r+12,1.6,2.4,13);ye(t,n,o,0,1,r+28,18.4,3.2,13),ye(t,n,o,0,0,r+27,4,18.4,9),ye(e,n,o,0,4,r+34,4.6,2.4,7)}function km(){let i=new Ee;i.name="station";let{pts:t}=Hm(),e=Nm(31,0,.85,.14),n=Nm(57,1.7,.85,.08),s=z=>new Ut({color:16777215,map:z.map,emissive:16777215,emissiveMap:z.emissive,emissiveIntensity:1,bumpMap:z.bump,bumpScale:1.4,metalness:.22,roughness:.58}),r=[s(e),s(n)],o=y2(),a=new Ut({color:14541285,map:o.map,bumpMap:o.bump,bumpScale:1.2,metalness:.22,roughness:.6,vertexColors:!0}),l=new Ut({color:2041134,metalness:.35,roughness:.6,vertexColors:!0}),c=new Ut({color:7700620,metalness:.3,roughness:.62,vertexColors:!0}),h=new qe({color:6734068}),u=new qe({map:_2()}),f=[],d=(z,dt,St,At=0)=>{if(!dt.list.length)return null;let vt=nn(dt.list,!1);At&&Sl(vt,At);let Ot=new Nt(vt,St);return z.add(Ot),Ot},g=qo(t,144,8),x=gu([[Js,2.5],[Js,-2.5],[Js+3,-4],[Cr-3,-4],[Cr,-2.5],[Cr,2.5],[Cr-3,4],[Js+3,4],[Js,2.5]]),p=Lm(-Md,Md,5.5,4.5,.3,.03),m=Lm(-Sd,Sd,4.5,3.5,.3,.028),_=(z,dt,St)=>(Ks+St)*(1-Math.abs(z/(Il+dt))**yu)**(1/yu),y=[];Hi.forEach((z,dt)=>{let St=new Ee;St.name="ring"+dt;let At=Ir(),vt=Ir(),Ot=Ir(),ae=Ir(),Wt=[dt===0?1:.2,dt===0?.75:.3,dt===Hi.length-1?1:.26],jt=new Nt(g,r[dt===1||dt===3?1:0]);jt.position.y=z,St.add(jt),ae.add(qo(x,64),new fe().makeTranslation(0,z-4,0),Wt);for(let xt=0;xt<16;xt++){let st=(xt+.5)/16*Math.PI*2;ye(vt,st,z-4,0,0,(Js+Cr)/2,38,8.6,34),ye(At,st,z-4,0,0,(Js+Cr)/2,34,9,30,Wt)}for(let xt=0;xt<8;xt++){let st=xt/8*Math.PI*2,Tt=xt%2===0,kt=Dr(st,z),[It,ue]=Tt?p:m;At.add(It.clone(),kt),vt.add(ue.clone(),kt);let Qt=Tt?5.5:4.5,ve=Tt?4.5:3.5,L=Al+Qt,B=wi-3,w=gi+3,q=w-B,V=(B+w)/2;ye(At,st,z,0,0,V,22,9,q,Wt),ye(vt,st,z,0,0,V,12,9.8,q-16),ye(ae,st,z,0,0,V,9,10.2,q-18,Wt);for(let W=B+16;W<w-10;W+=13)ye(At,st,z,0,0,W,9,10.6,2.2,Wt);ye(At,st,z,0,0,B+6,28,15,12,Wt),ye(At,st,z,0,0,w-6,28,15,12,Wt);for(let W of[1,-1]){let U=Ks+ve;Tt?(ye(vt,st,z,0,W*(U-2),Ri-1,44,4.2,30),ye(At,st,z,0,W*(U-1.3),Ri-1,38,4.2,25),ye(vt,st,z,0,W*(U-.9),Ri-1,24,4.2,3)):(ye(vt,st,z,0,W*(U-2),Ri-1,22,4.2,22),ye(At,st,z,0,W*(U-1.2),Ri-1,14,4.2,14))}if(Tt){for(let W of[-36,36])ye(vt,st,z,W,0,L-.6,8,18,2),ye(At,st,z,W,0,L-.2,4.5,13,2);if(dt===0)ye(vt,st,z,0,0,L-.4,34,17,2),ye(Ot,st,z,0,0,L,27,11,2);else if(dt===5){ye(vt,st,z,0,0,L-.4,34,19,2);for(let W=-6;W<=6;W+=3)ye(At,st,z,0,W,L,28,1.2,2)}else m2.includes(dt)?(M2(At,vt,ae,Ot,st,z),E2(At,vt,Ot,st,z)):(ye(vt,st,z,0,0,L-.4,36,24,2),ye(At,st,z,0,0,L,29,18,2.4),ye(vt,st,z,0,0,L+.4,20,10,2.4))}else if(ye(vt,st,z,0,0,L-.4,17,14,2),ye(Ot,st,z,0,0,L,12,9,2),dt<Hi.length-1){let W=-_(gi+8-Ri,Qt,ve)+3,U=-Bm+_(gi+8-Ri,0,0)-3,lt=W-U,$=(W+U)/2;ye(At,st,z,0,$,gi+8,13,lt,11,[.6,.8,.6]);for(let J of[-3.5,3.5])ye(vt,st,z,J,$,gi+8,1.6,lt,11.6);for(let J=.25;J<1;J+=.25)ye(ae,st,z,0,U+lt*J,gi+8,22,2.5,12)}}d(St,At,a,90),d(St,vt,l),d(St,ae,c);let te=d(St,Ot,h);te&&f.push(te),i.add(St),y.push(St)});let M=Ir(),S=Ir(),b=Ir(),v=Hi[0],E=Hi[Hi.length-1],P=new ge(24,24,v-E,32,1,!0);P.translate(0,(v+E)/2,0),M.add(P);for(let z=0;z<4;z++)ye(S,z/4*Math.PI*2+Math.PI/4,(v+E)/2,0,0,24,6,v-E,3);let N=z=>[[0,z-ln],[60,z-ln],[70,z-ln+3],[76,z-ln+9],[wi,z-ln+16],[wi,z+ln-16],[76,z+ln-9],[70,z+ln-3],[60,z+ln],[0,z+ln]];for(let z=1;z<Hi.length;z++){let dt=z===Hi.length-1;M.add(qo(gu(N(Hi[z])),48),null,St=>St>.97?.3:St<-.97?dt?1:.4:Math.abs(St)<.1?.38:.95)}M.add(qo(gu([...N(v).slice(0,5),[wi,v+26],[74,v+34],[64,v+40],[60,v+41],[56,v+47],[44,v+56],[36,v+59],[30,v+60],[24,v+62],[14,v+64],[12,v+80],[8,v+82],[0,v+82]]),56));let I=(z,dt,St=.9)=>{let At=new Jn(z,St,4,72);At.rotateX(Math.PI/2),At.translate(0,dt,0),S.add(At)};Hi.forEach((z,dt)=>{I(wi,z-ln+16,1.1),dt>0&&I(wi,z+ln-16,1.1);for(let St=0;St<8;St++){let At=(St+.5)/8*Math.PI*2;for(let vt of dt===0?[-24,16]:[-24,24])ye(S,At,z+vt,0,0,(vt>0,69),18,6,10);dt===0&&(ye(S,At,z+14,0,0,wi,24,14,2),ye(b,At,z+14,0,0,wi+.4,18,9,2))}});let k=new ge(1.5,2.6,50,8);k.translate(0,v+107,0),M.add(k);let K=new en(2.8,10,8);K.translate(0,v+133,0),M.add(K);for(let z of[-20,20]){let dt=new ge(1.1,1.7,44,6);dt.translate(z,v+82,0),M.add(dt);let St=new ge(3.4,4,4,8);St.translate(z,v+61,0),M.add(St)}for(let z=0;z<4;z++)ye(S,z/4*Math.PI*2,v+50,0,0,50,16,6,7);for(let[z,dt]of[[64,40.5],[56,47],[44,56],[36,59],[24,62],[14,64]])I(z,v+dt);M.add(qo(gu([[0,E-100],[24,E-100],[32,E-96],[44,E-88],[56,E-76],[58,E-74],[58,E-46],[62,E-44],[70,E-42],[72,E-36],[64,E-ln],[0,E-ln]]),56));let F=new ge(59.5,59.5,24,48,1,!0);F.translate(0,E-60,0);let H=new Nt(F,u);i.add(H),f.push(H);for(let z=0;z<12;z++){let dt=(z+.5)/12*Math.PI*2;ye(M,dt,E-60,0,0,60,11,30,6),ye(S,dt,E-60,0,0,60.4,13.5,28,4.6)}I(59,E-73,1.6),I(59,E-47,1.6),I(71,E-39,1.4);for(let[z,dt]of[[56,-76],[44,-88],[32,-96]])I(z,E+dt);let nt=new ge(14,14,2,24);nt.translate(0,E-100.5,0),M.add(nt),I(14,E-101.5,1.2),I(6,E-101.5,1);for(let z=0;z<8;z++)ye(S,z/8*Math.PI*2+Math.PI/8,E-92,0,0,38,7,3,10);d(i,M,a,90),d(i,S,l);let j=d(i,b,h);j&&f.push(j);let pt=[],Q=(z,dt)=>pt.push({min:new R(...z),max:new R(...dt)}),gt=(z,dt,St,At,vt,Ot)=>{let ae=1/0,Wt=-1/0,jt=1/0,te=-1/0;for(let xt=0;xt<=4;xt++){let st=z+(dt-z)*xt/4;for(let Tt of[St,At]){let kt=Math.sin(st)*Tt,It=Math.cos(st)*Tt;ae=Math.min(ae,kt),Wt=Math.max(Wt,kt),jt=Math.min(jt,It),te=Math.max(te,It)}}Q([ae,vt,jt],[Wt,Ot,te])},mt=Math.PI*2;for(let z of Hi){for(let dt=0;dt<32;dt++)gt(dt/32*mt,(dt+1)/32*mt,gi,Al,z-Ks,z+Ks);for(let dt=0;dt<8;dt++){let St=dt/8*mt,At=dt%2?Sd:Md,vt=dt%2?4.5:5.5,Ot=dt%2?2:1;for(let ae=0;ae<3;ae++)for(let Wt=0;Wt<Ot;Wt++){let jt=gi-vt+(Al-gi+2*vt)*Wt/Ot,te=gi-vt+(Al-gi+2*vt)*(Wt+1)/Ot;gt(St-At+2*At*ae/3,St-At+2*At*(ae+1)/3,jt,te,z-Ks-vt+1,z+Ks+vt-1)}for(let ae=0;ae<3;ae++){let Wt=wi+(gi-wi)*ae/3,jt=wi+(gi-wi)*(ae+1)/3,te=12/((Wt+jt)/2);gt(St-te,St+te,Wt,jt,z-6,z+6)}}for(let dt=0;dt<16;dt++)gt(dt/16*mt,(dt+1)/16*mt,Js,Cr,z-9,z+1);Q([-72,z-ln,-32],[72,z+ln,32]),Q([-32,z-ln,-72],[32,z+ln,72]),Q([-56,z-ln,-56],[56,z+ln,56])}Q([-22,E,-22],[22,v,22]),Q([-60,v+ln,-60],[60,v+47,60]),Q([-36,v+47,-36],[36,v+64,36]),Q([-10,v+64,-10],[10,v+82,10]),Q([-58,E-76,-58],[58,E-ln,58]),Q([-34,E-100,-34],[34,E-76,34]);let Ht=0,Yt=new R;return i.updateMatrixWorld(!0),i.traverse(z=>{if(!z.isMesh)return;let dt=z.geometry.attributes.position;for(let St=0;St<dt.count;St++)Yt.fromBufferAttribute(dt,St).applyMatrix4(z.matrixWorld),Ht=Math.max(Ht,Yt.lengthSq())}),i.userData.rotors=y,i.userData.colliders=pt,i.userData.hangar={min:new R,max:new R},i.userData.radius=Math.ceil(Math.sqrt(Ht))+2,i.userData.lights=f,i}var _u=class{constructor(t,e=4e3){this.max=e,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.base=new Float32Array(e*3),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.next=0;let n=new me;n.setAttribute("position",new Fe(this.pos,3)),n.setAttribute("color",new Fe(this.col,3)),this.geo=n;let s=new ur({size:2.2,map:Go(),vertexColors:!0,transparent:!0,blending:mn,depthWrite:!1,sizeAttenuation:!0});this.points=new vo(n,s),this.points.frustumCulled=!1,t.add(this.points);for(let r=0;r<e;r++)this.pos[r*3+1]=-1e6;this.flashes=[],this.scene=t,this.ringGeo=new Ei(.85,1,40)}emit(t,e,n,s){let r=this.next;this.next=(this.next+1)%this.max,this.pos[r*3]=t.x,this.pos[r*3+1]=t.y,this.pos[r*3+2]=t.z,this.vel[r*3]=e.x,this.vel[r*3+1]=e.y,this.vel[r*3+2]=e.z,this.base[r*3]=n.r,this.base[r*3+1]=n.g,this.base[r*3+2]=n.b,this.life[r]=s,this.maxLife[r]=s}explosion(t,e=1,n="fire"){let s=Math.floor(60*e+20),r=new le,o=new R;for(let a=0;a<s;a++)o.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize(),o.multiplyScalar((10+Math.random()*40)*Math.sqrt(e)),n==="fire"?r.setHSL(.03+Math.random()*.1,1,.5+Math.random()*.3):n==="blue"?r.setHSL(.55+Math.random()*.05,1,.6):r.setHSL(0,0,.8),this.emit(t,o,r,.6+Math.random()*.9*Math.sqrt(e));for(let a=0;a<s/2;a++)o.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize(),o.multiplyScalar((50+Math.random()*80)*Math.sqrt(e)),r.setRGB(1,.9,.6),this.emit(t,o,r,.3+Math.random()*.4);this.flash(t,e)}sparks(t,e=16764006,n=10){let s=new le(e),r=new R;for(let o=0;o<n;o++)r.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize().multiplyScalar(20+Math.random()*40),this.emit(t,r,s,.2+Math.random()*.3)}trail(t,e,n=.5){Gm.set(e),Vm.set((Math.random()-.5)*2,(Math.random()-.5)*2,(Math.random()-.5)*2),this.emit(t,Vm,Gm,n)}flash(t,e){let n=new zs(new ms({map:Go(),color:16765072,blending:mn,depthWrite:!1,transparent:!0}));n.position.copy(t),n.scale.setScalar(10*e),this.scene.add(n);let s=new Nt(this.ringGeo,new qe({color:16756848,transparent:!0,blending:mn,depthWrite:!1,side:Qe}));s.position.copy(t),s.lookAt(t.x+Math.random()-.5,t.y+1,t.z+Math.random()-.5),this.scene.add(s),this.flashes.push({s:n,ring:s,t:0,dur:.5+e*.25,size:e})}update(t){for(let e=0;e<this.max;e++){if(this.life[e]<=0)continue;this.life[e]-=t;let n=e*3;if(this.life[e]<=0){this.pos[n+1]=-1e6,this.col[n]=this.col[n+1]=this.col[n+2]=0;continue}let s=1-1.2*t;this.vel[n]*=s,this.vel[n+1]*=s,this.vel[n+2]*=s,this.pos[n]+=this.vel[n]*t,this.pos[n+1]+=this.vel[n+1]*t,this.pos[n+2]+=this.vel[n+2]*t;let r=this.life[e]/this.maxLife[e];this.col[n]=this.base[n]*r,this.col[n+1]=this.base[n+1]*r,this.col[n+2]=this.base[n+2]*r}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0;for(let e=this.flashes.length-1;e>=0;e--){let n=this.flashes[e];n.t+=t;let s=n.t/n.dur;if(s>=1){this.scene.remove(n.s),this.scene.remove(n.ring),n.s.material.dispose(),n.ring.material.dispose(),this.flashes.splice(e,1);continue}n.s.material.opacity=1-s,n.s.scale.setScalar(10*n.size*(1+s)),n.ring.scale.setScalar(4+s*30*n.size),n.ring.material.opacity=(1-s)*.8}}},Gm=new le,Vm=new R,Nr=class{constructor(t,e,n=300){this.items=[];let s=new ge(.18,.18,7,5);s.rotateX(Math.PI/2);let r=new ge(.07,.07,6,4);r.rotateX(Math.PI/2);let o=new qe({color:e,transparent:!0,blending:mn,depthWrite:!1}),a=new qe({color:16777215});for(let l=0;l<n;l++){let c=new Nt(s,o);c.add(new Nt(r,a)),c.visible=!1,t.add(c),this.items.push({mesh:c,vel:new R,prev:new R,life:0,damage:0,active:!1,owner:null})}this.next=0}fire(t,e,n,s,r,o,a){let l=this.items[this.next];return this.next=(this.next+1)%this.items.length,l.active=!0,l.life=s,l.damage=r,l.owner=o,l.vel.copy(e).multiplyScalar(n),a&&l.vel.add(a),l.mesh.position.copy(t),l.prev.copy(t),l.mesh.visible=!0,Wm.setFromUnitVectors(T2,e),l.mesh.quaternion.copy(Wm),l}kill(t){t.active=!1,t.mesh.visible=!1}update(t){for(let e of this.items)if(e.active){if(e.life-=t,e.life<=0){this.kill(e);continue}e.prev.copy(e.mesh.position),e.mesh.position.addScaledVector(e.vel,t)}}clear(){for(let t of this.items)this.kill(t)}},Wm=new Ke,T2=new R(0,0,-1),w2=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 p = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * p;
  }
`,R2=`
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
`;function Cd(i,t,e,n,s){let r=new Float32Array(i*3),o=new Float32Array(i*3),a=new le,l=new R,c=new R(.25,1,.35).normalize();for(let f=0;f<i;f++){do l.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1);while(l.lengthSq()>1||l.lengthSq()<.01);l.normalize(),Math.random()<.45&&l.addScaledVector(c,-l.dot(c)*.85).normalize(),l.multiplyScalar(t),r.set([l.x,l.y,l.z],f*3);let d=Math.random();a.setHSL(d<.6?.6:d<.85?.1:0,.25+Math.random()*.45,.65+Math.random()*.3);let g=n+Math.random()*(s-n);o.set([a.r*g,a.g*g,a.b*g],f*3)}let h=new me;h.setAttribute("position",new Fe(r,3)),h.setAttribute("color",new Fe(o,3));let u=new vo(h,new ur({size:e,sizeAttenuation:!1,vertexColors:!0,depthWrite:!1,fog:!1,map:Go(),transparent:!0,blending:mn}));return u.renderOrder=-9,u}var vu=new R(5e3,2400,-4e3);function qm(i){let t=new Ee,e=new Nt(new en(9500,48,32),new an({vertexShader:w2,fragmentShader:R2,side:Mn,depthWrite:!1,fog:!1}));e.renderOrder=-10,t.add(e),t.add(Cd(9e3,9e3,2.2,.25,.7)),t.add(Cd(2200,9e3,3.6,.5,1)),t.add(Cd(160,9e3,7.5,.8,1.4));let n=Xm(16773328,1400);n.position.copy(vu),t.add(n);let s=Xm(16777215,380);s.position.copy(n.position),t.add(s),i.add(t);let r=new Ya(10139880,3153960,.7);i.add(r);let o=new To(16773853,2.3);o.position.copy(vu),i.add(o);let a=new To(7312592,.75);a.position.set(0,-1,0),i.add(a);let l=new Ja(3158080,.4);return i.add(l),t}function Xm(i,t){let e=new zs(new ms({map:Go(),color:i,transparent:!0,blending:mn,depthWrite:!1,fog:!1}));return e.scale.setScalar(t),e}var Mu=class{constructor(t,e=700,n=220){this.count=e,this.range=n,this.pts=new Float32Array(e*3),this.pos=new Float32Array(e*6),this.col=new Float32Array(e*6);let s=new me;s.setAttribute("position",new Fe(this.pos,3)),s.setAttribute("color",new Fe(this.col,3)),this.geo=s,this.mat=new _o({vertexColors:!0,transparent:!0,opacity:0,blending:mn,depthWrite:!1}),this.lines=new La(s,this.mat),this.lines.frustumCulled=!1,t.add(this.lines),this.initialized=!1}respawn(t,e,n,s){let r=this.range,o,a,l;do o=Math.random()*2-1,a=Math.random()*2-1,l=Math.random()*2-1;while(o*o+a*a+l*l>1);let c=A2.set(o*r,a*r,l*r).add(e);s&&c.addScaledVector(n,r*(.6+Math.random()*.5)),this.pts[t*3]=c.x,this.pts[t*3+1]=c.y,this.pts[t*3+2]=c.z}update(t,e,n){let s=C2.copy(e).normalize(),r=e.length();if(!this.initialized){for(let c=0;c<this.count;c++)this.respawn(c,t,s,!1);this.initialized=!0}let o=this.range*this.range,a=.02+r*(.012+n*.09),l=Math.min(1,r/150)*.1+n*.9;this.mat.opacity=l,this.lines.visible=l>.01;for(let c=0;c<this.count;c++){let h=c*3,u=this.pts[h]-t.x,f=this.pts[h+1]-t.y,d=this.pts[h+2]-t.z;u*u+f*f+d*d>o&&this.respawn(c,t,s,r>1);let g=this.pts[h],x=this.pts[h+1],p=this.pts[h+2],m=c*6;this.pos[m]=g,this.pos[m+1]=x,this.pos[m+2]=p,this.pos[m+3]=g-e.x*a,this.pos[m+4]=x-e.y*a,this.pos[m+5]=p-e.z*a;let _=.5+c*37%50/100;this.col[m]=.75*_,this.col[m+1]=.85*_,this.col[m+2]=1*_,this.col[m+3]=0,this.col[m+4]=0,this.col[m+5]=0}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0}hide(){this.lines.visible=!1}},A2=new R,C2=new R,Ym={uniforms:{tDiffuse:{value:null},strength:{value:0},center:{value:new bt(.5,.5)}},vertexShader:`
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
  `};var Su={hull:"#e8eaec",hull2:"#cfd4d9",panel:"rgba(70,78,88,0.55)",panelLight:"rgba(255,255,255,0.55)",nose:"#6a7179",noseDark:"#4a5058",accent:"#ec8a2e",blue:"#5f87a3",blueDark:"#4b6d86",dark:"#41464d",darker:"#272b30",metal:"#9097a0",edge:"#aab1b9",engRear:"#555b63",lip:"#8fb6d6",glowCol:"#7cc8f0",glowEm:"#1d6fb8",flame:5618687,glass:1979728,glassEm:397338,frame:9344413,seatLight:"#ffb040"},jm={leader:Su,wing:{...Su,accent:"#d8402a"},grau:{...Su,hull:"#e1e4e7",hull2:"#ccd1d6",nose:"#c3c8cd",noseDark:"#9ba2a9",accent:"#8ea6be",blue:"#93a9c0",blueDark:"#7a91a9",engRear:"#80878f",lip:"#a9b8c6"},enemy:{...Su,hull:"#5c6169",hull2:"#4c5158",panel:"rgba(20,22,26,0.6)",panelLight:"rgba(255,255,255,0.12)",nose:"#2c2f35",noseDark:"#1f2226",accent:"#d02a2a",blue:"#8a2a30",blueDark:"#6a2025",dark:"#24272c",darker:"#16181b",metal:"#4f545c",edge:"#454a52",engRear:"#33373d",lip:"#a04040",glowCol:"#ffb0a0",glowEm:"#ff5a40",flame:16726562,glass:3804172,glassEm:3147270,frame:4869975,seatLight:"#ff4030"}},I2=.32,Zm=.015,$m={x:.8,y:.12},Ud=.45,ri={x:1.58,y:.55},ss={x:6,y:.22},P2=-2.47,Jo=5.88,tg={upper:{le:[[0,1.45],[Jo,2.22]],te:[[0,4.95],[Jo,3.36]]},lower:{le:[[0,1.43],[2.3,1.43],[Jo,1.02]],te:[[0,4.9],[Jo,3.32]]}},Qs=(i,t)=>{let e=0;for(;e<i.length-2&&t>i[e+1][0];)e++;let[n,s]=i[e],[r,o]=i[e+1];return s+(o-s)*(t-n)/(r-n)},eg=i=>.19-.05*i/Jo,ng=-.105,L2=.48,D2=i=>ng+2*eg(i),ig=i=>[[1.45,Qs(i.le,1.45)+.1,Qs(i.te,1.45)-.08,.6],[3.05,Qs(i.le,3.05)+.2,Qs(i.te,3.05)-.06,D2(3.05)+.03]],Yo=[[-6.62,.24,0,.03,.11,.07,.2,.05,.14,-.05,.04,.075],[-6.42,.37,0,.05,.18,.16,.33,.11,.23,-.15,.06,.165],[-5.7,.54,0,.07,.26,.3,.47,.2,.33,-.31,.08,.3],[-4.75,.68,0,.09,.32,.44,.6,.29,.41,-.46,.1,.44],[-3.5,.79,0,.1,.37,.56,.69,.37,.46,-.53,.12,.56],[-2.2,.87,0,.11,.46,.7,.77,.45,.54,-.58,.15,.7],[-1.26,.91,0,.12,.6,.735,.83,.5,.57,-.62,.3,.735],[-1.18,.915,0,.12,.6,.735,.835,.5,.57,-.625,.5,.46],[.4,.98,0,.14,.6,.76,.9,.52,.62,-.72,.5,.46],[.48,.99,0,.15,.55,.86,.91,.53,.62,-.73,.3,.88],[1.25,1.12,0,.2,.58,1.02,1.02,.62,.68,-.98,.42,1.1],[4.45,1.12,0,.2,.58,1,1.02,.6,.68,-.96,.42,1.08],[5.05,.95,0,.16,.5,.84,.86,.52,.56,-.8,.36,.9]],Is=(i,t)=>{for(let e=0;e<Yo.length-1;e++){let n=Yo[e],s=Yo[e+1];if(i<=s[0]){let r=Math.max(0,(i-n[0])/(s[0]-n[0]));return n[t]+(s[t]-n[t])*r}}return Yo[Yo.length-1][t]},Id=[{z:-2.05,b:.3,by:.715,s:[.2,.76],t:[.07,.775]},{z:-1.25,b:.615,by:.73,s:[.53,.97],t:[.29,1.08]},{z:-.3,b:.64,by:.735,s:[.56,1.03],t:[.35,1.15]},{z:.62,b:.61,by:.76,s:[.53,1.01],t:[.33,1.12]},{z:.92,b:.48,by:.88,s:[.42,.98],t:[.25,1.03]}],sg=[[1.36,.5,"intake"],[1.2,.61,"lip"],[1.18,.65,"lip2"],[1.27,.66,"band"],[1.9,.66,"white"],[3.4,.65,"white2"],[3.58,.53,"step"],[3.6,.5,"rear"],[5.16,.5,"blue"],[5.32,.5,null]],rg=[[5.3,.46,"collar"],[5.3,.585,"nozzle"],[5.9,.55,"rim"],[5.9,.43,"inner"],[5.8,.42,null]],og=[[-1.97,0,"metal"],[-1.97,.042,"metal"],[.3,.046,"dark"],[.3,.082,"collar"],[.52,.082,"dark"],[.52,.066,"dark"],[.95,.066,"glow"],[1.7,.066,"dark"],[1.7,.125,"cone"],[1.84,.21,"rib"],[2.12,.21,"white2"],[2.18,.26,"white"],[3.32,.26,"white2"],[3.4,.22,"white"],[3.95,.22,"ring"],[4,.245,"white"],[4.1,.245,"cap"],[4.34,.19,"dark"],[4.36,0,null]],ag=i=>{let t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+Math.hypot(i[e][0]-i[e-1][0],i[e][1]-i[e-1][1]));return t.map(e=>e/t[t.length-1])},lg={W:2048,H:1536,S:160},Fd=["hull","hull2","dark","darker","metal","nose","edge","blue"],Pd=i=>[916+Fd.indexOf(i)*40,1166],Fr={W:2048,H:1536,SW:94},Zo=.98,$o={upper:{out:4,in:388},lower:{out:772,in:1156}},Jm=(i,t,e)=>[16+t*Fr.SW,i+(e-Zo)*Fr.SW],cg={x:760,y:0,w:400,h:1024},hg={x:1170,y:0,w:108,h:400},ug={x:1290,y:0,w:256,h:1024},fg={cx:1720,cy:140,r:120},dg={cx:1720,cy:410,r:120},Ai={x:1580,y:700,S:120},Bd=["hull","hull2","dark","darker","metal","edge"],Ld=i=>[1616+Bd.indexOf(i)*40,620],Dt=(i,t,e,n,s,r)=>{i.fillStyle=t,i.fillRect(e,n,s,r)},_n=(i,t,e)=>{i.fillStyle=t,i.beginPath(),e.forEach(([n,s],r)=>r?i.lineTo(n,s):i.moveTo(n,s)),i.closePath(),i.fill()},oe=(i,t,e,n,s=!1)=>{i.strokeStyle=t,i.lineWidth=e,i.beginPath(),n.forEach(([r,o],a)=>a?i.lineTo(r,o):i.moveTo(r,o)),s&&i.closePath(),i.stroke()},xi=(i,t,e,n,s,r,o)=>{i.strokeStyle=t,i.lineWidth=e,i.strokeRect(n,s,r,o)},Ur=(i,t,e,n,s,r=0)=>{i.beginPath(),i.arc(e,n,s,0,Math.PI*2),r?(i.strokeStyle=t,i.lineWidth=r,i.stroke()):(i.fillStyle=t,i.fill())},ki=(i,t,e,n=0)=>Array.from({length:6},(s,r)=>[i+e*Math.cos(n+r*Math.PI/3),t+e*Math.sin(n+r*Math.PI/3)]);function Ko(i,t,e,n,s,r,o,a){for(let l=0;l<o;l++){i.fillStyle=t()<.5?"rgba(0,0,0,0.035)":"rgba(255,255,255,0.05)";let c=a*(.3+t()),h=a*(.2+t()*.6);i.fillRect(e+t()*s,n+t()*r,c,h)}}function Od(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function zd(i,t=!0){let e=new Dn(i);return t&&(e.colorSpace=Ge),e.anisotropy=8,e}function N2(i){let{W:t,H:e,S:n}=lg,s=Od(t,e),r=s.getContext("2d"),o=gn(11);Dt(r,i.hull,0,0,t,e),Fd.forEach(x=>Dt(r,i[x],900+Fd.indexOf(x)*40,1150,32,32));let a=.013,l="rgba(52,58,66,0.75)",c=(x,p,m)=>r.setTransform(n,0,0,m?-n:n,x,p),h=(x,p,m,_)=>{r.save(),r.beginPath(),r.rect(x,p,m,_),r.clip()},u=(x,p,m=40)=>Array.from({length:m+1},(_,y)=>x+(p-x)*y/m),f=(x,p,m,_,y=l,M=.016)=>oe(r,y,M,u(m,_).map(S=>[S,p*Is(S,x)]));h(0,0,t,384),c(6.7*n,192,!1),Ko(r,o,-6.7,-1.2,11.8,2.4,320,.25),Dt(r,i.hull2,-4.7,-.2,2.45,.4);for(let x of[1,-1]){oe(r,i.panel,a,[[-4.7,x*.2],[-2.25,x*.2]]),oe(r,i.panel,a,[[-4.7,x*.36],[-2.25,x*.5],[-1.3,x*.62]]),_n(r,i.blue,u(-3.9,-1.35,12).map(m=>[m,x*(Is(m,4)-.02)]).concat(u(-1.35,-3.9,12).map(m=>[m,x*(Is(m,4)-.13)])));let p=(m,_)=>x*(Is(m,4)+(Is(m,6)-Is(m,4))*_);_n(r,i.blue,u(-4.5,-2.4,12).map(m=>[m,p(m,.22)]).concat(u(-2.4,-4.5,12).map(m=>[m,p(m,.62)]))),oe(r,i.blueDark,a,u(-4.5,-2.4,12).map(m=>[m,p(m,.62)]));for(let[m,_]of[[.55,.65],[1.25,1.2],[2.5,1],[3.55,.88]])xi(r,i.panel,a,m,x*.6,_,x*.4);Dt(r,i.accent,1.45,x*.66,.42,x*.1),Dt(r,i.panel,2.7,x*.7,.3,x*.07),Dt(r,i.hull2,4.45,x*.58,.6,x*.5),f(4,x,-4.9,5.05),f(6,x,-4.9,5.05)}for(let x of[-3.6,-2.9])oe(r,i.panel,a,[[x,-.36],[x,.36]]);_n(r,i.nose,[[-6.8,-1.2],[-4.92,-1.2],[-4.74,-.42],[-4.74,.42],[-4.92,1.2],[-6.8,1.2]]),oe(r,i.noseDark,.03,[[-4.92,-1.2],[-4.74,-.42],[-4.74,.42],[-4.92,1.2]]);for(let x of[1,-1])oe(r,i.noseDark,a,[[-4.76,x*.3],[-6.6,x*.1]]);Dt(r,i.noseDark,-5.95,-.15,.78,.3),Dt(r,"#7d858e",-5.88,-.09,.62,.18),Dt(r,i.noseDark,-5.8,-.05,.22,.1),Dt(r,i.accent,-4.5,-.16,.46,.32),xi(r,"rgba(120,60,10,0.5)",a,-4.5,-.16,.46,.32),Dt(r,i.blue,-2.45,-.11,.3,.22),Dt(r,i.panel,-3.3,-.04,.12,.08),Dt(r,i.darker,-1.25,-.6,1.75,1.2),Dt(r,"#3a3f46",-.2,-.22,.6,.44),Dt(r,"#4a5058",-.15,-.16,.45,.32),Dt(r,"#30343a",.3,-.18,.12,.36),Dt(r,"#2f3338",-1.18,-.46,.3,.92);for(let x=0;x<9;x++)Dt(r,x%3?i.seatLight:"#60c0ff",-1.12+x%3*.08,-.38+Math.floor(x/3)*.3,.05,.1);for(let x of[1,-1]){Dt(r,"#30343a",-.85,x*.3,.85,x*.17);for(let p=0;p<5;p++)Dt(r,p%2?i.seatLight:"#d0d8e0",-.8+p*.16,x*.36,.06,x*.05)}Dt(r,i.metal,.5,-.6,4.6,1.2),Dt(r,i.dark,.62,-.4,4.4,.8),xi(r,i.darker,.02,.62,-.4,4.4,.8);for(let x of[1,-1]){oe(r,"#7a828b",.03,[[.7,x*.33],[4.95,x*.33]]);for(let p of[1.75,3,3.6,4.15])Dt(r,i.darker,p,x*.08,.3,x*.18);for(let p=0;p<6;p++)Dt(r,"#5a6068",.64+p*.075,x*.12,.045,x*.16)}Dt(r,"#5a6068",3.2,-.14,.5,.28);for(let x=0;x<4;x++)Dt(r,i.darker,3.95+x*.24,-.22,.15,.44);oe(r,i.darker,.02,[[.7,0],[1.3,0]]),oe(r,i.darker,.02,[[3.1,0],[3.8,0]]),oe(r,i.panel,a,[[4.45,-1.2],[4.45,1.2]]),r.restore(),h(0,384,t,384),r.setTransform(1,0,0,1,0,0),Dt(r,i.hull2,0,384,t,384),c(6.7*n,576,!1),Ko(r,o,-6.7,-1.2,11.8,2.4,320,.25),Dt(r,i.hull,-4.6,-.27,9.6,.54),_n(r,i.nose,[[-6.8,-1.2],[-4.92,-1.2],[-4.72,-.4],[-4.72,.4],[-4.92,1.2],[-6.8,1.2]]),oe(r,i.noseDark,.03,[[-4.92,-1.2],[-4.72,-.4],[-4.72,.4],[-4.92,1.2]]);for(let x of[1,-1])oe(r,i.noseDark,a,[[-4.74,x*.3],[-6.6,x*.1]]);Dt(r,i.noseDark,-5.6,-.05,.4,.1);for(let x of[1,-1])oe(r,i.panel,a,[[-4.6,x*.27],[5,x*.27]]),Dt(r,i.darker,-3.7,x*.4,3.4,x*.06),oe(r,i.panelLight,.01,[[-3.7,x*.39],[-.3,x*.39]]),r.fillStyle=i.dark,r.beginPath(),r.roundRect(4.4,x>0?.08:-.3,.45,.22,.06),r.fill(),r.strokeStyle=i.panel,r.lineWidth=a,r.beginPath(),r.roundRect(1.9,x>0?.05:-.3,1.4,.25,.08),r.stroke(),xi(r,i.panel,a,.55,x*.3,1.2,x*.32),Dt(r,i.panel,2.3,x*.5,.3,x*.06),f(8,x,-4.6,5.05);for(let x of[-3,-1,.5,1.6,3.5,4.4])oe(r,i.panel,a,[[x,-.62],[x,.62]]);xi(r,i.panel,a,-3.7,-.13,1.1,.26),xi(r,i.panel,a,-3.62,-.08,.94,.16),xi(r,i.panel,a,-1.7,-.1,.35,.2),oe(r,i.panel,a,[[1.6,0],[4.4,0]]),Dt(r,i.darker,-2.25,-.09,.42,.18),Dt(r,i.dark,-1.75,-.08,.22,.16),r.restore(),h(0,768,t,352),c(6.7*n,768+1.2*n,!0),Dt(r,i.hull2,-6.75,-.12,12,-.9),Ko(r,o,-6.7,-1,11.8,2.2,260,.25),_n(r,i.nose,[[-6.8,1.2],[-5,1.2],[-5,.42],[-4.58,-.55],[-4.52,-1],[-6.8,-1]]),oe(r,i.noseDark,.025,[[-5,.42],[-4.58,-.55]]),oe(r,i.noseDark,a,[[-6.6,0],[-4.8,0]]),Dt(r,i.noseDark,-5.6,-.2,.35,.06);let d=x=>Is(x,7);_n(r,i.accent,[[-4.98,d(-4.98)-.03],[-3.9,d(-3.9)-.03],[-3.9,d(-3.9)-.09],[-4.98,d(-4.98)-.09]]),Dt(r,i.blue,-4.88,0,.78,.2),Dt(r,i.blue,-3.4,.02,1.9,.24),Dt(r,i.blueDark,-3.4,.23,1.9,.03),Dt(r,i.accent,-4.55,-.14,.42,-.06),Dt(r,i.accent,-.22,.05,.5,.38),Dt(r,i.accent,-.22,-.08,.5,-.18),Dt(r,i.accent,.62,d(.62)-.12,.3,.08),oe(r,i.panel,a,[[-4.6,.28],[-1.3,.46]]),xi(r,i.panel,a,-1.3,.18,.95,.24),Dt(r,i.panel,-1,.26,.1,.05),Dt(r,i.panel,-.85,.26,.1,.05),r.fillStyle=i.darker,r.beginPath(),r.roundRect(-3.4,-.35,1.85,.12,.06),r.fill(),Ur(r,"#6a7079",-1.82,-.29,.04),Ur(r,"#6a7079",-1.7,-.29,.04);for(let x of[-3.6,-1.45,-.28,.48,1.2])oe(r,i.panel,a,[[x,-1],[x,1.2]]);oe(r,i.panel,a,[[-4.8,0],[5.05,0]]),oe(r,i.panel,a,[[-4.8,-.12],[5.05,-.12]]),Dt(r,i.edge,1.2,-.66,3.85,1.32),Dt(r,i.metal,1.3,-.42,3.65,.84);for(let x=0;x<9;x++)Dt(r,i.dark,1.45+x*.39,-.3,.22,.6);oe(r,i.darker,.02,[[1.2,.62],[5.05,.62]]),oe(r,i.darker,.02,[[1.2,-.62],[5.05,-.62]]),Dt(r,"#7a828b",1.3,-.04,3.65,.08),Dt(r,i.hull2,4.45,-.9,.6,2.1);for(let x of[1,-1])oe(r,l,.016,u(-4.9,5.05).map(p=>[p,x*Is(p,3)]));oe(r,l,.016,u(-4.9,5.05).map(x=>[x,d(x)])),oe(r,i.darker,.02,[[-1.26,.735],[.48,.76]]),r.restore(),h(0,1136,384,352),c(192,1136+1.2*n,!0),Dt(r,i.noseDark,-1.2,-1,2.4,2.2),oe(r,i.darker,a,[[-.3,0],[.3,0]]),r.restore(),h(400,1136,384,352),c(592,1136+1.2*n,!0),Dt(r,i.edge,-1.2,-1,2.4,2.2),oe(r,l,.02,ki(0,.06,.86),!0);let g=.06;_n(r,i.dark,ki(0,g,.74));for(let x=0;x<72;x++){let p=x/72*Math.PI*2;oe(r,x%2?i.darker:"#5a6068",.018,[[Math.cos(p)*.38,g+Math.sin(p)*.38],[Math.cos(p)*.66,g+Math.sin(p)*.66]])}return oe(r,"#6a7079",.022,ki(0,g,.67),!0),_n(r,"#3a3f46",ki(0,g,.38)),oe(r,"#6a7079",.02,ki(0,g,.38),!0),_n(r,"#2c3035",ki(0,g,.26)),oe(r,"#5a6068",.015,ki(0,g,.26),!0),_n(r,i.darker,ki(0,g,.14)),Dt(r,i.edge,-.22,.7,.44,.12),Dt(r,i.dark,-.3,-.66,.6,.06),r.restore(),zd(s)}function U2(i){let{W:t,H:e,SW:n}=Fr,s=Od(t,e),r=Od(t,e),o=s.getContext("2d"),a=r.getContext("2d"),l=gn(23);Dt(o,i.hull,0,0,t,e),Dt(a,"#000",0,0,t,e),Bd.forEach(y=>Dt(o,i[y],1600+Bd.indexOf(y)*40,604,32,32));let c=.014,h="rgba(52,58,66,0.75)",u=6.1,f=y=>o.setTransform(Fr.SW,0,0,Fr.SW,16,y-Zo*Fr.SW),d=(y,M)=>{o.save(),o.beginPath(),o.rect(0,y-4,760,384),o.clip(),Dt(o,M,0,y-4,760,384)};for(let y of["upper","lower"]){let M=tg[y],S=H=>Qs(M.le,H),b=H=>Qs(M.te,H),E=ig(M)[0][1]+.32;d($o[y].out,i.hull),f($o[y].out),Ko(o,l,0,Zo,u,4,240,.25),Dt(o,i.hull2,0,Zo,1.45,4),_n(o,i.edge,[[0,S(0)-.05],[u,S(u)-.05],[u,S(u)+.2],[0,S(0)+.2]]),oe(o,i.panel,c,[[0,S(0)+.2],[u,S(u)+.2]]),_n(o,i.hull2,[[0,b(0)-.16],[u,b(u)-.16],[u,b(u)+.05],[0,b(0)+.05]]),oe(o,i.panel,c,[[0,b(0)-.16],[u,b(u)-.16]]);let P=b(2.2)-.86,N=b(3)-.1,I=E+.35;_n(o,i.dark,[[1.5,I+.5],[2.2,I],[3,I],[3,P-.06],[1.5,P-.06]]);for(let H=0;H<32;H++)for(let nt=0;nt<40;nt++){let j=1.53+H*.047,pt=I+.03+nt*.047;pt<P-.09&&pt>I+.03+Math.max(0,(2.2-j)*.72)&&Ur(o,i.darker,j,pt,.014)}oe(o,i.metal,.02,[[1.5,I+.5],[2.2,I],[3,I]]),Dt(o,i.hull,1.5,P,1.5,N-P),xi(o,i.panel,c,1.5,P,1.5,N-P);for(let H of[2.36,2.54,2.72])Dt(o,i.dark,H,P+.1,.09,N-P-.2);oe(o,h,.02,[[3.05,S(3.05)],[3.05,b(3.05)]]),oe(o,i.panel,c,[[2.53,E],[3.05,E+.06]]);for(let H of[3.85,5.15,5.72])oe(o,i.panel,c,[[H,S(H)+.2],[H,b(H)-.16]]);if(oe(o,i.panel,c,[[3.05,S(3.05)+1],[3.85,S(3.85)+1],[3.85,S(3.85)+1.25],[5.15,S(5.15)+1.1]]),oe(o,i.panel,c,[[3.4,S(3.4)+.2],[3.4,S(3.4)+.75]]),xi(o,i.panel,c,3.15,b(3.15)-.62,.4,.2),Dt(o,"rgba(0,0,0,0.05)",5.15,S(5.15)+.2,.57,b(5.15)-S(5.15)-.36),y==="upper"){let H=[[4.5,S(4.5)+.22],[5.08,S(5.08)+.22],[5.08,b(5.08)-.62],[3.7,b(3.7)-.7],[3.7,b(3.7)-.98],[4.5,b(4.5)-.92]];_n(o,i.blue,H),oe(o,i.blueDark,c,H,!0),oe(o,"rgba(255,255,255,0.8)",.02,[[4.62,S(4.62)+.78],[4.86,S(4.86)+.55]]),oe(o,"rgba(255,255,255,0.8)",.02,[[4.76,S(4.76)+.54],[4.86,S(4.86)+.55],[4.86,S(4.86)+.65]])}else{let H=[[3.15,S(3.15)+.24],[3.8,S(3.8)+.24],[3.8,S(3.8)+.72],[3.15,S(3.15)+.72]];_n(o,i.blue,H),oe(o,i.blueDark,c,H,!0),_n(o,i.blue,[[5.2,S(5.2)+.24],[5.62,S(5.62)+.24],[5.62,S(5.62)+1.25],[5.2,S(5.2)+1.25]]),oe(o,"rgba(255,255,255,0.8)",.02,[[4.55,S(4.55)+.75],[4.75,S(4.75)+.55]])}let k=(H,nt)=>_n(o,nt,[[H,b(H)-.62],[H+.14,b(H+.14)-.62],[H+.14,b(H+.14)-.02],[H,b(H)-.02]]);k(3.62,i.accent);for(let H of[3.9,4.18,4.46])k(H,i.blue);Dt(o,i.panel,3.25,S(3.25)+.45,.18,.06),Dt(o,i.accent,5.3,b(5.3)-.42,.22,.08),Dt(o,i.hull2,5.72,Zo,.4,4),oe(o,i.dark,.035,[[0,b(0)-.02],[u,b(u)-.02]]),o.restore(),d($o[y].in,i.hull2),Dt(o,"rgba(40,50,60,0.28)",0,$o[y].in-4,760,384),f($o[y].in),Ko(o,l,0,Zo,u,4,240,.25),_n(o,i.edge,[[0,S(0)-.05],[u,S(u)-.05],[u,S(u)+.2],[0,S(0)+.2]]);let K=H=>b(H)-S(H),F=[[3.15,S(3.15)+.36],[5.5,S(5.5)+.3],[5.5,b(5.5)-.22],[3.15,b(3.15)-.3]];_n(o,"rgba(40,46,54,0.16)",F),oe(o,h,.02,F,!0);for(let[H,nt,j,pt]of[[3.35,.2,.6,.42],[4.3,.18,.5,.36],[1.6,.2,.5,.5],[1.6,.55,.9,.5]]){let Q=S(H)+nt*K(H);Dt(o,i.dark,H,Q,j,pt),oe(o,i.metal,.02,[[H,Q],[H+j,Q]]),Dt(o,i.darker,H+.05,Q+.08,j-.1,.06)}for(let H of[3.5,3.95,4.4,4.85]){let nt=S(H)+.5*K(H);Dt(o,i.darker,H,nt,.13,Math.min(.85,b(H)-.45-nt))}Dt(o,i.accent,5.05,S(5.05)+.3,.1,.26),Dt(o,i.accent,3.9,b(3.9)-.25,.25,.08),oe(o,i.panel,c,[[1.3,S(1.3)+.2],[u,S(u)+.2]]);for(let H of[1.45,3.05,3.85,5.15,5.72])oe(o,i.panel,c,[[H,S(H)+.2],[H,b(H)]]);oe(o,i.dark,.035,[[0,b(0)-.02],[u,b(u)-.02]]),o.restore()}o.setTransform(1,0,0,1,0,0),o.save(),o.beginPath(),o.rect(Ai.x,Ai.y,220,90),o.clip(),o.setTransform(Ai.S,0,0,-Ai.S,Ai.x-1.4*Ai.S,Ai.y+.64*Ai.S),Dt(o,i.hull2,1.4,-.2,1.7,.9),_n(o,i.dark,[[2.12,.44],[2.95,.3],[2.12,.18]]),oe(o,i.metal,.014,[[2.12,.44],[2.95,.3],[2.12,.18]],!0),oe(o,h,.012,[[1.4,.08],[3,.08]]),o.restore(),o.setTransform(1,0,0,1,0,0);let g=(y,M,S)=>{let b=ag(M);for(let v=0;v<M.length-1;v++){let E=y.y+b[v]*y.h,P=y.y+b[v+1]*y.h;S(M[v][2],y.x,E,y.w,Math.max(1,P-E))}},x="rgba(60,66,74,0.6)";g(cg,sg,(y,M,S,b,v)=>{let E={intake:"#34495c",lip:i.lip,lip2:"#7fa6c6",band:i.blue,white:i.hull,white2:i.hull2,step:i.dark,rear:i.engRear,blue:"#6aa8d8"}[y];if(Dt(o,E,M,S-.5,b,v+1),y==="band"&&(Dt(o,i.accent,M,S+v*.6,b,v*.14),Dt(o,"rgba(255,255,255,0.18)",M,S,b,v*.08),Dt(o,"rgba(0,0,0,0.25)",M,S+v*.96,b,v*.04)),y==="white"){for(let P=0;P<8;P++)Dt(o,x,M+P/8*b,S,2,v);Dt(o,x,M,S+v*.45,b,2);for(let P of[.25,.75])Dt(o,i.dark,M+(P-.035)*b,S+v*.08,.07*b,v*.12),xi(o,x,2,M+(P-.07)*b,S+v*.55,.14*b,v*.3),Dt(o,i.dark,M+(P-.025)*b,S+v*.82,.05*b,v*.1);Dt(o,i.dark,M+.47*b,S+v*.2,.06*b,v*.5),Ko(o,l,M,S,b,v,60,18)}if(y==="white2"&&Dt(o,"rgba(0,0,0,0.25)",M,S+v*.9,b,v*.1),y==="rear"){for(let P=0;P<4;P++)Dt(o,"rgba(30,34,40,0.45)",M+(P+.5)/4*b,S,2,v);for(let P of[.12,.3,.33,.55,.58,.8,.83])Dt(o,"rgba(30,34,40,0.7)",M,S+P*v,b,3);for(let P of[.25,.75])xi(o,"rgba(160,170,180,0.5)",2,M+(P-.06)*b,S+v*.24,.12*b,v*.12)}y==="blue"&&Dt(o,"rgba(255,255,255,0.3)",M,S+v*.2,b,v*.2)}),g(hg,rg,(y,M,S,b,v)=>{let E={collar:"#30343a",nozzle:"#3a3f46",rim:"#4f555d",inner:"#1c1f23"}[y];if(Dt(o,E,M,S-.5,b,v+1),y==="nozzle")for(let P=0;P<v;P+=9)Dt(o,"#50565e",M,S+P,b,3);y==="inner"&&Dt(a,"#103050",M,S,b,v)}),g(ug,og,(y,M,S,b,v)=>{let E={metal:"#a3aab2",dark:"#3a3f46",collar:"#5c636c",glow:i.glowCol,cone:"#4a5058",rib:"#3a3f46",white:i.hull,white2:i.hull2,ring:"#3a3f46",cap:i.hull2}[y];if(Dt(o,E,M,S-.5,b,v+1),y==="glow"){Dt(a,i.glowEm,M,S,b,v);for(let P of[.2,.7])Dt(o,"#e8f8ff",M+P*b,S,.1*b,v),Dt(a,"#8ad4ff",M+P*b,S,.1*b,v)}if(y==="rib")for(let P=0;P<v;P+=8)Dt(o,"#8a929b",M,S+P,b,3);if(y==="white"){for(let P of[0,.25,.5,.75])Dt(o,x,M+P*b,S,2,v);Dt(o,x,M,S+v*.5,b,2);for(let P of[.25,.75])xi(o,x,2,M+(P-.08)*b,S+v*.12,.16*b,v*.3),Dt(o,i.dark,M+(P-.03)*b,S+v*.62,.06*b,v*.2);for(let P=0;P<6;P++)Dt(o,"#6a7079",M,S+v*(.86+P*.02),b,1)}});let p=fg;Ur(o,"#24282d",p.cx,p.cy,p.r+4);for(let y=0;y<40;y++){let M=y/40*Math.PI*2;o.strokeStyle=y%2?"#3c4248":"#4c535b",o.lineWidth=3,o.beginPath(),o.moveTo(p.cx+Math.cos(M)*28,p.cy+Math.sin(M)*28),o.lineTo(p.cx+Math.cos(M+.25)*p.r,p.cy+Math.sin(M+.25)*p.r),o.stroke()}Ur(o,"#5a6068",p.cx,p.cy,p.r*.98,6),Ur(o,"#6a7079",p.cx,p.cy,30);let m=dg;o.setTransform(1,0,0,1,0,0),Ur(o,"#1c2a3a",m.cx,m.cy,m.r+4);let _=(y,M,S,b)=>{let v=y.createRadialGradient(m.cx,m.cy,0,m.cx,m.cy,m.r);return v.addColorStop(0,M),v.addColorStop(.55,S),v.addColorStop(1,b),v};o.fillStyle=_(o,"#ffffff",i.glowCol,"#3a7fc0"),o.beginPath(),ki(m.cx,m.cy,m.r*.92).forEach(([y,M],S)=>S?o.lineTo(y,M):o.moveTo(y,M)),o.closePath(),o.fill(),oe(o,"rgba(20,40,70,0.6)",3,ki(m.cx,m.cy,m.r*.62),!0);for(let y=0;y<24;y++){let M=y/24*Math.PI*2;oe(o,"rgba(30,60,100,0.35)",2,[[m.cx+Math.cos(M)*m.r*.62,m.cy+Math.sin(M)*m.r*.62],[m.cx+Math.cos(M)*m.r*.88,m.cy+Math.sin(M)*m.r*.88]])}return a.fillStyle=_(a,"#ffffff",i.glowEm,"#0a2a50"),a.beginPath(),ki(m.cx,m.cy,m.r*.92).forEach(([y,M],S)=>S?a.lineTo(y,M):a.moveTo(y,M)),a.closePath(),a.fill(),{map:zd(s),emissiveMap:zd(r)}}var Pl=new R,bu=new R,Eu=new R,Km=new R,Qm=new R,F2=new R;function oi(i,t,e,n){let s=i.attributes.position,r=new Float32Array(s.count*2);for(let o=0;o<s.count;o+=3){Pl.fromBufferAttribute(s,o),bu.fromBufferAttribute(s,o+1),Eu.fromBufferAttribute(s,o+2),Km.subVectors(bu,Pl).cross(F2.subVectors(Eu,Pl)).normalize(),Qm.copy(Pl).add(bu).add(Eu).multiplyScalar(1/3);for(let a=0;a<3;a++){let[l,c]=n(Km,Qm,a===0?Pl:a===1?bu:Eu);r[(o+a)*2]=l/t,r[(o+a)*2+1]=1-c/e}}return i.setAttribute("uv",new Fe(r,2)),i}var Gi=i=>{let t=i.index?i.toNonIndexed():i;return t.deleteAttribute("uv"),t},Vi=(i,t,e,n)=>i.translate(t,e,n);function B2(i,t=!0,e=!0){let n=[],s=(a,l)=>{let c=i[a],h=c.pts[(l+c.pts.length)%c.pts.length];return[h[0],h[1],c.z]};for(let a=0;a<i.length-1;a++)for(let l=0;l<i[a].pts.length;l++){let c=s(a,l),h=s(a+1,l),u=s(a+1,l+1),f=s(a,l+1);n.push(...c,...h,...f,...h,...u,...f)}let r=(a,l)=>{let c=i[a].pts.length,h=0,u=0;for(let d of i[a].pts)h+=d[0]/c,u+=d[1]/c;let f=[h,u,i[a].z];for(let d=0;d<c;d++)n.push(...f,...l?s(a,d+1):s(a,d),...l?s(a,d):s(a,d+1))};t&&r(0,!1),e&&r(i.length-1,!0);let o=new me;return o.setAttribute("position",new Vt(n,3)),o.computeVertexNormals(),o}function Au(i,t,e,n,s,r,o){let a=ag(i),l=[],c=[],h=[];for(let f=0;f<i.length-1;f++){let[d,g]=i[f],[x,p]=i[f+1],m=Math.hypot(x-d,p-g)||1,_=(x-d)/m,y=-(p-g)/m,M=1-(s.y+a[f]*s.h)/o,S=1-(s.y+a[f+1]*s.h)/o;for(let b=0;b<n;b++){let v=b/n*Math.PI*2,E=(b+1)/n*Math.PI*2,P=(s.x+b/n*s.w)/r,N=(s.x+(b+1)/n*s.w)/r,I=[t+g*Math.cos(v),e+g*Math.sin(v),d,v,P,M],k=[t+g*Math.cos(E),e+g*Math.sin(E),d,E,N,M],K=[t+p*Math.cos(E),e+p*Math.sin(E),x,E,N,S],F=[t+p*Math.cos(v),e+p*Math.sin(v),x,v,P,S];for(let H of[I,k,F,k,K,F])l.push(H[0],H[1],H[2]),c.push(_*Math.cos(H[3]),_*Math.sin(H[3]),y),h.push(H[4],H[5])}}let u=new me;return u.setAttribute("position",new Vt(l,3)),u.setAttribute("normal",new Vt(c,3)),u.setAttribute("uv",new Vt(h,2)),u}var Tu=null;function O2(){if(Tu)return Tu;let{W:i,H:t,S:e}=lg,n=Yo.map(([c,h,u,f,d,g,x,p,m,_,y,M])=>{let S=[[y,M],[d,g],[x,p],[h,u+f],[h,u-f],[m,_]];return{z:c,pts:[...S,...S.slice().reverse().map(([b,v])=>[-b,v])]}}),s=B2(n),r=c=>()=>Pd(c);oi(s,i,t,(c,h,u)=>{let f=Math.abs(c.x),d=Math.abs(c.y),g=Math.abs(c.z);return Math.abs(h.x)<.59&&h.y>.42&&h.y<.85&&h.z>-1.32&&h.z<.52&&d<.9?Pd("darker"):g>f&&g>d?h.z>4.95?[592+u.x*e,1136+(1.2-u.y)*e]:h.z<-4.6?[192+u.x*e,1136+(1.2-u.y)*e]:Pd("hull2"):d>=f?[(u.z+6.7)*e,(c.y>0?0:384)+192+u.x*e]:[(u.z+6.7)*e,768+(1.2-u.y)*e]});let o=[s],a=c=>Is(c,11);for(let[c,h]of[[1.35,.21],[2.55,.19]]){let u=a(c);o.push(oi(Gi(Vi(new ge(h+.05,h+.08,.1,16),0,u+.03,c)),i,t,r("darker")));let f=Gi(new en(h,16,6,0,Math.PI*2,0,Math.PI/2));f.scale(1,.75,1),o.push(oi(Vi(f,0,u+.07,c),i,t,r("metal"))),o.push(oi(Gi(Vi(new ge(h*.45,h*.45,.04,12),0,u+.07+h*.75,c)),i,t,r("dark")))}for(let c of[1.72,1.9,2.08,3.3,3.54,3.78,4.02,4.26,4.5,4.74])o.push(oi(Gi(Vi(new Te(.56,.07,.08),0,a(c)+.02,c)),i,t,r("dark")));for(let c of[1,-1]){let h=Gi(new ge(.035,.035,3.7,6));h.rotateX(Math.PI/2),o.push(oi(Vi(h,c*.33,1.115,3),i,t,r("metal")))}let l=Au([[4.98,.8,0],[5.1,.79,0],[5.1,.69,0],[5,.68,null]],0,.06,6,{x:1068,y:1156,w:8,h:20},i,t);return l.deleteAttribute("normal"),l.computeVertexNormals(),o.push(l),Tu=nn(o.map(c=>(c.attributes.normal||c.computeVertexNormals(),c))),Tu}var wu=null,Dd=null;function z2(){if(wu)return[wu,Dd];let i=Id.map(o=>({z:o.z,pts:[[o.b,o.by],o.s,o.t,[-o.t[0],o.t[1]],[-o.s[0],o.s[1]],[-o.b,o.by]]}));wu=Es(i);let t=[],e=(o,a,l)=>[o*1.025,.6+(a-.6)*1.03,l],n=new Xe,s=(o,a,l)=>{let c=new R(...o),h=new R(...a),u=new Te(l,l,c.distanceTo(h)+l*.6);n.position.copy(c).add(h).multiplyScalar(.5),n.lookAt(h),n.updateMatrix(),u.applyMatrix4(n.matrix),t.push(u)},r=Id.map(o=>[e(o.b,o.by,o.z),e(o.s[0],o.s[1],o.z),e(o.t[0],o.t[1],o.z),e(-o.t[0],o.t[1],o.z),e(-o.s[0],o.s[1],o.z),e(-o.b,o.by,o.z)]);for(let o of[1,2,3,4])for(let a=0;a<5;a++)s(r[o][a],r[o][a+1],o===1?.055:.045);for(let o=0;o<Id.length-1;o++)for(let a=0;a<6;a++)s(r[o][a],r[o+1][a],a===0||a===5?.06:.04);return Dd=nn(t),[wu,Dd]}var Ru={};function H2(i){if(Ru[i])return Ru[i];let{W:t,H:e}=Fr,n=tg[i],s=$o[i],r=p=>()=>Ld(p),o=[],a=(p,m,_)=>Math.abs(p.y)>.7?Jm(p.y>0?s.out:s.in,_.x,_.z):Ld("edge"),l=(p,m=eg(p))=>{let _=m,y=ng+_,M=Qs(n.le,p),S=Qs(n.te,p);return{z:p,pts:[[-M,y],[-(M+.22),y+_],[-(S-.18),y+_*.7],[-S,y],[-(S-.18),y-_*.85],[-(M+.22),y-_]]}},c=Es([l(L2,.085),l(.8),l(2.3),l(Jo)]);c.rotateY(Math.PI/2),o.push(oi(c,t,e,a));let h=([p,m,_,y])=>({z:p,pts:[[-m,0],[-(m+.3),y],[-(_-.25),y],[-_,.03],[-(_-.1),-.04],[-(m+.1),-.04]]}),u=Es(ig(n).map(h));u.rotateY(Math.PI/2),o.push(oi(u,t,e,(p,m,_)=>p.y>.6?Jm(s.out,_.x,_.z):p.z<-.4?[Ai.x+(_.x-1.4)*Ai.S,Ai.y+(.64-_.y)*Ai.S]:Ld("hull2"))),o.push(Au(sg,ri.x,ri.y,24,cg,t,e));let f=Au(rg,ri.x,ri.y,6,hg,t,e);f.deleteAttribute("normal"),f.computeVertexNormals(),o.push(f);let d=(p,m,_,y,M)=>{let S=Gi(new on(p,M));return _&&S.rotateY(Math.PI),Vi(S,ri.x,ri.y,m),oi(S,t,e,(b,v,E)=>[y.cx+(E.x-ri.x)/p*y.r,y.cy-(E.y-ri.y)/p*y.r])};o.push(d(.5,1.36,!0,fg,24)),o.push(d(.42,5.8,!1,dg,6));let g=Gi(new Ji(.13,.24,12));g.rotateX(-Math.PI/2),o.push(oi(Vi(g,ri.x,ri.y,1.22),t,e,r("metal")));for(let p=0;p<7;p++){let m=Gi(new Te(.38,.1,.02));m.rotateX(.55),m.translate(.27,0,0),m.rotateZ(Math.PI/2+p*Math.PI*2/7),o.push(oi(Vi(m,ri.x,ri.y,1.3),t,e,r("metal")))}o.push(Au(og,ss.x,ss.y,14,ug,t,e));let x=Gi(new Ji(.03,.5,8));x.rotateX(-Math.PI/2),o.push(oi(Vi(x,ss.x,ss.y,-2.22),t,e,r("metal")));for(let p=0;p<3;p++){let m=Math.PI/2+p*Math.PI*2/3,_=Gi(new Te(.16,.035,.045));_.translate(.08,0,0),_.rotateZ(m),o.push(oi(Vi(_,ss.x,ss.y,-1.97),t,e,r("metal")));let y=Gi(new Te(.03,.03,.4));y.translate(.155,0,-.17),y.rotateZ(m),o.push(oi(Vi(y,ss.x,ss.y,-1.97),t,e,r("metal")))}return Ru[i]=nn(o).translate(-Ud,0,0),Ru[i]}var Nd={};function k2(i){if(!Nd[i]){let t=jm[i];Nd[i]={hull:N2(t),quarter:U2(t)}}return Nd[i]}function G2(i){let t=jm[i],e=k2(i),n=new Ee,s=new Ut({map:e.hull,metalness:.25,roughness:.5}),r=new Ut({map:e.quarter.map,emissiveMap:e.quarter.emissiveMap,emissive:16777215,emissiveIntensity:1.2,metalness:.3,roughness:.48}),o=new Ut({color:t.glass,metalness:.55,roughness:.1,emissive:t.glassEm,transparent:!0,opacity:.9,flatShading:!0}),a=new Ut({color:t.frame,metalness:.35,roughness:.45});n.add(new Nt(O2(),s));let[l,c]=z2(),h=new Nt(l,o);h.renderOrder=1;let u=new Nt(c,a);n.add(h,u),n.userData.canopyParts=[h,u];let f=[],d=[],g=[];for(let m of[1,-1])for(let _ of[1,-1]){let y=new Ee;y.position.set(m*$m.x,_*$m.y,0),y.userData.sign=m*_,n.add(y),f.push(y);let M=new Nt(H2(_>0?"upper":"lower"),r);M.scale.set(m,_,1),y.add(M);let S=Tn(t.flame,1.5);S.position.set(m*(ri.x-Ud),_*ri.y,6.3),y.add(S),d.push(S);let b=new Xe;b.position.set(m*(ss.x-Ud),_*ss.y,P2),y.add(b),g.push(b)}let x=g.map(()=>new R),p=-1;return n.userData.setFoil=m=>{if(Math.abs(m-p)<1e-4)return;p=m;let _=Zm+(I2-Zm)*m;for(let y of f)y.rotation.z=y.userData.sign*_,y.updateMatrix();g.forEach((y,M)=>x[M].copy(y.position).applyMatrix4(y.parent.matrix))},n.userData.setFoil(1),n.userData.foil=1,n.userData.engines=d,n.userData.muzzles=[x[0],x[3],x[1],x[2]],n.userData.missileMuzzle=new R(0,-.68,-2),n}function Hd(i="leader"){return G2(i==="wing"||i==="grau"?i:"leader")}var V2=[[0,-6],[.3,-5.62],[.6,-5.05],[.88,-4.5],[1.1,-4],[1.28,-3.5],[1.45,-3],[1.65,-2.5],[1.9,-2],[2.2,-1.5],[2.56,-1],[3.05,-.5],[3.55,0],[4.05,.5],[4.55,1],[5,1.5],[5.42,2],[5.76,2.46],[6,2.86],[6.14,3.16],[6.21,3.42],[6.25,3.64],[6.27,3.86]],W2=[[0,5],[.8,5],[2.3,4.95],[2.8,4.74],[3.3,4.42],[3.9,4.13],[4.6,4.24],[5.2,4.34],[5.75,4.47],[6,4.64],[6.12,4.76],[6.18,4.86],[6.21,4.74],[6.24,4.4],[6.26,4.1],[6.27,3.86]],X2=[[0,-.12],[.3,-.08],[.6,0],[1,.14],[1.45,.27],[2.2,.4],[2.8,.4],[3.5,.3],[4.3,.12],[5,-.06],[5.6,-.21],[6,-.3],[6.27,-.33]],q2=[[0,.06],[.5,.09],[1,.16],[1.6,.27],[2.2,.33],[3,.3],[4,.24],[5,.17],[5.8,.11],[6.27,.06]];function Du(i,t){if(t<=i[0][0])return i[0][1];for(let e=0;e<i.length-1;e++){let n=i[e],s=i[e+1];if(t<=s[0])return n[1]+(s[1]-n[1])*((t-n[0])/(s[0]-n[0]))}return i[i.length-1][1]}var Br=null;function _g(i){if(!Br){Br=new fr(V2.map(e=>new bt(e[0],e[1]))).getPoints(500).map(e=>[e.x,e.y]);for(let e=1;e<Br.length;e++)Br[e][0]=Math.max(Br[e][0],Br[e-1][0]+1e-5)}return Du(Br,i)}var Y2=i=>Du(W2,i),Z2=[{z:-6,hw:.03,top:-.13,bot:-.23,n:2},{z:-5.75,hw:.24,top:.04,bot:-.36,n:2.2},{z:-5.45,hw:.4,top:.22,bot:-.44,n:2.3},{z:-5.2,hw:.5,top:.36,bot:-.5,n:2.3}],$2=[{z:-5.2,hw:.5,top:.36,bot:-.5,n:2.3},{z:-4.6,hw:.66,top:.55,bot:-.56,n:2.4},{z:-3.8,hw:.82,top:.72,bot:-.62,n:2.5},{z:-3,hw:.92,top:.83,bot:-.68,n:2.5},{z:-2.2,hw:.95,top:.93,bot:-.75,n:2.6},{z:-1.5,hw:.94,top:1.28,bot:-.8,n:2.6},{z:-.9,hw:.9,top:1.6,bot:-.86,n:2.6},{z:-.3,hw:.86,top:1.7,bot:-.9,n:2.6},{z:.6,hw:.82,top:1.7,bot:-.92,n:2.6},{z:2,hw:.78,top:1.72,bot:-.9,n:2.6},{z:3.5,hw:.68,top:1.64,bot:-.82,n:2.6},{z:4.6,hw:.58,top:1.52,bot:-.74,n:2.6},{z:5.3,hw:.5,top:1.4,bot:-.66,n:2.6}],rs=[{z:-4.55,hw:.1,top:.64,bot:.5},{z:-4.25,hw:.36,top:.86,bot:.5},{z:-3.8,hw:.55,top:1.15,bot:.52},{z:-3.3,hw:.66,top:1.4,bot:.58},{z:-2.8,hw:.71,top:1.58,bot:.62},{z:-2.3,hw:.71,top:1.7,bot:.68},{z:-1.8,hw:.65,top:1.77,bot:.78},{z:-1.45,hw:.53,top:1.78,bot:.9},{z:-1.2,hw:.33,top:1.73,bot:1},{z:-1.02,hw:.06,top:1.66,bot:1.1}],Nu=[[1,0],[1,.32],[.92,.58],[.74,.8],[.45,.95],[0,1]],js=1.5,J2=[{z:-.6,hw:.6,top:.28,bot:-.64,n:2.6},{z:-.2,hw:.62,top:.5,bot:-.76,n:2.5},{z:.4,hw:.66,top:.56,bot:-.82,n:2.45},{z:3.5,hw:.66,top:.56,bot:-.78,n:2.45},{z:4.5,hw:.66,top:.56,bot:-.64,n:2.45},{z:4.95,hw:.64,top:.56,bot:-.52,n:2.5}],kd=[{z:.35,hw:.62,top:1.5,bot:.25,n:3},{z:.5,hw:.64,top:1.54,bot:.25,n:2.9},{z:1.3,hw:.66,top:1.61,bot:-.1,n:2.5},{z:3.5,hw:.66,top:1.62,bot:-.1,n:2.5},{z:4.5,hw:.66,top:1.58,bot:-.1,n:2.5},{z:4.95,hw:.64,top:1.52,bot:0,n:2.5}],K2=1,Q2=1,er=1.45,nr=.42,Or={x:1.64,y:-.06,muzzle:-3.4},zr={x:3.68,y:-.55,muzzle:-.5},Ci=2048,Wn=1024,pg=80,mg=6.4,gg=[[0,0],[Wn,0],[0,Wn],[Wn,Wn]];function Nl(i,t,e,n){let s,r;i===0||i===1?(s=t,r=n):i===2?(s=n,r=-e):(s=t,r=-e);let o=Math.min(Wn-2,Math.max(2,(s+mg)*pg)),a=Math.min(Wn-2,Math.max(2,(r+mg)*pg));return[gg[i][0]+o,gg[i][1]+a]}var Cu=new R,Gd=new R,Vd=new R,Ll=new R,j2=new R;function vg(i,t=!1){let e=i.attributes.position,n=new Float32Array(e.count*2);for(let s=0;s<e.count;s+=3){Cu.fromBufferAttribute(e,s),Gd.fromBufferAttribute(e,s+1),Vd.fromBufferAttribute(e,s+2),Ll.subVectors(Gd,Cu).cross(j2.subVectors(Vd,Cu));let r=Math.abs(Ll.x),o=Math.abs(Ll.y),a=Math.abs(Ll.z),l;t||o>=Math.max(r,a)*.9?l=Ll.y>=0?0:1:l=r>=a?2:3;for(let c=0;c<3;c++){let h=c===0?Cu:c===1?Gd:Vd,[u,f]=Nl(l,h.x,h.y,h.z);n[(s+c)*2]=u/Ci,n[(s+c)*2+1]=1-f/Ci}}return i.setAttribute("uv",new Fe(n,2)),i}var tr=null;function tS(){if(tr)return tr;let i={top:(a,l)=>Nl(0,a,0,l),bot:(a,l)=>Nl(1,a,0,l),side:(a,l)=>Nl(2,0,l,a),front:(a,l)=>Nl(3,a,l,0)},t=(a,l,c,h)=>{a.beginPath(),c.forEach((u,f)=>{let[d,g]=l(u[0],u[1]);f?a.lineTo(d,g):a.moveTo(d,g)}),h&&a.closePath()},e=a=>a.map(l=>[-l[0],l[1]]),n=[];for(let a=.45;a<=6.27;a+=.03)n.push([a,_g(a)]);let s=(a,l,c=.45,h=6.27)=>{let u=[];for(let f=0;f<n.length;f++){let d=n[f];if(d[0]<c||d[0]>h)continue;let g=n[Math.min(n.length-1,f+1)],x=n[Math.max(0,f-1)],p=g[0]-x[0],m=g[1]-x[1],_=Math.hypot(p,m)||1;p/=_,m/=_;let y=(d[0]-.45)/5.8,M=a+(l-a)*y;u.push([d[0]-m*M,d[1]+p*M])}return u},r=(a,l=0)=>{let c=[];for(let u of rs)c.push([u.hw*a+l,u.z]);let h=rs.slice().reverse().map(u=>[-(u.hw*a+l),u.z]);return[[0,rs[0].z-l*1.5],...c,[0,rs[rs.length-1].z+l*1.2],...h]},o=(a,l)=>{let c=gn(7);if(l)a.fillStyle="#000",a.fillRect(0,0,Ci,Ci);else{a.fillStyle="#6a2220",a.fillRect(0,0,Ci,Ci),a.fillStyle="#a8443f",a.fillRect(Wn,0,Wn,Wn),a.fillStyle="#7e2a27",a.fillRect(0,Wn,Wn,Wn),a.fillStyle="#8a2e2a",a.fillRect(Wn,Wn,Wn,Wn);for(let y=0;y<9e3;y++){let M=c()*Ci,S=c()*Ci,b=2+c()*26,v=2+c()*10;a.fillStyle=c()<.5?"rgba(40,6,6,0.06)":"rgba(255,140,120,0.045)",a.fillRect(M,S,b,v)}}let h=(y,M,S=!1,b=2)=>{l||(t(a,y,M,S),a.strokeStyle="rgba(38,6,6,0.95)",a.lineWidth=b+1,a.stroke(),a.save(),a.translate(1.5,1.5),t(a,y,M,S),a.strokeStyle="rgba(255,150,130,0.2)",a.lineWidth=1,a.stroke(),a.restore())},u=(y,M,S,b=null)=>{l||(t(a,y,M,!0),a.fillStyle=S,a.fill(),b&&(a.strokeStyle=b,a.lineWidth=2,a.stroke()))},f=(y,M,S=5)=>{l?(a.save(),a.shadowColor="#ff2010",a.shadowBlur=14,t(a,y,M,!1),a.strokeStyle="#ff2a12",a.lineWidth=S+2,a.lineCap="round",a.lineJoin="round",a.stroke(),a.restore(),t(a,y,M,!1),a.strokeStyle="#ffb49a",a.lineWidth=Math.max(1.5,S*.4),a.stroke()):(t(a,y,M,!1),a.strokeStyle="#ff6a50",a.lineWidth=S,a.lineCap="round",a.lineJoin="round",a.stroke())},d=(y,M,S,b,v)=>h(y,[[M,S],[b,S],[b,v],[M,v]],!0),g=y=>{y(M=>M),y(e)},x=i.top;u(x,r(1,.1),"#323238","rgba(15,15,18,0.95)"),u(x,[[-.16,-5.25],[.16,-5.25],[.12,-4.5],[-.12,-4.5]],"#38383e"),g(y=>{let M=s(-.03,-.03),S=s(.24,.42,.45,6.2);u(x,y([...M,...S.reverse()]),"#303036","rgba(15,15,18,0.95)"),l||(t(a,x,y(s(.22,.4,.5,6.15)),!1),a.strokeStyle="rgba(130,130,140,0.55)",a.lineWidth=2,a.stroke()),h(x,y(s(1.15,1,2.4,5.9))),h(x,y([[2.44,3.36],[3.93,2.87],[5.8,3.68]])),h(x,y([[2.62,3.95],[3.93,3.42],[5.6,4.08],[5.7,4.4]])),h(x,y([[3,3.25],[3,1.6]])),h(x,y([[4.3,3],[4.35,1.7]])),h(x,y([[5.8,2.75],[5.82,4.45]])),h(x,y([[3.38,3.05],[3.45,3.3]])),h(x,y([[4.65,3.15],[4.7,3.42]])),d(x,3.2,1.9,3.35,2.1),d(x,4.8,2.6,4.95,2.85),h(x,y([[.95,-4.3],[1.15,-2.6],[1.4,-1.4],[2.2,-.35]])),h(x,y([[.62,-4.5],[.78,-1]])),h(x,y([[.78,-1],[.62,.4],[.5,2],[.42,5.2]])),h(x,y([[0,-.75],[.3,-.75]])),h(x,y([[0,.4],[.36,.4]])),h(x,y([[0,2.1],[.4,2.1]])),h(x,y([[0,3.7],[.4,3.7]])),d(x,.12,-.55,.34,-.25),d(x,.06,4.2,.2,4.45);for(let[b,v]of[[1.02,-.7],[1.3,-.62]])u(x,y([[b-.05,v-.18],[b+.05,v-.18],[b+.06,v+.18],[b-.06,v+.18]]),"#4a1614");if(h(x,y([[1.15,1.55],[1.85,1.55],[1.85,2.9],[1.15,2.9]]),!0),h(x,y([[1.05,3.2],[1.95,3.2]])),h(x,y([[.8,4.4],[2.2,4.4]])),h(x,y([[.8,4.7],[2.2,4.7]])),u(x,y([[.5,2.1],[.72,2.1],[.72,3.8],[.5,3.8]]),"#38383e"),u(x,y([[2.08,1.35],[2.24,1.4],[2.24,2.95],[2.08,2.95]]),"#38383e"),!l){a.strokeStyle="rgba(15,15,18,0.8)",a.lineWidth=2;for(let b=2.2;b<3.75;b+=.12)t(a,x,y([[.52,b],[.7,b]]),!1),a.stroke();for(let b=1.45;b<2.9;b+=.12)t(a,x,y([[2.1,b],[2.22,b]]),!1),a.stroke()}f(x,y([[.64,-1.35],[.52,-.3],[.4,.7],[.32,1.6]])),f(x,y([[.26,1.9],[.22,2.6]]),3),f(x,y(s(.5,.52,2,4.25)));{let b=s(.5,.52,2,4.25).reduce((v,E)=>Math.abs(E[0]-2.85)<Math.abs(v[0]-2.85)?E:v);f(x,y([b,[b[0]+.08,b[1]+.5],[b[0]+.12,b[1]+1.15],[b[0]+.28,b[1]+1.38]]))}f(x,y([[.62,-4.45],[.7,-4.1]]),5),f(x,y([[6.12,3.05],[6.22,3.4],[6.26,3.7]]),6),f(x,y([[2.02,1.75],[2.02,2.3]]),3)});let p=i.bot;g(y=>{let M=s(-.03,-.03),S=s(.24,.42,.45,6.2);u(p,y([...M,...S.reverse()]),"#3a3a40","rgba(20,20,24,0.9)"),h(p,y(s(1.15,1,2.4,5.9))),h(p,y([[2.44,3.36],[3.93,2.87],[5.8,3.68]])),h(p,y([[3,3.25],[3,1.6]])),h(p,y([[4.5,3.05],[4.55,1.85]])),h(p,y([[.42,-4.2],[.5,-2],[.5,5.2]])),h(p,y([[.78,-3],[.82,-.6]]));for(let b of[-3.6,-2,-.8,1.2,3,4.3])h(p,y([[0,b],[.5,b]]));d(p,.1,-3.2,.36,-2.3),d(p,.12,1.5,.4,2.6),h(p,y([[1.1,1.6],[1.95,1.6],[1.95,3],[1.1,3]]),!0),h(p,y([[1,3.5],[2.1,3.5]])),u(p,y([[1.12,-.42],[1.95,-.45],[2.25,-.1],[2.15,1.15],[1.85,1.2],[1.05,.95]]),"#4a4a52","#1a1a1e"),u(p,y([[1.24,-.28],[1.9,-.3],[2.1,-.02],[2.02,1],[1.85,1.04],[1.18,.84]]),"#0e0e10"),u(p,y([[.78,4.6],[2.2,4.6],[2.2,5],[.78,5]]),"#3a3a40"),f(p,y(s(.42,.48,2.1,3.35))),f(p,y(s(.42,.48,3.95,5.95))),f(p,y([[.83,-4.55],[.86,-4.15]]),6),f(p,y([[1.8,3.95],[1.8,4.2]]),5),f(p,y([[6.12,3.05],[6.22,3.4],[6.26,3.7]]),6)});let m=i.side;if(u(m,[[-5.6,-.16],[-4.4,-.02],[-3,.16],[-1.6,.26],[-1.6,.06],[-3,-.06],[-4.4,-.24],[-5.5,-.34]],"#3a3a40","rgba(20,20,24,0.9)"),u(m,[[2.68,1.3],[3.05,1.3],[5.2,2.78],[4.83,2.78]],"#3a3a40"),u(m,[[3.55,1.3],[3.8,1.3],[5.65,2.75],[5.4,2.78]],"#45454c"),u(m,[[2.95,-.65],[3.3,-.65],[4.6,-1.6],[4.35,-1.65]],"#3a3a40"),h(m,[[-4.5,.5],[-4.3,.05],[-1.6,0]]),h(m,[[-.5,1.15],[3,1.15],[4.9,1.05]]),h(m,[[-.4,.2],[4.9,.25]]),h(m,[[.6,-.7],[.6,1.3]]),h(m,[[2.2,-.7],[2.2,1.35]]),h(m,[[3.8,-.6],[3.8,1.3]]),h(m,[[4.55,-.5],[4.55,1.3]]),h(m,[[1,.55],[2,.55],[2,.9],[1,.9]],!0),h(m,[[2.5,-.45],[3.5,-.45],[3.5,-.1],[2.5,-.1]],!0),u(m,[[1.4,.6],[2.95,.6],[2.95,.95],[1.4,.95]],"#38383e"),!l){a.strokeStyle="rgba(15,15,18,0.8)",a.lineWidth=2;for(let y=1.5;y<2.95;y+=.11)t(a,m,[[y,.62],[y,.93]],!1),a.stroke()}f(m,[[-1,1.32],[.2,1.36],[.9,1.3]]),f(m,[[-.6,.42],[.8,.44],[2,.4]]),f(m,[[2.4,.42],[3.6,.34],[4.4,.2]]),f(m,[[-4.65,-.1],[-4.3,-.08]],7),f(m,[[1.6,1.2],[2.2,1.2]],4),f(m,[[3.95,-.6],[4.25,-.6]],6);let _=i.front;g(y=>{h(_,y([[.3,.6],[.36,-.3],[.2,-.55]])),u(_,y([[.64,.2],[.76,.2],[.78,.36],[.66,.36]]),"#2e0c0b"),f(_,y([[.46,-.12],[.64,-.06]]),7),f(_,y([[1,.24],[1.12,.2]]),6)})};tr={map:En(Ci,Ci,a=>o(a,!1)),emissive:En(Ci,Ci,a=>o(a,!0))};for(let a of[tr.map,tr.emissive])a.wrapS=a.wrapT=_i;return tr.nozzle=En(128,128,a=>{let l=a.createRadialGradient(64,64,0,64,64,64);l.addColorStop(0,"#fff2e0"),l.addColorStop(.25,"#ffa888"),l.addColorStop(.55,"#ff4428"),l.addColorStop(.8,"#a81208"),l.addColorStop(1,"#3a0404"),a.fillStyle=l,a.fillRect(0,0,128,128)}),tr.canopy=En(256,512,(a,l,c)=>{let h=rs[0].z,u=rs[rs.length-1].z,f=x=>(x-h)/(u-h)*c,d=a.createLinearGradient(0,0,l,0);d.addColorStop(0,"#2a0606"),d.addColorStop(.3,"#6e1a18"),d.addColorStop(.5,"#8e2c28"),d.addColorStop(.7,"#6e1a18"),d.addColorStop(1,"#2a0606"),a.fillStyle=d,a.fillRect(0,0,l,c),a.fillStyle="rgba(40,6,6,0.5)",a.beginPath(),a.ellipse(l/2,f(-2),l*.12,c*.07,0,0,Math.PI*2),a.fill(),a.fillRect(l*.38,f(-2.6),l*.24,f(-1.95)-f(-2.6)),a.fillStyle="rgba(30,4,4,0.8)",a.fillRect(l*.32,f(-3.4),l*.36,f(-3.15)-f(-3.4)),a.fillStyle="#ff6040";for(let x of[.4,.5,.6])a.fillRect(l*x-3,f(-3.32),6,5);a.fillStyle="rgba(255,200,190,0.18)",a.fillRect(l*.6,f(-4.2),l*.04,f(-1.8)-f(-4.2)),a.fillStyle="#2c2c32",a.fillRect(0,0,l*.11,c),a.fillRect(l*.89,0,l*.11,c),a.fillRect(0,0,l,f(-4.4)),a.fillRect(0,f(-1.12),l,c);let g=(x,p,m)=>{a.beginPath();for(let _=0;_<=20;_++){let y=_/20,M=1-Math.abs(2*y-1);a.lineTo(y*l,f(x+(p-x)*M))}a.strokeStyle="#2c2c32",a.lineWidth=m,a.stroke()};g(-3.42,-3.72,13),g(-2.3,-2.42,12),g(-1.62,-1.45,11),a.fillRect(l*.37,f(-2.42),l*.05,c),a.fillRect(l*.58,f(-2.42),l*.05,c),a.strokeStyle="rgba(160,160,170,0.5)",a.lineWidth=2,a.strokeRect(l*.11,f(-4.4),l*.78,f(-1.12)-f(-4.4))}),tr}function Vn(i){let t=i.index?i.toNonIndexed():i;t.attributes.normal||t.computeVertexNormals(),t.attributes.uv||t.setAttribute("uv",new Fe(new Float32Array(t.attributes.position.count*2),2));for(let e of Object.keys(t.attributes))e!=="position"&&e!=="normal"&&e!=="uv"&&t.deleteAttribute(e);return t.clearGroups(),t}function eS(i){let t=Vn(i.clone());t.applyMatrix4(new fe().makeScale(-1,1,1));for(let e of["position","normal","uv"]){let n=t.attributes[e],s=n.itemSize,r=n.array;for(let o=0;o<n.count;o+=3)for(let a=0;a<s;a++){let l=r[(o+1)*s+a];r[(o+1)*s+a]=r[(o+2)*s+a],r[(o+2)*s+a]=l}}return t}var Le=i=>[Vn(i),eS(i)];function Dl(i,t=3){let e=[];for(let s=0;s<i.length-1;s++)for(let r=0;r<t;r++)e.push(ko(i,i[s].z+(i[s+1].z-i[s].z)*r/t));e.push(i[i.length-1]);let n=e.map(s=>({...s}));for(let s=1;s<e.length-1;s++)for(let r of["hw","top","bot"])n[s][r]=(e[s-1][r]+2*e[s][r]+e[s+1][r])/4;return n}var Wi=(i,t=0,e={})=>ym(i,e).translate(t,0,0);function Iu(i,t,e){let n=i.attributes.position;for(let s=0;s<n.count;s++){let r=n.getZ(s),o=Math.min(1,Math.max(0,1-(r-t)/e));n.setZ(s,r+K2*(n.getY(s)-Q2)*o)}return i.computeVertexNormals(),i}function ti(i,t=16){let e=new Va(i.map(n=>new bt(n[0],n[1])).reverse(),t);return e.rotateX(Math.PI/2),e}function xg(i,t,e,n,s,r,o=!1){let a=new $n;for(let c=0;c<=32;c++){let[h,u]=ou({hw:i,top:t,bot:-t,n:e},c/32);c?a.lineTo(h,u):a.moveTo(h,u)}let l=new Qi(a);return o||l.rotateY(Math.PI),l.translate(n,s,r),l}function yg(i,t,e,n){let s=new $n;e.forEach((c,h)=>h?s.lineTo(c[0],c[1]):s.moveTo(c[0],c[1])),s.closePath();let r=new Ki(s,{depth:n,bevelEnabled:!0,bevelThickness:.025,bevelSize:.03,bevelSegments:1});r.translate(0,0,-n/2);let o=new R(0,0,1),a=new R(t[0],t[1],0).normalize(),l=new R().crossVectors(o,a);return r.applyMatrix4(new fe().makeBasis(o,a,l).setPosition(i[0],i[1],0)),r}var Pu=null;function nS(){if(Pu)return Pu;let i=[];for(let p=0;p<5.9;p+=.14)i.push(p);i.push(5.9,6,6.08,6.14,6.18,6.21,6.24,6.26,6.27);let t=[...i.slice(1).reverse().map(p=>-p),...i],e=14,n=[],s=[],r=p=>p<.55?1-(1-p/.55)**2:1-.72*((p-.55)/.45)**2,o=p=>p<.3?1-(1-p/.3)**2.4:1-.72*((p-.3)/.7)**2,a=[],l=[],c=.42,h=.4,u=[],f=[];for(let p of t){let m=Math.abs(p),_=_g(m),y=Math.max(_,Y2(m)),M=Du(X2,m),S=Du(q2,m),b=n.length/3;for(let I=0;I<=e;I++){let k=(1-Math.cos(Math.PI*I/e))/2;n.push(p,M+S*(c+(1-c)*r(k)),_+k*(y-_))}let v=n.length/3;for(let I=0;I<=e;I++){let k=(1-Math.cos(Math.PI*I/e))/2;n.push(p,M-S*.75*(h+(1-h)*o(k)),_+k*(y-_))}let E=M+S*c,P=M-S*.75*h,N=E-P;u.push(p,E+.004,_-.004,p,(E+P)/2,_-N*.32,p,P-.004,_-.004),a.push(b),l.push(v)}for(let p=0;p<t.length-1;p++){for(let S=0;S<e;S++){let b=a[p]+S,v=a[p+1]+S,E=v+1,P=b+1;s.push(b,P,v,v,P,E),b=l[p]+S,v=l[p+1]+S,E=v+1,P=b+1,s.push(b,v,P,v,E,P)}let m=a[p]+e,_=a[p+1]+e,y=l[p+1]+e,M=l[p]+e;s.push(m,M,_,_,M,y)}for(let p=0;p<t.length-1;p++)for(let m=0;m<2;m++){let _=p*3+m,y=(p+1)*3+m;f.push(_,y,_+1,y,y+1,_+1)}let d=t.length-1;for(let p=0;p<e;p++){let m=a[d]+p,_=l[d]+p;s.push(m,m+1,_,m+1,_+1,_),m=a[0]+p,_=l[0]+p,s.push(m,_,m+1,m+1,_,_+1)}let g=new me;g.setAttribute("position",new Vt(n,3)),g.setIndex(s),g.computeVertexNormals(),g=Vn(g),g.scale(.995,1,1),vg(g,!0);let x=new me;return x.setAttribute("position",new Vt(u,3)),x.setIndex(f),x.scale(.995,1,1),x.computeVertexNormals(),Pu={wing:g,le:Vn(x)},Pu}function iS(){let i=rs,t=[...Nu,...Nu.slice(0,-1).reverse().map(h=>[-h[0],h[1]])],e=t.length-1,n=i[0].z,s=i[i.length-1].z,r=[],o=[],a=[];for(let h of i)for(let u=0;u<=e;u++)r.push(t[u][0]*h.hw,h.bot+t[u][1]*(h.top-h.bot),h.z),o.push(u/e,1-(h.z-n)/(s-n));let l=e+1;for(let h=0;h<i.length-1;h++)for(let u=0;u<e;u++){let f=h*l+u,d=f+1,g=f+l,x=g+1;a.push(f,d,x,f,x,g)}for(let[h,u]of[[0,!1],[i.length-1,!0]]){let f=h*l,d=i[h],g=r.length/3;r.push(0,d.bot,d.z),o.push(.5,u?0:1);for(let x=0;x<e;x++)a.push(...u?[g,f+x,f+x+1]:[g,f+x+1,f+x])}let c=new me;return c.setAttribute("position",new Vt(r,3)),c.setAttribute("uv",new Vt(o,2)),c.setIndex(a),c.computeVertexNormals(),c}var Lu=null;function sS(){if(Lu)return Lu;let i=[],t=[],e=[],n=[],s=[],r=[],o=[];i.push(Vn(Wi(Dl($2,2),0,{capStart:!1}))),t.push(Vn(Wi(Dl(Z2,2),0,{capEnd:!1}))),i.push(Vn(Wi([{z:3.8,hw:.64,top:-.1,bot:-.86,n:2.6},{z:4.6,hw:.6,top:-.3,bot:-.8,n:2.6},{z:5.3,hw:.52,top:-.58,bot:-.76,n:2.6},{z:5.6,hw:.4,top:-.6,bot:-.72,n:2.4},{z:5.85,hw:.16,top:-.62,bot:-.68,n:2.2}],0,{capStart:!1}))),s.push(Vn(iS()));{let p=[...Nu,...Nu.slice(0,-1).reverse().map(y=>[-y[0],y[1]])],m=(y,M,S=1.03)=>{let b=ko(rs,y),v=M*(p.length-1),E=Math.min(p.length-2,Math.floor(v)),P=v-E,N=p[E][0]+(p[E+1][0]-p[E][0])*P,I=p[E][1]+(p[E+1][1]-p[E][1])*P,k=b.bot+(b.top-b.bot)*.35,K=b.bot+I*(b.top-b.bot);return new R(N*b.hw*S,k+(K-k)*S,y)},_=[];for(let y=0;y<=16;y++){let M=.08+.84*y/16,S=1-Math.abs(2*M-1);_.push(m(-3.42-.3*S,M))}t.push(Vn(new Wa(new ks(_),24,.045,5,!1)))}let{wing:a,le:l}=nS();t.push(l),i.push(...Le(Wi(Dl(J2,2),js,{capStart:!1}))),i.push(...Le(Iu(Wi(Dl(kd,2),js,{capStart:!1}),.5,1)));let c=[{z:-.66,hw:.64,top:.26,bot:-.68,n:2.6},{z:-.42,hw:.66,top:.3,bot:-.7,n:2.6}];t.push(...Le(Wi(c,js,{capStart:!1,capEnd:!1}))),n.push(...Le(xg(.56,.38,2.4,js,-.2,-.56)));{let p=kd[0],m=.13,_={hw:p.hw-m,top:p.top-m,bot:.66,n:2.8},y=Dl(kd,2),M=(S,b)=>{let v=ko(y,p.z+S);return{...v,hw:v.hw+b,top:v.top+b,bot:v.bot-b}};t.push(...Le(Iu(Wi([M(-.005,.012),M(.2,.014),M(.42,.008)],js,{capStart:!1,capEnd:!1}),2,1))),t.push(...Le(Iu(Wi([{...p,z:p.z-.004},{..._,z:p.z-.004}],js,{capStart:!1,capEnd:!1}),2,1))),n.push(...Le(Iu(Wi([{..._,z:p.z},{..._,z:p.z+.9,top:_.top-.12,bot:_.bot+.05}],js,{capStart:!1}),2,1)))}i.push(...Le(Wi([{z:.1,hw:.1,top:.55,bot:.35,n:.8},{z:.6,hw:.6,top:1,bot:-.15,n:.8},{z:1.3,hw:.8,top:1.15,bot:-.3,n:.8},{z:3.6,hw:.8,top:1.15,bot:-.3,n:.8},{z:4.4,hw:.56,top:1.08,bot:-.26,n:.8},{z:4.9,hw:.36,top:.95,bot:-.15,n:.8}],js+.5))),i.push(...Le(yg([1.8,1.3],[.4,.92],[[2.7,0],[4.85,1.62],[6,1.66],[5.95,1.3],[5.2,0]],.2))),i.push(...Le(yg([1.75,-.6],[.6,-.8],[[2.95,0],[4.55,1.22],[5.15,1.24],[4.95,0]],.17)));{let p=[[0,1.04],[.42,1.04],[.66,.98]];for(let M=140;M>=-140;M-=14){let S=.86+.24*Math.max(0,1-Math.abs(M)/30);p.push([er+Math.cos(M*Math.PI/180)*S,nr+Math.sin(M*Math.PI/180)*S])}p.push([.66,-.16],[.45,-.5],[0,-.5]);let m=new $n;[...p,...p.slice(1,-1).reverse().map(M=>[-M[0],M[1]])].forEach((M,S)=>S?m.lineTo(M[0],M[1]):m.moveTo(M[0],M[1])),m.closePath();let y=new Ki(m,{depth:.18,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04,bevelSegments:1});y.translate(0,0,5.08),e.push(Vn(y))}for(let[p,m,_,y,M]of[[er,nr,.8,20,0],[0,.66,.44,6,0],[0,-.1,.44,6,0]]){let S=new on(_*.92,y).rotateZ(M).translate(p,m,5.31),b=new Ei(_*.92,_*1.04,y).rotateZ(M).translate(p,m,5.315);p?(n.push(...Le(S)),t.push(...Le(b))):(n.push(Vn(S)),t.push(Vn(b)))}for(let p of[.66,-.1])for(let m=-3;m<=3;m++){if(Math.abs(m)<=1)continue;let _=new Te(.62-Math.abs(m)*.06,.025,.02).translate(0,p+m*.1,5.33);t.push(Vn(_))}t.push(...Le(Wi([{z:4.9,hw:.68,top:1.18,bot:-.36,n:2.8},{z:5.32,hw:.68,top:1.16,bot:-.34,n:2.8}],er,{capStart:!1,capEnd:!1}).translate(0,0,0)));let h=ti([[.66,5.3],[.66,5.42],[.62,5.44],[.62,5.6],[.6,5.62],[.58,6],[.54,6.08],[.47,6.06],[.47,5.7]],16);e.push(...Le(h.clone().translate(er,nr,0))),n.push(...Le(xg(.47,.47,2,er,nr,5.66,!0))),o.push(...Le(new on(.44,20).translate(er,nr,5.74))),r.push(...Le(new Ei(.44,.47,20).translate(er,nr,5.75)));let u=ti([[.31,5.28],[.32,5.48],[.27,5.5],[.24,5.38]],14);for(let p of[.66,-.1])e.push(Vn(u.clone().translate(0,p,0))),o.push(Vn(new on(.25,16).translate(0,p,5.42)));for(let p of[1,-1]){let m=new on(.1,3);m.rotateZ(p>0?0:Math.PI),r.push(Vn(m.translate(p*2.36,nr+.02,5.33)))}let f=Or;t.push(...Le(ti([[.02,-2.85],[.18,-2.72],[.26,-2.4],[.27,-1.6],[.22,-1.2],[.02,-1.05]],14).translate(f.x,f.y,0))),r.push(...Le(ti([[.275,-2.05],[.275,-1.95]],14).translate(f.x,f.y,0))),t.push(...Le(ti([[.065,f.muzzle],[.075,f.muzzle+.15],[.075,-2.6]],8).translate(f.x,f.y,0))),t.push(...Le(ti([[.1,f.muzzle-.02],[.1,f.muzzle+.14]],8).translate(f.x,f.y,0))),t.push(...Le(ti([[.1,f.muzzle+.5],[.1,f.muzzle+.62]],8).translate(f.x,f.y,0))),r.push(...Le(ti([[.09,f.muzzle+.3],[.09,f.muzzle+.42]],8).translate(f.x,f.y,0))),r.push(...Le(new on(.05,8).rotateY(Math.PI).translate(f.x,f.y,f.muzzle-.025)));let d=zr;i.push(...Le(ti([[.2,.62],[.3,.95],[.31,2.5],[.26,2.8],[.02,2.85]],14).translate(d.x,d.y,0))),t.push(...Le(ti([[.02,.5],[.22,.55],[.31,.8],[.32,1.05],[.29,1.08]],14).translate(d.x,d.y,0))),t.push(...Le(ti([[.25,2.55],[.27,2.8],[.2,3.05],[.02,3.1]],12).translate(d.x,d.y,0))),t.push(...Le(ti([[.08,d.muzzle],[.085,d.muzzle+.2],[.085,.6]],8).translate(d.x,d.y,0))),t.push(...Le(ti([[.11,d.muzzle-.02],[.11,d.muzzle+.14]],8).translate(d.x,d.y,0))),t.push(...Le(ti([[.12,d.muzzle+.48],[.12,d.muzzle+.6]],8).translate(d.x,d.y,0))),r.push(...Le(ti([[.1,d.muzzle+.3],[.1,d.muzzle+.42]],8).translate(d.x,d.y,0))),r.push(...Le(new on(.06,8).rotateY(Math.PI).translate(d.x,d.y,d.muzzle-.025))),r.push(...Le(new Jn(.24,.04,6,18).translate(d.x,d.y,.52))),o.push(...Le(new on(.18,16).rotateY(Math.PI).translate(d.x,d.y,.48))),o.push(...Le(new on(.2,16).translate(d.x,d.y,3.11)));let g=new Te(.12,.62,1.6);return g.translate(d.x,d.y+.44,1.75),i.push(...Le(g)),Lu={hull:nn([vg(nn(i)),a]),dark:nn(t),plate:nn(e),black:nn(n),glass:nn(s),glow:nn(r),nozzle:nn(o)},Lu}function Mg(){let i=tS(),t=sS(),e=new Ee,n=new Ut({color:16777215,map:i.map,emissive:16777215,emissiveMap:i.emissive,emissiveIntensity:1.6,metalness:.15,roughness:.6,envMapIntensity:.6}),s=new Ut({color:4079173,metalness:.55,roughness:.5,side:Qe}),r=new Ut({color:3421242,metalness:.5,roughness:.55,flatShading:!0}),o=new Ut({color:921105,metalness:.2,roughness:.85,side:Qe}),a=new Ut({color:16777215,map:i.canopy,metalness:.1,roughness:.24,envMapIntensity:.45,emissive:16777215,emissiveMap:i.canopy,emissiveIntensity:.2}),l=new Ut({color:4198416,emissive:16723992,emissiveIntensity:2.2}),c=new Ut({color:2098694,emissive:16777215,emissiveMap:i.nozzle,emissiveIntensity:1.8,side:Qe});for(let[u,f]of[["hull",n],["dark",s],["plate",r],["black",o],["glass",a],["glow",l],["nozzle",c]])e.add(new Nt(t[u],f));let h=[];for(let u of[1,-1]){let f=Tn(16728096,1.6);f.position.set(u*er,nr,6.3),e.add(f),h.push(f)}return e.userData.engines=h,e.userData.muzzles=[new R(Or.x,Or.y,Or.muzzle-.05),new R(-Or.x,Or.y,Or.muzzle-.05),new R(zr.x,zr.y,zr.muzzle-.05),new R(-zr.x,zr.y,zr.muzzle-.05)],e.userData.missileMuzzle=new R(0,-1,-2),e}var ir=Rt.planet,Wd=new R(0,-(ir.radius+ir.atmosphere+ir.clearance),0),Sg=new R;function rS(i){return Sg.subVectors(i,Wd).length()-ir.radius}function Hr(i){return rS(i)-ir.atmosphere}function Ul(i,t){return t.subVectors(Wd,i).normalize()}var oS=`
  varying vec2 vNdc;
  void main() {
    vNdc = position.xy;
    gl_Position = vec4(position.xy, 1.0, 1.0); // ganz hinten (Tiefe 1): nur dort sichtbar, wo nichts anderes ist
  }
`,aS=`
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
`,Uu=class{constructor(t,e){this.uniforms={uInvProj:{value:new fe},uCamWorld:{value:new fe},uUp:{value:new R(0,1,0)},uH:{value:1e5},uR:{value:ir.radius},uA:{value:ir.atmosphere},uSun:{value:e.clone().normalize()},uAxis:{value:new R(0,.57,.82).normalize()},uTime:{value:0}},this.mesh=new Nt(new ii(2,2),new an({uniforms:this.uniforms,vertexShader:oS,fragmentShader:aS,transparent:!0,premultipliedAlpha:!0,blending:ih,blendSrc:sh,blendDst:ja,depthWrite:!1,depthTest:!0,fog:!1})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-8,t.add(this.mesh)}update(t,e){let n=this.uniforms;t.updateMatrixWorld(),n.uInvProj.value.copy(t.projectionMatrixInverse),n.uCamWorld.value.copy(t.matrixWorld);let s=Sg.subVectors(t.position,Wd),r=s.length();n.uUp.value.copy(s).divideScalar(r),n.uH.value=Math.max(1,r-ir.radius),n.uTime.value=e}};var Qo=new R(0,0,-1),Zd=new R(0,1,0),Xi=new R,Gr=new R,hn=new R,Xd=new R,jo=new Ke,Cg=new ni,bg=new fe;function qi(i,t,e,n){Xi.subVectors(t,i);let s=Xi.lengthSq(),r=0;return s>0&&(r=Math.max(0,Math.min(1,Gr.subVectors(e,i).dot(Xi)/s))),hn.copy(i).addScaledVector(Xi,r),hn.distanceToSquared(e)<=n*n}var Eg=20,lS=[],ta=class{constructor(t){this.group=t,this.colliders=t.userData.colliders,this.hangarBox=t.userData.hangar,this.scale=t.scale.x,this.radius=t.userData.radius*this.scale,this.center=new R,this.inv=new fe,this.normalMat=new _e,this.buildGrid(),this.refresh()}buildGrid(){let t=this.colliders;if(!t||t.length<24){this.grid=null;return}let e=Eg,n=new R(1/0,1/0,1/0),s=new R(-1/0,-1/0,-1/0);for(let h of t)n.min(h.min),s.max(h.max);n.subScalar(e),s.addScalar(e);let r=[12,12,12],o=new R().subVectors(s,n),a=[o.x/r[0],o.y/r[1],o.z/r[2]],l=new Array(r[0]*r[1]*r[2]);for(let h=0;h<l.length;h++)l[h]=[];let c=(h,u)=>Math.max(0,Math.min(r[u]-1,Math.floor((h-n.getComponent(u))/a[u])));for(let h of t){let u=c(h.min.x-e,0),f=c(h.max.x+e,0),d=c(h.min.y-e,1),g=c(h.max.y+e,1),x=c(h.min.z-e,2),p=c(h.max.z+e,2);for(let m=u;m<=f;m++)for(let _=d;_<=g;_++)for(let y=x;y<=p;y++)l[(m*r[1]+_)*r[2]+y].push(h)}this.grid={min:n,max:s,n:r,cell:a,cells:l}}candidates(t,e){let n=this.grid;if(!n||e>Eg)return this.colliders;if(t.x<n.min.x||t.y<n.min.y||t.z<n.min.z||t.x>=n.max.x||t.y>=n.max.y||t.z>=n.max.z)return lS;let s=Math.min(n.n[0]-1,Math.floor((t.x-n.min.x)/n.cell[0])),r=Math.min(n.n[1]-1,Math.floor((t.y-n.min.y)/n.cell[1])),o=Math.min(n.n[2]-1,Math.floor((t.z-n.min.z)/n.cell[2]));return n.cells[(s*n.n[1]+r)*n.n[2]+o]}refresh(){this.group.updateMatrixWorld(!0),this.inv.copy(this.group.matrixWorld).invert(),this.normalMat.setFromMatrix4(this.group.matrixWorld),this.group.getWorldPosition(this.center)}near(t,e=0){let n=this.radius+e;return t.distanceToSquared(this.center)<n*n}toLocal(t,e){return e.copy(t).applyMatrix4(this.inv)}pointInside(t,e=0){if(!this.near(t,e))return!1;let n=this.toLocal(t,Xi);e/=this.scale;for(let s of this.candidates(n,e))if(n.x>s.min.x-e&&n.x<s.max.x+e&&n.y>s.min.y-e&&n.y<s.max.y+e&&n.z>s.min.z-e&&n.z<s.max.z+e)return!0;return!1}pushOut(t,e){if(!this.near(t,e+5))return null;let n=this.toLocal(t,Gr);e/=this.scale;let s=null;for(let r=0;r<3;r++){let o=null;for(let a of this.candidates(n,e)){if(n.x<=a.min.x-e||n.x>=a.max.x+e||n.y<=a.min.y-e||n.y>=a.max.y+e||n.z<=a.min.z-e||n.z>=a.max.z+e)continue;let l=[[n.x-(a.min.x-e),-1,0,0],[a.max.x+e-n.x,1,0,0],[n.y-(a.min.y-e),0,-1,0],[a.max.y+e-n.y,0,1,0],[n.z-(a.min.z-e),0,0,-1],[a.max.z+e-n.z,0,0,1]],c=l[0];for(let h of l)h[0]<c[0]&&(c=h);o=c;break}if(!o)break;n.x+=o[1]*o[0],n.y+=o[2]*o[0],n.z+=o[3]*o[0],s=new R(o[1],o[2],o[3])}return s?(t.copy(n).applyMatrix4(this.group.matrixWorld),s.applyMatrix3(this.normalMat).normalize()):null}inHangar(t){if(!this.near(t))return!1;let e=this.toLocal(t,Xi),n=this.hangarBox;return e.x>n.min.x&&e.x<n.max.x&&e.y>n.min.y&&e.y<n.max.y&&e.z>n.min.z&&e.z<n.max.z}},Fu=class{constructor(t){this.mesh=Hd("leader"),this.type="player",this.name="Falke 1",t.add(this.mesh),this.radius=Rt.player.radius,this.vel=new R,this.angVel=new R,this.lives=Rt.player.lives,this.score=0,this.reset()}get pos(){return this.mesh.position}get quat(){return this.mesh.quaternion}forward(t=new R){return t.copy(Qo).applyQuaternion(this.mesh.quaternion)}reset(){this.alive=!0,this.shield=Rt.player.shieldMax,this.hull=Rt.player.hullMax,this.missiles=Rt.missile.max,this.heat=0,this.overheated=!1,this.laserCd=0,this.missileCd=0,this.muzzleIdx=0,this.speed=0,this.throttle=0,this.input={pitch:0,yaw:0,roll:0},this.boost=Rt.player.boostMax,this.boosting=!1,this.drifting=!1,this.driftAfter=0,this.moveDir=this.moveDir||new R,this.moveDir.set(0,0,0),this.power=[2,2,2],this.powerTarget=[2,2,2],this.powerMode="balance",this.countermeasures=Rt.countermeasure.max,this.cmCd=0,this.lockWarn=0,this.jamUntil=0,this.inHangar=!1,this.lastDamage=-99,this.target=null,this.vel.set(0,0,0),this.angVel.set(0,0,0),this.mesh.visible=!0}spawnAt(t,e){this.reset(),this.mesh.position.copy(t),this.mesh.quaternion.setFromUnitVectors(Qo,e.clone().normalize())}powerFactor(t){return this.power[t]/2}setPower(t){let e=Rt.power.presets[t];e&&(this.powerMode=t,this.powerTarget=e.slice())}get engineMul(){return 1-Rt.power.speedPerFactor+Rt.power.speedPerFactor*this.powerFactor(0)}get weaponMul(){return 1-Rt.power.damagePerFactor+Rt.power.damagePerFactor*this.powerFactor(1)}get maxShield(){return Rt.player.shieldMax*(1-Rt.power.shieldPerFactor+Rt.power.shieldPerFactor*this.powerFactor(2))}getWorldPos(t){return t.copy(this.mesh.position)}maneuver(){let t=Rt.player;if(this.boosting)return t.turnAtBoost;let e=this.speed/t.maxSpeed,[n,s]=t.sweetSpot;return e<n?.85+.15*(e/n):e<=s?1:1-(1-t.turnAtFull)*Math.min(1,(e-s)/(1-s))}updateFlight(t,e,n){let s=Rt.player,r=Rt.drift,o=n.sensitivity,a=n.invertPitch?-1:1;for(let S=0;S<3;S++){let b=this.powerTarget[S]-this.power[S];this.power[S]+=Math.sign(b)*Math.min(Math.abs(b),Rt.power.blend*t)}let l=e.value("brake")>.3;e.value("boost")>.3&&l&&this.boost>0&&!this.inHangar&&(this.drifting||this.speed>r.minSpeed)?(this.drifting||this.forward(this.moveDir),this.drifting=!0):(this.drifting&&(this.driftAfter=.7),this.drifting=!1);let h=this.drifting?r.turnMul:this.maneuver(),u=e.axis("pitchUp","pitchDown")*s.pitchRate*o*a*h,f=e.axis("yawLeft","yawRight")*s.yawRate*o*h,d=e.axis("rollLeft","rollRight")*s.rollRate*o;this.input={pitch:u/s.pitchRate,yaw:f/s.yawRate,roll:d/s.rollRate};let g=1-Math.exp(-8*t);this.angVel.x+=(u-this.angVel.x)*g,this.angVel.y+=(f-this.angVel.y)*g,this.angVel.z+=(d-this.angVel.z)*g,jo.setFromEuler(Cg.set(this.angVel.x*t,this.angVel.y*t,this.angVel.z*t,"XYZ")),this.mesh.quaternion.multiply(jo).normalize();let x=this.engineMul;this.throttle+=e.axis("throttleUp","throttleDown")*.7*t,l&&!this.drifting&&(this.throttle-=1.2*t),this.throttle=Math.max(0,Math.min(1,this.throttle));let p=this.throttle*s.maxSpeed*x;if(this.boosting=!1,this.drifting)this.boost=Math.max(0,this.boost-r.boostDrain*t),this.speed=Math.max(0,this.speed-r.decel*t);else{e.value("boost")>.3&&this.boost>0?(p=s.boostSpeed*x,this.boosting=!0,this.boost=Math.max(0,this.boost-s.boostDrain*t)):this.boost=Math.min(s.boostMax,this.boost+s.boostRegen*this.powerFactor(0)*t),l&&(p=0);let S=(this.boosting?s.accel*1.8:s.accel)*(l?1.5:1);this.speed<p?this.speed=Math.min(p,this.speed+S*t):this.speed=Math.max(p,this.speed-S*t)}let m=this.forward(Xd);this.drifting||(this.driftAfter>0&&this.moveDir.lengthSq()>.5?(this.driftAfter-=t,this.moveDir.lerp(m,1-Math.exp(-5*t)),this.moveDir.lengthSq()<.01?this.moveDir.copy(m):this.moveDir.normalize()):this.moveDir.copy(m)),this.vel.copy(this.moveDir).multiplyScalar(this.speed),this.mesh.position.addScaledVector(this.vel,t);let _=.5+this.speed/s.boostSpeed*1.6+(this.boosting?.9:0);for(let S of this.mesh.userData.engines)S.scale.setScalar(_*(.9+Math.random()*.2));let y=this.boosting||this.inHangar?0:1,M=this.mesh.userData;if(M.setFoil){let S=1.6*t;M.foil+=Math.max(-S,Math.min(S,y-M.foil)),M.setFoil(M.foil*M.foil*(3-2*M.foil))}}muzzleWorld(t,e){return e.copy(this.mesh.userData.muzzles[t]).applyMatrix4(this.mesh.matrixWorld)}},cn=new R,Ps=new R,kr=new R,Tg=new R;function wg(i,t){return i.fwd?t.copy(i.fwd):i.forward?i.forward(t):t.set(0,0,-1)}var Bu=class{constructor(t,e,n){this.scene=t,this.mesh=e,t.add(e),this.radius=n.radius,this.turnRate=n.turnRate,this.cruise=n.speed,this.maxSpeed=n.maxSpeed,this.fireRange=n.fireRange,this.laserSpeed=n.laserSpeed,this.alive=!0,this.speed=40,this.fwd=new R(0,0,-1),this.prevFwd=new R(0,0,-1),this.vel=new R,this.target=null,this.mode="idle",this.timer=0,this.evadeTimer=0,this.evadeCd=1+Math.random()*2,this.evadeDir=new R,this.mergeTimer=0,this.mergeSide=new R,this.fireCd=1+Math.random(),this.skill=.75+Math.random()*.4,this.lastHit=-99}get pos(){return this.mesh.position}getWorldPos(t){return t.copy(this.mesh.position)}forward(t=new R){return t.copy(this.fwd)}steer(t,e,n){let s=this.fwd.angleTo(t);if(s<1e-4)return;let r=Math.min(1,e*n/s);this.fwd.lerp(t,r).normalize()}startEvade(t=1.4+Math.random()*1.2){this.evadeCd>0||(this.evadeTimer=t,this.evadeCd=t+2.5+Math.random()*2.5,cn.set(Math.random()-.5,Math.random()-.5,Math.random()-.5),cn.addScaledVector(this.fwd,-cn.dot(this.fwd)).normalize(),this.evadeDir.copy(this.fwd).multiplyScalar(.25).add(cn).normalize())}threatenedBy(t){for(let e of t){if(!e||!e.alive)continue;cn.subVectors(this.pos,e.pos);let n=cn.length();if(!(n>520||n<1)&&wg(e,Ps).dot(cn.divideScalar(n))>.96)return e}return null}pursue(t,e,n){let s=cn.subVectors(t.pos,this.pos),r=s.length(),o=Ps.copy(s).divideScalar(r||1),a=wg(t,kr),l=t.vel||Tg.set(0,0,0),c=t.speed!==void 0?t.speed:l.length(),u=Tg.copy(t.pos).addScaledVector(l,r/this.laserSpeed*this.skill).sub(this.pos),f=u.length();u.divideScalar(f||1);let d=this.fwd.dot(u),g=-a.dot(o),x=this.cruise;if(this.canFire=r<this.fireRange&&d>.993,this.mergeTimer>0)return e.copy(this.mergeSide),x=this.cruise,this.canFire=!1,x;if(r<320&&g>.55&&this.fwd.dot(o)>.4)return this.mergeTimer=1.6+Math.random()*.8,kr.set(Math.random()-.5,Math.random()-.5,Math.random()-.5),kr.addScaledVector(o,-kr.dot(o)).normalize(),this.mergeSide.copy(o).multiplyScalar(.35).add(kr).normalize(),e.copy(this.mergeSide),x;if(r>900)e.copy(u),x=this.maxSpeed;else{let p=kr.copy(t.pos).addScaledVector(a,-110).sub(this.pos).normalize(),m=d>.95?1:.55;e.copy(p).multiplyScalar(1-m).addScaledVector(u,m).normalize(),d>.7&&r<420?x=di.clamp(c+(r-170)*.25,35,this.maxSpeed):g<-.3?x=this.maxSpeed*.95:x=this.cruise*.85}return x}strafe(t,e,n){let s=cn.subVectors(t,this.pos),r=s.length();return s.divideScalar(r||1),this.mode==="egress"?(e.copy(this.evadeDir),this.canFire=!1,this.timer<=0&&(this.mode="attack"),this.maxSpeed):(e.copy(s),this.canFire=r<n+this.fireRange&&this.fwd.dot(s)>.985,r<n+160&&(this.mode="egress",this.timer=4+Math.random()*2,Ps.set(Math.random()-.5,Math.random()-.5,Math.random()-.5),Ps.addScaledVector(s,-Ps.dot(s)).normalize(),this.evadeDir.copy(s).multiplyScalar(-.6).add(Ps).normalize()),r>1200?this.maxSpeed:this.cruise)}avoid(t,e,n,s){let r=50+this.speed*.9;for(let a of e.hulls)a.near(this.pos,200)&&(cn.copy(this.pos).addScaledVector(this.fwd,r),a.pointInside(cn,18)&&a!==n&&(Ps.subVectors(this.pos,a.center).normalize(),t.addScaledVector(Ps,2.5).normalize(),this.mergeTimer=0));if(s)for(let a of s){if(a===this||!a.alive)continue;cn.subVectors(this.pos,a.pos);let l=cn.length();l<30&&l>.01&&t.addScaledVector(cn,(30-l)/(30*l)).normalize()}let o=Hr(this.pos);o<700&&t.addScaledVector(Ul(this.pos,cn),-3*(1-o/700)).normalize(),this.pos.length()>Rt.arenaRadius-300&&t.copy(this.pos).negate().normalize()}move(t,e,n,s,r=1){this.steer(t,this.turnRate*r,n),this.speed+=(e-this.speed)*Math.min(1,1.2*n),this.vel.copy(this.fwd).multiplyScalar(this.speed),this.pos.addScaledVector(this.vel,n);for(let l of s.hulls)l.pushOut(this.pos,this.radius);let o=cn.subVectors(this.fwd,this.prevFwd).divideScalar(Math.max(n,.001));this.prevFwd.copy(this.fwd);let a=Ps.set(0,1,0).applyQuaternion(this.mesh.quaternion);a.addScaledVector(o,.8).addScaledVector(this.fwd,-a.dot(this.fwd)).normalize(),bg.lookAt(kr.set(0,0,0),this.fwd,a),jo.setFromRotationMatrix(bg),this.mesh.quaternion.slerp(jo,Math.min(1,7*n)),this.mesh.updateMatrixWorld()}fireAt(t,e,n,s,r){let a=this.mesh.userData.muzzles;this.muzzleIdx=((this.muzzleIdx||0)+1)%a.length;let l=a[this.muzzleIdx].clone().applyMatrix4(this.mesh.matrixWorld);cn.copy(e);let c=.03/this.skill;cn.x+=(Math.random()-.5)*c,cn.y+=(Math.random()-.5)*c,cn.z+=(Math.random()-.5)*c,cn.normalize(),n.fire(l,cn,r,1.5,s,this.team),t.audio.laser(this.team==="enemy",l.distanceTo(t.camera.position))}updateEngines(){let t=.5+this.speed/this.maxSpeed*1.4;for(let e of this.mesh.userData.engines||[])e.scale.setScalar(t*1.6*(.9+Math.random()*.2))}},cS=0,Ou=class extends Bu{constructor(t,e,n){let s=Rt.enemyFighter;super(t,Mg(),{radius:s.radius,turnRate:s.turnRate,speed:s.speed,maxSpeed:s.maxSpeed,fireRange:s.fireRange,laserSpeed:s.laserSpeed}),this.id=++cS,this.team="enemy",this.cruiser=e,this.type="fighter",this.bomber=!!(n&&n.station&&n.station.alive&&Math.random()<s.bomberShare),this.name=this.bomber?"Blutfalke-Bomber":"Blutfalke-J\xE4ger",this.hp=s.hp,this.maxHp=this.hp,this.mode="launch",this.timer=2.2,this.retarget=0,this.lock=0,this.missileCd=6+Math.random()*8;let r=e.group.userData.launch,o=r.pos.clone().add(new R((Math.random()-.5)*20,0,(Math.random()-.5)*40));o.applyMatrix4(e.group.matrixWorld),this.mesh.position.copy(o),this.fwd.copy(r.dir).transformDirection(e.group.matrixWorld),this.prevFwd.copy(this.fwd),this.mesh.quaternion.setFromUnitVectors(Qo,this.fwd),this.speed=60}damage(t,e){this.alive&&(this.hp-=t,this.lastHit=e.time,this.hp<=0?(this.alive=!1,e.onFighterDestroyed(this)):Math.random()<.6&&this.startEvade())}chooseTarget(t){if(this.bomber&&t.station&&t.station.alive)return t.station;let e=null,n=1/0;for(let s of t.friendlies()){let r=s.pos.distanceTo(this.pos)*(s===t.player?.75:1);r<n&&(n=r,e=s)}return e}update(t,e){let n=Rt.enemyFighter,s=Gr;this.timer-=t,this.fireCd-=t,this.evadeCd-=t,this.evadeTimer-=t,this.mergeTimer-=t,this.retarget-=t,this.missileCd-=t;let r=this.cruise;this.canFire=!1;let o=!1;if(this.mode==="launch")s.copy(this.fwd),r=n.speed,this.timer<=0&&(this.mode="attack");else{(this.retarget<=0||!this.target||!this.target.alive||this.target===e.player&&e.playerInOwnHangar)&&(this.target=this.chooseTarget(e),this.retarget=4+Math.random()*3),this.evadeTimer<=0&&Math.random()<t*1.5&&this.threatenedBy(e.friendlies())&&this.startEvade();let a=this.target;if(this.evadeTimer>0)s.copy(this.evadeDir),r=this.maxSpeed,Math.random()<t*.8&&this.evadeDir.applyAxisAngle(this.fwd,Math.PI*(.5+Math.random()));else if(a)if(a.type==="station")r=this.strafe(a.center,s,a.size),this.canFire&&this.fireCd<=0&&(this.fireCd=n.fireCooldown*(.7+Math.random()*.5),this.fireAt(e,hn.subVectors(a.center,this.pos).normalize(),e.enemyLasers,n.laserDamage,n.laserSpeed));else{if(r=this.pursue(a,s,t),this.canFire&&this.fireCd<=0){this.fireCd=n.fireCooldown*(.8+Math.random()*.6);let l=a.pos.distanceTo(this.pos);hn.copy(a.pos).addScaledVector(a.vel,l/n.laserSpeed*this.skill).sub(this.pos).normalize(),this.fireAt(e,hn,e.enemyLasers,n.laserDamage,n.laserSpeed)}if(a===e.player&&!this.bomber&&e.player.alive&&!e.player.inHangar){let l=Rt.enemyMissile;hn.subVectors(a.pos,this.pos);let c=hn.length();!(e.time<(e.player.jamUntil||0))&&c<l.lockRange&&this.fwd.dot(hn.divideScalar(c||1))>l.lockCone&&(o=!0,this.lock+=t,this.lock>=l.lockTime&&this.missileCd<=0&&e.fireEnemyMissile(this)&&(this.lock=0,this.missileCd=l.cooldown*(.8+Math.random()*.5)))}}else{hn.subVectors(this.cruiser.center,this.pos);let l=hn.length();s.copy(hn).normalize(),l<this.cruiser.hull.radius+300&&s.cross(Zd).normalize(),r=this.cruise*.8}}o?e.player&&(e.player.lockWarn=Math.max(e.player.lockWarn,Math.min(1,this.lock/Rt.enemyMissile.lockTime))):this.lock=Math.max(0,this.lock-t*2),this.avoid(s,e,this.mode==="launch"?this.cruiser.hull:null,e.fighters),this.move(s,r,t,e,this.evadeTimer>0?1.25:1),this.updateEngines()}dispose(){this.wrecked||this.scene.remove(this.mesh)}},Rg=[[-26,2,22],[26,2,22],[-52,4,44],[52,4,44]],zu=class extends Bu{constructor(t,e){let n=Rt.wingman;super(t,Hd("wing"),{radius:n.radius,turnRate:n.turnRate,speed:n.speed,maxSpeed:n.maxSpeed,fireRange:n.fireRange,laserSpeed:Rt.laser.speed}),this.index=e,this.team="friend",this.type="wingman",this.name=n.callsigns[e]||"Falke "+(e+2),this.shield=n.shield,this.hull=n.hull,this.hp=n.shield+n.hull,this.maxHp=this.hp,this.order="cover",this.orderTarget=null,this.kills=0,this.skill=.85+Math.random()*.25}dock(t,e,n){this.mesh.position.copy(t),this.fwd.copy(e),this.prevFwd.copy(e),this.launchDir=n.clone(),this.mesh.quaternion.setFromUnitVectors(Qo,e),this.mode="docked",this.speed=0,this.vel.set(0,0,0),this.mesh.userData.setFoil&&(this.mesh.userData.foil=0,this.mesh.userData.setFoil(0)),this.mesh.updateMatrixWorld()}launch(t){this.mode="launchWait",this.timer=t}damage(t,e){!this.alive||this.mode==="docked"||(this.lastHit=e.time,this.shield>0?(this.shield-=t,this.shield<0&&(this.hull+=this.shield,this.shield=0)):this.hull-=t,this.hp=Math.max(0,this.shield)+Math.max(0,this.hull),this.hull<=0?(this.alive=!1,e.onWingmanDestroyed(this)):Math.random()<.5&&this.startEvade())}chooseTarget(t){let e=t.fighters.filter(u=>u.alive),n=t.player,s=(u,f,d=null)=>{let g=null,x=f;for(let p of e){if(d&&!d(p))continue;let m=p.pos.distanceTo(u);m<x&&(x=m,g=p)}return g};if(this.order==="attack"&&this.orderTarget&&this.orderTarget.alive)return this.orderTarget;this.order==="attack"&&(this.order="free");let r=n.alive&&!t.playerInOwnHangar;if(this.order==="cover"&&r)return s(n.pos,900,u=>u.target===n)||s(this.pos,600,u=>u.target===this);if(this.order==="defend"&&t.station&&t.station.alive)return s(t.station.center,2200)||s(this.pos,1200);let o=t.station&&t.station.alive?s(t.station.center,1100):null,a=n.alive?s(n.pos,700,u=>u.target===n):null,l=s(this.pos,900);if(l)return l;let c=s(this.pos,3200),h=[a,o,c].filter(Boolean);return h.length?h[this.index%h.length]:null}update(t,e){let n=Rt.wingman,s=Gr,r=e.player;this.timer-=t,this.fireCd-=t,this.evadeCd-=t,this.evadeTimer-=t,this.mergeTimer-=t,this.retarget=(this.retarget||0)-t,this.canFire=!1;let o=this.cruise;if(this.mode==="docked"){this.updateEngines();return}if(this.mode==="launchWait"){this.timer<=0&&(this.mode="launch",this.timer=5),this.updateEngines();return}if(this.mode==="launch"){s.copy(this.launchDir),o=n.speed,this.speed=Math.min(this.speed+35*t,n.speed),this.timer<=0&&!e.carrier.inHangar(this.pos)&&(this.mode="fly"),this.fwd.copy(this.launchDir),this.vel.copy(this.fwd).multiplyScalar(this.speed),this.pos.addScaledVector(this.vel,t),this.mesh.updateMatrixWorld(),this.updateEngines(),this.updateFoil(t,0);return}if(this.evadeTimer<=0&&Math.random()<t*1.2&&this.threatenedBy(e.fighters)&&this.startEvade(),this.retarget<=0||!this.target||!this.target.alive){let c=this.target;c&&c.alive&&c.type==="fighter"&&c.pos.distanceTo(this.pos)<1e3&&(this.order!=="attack"||c===this.orderTarget)||(this.target=this.chooseTarget(e)),this.retarget=2+Math.random()*1.5}let a=this.target;if(this.evadeTimer>0)s.copy(this.evadeDir),o=this.maxSpeed;else if(a&&a.type==="fighter"){if(o=this.pursue(a,s,t),this.canFire&&this.fireCd<=0){this.fireCd=n.fireCooldown*(.8+Math.random()*.5);let c=a.pos.distanceTo(this.pos);hn.copy(a.pos).addScaledVector(a.vel,c/Rt.laser.speed).sub(this.pos).normalize(),this.fireAt(e,hn,e.wingLasers,n.laserDamage,Rt.laser.speed)}}else if(a){let c=a.getWorldPos(Xd);o=this.strafe(c,s,(a.radius||10)+40),this.canFire&&this.fireCd<=0&&(this.fireCd=n.fireCooldown,this.fireAt(e,hn.subVectors(c,this.pos).normalize(),e.wingLasers,n.laserDamage,Rt.laser.speed))}else if(r.alive&&!e.playerInOwnHangar){let c=Rg[this.index%Rg.length],h=hn.set(c[0],c[1],c[2]).applyQuaternion(r.quat).add(r.pos),u=r.forward(Xd);h.addScaledVector(u,40);let f=h.sub(this.pos),d=f.length();s.copy(f).divideScalar(d||1),d<60&&s.lerp(u,1-d/60).normalize();let g=f.dot(u);this.catchUp=d>250,o=di.clamp(r.speed+g*.6,20,this.catchUp?Rt.player.boostSpeed:this.maxSpeed),r.boosting&&(o=Math.max(o,r.speed))}else{let c=e.station&&e.station.alive?e.station.center:e.carrier.center;hn.subVectors(c,this.pos),s.copy(hn).normalize(),hn.length()<900&&s.cross(Zd).normalize()}if(this.avoid(s,e,null,e.wingmen),r.alive){hn.subVectors(this.pos,r.pos);let c=hn.length();c<18&&c>.01&&s.addScaledVector(hn,1/c).normalize()}let l=r.boosting||this.catchUp&&!a&&this.evadeTimer<=0;(a||this.evadeTimer>0)&&(this.catchUp=!1),this.move(s,Math.min(o,l?Rt.player.boostSpeed:this.maxSpeed),t,e,this.evadeTimer>0?1.25:1),this.updateEngines(),this.updateFoil(t,a||this.evadeTimer>0?1:r.boosting?0:1),e.time-this.lastHit>3&&(this.shield=Math.min(n.shield,this.shield+10*t)),this.hp=Math.max(0,this.shield)+Math.max(0,this.hull)}updateFoil(t,e){let n=this.mesh.userData;if(!n.setFoil)return;let s=1.6*t;n.foil+=Math.max(-s,Math.min(s,e-n.foil)),n.setFoil(n.foil*n.foil*(3-2*n.foil))}dispose(){this.wrecked||this.scene.remove(this.mesh)}},qd=class{constructor(t,e){this.cruiser=t,this.type="turret",this.name="Gesch\xFCtzturm",this.mesh=Mm(),this.mesh.position.set(...e.pos),this.mesh.quaternion.setFromUnitVectors(Zd,new R(...e.up));let n=1.5;this.mesh.scale.setScalar(n/t.group.scale.x),t.group.add(this.mesh),this.radius=6*n,this.hp=Rt.cruiser.turretHp,this.maxHp=this.hp,this.alive=!0,this.cd=Math.random()*Rt.cruiser.turretCooldown,this.worldPos=new R,this.inv=new fe}refresh(){this.mesh.updateMatrixWorld(!0),this.mesh.localToWorld(this.worldPos.set(0,5,0)),this.inv.copy(this.mesh.matrixWorld).invert()}getWorldPos(t){return t.copy(this.worldPos)}damage(t,e){this.alive&&(this.hp-=t,this.hp<=0&&(this.alive=!1,this.mesh.userData.head.visible=!1,e.onTurretDestroyed(this)))}update(t,e){if(!this.alive)return;this.cd-=t;let n=null,s=Rt.cruiser.turretRange;for(let f of e.friendlies()){let d=this.worldPos.distanceTo(f.pos);d<s&&(s=d,n=f)}if(!n)return;let r=s/420,o=Xi.copy(n.pos).addScaledVector(n.vel,r*.85),a=Gr.copy(o).applyMatrix4(this.inv);a.y-=5;let l=this.mesh.userData.head,c=this.mesh.userData.barrels;l.rotation.y=Math.atan2(-a.x,-a.z);let h=Math.hypot(a.x,a.z),u=Math.atan2(a.y,h);if(c.rotation.x=Math.max(-.05,u),!(u<.04)&&this.cd<=0){this.cd=Rt.cruiser.turretCooldown*(.7+Math.random()*.6);let f=hn.subVectors(o,this.worldPos).normalize();f.x+=(Math.random()-.5)*.03,f.y+=(Math.random()-.5)*.03,f.z+=(Math.random()-.5)*.03,f.normalize();let d=this.worldPos.clone().addScaledVector(f,9);e.fireTurretLaser(d,f,Rt.cruiser.turretDamage)}}},Yd=class{constructor(t){this.cruiser=t,this.type="reactor",this.name="Reaktorkern";let e=t.group.userData.reactor;this.data=e,this.radius=e.radius*t.group.scale.x,this.hp=Rt.cruiser.reactorHp,this.maxHp=this.hp,this.alive=!0,this.worldPos=new R}refresh(){this.data.group.getWorldPosition(this.worldPos)}getWorldPos(t){return t.copy(this.worldPos)}damage(t,e){this.alive&&(this.hp-=t,this.hp<=0&&(this.alive=!1,this.cruiser.startDying(e,"reactor")))}update(t,e){let n=2+Math.sin(e*(this.hp<this.maxHp?12:3))*.8;this.data.mat.emissiveIntensity=n,this.data.core.rotation.y+=t*.6,this.data.core.rotation.x+=t*.3}},Ag={shield:{name:"Schildgenerator",hp:()=>Rt.cruiser.shieldGenHp},bridge:{name:"Br\xFCcke",hp:()=>Rt.cruiser.bridgeHp},hangar:{name:"Hangar",hp:()=>Rt.cruiser.hangarHp}},Fl=class{constructor(t,e,n){this.cruiser=t,this.type="subsystem",this.kind=e,this.name=Ag[e].name+" \xB7 "+t.name,this.object=n.object||null,this.local=n.center&&n.center.isVector3?n.center.clone():new R(...n.center||[0,0,0]),this.radius=(n.radius||10)*t.group.scale.x,this.hp=Ag[e].hp(),this.maxHp=this.hp,this.alive=!0,this.worldPos=new R,this.refresh()}refresh(){this.worldPos.copy(this.local).applyMatrix4(this.cruiser.group.matrixWorld)}getWorldPos(t){return t.copy(this.worldPos)}get shielded(){return this.kind==="bridge"&&this.cruiser.shieldGens.some(t=>t.alive)}damage(t,e,n=!0){if(!(!this.alive||!this.cruiser.alive||this.cruiser.dying)){if(this.shielded){n&&e.hud.message("Br\xFCcke ist abgeschirmt \u2013 zerst\xF6re zuerst beide Schildgeneratoren (Kuppeln)!",2,"warn","bridgeShield");return}this.hp-=t,this.hp<=0&&(this.hp=0,this.alive=!1,e.onSubsystemDestroyed(this))}}},ea=class{constructor(t,e,n){this.scene=t,this.group=e,this.index=n,this.type="cruiser",this.name="Zerst\xF6rer "+["Alpha","Beta","Gamma","Delta","Epsilon"][n%5],t.add(e),this.hull=new ta(e),this.center=this.hull.center,this.radius=e.userData.radius*e.scale.x*.35,this.wreck=!1,this.hp=Rt.cruiser.hullHp,this.maxHp=this.hp,this.alive=!0,this.dying=!1,this.dieTimer=0,this.spawnTimer=3+n*2.5,this.fighters=new Set,this.turrets=e.userData.turretMounts.map(r=>new qd(this,r)),this.reactor=new Yd(this),e.updateMatrixWorld(!0);let s=e.userData.subsystems||{};this.shieldGens=(s.shieldGens||[]).map(r=>new Fl(this,"shield",r)),this.bridge=s.bridge?new Fl(this,"bridge",s.bridge):null,this.hangarSys=s.hangarSystem?new Fl(this,"hangar",s.hangarSystem):null,this.subsystems=[...this.shieldGens,this.bridge,this.hangarSys].filter(Boolean),this.hangarDestroyed=!1;for(let r of this.turrets)r.refresh();this.reactor.refresh()}getWorldPos(t){return t.copy(this.center)}damage(t,e){!this.alive||this.dying||(this.hp-=t,this.hp<=0&&this.startDying(e,"hull"))}startDying(t,e){this.dying||!this.alive||(this.dying=!0,this.dieTimer=3.2,t.onCruiserDying(this,e))}randomHullPoint(t){let e=this.hull.colliders[Math.floor(Math.random()*this.hull.colliders.length)];return t.set(e.min.x+Math.random()*(e.max.x-e.min.x),e.max.y,e.min.z+Math.random()*(e.max.z-e.min.z)),Math.random()<.5&&(t.y=e.min.y),t.applyMatrix4(this.group.matrixWorld)}update(t,e,n){if(this.wreck){this.updateWreck(t,e);return}if(this.alive){if(this.reactor.update(t,n),this.dying){if(this.dieTimer-=t,Math.random()<t*10){let s=this.randomHullPoint(new R);e.effects.explosion(s,2+Math.random()*2),e.audio.explosion(1.5,s.distanceTo(e.camera.position))}this.dieTimer<=0&&e.onCruiserDestroyed(this);return}for(let s of this.turrets)s.update(t,e);this.spawnTimer-=t,this.spawnTimer<=0&&(this.spawnTimer=Rt.cruiser.spawnInterval*(.8+Math.random()*.4),!this.hangarDestroyed&&this.fighters.size<Rt.cruiser.maxFightersPerCruiser&&e.fighters.length<Rt.cruiser.maxFightersTotal&&e.spawnFighter(this))}}};ea.prototype.becomeWreck=function(i){this.alive=!1,this.dying=!1,this.wreck=!0,this.wreckTime=0,this.falling=!1,this.burnedUp=!1,this.vel=new R((Math.random()-.5)*4,(Math.random()-.5)*2,(Math.random()-.5)*4),this.tumble=new R((Math.random()-.5)*.012,(Math.random()-.5)*.006,(Math.random()-.5)*.01);for(let e of this.turrets)e.alive=!1;for(let e of this.subsystems)e.alive=!1;this.materials=new Set,this.group.traverse(e=>{e.isPointLight&&(e.visible=!1),e.isSprite&&(e.visible=!1),e.material&&e.material.blending===mn&&(e.visible=!1),e.isMesh&&e.material&&this.materials.add(e.material)});for(let e of this.materials)e.isMeshBasicMaterial&&e.color.multiplyScalar(.15),e.isMeshStandardMaterial&&(e.color.multiplyScalar(.6),e.emissiveIntensity=0);this.fires=[];let t=new fe().copy(this.group.matrixWorld).invert();for(let e=0;e<7;e++){let n=Tn(16742954,40+Math.random()*50);n.position.copy(this.randomHullPoint(new R).applyMatrix4(t)),this.group.add(n),this.fires.push(n)}this.heatGlow=Tn(16738848,1),this.heatGlow.visible=!1,this.group.add(this.heatGlow),this.heat=0};ea.prototype.updateWreck=function(i,t){let e=Rt.planet;this.wreckTime+=i;let n=Hr(this.center);if(!this.falling&&n<e.fallZone&&(this.falling=!0,t.hud.message(this.name+" ist man\xF6vrierunf\xE4hig und st\xFCrzt auf den Planeten!",3.5,"alert")),this.falling){let s=e.gravity*(n<0?2.2:1);this.vel.addScaledVector(Ul(this.center,Xi),s*i),n<0&&this.vel.multiplyScalar(1-.08*i),this.tumble.x+=(.015-this.tumble.x)*i*.2}this.group.position.addScaledVector(this.vel,i),this.group.rotateX(this.tumble.x*i),this.group.rotateY(this.tumble.y*i),this.group.rotateZ(this.tumble.z*i),this.hull.refresh();for(let s of this.fires)s.material.opacity=.55+Math.random()*.45;if(Math.random()<i*(this.falling&&n<0?4:1.4)){let s=this.randomHullPoint(new R);t.effects.explosion(s,1.5+Math.random()*2),t.audio.explosion(1.2,s.distanceTo(t.camera.position))}if(n<0){this.heat=Math.min(1,-n/1500);let s=this.group.scale.x;this.heatGlow.visible=!0,this.heatGlow.scale.setScalar((300+this.heat*500)/s),this.heatGlow.material.opacity=.35+this.heat*.6,this.heatGlow.position.copy(this.group.worldToLocal(Xi.copy(this.center).addScaledVector(Ul(this.center,Gr),120)));for(let o of this.materials)o.isMeshStandardMaterial&&(o.emissiveMap&&(o.emissiveMap=null,o.needsUpdate=!0),o.emissive.setRGB(1,.35,.08),o.emissiveIntensity=this.heat*1.4);if(Math.random()<i*12){let o=this.randomHullPoint(new R);t.effects.explosion(o,1+this.heat*1.5)}let r=Math.max(0,Math.min(1,(-n-2200)/1500));if(r>0){for(let o of this.materials)o.transparent=!0,o.opacity=1-r;for(let o of this.fires)o.material.opacity*=1-r;this.heatGlow.material.opacity*=1-r*.7}r>=1&&(this.burnedUp=!0,t.onWreckGone(this,"burned"))}else!this.falling&&this.wreckTime>30&&(this.burnedUp=!0,t.onWreckGone(this,"breakup"))};var Bl=class{constructor(t,e,n){this.scene=t,this.mesh=e,this.vel=n.clone(),this.spin=new R((Math.random()-.5)*4,(Math.random()-.5)*3,(Math.random()-.5)*6),this.alive=!0,this.life=2.5+Math.random()*2.5,this.falling=!1,this.heat=0;for(let s of e.userData.engines||[])s.visible=!1;this.mats=new Set,e.traverse(s=>{s.isMesh&&s.material&&s.material.isMeshStandardMaterial&&this.mats.add(s.material)});for(let s of this.mats)s.color.multiplyScalar(.5);this.fire=Tn(16740384,6),e.add(this.fire),this.plasma=Tn(16742960,1),this.plasma.visible=!1,e.add(this.plasma)}get pos(){return this.mesh.position}update(t,e){let n=Rt.planet,s=Hr(this.mesh.position);if(!this.falling&&s<n.fallZone&&(this.falling=!0),this.falling?this.vel.addScaledVector(Ul(this.mesh.position,Xi),n.gravity*(s<0?3:1.5)*t):this.life-=t,this.mesh.position.addScaledVector(this.vel,t),jo.setFromEuler(Cg.set(this.spin.x*t,this.spin.y*t,this.spin.z*t)),this.mesh.quaternion.multiply(jo),this.fire.material.opacity=.5+Math.random()*.5,Math.random()<.7&&e.effects.trail(this.mesh.position,s<0?16756832:9079434,s<0?1.4:1),s<0){this.heat=Math.min(1,-s/600),this.plasma.visible=!0,this.plasma.scale.setScalar(8+this.heat*22),this.plasma.material.opacity=.5+this.heat*.5;for(let r of this.mats)r.emissive.setRGB(1,.4,.1),r.emissiveIntensity=this.heat*1.5;e.effects.trail(this.mesh.position,16736288,1.8),s<-1400&&(e.effects.explosion(this.mesh.position.clone(),.8),this.alive=!1)}else!this.falling&&this.life<=0&&(e.effects.explosion(this.mesh.position.clone(),1.4),e.audio.explosion(1.1,this.mesh.position.distanceTo(e.camera.position)),this.alive=!1);for(let r of e.hulls)if(r.pointInside(this.mesh.position,2)){e.effects.explosion(this.mesh.position.clone(),1.4),this.alive=!1;break}}dispose(){this.scene.remove(this.mesh)}},Ol=class{constructor(t,e,n,s,r,o=Rt.missile,a=16752720){this.cfg=o,this.color=a,this.mesh=Sm(),this.scene=t,t.add(this.mesh),this.mesh.position.copy(e),this.prev=e.clone(),this.dir=n.clone().normalize(),this.target=s,this.speed=Math.max(60,r),this.life=o.life,this.alive=!0,this.mesh.quaternion.setFromUnitVectors(Qo,this.dir),this.arm=.15}update(t,e){let n=this.cfg;if(this.life-=t,this.arm-=t,this.speed=Math.min(n.speed,this.speed+260*t),this.target&&this.target.alive&&this.arm<=0){let s=this.target.getWorldPos(Xi),r=Gr.subVectors(s,this.mesh.position).normalize(),o=this.dir.angleTo(r);if(o>1e-4){let a=Math.min(1,n.turnRate*t/o);this.dir.lerp(r,a).normalize()}}this.prev.copy(this.mesh.position),this.mesh.position.addScaledVector(this.dir,this.speed*t),this.mesh.quaternion.setFromUnitVectors(Qo,this.dir),Math.random()<.9&&e.effects.trail(this.mesh.position,this.color,.6),this.life<=0&&e.explodeMissile(this,null)}dispose(){this.scene.remove(this.mesh)}},Hu=class{constructor(t,e){this.scene=t,this.group=e,t.add(e),e.updateMatrixWorld(!0),this.hull=new ta(e),this.center=this.hull.center,this.type="station",this.name="Raumstation Kranich",this.size=e.userData.radius*e.scale.x*.75,this.radius=this.size,this.hp=Rt.station.hp,this.maxHp=this.hp,this.alive=!0,this.vel=new R,this.rotors=e.userData.rotors||[],this.fires=[],this.lastWarn=-99}get pos(){return this.center}getWorldPos(t){return t.copy(this.center)}damage(t,e,n){if(this.alive){if(this.hp-=t,n&&this.fires.length<14&&Math.random()<.04){let s=Tn(16742954,25+Math.random()*25);s.position.copy(this.group.worldToLocal(n.clone())),this.group.add(s),this.fires.push(s)}e.time-this.lastWarn>12&&(this.lastWarn=e.time,e.hud.message("Die Station wird angegriffen! ("+Math.max(0,Math.round(100*this.hp/this.maxHp))+" %)",2.5,"alert"),e.audio.alarm()),this.hp<=0&&(this.hp=0,this.alive=!1,e.onStationDestroyed(this))}}update(t){this.rotors.forEach((e,n)=>{e.rotation.y+=t*(n%2?-.02:.025)});for(let e of this.fires)e.material.opacity=.5+Math.random()*.5}};var Ls=new R,zl=new R,$d=new R,Jd=new Ke,Kd=Rt.arenaRadius;function Ig(i,t){i.scale.setScalar(t),i.traverse(e=>{e.isPointLight&&(e.distance*=t)}),i.updateMatrixWorld(!0)}var ku=class{constructor(t,e,n,s,r){this.settings=e,this.input=n,this.audio=s,this.hud=r,this.state="menu",this.time=0,this.cameraMode="chase",this.renderer=new $h({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.toneMapping=xr,this.renderer.toneMappingExposure=1.05,this.scene=new hr,this.scene.background=new le(131850),this.camera=new Hn(70,window.innerWidth/window.innerHeight,.5,3e4),this.sky=qm(this.scene),this.planet=new Uu(this.scene,vu);let o=new Lo(this.renderer);this.scene.environment=o.fromScene(new su,.04).texture,this.scene.environmentIntensity=.35,o.dispose(),this.composer=new eu(this.renderer),this.composer.addPass(new nu(this.scene,this.camera)),this.bloom=new Bo(new bt(window.innerWidth,window.innerHeight),.7,.45,.92),this.composer.addPass(this.bloom),this.zoomBlur=new Fo(Ym),this.composer.addPass(this.zoomBlur),this.composer.addPass(new iu),this.speedLines=new Mu(this.scene),this.boostFx=0,this.effects=new _u(this.scene),this.playerLasers=new Nr(this.scene,4251903,160),this.wingLasers=new Nr(this.scene,5298431,200),this.enemyLasers=new Nr(this.scene,16724e3,220),this.turretLasers=new Nr(this.scene,16734752,120);for(let a of this.turretLasers.items)a.mesh.scale.set(2.2,2.2,1.6);this.player=new Fu(this.scene),this.cockpit=bm(),this.cockpit.visible=!1,this.player.mesh.add(this.cockpit),this.cockpitLight=this.cockpit.userData.light,this.renderer.localClippingEnabled=!0,this.cockpitClip=[0,1,2,3,4,5].map(()=>new ci),this.applyCockpitClip(),this.player.mesh.add(this.cockpitLight),this.cockpitTimer=0,this.carrierGroup=null,this.cruisers=[],this.fighters=[],this.wingmen=[],this.station=null,this.wrecks=[],this.missiles=[],this.enemyMissiles=[],this.flares=[],this.hulls=[],this.endReason="",window.addEventListener("resize",()=>this.onResize()),this.buildWorld(),this.player.mesh.visible=!1}onResize(){let t=window.innerWidth,e=window.innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.composer.setSize(t,e)}clearWorld(){this.carrierGroup&&this.scene.remove(this.carrierGroup),this.station&&this.scene.remove(this.station.group),this.station=null;for(let t of this.cruisers)this.scene.remove(t.group);for(let t of this.fighters)t.dispose();for(let t of this.wingmen)t.dispose();this.wingmen=[];for(let t of this.missiles)t.dispose();for(let t of this.enemyMissiles)t.dispose();for(let t of this.wrecks)t.dispose();this.cruisers=[],this.fighters=[],this.missiles=[],this.enemyMissiles=[],this.flares=[],this.wrecks=[],this.hulls=[],this.playerLasers.clear(),this.wingLasers.clear(),this.enemyLasers.clear(),this.turretLasers.clear()}buildWorld(){this.clearWorld(),this.carrierGroup=wm(),Ig(this.carrierGroup,Rt.scale.carrier),this.scene.add(this.carrierGroup),this.carrier=new ta(this.carrierGroup),this.carrier.name="Tr\xE4ger Bastion",this.hulls.push(this.carrier);let t=km();t.position.set(...Rt.station.position),this.station=new Hu(this.scene,t),this.hulls.push(this.station.hull);let e=[new R(-2900,450,-5200),new R(2900,-150,-5600),new R(300,-1500,-6900),new R(-4200,300,-1800),new R(4500,200,-2500)],n=Math.min(Rt.cruiser.count,e.length);for(let s=0;s<n;s++){let r=Pm(),o=e[s];r.position.copy(o),Ig(r,Rt.scale.cruiser);let a=Ls.copy(this.station.center).sub(o).setY(0).normalize();r.rotation.y=Math.atan2(-a.x,-a.z)+(s%2?.3:-.3);let l=new ea(this.scene,r,s);this.cruisers.push(l),this.hulls.push(l.hull)}}carrierSpawn(t){let e=this.carrierGroup.userData,n=e.spawns&&e.spawns[t]||e.spawn,s=n.pos.clone().applyMatrix4(this.carrierGroup.matrixWorld),r=n.dir.clone().transformDirection(this.carrierGroup.matrixWorld);return e.spawns||(s.x+=(t%2?1:-1)*Math.ceil(t/2)*16),{pos:s,dir:r}}friendlies(){if(this._friendliesTime===this.time&&this._friendlies)return this._friendlies;let t=[];this._friendliesTime=this.time,this._friendlies=t,this.player.alive&&!this.playerInOwnHangar&&t.push(this.player);for(let e of this.wingmen)e.alive&&e.mode!=="docked"&&e.mode!=="launchWait"&&t.push(e);return t}newGame(){this.buildWorld(),this.player.lives=Rt.player.lives,this.player.score=0,this.kills={fighters:0,turrets:0,cruisers:0,subsystems:0,squad:0},this.endReason="";let t=new R(0,0,-1).transformDirection(this.carrierGroup.matrixWorld);for(let e=0;e<Rt.wingman.count;e++){let n=new zu(this.scene,e),s=this.carrierSpawn(e+1);n.dock(s.pos,s.dir,t),this.wingmen.push(n)}this.squadLaunched=!1,this.respawnPlayer(),this.state="playing",this.endTimer=0,this.pendingEnd=null,this.time=0,this.hud.message("Staffel Falke: Starte aus dem Hangar! Schub mit "+this.hud.bindingHint("throttleUp")+" \u2013 deine 4 Fl\xFCgelm\xE4nner folgen dir.",6),this.hud.message("Verteidige die Raumstation und vernichte die feindlichen Zerst\xF6rer (Reaktor im Hangar oder Br\xFCcke nach den Schildgeneratoren)!",8)}respawnPlayer(){let{pos:t,dir:e}=this.carrierSpawn(0);this.player.spawnAt(t,e),this.player.mesh.updateMatrixWorld(!0),this.playerInOwnHangar=!0,this.enemyHangar=null,this.respawnTimer=0,this.snapCamera()}firePlayerLaser(){let t=this.player,e=Rt.laser;if(t.laserCd>0)return;if(this.enemyHangar){this.audio.denied(),this.hud.message("Im feindlichen Hangar: nur Raketen einsetzbar!",1.5,"warn","onlyMissiles"),t.laserCd=.4;return}if(t.overheated){this.audio.denied(),t.laserCd=.3;return}t.laserCd=1/e.fireRate,t.heat+=e.heatPerShot,t.heat>=100&&(t.heat=100,t.overheated=!0,this.hud.message("Laser \xFCberhitzt!",1.5,"warn","overheat"));let n=t.muzzleWorld(t.muzzleIdx,Ls);t.muzzleIdx=(t.muzzleIdx+1)%t.mesh.userData.muzzles.length;let s=t.forward(zl),r=$d.copy(t.pos).addScaledVector(s,350),o=this.leadPoint(t.target);if(o){let l=o.clone().sub(t.pos);l.length()<900&&l.normalize().dot(s)>.985&&(r=o)}let a=r.clone().sub(n).normalize();this.playerLasers.fire(n,a,e.speed,e.life,e.damage*t.weaponMul,"player",t.vel),this.audio.laser(!1)}firePlayerMissile(){let t=this.player;if(t.missileCd>0)return;if(t.missiles<=0){this.audio.denied(),this.hud.message("Keine Raketen mehr \u2013 fliege zum Hangar des Tr\xE4gers zum Aufmunitionieren!",3,"warn","noMissiles"),t.missileCd=.5;return}t.missileCd=Rt.missile.cooldown,t.missiles--;let e=null;this.enemyHangar&&this.enemyHangar.reactor.alive?e=this.enemyHangar.reactor:t.target&&t.target.alive&&this.isLockable(t.target)&&(e=t.target);let n=t.mesh.userData.missileMuzzle.clone().applyMatrix4(t.mesh.matrixWorld),s=new Ol(this.scene,n,t.forward(Ls),e,t.speed+40);this.missiles.push(s),this.audio.missile(),t.missiles===0&&this.hud.message("Letzte Rakete abgefeuert!",2,"warn")}fireEnemyMissile(t){let e=Rt.enemyMissile,n=this.player;if(!n.alive||this.playerInOwnHangar||this.enemyMissiles.filter(o=>o.alive).length>=e.maxActive)return!1;let s=t.mesh.userData.missileMuzzle?t.mesh.userData.missileMuzzle.clone().applyMatrix4(t.mesh.matrixWorld):t.pos.clone(),r=new Ol(this.scene,s,t.fwd,n,t.speed+30,e,16732224);return r.shooter=t,this.enemyMissiles.push(r),this.audio.missile(),this.hud.message("RAKETE IM ANFLUG! T\xE4uschk\xF6rper mit "+this.hud.bindingHint("countermeasure")+"!",2.5,"alert","incoming"),!0}fireCountermeasure(){let t=this.player;if(t.cmCd>0)return;if(t.countermeasures<=0){this.audio.denied(),this.hud.message("Keine T\xE4uschk\xF6rper mehr \u2013 Hangar des Tr\xE4gers f\xFCllt auf",2,"warn","cm"),t.cmCd=.5;return}t.countermeasures--,t.cmCd=Rt.countermeasure.cooldown;let e={alive:!0,pos:t.forward(new R).multiplyScalar(-10).add(t.pos),vel:t.vel.clone().multiplyScalar(.25),life:Rt.countermeasure.flareLife,getWorldPos(r){return r.copy(this.pos)}};this.flares.push(e);let n=0;for(let r of this.enemyMissiles)r.alive&&r.target===t&&(r.target=e,r.decoyed=!0,n++);for(let r of this.fighters)r.lock=0;t.jamUntil=this.time+Rt.countermeasure.jamTime;let s=e.pos;for(let r=0;r<4;r++)zl.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(10).add(s),this.effects.flash(zl.clone(),6),this.effects.sparks(zl.clone(),16769184,14);this.audio.beep(1500,.12,.25,"square"),this.hud.message(n?"T\xE4uschk\xF6rper \u2013 "+n+(n>1?" Raketen":" Rakete")+" abgelenkt!":"T\xE4uschk\xF6rper ausgesto\xDFen ("+t.countermeasures+" \xFCbrig)",2,"good","cm")}powerControls(t){let e=this.player,n=[["powerEngines","engines","Energie: ANTRIEB \u2013 mehr Tempo und Boost"],["powerWeapons","weapons","Energie: WAFFEN \u2013 mehr Laserschaden, schnellere K\xFChlung"],["powerShields","shields","Energie: SCHILDE \u2013 st\xE4rkere Schilde, schnelleres Aufladen"],["powerBalance","balance","Energie: AUSGEGLICHEN"]];for(let[s,r,o]of n)if(t.pressed(s)){let a=e.powerMode===r&&r!=="balance"?"balance":r;e.setPower(a),this.hud.message(a===r?o:"Energie: AUSGEGLICHEN",1.8,"good","power"),this.audio.beep(a==="balance"?660:880,.08,.2,"triangle")}}isLockable(t){let e=this.player,n=t.getWorldPos(Ls),s=zl.subVectors(n,e.pos);return s.length()>2500?!1:s.normalize().dot(e.forward($d))>.5}fireEnemyLaser(t,e,n){this.enemyLasers.fire(t,e,420,1.6,n,"enemy"),this.audio.laser(!0,t.distanceTo(this.camera.position))}fireTurretLaser(t,e,n){this.turretLasers.fire(t,e,420,2,n,"turret"),this.audio.laser(!0,t.distanceTo(this.camera.position)*.8)}leadPoint(t){if(!t||!t.alive)return null;let e=t.getWorldPos(new R);if(t.vel){let n=e.distanceTo(this.player.pos);e.addScaledVector(t.vel,n/Rt.laser.speed)}return e}explodeMissile(t,e){let n=e||t.mesh.position;this.effects.explosion(n.clone(),1.2),this.audio.explosion(1,n.distanceTo(this.camera.position)),t.alive=!1}allTargets(){let t=[];for(let e of this.fighters)e.alive&&t.push(e);for(let e of this.cruisers)if(!(!e.alive||e.dying)){t.push(e);for(let n of e.subsystems)n.alive&&t.push(n);for(let n of e.turrets)n.alive&&t.push(n)}return t}cycleTarget(){let t=this.player,e=t.forward(new R),n=this.allTargets().map(r=>{let o=r.getWorldPos(new R).sub(t.pos),a=o.length(),c=(1-o.normalize().dot(e))*3+a/1500+(r.type==="fighter"?0:r.type==="subsystem"?.3:r.type==="turret"?.5:.8);return{t:r,score:c}}).sort((r,o)=>r.score-o.score);if(!n.length){t.target=null;return}let s=n.findIndex(r=>r.t===t.target);t.target=n[(s+1)%Math.min(n.length,8)].t,this.audio.lock()}autoTarget(){let t=this.player;if(t.target&&t.target.alive&&!t.target.dying)return;t.target=null;let e=t.forward(new R),n=null,s=1/0;for(let r of this.fighters){if(!r.alive)continue;let o=r.pos.clone().sub(t.pos),a=o.length(),l=o.normalize().dot(e);if(l<.8||a>1200)continue;let c=(1-l)*5+a/1200;c<s&&(s=c,n=r)}t.target=n}spawnFighter(t){let e=new Ou(this.scene,t,this);this.fighters.push(e),t.fighters.add(e)}onFighterDestroyed(t){let e=Hr(t.pos)<Rt.planet.fallZone+400;if(Math.random()<(e?.8:.45)?(t.wrecked=!0,this.wrecks.push(new Bl(this.scene,t.mesh,t.vel)),this.effects.explosion(t.pos.clone(),.6)):this.effects.explosion(t.pos.clone(),1.4),this.audio.explosion(1.2,t.pos.distanceTo(this.camera.position)),t.killedByWing){this.kills.squad++;return}this.player.score+=Rt.enemyFighter.score,this.kills.fighters++,this.hud.message("J\xE4ger zerst\xF6rt +"+Rt.enemyFighter.score,1.2,"good")}onWingmanDestroyed(t){Math.random()<.5?(t.wrecked=!0,this.wrecks.push(new Bl(this.scene,t.mesh,t.vel)),this.effects.explosion(t.pos.clone(),.7,"blue")):this.effects.explosion(t.pos.clone(),1.4,"blue"),this.audio.explosion(1.2,t.pos.distanceTo(this.camera.position));let e=this.wingmen.filter(n=>n.alive).length;this.hud.message(t.name+" abgeschossen! Staffel: "+e+" Fl\xFCgelm\xE4nner \xFCbrig",3,"alert")}onSubsystemDestroyed(t){let e=t.cruiser,n=Rt.cruiser;this.kills.subsystems++,this.effects.explosion(t.worldPos.clone(),t.kind==="bridge"?6:3.5),this.audio.explosion(2.5,t.worldPos.distanceTo(this.camera.position)),this.player.target===t&&(this.player.target=null),t.kind==="shield"?(t.object&&(t.object.visible=!1),this.player.score+=n.shieldGenScore,e.shieldGens.every(s=>!s.alive)?this.hud.message("Schild der Br\xFCcke von "+e.name+" ausgefallen \u2013 die Br\xFCcke ist jetzt angreifbar!",3.5,"good"):this.hud.message("Schildgenerator zerst\xF6rt +"+n.shieldGenScore+" \u2013 noch einer!",2.5,"good")):t.kind==="hangar"?(e.hangarDestroyed=!0,this.player.score+=n.hangarScore,this.hud.message("Hangar von "+e.name+" zerst\xF6rt +"+n.hangarScore+" \u2013 dort starten keine J\xE4ger mehr!",3.5,"good"),this.addFires(e,t,5)):t.kind==="bridge"&&(this.addFires(e,t,6),e.startDying(this,"bridge"))}addFires(t,e,n){let s=new fe().copy(t.group.matrixWorld).invert();for(let r=0;r<n;r++){let o=Tn(16742954,(20+Math.random()*30)/t.group.scale.x),a=e.worldPos.clone().add(new R(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(e.radius*1.2));o.position.copy(a.applyMatrix4(s)),t.group.add(o)}}onStationDestroyed(t){for(let e=0;e<8;e++){let n=t.center.clone().add(new R(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(t.size*1.4));this.effects.explosion(n,6)}this.effects.explosion(t.center.clone(),12),this.audio.explosion(5,t.center.distanceTo(this.camera.position)*.5),this.hud.message("DIE RAUMSTATION IST ZERST\xD6RT!",5,"alert"),t.group.traverse(e=>{e.isMesh&&e.material&&e.material.isMeshStandardMaterial&&(e.material.color.multiplyScalar(.35),e.material.emissiveIntensity=0)}),this.pendingEnd||(this.endReason="station",this.endTimer=5,this.pendingEnd="gameover")}onTurretDestroyed(t){this.effects.explosion(t.worldPos.clone(),1.6),this.audio.explosion(1.3,t.worldPos.distanceTo(this.camera.position)),this.player.score+=Rt.cruiser.turretScore,this.kills.turrets++,this.hud.message("Gesch\xFCtzturm zerst\xF6rt +"+Rt.cruiser.turretScore,1.2,"good")}onCruiserDying(t,e){e==="reactor"?this.hud.message("REAKTOR ZERST\xD6RT! "+t.name+" explodiert \u2013 raus aus dem Hangar!",3.5,"alert"):e==="bridge"?this.hud.message("BR\xDCCKE ZERST\xD6RT! "+t.name+" ist f\xFChrungslos und bricht auseinander!",3.5,"good"):this.hud.message(t.name+" bricht auseinander!",3,"alert"),this.effects.explosion(t.reactor.worldPos.clone(),4),this.audio.explosion(3,t.reactor.worldPos.distanceTo(this.camera.position)),t.reactor.data.group.visible=!1}onCruiserDestroyed(t){t.alive=!1,t.dying=!1;for(let e=0;e<6;e++){let n=t.randomHullPoint(new R);this.effects.explosion(n,5)}this.effects.explosion(t.reactor.worldPos.clone(),10),this.audio.explosion(5,t.center.distanceTo(this.camera.position)*.5),t.becomeWreck(this),this.player.score+=Rt.cruiser.score,this.kills.cruisers++,this.hud.message(t.name+" vernichtet! +"+Rt.cruiser.score,3,"good"),this.player.alive&&t.hull.inHangar(this.player.pos)&&this.killPlayer("Mit dem Zerst\xF6rer explodiert"),this.enemyHangar===t&&(this.enemyHangar=null),(this.player.target===t||this.player.target&&this.player.target.cruiser===t)&&(this.player.target=null),this.cruisers.every(e=>!e.alive)&&this.pendingEnd!=="gameover"&&(this.endTimer=7,this.pendingEnd="victory")}onWreckGone(t,e){if(e==="breakup"){for(let n=0;n<6;n++)this.effects.explosion(t.randomHullPoint(new R),5);this.audio.explosion(4,t.center.distanceTo(this.camera.position)*.5)}else this.hud.message("Wrack von "+t.name+" ist in der Atmosph\xE4re vergl\xFCht",3);t.wreck=!1,this.scene.remove(t.group),this.hulls=this.hulls.filter(n=>n!==t.hull)}damagePlayer(t){let e=this.player;!e.alive||this.playerInOwnHangar||(e.lastDamage=this.time,this.hud.flashDamage(),e.shield>0?(e.shield-=t,this.audio.hit(!0),e.shield<0&&(e.hull+=e.shield,e.shield=0)):(e.hull-=t,this.audio.hit(!1)),e.hull<30&&this.audio.alarm(),e.hull<=0&&this.killPlayer("Abgeschossen"))}killPlayer(t){let e=this.player;e.alive&&(e.alive=!1,e.hull=0,e.mesh.visible=!1,this.effects.explosion(e.pos.clone(),2.5,"blue"),this.audio.explosion(2.5,0),e.lives--,this.hud.message(t+"!",3,"alert"),e.lives>0?(this.respawnTimer=3.5,this.hud.message("Neuer J\xE4ger startet aus dem Hangar\u2026 ("+e.lives+" \xFCbrig)",3.5)):(this.endTimer=3,this.pendingEnd||(this.pendingEnd="gameover",this.endReason="lives")))}update(t){if(this.input.update(),this.state==="playing"){if(this.input.pressed("pause")){this.hud.showPause();return}this.time+=t,this.updatePlaying(t)}else this.state==="menu"?(this.time+=t,this.updateMenuCamera(t),this.effects.update(t)):this.state==="paused"&&this.input.pressed("pause")&&!this.hud.adminOpen()&&this.hud.resume();this.render()}updatePlaying(t){let e=this.player,n=this.input;if(n.pressed("camera")&&this.setCameraMode(this.cameraMode==="chase"?"cockpit":"chase"),e.alive){e.inHangar=this.playerInOwnHangar,e.updateFlight(t,n,this.settings);for(let a of this.hulls){let l=a.pushOut(e.pos,e.radius);if(l){let c=-e.vel.dot(l);c>25&&!this.playerInOwnHangar?(this.damagePlayer(c*.35),this.effects.sparks(e.pos.clone(),16765056,20)):c>25&&this.effects.sparks(e.pos.clone(),16765056,8),c>5&&(e.speed*=.5)}}let s=e.pos.length();s>Kd&&(this.hud.message("Einsatzgebiet verlassen \u2013 kehre um!",1.5,"warn","arena"),s>Kd+300&&e.pos.setLength(Kd+300)),this.updateAtmosphere(t),e.mesh.updateMatrixWorld();let r=this.playerInOwnHangar;this.playerInOwnHangar=this.carrier.inHangar(e.pos),this.playerInOwnHangar&&this.serviceInHangar(t,!r);let o=this.enemyHangar;this.enemyHangar=null;for(let a of this.cruisers)a.alive&&a.hull.inHangar(e.pos)&&(this.enemyHangar=a);this.enemyHangar&&this.enemyHangar!==o&&(this.hud.message("Feindlicher Hangar! Nur Raketen \u2013 ziele auf den Reaktorkern!",3,"alert"),this.enemyHangar.reactor.alive&&(e.target=this.enemyHangar.reactor)),!this.enemyHangar&&e.target&&e.target.type==="reactor"&&(e.target=null),e.laserCd-=t,e.missileCd-=t,e.cmCd-=t,this.powerControls(n),e.heat=Math.max(0,e.heat-Rt.laser.coolRate*e.powerFactor(1)*t*(n.value("fireLaser")>.3?.35:1)),e.overheated&&e.heat<=Rt.laser.overheatResume&&(e.overheated=!1),e.alive&&n.value("fireLaser")>.3&&this.firePlayerLaser(),e.alive&&n.pressed("fireMissile")&&this.firePlayerMissile(),e.alive&&n.pressed("countermeasure")&&this.fireCountermeasure(),n.pressed("nextTarget")&&this.cycleTarget(),this.autoTarget(),this.squadCommands(n),this.time-e.lastDamage>Rt.player.shieldRegenDelay&&(e.shield=Math.min(e.maxShield,e.shield+Rt.player.shieldRegenRate*e.powerFactor(2)*t)),e.shield>e.maxShield&&(e.shield=e.maxShield),this.audio.setEngine(!0,e.speed/Rt.player.boostSpeed,e.boosting)}else this.audio.setEngine(!1,0,!1),this.respawnTimer>0&&(this.respawnTimer-=t,this.respawnTimer<=0&&(this.respawnPlayer(),this.hud.message("Bereit zum Start!",2,"good")));!this.squadLaunched&&e.alive&&!this.playerInOwnHangar&&(this.squadLaunched=!0,this.wingmen.forEach((s,r)=>s.launch(.6+r*.55)),this.hud.message("Falke 2 bis 5: Starten \u2013 wir folgen dir, Anf\xFChrer!",3,"good"));for(let s of this.wingmen)s.alive&&s.update(t,this);this.station&&this.station.update(t);for(let s of this.cruisers)s.update(t,this,this.time);e.lockWarn=0;for(let s of this.fighters)s.alive&&s.update(t,this);for(let s of this.missiles)s.alive&&s.update(t,this);for(let s of this.flares)s.life-=t,s.pos.addScaledVector(s.vel,t),s.life<=0?s.alive=!1:Math.random()<.7&&this.effects.trail(s.pos,16769184,.5);this.flares=this.flares.filter(s=>s.alive);for(let s of this.enemyMissiles)s.alive&&s.update(t,this);for(let s of this.wrecks)s.alive&&s.update(t,this);this.playerLasers.update(t),this.wingLasers.update(t),this.enemyLasers.update(t),this.turretLasers.update(t),this.collisions(),this.fighters=this.fighters.filter(s=>s.alive?!0:(s.dispose(),s.cruiser.fighters.delete(s),!1)),this.wingmen=this.wingmen.filter(s=>s.alive?!0:(s.dispose(),!1)),this.missiles=this.missiles.filter(s=>s.alive?!0:(s.dispose(),!1)),this.enemyMissiles=this.enemyMissiles.filter(s=>s.alive?!0:(s.dispose(),!1)),this.wrecks=this.wrecks.filter(s=>s.alive?!0:(s.dispose(),!1)),this.effects.update(t),this.updateCamera(t),this.endTimer>0&&(this.endTimer-=t,this.endTimer<=0&&(this.state=this.pendingEnd,this.audio.setEngine(!1,0,!1),this.hud.showEnd(this.pendingEnd==="victory",this))),this.hud.update(this,t)}squadCommands(t){let e=this.player,n=this.wingmen.filter(r=>r.alive),s=(r,o,a)=>{for(let l of n)l.order=r,l.orderTarget=o,l.retarget=0,r!=="attack"&&(l.target=null);this.hud.message(a,2.5,"good","squadCmd"),this.audio.lock()};if(!n.length){(t.pressed("cmdAttack")||t.pressed("cmdCover")||t.pressed("cmdDefend"))&&this.hud.message("Keine Fl\xFCgelm\xE4nner mehr",2,"warn","squadCmd");return}t.pressed("cmdAttack")&&(e.target&&e.target.alive?s("attack",e.target,"Staffel: Greift mein Ziel an \u2013 "+e.target.name+"!"):s("free",null,"Staffel: Freie Jagd \u2013 greift jeden Gegner an!")),t.pressed("cmdCover")&&s("cover",null,"Staffel: Formation \u2013 gebt mir Deckung!"),t.pressed("cmdDefend")&&s("defend",null,"Staffel: Verteidigt die Station!")}updateAtmosphere(t){let e=this.player,n=Rt.planet,s=Hr(e.pos);if(e.atmoAlt=s,s<0){this.hud.message("ATMOSPH\xC4RE! H\xFClle \xFCberhitzt \u2013 steig auf!",1.2,"alert","atmo");let r=n.heatDamage*(1+Math.min(3,-s/500))*t;e.lastDamage=this.time,e.shield>0?e.shield=Math.max(0,e.shield-r*2):e.hull-=r,Math.random()<.8&&this.effects.trail(e.pos,16742960,.6),Math.random()<t*3&&this.audio.hit(e.shield>0),e.hull<30&&this.audio.alarm(),e.hull<=0&&this.killPlayer("In der Atmosph\xE4re vergl\xFCht")}else s<n.fallZone&&this.hud.message("Planetenn\xE4he \u2013 Atmosph\xE4re "+Math.round(s)+" m unter dir",1.2,"warn","atmo")}serviceInHangar(t,e){let n=this.player;n.missiles<Rt.missile.max?(n.missiles=Rt.missile.max,this.audio.refill(),this.hud.message("Hangar: Raketen aufmunitioniert ("+Rt.missile.max+"/"+Rt.missile.max+")",2.5,"good")):e&&this.time>3&&this.hud.message("Im Hangar des Tr\xE4gers \u2013 Schiff wird gewartet",2),n.shield=n.maxShield,n.countermeasures<Rt.countermeasure.max&&(n.countermeasures=Rt.countermeasure.max),n.hull=Math.min(Rt.player.hullMax,n.hull+30*t),n.heat=Math.max(0,n.heat-60*t)}friendlyLaserHit(t,e){let n=t.prev,s=t.mesh.position;for(let r of this.fighters)if(r.alive&&qi(n,s,r.pos,r.radius+.5))return!e&&r.hp<=t.damage&&(r.killedByWing=!0),r.damage(t.damage,this),this.effects.sparks(s.clone(),8448255,8),this.audio.impact(s.distanceTo(this.camera.position)),!0;for(let r of this.cruisers)if(!(!r.alive||!r.hull.near(s,40))){for(let o of r.turrets)if(o.alive&&qi(n,s,o.worldPos,o.radius))return o.damage(t.damage,this),this.effects.sparks(s.clone(),8448255,8),!0;for(let o of r.subsystems)if(o.alive&&qi(n,s,o.worldPos,o.radius))return o.damage(t.damage,this,e),this.effects.sparks(s.clone(),o.shielded?6336767:16755296,o.shielded?6:10),!0;if(r.reactor.alive&&qi(n,s,r.reactor.worldPos,r.reactor.radius))return this.effects.sparks(s.clone(),16777215,6),e&&this.hud.message("Reaktor ist abgeschirmt \u2013 nur Raketen wirken!",2,"warn","reactorShield"),!0;if(r.hull.pointInside(s))return r.damage(e?2:1,this),this.effects.sparks(s.clone(),16755296,5),!0}for(let r of this.hulls)if(r.pointInside(s))return this.effects.sparks(s.clone(),8438015,4),!0;return!1}collisions(){let t=this.player;for(let e of this.playerLasers.items)e.active&&this.friendlyLaserHit(e,!0)&&this.playerLasers.kill(e);for(let e of this.wingLasers.items)e.active&&this.friendlyLaserHit(e,!1)&&this.wingLasers.kill(e);for(let e of[this.enemyLasers,this.turretLasers])for(let n of e.items){if(!n.active)continue;let s=n.mesh.position;if(t.alive&&qi(n.prev,s,t.pos,t.radius+.8)){this.damagePlayer(n.damage),this.effects.sparks(s.clone(),t.shield>0?6336767:16752704,10),e.kill(n);continue}let r=!1;for(let o of this.wingmen)if(o.alive&&o.mode!=="docked"&&qi(n.prev,s,o.pos,o.radius+.8)){o.damage(n.damage,this),this.effects.sparks(s.clone(),o.shield>0?6336767:16752704,8),r=!0;break}if(!r&&this.station&&this.station.alive&&this.station.hull.pointInside(s)&&(this.station.damage(n.damage*Rt.station.laserMul,this,s),this.effects.sparks(s.clone(),16744512,6),r=!0),!r){for(let o of this.hulls)if(o.pointInside(s)){this.effects.sparks(s.clone(),16736320,3),r=!0;break}}r&&e.kill(n)}for(let e of this.missiles){if(!e.alive)continue;let n=e.prev,s=e.mesh.position;for(let r of this.cruisers)if(!(!r.alive||!r.reactor.alive)&&qi(n,s,r.reactor.worldPos,r.reactor.radius+1)){r.reactor.damage(Rt.missile.damage*(5/6),this),r.reactor.alive&&this.hud.message("Reaktor getroffen! Noch ein Treffer!",2,"good"),this.explodeMissile(e,s);break}if(e.alive){for(let r of this.allTargets()){if(r.type==="cruiser")continue;let o=r.getWorldPos(Ls);if(qi(n,s,o,r.radius+1.5)){r.damage(Rt.missile.damage,this),this.explodeMissile(e,s);break}}if(e.alive){for(let r of this.cruisers)if(r.alive&&r.hull.pointInside(s)){r.damage(Rt.missile.damage*.8,this),this.explodeMissile(e,s);break}e.alive&&this.hulls.some(r=>r.pointInside(s))&&this.explodeMissile(e,s)}}}for(let e of this.enemyMissiles){if(!e.alive)continue;e.target===t&&(!t.alive||this.playerInOwnHangar)&&(e.target=null,e.decoyed=!0);let n=e.prev,s=e.mesh.position;if(e.decoyed){if(e.target&&e.target.alive&&qi(n,s,e.target.pos,8)?this.explodeMissile(e,s):e.target&&!e.target.alive&&(e.target=null),!e.alive)continue}else if(t.alive&&!this.playerInOwnHangar&&qi(n,s,t.pos,t.radius+3)){this.explodeMissile(e,s),this.damagePlayer(Rt.enemyMissile.damage),this.hud.message("Raketentreffer!",1.5,"alert","incoming");continue}this.hulls.some(r=>r.pointInside(s))&&this.explodeMissile(e,s)}if(t.alive)for(let e of this.fighters)e.alive&&e.pos.distanceToSquared(t.pos)<(e.radius+t.radius)**2&&(e.damage(999,this),this.damagePlayer(40))}chaseTarget(t,e){let n=this.player;if(this.cameraMode==="cockpit")t.copy(this.cockpit.userData.eye).applyQuaternion(n.quat).add(n.pos),e.copy(n.quat);else{let s=13+n.speed/Rt.player.boostSpeed*4;t.set(0,3.6,s).applyQuaternion(n.quat).add(n.pos),Jd.setFromAxisAngle($d.set(1,0,0),-.06),e.copy(n.quat).multiply(Jd)}}snapCamera(){this.chaseTarget(this.camera.position,this.camera.quaternion)}updateCamera(t){let e=this.player;if(e.alive){let n=Ls,s=Jd.clone();this.chaseTarget(n,s),this.cameraMode==="cockpit"?(this.camera.position.copy(n),this.camera.quaternion.copy(s)):(this.camera.position.lerp(n,1-Math.exp(-10*t)),this.camera.quaternion.slerp(s,1-Math.exp(-8*t)));let r=this.cameraMode==="cockpit";e.mesh.visible=!0,this.cockpit.visible=r;for(let a of e.mesh.userData.canopyParts)a.visible=!r;if(this.setHullHidden(r),e.mesh.updateMatrixWorld(),this.updateCockpitClip(r),r&&(this.cockpitTimer-=t,this.cockpitTimer<=0&&(this.cockpitTimer=.1,this.cockpit.userData.update(this,e))),this.boostFx+=((e.boosting?1:0)-this.boostFx)*Math.min(1,(e.boosting?3:2)*t),this.boostFx>.05){let a=this.boostFx*.06;this.camera.position.x+=(Math.random()-.5)*a,this.camera.position.y+=(Math.random()-.5)*a}this.speedLines.update(this.camera.position,e.vel,this.boostFx),this.cockpitLight.intensity=r?.6:0;let o=(r?this.cockpit.userData.fov:68)+e.speed/Rt.player.boostSpeed*(r?4:10)+this.boostFx*8;Math.abs(this.camera.fov-o)>.05&&(this.camera.fov+=(o-this.camera.fov)*Math.min(1,3*t),this.camera.updateProjectionMatrix())}else this.boostFx=0,this.speedLines.hide(),this.camera.position.addScaledVector(Ls.subVectors(this.camera.position,e.pos).normalize(),8*t),this.camera.lookAt(e.pos)}setHullHidden(t){let e=this.player;if(t!==!!this.hullHidden){this.hullHidden=t;for(let n of e.mesh.children)n===this.cockpit||n===this.cockpitLight||(t?(n.userData.visBeforeCockpit=n.visible,n.visible=!1):n.userData.visBeforeCockpit!==void 0&&(n.visible=n.userData.visBeforeCockpit,delete n.userData.visBeforeCockpit))}}applyCockpitClip(){let t=new Set;this.player.mesh.traverse(e=>{if(e===this.cockpit)return;let n=e;for(;n;){if(n===this.cockpit)return;n=n.parent}if(e.isMesh&&e.material)for(let s of Array.isArray(e.material)?e.material:[e.material])t.add(s)});for(let e of t)e.clippingPlanes=this.cockpitClip,e.clipIntersection=!0}updateCockpitClip(t){let e=this.cockpit.userData.clipBox,n=this.cockpitClip;if(!t){for(let o=0;o<6;o++)n[o].set(Ls.set(0,1,0),1e9);return}let s=this.player.mesh.matrixWorld;[[[1,0,0],e.min.x],[[-1,0,0],-e.max.x],[[0,1,0],e.min.y],[[0,-1,0],-e.max.y],[[0,0,1],e.min.z],[[0,0,-1],-e.max.z]].forEach(([o,a],l)=>{n[l].set(Ls.set(-o[0],-o[1],-o[2]),a).applyMatrix4(s)})}setCameraMode(t){this.cameraMode=t,this.camera.near=t==="cockpit"?.05:.5,this.camera.updateProjectionMatrix()}updateMenuCamera(t){let e=this.time*.04;this.camera.position.set(-600+Math.sin(e)*2600,300+Math.sin(e*.7)*250,-900+Math.cos(e)*2600),this.camera.lookAt(-650,-250,-900),this.station&&this.station.update(t);for(let n of this.cruisers)n.reactor.update(t,this.time)}render(){this.sky.position.copy(this.camera.position),this.planet.update(this.camera,this.time);let t=this.state==="playing"?this.boostFx*.11:0;this.zoomBlur.uniforms.strength.value=t,this.zoomBlur.enabled=t>.002,this.state!=="playing"&&this.speedLines.hide(),this.bloom.enabled=!!this.settings.bloom,this.settings.bloom||this.zoomBlur.enabled?this.composer.render():this.renderer.render(this.scene,this.camera)}};function Pg(){let i=ip(),t=new kl(i),e=new Gl(i),n=new Qh(i,t,e),s=new ku(document.getElementById("game-canvas"),i,t,e,n);n.game=s,n.admin=new jh(i,t,e,n),window.__spaceRangers={game:s,ui:n,input:t,audio:e,settings:i};let r=performance.now();function o(a){let l=Math.min(.05,(a-r)/1e3);r=a;try{s.update(l),n.updateMenus()}catch(c){console.error(c)}requestAnimationFrame(o)}requestAnimationFrame(o),document.getElementById("loading").classList.add("hidden")}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Pg):Pg();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
