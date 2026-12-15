(()=>{var rd="spaceRangers.settings.v1",er=[{id:"pitchUp",label:"Nase hoch"},{id:"pitchDown",label:"Nase runter"},{id:"yawLeft",label:"Gieren links"},{id:"yawRight",label:"Gieren rechts"},{id:"rollLeft",label:"Rollen links"},{id:"rollRight",label:"Rollen rechts"},{id:"throttleUp",label:"Schub erh\xF6hen"},{id:"throttleDown",label:"Schub verringern"},{id:"boost",label:"Boost (Nachbrenner)"},{id:"brake",label:"Bremsen"},{id:"fireLaser",label:"Laser feuern"},{id:"fireMissile",label:"Rakete abfeuern"},{id:"nextTarget",label:"N\xE4chstes Ziel"},{id:"camera",label:"Kamera wechseln"},{id:"cmdAttack",label:"Staffel: Mein Ziel angreifen / freie Jagd"},{id:"cmdCover",label:"Staffel: Formation / Deckung"},{id:"cmdDefend",label:"Staffel: Station verteidigen"},{id:"pause",label:"Pause / Men\xFC"}],od={keys:{pitchUp:["ArrowDown",null],pitchDown:["ArrowUp",null],yawLeft:["ArrowLeft","KeyA"],yawRight:["ArrowRight","KeyD"],rollLeft:["KeyQ",null],rollRight:["KeyE",null],throttleUp:["KeyW",null],throttleDown:["KeyS",null],boost:["ShiftLeft","ShiftRight"],brake:["KeyC",null],fireLaser:["Space","KeyJ"],fireMissile:["KeyF","KeyK"],nextTarget:["KeyT",null],camera:["KeyV",null],cmdAttack:["KeyG",null],cmdCover:["KeyH",null],cmdDefend:["KeyR",null],pause:["Escape","KeyP"]},pad:{pitchUp:{type:"axis",index:1,sign:1},pitchDown:{type:"axis",index:1,sign:-1},yawLeft:{type:"axis",index:0,sign:-1},yawRight:{type:"axis",index:0,sign:1},rollLeft:{type:"button",index:4},rollRight:{type:"button",index:5},throttleUp:{type:"axis",index:3,sign:-1},throttleDown:{type:"axis",index:3,sign:1},boost:{type:"button",index:0},brake:{type:"button",index:6},fireLaser:{type:"button",index:7},fireMissile:{type:"button",index:2},nextTarget:{type:"button",index:3},camera:{type:"button",index:1},cmdAttack:{type:"button",index:12},cmdCover:{type:"button",index:13},cmdDefend:{type:"button",index:14},pause:{type:"button",index:9}},invertPitch:!1,sensitivity:1,deadzone:.18,volumeMaster:.8,volumeSfx:.9,volumeMusic:.5,bloom:!0};function ad(i){return JSON.parse(JSON.stringify(i))}function ld(){let i=ad(od);try{let t=localStorage.getItem(rd);if(t){let e=JSON.parse(t);for(let n of Object.keys(i))e[n]!==void 0&&(n==="keys"||n==="pad"?Object.assign(i[n],e[n]):i[n]=e[n])}}catch{}return i}function cd(i){try{localStorage.setItem(rd,JSON.stringify(i))}catch{}}function hd(){return ad(od)}var sd={Space:"Leertaste",ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",ShiftLeft:"Shift links",ShiftRight:"Shift rechts",ControlLeft:"Strg links",ControlRight:"Strg rechts",AltLeft:"Alt",AltRight:"AltGr",Escape:"Esc",Enter:"Enter",Tab:"Tab",Backspace:"R\xFCck"};function xo(i){return i?sd[i]?sd[i]:i.startsWith("Key")?i.slice(3):i.startsWith("Digit")?i.slice(5):i.startsWith("Numpad")?"Num "+i.slice(6):i:"\u2014"}var Um=["A","B","X","Y","LB","RB","LT","RT","Select","Start","L3","R3","D\u2191","D\u2193","D\u2190","D\u2192","Home"],Fm=["Linker Stick X","Linker Stick Y","Rechter Stick X","Rechter Stick Y"];function _o(i){return i?i.type==="button"?"Taste "+(Um[i.index]||i.index):(Fm[i.index]||"Achse "+i.index)+(i.sign>0?" +":" \u2212"):"\u2014"}var Za=class{constructor(t){this.settings=t,this.keysDown=new Set,this.values={},this.prev={},this.pressedEdge={},this.capture=null,this.gamepadConnected=!1;for(let e of er)this.values[e.id]=0,this.prev[e.id]=0,this.pressedEdge[e.id]=!1;window.addEventListener("keydown",e=>this.onKeyDown(e)),window.addEventListener("keyup",e=>this.keysDown.delete(e.code)),window.addEventListener("blur",()=>this.keysDown.clear()),window.addEventListener("gamepadconnected",()=>this.gamepadConnected=!0),window.addEventListener("gamepaddisconnected",()=>this.gamepadConnected=!!this.getPad())}onKeyDown(t){if(this.capture&&this.capture.kind==="key"){t.preventDefault();let e=this.capture.cb;this.capture=null,e(t.code);return}["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(t.code)&&t.preventDefault(),this.keysDown.add(t.code)}getPad(){let t=navigator.getGamepads?navigator.getGamepads():[];for(let e of t)if(e&&e.connected)return e;return null}startCapture(t,e){this.capture={kind:t,cb:e,baseline:null}}cancelCapture(){this.capture=null}pollCapture(){if(!this.capture||this.capture.kind!=="pad")return;let t=this.getPad();if(!t)return;if(!this.capture.baseline){this.capture.baseline={buttons:t.buttons.map(n=>n.value>.5),axes:t.axes.slice()};return}let e=this.capture.baseline;for(let n=0;n<t.buttons.length;n++)if(t.buttons[n].value>.5&&!e.buttons[n]){let s=this.capture.cb;this.capture=null,s({type:"button",index:n});return}for(let n=0;n<t.axes.length;n++){let s=t.axes[n];if(Math.abs(s)>.65&&Math.abs(s-e.axes[n])>.5){let r=this.capture.cb;this.capture=null,r({type:"axis",index:n,sign:s>0?1:-1});return}}}padValue(t,e){if(!t||!e)return 0;if(e.type==="button"){let o=t.buttons[e.index];return o?o.value:0}let s=(t.axes[e.index]||0)*e.sign,r=this.settings.deadzone;return s<=r?0:Math.min(1,(s-r)/(1-r))}update(){this.pollCapture();let t=this.getPad();this.gamepadConnected=!!t;let e=this.settings;for(let n of er){let s=0,r=e.keys[n.id]||[];for(let o of r)o&&this.keysDown.has(o)&&(s=1);t&&(s=Math.max(s,this.padValue(t,e.pad[n.id]))),this.capture&&(s=0),this.pressedEdge[n.id]=s>.5&&this.prev[n.id]<=.5,this.prev[n.id]=s,this.values[n.id]=s}}value(t){return this.values[t]||0}pressed(t){return!!this.pressedEdge[t]}axis(t,e){return this.value(t)-this.value(e)}};var Lt={player:{maxSpeed:95,boostSpeed:175,accel:48,pitchRate:1.9,yawRate:1.3,rollRate:2.8,sweetSpot:[.35,.65],turnAtFull:.72,turnAtBoost:.5,radius:4,shieldMax:100,hullMax:100,shieldRegenDelay:3,shieldRegenRate:12,lives:3,boostMax:100,boostDrain:30,boostRegen:15},laser:{fireRate:8,speed:700,life:1.4,damage:10,heatPerShot:4,coolRate:28,overheatResume:40},missile:{max:10,speed:190,turnRate:3.2,life:6,damage:60,cooldown:.45},enemyFighter:{hp:40,speed:82,maxSpeed:100,turnRate:1.85,fireRange:480,fireCooldown:.5,laserSpeed:520,laserDamage:5,radius:5.5,score:100,bomberShare:.35},wingman:{count:4,shield:90,hull:100,speed:88,maxSpeed:115,turnRate:1.9,fireRange:450,fireCooldown:.42,laserDamage:10,radius:4.5,callsigns:["Falke 2","Falke 3","Falke 4","Falke 5"]},station:{hp:6e3,laserMul:2,position:[-1300,-260,-1500]},scale:{cruiser:4,carrier:1.6},planet:{radius:6371e3,atmosphere:1e5,clearance:3200,fallZone:1900,gravity:9.8,heatDamage:14},arenaRadius:9e3,cruiser:{count:3,hullHp:2500,reactorHp:100,turretHp:30,turretRange:1300,turretCooldown:2,turretDamage:7,spawnInterval:8,maxFightersPerCruiser:4,maxFightersTotal:12,score:2500,turretScore:150,shieldGenHp:400,bridgeHp:900,hangarHp:600,shieldGenScore:300,hangarScore:500},music:["music/Space%20Fight.mp3"]};var $a=class{constructor(t){this.settings=t,this.ctx=null,this.ready=!1,this.lastPlay={},this.music=null,this.musicIndex=0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;let e=this.ctx;this.master=e.createGain(),this.master.connect(e.destination),this.sfx=e.createGain(),this.sfx.connect(this.master),this.musicGain=e.createGain(),this.musicGain.connect(this.master);let n=e.sampleRate*2;this.noise=e.createBuffer(1,n,e.sampleRate);let s=this.noise.getChannelData(0);for(let r=0;r<n;r++)s[r]=Math.random()*2-1;this.buildEngine(),this.applyVolumes(),this.ready=!0,this.startMusic()}applyVolumes(){if(!this.ctx)return;let t=this.settings;this.master.gain.value=t.volumeMaster,this.sfx.gain.value=t.volumeSfx,this.musicGain.gain.value=t.volumeMusic,this.music&&(this.music.volume=Math.max(0,Math.min(1,t.volumeMusic*t.volumeMaster)),this.music.paused&&this.music.volume>0&&this.music.play().catch(()=>{}))}buildEngine(){let t=this.ctx;this.engineGain=t.createGain(),this.engineGain.gain.value=0,this.engineGain.connect(this.sfx),this.engineOsc=t.createOscillator(),this.engineOsc.type="sawtooth",this.engineOsc.frequency.value=55;let e=t.createBiquadFilter();e.type="lowpass",e.frequency.value=300;let n=t.createGain();n.gain.value=.35,this.engineOsc.connect(e).connect(n).connect(this.engineGain),this.engineOsc.start(),this.engineOsc2=t.createOscillator(),this.engineOsc2.type="triangle",this.engineOsc2.frequency.value=82;let s=t.createGain();s.gain.value=.25,this.engineOsc2.connect(s).connect(this.engineGain),this.engineOsc2.start();let r=t.createBufferSource();r.buffer=this.noise,r.loop=!0,this.engineNoiseFilter=t.createBiquadFilter(),this.engineNoiseFilter.type="bandpass",this.engineNoiseFilter.frequency.value=400,this.engineNoiseFilter.Q.value=.7;let o=t.createGain();o.gain.value=.6,r.connect(this.engineNoiseFilter).connect(o).connect(this.engineGain),r.start()}setEngine(t,e,n){if(!this.ready)return;let s=this.ctx.currentTime,r=t?.06+e*.16+(n?.1:0):0;this.engineGain.gain.setTargetAtTime(r,s,.15),this.engineOsc.frequency.setTargetAtTime(45+e*70+(n?30:0),s,.2),this.engineOsc2.frequency.setTargetAtTime(70+e*110+(n?50:0),s,.2),this.engineNoiseFilter.frequency.setTargetAtTime(250+e*900+(n?900:0),s,.2)}distGain(t){return t===void 0?1:Math.max(0,Math.min(1,1-t/900))**1.5}throttle(t,e){let n=this.ctx.currentTime;return this.lastPlay[t]&&n-this.lastPlay[t]<e?!1:(this.lastPlay[t]=n,!0)}envGain(t,e,n){let s=this.ctx,r=s.createGain(),o=s.currentTime;return r.gain.setValueAtTime(1e-4,o),r.gain.exponentialRampToValueAtTime(Math.max(2e-4,t),o+e),r.gain.exponentialRampToValueAtTime(1e-4,o+e+n),r.connect(this.sfx),r}laser(t=!1,e){if(!this.ready)return;let n=this.distGain(e)*(t?.22:.28);if(n<.01||t&&!this.throttle("elaser",.05))return;let s=this.ctx,r=s.currentTime,o=s.createOscillator();o.type=t?"sawtooth":"square";let a=t?620:1300,l=t?140:260;o.frequency.setValueAtTime(a,r),o.frequency.exponentialRampToValueAtTime(l,r+.16);let c=s.createBiquadFilter();c.type="lowpass",c.frequency.value=t?1800:3200;let u=this.envGain(n,.005,.17);o.connect(c).connect(u),o.start(r),o.stop(r+.2)}missile(){if(!this.ready)return;let t=this.ctx,e=t.currentTime,n=t.createBufferSource();n.buffer=this.noise;let s=t.createBiquadFilter();s.type="bandpass",s.Q.value=1.5,s.frequency.setValueAtTime(300,e),s.frequency.exponentialRampToValueAtTime(2500,e+.35),s.frequency.exponentialRampToValueAtTime(600,e+.9);let r=this.envGain(.7,.02,.9);n.connect(s).connect(r),n.start(e),n.stop(e+1);let o=t.createOscillator();o.type="triangle",o.frequency.setValueAtTime(180,e),o.frequency.exponentialRampToValueAtTime(60,e+.15);let a=this.envGain(.4,.003,.15);o.connect(a),o.start(e),o.stop(e+.2)}explosion(t=1,e){if(!this.ready)return;let n=this.distGain(e*.6)*Math.min(1,.35+t*.25);if(n<.01||!this.throttle("expl",.04))return;let s=this.ctx,r=s.currentTime,o=.6+t*.6,a=s.createBufferSource();a.buffer=this.noise,a.playbackRate.value=.6;let l=s.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(1800,r),l.frequency.exponentialRampToValueAtTime(80,r+o);let c=this.envGain(n,.01,o);a.connect(l).connect(c),a.start(r),a.stop(r+o+.1);let u=s.createOscillator();u.type="sine",u.frequency.setValueAtTime(90,r),u.frequency.exponentialRampToValueAtTime(30,r+o*.8);let h=this.envGain(n*.9,.01,o*.8);u.connect(h),u.start(r),u.stop(r+o)}hit(t){if(!this.ready||!this.throttle("hit",.08))return;let e=this.ctx,n=e.currentTime;if(t){let s=e.createOscillator();s.type="sine",s.frequency.setValueAtTime(900,n),s.frequency.exponentialRampToValueAtTime(300,n+.2);let r=this.envGain(.25,.005,.22);s.connect(r),s.start(n),s.stop(n+.25)}else{let s=e.createBufferSource();s.buffer=this.noise;let r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=600;let o=this.envGain(.6,.003,.25);s.connect(r).connect(o),s.start(n),s.stop(n+.3)}}impact(t){if(!this.ready||!this.throttle("impact",.05))return;let e=this.distGain(t)*.18;if(e<.01)return;let n=this.ctx,s=n.currentTime,r=n.createOscillator();r.type="square",r.frequency.setValueAtTime(220,s),r.frequency.exponentialRampToValueAtTime(90,s+.08);let o=this.envGain(e,.002,.09);r.connect(o),r.start(s),r.stop(s+.12)}beep(t=880,e=.08,n=.15,s="sine"){if(!this.ready)return;let r=this.ctx,o=r.currentTime,a=r.createOscillator();a.type=s,a.frequency.value=t;let l=this.envGain(n,.005,e);a.connect(l),a.start(o),a.stop(o+e+.05)}lock(){!this.ready||!this.throttle("lock",.1)||(this.beep(1400,.06,.12),setTimeout(()=>this.beep(1800,.06,.12),70))}refill(){this.ready&&[660,880,1100].forEach((t,e)=>setTimeout(()=>this.beep(t,.12,.15,"triangle"),e*110))}alarm(){!this.ready||!this.throttle("alarm",1.2)||(this.beep(440,.25,.12,"square"),setTimeout(()=>this.beep(330,.25,.12,"square"),300))}denied(){!this.ready||!this.throttle("denied",.3)||this.beep(160,.15,.18,"square")}startMusic(){!Lt.music||Lt.music.length===0||this.music||(this.music=new Audio,this.music.preload="auto",this.music.loop=Lt.music.length===1,this.music.addEventListener("ended",()=>this.nextTrack()),this.music.addEventListener("error",()=>this.nextTrack()),this.musicIndex=0,this.playTrack())}playTrack(){this.music&&(this.music.src=Lt.music[this.musicIndex%Lt.music.length],this.applyVolumes(),this.music.play().catch(()=>{}))}nextTrack(){this.musicIndex++,!(this.musicIndex>Lt.music.length*3)&&this.playTrack()}};var Qd=0,Ru=1,jd=2;var ua=1,tp=2,Br=3,hs=0,qe=1,De=2,Oi=0,zr=1,We=2,Cu=3,Iu=4,hc=5;var Fs=100,ep=101,np=102,ip=103,sp=104,rp=200,uc=201,op=202,ap=203,Pu=204,fa=205,lp=206,cp=207,hp=208,up=209,fp=210,dp=211,pp=212,mp=213,gp=214,Rl=0,Cl=1,Il=2,Mr=3,Pl=4,Ll=5,Dl=6,Nl=7,fc=0,xp=1,_p=2,_i=0,da=1,pa=2,ma=3,Os=4,ga=5,xa=6,_a=7;var Lu=300,Bs=301,Hr=302,dc=303,pc=304,ei=1e3,zn=1001,Ul=1002,tn=1003,yp=1004;var ya=1005;var gn=1006,mc=1007;var Bi=1008;var Tn=1009,Du=1010,Nu=1011,kr=1012,gc=1013,ii=1014,Wn=1015,rn=1016,xc=1017,_c=1018,zs=1020,Uu=35902,Fu=35899,Ou=1021,Bu=1022,si=1023,Ni=1026,zi=1027,yc=1028,vc=1029,us=1030,Mc=1031;var Sc=1033,va=33776,Ma=33777,Sa=33778,ba=33779,bc=35840,Ec=35841,Tc=35842,wc=35843,Ac=36196,Rc=37492,Cc=37496,Ic=37488,Pc=37489,Ea=37490,Lc=37491,Dc=37808,Nc=37809,Uc=37810,Fc=37811,Oc=37812,Bc=37813,zc=37814,Hc=37815,kc=37816,Gc=37817,Vc=37818,Wc=37819,Xc=37820,qc=37821,Yc=36492,Zc=36494,$c=36495,Jc=36283,Kc=36284,Ta=36285,Qc=36286;var Uo=2300,Fl=2301,wl=2302,gu=2303,xu=2400,_u=2401,yu=2402;var vp=3200;var wa=0,Mp=1,Hi="",Re="srgb",Fo="srgb-linear",Oo="linear",ve="srgb";var Al=7680;var Sp=519,bp=512,Ep=513,Tp=514,zu=515,wp=516,Ap=517,Hu=518,ku=519,Gu=35044;var Vu="300 es",Hn=2e3,Sr=2001;function Om(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Bm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Bo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rp(){let i=Bo("canvas");return i.style.display="block",i}var ud={},br=null;function zo(...i){let t="THREE."+i.shift();br?br("log",t,...i):console.log(t,...i)}function Cp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function jt(...i){i=Cp(i);let t="THREE."+i.shift();if(br)br("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ee(...i){i=Cp(i);let t="THREE."+i.shift();if(br)br("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Io(...i){let t=i.join(" ");t in ud||(ud[t]=!0,jt(...i))}function Ip(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Pp={[Rl]:Rl,[Il]:Dl,[Pl]:Pl,[Mr]:Ll,[Cl]:Cl,[Dl]:Il,[Nl]:Nl,[Ll]:Mr},di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fd=1234567,Po=Math.PI/180,Er=180/Math.PI;function ki(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function Wu(i,t){return(i%t+t)%t}function zm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Hm(i,t,e){return i!==t?(e-i)/(t-i):0}function Lo(i,t,e){return(1-e)*i+e*t}function km(i,t,e,n){return Lo(i,t,1-Math.exp(-e*n))}function Gm(i,t=1){return t-Math.abs(Wu(i,t*2)-t)}function Vm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Wm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Xm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function qm(i,t){return i+Math.random()*(t-i)}function Ym(i){return i*(.5-Math.random())}function Zm(i){i!==void 0&&(fd=i);let t=fd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function $m(i){return i*Po}function Jm(i){return i*Er}function Km(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Qm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Xu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function jm(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*u,a*c);break;default:jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qu(i,t){if(t.constructor===Float32Array)return i;let e=jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Yu(i,t){if(t.constructor===Float32Array)return i;let e=jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var yi={DEG2RAD:Po,RAD2DEG:Er,generateUUID:ki,clamp:de,euclideanModulo:Wu,mapLinear:zm,inverseLerp:Hm,lerp:Lo,damp:km,pingpong:Gm,smoothstep:Vm,smootherstep:Wm,randInt:Xm,randFloat:qm,randFloatSpread:Ym,seededRandom:Zm,degToRad:$m,radToDeg:Jm,isPowerOfTwo:Km,ceilPowerOfTwo:Qm,floorPowerOfTwo:Xu,setQuaternionFromProperEuler:jm,normalize:Yu,denormalize:qu},ju=class ju{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ju.prototype.isVector2=!0;var dt=ju,Be=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(h!==_||l!==f||c!==d||u!==p){let g=l*f+c*d+u*p+h*_;g<0&&(f=-f,d=-d,p=-p,_=-_,g=-g);let m=1-a;if(g<.9995){let x=Math.acos(g),v=Math.sin(x);m=Math.sin(m*x)/v,a=Math.sin(a*x)/v,l=l*m+f*a,c=c*m+d*a,u=u*m+p*a,h=h*m+_*a}else{l=l*m+f*a,c=c*m+d*a,u=u*m+p*a,h=h*m+_*a;let x=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=x,c*=x,u*=x,h*=x}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+u*h+l*d-c*f,t[e+1]=l*p+u*f+c*h-a*d,t[e+2]=c*p+u*d+a*f-l*h,t[e+3]=u*p-a*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},tf=class tf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xh.copy(this).projectOnVector(t),this.sub(Xh)}reflect(t){return this.sub(Xh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};tf.prototype.isVector3=!0;var w=tf,Xh=new w,dd=new Be,ef=class ef{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],_=s[0],g=s[3],m=s[6],x=s[1],v=s[4],y=s[7],M=s[2],E=s[5],S=s[8];return r[0]=o*_+a*x+l*M,r[3]=o*g+a*v+l*E,r[6]=o*m+a*y+l*S,r[1]=c*_+u*x+h*M,r[4]=c*g+u*v+h*E,r[7]=c*m+u*y+h*S,r[2]=f*_+d*x+p*M,r[5]=f*g+d*v+p*E,r[8]=f*m+d*y+p*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,p=e*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=h*_,t[1]=(s*c-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Io("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qh.makeScale(t,e)),this}rotate(t){return Io("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qh.makeRotation(-t)),this}translate(t,e){return Io("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ef.prototype.isMatrix3=!0;var ne=ef,qh=new ne,pd=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),md=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tg(){let i={enabled:!0,workingColorSpace:Fo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ve&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ve&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hi?Oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fo]:{primaries:t,whitePoint:n,transfer:Oo,toXYZ:pd,fromXYZ:md,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:pd,fromXYZ:md,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),i}var pe=tg();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var nr,Ol=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{nr===void 0&&(nr=Bo("canvas")),nr.width=t.width,nr.height=t.height;let s=nr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=nr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Bo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Di(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Di(e[n]/255)*255):e[n]=Di(e[n]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},eg=0,Tr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=ki(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yh(s[o].image)):r.push(Yh(s[o]))}else r=Yh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Yh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ol.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var ng=0,Zh=new w,xn=class i extends di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=zn,s=zn,r=gn,o=Bi,a=si,l=Tn,c=i.DEFAULT_ANISOTROPY,u=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=ki(),this.name="",this.source=new Tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zh).x}get height(){return this.source.getSize(Zh).y}get depth(){return this.source.getSize(Zh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ei:t.x=t.x-Math.floor(t.x);break;case zn:t.x=t.x<0?0:1;break;case Ul:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ei:t.y=t.y-Math.floor(t.y);break;case zn:t.y=t.y<0?0:1;break;case Ul:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Lu;xn.DEFAULT_ANISOTROPY=1;var nf=class nf{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(d+1)/2,M=(m+1)/2,E=(u+f)/4,S=(h+_)/4,b=(p+g)/4;return v>y&&v>M?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=E/n,r=S/n):y>M?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=b/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=S/r,s=b/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-p)*(g-p)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(h-_)/x,this.z=(f-u)/x,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};nf.prototype.isVector4=!0;var Ne=nf,Bl=class extends di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new xn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Tr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xe=class extends Bl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ho=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zl=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var cc=class cc{constructor(t,e,n,s,r,o,a,l,c,u,h,f,d,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,f,d,p,_,g)}set(t,e,n,s,r,o,a,l,c,u,h,f,d,p,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new cc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ir.setFromMatrixColumn(t,0).length(),r=1/ir.setFromMatrixColumn(t,1).length(),o=1/ir.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,d=o*h,p=a*u,_=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+p*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,d=l*h,p=c*u,_=c*h;e[0]=f+_*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-p,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,d=l*h,p=c*u,_=c*h;e[0]=f-_*a,e[4]=-o*h,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*u,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,d=o*h,p=a*u,_=a*h;e[0]=l*u,e[4]=p*c-d,e[8]=f*c+_,e[1]=l*h,e[5]=_*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,_=a*c;e[0]=l*u,e[4]=_-f*h,e[8]=p*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*h+p,e[10]=f-_*h}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,_=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+_,e[5]=o*u,e[9]=d*h-p,e[2]=p*h-d,e[6]=a*u,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ig,t,sg)}lookAt(t,e,n){let s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),ji.crossVectors(n,wn),ji.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),ji.crossVectors(n,wn)),ji.normalize(),Ja.crossVectors(wn,ji),s[0]=ji.x,s[4]=Ja.x,s[8]=wn.x,s[1]=ji.y,s[5]=Ja.y,s[9]=wn.y,s[2]=ji.z,s[6]=Ja.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],_=n[6],g=n[10],m=n[14],x=n[3],v=n[7],y=n[11],M=n[15],E=s[0],S=s[4],b=s[8],D=s[12],P=s[1],F=s[5],H=s[9],$=s[13],N=s[2],q=s[6],nt=s[10],K=s[14],xt=s[3],B=s[7],J=s[11],it=s[15];return r[0]=o*E+a*P+l*N+c*xt,r[4]=o*S+a*F+l*q+c*B,r[8]=o*b+a*H+l*nt+c*J,r[12]=o*D+a*$+l*K+c*it,r[1]=u*E+h*P+f*N+d*xt,r[5]=u*S+h*F+f*q+d*B,r[9]=u*b+h*H+f*nt+d*J,r[13]=u*D+h*$+f*K+d*it,r[2]=p*E+_*P+g*N+m*xt,r[6]=p*S+_*F+g*q+m*B,r[10]=p*b+_*H+g*nt+m*J,r[14]=p*D+_*$+g*K+m*it,r[3]=x*E+v*P+y*N+M*xt,r[7]=x*S+v*F+y*q+M*B,r[11]=x*b+v*H+y*nt+M*J,r[15]=x*D+v*$+y*K+M*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],p=t[3],_=t[7],g=t[11],m=t[15],x=l*d-c*f,v=a*d-c*h,y=a*f-l*h,M=o*d-c*u,E=o*f-l*u,S=o*h-a*u;return e*(_*x-g*v+m*y)-n*(p*x-g*M+m*E)+s*(p*v-_*M+m*S)-r*(p*y-_*E+g*S)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],p=t[12],_=t[13],g=t[14],m=t[15],x=e*a-n*o,v=e*l-s*o,y=e*c-r*o,M=n*l-s*a,E=n*c-r*a,S=s*c-r*l,b=u*_-h*p,D=u*g-f*p,P=u*m-d*p,F=h*g-f*_,H=h*m-d*_,$=f*m-d*g,N=x*$-v*H+y*F+M*P-E*D+S*b;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/N;return t[0]=(a*$-l*H+c*F)*q,t[1]=(s*H-n*$-r*F)*q,t[2]=(_*S-g*E+m*M)*q,t[3]=(f*E-h*S-d*M)*q,t[4]=(l*P-o*$-c*D)*q,t[5]=(e*$-s*P+r*D)*q,t[6]=(g*y-p*S-m*v)*q,t[7]=(u*S-f*y+d*v)*q,t[8]=(o*H-a*P+c*b)*q,t[9]=(n*P-e*H-r*b)*q,t[10]=(p*E-_*y+m*x)*q,t[11]=(h*y-u*E-d*x)*q,t[12]=(a*D-o*F-l*b)*q,t[13]=(e*F-n*D+s*b)*q,t[14]=(_*v-p*M-g*x)*q,t[15]=(u*M-h*v+f*x)*q,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,p=r*h,_=o*u,g=o*h,m=a*h,x=l*c,v=l*u,y=l*h,M=n.x,E=n.y,S=n.z;return s[0]=(1-(_+m))*M,s[1]=(d+y)*M,s[2]=(p-v)*M,s[3]=0,s[4]=(d-y)*E,s[5]=(1-(f+m))*E,s[6]=(g+x)*E,s[7]=0,s[8]=(p+v)*S,s[9]=(g-x)*S,s[10]=(1-(f+_))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ir.set(s[0],s[1],s[2]).length(),a=ir.set(s[4],s[5],s[6]).length(),l=ir.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Qn.copy(this);let c=1/o,u=1/a,h=1/l;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=u,Qn.elements[5]*=u,Qn.elements[6]*=u,Qn.elements[8]*=h,Qn.elements[9]*=h,Qn.elements[10]*=h,e.setFromRotationMatrix(Qn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Hn,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===Hn)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Sr)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Hn,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===Hn)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Sr)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};cc.prototype.isMatrix4=!0;var se=cc,ir=new w,Qn=new se,ig=new w(0,0,0),sg=new w(1,1,1),ji=new w,Ja=new w,wn=new w,gd=new se,xd=new Be,bn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xd.setFromEuler(this),this.setFromQuaternion(xd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var ko=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rg=0,_d=new w,sr=new Be,Ai=new se,Ka=new w,yo=new w,og=new w,ag=new Be,yd=new w(1,0,0),vd=new w(0,1,0),Md=new w(0,0,1),Sd={type:"added"},lg={type:"removed"},rr={type:"childadded",child:null},$h={type:"childremoved",child:null},Ce=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new w,e=new bn,n=new Be,s=new w(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new ne}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.multiply(sr),this}rotateOnWorldAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.premultiply(sr),this}rotateX(t){return this.rotateOnAxis(yd,t)}rotateY(t){return this.rotateOnAxis(vd,t)}rotateZ(t){return this.rotateOnAxis(Md,t)}translateOnAxis(t,e){return _d.copy(t).applyQuaternion(this.quaternion),this.position.add(_d.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yd,t)}translateY(t){return this.translateOnAxis(vd,t)}translateZ(t){return this.translateOnAxis(Md,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ka.copy(t):Ka.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(yo,Ka,this.up):Ai.lookAt(Ka,yo,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),sr.setFromRotationMatrix(Ai),this.quaternion.premultiply(sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sd),rr.child=t,this.dispatchEvent(rr),rr.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lg),$h.child=t,this.dispatchEvent($h),$h.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sd),rr.child=t,this.dispatchEvent(rr),rr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,t,og),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,ag,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ce.DEFAULT_UP=new w(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var me=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},cg={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Lp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},Qa={h:0,s:0,l:0};function Jh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=Wu(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Jh(o,r,t+1/3),this.g=Jh(o,r,t),this.b=Jh(o,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=Re){function n(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){let n=Lp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=vr(t.r),this.g=vr(t.g),this.b=vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return pe.workingToColorSpace(un.copy(this),t),Math.round(de(un.r*255,0,255))*65536+Math.round(de(un.g*255,0,255))*256+Math.round(de(un.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(un.copy(this),e);let n=un.r,s=un.g,r=un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=Re){pe.workingToColorSpace(un.copy(this),t);let e=un.r,n=un.g,s=un.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ts),this.setHSL(ts.h+t,ts.s+e,ts.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ts),t.getHSL(Qa);let n=Lo(ts.h,Qa.h,e),s=Lo(ts.s,Qa.s,e),r=Lo(ts.l,Qa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Qt;Qt.NAMES=Lp;var ws=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},jn=new w,Ri=new w,Kh=new w,Ci=new w,or=new w,ar=new w,bd=new w,Qh=new w,jh=new w,tu=new w,eu=new Ne,nu=new Ne,iu=new Ne,Li=class i{constructor(t=new w,e=new w,n=new w){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),jn.subVectors(t,e),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){jn.subVectors(s,e),Ri.subVectors(n,e),Kh.subVectors(t,e);let o=jn.dot(jn),a=jn.dot(Ri),l=jn.dot(Kh),c=Ri.dot(Ri),u=Ri.dot(Kh),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,p=(o*u-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ci.x),l.addScaledVector(o,Ci.y),l.addScaledVector(a,Ci.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return eu.setScalar(0),nu.setScalar(0),iu.setScalar(0),eu.fromBufferAttribute(t,e),nu.fromBufferAttribute(t,n),iu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(eu,r.x),o.addScaledVector(nu,r.y),o.addScaledVector(iu,r.z),o}static isFrontFacing(t,e,n,s){return jn.subVectors(n,e),Ri.subVectors(t,e),jn.cross(Ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),jn.cross(Ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;or.subVectors(s,n),ar.subVectors(r,n),Qh.subVectors(t,n);let l=or.dot(Qh),c=ar.dot(Qh);if(l<=0&&c<=0)return e.copy(n);jh.subVectors(t,s);let u=or.dot(jh),h=ar.dot(jh);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(or,o);tu.subVectors(t,r);let d=or.dot(tu),p=ar.dot(tu);if(p>=0&&d<=p)return e.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(ar,a);let g=u*p-d*h;if(g<=0&&h-u>=0&&d-p>=0)return bd.subVectors(r,s),a=(h-u)/(h-u+(d-p)),e.copy(s).addScaledVector(bd,a);let m=1/(g+_+f);return o=_*m,a=f*m,e.copy(n).addScaledVector(or,o).addScaledVector(ar,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gn=class{constructor(t=new w(1/0,1/0,1/0),e=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ja.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(t.matrixWorld),this.union(ja)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vo),tl.subVectors(this.max,vo),lr.subVectors(t.a,vo),cr.subVectors(t.b,vo),hr.subVectors(t.c,vo),es.subVectors(cr,lr),ns.subVectors(hr,cr),Ss.subVectors(lr,hr);let e=[0,-es.z,es.y,0,-ns.z,ns.y,0,-Ss.z,Ss.y,es.z,0,-es.x,ns.z,0,-ns.x,Ss.z,0,-Ss.x,-es.y,es.x,0,-ns.y,ns.x,0,-Ss.y,Ss.x,0];return!su(e,lr,cr,hr,tl)||(e=[1,0,0,0,1,0,0,0,1],!su(e,lr,cr,hr,tl))?!1:(el.crossVectors(es,ns),e=[el.x,el.y,el.z],su(e,lr,cr,hr,tl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ii=[new w,new w,new w,new w,new w,new w,new w,new w],ti=new w,ja=new Gn,lr=new w,cr=new w,hr=new w,es=new w,ns=new w,Ss=new w,vo=new w,tl=new w,el=new w,bs=new w;function su(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){bs.fromArray(i,r);let a=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),l=t.dot(bs),c=e.dot(bs),u=n.dot(bs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Ve=new w,nl=new dt,hg=0,Ee=class extends di{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Gu,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=t!==void 0?jc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)nl.fromBufferAttribute(this,e),nl.applyMatrix3(t),this.setXY(e,nl.x,nl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yu(t,this.array)}};var Go=class extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Vo=class extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Wt=class extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},ug=new Gn,Mo=new w,ru=new w,pi=class{constructor(t=new w,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ug.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mo.subVectors(t,this.center);let e=Mo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Mo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ru.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mo.copy(t.center).add(ru)),this.expandByPoint(Mo.copy(t.center).sub(ru))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fg=0,Bn=new se,ou=new Ce,ur=new w,An=new Gn,So=new Gn,je=new w,le=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Om(t)?Vo:Go)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,n){return Bn.makeTranslation(t,e,n),this.applyMatrix4(Bn),this}scale(t,e,n){return Bn.makeScale(t,e,n),this.applyMatrix4(Bn),this}lookAt(t){return ou.lookAt(t),ou.updateMatrix(),this.applyMatrix4(ou.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(t){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];So.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(An.min,So.min),An.expandByPoint(je),je.addVectors(An.max,So.max),An.expandByPoint(je)):(An.expandByPoint(So.min),An.expandByPoint(So.max))}An.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)je.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)je.fromBufferAttribute(a,c),l&&(ur.fromBufferAttribute(t,c),je.add(ur)),s=Math.max(s,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ee(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new w,l[D]=new w;let u=new w,h=new w,f=new w,d=new dt,p=new dt,_=new dt,g=new w,m=new w;function x(D,P,F){c[D]=c[P]=c[F]=1,u.fromBufferAttribute(n,D),h.fromBufferAttribute(n,P),f.fromBufferAttribute(n,F),d.fromBufferAttribute(r,D),p.fromBufferAttribute(r,P),_.fromBufferAttribute(r,F),h.sub(u),f.sub(u),p.sub(d),_.sub(d);let H=1/(p.x*_.y-_.x*p.y);isFinite(H)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(H),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(H),a[D].add(g),a[P].add(g),a[F].add(g),l[D].add(m),l[P].add(m),l[F].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let D=0,P=v.length;D<P;++D){let F=v[D],H=F.start,$=F.count;for(let N=H,q=H+$;N<q;N+=3)x(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new w,M=new w,E=new w,S=new w;function b(D){E.fromBufferAttribute(s,D),S.copy(E);let P=a[D];y.copy(P),y.sub(E.multiplyScalar(E.dot(P))).normalize(),M.crossVectors(S,P);let H=M.dot(l[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,H)}for(let D=0,P=n.count;D<P;++D)c[D]&&b(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new w,r=new w,o=new w,a=new w,l=new w,c=new w,u=new w,h=new w;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let m=0;m<u;m++)f[p++]=c[d++]}return new Ee(f,u,h)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Gu,this.updateRanges=[],this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ed(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ed(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ed(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ki()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var mn=new w,Ar=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?jc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){zo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ee(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){zo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yu(t,this.data.array)}},au=new w,dg=new w,pg=new ne,Rn=class{constructor(t=new w(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=au.subVectors(n,e).cross(dg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(au),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||pg.getNormalMatrix(t),s=this.coplanarPoint(au).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},mg=0,Vn=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=zr,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pu,this.blendDst=fa,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Al,this.stencilZFail=Al,this.stencilZPass=Al,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Rn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ui=class extends Vn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fr,bo=new w,dr=new w,pr=new w,mr=new dt,Eo=new dt,Dp=new se,il=new w,To=new w,sl=new w,Td=new dt,lu=new dt,wd=new dt,ss=class extends Ce{constructor(t=new Ui){if(super(),this.isSprite=!0,this.type="Sprite",fr===void 0){fr=new le;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Wo(e,5);fr.setIndex([0,1,2,0,2,3]),fr.setAttribute("position",new Ar(n,3,0,!1)),fr.setAttribute("uv",new Ar(n,2,3,!1))}this.geometry=fr,this.material=t,this.center=new dt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ee('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),dr.setFromMatrixScale(this.matrixWorld),Dp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),pr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&dr.multiplyScalar(-pr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;rl(il.set(-.5,-.5,0),pr,o,dr,s,r),rl(To.set(.5,-.5,0),pr,o,dr,s,r),rl(sl.set(.5,.5,0),pr,o,dr,s,r),Td.set(0,0),lu.set(1,0),wd.set(1,1);let a=t.ray.intersectTriangle(il,To,sl,!1,bo);if(a===null&&(rl(To.set(-.5,.5,0),pr,o,dr,s,r),lu.set(0,1),a=t.ray.intersectTriangle(il,sl,To,!1,bo),a===null))return;let l=t.ray.origin.distanceTo(bo);l<t.near||l>t.far||e.push({distance:l,point:bo.clone(),uv:Li.getInterpolation(bo,il,To,sl,Td,lu,wd,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function rl(i,t,e,n,s,r){mr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Eo.x=r*mr.x-s*mr.y,Eo.y=s*mr.x+r*mr.y):Eo.copy(mr),i.copy(t),i.x+=Eo.x,i.y+=Eo.y,i.applyMatrix4(Dp)}var Pi=new w,cu=new w,ol=new w,al=new w,Rr=class{constructor(t=new w,e=new w(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){cu.copy(t).add(e).multiplyScalar(.5),ol.copy(e).sub(t).normalize(),al.copy(this.origin).sub(cu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ol),a=al.dot(this.direction),l=-al.dot(ol),c=al.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*l-a,f=o*a-l,p=r*u,h>=0)if(f>=-p)if(f<=p){let _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(cu).addScaledVector(ol,f),d}intersectSphere(t,e){if(t.radius<0)return null;Pi.subVectors(t.center,this.origin);let n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,_=e.y-o.y,g=e.z-o.z,m=n.x-o.x,x=n.y-o.y,v=n.z-o.z,y=Math.abs(l),M=Math.abs(c),E=Math.abs(u),S,b,D,P,F,H,$,N,q,nt,K,xt;if(y>=M&&y>=E?(D=l,H=h,q=p,xt=m,l>=0?(S=c,b=u,P=f,F=d,$=_,N=g,nt=x,K=v):(S=u,b=c,P=d,F=f,$=g,N=_,nt=v,K=x)):M>=E?(D=c,H=f,q=_,xt=x,c>=0?(S=u,b=l,P=d,F=h,$=g,N=p,nt=v,K=m):(S=l,b=u,P=h,F=d,$=p,N=g,nt=m,K=v)):(D=u,H=d,q=g,xt=v,u>=0?(S=l,b=c,P=h,F=f,$=p,N=_,nt=m,K=x):(S=c,b=l,P=f,F=h,$=_,N=p,nt=x,K=m)),D===0)return null;let B=S/D,J=b/D,it=1/D,vt=P-B*H,Ut=F-J*H,Q=$-B*q,At=N-J*q,Ot=nt-B*xt,Vt=K-J*xt,yt=Ot*At-Vt*Q,It=vt*Vt-Ut*Ot,he=Q*Ut-At*vt;if(s){if(yt<0||It<0||he<0)return null}else if((yt<0||It<0||he<0)&&(yt>0||It>0||he>0))return null;let Nt=yt+It+he;if(Nt===0)return null;let Rt=it*(yt*H+It*q+he*xt);return(Nt>0?Rt<0:Rt>0)?null:this.at(Rt/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Le=class extends Vn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ad=new se,Es=new Rr,ll=new pi,Rd=new w,cl=new w,hl=new w,ul=new w,hu=new w,fl=new w,Cd=new w,dl=new w,St=class extends Ce{constructor(t=new le,e=new Le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){fl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(hu.fromBufferAttribute(h,t),o?fl.addScaledVector(hu,u):fl.addScaledVector(hu.sub(e),u))}e.add(fl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ll.copy(n.boundingSphere),ll.applyMatrix4(r),Es.copy(t.ray).recast(t.near),!(ll.containsPoint(Es.origin)===!1&&(Es.intersectSphere(ll,Rd)===null||Es.origin.distanceToSquared(Rd)>(t.far-t.near)**2))&&(Ad.copy(r).invert(),Es.copy(t.ray).applyMatrix4(Ad),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Es)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let g=f[p],m=o[g.materialIndex],x=Math.max(g.start,d.start),v=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=x,M=v;y<M;y+=3){let E=a.getX(y),S=a.getX(y+1),b=a.getX(y+2);s=pl(this,m,t,n,c,u,h,E,S,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){let x=a.getX(g),v=a.getX(g+1),y=a.getX(g+2);s=pl(this,o,t,n,c,u,h,x,v,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let g=f[p],m=o[g.materialIndex],x=Math.max(g.start,d.start),v=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=x,M=v;y<M;y+=3){let E=y,S=y+1,b=y+2;s=pl(this,m,t,n,c,u,h,E,S,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){let x=g,v=g+1,y=g+2;s=pl(this,o,t,n,c,u,h,x,v,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function gg(i,t,e,n,s,r,o,a){let l;if(t.side===qe?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===hs,a),l===null)return null;dl.copy(a),dl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(dl);return c<e.near||c>e.far?null:{distance:c,point:dl.clone(),object:i}}function pl(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,cl),i.getVertexPosition(l,hl),i.getVertexPosition(c,ul);let u=gg(i,t,e,n,cl,hl,ul,Cd);if(u){let h=new w;Li.getBarycoord(Cd,cl,hl,ul,h),s&&(u.uv=Li.getInterpolatedAttribute(s,a,l,c,h,new dt)),r&&(u.uv1=Li.getInterpolatedAttribute(r,a,l,c,h,new dt)),o&&(u.normal=Li.getInterpolatedAttribute(o,a,l,c,h,new w),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new w,materialIndex:0};Li.getNormal(cl,hl,ul,f.normal),u.face=f,u.barycoord=h}return u}var Xo=class extends xn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=tn,u=tn,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cr=class extends Ee{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gr=new se,Id=new se,ml=[],Pd=new Gn,xg=new se,wo=new St,Ao=new pi,qo=class extends St{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gr),Pd.copy(t.boundingBox).applyMatrix4(gr),this.boundingBox.union(Pd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gr),Ao.copy(t.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(Ao)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(wo.geometry=this.geometry,wo.material=this.material,wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ao.copy(this.boundingSphere),Ao.applyMatrix4(n),t.ray.intersectsSphere(Ao)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gr),Id.multiplyMatrices(n,gr),wo.matrixWorld=Id,wo.raycast(t,ml);for(let o=0,a=ml.length;o<a;o++){let l=ml[o];l.instanceId=r,l.object=this,e.push(l)}ml.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xo(new Float32Array(s*this.count),s,this.count,yc,Wn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ts=new pi,_g=new dt(.5,.5),gl=new w,rs=class{constructor(t=new Rn,e=new Rn,n=new Rn,s=new Rn,r=new Rn,o=new Rn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],_=r[9],g=r[10],m=r[11],x=r[12],v=r[13],y=r[14],M=r[15];if(s[0].setComponents(c-o,d-u,m-p,M-x).normalize(),s[1].setComponents(c+o,d+u,m+p,M+x).normalize(),s[2].setComponents(c+a,d+h,m+_,M+v).normalize(),s[3].setComponents(c-a,d-h,m-_,M-v).normalize(),n)s[4].setComponents(l,f,g,y).normalize(),s[5].setComponents(c-l,d-f,m-g,M-y).normalize();else if(s[4].setComponents(c-l,d-f,m-g,M-y).normalize(),e===Hn)s[5].setComponents(c+l,d+f,m+g,M+y).normalize();else if(e===Sr)s[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(t){Ts.center.set(0,0,0);let e=_g.distanceTo(t.center);return Ts.radius=.7071067811865476+e,Ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(gl.x=s.normal.x>0?t.max.x:t.min.x,gl.y=s.normal.y>0?t.max.y:t.min.y,gl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(gl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ld=new se,Hl=class i{constructor(){this.coordinateSystem=Hn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ld.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new rs),n[s].setFromProjectionMatrix(Ld,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new rs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ir=class extends Vn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},kl=new w,Gl=new w,Dd=new se,Ro=new Rr,xl=new pi,uu=new w,Nd=new w,Vl=class extends Ce{constructor(t=new le,e=new Ir){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)kl.fromBufferAttribute(e,s-1),Gl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=kl.distanceTo(Gl);t.setAttribute("lineDistance",new Wt(n,1))}else jt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xl.copy(n.boundingSphere),xl.applyMatrix4(s),xl.radius+=r,t.ray.intersectsSphere(xl)===!1)return;Dd.copy(s).invert(),Ro.copy(t.ray).applyMatrix4(Dd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=d,g=p-1;_<g;_+=c){let m=u.getX(_),x=u.getX(_+1),v=_l(this,t,Ro,l,m,x,_);v&&e.push(v)}if(this.isLineLoop){let _=u.getX(p-1),g=u.getX(d),m=_l(this,t,Ro,l,_,g,p-1);m&&e.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let _=d,g=p-1;_<g;_+=c){let m=_l(this,t,Ro,l,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){let _=_l(this,t,Ro,l,p-1,d,p-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _l(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(kl.fromBufferAttribute(a,s),Gl.fromBufferAttribute(a,r),e.distanceSqToSegment(kl,Gl,uu,Nd)>n)return;uu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(uu);if(!(c<t.near||c>t.far))return{distance:c,point:Nd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Ud=new w,Fd=new w,Yo=class extends Vl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ud.fromBufferAttribute(e,s),Fd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ud.distanceTo(Fd);t.setAttribute("lineDistance",new Wt(n,1))}else jt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var As=class extends Vn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Od=new se,vu=new Rr,yl=new pi,vl=new w,Pr=class extends Ce{constructor(t=new le,e=new As){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(s),yl.radius+=r,t.ray.intersectsSphere(yl)===!1)return;Od.copy(s).invert(),vu.copy(t.ray).applyMatrix4(Od);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,_=d;p<_;p++){let g=c.getX(p);vl.fromBufferAttribute(h,g),Bd(vl,g,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=f,_=d;p<_;p++)vl.fromBufferAttribute(h,p),Bd(vl,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Bd(i,t,e,n,s,r,o){let a=vu.distanceSqToPoint(i);if(a<e){let l=new w;vu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Zo=class extends xn{constructor(t=[],e=Bs,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},sn=class extends xn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fi=class extends xn{constructor(t,e,n=ii,s,r,o,a=tn,l=tn,c,u=Ni,h=1){if(u!==Ni&&u!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},$o=class extends Fi{constructor(t,e=ii,n=Bs,s,r,o=tn,a=tn,l,c=Ni){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Jo=class extends xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},_e=class i extends le{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(h,2));function p(_,g,m,x,v,y,M,E,S,b,D){let P=y/S,F=M/b,H=y/2,$=M/2,N=E/2,q=S+1,nt=b+1,K=0,xt=0,B=new w;for(let J=0;J<nt;J++){let it=J*F-$;for(let vt=0;vt<q;vt++){let Ut=vt*P-H;B[_]=Ut*x,B[g]=it*v,B[m]=N,c.push(B.x,B.y,B.z),B[_]=0,B[g]=0,B[m]=E>0?1:-1,u.push(B.x,B.y,B.z),h.push(vt/S),h.push(1-J/b),K+=1}}for(let J=0;J<b;J++)for(let it=0;it<S;it++){let vt=f+it+q*J,Ut=f+it+q*(J+1),Q=f+(it+1)+q*(J+1),At=f+(it+1)+q*J;l.push(vt,Ut,At),l.push(Ut,Q,At),xt+=6}a.addGroup(d,xt,D),d+=xt,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},_n=class i extends le{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=e/2,h=Math.PI/2*t,f=e,d=2*h+f,p=n*2+r,_=s+1,g=new w,m=new w;for(let x=0;x<=p;x++){let v=0,y=0,M=0,E=0;if(x<=n){let D=x/n,P=D*Math.PI/2;y=-u-t*Math.cos(P),M=t*Math.sin(P),E=-t*Math.cos(P),v=D*h}else if(x<=n+r){let D=(x-n)/r;y=-u+D*e,M=t,E=0,v=h+D*f}else{let D=(x-n-r)/n,P=D*Math.PI/2;y=u+t*Math.sin(P),M=t*Math.cos(P),E=t*Math.sin(P),v=h+f+D*h}let S=Math.max(0,Math.min(1,v/d)),b=0;x===0?b=.5/s:x===p&&(b=-.5/s);for(let D=0;D<=s;D++){let P=D/s,F=P*Math.PI*2,H=Math.sin(F),$=Math.cos(F);m.x=-M*$,m.y=y,m.z=M*H,a.push(m.x,m.y,m.z),g.set(-M*$,E,M*H),g.normalize(),l.push(g.x,g.y,g.z),c.push(P+b,S)}if(x>0){let D=(x-1)*_;for(let P=0;P<s;P++){let F=D+P,H=D+P+1,$=x*_+P,N=x*_+P+1;o.push(F,H,$),o.push(H,N,$)}}}this.setIndex(o),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ke=class i extends le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new w,u=new dt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let d=n+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(a,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},oe=class i extends le{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,_=[],g=n/2,m=0;x(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Wt(h,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(d,2));function x(){let y=new w,M=new w,E=0,S=(e-t)/n;for(let b=0;b<=r;b++){let D=[],P=b/r,F=P*(e-t)+t;for(let H=0;H<=s;H++){let $=H/s,N=$*l+a,q=Math.sin(N),nt=Math.cos(N);M.x=F*q,M.y=-P*n+g,M.z=F*nt,h.push(M.x,M.y,M.z),y.set(q,S,nt).normalize(),f.push(y.x,y.y,y.z),d.push($,1-P),D.push(p++)}_.push(D)}for(let b=0;b<s;b++)for(let D=0;D<r;D++){let P=_[D][b],F=_[D+1][b],H=_[D+1][b+1],$=_[D][b+1];(t>0||D!==0)&&(u.push(P,F,$),E+=3),(e>0||D!==r-1)&&(u.push(F,H,$),E+=3)}c.addGroup(m,E,0),m+=E}function v(y){let M=p,E=new dt,S=new w,b=0,D=y===!0?t:e,P=y===!0?1:-1;for(let H=1;H<=s;H++)h.push(0,g*P,0),f.push(0,P,0),d.push(.5,.5),p++;let F=p;for(let H=0;H<=s;H++){let N=H/s*l+a,q=Math.cos(N),nt=Math.sin(N);S.x=D*nt,S.y=g*P,S.z=D*q,h.push(S.x,S.y,S.z),f.push(0,P,0),E.x=q*.5+.5,E.y=nt*.5*P+.5,d.push(E.x,E.y),p++}for(let H=0;H<s;H++){let $=M+H,N=F+H;y===!0?u.push(N,N+1,$):u.push(N+1,N,$),b+=3}c.addGroup(m,b,y===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mi=class i extends oe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wl=class i extends le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let v=new w,y=new w,M=new w;for(let E=0;E<e.length;E+=3)d(e[E+0],v),d(e[E+1],y),d(e[E+2],M),l(v,y,M,x)}function l(x,v,y,M){let E=M+1,S=[];for(let b=0;b<=E;b++){S[b]=[];let D=x.clone().lerp(y,b/E),P=v.clone().lerp(y,b/E),F=E-b;for(let H=0;H<=F;H++)H===0&&b===E?S[b][H]=D:S[b][H]=D.clone().lerp(P,H/F)}for(let b=0;b<E;b++)for(let D=0;D<2*(E-b)-1;D++){let P=Math.floor(D/2);D%2===0?(f(S[b][P+1]),f(S[b+1][P]),f(S[b][P])):(f(S[b][P+1]),f(S[b+1][P+1]),f(S[b+1][P]))}}function c(x){let v=new w;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(x),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function u(){let x=new w;for(let v=0;v<r.length;v+=3){x.x=r[v+0],x.y=r[v+1],x.z=r[v+2];let y=g(x)/2/Math.PI+.5,M=m(x)/Math.PI+.5;o.push(y,1-M)}p(),h()}function h(){for(let x=0;x<o.length;x+=6){let v=o[x+0],y=o[x+2],M=o[x+4],E=Math.max(v,y,M),S=Math.min(v,y,M);E>.9&&S<.1&&(v<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),M<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,v){let y=x*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function p(){let x=new w,v=new w,y=new w,M=new w,E=new dt,S=new dt,b=new dt;for(let D=0,P=0;D<r.length;D+=9,P+=6){x.set(r[D+0],r[D+1],r[D+2]),v.set(r[D+3],r[D+4],r[D+5]),y.set(r[D+6],r[D+7],r[D+8]),E.set(o[P+0],o[P+1]),S.set(o[P+2],o[P+3]),b.set(o[P+4],o[P+5]),M.copy(x).add(v).add(y).divideScalar(3);let F=g(M);_(E,P+0,x,F),_(S,P+2,v,F),_(b,P+4,y,F)}}function _(x,v,y,M){M<0&&x.x===1&&(o[v]=x.x-1),y.x===0&&y.z===0&&(o[v]=M/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new dt:new w);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new w,s=[],r=[],o=[],a=new w,l=new se;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new w)}r[0]=new w,o[0]=new w;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(de(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(de(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Lr=class extends Cn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Xl=class extends Lr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Zu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var zd=new w,Hd=new w,fu=new Zu,du=new Zu,pu=new Zu,gi=class extends Cn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new w){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Hd.subVectors(s[0],s[1]).add(s[0]),c=Hd);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(zd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=zd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),fu.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,_,g),du.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,_,g),pu.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,_,g)}else this.curveType==="catmullrom"&&(fu.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),du.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),pu.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(fu.calc(l),du.calc(l),pu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new w().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function kd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function yg(i,t){let e=1-i;return e*e*t}function vg(i,t){return 2*(1-i)*i*t}function Mg(i,t){return i*i*t}function Do(i,t,e,n){return yg(i,t)+vg(i,e)+Mg(i,n)}function Sg(i,t){let e=1-i;return e*e*e*t}function bg(i,t){let e=1-i;return 3*e*e*i*t}function Eg(i,t){return 3*(1-i)*i*i*t}function Tg(i,t){return i*i*i*t}function No(i,t,e,n,s){return Sg(i,t)+bg(i,e)+Eg(i,n)+Tg(i,s)}var Ko=class extends Cn{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(No(t,s.x,r.x,o.x,a.x),No(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ql=class extends Cn{constructor(t=new w,e=new w,n=new w,s=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new w){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(No(t,s.x,r.x,o.x,a.x),No(t,s.y,r.y,o.y,a.y),No(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qo=class extends Cn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yl=class extends Cn{constructor(t=new w,e=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new w){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new w){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends Cn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Do(t,s.x,r.x,o.x),Do(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ta=class extends Cn{constructor(t=new w,e=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new w){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Do(t,s.x,r.x,o.x),Do(t,s.y,r.y,o.y),Do(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rs=class extends Cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(kd(a,l.x,c.x,u.x,h.x),kd(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},Zl=Object.freeze({__proto__:null,ArcCurve:Xl,CatmullRomCurve3:gi,CubicBezierCurve:Ko,CubicBezierCurve3:ql,EllipseCurve:Lr,LineCurve:Qo,LineCurve3:Yl,QuadraticBezierCurve:jo,QuadraticBezierCurve3:ta,SplineCurve:Rs}),$l=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Zl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},os=class extends $l{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Qo(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new jo(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Ko(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Rs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Lr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},En=class extends os{constructor(t){super(t),this.uuid=ki(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new os().fromJSON(s))}return this}};function wg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Np(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Pg(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let u=a,h=l;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return ea(r,o,e,a,l,c,0),o}function Np(i,t,e,n,s){let r;if(s===Gg(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Gd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Gd(o/n|0,i[o],i[o+1],r);return r&&Dr(r,r.next)&&(ia(r),r=r.next),r}function Cs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Dr(e,e.next)||Oe(e.prev,e,e.next)===0)){if(ia(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ea(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Fg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Rg(i,n,s,r):Ag(i)){t.push(l.i,i.i,c.i),ia(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Cg(Cs(i),t),ea(i,t,e,n,s,r,2)):o===2&&Ig(i,t,e,n,s,r):ea(Cs(i),t,e,n,s,r,1);break}}}function Ag(i){let t=i.prev,e=i,n=i.next;if(Oe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&Co(s,a,r,l,o,c,p.x,p.y)&&Oe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Rg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Oe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(u,h,f),_=Math.max(a,l,c),g=Math.max(u,h,f),m=Mu(d,p,t,e,n),x=Mu(_,g,t,e,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=m&&y&&y.z<=x;){if(v.x>=d&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&Co(a,u,l,h,c,f,v.x,v.y)&&Oe(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=_&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Co(a,u,l,h,c,f,y.x,y.y)&&Oe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=m;){if(v.x>=d&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&Co(a,u,l,h,c,f,v.x,v.y)&&Oe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=x;){if(y.x>=d&&y.x<=_&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Co(a,u,l,h,c,f,y.x,y.y)&&Oe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Cg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Dr(n,s)&&Fp(n,e,e.next,s)&&na(n,s)&&na(s,n)&&(t.push(n.i,e.i,s.i),ia(e),ia(e.next),e=i=s),e=e.next}while(e!==i);return Cs(e)}function Ig(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&zg(o,a)){let l=Op(o,a);o=Cs(o,o.next),l=Cs(l,l.next),ea(o,t,e,n,s,r,0),ea(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Pg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Np(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Bg(c))}s.sort(Lg);for(let r=0;r<s.length;r++)e=Dg(s[r],e);return e}function Lg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Dg(i,t){let e=Ng(i,t);if(!e)return t;let n=Op(e,i);return Cs(n,n.next),Cs(e,e.next)}function Ng(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Dr(i,e))return e;do{if(Dr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Up(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);na(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&Ug(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function Ug(i,t){return Oe(i.prev,i,t.prev)<0&&Oe(t.next,i,i.next)<0}function Fg(i,t,e,n){let s=i;do s.z===0&&(s.z=Mu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Og(s)}function Og(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Mu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Bg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Up(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Co(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Up(i,t,e,n,s,r,o,a)}function zg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Hg(i,t)&&(na(i,t)&&na(t,i)&&kg(i,t)&&(Oe(i.prev,i,t.prev)||Oe(i,t.prev,t))||Dr(i,t)&&Oe(i.prev,i,i.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Dr(i,t){return i.x===t.x&&i.y===t.y}function Fp(i,t,e,n){let s=Sl(Oe(i,t,e)),r=Sl(Oe(i,t,n)),o=Sl(Oe(e,n,i)),a=Sl(Oe(e,n,t));return!!(s!==r&&o!==a||s===0&&Ml(i,e,t)||r===0&&Ml(i,n,t)||o===0&&Ml(e,i,n)||a===0&&Ml(e,t,n))}function Ml(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Sl(i){return i>0?1:i<0?-1:0}function Hg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Fp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function na(i,t){return Oe(i.prev,i,i.next)<0?Oe(i,t,i.next)>=0&&Oe(i,i.prev,t)>=0:Oe(i,t,i.prev)<0||Oe(i,i.next,t)<0}function kg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Op(i,t){let e=Su(i.i,i.x,i.y),n=Su(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Gd(i,t,e,n){let s=Su(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ia(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Su(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var bu=class{static triangulate(t,e,n=2){return wg(t,e,n)}},kn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Vd(t),Wd(n,t);let o=t.length;e.forEach(Vd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Wd(n,e[l]);let a=bu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Vd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Wd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var xi=class i extends le{constructor(t=new En([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Wt(s,3)),this.setAttribute("uv",new Wt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Vg,v,y=!1,M,E,S,b;if(m){v=m.getSpacedPoints(u),y=!0,f=!1;let C=m.isCatmullRomCurve3?m.closed:!1;M=m.computeFrenetFrames(u,C),E=new w,S=new w,b=new w}f||(g=0,d=0,p=0,_=0);let D=a.extractPoints(c),P=D.shape,F=D.holes;if(!kn.isClockWise(P)){P=P.reverse();for(let C=0,O=F.length;C<O;C++){let L=F[C];kn.isClockWise(L)&&(F[C]=L.reverse())}}function $(C){let L=10000000000000001e-36,V=C[0];for(let z=1;z<=C.length;z++){let ct=z%C.length,et=C[ct],Tt=et.x-V.x,G=et.y-V.y,Z=Tt*Tt+G*G,I=Math.max(Math.abs(et.x),Math.abs(et.y),Math.abs(V.x),Math.abs(V.y)),gt=L*I*I;if(Z<=gt){C.splice(ct,1),z--;continue}V=et}}$(P),F.forEach($);let N=F.length,q=P;for(let C=0;C<N;C++){let O=F[C];P=P.concat(O)}function nt(C,O,L){return O||ee("ExtrudeGeometry: vec does not exist"),C.clone().addScaledVector(O,L)}let K=P.length;function xt(C,O,L){let V,z,ct,et=C.x-O.x,Tt=C.y-O.y,G=L.x-C.x,Z=L.y-C.y,I=et*et+Tt*Tt,gt=et*Z-Tt*G;if(Math.abs(gt)>Number.EPSILON){let pt=Math.sqrt(I),zt=Math.sqrt(G*G+Z*Z),X=O.x-Tt/pt,ut=O.y+et/pt,Y=L.x-Z/zt,bt=L.y+G/zt,R=((Y-X)*Z-(bt-ut)*G)/(et*Z-Tt*G);V=X+et*R-C.x,z=ut+Tt*R-C.y;let T=V*V+z*z;if(T<=2)return new dt(V,z);ct=Math.sqrt(T/2)}else{let pt=!1;et>Number.EPSILON?G>Number.EPSILON&&(pt=!0):et<-Number.EPSILON?G<-Number.EPSILON&&(pt=!0):Math.sign(Tt)===Math.sign(Z)&&(pt=!0),pt?(V=-Tt,z=et,ct=Math.sqrt(I)):(V=et,z=Tt,ct=Math.sqrt(I/2))}return new dt(V/ct,z/ct)}let B=[];for(let C=0,O=q.length,L=O-1,V=C+1;C<O;C++,L++,V++)L===O&&(L=0),V===O&&(V=0),B[C]=xt(q[C],q[L],q[V]);let J=[],it,vt=B.concat();for(let C=0,O=N;C<O;C++){let L=F[C];it=[];for(let V=0,z=L.length,ct=z-1,et=V+1;V<z;V++,ct++,et++)ct===z&&(ct=0),et===z&&(et=0),it[V]=xt(L[V],L[ct],L[et]);J.push(it),vt=vt.concat(it)}let Ut;if(g===0)Ut=kn.triangulateShape(q,F);else{let C=[],O=[];for(let L=0;L<g;L++){let V=L/g,z=d*Math.cos(V*Math.PI/2),ct=p*Math.sin(V*Math.PI/2)+_;for(let et=0,Tt=q.length;et<Tt;et++){let G=nt(q[et],B[et],ct);It(G.x,G.y,-z),V===0&&C.push(G)}for(let et=0,Tt=N;et<Tt;et++){let G=F[et];it=J[et];let Z=[];for(let I=0,gt=G.length;I<gt;I++){let pt=nt(G[I],it[I],ct);It(pt.x,pt.y,-z),V===0&&Z.push(pt)}V===0&&O.push(Z)}}Ut=kn.triangulateShape(C,O)}let Q=Ut.length,At=p+_;for(let C=0;C<K;C++){let O=f?nt(P[C],vt[C],At):P[C];y?(S.copy(M.normals[0]).multiplyScalar(O.x),E.copy(M.binormals[0]).multiplyScalar(O.y),b.copy(v[0]).add(S).add(E),It(b.x,b.y,b.z)):It(O.x,O.y,0)}for(let C=1;C<=u;C++)for(let O=0;O<K;O++){let L=f?nt(P[O],vt[O],At):P[O];y?(S.copy(M.normals[C]).multiplyScalar(L.x),E.copy(M.binormals[C]).multiplyScalar(L.y),b.copy(v[C]).add(S).add(E),It(b.x,b.y,b.z)):It(L.x,L.y,h/u*C)}for(let C=g-1;C>=0;C--){let O=C/g,L=d*Math.cos(O*Math.PI/2),V=p*Math.sin(O*Math.PI/2)+_;for(let z=0,ct=q.length;z<ct;z++){let et=nt(q[z],B[z],V);It(et.x,et.y,h+L)}for(let z=0,ct=F.length;z<ct;z++){let et=F[z];it=J[z];for(let Tt=0,G=et.length;Tt<G;Tt++){let Z=nt(et[Tt],it[Tt],V);y?It(Z.x,Z.y+v[u-1].y,v[u-1].x+L):It(Z.x,Z.y,h+L)}}}Ot(),Vt();function Ot(){let C=s.length/3;if(f){let O=0,L=K*O;for(let V=0;V<Q;V++){let z=Ut[V];he(z[2]+L,z[1]+L,z[0]+L)}O=u+g*2,L=K*O;for(let V=0;V<Q;V++){let z=Ut[V];he(z[0]+L,z[1]+L,z[2]+L)}}else{for(let O=0;O<Q;O++){let L=Ut[O];he(L[2],L[1],L[0])}for(let O=0;O<Q;O++){let L=Ut[O];he(L[0]+K*u,L[1]+K*u,L[2]+K*u)}}n.addGroup(C,s.length/3-C,0)}function Vt(){let C=s.length/3,O=0;yt(q,O),O+=q.length;for(let L=0,V=F.length;L<V;L++){let z=F[L];yt(z,O),O+=z.length}n.addGroup(C,s.length/3-C,1)}function yt(C,O){let L=C.length;for(;--L>=0;){let V=L,z=L-1;z<0&&(z=C.length-1);for(let ct=0,et=u+g*2;ct<et;ct++){let Tt=K*ct,G=K*(ct+1),Z=O+V+Tt,I=O+z+Tt,gt=O+z+G,pt=O+V+G;Nt(Z,I,gt,pt)}}}function It(C,O,L){l.push(C),l.push(O),l.push(L)}function he(C,O,L){Rt(C),Rt(O),Rt(L);let V=s.length/3,z=x.generateTopUV(n,s,V-3,V-2,V-1);re(z[0]),re(z[1]),re(z[2])}function Nt(C,O,L,V){Rt(C),Rt(O),Rt(V),Rt(O),Rt(L),Rt(V);let z=s.length/3,ct=x.generateSideWallUV(n,s,z-6,z-3,z-2,z-1);re(ct[0]),re(ct[1]),re(ct[3]),re(ct[1]),re(ct[2]),re(ct[3])}function Rt(C){s.push(l[C*3+0]),s.push(l[C*3+1]),s.push(l[C*3+2])}function re(C){r.push(C.x),r.push(C.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Wg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Zl[s.type]().fromJSON(s)),new i(n,t.options)}},Vg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new dt(r,o),new dt(a,l),new dt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],_=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new dt(o,1-l),new dt(c,1-h),new dt(f,1-p),new dt(_,1-m)]:[new dt(a,1-l),new dt(u,1-h),new dt(d,1-p),new dt(g,1-m)]}};function Wg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Nr=class i extends Wl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Is=class i extends le{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=de(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,h=new w,f=new dt,d=new w,p=new w,_=new w,g=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,d.x=m*1,d.y=-g,d.z=m*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(p)}for(let x=0;x<=e;x++){let v=n+x*u*s,y=Math.sin(v),M=Math.cos(v);for(let E=0;E<=t.length-1;E++){h.x=t[E].x*y,h.y=t[E].y,h.z=t[E].x*M,o.push(h.x,h.y,h.z),f.x=x/e,f.y=E/(t.length-1),a.push(f.x,f.y);let S=l[3*E+0]*y,b=l[3*E+1],D=l[3*E+0]*M;c.push(S,b,D)}}for(let x=0;x<e;x++)for(let v=0;v<t.length-1;v++){let y=v+x*t.length,M=y,E=y+t.length,S=y+t.length+1,b=y+1;r.push(M,E,b),r.push(S,b,E)}this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("uv",new Wt(a,2)),this.setAttribute("normal",new Wt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var In=class i extends le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,f=e/l,d=[],p=[],_=[],g=[];for(let m=0;m<u;m++){let x=m*f-o;for(let v=0;v<c;v++){let y=v*h-r;p.push(y,-x,0),_.push(0,0,1),g.push(v/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){let v=x+c*m,y=x+c*(m+1),M=x+1+c*(m+1),E=x+1+c*m;d.push(v,y,E),d.push(y,M,E)}this.setIndex(d),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ps=class i extends le{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=t,f=(e-t)/s,d=new w,p=new dt;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let m=r+g/n*o;d.x=h*Math.cos(m),d.y=h*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,u.push(p.x,p.y)}h+=f}for(let _=0;_<s;_++){let g=_*(n+1);for(let m=0;m<n;m++){let x=m+g,v=x,y=x+n+1,M=x+n+2,E=x+1;a.push(v,y,E),a.push(y,M,E)}}this.setIndex(a),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ls=class i extends le{constructor(t=new En([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Wt(s,3)),this.setAttribute("normal",new Wt(r,3)),this.setAttribute("uv",new Wt(o,2));function c(u){let h=s.length/3,f=u.extractPoints(e),d=f.shape,p=f.holes;kn.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let x=p[g];kn.isClockWise(x)===!0&&(p[g]=x.reverse())}let _=kn.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let x=p[g];d=d.concat(x)}for(let g=0,m=d.length;g<m;g++){let x=d[g];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let g=0,m=_.length;g<m;g++){let x=_[g],v=x[0]+h,y=x[1]+h,M=x[2]+h;n.push(v,y,M),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Xg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Xg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ie=class i extends le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new w,f=new w,d=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){let x=[],v=m/n,y=o+v*a,M=t*Math.cos(y),E=Math.sqrt(t*t-M*M),S=0;m===0&&o===0?S=.5/e:m===n&&l===Math.PI&&(S=-.5/e);for(let b=0;b<=e;b++){let D=b/e,P=s+D*r;h.x=-E*Math.cos(P),h.y=M,h.z=E*Math.sin(P),p.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),g.push(D+S,1-v),x.push(c++)}u.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){let v=u[m][x+1],y=u[m][x],M=u[m+1][x],E=u[m+1][x+1];(m!==0||o>0)&&d.push(v,y,E),(m!==n-1||l<Math.PI)&&d.push(y,M,E)}this.setIndex(d),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var yn=class i extends le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new w,d=new w,p=new w;for(let _=0;_<=n;_++){let g=o+_/n*a;for(let m=0;m<=s;m++){let x=m/s*r;d.x=(t+e*Math.cos(g))*Math.cos(x),d.y=(t+e*Math.cos(g))*Math.sin(x),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(m/s),h.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let m=(s+1)*_+g-1,x=(s+1)*(_-1)+g-1,v=(s+1)*(_-1)+g,y=(s+1)*_+g;l.push(m,x,y),l.push(x,v,y)}this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ds=class i extends le{constructor(t=new ta(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new w,l=new w,c=new dt,u=new w,h=[],f=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Wt(h,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(d,2));function _(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),x(),m()}function g(v){u=t.getPointAt(v/e,u);let y=o.normals[v],M=o.binormals[v];for(let E=0;E<=s;E++){let S=E/s*Math.PI*2,b=Math.sin(S),D=-Math.cos(S);l.x=D*y.x+b*M.x,l.y=D*y.y+b*M.y,l.z=D*y.z+b*M.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function m(){for(let v=1;v<=e;v++)for(let y=1;y<=s;y++){let M=(s+1)*(v-1)+(y-1),E=(s+1)*v+(y-1),S=(s+1)*v+y,b=(s+1)*(v-1)+y;p.push(M,E,b),p.push(E,S,b)}}function x(){for(let v=0;v<=e;v++)for(let y=0;y<=s;y++)c.x=v/e,c.y=y/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Zl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Hs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Xd(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Xd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function dn(i){let t={};for(let e=0;e<i.length;e++){let n=Hs(i[e]);for(let s in n)t[s]=n[s]}return t}function Xd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function qg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function $u(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var Gi={clone:Hs,merge:dn},Yg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ze=class extends Vn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yg,this.fragmentShader=Zg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hs(t.uniforms),this.uniformsGroups=qg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new w().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ur=class extends ze{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qt=class extends Vn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var sa=class extends Vn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=fc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Jl=class extends Vn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Kl=class extends Vn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function xr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function bl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var as=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ql=class extends as{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xu,endingEnd:xu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case _u:r=t,a=2*e-n;break;case yu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _u:o=t,l=2*n-e;break;case yu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),_=p*p,g=_*p,m=-f*g+2*f*_-f*p,x=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*p+1,v=(-1-d)*g+(1.5+d)*_+.5*p,y=d*g-d*_;for(let M=0;M!==a;++M)r[M]=m*o[u+M]+x*o[c+M]+v*o[l+M]+y*o[h+M];return r}},jl=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},tc=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ec=class extends as{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-e)/(s-e),_=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*_+o[l+g]*p;return r}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let _=o[c+p],g=o[l+p],m=d*f+p*2,x=h[m],v=h[m+1],y=t*f+p*2,M=u[y],E=u[y+1],S=Jg(n,e,x,M,s);r[p]=Bp(S,_,v,E,g)}return r}};function Bp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function $g(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Jg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Bp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=$g(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Pn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xr(e,this.TimeBufferType),this.values=xr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:xr(t.times,Array),values:xr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),bl(t.settings)&&(n.settings={inTangents:xr(t.settings.inTangents,Array),outTangents:xr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ec(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Uo:e=this.InterpolantFactoryMethodDiscrete;break;case Fl:e=this.InterpolantFactoryMethodLinear;break;case wl:e=this.InterpolantFactoryMethodSmooth;break;case gu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Uo;case this.InterpolantFactoryMethodLinear:return Fl;case this.InterpolantFactoryMethodSmooth:return wl;case this.InterpolantFactoryMethodBezier:return gu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;bl(this.settings)&&(qd(this.settings.inTangents,t),qd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;bl(this.settings)&&(Yd(this.settings.inTangents,t),Yd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ee("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Bm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ee("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let _=e[h+p];if(_!==e[f+p]||_!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,bl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function qd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Yd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Fl;var ls=class extends Pn{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Uo;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var nc=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};nc.prototype.ValueTypeName="color";var ic=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};ic.prototype.ValueTypeName="number";var sc=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)Be.slerpFlat(r,0,o,c-a,o,c,l);return r}},ra=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new sc(this.times,this.values,this.getValueSize(),t)}};ra.prototype.ValueTypeName="quaternion";ra.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends Pn{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Uo;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var rc=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};rc.prototype.ValueTypeName="vector";var oc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zp=new oc,ac=class{constructor(t){this.manager=t!==void 0?t:zp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ac.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ns=class extends Ce{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},oa=class extends Ns{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},mu=new se,Zd=new w,$d=new w,aa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Zd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zd),$d.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($d),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){mu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(mu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Sr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(mu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},El=new w,Tl=new Be,fi=new w,la=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(El,Tl,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(El,Tl,fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(El,Tl,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(El,Tl,fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},is=new w,Jd=new dt,Kd=new dt,fn=class extends la{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Er*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Po*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Er*2*Math.atan(Math.tan(Po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(is.x,is.y).multiplyScalar(-t/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-t/is.z)}getViewSize(t,e){return this.getViewBounds(t,Jd,Kd),e.subVectors(Kd,Jd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Po*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Eu=class extends aa{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0}},ni=class extends Ns{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Eu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Us=class extends la{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Tu=class extends aa{constructor(){super(new Us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fr=class extends Ns{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new Tu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},ca=class extends Ns{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var _r=-90,yr=1,Or=class extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(_r,yr,t,e);s.layers=this.layers,this.add(s);let r=new fn(_r,yr,t,e);r.layers=this.layers,this.add(r);let o=new fn(_r,yr,t,e);o.layers=this.layers,this.add(o);let a=new fn(_r,yr,t,e);a.layers=this.layers,this.add(a);let l=new fn(_r,yr,t,e);l.layers=this.layers,this.add(l);let c=new fn(_r,yr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},lc=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ha=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Kg.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Kg(){this._document.hidden===!1&&this.reset()}var Ju="\\[\\]\\.:\\/",Qg=new RegExp("["+Ju+"]","g"),Ku="[^"+Ju+"]",jg="[^"+Ju.replace("\\.","")+"]",tx=/((?:WC+[\/:])*)/.source.replace("WC",Ku),ex=/(WCOD+)?/.source.replace("WCOD",jg),nx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ku),ix=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ku),sx=new RegExp("^"+tx+ex+nx+ix+"$"),rx=["material","materials","bones","map"],wu=class{constructor(t,e,n){let s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qg,"")}static parseTrackName(t){let e=sx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);rx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=wu;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rS=new Float32Array(1);var sf=class sf{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};sf.prototype.isMatrix2=!0;var Au=sf;function Qu(i,t,e,n){let s=ox(n);switch(e){case Ou:return i*t;case yc:return i*t/s.components*s.byteLength;case vc:return i*t/s.components*s.byteLength;case us:return i*t*2/s.components*s.byteLength;case Mc:return i*t*2/s.components*s.byteLength;case Bu:return i*t*3/s.components*s.byteLength;case si:return i*t*4/s.components*s.byteLength;case Sc:return i*t*4/s.components*s.byteLength;case va:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sa:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ec:case wc:return Math.max(i,16)*Math.max(t,8)/4;case bc:case Tc:return Math.max(i,8)*Math.max(t,8)/2;case Ac:case Rc:case Ic:case Pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Cc:case Ea:case Lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case zc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case qc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Yc:case Zc:case $c:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Jc:case Kc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ta:case Qc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ox(i){switch(i){case Tn:case Du:return{byteLength:1,components:1};case kr:case Nu:case rn:return{byteLength:2,components:1};case xc:case _c:return{byteLength:2,components:4};case ii:case gc:case Wn:return{byteLength:4,components:1};case Uu:case Fu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function a0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ux(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){let p=h[f],_=h[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){let _=h[d];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var fx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dx=`#ifdef USE_ALPHAHASH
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
#endif`,px=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_x=`#ifdef USE_AOMAP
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
#endif`,yx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vx=`#ifdef USE_BATCHING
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
#endif`,Mx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ex=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tx=`#ifdef USE_IRIDESCENCE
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
#endif`,wx=`#ifdef USE_BUMPMAP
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
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ux=`#define PI 3.141592653589793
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
} // validated`,Fx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ox=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vx=`#ifdef USE_ENVMAP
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
#endif`,Wx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xx=`#ifdef USE_ENVMAP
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
#endif`,qx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yx=`#ifdef USE_ENVMAP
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
#endif`,Zx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qx=`#ifdef USE_GRADIENTMAP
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
}`,jx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,i_=`#ifdef USE_ENVMAP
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
#endif`,s_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l_=`PhysicalMaterial material;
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
#endif`,c_=`uniform sampler2D dfgLUT;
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
}`,h_=`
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
#endif`,u_=`#if defined( RE_IndirectDiffuse )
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
#endif`,f_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,p_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,__=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,v_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M_=`#if defined( USE_POINTS_UV )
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
#endif`,S_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T_=`#if defined( USE_MORPHCOLORS )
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
#endif`,w_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A_=`#ifdef USE_MORPHTARGETS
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
#endif`,R_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,N_=`#ifdef USE_NORMALMAP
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
#endif`,U_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,k_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,V_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J_=`float getShadowMask() {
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
}`,K_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q_=`#ifdef USE_SKINNING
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
#endif`,j_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ty=`#ifdef USE_SKINNING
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
#endif`,ey=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ny=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ry=`#ifdef USE_TRANSMISSION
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
#endif`,oy=`#ifdef USE_TRANSMISSION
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
#endif`,ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,uy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fy=`uniform sampler2D t2D;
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
}`,dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,py=`uniform float backgroundBlurriness;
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
}`,my=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xy=`#include <common>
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
}`,_y=`#if DEPTH_PACKING == 3200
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
}`,yy=`#define DISTANCE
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
}`,vy=`#define DISTANCE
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
}`,My=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,by=`uniform float scale;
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
}`,Ey=`uniform vec3 diffuse;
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
}`,Ty=`#include <common>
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
}`,wy=`uniform vec3 diffuse;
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
}`,Ay=`#define LAMBERT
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
}`,Ry=`#define LAMBERT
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
}`,Cy=`#define MATCAP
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
}`,Iy=`#define MATCAP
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
}`,Py=`#define NORMAL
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
}`,Ly=`#define NORMAL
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
}`,Dy=`#define PHONG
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
}`,Ny=`#define PHONG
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
}`,Uy=`#define STANDARD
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
}`,Fy=`#define STANDARD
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
}`,Oy=`#define TOON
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
}`,By=`#define TOON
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
}`,zy=`uniform float size;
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
}`,Hy=`uniform vec3 diffuse;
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
}`,ky=`#include <common>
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
}`,Gy=`uniform vec3 color;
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
}`,Vy=`uniform float rotation;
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
}`,Wy=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:fx,alphahash_pars_fragment:dx,alphamap_fragment:px,alphamap_pars_fragment:mx,alphatest_fragment:gx,alphatest_pars_fragment:xx,aomap_fragment:_x,aomap_pars_fragment:yx,batching_pars_vertex:vx,batching_vertex:Mx,begin_vertex:Sx,beginnormal_vertex:bx,bsdfs:Ex,iridescence_fragment:Tx,bumpmap_pars_fragment:wx,clipping_planes_fragment:Ax,clipping_planes_pars_fragment:Rx,clipping_planes_pars_vertex:Cx,clipping_planes_vertex:Ix,color_fragment:Px,color_pars_fragment:Lx,color_pars_vertex:Dx,color_vertex:Nx,common:Ux,defaultnormal_vertex:Fx,displacementmap_pars_vertex:Ox,displacementmap_vertex:Bx,emissivemap_fragment:zx,emissivemap_pars_fragment:Hx,colorspace_fragment:kx,colorspace_pars_fragment:Gx,envmap_fragment:Vx,envmap_common_pars_fragment:Wx,envmap_pars_fragment:Xx,envmap_pars_vertex:qx,envmap_physical_pars_fragment:i_,envmap_vertex:Yx,fog_vertex:Zx,fog_pars_vertex:$x,fog_fragment:Jx,fog_pars_fragment:Kx,gradientmap_pars_fragment:Qx,lightmap_pars_fragment:jx,lights_lambert_fragment:t_,lights_lambert_pars_fragment:e_,lights_pars_begin:n_,lights_toon_fragment:s_,lights_toon_pars_fragment:r_,lights_phong_fragment:o_,lights_phong_pars_fragment:a_,lights_physical_fragment:l_,lights_physical_pars_fragment:c_,lights_fragment_begin:h_,lights_fragment_maps:u_,lights_fragment_end:f_,lightprobes_pars_fragment:d_,logdepthbuf_fragment:p_,logdepthbuf_pars_fragment:m_,logdepthbuf_pars_vertex:g_,logdepthbuf_vertex:x_,map_fragment:__,map_pars_fragment:y_,map_particle_fragment:v_,map_particle_pars_fragment:M_,metalnessmap_fragment:S_,metalnessmap_pars_fragment:b_,morphinstance_vertex:E_,morphcolor_vertex:T_,morphnormal_vertex:w_,morphtarget_pars_vertex:A_,morphtarget_vertex:R_,normal_fragment_begin:C_,normal_fragment_maps:I_,normal_pars_fragment:P_,normal_pars_vertex:L_,normal_vertex:D_,normalmap_pars_fragment:N_,clearcoat_normal_fragment_begin:U_,clearcoat_normal_fragment_maps:F_,clearcoat_pars_fragment:O_,iridescence_pars_fragment:B_,opaque_fragment:z_,packing:H_,premultiplied_alpha_fragment:k_,project_vertex:G_,dithering_fragment:V_,dithering_pars_fragment:W_,roughnessmap_fragment:X_,roughnessmap_pars_fragment:q_,shadowmap_pars_fragment:Y_,shadowmap_pars_vertex:Z_,shadowmap_vertex:$_,shadowmask_pars_fragment:J_,skinbase_vertex:K_,skinning_pars_vertex:Q_,skinning_vertex:j_,skinnormal_vertex:ty,specularmap_fragment:ey,specularmap_pars_fragment:ny,tonemapping_fragment:iy,tonemapping_pars_fragment:sy,transmission_fragment:ry,transmission_pars_fragment:oy,uv_pars_fragment:ay,uv_pars_vertex:ly,uv_vertex:cy,worldpos_vertex:hy,background_vert:uy,background_frag:fy,backgroundCube_vert:dy,backgroundCube_frag:py,cube_vert:my,cube_frag:gy,depth_vert:xy,depth_frag:_y,distance_vert:yy,distance_frag:vy,equirect_vert:My,equirect_frag:Sy,linedashed_vert:by,linedashed_frag:Ey,meshbasic_vert:Ty,meshbasic_frag:wy,meshlambert_vert:Ay,meshlambert_frag:Ry,meshmatcap_vert:Cy,meshmatcap_frag:Iy,meshnormal_vert:Py,meshnormal_frag:Ly,meshphong_vert:Dy,meshphong_frag:Ny,meshphysical_vert:Uy,meshphysical_frag:Fy,meshtoon_vert:Oy,meshtoon_frag:By,points_vert:zy,points_frag:Hy,shadow_vert:ky,shadow_frag:Gy,sprite_vert:Vy,sprite_frag:Wy},kt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Mi={basic:{uniforms:dn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:dn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:dn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:dn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:dn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:dn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:dn([kt.points,kt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:dn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:dn([kt.common,kt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:dn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:dn([kt.sprite,kt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:dn([kt.common,kt.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:dn([kt.lights,kt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};Mi.physical={uniforms:dn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var th={r:0,b:0,g:0},Xy=new se,l0=new ne;l0.set(-1,0,0,0,1,0,0,0,1);function qy(i,t,e,n,s,r){let o=new Qt(0),a=s===!0?0:1,l,c,u=null,h=0,f=null;function d(x){let v=x.isScene===!0?x.background:null;if(v&&v.isTexture){let y=x.backgroundBlurriness>0;v=t.get(v,y)}return v}function p(x){let v=!1,y=d(x);y===null?g(o,a):y&&y.isColor&&(g(y,1),v=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(x,v){let y=d(v);y&&y.isCubeTexture?(c===void 0&&(c=new St(new _e(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:Hs(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,E,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Xy.makeRotationFromEuler(v.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(l0),c.material.toneMapped=pe.getTransfer(y.colorSpace)!==ve,(u!==y||h!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new St(new In(2,2),new ze({name:"BackgroundMaterial",uniforms:Hs(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=pe.getTransfer(y.colorSpace)!==ve,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,v){x.getRGB(th,$u(i)),e.buffers.color.setClear(th.r,th.g,th.b,v,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),a=v,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,g(o,a)},render:p,addToRenderList:_,dispose:m}}function Yy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(F,H,$,N,q){let nt=!1,K=h(F,N,$,H);r!==K&&(r=K,c(r.object)),nt=d(F,N,$,q),nt&&p(F,N,$,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(nt||o)&&(o=!1,y(F,H,$,N),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function u(F){return i.deleteVertexArray(F)}function h(F,H,$,N){let q=N.wireframe===!0,nt=n[H.id];nt===void 0&&(nt={},n[H.id]=nt);let K=F.isInstancedMesh===!0?F.id:0,xt=nt[K];xt===void 0&&(xt={},nt[K]=xt);let B=xt[$.id];B===void 0&&(B={},xt[$.id]=B);let J=B[q];return J===void 0&&(J=f(l()),B[q]=J),J}function f(F){let H=[],$=[],N=[];for(let q=0;q<e;q++)H[q]=0,$[q]=0,N[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:$,attributeDivisors:N,object:F,attributes:{},index:null}}function d(F,H,$,N){let q=r.attributes,nt=H.attributes,K=0,xt=$.getAttributes();for(let B in xt)if(xt[B].location>=0){let it=q[B],vt=nt[B];if(vt===void 0&&(B==="instanceMatrix"&&F.instanceMatrix&&(vt=F.instanceMatrix),B==="instanceColor"&&F.instanceColor&&(vt=F.instanceColor)),it===void 0||it.attribute!==vt||vt&&it.data!==vt.data)return!0;K++}return r.attributesNum!==K||r.index!==N}function p(F,H,$,N){let q={},nt=H.attributes,K=0,xt=$.getAttributes();for(let B in xt)if(xt[B].location>=0){let it=nt[B];it===void 0&&(B==="instanceMatrix"&&F.instanceMatrix&&(it=F.instanceMatrix),B==="instanceColor"&&F.instanceColor&&(it=F.instanceColor));let vt={};vt.attribute=it,it&&it.data&&(vt.data=it.data),q[B]=vt,K++}r.attributes=q,r.attributesNum=K,r.index=N}function _(){let F=r.newAttributes;for(let H=0,$=F.length;H<$;H++)F[H]=0}function g(F){m(F,0)}function m(F,H){let $=r.newAttributes,N=r.enabledAttributes,q=r.attributeDivisors;$[F]=1,N[F]===0&&(i.enableVertexAttribArray(F),N[F]=1),q[F]!==H&&(i.vertexAttribDivisor(F,H),q[F]=H)}function x(){let F=r.newAttributes,H=r.enabledAttributes;for(let $=0,N=H.length;$<N;$++)H[$]!==F[$]&&(i.disableVertexAttribArray($),H[$]=0)}function v(F,H,$,N,q,nt,K){K===!0?i.vertexAttribIPointer(F,H,$,q,nt):i.vertexAttribPointer(F,H,$,N,q,nt)}function y(F,H,$,N){_();let q=N.attributes,nt=$.getAttributes(),K=H.defaultAttributeValues;for(let xt in nt){let B=nt[xt];if(B.location>=0){let J=q[xt];if(J===void 0&&(xt==="instanceMatrix"&&F.instanceMatrix&&(J=F.instanceMatrix),xt==="instanceColor"&&F.instanceColor&&(J=F.instanceColor)),J!==void 0){let it=J.normalized,vt=J.itemSize,Ut=t.get(J);if(Ut===void 0)continue;let Q=Ut.buffer,At=Ut.type,Ot=Ut.bytesPerElement,Vt=At===i.INT||At===i.UNSIGNED_INT||J.gpuType===gc;if(J.isInterleavedBufferAttribute){let yt=J.data,It=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,he=J.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Nt=0;Nt<B.locationSize;Nt++)m(B.location+Nt,yt.meshPerAttribute);F.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Nt=0;Nt<B.locationSize;Nt++)g(B.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Nt=0;Nt<B.locationSize;Nt++)v(B.location+Nt,vt/B.locationSize,At,it,It*Ot,(he+vt/B.locationSize*Nt)*Ot,Vt)}else{if(J.isInstancedBufferAttribute){for(let yt=0;yt<B.locationSize;yt++)m(B.location+yt,J.meshPerAttribute);F.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let yt=0;yt<B.locationSize;yt++)g(B.location+yt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let yt=0;yt<B.locationSize;yt++)v(B.location+yt,vt/B.locationSize,At,it,vt*Ot,vt/B.locationSize*yt*Ot,Vt)}}else if(K!==void 0){let it=K[xt];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(B.location,it);break;case 3:i.vertexAttrib3fv(B.location,it);break;case 4:i.vertexAttrib4fv(B.location,it);break;default:i.vertexAttrib1fv(B.location,it)}}}}x()}function M(){D();for(let F in n){let H=n[F];for(let $ in H){let N=H[$];for(let q in N){let nt=N[q];for(let K in nt)u(nt[K].object),delete nt[K];delete N[q]}}delete n[F]}}function E(F){if(n[F.id]===void 0)return;let H=n[F.id];for(let $ in H){let N=H[$];for(let q in N){let nt=N[q];for(let K in nt)u(nt[K].object),delete nt[K];delete N[q]}}delete n[F.id]}function S(F){for(let H in n){let $=n[H];for(let N in $){let q=$[N];if(q[F.id]===void 0)continue;let nt=q[F.id];for(let K in nt)u(nt[K].object),delete nt[K];delete q[F.id]}}}function b(F){for(let H in n){let $=n[H],N=F.isInstancedMesh===!0?F.id:0,q=$[N];if(q!==void 0){for(let nt in q){let K=q[nt];for(let xt in K)u(K[xt].object),delete K[xt];delete q[nt]}delete $[N],Object.keys($).length===0&&delete n[H]}}}function D(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:P,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:S,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function Zy(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function $y(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==si&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let b=S===rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Tn&&S!==Wn&&!b&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(jt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:y,maxSamples:M,samples:E}}function Jy(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Rn,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let x=r?0:n,v=x*4,y=m.clippingState||null;l.value=y,y=u(p,f,v,d);for(let M=0;M!==v;++M)y[M]=e[M];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,p){let _=h!==null?h.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let m=d+_*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,y=d;v!==_;++v,y+=4)o.copy(h[v]).applyMatrix4(x,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var Ca=class extends Xe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Zo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _e(5,5,5),r=new ze({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:Oi});r.uniforms.tEquirect.value=e;let o=new St(s,r),a=e.minFilter;return e.minFilter===Bi&&(e.minFilter=gn),new Or(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Hp=256,Ky=3,Qy=20,c0=256,h0=16,jy=3,tv=new w,ev=new Qt,Vr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Or(1,10,null),this._boxMesh=new St(new _e(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=tv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(ev));let g=new Or(n,s,u);return g.position.copy(a),g.update(l,t),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hp,Xu(t))}_fromTexture(t,e){t.mapping===Bs||t.mapping===Hr?this._setSize(t.image.length===0?Hp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=kp(t,!1,!1),n=Math.log2(t)-Ky;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=kp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Bs||t.mapping===Hr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=nv(),this._integrationMaterial=iv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/h0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-jy)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(c0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=sv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function kp(i,t,e){return new Ca(i,{minFilter:Bi,generateMipmaps:t,type:rn,colorSpace:Fo,depthBuffer:e})}function Ia(i,t,e){return new ze({name:i,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:qe,blending:Oi,depthTest:!1,depthWrite:!1})}function nv(){return Ia("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${c0}u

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
	`)}function iv(){return Ia("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:h0}},`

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
	`)}function sv(){return Ia("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Qy}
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
	`)}function Gp(){return Ia("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vp(){return Ia("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function rv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===dc||d===pc)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new Ca(p.height);return _.fromEquirectangularTexture(i,f),t.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===dc||d===pc,_=d===Bs||d===Hr;if(p||_){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Vr(i)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let x=f.image;return p&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new Vr(i)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function a(f,d){return d===dc?f.mapping=Bs:d===pc&&(f.mapping=Hr),f}function l(f){let d=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function ov(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Io("WebGLRenderer: "+n+" extension not supported."),s}}}function av(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function u(p){let _=p.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function h(p){let _=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let x=_!==null?_.array.length:g.array.length/3-1,v=g.count>=65535?Vo:Go,y=new v(Math.ceil(x/3)*6,1),M=y.array;if(_!==null){let S=_.array;m=_.version;for(let b=0,D=0;b<x;b+=3){let P=S[b+0],F=S[b+1],H=S[b+2];M[D++]=P,M[D++]=F,M[D++]=F,M[D++]=H,M[D++]=H,M[D++]=P}}else{m=g.version;for(let S=0,b=0;S<x;S+=3){let D=S+0,P=S+1,F=S+2;M[b++]=D,M[b++]=P,M[b++]=P,M[b++]=F,M[b++]=F,M[b++]=D}}y.version=m;let E=r.get(p);E&&t.remove(E),r.set(p,y)}function f(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function lv(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*o),e.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*o,d),e.update(f,n,d))}function u(h,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let _=0;for(let g=0;g<d;g++)_+=f[g];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function cv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ee("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function hv(i,t,e){let n=new WeakMap,s=new Ne;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let D=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),_===!0&&(v=3);let y=a.attributes.position.count*v,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*M*4*h),S=new Ho(E,y,M,h);S.type=Wn,S.needsUpdate=!0;let b=v*4;for(let P=0;P<h;P++){let F=g[P],H=m[P],$=x[P],N=y*M*4*P;for(let q=0;q<F.count;q++){let nt=q*b;d===!0&&(s.fromBufferAttribute(F,q),E[N+nt+0]=s.x,E[N+nt+1]=s.y,E[N+nt+2]=s.z,E[N+nt+3]=0),p===!0&&(s.fromBufferAttribute(H,q),E[N+nt+4]=s.x,E[N+nt+5]=s.y,E[N+nt+6]=s.z,E[N+nt+7]=0),_===!0&&(s.fromBufferAttribute($,q),E[N+nt+8]=s.x,E[N+nt+9]=s.y,E[N+nt+10]=s.z,E[N+nt+11]=$.itemSize===4?s.w:1)}}f={count:h,texture:S,size:new dt(y,M)},n.set(a,f),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function uv(i,t,e,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var fv={[da]:"LINEAR_TONE_MAPPING",[pa]:"REINHARD_TONE_MAPPING",[ma]:"CINEON_TONE_MAPPING",[Os]:"ACES_FILMIC_TONE_MAPPING",[xa]:"AGX_TONE_MAPPING",[_a]:"NEUTRAL_TONE_MAPPING",[ga]:"CUSTOM_TONE_MAPPING"};function dv(i,t,e,n,s,r){let o=new Xe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new le;u.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Wt([0,2,0,0,2,0],2));let h=new Ur({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new St(u,h),d=new Us(-1,1,1,-1,0,1),p=null,_=null,g=!1,m,x=null,v=[],y=!1;this.setSize=function(M,E){o.setSize(M,E),a!==null&&a.setSize(M,E),l!==null&&l.setSize(M,E);for(let S=0;S<v.length;S++){let b=v[S];b.setSize&&b.setSize(M,E)}},this.setEffects=function(M){v=M,y=v.length>0&&v[0].isRenderPass===!0;let E=o.width,S=o.height;v.length>0&&a===null&&(a=new Xe(E,S,{type:rn,depthBuffer:!1,stencilBuffer:!1}),l=new Xe(E,S,{type:rn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&v.some(D=>D.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new Fi(E,S),r===!0&&(c.format=zi,c.type=zs)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let D=0;D<v.length;D++){let P=v[D];P.setSize&&P.setSize(E,S),b&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(M,E){if(g||M.toneMapping===_i&&v.length===0)return!1;if(x=E,E!==null){let S=E.width,b=E.height;(o.width!==S||o.height!==b)&&this.setSize(S,b)}return y===!1&&M.setRenderTarget(o),m=M.toneMapping,M.toneMapping=_i,!0},this.hasRenderPass=function(){return y},this.end=function(M,E){M.toneMapping=m,g=!0;let S=o,b=a;for(let D=0;D<v.length;D++){let P=v[D];P.enabled!==!1&&(P.render(M,b,S,E),P.needsSwap!==!1&&(S=b,b=b===a?l:a))}if(p!==M.outputColorSpace||_!==M.toneMapping){p=M.outputColorSpace,_=M.toneMapping,h.defines={},pe.getTransfer(p)===ve&&(h.defines.SRGB_TRANSFER="");let D=fv[_];D&&(h.defines[D]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=S.texture,M.setRenderTarget(x),M.render(f,d),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var u0=new xn,f0=new Fi(1,1),d0=new $o(1),p0=new Ho,m0=new zl,g0=new Zo,Wp=[],Xp=[],qp=new Float32Array(16),Yp=new Float32Array(9),Zp=new Float32Array(4);function Wr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Wp[s];if(r===void 0&&(r=new Float32Array(s),Wp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ih(i,t){let e=Xp[t];e===void 0&&(e=new Int32Array(t),Xp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function pv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function gv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function xv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function _v(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;Zp.set(n),i.uniformMatrix2fv(this.addr,!1,Zp),Ze(e,n)}}function yv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;Yp.set(n),i.uniformMatrix3fv(this.addr,!1,Yp),Ze(e,n)}}function vv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;qp.set(n),i.uniformMatrix4fv(this.addr,!1,qp),Ze(e,n)}}function Mv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function Ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function Tv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function Av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function Rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function sh(i){return i.version===0&&(i.compareFunction=ku,i.needsUpdate=!0),i}function Cv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=sh(f0):r=u0,e.setTexture2D(t||r,s)}function Iv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||m0,s)}function Pv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=sh(d0):r=g0,e.setTextureCube(t||r,s)}function Lv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||p0,s)}function Dv(i){switch(i){case 5126:return pv;case 35664:return mv;case 35665:return gv;case 35666:return xv;case 35674:return _v;case 35675:return yv;case 35676:return vv;case 5124:case 35670:return Mv;case 35667:case 35671:return Sv;case 35668:case 35672:return bv;case 35669:case 35673:return Ev;case 5125:return Tv;case 36294:return wv;case 36295:return Av;case 36296:return Rv;case 35678:case 36198:case 36298:case 36306:case 35682:return Cv;case 35679:case 36299:case 36307:return Iv;case 35680:case 36300:case 36308:case 36293:return Pv;case 36289:case 36303:case 36311:case 36292:return Lv}}function Nv(i,t){i.uniform1fv(this.addr,t)}function Uv(i,t){let e=Wr(t,this.size,2);i.uniform2fv(this.addr,e)}function Fv(i,t){let e=Wr(t,this.size,3);i.uniform3fv(this.addr,e)}function Ov(i,t){let e=Wr(t,this.size,4);i.uniform4fv(this.addr,e)}function Bv(i,t){let e=Wr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function zv(i,t){let e=Wr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Hv(i,t){let e=Wr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function kv(i,t){i.uniform1iv(this.addr,t)}function Gv(i,t){i.uniform2iv(this.addr,t)}function Vv(i,t){i.uniform3iv(this.addr,t)}function Wv(i,t){i.uniform4iv(this.addr,t)}function Xv(i,t){i.uniform1uiv(this.addr,t)}function qv(i,t){i.uniform2uiv(this.addr,t)}function Yv(i,t){i.uniform3uiv(this.addr,t)}function Zv(i,t){i.uniform4uiv(this.addr,t)}function $v(i,t,e){let n=this.cache,s=t.length,r=ih(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=sh(f0):o=u0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Jv(i,t,e){let n=this.cache,s=t.length,r=ih(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||m0,r[o])}function Kv(i,t,e){let n=this.cache,s=t.length,r=ih(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=sh(d0):o=g0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Qv(i,t,e){let n=this.cache,s=t.length,r=ih(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||p0,r[o])}function jv(i){switch(i){case 5126:return Nv;case 35664:return Uv;case 35665:return Fv;case 35666:return Ov;case 35674:return Bv;case 35675:return zv;case 35676:return Hv;case 5124:case 35670:return kv;case 35667:case 35671:return Gv;case 35668:case 35672:return Vv;case 35669:case 35673:return Wv;case 5125:return Xv;case 36294:return qv;case 36295:return Yv;case 36296:return Zv;case 35678:case 36198:case 36298:case 36306:case 35682:return $v;case 35679:case 36299:case 36307:return Jv;case 35680:case 36300:case 36308:case 36293:return Kv;case 36289:case 36303:case 36311:case 36292:return Qv}}var af=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Dv(e.type)}},lf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jv(e.type)}},cf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},rf=/(\w+)(\])?(\[|\.)?/g;function $p(i,t){i.seq.push(t),i.map[t.id]=t}function t1(i,t,e){let n=i.name,s=n.length;for(rf.lastIndex=0;;){let r=rf.exec(n),o=rf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){$p(e,c===void 0?new af(a,i,t):new lf(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new cf(a),$p(e,h)),e=h}}}var Gr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);t1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Jp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var e1=37297,n1=0;function i1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Kp=new ne;function s1(i){pe._getMatrix(Kp,pe.workingColorSpace,i);let t=`mat3( ${Kp.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case Oo:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Qp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+i1(i.getShaderSource(t),a)}else return r}function r1(i,t){let e=s1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var o1={[da]:"Linear",[pa]:"Reinhard",[ma]:"Cineon",[Os]:"ACESFilmic",[xa]:"AgX",[_a]:"Neutral",[ga]:"Custom"};function a1(i,t){let e=o1[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var eh=new w;function l1(){pe.getLuminanceCoefficients(eh);let i=eh.x.toFixed(4),t=eh.y.toFixed(4),e=eh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function h1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function u1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ra(i){return i!==""}function jp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function t0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var f1=/^[ \t]*#include +<([\w\d./]+)>/gm;function hf(i){return i.replace(f1,d1)}function d1(i,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return hf(e)}var p1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function e0(i){return i.replace(p1,m1)}function m1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function n0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var g1={[ua]:"SHADOWMAP_TYPE_PCF",[Br]:"SHADOWMAP_TYPE_VSM"};function x1(i){return g1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _1={[Hr]:"ENVMAP_MODE_REFRACTION"};function y1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":_1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var v1={[fc]:"ENVMAP_BLENDING_MULTIPLY",[xp]:"ENVMAP_BLENDING_MIX",[_p]:"ENVMAP_BLENDING_ADD"};function M1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":v1[i.combine]||"ENVMAP_BLENDING_NONE"}function S1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=x1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=y1(e),h=M1(e),f=c1(e),d=h1(r),p=s.createProgram(),_,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ra).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ra).join(`
`),g.length>0&&(g+=`
`)):(_=[n0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),g=[n0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?fe.tonemapping_pars_fragment:"",e.toneMapping!==_i?a1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,r1("linearToOutputTexel",e.outputColorSpace),l1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ra).join(`
`)),o=hf(o),o=jp(o,e),o=t0(o,e),a=hf(a),a=jp(a,e),a=t0(a,e),o=e0(o),a=e0(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===Vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=m+_+o,v=m+g+a,y=Jp(s,s.VERTEX_SHADER,x),M=Jp(s,s.FRAGMENT_SHADER,v);s.attachShader(p,y),s.attachShader(p,M),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(P){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(p)||"",H=s.getShaderInfoLog(y)||"",$=s.getShaderInfoLog(M)||"",N=F.trim(),q=H.trim(),nt=$.trim(),K=!0,xt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,M);else{let B=Qp(s,y,"vertex"),J=Qp(s,M,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+B+`
`+J)}else N!==""?jt("WebGLProgram: Program Info Log:",N):(q===""||nt==="")&&(xt=!1);xt&&(P.diagnostics={runnable:K,programLog:N,vertexShader:{log:q,prefix:_},fragmentShader:{log:nt,prefix:g}})}s.deleteShader(y),s.deleteShader(M),S=new Gr(s,p),b=u1(s,p)}let S;this.getUniforms=function(){return S===void 0&&E(this),S};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,e1)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=n1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=M,this}var b1=0,uf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ff(t),e.set(t,n)),n}},ff=class{constructor(t){this.id=b1++,this.code=t,this.usedTimes=0}};function E1(i){return i===us||i===Ea||i===Ta}function T1(i,t,e,n,s,r){let o=new ko,a=new uf,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(S){return l.add(S),S===0?"uv":`uv${S}`}function p(S,b,D,P,F,H){let $=P.fog,N=F.geometry,q=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?P.environment:null,nt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,K=t.get(S.envMap||q,nt),xt=f[S.type],B=n.precision;S.precision!==null&&(B=n.getMaxPrecision(S.precision),B!==S.precision&&jt("WebGLProgram.getParameters:",S.precision,"not supported, using",B,"instead."));let J=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,it=J!==void 0?J.length:0,vt=0;N.morphAttributes.position!==void 0&&(vt=1),N.morphAttributes.normal!==void 0&&(vt=2),N.morphAttributes.color!==void 0&&(vt=3);let Ut,Q,At,Ot;if(xt){let Ht=Mi[xt];Ut=Ht.vertexShader,Q=Ht.fragmentShader}else{Ut=S.vertexShader,Q=S.fragmentShader;let Ht=a.getVertexShaderStage(S),be=a.getFragmentShaderStage(S);a.update(S,Ht,be),At=Ht.id,Ot=be.id}let Vt=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),It=F.isInstancedMesh===!0,he=F.isBatchedMesh===!0,Nt=!!S.map,Rt=!!S.matcap,re=!!K,C=re&&K.isPMREMTexture===!0,O=!!S.aoMap,L=!!S.lightMap,V=!!S.bumpMap&&S.wireframe===!1,z=!!S.normalMap,ct=!!S.displacementMap,et=!!S.emissiveMap,Tt=!!S.metalnessMap,G=!!S.roughnessMap,Z=S.anisotropy>0,I=S.clearcoat>0,gt=S.diffuseRoughness>0,pt=S.dispersion>0,zt=S.retroreflectivity>0,X=S.iridescence>0,ut=S.sheen>0,Y=S.transmission>0,bt=Z&&!!S.anisotropyMap,R=I&&!!S.clearcoatMap,T=I&&!!S.clearcoatNormalMap,W=I&&!!S.clearcoatRoughnessMap,ft=gt&&!!S.diffuseRoughnessMap,at=X&&!!S.iridescenceMap,_t=X&&!!S.iridescenceThicknessMap,wt=ut&&!!S.sheenColorMap,lt=ut&&!!S.sheenRoughnessMap,ot=!!S.specularMap,mt=!!S.specularColorMap,U=!!S.specularIntensityMap,ht=Y&&!!S.transmissionMap,st=Y&&!!S.thicknessMap,Pt=!!S.gradientMap,Mt=!!S.alphaMap,Ct=S.alphaTest>0,Xt=!!S.alphaHash,ie=!!S.extensions,Et=_i;S.toneMapped&&(Vt===null||Vt.isXRRenderTarget===!0)&&(Et=i.toneMapping);let Kt=C?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,ue={shaderID:xt,shaderType:S.type,shaderName:S.name,vertexShader:Ut,fragmentShader:Q,defines:S.defines,customVertexShaderID:At,customFragmentShaderID:Ot,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:B,batching:he,batchingColor:he&&F._colorsTexture!==null,instancing:It,instancingColor:It&&F.instanceColor!==null,instancingMorph:It&&F.morphTexture!==null,outputColorSpace:Vt===null?i.outputColorSpace:Vt.isXRRenderTarget===!0?Vt.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:Nt,matcap:Rt,envMap:re,envMapMode:re&&K.mapping,envMapPMREM:C,envMapMaxLod:C?Kt.length-1:null,envMapSize:C?Kt[0].width:null,aoMap:O,lightMap:L,bumpMap:V,normalMap:z,displacementMap:ct,emissiveMap:et,normalMapObjectSpace:z&&S.normalMapType===Mp,normalMapTangentSpace:z&&S.normalMapType===wa,packedNormalMap:z&&S.normalMapType===wa&&E1(S.normalMap.format),metalnessMap:Tt,roughnessMap:G,anisotropy:Z,anisotropyMap:bt,clearcoat:I,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:gt,diffuseRoughnessMap:ft,dispersion:pt,retroreflection:zt,iridescence:X,iridescenceMap:at,iridescenceThicknessMap:_t,sheen:ut,sheenColorMap:wt,sheenRoughnessMap:lt,specularMap:ot,specularColorMap:mt,specularIntensityMap:U,transmission:Y,transmissionMap:ht,thicknessMap:st,gradientMap:Pt,opaque:S.transparent===!1&&S.blending===zr&&S.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Ct,alphaHash:Xt,combine:S.combine,mapUv:Nt&&d(S.map.channel),aoMapUv:O&&d(S.aoMap.channel),lightMapUv:L&&d(S.lightMap.channel),bumpMapUv:V&&d(S.bumpMap.channel),normalMapUv:z&&d(S.normalMap.channel),displacementMapUv:ct&&d(S.displacementMap.channel),emissiveMapUv:et&&d(S.emissiveMap.channel),metalnessMapUv:Tt&&d(S.metalnessMap.channel),roughnessMapUv:G&&d(S.roughnessMap.channel),anisotropyMapUv:bt&&d(S.anisotropyMap.channel),clearcoatMapUv:R&&d(S.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(S.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&d(S.diffuseRoughnessMap.channel),iridescenceMapUv:at&&d(S.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&d(S.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&d(S.sheenColorMap.channel),sheenRoughnessMapUv:lt&&d(S.sheenRoughnessMap.channel),specularMapUv:ot&&d(S.specularMap.channel),specularColorMapUv:mt&&d(S.specularColorMap.channel),specularIntensityMapUv:U&&d(S.specularIntensityMap.channel),transmissionMapUv:ht&&d(S.transmissionMap.channel),thicknessMapUv:st&&d(S.thicknessMap.channel),alphaMapUv:Mt&&d(S.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(z||Z),vertexNormals:!!N.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!N.attributes.uv&&(Nt||Mt),fog:!!$,useFog:S.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||N.attributes.normal===void 0&&z===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:yt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:vt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:H.filter(Ht=>Ht.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Et,decodeVideoTexture:Nt&&S.map.isVideoTexture===!0&&pe.getTransfer(S.map.colorSpace)===ve,decodeVideoTextureEmissive:et&&S.emissiveMap.isVideoTexture===!0&&pe.getTransfer(S.emissiveMap.colorSpace)===ve,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===De,flipSided:S.side===qe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ie&&S.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&S.extensions.multiDraw===!0||he)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ue.vertexUv1s=l.has(1),ue.vertexUv2s=l.has(2),ue.vertexUv3s=l.has(3),l.clear(),ue}function _(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let D in S.defines)b.push(D),b.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(g(b,S),m(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function g(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapPMREM),S.push(b.envMapMaxLod),S.push(b.envMapSize),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.diffuseRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.numSunLights),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numSunLightShadows),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.numLightProbeGrids),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function m(S,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),S.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),S.push(o.mask)}function x(S){let b=f[S.type],D;if(b){let P=Mi[b];D=Gi.clone(P.uniforms)}else D=S.uniforms;return D}function v(S,b){let D=u.get(b);return D!==void 0?++D.usedTimes:(D=new S1(i,b,S,s),c.push(D),u.set(b,D)),D}function y(S){if(--S.usedTimes===0){let b=c.indexOf(S);c[b]=c[c.length-1],c.pop(),u.delete(S.cacheKey),S.destroy()}}function M(S){a.remove(S)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:x,acquireProgram:v,releaseProgram:y,releaseShaderCache:M,programs:c,dispose:E}}function w1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function A1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function i0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function s0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,_,g,m){let x=i[t];return x===void 0?(x={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:g,group:m},i[t]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=p,x.materialVariant=o(f),x.groupOrder=_,x.renderOrder=f.renderOrder,x.z=g,x.group=m),t++,x}function l(f,d,p,_,g,m,x){x.reversedDepth===!0&&(g=-g);let v=a(f,d,p,_,g,m);p.transmission>0?n.push(v):p.transparent===!0?s.push(v):e.push(v)}function c(f,d,p,_,g,m){let x=a(f,d,p,_,g,m);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function u(f,d){e.length>1&&e.sort(f||A1),n.length>1&&n.sort(d||i0),s.length>1&&s.sort(d||i0)}function h(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function R1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new s0,i.set(n,[o])):s>=r.length?(o=new s0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function C1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new w,color:new Qt};break;case"SpotLight":e={position:new w,direction:new w,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new w,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new w,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new w,halfWidth:new w,halfHeight:new w};break}return i[t.id]=e,e}}}function I1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var P1=0;function L1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function D1(i){let t=new C1,e=I1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new w);let s=new w,r=new se,o=new se;function a(c){let u=0,h=0,f=0;for(let H=0;H<9;H++)n.probe[H].set(0,0,0);let d=0,p=0,_=0,g=0,m=0,x=0,v=0,y=0,M=0,E=0,S=0,b=0,D=0,P=0;c.sort(L1);for(let H=0,$=c.length;H<$;H++){let N=c[H],q=N.color,nt=N.intensity,K=N.distance,xt=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===us?xt=N.shadow.map.texture:xt=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=q.r*nt,h+=q.g*nt,f+=q.b*nt;else if(N.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(N.sh.coefficients[B],nt);P++}else if(N.isSunLight){let B=t.get(N);if(B.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let J=N.shadow,it=e.get(N);it.shadowIntensity=J.intensity,it.shadowBias=J.bias,it.shadowNormalBias=J.normalBias,it.shadowRadius=J.radius,it.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[p]=it,n.sunShadowMap[p]=xt;let vt=J.getViewportCount();for(let Ut=0;Ut<vt;Ut++)n.sunShadowMatrix[_+Ut]=J.getMatrix(Ut),n.sunShadowCascade[_+Ut]=J._cascadeData[Ut];_+=vt,p++}n.sun[d]=B,d++}else if(N.isDirectionalLight){let B=t.get(N);if(B.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let J=N.shadow,it=e.get(N);it.shadowIntensity=J.intensity,it.shadowBias=J.bias,it.shadowNormalBias=J.normalBias,it.shadowRadius=J.radius,it.shadowMapSize=J.mapSize,n.directionalShadow[g]=it,n.directionalShadowMap[g]=xt,n.directionalShadowMatrix[g]=N.shadow.matrix,M++}n.directional[g]=B,g++}else if(N.isSpotLight){let B=t.get(N);B.position.setFromMatrixPosition(N.matrixWorld),B.color.copy(q).multiplyScalar(nt),B.distance=K,B.coneCos=Math.cos(N.angle),B.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),B.decay=N.decay,n.spot[x]=B;let J=N.shadow;if(N.map&&(n.spotLightMap[b]=N.map,b++,J.updateMatrices(N),N.castShadow&&D++),n.spotLightMatrix[x]=J.matrix,N.castShadow){let it=e.get(N);it.shadowIntensity=J.intensity,it.shadowBias=J.bias,it.shadowNormalBias=J.normalBias,it.shadowRadius=J.radius,it.shadowMapSize=J.mapSize,n.spotShadow[x]=it,n.spotShadowMap[x]=xt,S++}x++}else if(N.isRectAreaLight){let B=t.get(N);B.color.copy(q).multiplyScalar(nt),B.halfWidth.set(N.width*.5,0,0),B.halfHeight.set(0,N.height*.5,0),n.rectArea[v]=B,v++}else if(N.isPointLight){let B=t.get(N);if(B.color.copy(N.color).multiplyScalar(N.intensity),B.distance=N.distance,B.decay=N.decay,N.castShadow){let J=N.shadow,it=e.get(N);it.shadowIntensity=J.intensity,it.shadowBias=J.bias,it.shadowNormalBias=J.normalBias,it.shadowRadius=J.radius,it.shadowMapSize=J.mapSize,it.shadowCameraNear=J.camera.near,it.shadowCameraFar=J.camera.far,n.pointShadow[m]=it,n.pointShadowMap[m]=xt,n.pointShadowMatrix[m]=N.shadow.matrix,E++}n.point[m]=B,m++}else if(N.isHemisphereLight){let B=t.get(N);B.skyColor.copy(N.color).multiplyScalar(nt),B.groundColor.copy(N.groundColor).multiplyScalar(nt),n.hemi[y]=B,y++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let F=n.hash;(F.sunLength!==d||F.directionalLength!==g||F.pointLength!==m||F.spotLength!==x||F.rectAreaLength!==v||F.hemiLength!==y||F.numSunShadows!==p||F.numDirectionalShadows!==M||F.numPointShadows!==E||F.numSpotShadows!==S||F.numSpotMaps!==b||F.numLightProbes!==P)&&(n.sun.length=d,n.directional.length=g,n.spot.length=x,n.rectArea.length=v,n.point.length=m,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=S,n.spotShadowMap.length=S,n.spotLightMatrix.length=S+b-D,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=P,F.sunLength=d,F.directionalLength=g,F.pointLength=m,F.spotLength=x,F.rectAreaLength=v,F.hemiLength=y,F.numSunShadows=p,F.numDirectionalShadows=M,F.numPointShadows=E,F.numSpotShadows=S,F.numSpotMaps=b,F.numLightProbes=P,n.version=P1++)}function l(c,u){let h=0,f=0,d=0,p=0,_=0,g=0,m=u.matrixWorldInverse;for(let x=0,v=c.length;x<v;x++){let y=c[x];if(y.isSunLight){let M=n.sun[h];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),h++}else if(y.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(y.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let M=n.rectArea[_];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let M=n.hemi[g];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function r0(i){let t=new D1(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){n.push(h)}function l(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function N1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new r0(i),t.set(s,[a])):r>=o.length?(a=new r0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var U1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F1=`uniform sampler2D shadow_pass;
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
}`,O1=[new w(1,0,0),new w(-1,0,0),new w(0,1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1)],B1=[new w(0,-1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1),new w(0,-1,0),new w(0,-1,0)],o0=new se,Aa=new w,of=new w;function z1(i,t,e){let n=new rs,s=new dt,r=new dt,o=new Ne,a=new Jl,l=new Kl,c={},u=e.maxTextureSize,h={[hs]:qe,[qe]:hs,[De]:De},f=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:U1,fragmentShader:F1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new le;p.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new St(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ua;let m=this.type;this.render=function(E,S,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===tp&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ua);let D=i.getRenderTarget(),P=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Oi),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let $=m!==this.type;$&&S.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(q=>q.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,q=E.length;N<q;N++){let nt=E[N],K=nt.shadow;if(K===void 0){jt("WebGLShadowMap:",nt,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let xt=K.getFrameExtents();s.multiply(xt),r.copy(K.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/xt.x),s.x=r.x*xt.x,K.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/xt.y),s.y=r.y*xt.y,K.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=B,K.map===null||$===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===Br){if(nt.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new Xe(s.x,s.y,{format:us,type:rn,minFilter:gn,magFilter:gn,generateMipmaps:!1}),K.map.texture.name=nt.name+".shadowMap",K.map.depthTexture=new Fi(s.x,s.y,Wn),K.map.depthTexture.name=nt.name+".shadowMapDepth",K.map.depthTexture.format=Ni,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=tn,K.map.depthTexture.magFilter=tn}else nt.isPointLight?(K.map=new Ca(s.x),K.map.depthTexture=new $o(s.x,ii)):(K.map=new Xe(s.x,s.y),K.map.depthTexture=new Fi(s.x,s.y,ii)),K.map.depthTexture.name=nt.name+".shadowMap",K.map.depthTexture.format=Ni,this.type===ua?(K.map.depthTexture.compareFunction=B?Hu:zu,K.map.depthTexture.minFilter=gn,K.map.depthTexture.magFilter=gn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=tn,K.map.depthTexture.magFilter=tn);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let J=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();nt.isPointLight!==!0&&K.updateMatrices(nt,b);let it=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:b.layers;for(let vt=0;vt<J;vt++){let Ut=K.getCamera(vt);if(nt.isPointLight){let Q=K.camera,At=K.matrix,Ot=nt.distance||Q.far;Ot!==Q.far&&(Q.far=Ot,Q.updateProjectionMatrix()),Aa.setFromMatrixPosition(nt.matrixWorld),Q.position.copy(Aa),of.copy(Q.position),of.add(O1[vt]),Q.up.copy(B1[vt]),Q.lookAt(of),Q.updateMatrixWorld(),At.makeTranslation(-Aa.x,-Aa.y,-Aa.z),o0.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),K._frustum.setFromProjectionMatrix(o0,Q.coordinateSystem,Q.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,vt),i.clear();else{vt===0&&(i.setRenderTarget(K.map),i.clear());let Q=K.getViewport(vt);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),H.viewport(o)}n=K.getFrustum(vt),y(S,b,Ut,nt,it,this.type)}K.isPointLightShadow!==!0&&this.type===Br&&x(K,b),K.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(D,P,F)};function x(E,S){let b=t.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new Xe(s.x,s.y,{format:us,type:rn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(S,null,b,f,_,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(S,null,b,d,_,null)}function v(E,S,b,D){let P=null,F=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)P=F;else if(P=b.isPointLight===!0?l:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let H=P.uuid,$=S.uuid,N=c[H];N===void 0&&(N={},c[H]=N);let q=N[$];q===void 0&&(q=P.clone(),N[$]=q,S.addEventListener("dispose",M)),P=q}if(P.visible=S.visible,P.wireframe=S.wireframe,D===Br?P.side=S.shadowSide!==null?S.shadowSide:S.side:P.side=S.shadowSide!==null?S.shadowSide:h[S.side],P.alphaMap=S.alphaMap,P.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,P.map=S.map,P.clipShadows=S.clipShadows,P.clippingPlanes=S.clippingPlanes,P.clipIntersection=S.clipIntersection,P.displacementMap=S.displacementMap,P.displacementScale=S.displacementScale,P.displacementBias=S.displacementBias,P.wireframeLinewidth=S.wireframeLinewidth,P.linewidth=S.linewidth,b.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let H=i.properties.get(P);H.light=b}return P}function y(E,S,b,D,P,F){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&F===Br)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let N=t.update(E),q=E.material;if(Array.isArray(q)){let nt=N.groups;for(let K=0,xt=nt.length;K<xt;K++){let B=nt[K],J=q[B.materialIndex];if(J&&J.visible){let it=v(E,J,D,F);E.onBeforeShadow(i,E,S,b,N,it,B),i.renderBufferDirect(b,null,N,it,E,B),E.onAfterShadow(i,E,S,b,N,it,B)}}}else if(q.visible){let nt=v(E,q,D,F);E.onBeforeShadow(i,E,S,b,N,nt,null),i.renderBufferDirect(b,null,N,nt,E,null),E.onAfterShadow(i,E,S,b,N,nt,null)}}let $=E.children;for(let N=0,q=$.length;N<q;N++)y($[N],S,b,D,P,F)}function M(E){E.target.removeEventListener("dispose",M);for(let b in c){let D=c[b],P=E.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function H1(i,t){function e(){let U=!1,ht=new Ne,st=null,Pt=new Ne(0,0,0,0);return{setMask:function(Mt){st!==Mt&&!U&&(i.colorMask(Mt,Mt,Mt,Mt),st=Mt)},setLocked:function(Mt){U=Mt},setClear:function(Mt,Ct,Xt,ie,Et){Et===!0&&(Mt*=ie,Ct*=ie,Xt*=ie),ht.set(Mt,Ct,Xt,ie),Pt.equals(ht)===!1&&(i.clearColor(Mt,Ct,Xt,ie),Pt.copy(ht))},reset:function(){U=!1,st=null,Pt.set(-1,0,0,0)}}}function n(){let U=!1,ht=!1,st=null,Pt=null,Mt=null;return{setReversed:function(Ct){if(ht!==Ct){let Xt=t.get("EXT_clip_control");Ct?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),ht=Ct;let ie=Mt;Mt=null,this.setClear(ie)}},getReversed:function(){return ht},setTest:function(Ct){Ct?yt(i.DEPTH_TEST):It(i.DEPTH_TEST)},setMask:function(Ct){st!==Ct&&!U&&(i.depthMask(Ct),st=Ct)},setFunc:function(Ct){if(ht&&(Ct=Pp[Ct]),Pt!==Ct){switch(Ct){case Rl:i.depthFunc(i.NEVER);break;case Cl:i.depthFunc(i.ALWAYS);break;case Il:i.depthFunc(i.LESS);break;case Mr:i.depthFunc(i.LEQUAL);break;case Pl:i.depthFunc(i.EQUAL);break;case Ll:i.depthFunc(i.GEQUAL);break;case Dl:i.depthFunc(i.GREATER);break;case Nl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pt=Ct}},setLocked:function(Ct){U=Ct},setClear:function(Ct){Mt!==Ct&&(Mt=Ct,ht&&(Ct=1-Ct),i.clearDepth(Ct))},reset:function(){U=!1,st=null,Pt=null,Mt=null,ht=!1}}}function s(){let U=!1,ht=null,st=null,Pt=null,Mt=null,Ct=null,Xt=null,ie=null,Et=null;return{setTest:function(Kt){U||(Kt?yt(i.STENCIL_TEST):It(i.STENCIL_TEST))},setMask:function(Kt){ht!==Kt&&!U&&(i.stencilMask(Kt),ht=Kt)},setFunc:function(Kt,ue,Ht){(st!==Kt||Pt!==ue||Mt!==Ht)&&(i.stencilFunc(Kt,ue,Ht),st=Kt,Pt=ue,Mt=Ht)},setOp:function(Kt,ue,Ht){(Ct!==Kt||Xt!==ue||ie!==Ht)&&(i.stencilOp(Kt,ue,Ht),Ct=Kt,Xt=ue,ie=Ht)},setLocked:function(Kt){U=Kt},setClear:function(Kt){Et!==Kt&&(i.clearStencil(Kt),Et=Kt)},reset:function(){U=!1,ht=null,st=null,Pt=null,Mt=null,Ct=null,Xt=null,ie=null,Et=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],_=null,g=!1,m=null,x=null,v=null,y=null,M=null,E=null,S=null,b=new Qt(0,0,0),D=0,P=!1,F=null,H=null,$=null,N=null,q=null,nt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,xt=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(xt=parseFloat(/^WebGL (\d)/.exec(B)[1]),K=xt>=1):B.indexOf("OpenGL ES")!==-1&&(xt=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),K=xt>=2);let J=null,it={},vt=i.getParameter(i.SCISSOR_BOX),Ut=i.getParameter(i.VIEWPORT),Q=new Ne().fromArray(vt),At=new Ne().fromArray(Ut);function Ot(U,ht,st,Pt){let Mt=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(U,Ct),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<st;Xt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,Pt,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(ht+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return Ct}let Vt={};Vt[i.TEXTURE_2D]=Ot(i.TEXTURE_2D,i.TEXTURE_2D,1),Vt[i.TEXTURE_CUBE_MAP]=Ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Vt[i.TEXTURE_2D_ARRAY]=Ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Vt[i.TEXTURE_3D]=Ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),yt(i.DEPTH_TEST),o.setFunc(Mr),V(!1),z(Ru),yt(i.CULL_FACE),O(Oi);function yt(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function It(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function he(U,ht){return f[U]!==ht?(i.bindFramebuffer(U,ht),f[U]=ht,U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ht),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function Nt(U,ht){let st=p,Pt=!1;if(U){st=d.get(ht),st===void 0&&(st=[],d.set(ht,st));let Mt=U.textures;if(st.length!==Mt.length||st[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,Xt=Mt.length;Ct<Xt;Ct++)st[Ct]=i.COLOR_ATTACHMENT0+Ct;st.length=Mt.length,Pt=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,Pt=!0);Pt&&i.drawBuffers(st)}function Rt(U){return _!==U?(i.useProgram(U),_=U,!0):!1}let re={[Fs]:i.FUNC_ADD,[ep]:i.FUNC_SUBTRACT,[np]:i.FUNC_REVERSE_SUBTRACT};re[ip]=i.MIN,re[sp]=i.MAX;let C={[rp]:i.ZERO,[uc]:i.ONE,[op]:i.SRC_COLOR,[Pu]:i.SRC_ALPHA,[fp]:i.SRC_ALPHA_SATURATE,[hp]:i.DST_COLOR,[lp]:i.DST_ALPHA,[ap]:i.ONE_MINUS_SRC_COLOR,[fa]:i.ONE_MINUS_SRC_ALPHA,[up]:i.ONE_MINUS_DST_COLOR,[cp]:i.ONE_MINUS_DST_ALPHA,[dp]:i.CONSTANT_COLOR,[pp]:i.ONE_MINUS_CONSTANT_COLOR,[mp]:i.CONSTANT_ALPHA,[gp]:i.ONE_MINUS_CONSTANT_ALPHA};function O(U,ht,st,Pt,Mt,Ct,Xt,ie,Et,Kt){if(U===Oi){g===!0&&(It(i.BLEND),g=!1);return}if(g===!1&&(yt(i.BLEND),g=!0),U!==hc){if(U!==m||Kt!==P){if((x!==Fs||M!==Fs)&&(i.blendEquation(i.FUNC_ADD),x=Fs,M=Fs),Kt)switch(U){case zr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case We:i.blendFunc(i.ONE,i.ONE);break;case Cu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Iu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ee("WebGLState: Invalid blending: ",U);break}else switch(U){case zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case We:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cu:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Iu:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",U);break}v=null,y=null,E=null,S=null,b.set(0,0,0),D=0,m=U,P=Kt}return}Mt=Mt||ht,Ct=Ct||st,Xt=Xt||Pt,(ht!==x||Mt!==M)&&(i.blendEquationSeparate(re[ht],re[Mt]),x=ht,M=Mt),(st!==v||Pt!==y||Ct!==E||Xt!==S)&&(i.blendFuncSeparate(C[st],C[Pt],C[Ct],C[Xt]),v=st,y=Pt,E=Ct,S=Xt),(ie.equals(b)===!1||Et!==D)&&(i.blendColor(ie.r,ie.g,ie.b,Et),b.copy(ie),D=Et),m=U,P=!1}function L(U,ht){U.side===De?It(i.CULL_FACE):yt(i.CULL_FACE);let st=U.side===qe;ht&&(st=!st),V(st),U.blending===zr&&U.transparent===!1?O(Oi):O(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Pt=U.stencilWrite;a.setTest(Pt),Pt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),et(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):It(i.SAMPLE_ALPHA_TO_COVERAGE)}function V(U){F!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),F=U)}function z(U){U!==Qd?(yt(i.CULL_FACE),U!==H&&(U===Ru?i.cullFace(i.BACK):U===jd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):It(i.CULL_FACE),H=U}function ct(U){U!==$&&(K&&i.lineWidth(U),$=U)}function et(U,ht,st){U?(yt(i.POLYGON_OFFSET_FILL),(N!==ht||q!==st)&&(N=ht,q=st,o.getReversed()&&(ht=-ht,st=-st),i.polygonOffset(ht,st))):It(i.POLYGON_OFFSET_FILL)}function Tt(U){U?yt(i.SCISSOR_TEST):It(i.SCISSOR_TEST)}function G(U){U===void 0&&(U=i.TEXTURE0+nt-1),J!==U&&(i.activeTexture(U),J=U)}function Z(U,ht,st){st===void 0&&(J===null?st=i.TEXTURE0+nt-1:st=J);let Pt=it[st];Pt===void 0&&(Pt={type:void 0,texture:void 0},it[st]=Pt),(Pt.type!==U||Pt.texture!==ht)&&(J!==st&&(i.activeTexture(st),J=st),i.bindTexture(U,ht||Vt[U]),Pt.type=U,Pt.texture=ht)}function I(){let U=it[J];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function gt(){try{i.compressedTexImage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function pt(){try{i.compressedTexImage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function zt(){try{i.texSubImage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function X(){try{i.texSubImage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function ut(){try{i.compressedTexSubImage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function Y(){try{i.compressedTexSubImage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function bt(){try{i.texStorage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function R(){try{i.texStorage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function T(){try{i.texImage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function W(){try{i.texImage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function ft(U){return h[U]!==void 0?h[U]:i.getParameter(U)}function at(U,ht){h[U]!==ht&&(i.pixelStorei(U,ht),h[U]=ht)}function _t(U){Q.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Q.copy(U))}function wt(U){At.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),At.copy(U))}function lt(U,ht){let st=c.get(ht);st===void 0&&(st=new WeakMap,c.set(ht,st));let Pt=st.get(U);Pt===void 0&&(Pt=i.getUniformBlockIndex(ht,U.name),i.uniformBlockBinding(ht,Pt,Pt),st.set(U,Pt))}function ot(U,ht,st){let Mt=c.get(ht).get(U);l[Mt]!==st&&(i.bindBufferBase(i.UNIFORM_BUFFER,Mt,st),l[Mt]=st)}function mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},J=null,it={},f={},l={},d=new WeakMap,p=[],_=null,g=!1,m=null,x=null,v=null,y=null,M=null,E=null,S=null,b=new Qt(0,0,0),D=0,P=!1,F=null,H=null,$=null,N=null,q=null,Q.set(0,0,i.canvas.width,i.canvas.height),At.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:yt,disable:It,bindFramebuffer:he,drawBuffers:Nt,useProgram:Rt,setBlending:O,setMaterial:L,setFlipSided:V,setCullFace:z,setLineWidth:ct,setPolygonOffset:et,setScissorTest:Tt,activeTexture:G,bindTexture:Z,unbindTexture:I,compressedTexImage2D:gt,compressedTexImage3D:pt,texImage2D:T,texImage3D:W,pixelStorei:at,getParameter:ft,updateUBOMapping:lt,uniformBlockBinding:ot,texStorage2D:bt,texStorage3D:R,texSubImage2D:zt,texSubImage3D:X,compressedTexSubImage2D:ut,compressedTexSubImage3D:Y,scissor:_t,viewport:wt,reset:mt}}function k1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,_=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,T){return g?new OffscreenCanvas(R,T):Bo("canvas")}function x(R,T,W){let ft=1,at=bt(R);if((at.width>W||at.height>W)&&(ft=W/Math.max(at.width,at.height)),ft<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let _t=Math.floor(ft*at.width),wt=Math.floor(ft*at.height);f===void 0&&(f=m(_t,wt));let lt=T?m(_t,wt):f;return lt.width=_t,lt.height=wt,lt.getContext("2d").drawImage(R,0,0,_t,wt),jt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+_t+"x"+wt+")."),lt}else return"data"in R&&jt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),R;return R}function v(R){return R.generateMipmaps}function y(R){i.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(R,T,W,ft,at,_t=!1){if(R!==null){if(i[R]!==void 0)return i[R];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let wt;ft&&(wt=t.get("EXT_texture_norm16"),wt||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=T;if(T===i.RED&&(W===i.FLOAT&&(lt=i.R32F),W===i.HALF_FLOAT&&(lt=i.R16F),W===i.UNSIGNED_BYTE&&(lt=i.R8),W===i.UNSIGNED_SHORT&&wt&&(lt=wt.R16_EXT),W===i.SHORT&&wt&&(lt=wt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(lt=i.R8UI),W===i.UNSIGNED_SHORT&&(lt=i.R16UI),W===i.UNSIGNED_INT&&(lt=i.R32UI),W===i.BYTE&&(lt=i.R8I),W===i.SHORT&&(lt=i.R16I),W===i.INT&&(lt=i.R32I)),T===i.RG&&(W===i.FLOAT&&(lt=i.RG32F),W===i.HALF_FLOAT&&(lt=i.RG16F),W===i.UNSIGNED_BYTE&&(lt=i.RG8),W===i.UNSIGNED_SHORT&&wt&&(lt=wt.RG16_EXT),W===i.SHORT&&wt&&(lt=wt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(lt=i.RG8UI),W===i.UNSIGNED_SHORT&&(lt=i.RG16UI),W===i.UNSIGNED_INT&&(lt=i.RG32UI),W===i.BYTE&&(lt=i.RG8I),W===i.SHORT&&(lt=i.RG16I),W===i.INT&&(lt=i.RG32I)),T===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),W===i.UNSIGNED_INT&&(lt=i.RGB32UI),W===i.BYTE&&(lt=i.RGB8I),W===i.SHORT&&(lt=i.RGB16I),W===i.INT&&(lt=i.RGB32I)),T===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),W===i.UNSIGNED_INT&&(lt=i.RGBA32UI),W===i.BYTE&&(lt=i.RGBA8I),W===i.SHORT&&(lt=i.RGBA16I),W===i.INT&&(lt=i.RGBA32I)),T===i.RGB&&(W===i.UNSIGNED_SHORT&&wt&&(lt=wt.RGB16_EXT),W===i.SHORT&&wt&&(lt=wt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(lt=i.R11F_G11F_B10F)),T===i.RGBA){let ot=_t?Oo:pe.getTransfer(at);W===i.FLOAT&&(lt=i.RGBA32F),W===i.HALF_FLOAT&&(lt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(lt=ot===ve?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&wt&&(lt=wt.RGBA16_EXT),W===i.SHORT&&wt&&(lt=wt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function S(R,T){let W;return R?T===null||T===ii||T===zs?W=i.DEPTH24_STENCIL8:T===Wn?W=i.DEPTH32F_STENCIL8:T===kr&&(W=i.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ii||T===zs?W=i.DEPTH_COMPONENT24:T===Wn?W=i.DEPTH_COMPONENT32F:T===kr&&(W=i.DEPTH_COMPONENT16),W}function b(R,T){return v(R)===!0||R.isFramebufferTexture&&R.minFilter!==tn&&R.minFilter!==gn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function D(R){let T=new WeakRef(R);n.get(R).__ref=T,p.add(T),_.register(R,T,T)}function P(R){let T=n.get(R).__ref;T!==void 0&&(p.delete(T),_.unregister(T))}function F(R){$(R.target)}function H(R){N(R.target)}function $(R){R.removeEventListener("dispose",F),P(R),nt(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&h.delete(R)}function N(R){R.removeEventListener("dispose",H),P(R),xt(R)}function q(){for(let R of p){let T=R.deref();T!==void 0&&(T.isRenderTarget===!0?N(T):$(T))}p.clear(),h.clear()}function nt(R){let T=n.get(R);if(T.__webglInit===void 0)return;let W=R.source,ft=d.get(W);if(ft){let at=ft[T.__cacheKey];at.usedTimes--,at.usedTimes===0&&K(R),Object.keys(ft).length===0&&d.delete(W)}n.remove(R)}function K(R){let T=n.get(R);i.deleteTexture(T.__webglTexture);let W=R.source,ft=d.get(W);delete ft[T.__cacheKey],o.memory.textures--}function xt(R){let T=n.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();let W=R.depthTexture;if(W&&W.renderTarget===R&&$(W),R.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(T.__webglFramebuffer[at]))for(let _t=0;_t<T.__webglFramebuffer[at].length;_t++)i.deleteFramebuffer(T.__webglFramebuffer[at][_t]);else i.deleteFramebuffer(T.__webglFramebuffer[at]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[at])}else{if(Array.isArray(T.__webglFramebuffer))for(let at=0;at<T.__webglFramebuffer.length;at++)i.deleteFramebuffer(T.__webglFramebuffer[at]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let at=0;at<T.__webglColorRenderbuffer.length;at++)T.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[at]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ft=R.textures;for(let at=0,_t=ft.length;at<_t;at++){let wt=n.get(ft[at]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),o.memory.textures--),n.remove(ft[at])}n.remove(R)}let B=0;function J(){B=0}function it(){return B}function vt(R){B=R}function Ut(){let R=B;return R>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,R}function Q(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function At(R,T){let W=n.get(R);if(R.isVideoTexture&&ut(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let ft=R.image;if(ft===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{L(W,R,T);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+T)}function Ot(R,T){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){L(W,R,T);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+T)}function Vt(R,T){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){L(W,R,T);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+T)}function yt(R,T){let W=n.get(R);if(R.version>0&&W.__version!==R.version){V(W,R,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+T)}let It={[ei]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[Ul]:i.MIRRORED_REPEAT},he={[tn]:i.NEAREST,[yp]:i.NEAREST_MIPMAP_NEAREST,[ya]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[mc]:i.LINEAR_MIPMAP_NEAREST,[Bi]:i.LINEAR_MIPMAP_LINEAR},Nt={[bp]:i.NEVER,[ku]:i.ALWAYS,[Ep]:i.LESS,[zu]:i.LEQUAL,[Tp]:i.EQUAL,[Hu]:i.GEQUAL,[wp]:i.GREATER,[Ap]:i.NOTEQUAL};function Rt(R,T){if(T.type===Wn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===gn||T.magFilter===mc||T.magFilter===ya||T.magFilter===Bi||T.minFilter===gn||T.minFilter===mc||T.minFilter===ya||T.minFilter===Bi)&&jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,It[T.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,It[T.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,It[T.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,he[T.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,he[T.minFilter]),T.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Nt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===tn||T.minFilter!==ya&&T.minFilter!==Bi||T.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function re(R,T){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",F),D(T));let ft=T.source,at=d.get(ft);at===void 0&&(at={},d.set(ft,at));let _t=Q(T);if(_t!==R.__cacheKey){at[_t]===void 0&&(at[_t]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),at[_t].usedTimes++;let wt=at[R.__cacheKey];wt!==void 0&&(at[R.__cacheKey].usedTimes--,wt.usedTimes===0&&K(T)),R.__cacheKey=_t,R.__webglTexture=at[_t].texture}return W}function C(R,T,W){return Math.floor(Math.floor(R/W)/T)}function O(R,T,W,ft){let _t=R.updateRanges;if(_t.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,W,ft,T.data);else{_t.sort((U,ht)=>U.start-ht.start);let wt=0;for(let U=1;U<_t.length;U++){let ht=_t[wt],st=_t[U],Pt=ht.start+ht.count,Mt=C(st.start,T.width,4),Ct=C(ht.start,T.width,4);st.start<=Pt+1&&Mt===Ct&&C(st.start+st.count-1,T.width,4)===Mt?ht.count=Math.max(ht.count,st.start+st.count-ht.start):(++wt,_t[wt]=st)}_t.length=wt+1;let lt=e.getParameter(i.UNPACK_ROW_LENGTH),ot=e.getParameter(i.UNPACK_SKIP_PIXELS),mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let U=0,ht=_t.length;U<ht;U++){let st=_t[U],Pt=Math.floor(st.start/4),Mt=Math.ceil(st.count/4),Ct=Pt%T.width,Xt=Math.floor(Pt/T.width),ie=Mt,Et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Xt),e.texSubImage2D(i.TEXTURE_2D,0,Ct,Xt,ie,Et,W,ft,T.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,lt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt)}}function L(R,T,W){let ft=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ft=i.TEXTURE_3D);let at=re(R,T),_t=T.source;e.bindTexture(ft,R.__webglTexture,i.TEXTURE0+W);let wt=n.get(_t);if(_t.version!==wt.__version||at===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Et=pe.getPrimaries(pe.workingColorSpace),Kt=T.colorSpace===Hi?null:pe.getPrimaries(T.colorSpace),ue=T.colorSpace===Hi||Et===Kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ot=x(T.image,!1,s.maxTextureSize);ot=Y(T,ot);let mt=r.convert(T.format,T.colorSpace),U=r.convert(T.type),ht=E(T.internalFormat,mt,U,T.normalized,T.colorSpace,T.isVideoTexture);Rt(ft,T);let st,Pt=T.mipmaps,Mt=T.isVideoTexture!==!0,Ct=wt.__version===void 0||at===!0,Xt=_t.dataReady,ie=b(T,ot);if(T.isDepthTexture)ht=S(T.format===zi,T.type),Ct&&(Mt?e.texStorage2D(i.TEXTURE_2D,1,ht,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,ht,ot.width,ot.height,0,mt,U,null));else if(T.isDataTexture)if(Pt.length>0){Mt&&Ct&&e.texStorage2D(i.TEXTURE_2D,ie,ht,Pt[0].width,Pt[0].height);for(let Et=0,Kt=Pt.length;Et<Kt;Et++)st=Pt[Et],Mt?Xt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,st.width,st.height,mt,U,st.data):e.texImage2D(i.TEXTURE_2D,Et,ht,st.width,st.height,0,mt,U,st.data);T.generateMipmaps=!1}else Mt?(Ct&&e.texStorage2D(i.TEXTURE_2D,ie,ht,ot.width,ot.height),Xt&&O(T,ot,mt,U)):e.texImage2D(i.TEXTURE_2D,0,ht,ot.width,ot.height,0,mt,U,ot.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Mt&&Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,ht,Pt[0].width,Pt[0].height,ot.depth);for(let Et=0,Kt=Pt.length;Et<Kt;Et++)if(st=Pt[Et],T.format!==si)if(mt!==null)if(Mt){if(Xt)if(T.layerUpdates.size>0){let ue=Qu(st.width,st.height,T.format,T.type);for(let Ht of T.layerUpdates){let be=st.data.subarray(Ht*ue/st.data.BYTES_PER_ELEMENT,(Ht+1)*ue/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,Ht,st.width,st.height,1,mt,be)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,st.width,st.height,ot.depth,mt,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Et,ht,st.width,st.height,ot.depth,0,st.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?Xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,st.width,st.height,ot.depth,mt,U,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Et,ht,st.width,st.height,ot.depth,0,mt,U,st.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Mt&&Ct&&e.texStorage2D(i.TEXTURE_2D,ie,ht,Pt[0].width,Pt[0].height);for(let Et=0,Kt=Pt.length;Et<Kt;Et++)st=Pt[Et],T.format!==si?mt!==null?Mt?Xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Et,0,0,st.width,st.height,mt,st.data):e.compressedTexImage2D(i.TEXTURE_2D,Et,ht,st.width,st.height,0,st.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?Xt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,st.width,st.height,mt,U,st.data):e.texImage2D(i.TEXTURE_2D,Et,ht,st.width,st.height,0,mt,U,st.data)}else if(T.isDataArrayTexture)if(Mt){if(Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,ht,ot.width,ot.height,ot.depth),Xt)if(T.layerUpdates.size>0){let Et=Qu(ot.width,ot.height,T.format,T.type);for(let Kt of T.layerUpdates){let ue=ot.data.subarray(Kt*Et/ot.data.BYTES_PER_ELEMENT,(Kt+1)*Et/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Kt,ot.width,ot.height,1,mt,U,ue)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,mt,U,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ht,ot.width,ot.height,ot.depth,0,mt,U,ot.data);else if(T.isData3DTexture)Mt?(Ct&&e.texStorage3D(i.TEXTURE_3D,ie,ht,ot.width,ot.height,ot.depth),Xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,mt,U,ot.data)):e.texImage3D(i.TEXTURE_3D,0,ht,ot.width,ot.height,ot.depth,0,mt,U,ot.data);else if(T.isFramebufferTexture){if(Ct)if(Mt)e.texStorage2D(i.TEXTURE_2D,ie,ht,ot.width,ot.height);else{let Et=ot.width,Kt=ot.height;for(let ue=0;ue<ie;ue++)e.texImage2D(i.TEXTURE_2D,ue,ht,Et,Kt,0,mt,U,null),Et>>=1,Kt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let Et=i.canvas;if(Et.hasAttribute("layoutsubtree")||Et.setAttribute("layoutsubtree","true"),ot.parentNode!==Et){Et.appendChild(ot),h.add(T),Et.onpaint=Kt=>{let ue=Kt.changedElements;for(let Ht of h)ue.includes(Ht.image)&&(Ht.needsUpdate=!0)},Et.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ot);else{let ue=i.RGBA,Ht=i.RGBA,be=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ue,Ht,be,ot)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Pt.length>0){if(Mt&&Ct){let Et=bt(Pt[0]);e.texStorage2D(i.TEXTURE_2D,ie,ht,Et.width,Et.height)}for(let Et=0,Kt=Pt.length;Et<Kt;Et++)st=Pt[Et],Mt?Xt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,mt,U,st):e.texImage2D(i.TEXTURE_2D,Et,ht,mt,U,st);T.generateMipmaps=!1}else if(Mt){if(Ct){let Et=bt(ot);e.texStorage2D(i.TEXTURE_2D,ie,ht,Et.width,Et.height)}Xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,U,ot)}else e.texImage2D(i.TEXTURE_2D,0,ht,mt,U,ot);v(T)&&T.mipmapsAutoUpdate===!0&&y(ft),wt.__version=_t.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function V(R,T,W){if(T.image.length!==6)return;let ft=re(R,T),at=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);let _t=n.get(at);if(at.version!==_t.__version||ft===!0){e.activeTexture(i.TEXTURE0+W);let wt=pe.getPrimaries(pe.workingColorSpace),lt=T.colorSpace===Hi?null:pe.getPrimaries(T.colorSpace),ot=T.colorSpace===Hi||wt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let mt=T.isCompressedTexture||T.image[0].isCompressedTexture,U=T.image[0]&&T.image[0].isDataTexture,ht=[];for(let Ht=0;Ht<6;Ht++)!mt&&!U?ht[Ht]=x(T.image[Ht],!0,s.maxCubemapSize):ht[Ht]=U?T.image[Ht].image:T.image[Ht],ht[Ht]=Y(T,ht[Ht]);let st=ht[0],Pt=r.convert(T.format,T.colorSpace),Mt=r.convert(T.type),Ct=E(T.internalFormat,Pt,Mt,T.normalized,T.colorSpace),Xt=T.isVideoTexture!==!0,ie=_t.__version===void 0||ft===!0,Et=at.dataReady,Kt=b(T,st);Rt(i.TEXTURE_CUBE_MAP,T);let ue;if(T.isDepthTexture){if(Ct=S(T.format===zi,T.type),ie)if(Xt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ct,st.width,st.height);else for(let Ht=0;Ht<6;Ht++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Ct,st.width,st.height,0,Pt,Mt,null)}else if(mt){Xt&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,Ct,st.width,st.height);for(let Ht=0;Ht<6;Ht++){ue=ht[Ht].mipmaps;for(let be=0;be<ue.length;be++){let Ke=ue[be];T.format!==si?Pt!==null?Xt?Et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,be,0,0,Ke.width,Ke.height,Pt,Ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,be,Ct,Ke.width,Ke.height,0,Ke.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,be,0,0,Ke.width,Ke.height,Pt,Mt,Ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,be,Ct,Ke.width,Ke.height,0,Pt,Mt,Ke.data)}}}else{if(ue=T.mipmaps,Xt&&ie){ue.length>0&&Kt++;let Ht=bt(ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,Ct,Ht.width,Ht.height)}for(let Ht=0;Ht<6;Ht++)if(U){Xt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,0,0,ht[Ht].width,ht[Ht].height,Pt,Mt,ht[Ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Ct,ht[Ht].width,ht[Ht].height,0,Pt,Mt,ht[Ht].data);for(let be=0;be<ue.length;be++){let Ki=ue[be].image[Ht].image;Xt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,be+1,0,0,Ki.width,Ki.height,Pt,Mt,Ki.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,be+1,Ct,Ki.width,Ki.height,0,Pt,Mt,Ki.data)}}else{Xt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,0,0,Pt,Mt,ht[Ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Ct,Pt,Mt,ht[Ht]);for(let be=0;be<ue.length;be++){let Ke=ue[be];Xt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,be+1,0,0,Pt,Mt,Ke.image[Ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,be+1,Ct,Pt,Mt,Ke.image[Ht])}}}v(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),_t.__version=at.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function z(R,T,W,ft,at,_t){let wt=r.convert(W.format,W.colorSpace),lt=r.convert(W.type),ot=E(W.internalFormat,wt,lt,W.normalized,W.colorSpace),mt=n.get(T),U=n.get(W);if(U.__renderTarget=T,!mt.__hasExternalTextures){let ht=Math.max(1,T.width>>_t),st=Math.max(1,T.height>>_t);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,_t,ot,ht,st,T.depth,0,wt,lt,null):e.texImage2D(at,_t,ot,ht,st,0,wt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),X(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,at,U.__webglTexture,0,zt(T)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,at,U.__webglTexture,_t),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(R,T,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),T.depthBuffer){let ft=T.depthTexture,at=ft&&ft.isDepthTexture?ft.type:null,_t=S(T.stencilBuffer,at),wt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;X(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(T),_t,T.width,T.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(T),_t,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,_t,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,R)}else{let ft=T.textures;for(let at=0;at<ft.length;at++){let _t=ft[at],wt=r.convert(_t.format,_t.colorSpace),lt=r.convert(_t.type),ot=E(_t.internalFormat,wt,lt,_t.normalized,_t.colorSpace);X(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(T),ot,T.width,T.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(T),ot,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ot,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function et(R,T,W){let ft=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(T.depthTexture);at.__renderTarget=T;let _t=ft?T.depthTexture.image[0]:T.depthTexture.image;(!at.__webglTexture||_t.width!==T.width||_t.height!==T.height)&&(_t.width=T.width,_t.height=T.height,T.depthTexture.needsUpdate=!0),ft?yt(T.depthTexture,0):At(T.depthTexture,0);let wt=at.__webglTexture,lt=zt(T),ot=ft?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,mt=T.depthTexture.format===zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ni)X(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,ot,wt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,mt,ot,wt,0);else if(T.depthTexture.format===zi)X(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,ot,wt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,mt,ot,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Tt(R){let T=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let ft=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ft){let at=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ft.removeEventListener("dispose",at)};ft.addEventListener("dispose",at),T.__depthDisposeCallback=at}T.__boundDepthTexture=ft}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let ft=0;ft<6;ft++)et(T.__webglFramebuffer[ft],R,ft);else R.texture.mipmaps.length>0?et(T.__webglFramebuffer[0],R,0):et(T.__webglFramebuffer,R,0);else if(W){T.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ft]),T.__webglDepthbuffer[ft]===void 0)T.__webglDepthbuffer[ft]=i.createRenderbuffer(),ct(T.__webglDepthbuffer[ft],R,!1);else{let at=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=T.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,_t)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ct(T.__webglDepthbuffer,R,!1);else{let at=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,_t)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function G(R,T,W){let ft=n.get(R);T!==void 0&&z(ft.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Tt(R)}function Z(R){let T=R.texture,W=n.get(R),ft=n.get(T);R.addEventListener("dispose",H),D(R);let at=R.textures,_t=R.isWebGLCubeRenderTarget===!0,wt=at.length>1;if(wt||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=T.version,o.memory.textures++),_t){W.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(T.mipmaps.length>0){W.__webglFramebuffer[lt]=[];for(let ot=0;ot<T.mipmaps.length;ot++)W.__webglFramebuffer[lt][ot]=i.createFramebuffer()}else W.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let lt=0;lt<T.mipmaps.length;lt++)W.__webglFramebuffer[lt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(wt)for(let lt=0,ot=at.length;lt<ot;lt++){let mt=n.get(at[lt]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&X(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let lt=0;lt<at.length;lt++){let ot=at[lt];W.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[lt]);let mt=r.convert(ot.format,ot.colorSpace),U=r.convert(ot.type),ht=E(ot.internalFormat,mt,U,ot.normalized,ot.colorSpace,R.isXRRenderTarget===!0),st=zt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,ht,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,W.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_t){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),Rt(i.TEXTURE_CUBE_MAP,T);for(let lt=0;lt<6;lt++)if(T.mipmaps.length>0)for(let ot=0;ot<T.mipmaps.length;ot++)z(W.__webglFramebuffer[lt][ot],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ot);else z(W.__webglFramebuffer[lt],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);v(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let lt=0,ot=at.length;lt<ot;lt++){let mt=at[lt],U=n.get(mt),ht=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ht=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,U.__webglTexture),Rt(ht,mt),z(W.__webglFramebuffer,R,mt,i.COLOR_ATTACHMENT0+lt,ht,0),v(mt)&&y(ht)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(lt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,ft.__webglTexture),Rt(lt,T),T.mipmaps.length>0)for(let ot=0;ot<T.mipmaps.length;ot++)z(W.__webglFramebuffer[ot],R,T,i.COLOR_ATTACHMENT0,lt,ot);else z(W.__webglFramebuffer,R,T,i.COLOR_ATTACHMENT0,lt,0);v(T)?y(lt):T.mipmaps.length>0&&i.texParameteri(lt,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Tt(R)}function I(R){let T=R.textures;for(let W=0,ft=T.length;W<ft;W++){let at=T[W];if(v(at)&&at.mipmapsAutoUpdate===!0){let _t=M(R),wt=n.get(at).__webglTexture;e.bindTexture(_t,wt),y(_t),e.unbindTexture()}}}let gt=[];function pt(R){if(R.samples>0){if(X(R)===!1){let T=R.textures,W=R.width,ft=R.height,at=i.COLOR_BUFFER_BIT,_t=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(R),lt=T.length>1;if(lt)for(let mt=0;mt<T.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let mt=0;mt<T.length;mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[mt]);let U=n.get(T[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,W,ft,0,0,W,ft,at,i.NEAREST),l===!0&&(gt.length=0,gt.push(i.COLOR_ATTACHMENT0+mt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&gt.push(_t),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let mt=0;mt<T.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[mt]);let U=n.get(T[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let T=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function zt(R){return Math.min(s.maxSamples,R.samples)}function X(R){let T=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ut(R){let T=o.render.frame;u.get(R)!==T&&(u.set(R,T),R.update())}function Y(R,T){let W=R.colorSpace,ft=R.format,at=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Fo&&W!==Hi&&(pe.getTransfer(W)===ve?(ft!==si||at!==Tn)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",W)),T}function bt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ut,this.resetTextureUnits=J,this.getTextureUnits=it,this.setTextureUnits=vt,this.setTexture2D=At,this.setTexture2DArray=Ot,this.setTexture3D=Vt,this.setTextureCube=yt,this.rebindTextures=G,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=z,this.useMultisampledRTT=X,this.dispose=q}function G1(i,t){function e(n,s=Hi){let r,o=pe.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===xc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_c)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Du)return i.BYTE;if(n===Nu)return i.SHORT;if(n===kr)return i.UNSIGNED_SHORT;if(n===gc)return i.INT;if(n===ii)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===rn)return i.HALF_FLOAT;if(n===Ou)return i.ALPHA;if(n===Bu)return i.RGB;if(n===si)return i.RGBA;if(n===Ni)return i.DEPTH_COMPONENT;if(n===zi)return i.DEPTH_STENCIL;if(n===yc)return i.RED;if(n===vc)return i.RED_INTEGER;if(n===us)return i.RG;if(n===Mc)return i.RG_INTEGER;if(n===Sc)return i.RGBA_INTEGER;if(n===va||n===Ma||n===Sa||n===ba)if(o===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bc||n===Ec||n===Tc||n===wc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ac||n===Rc||n===Cc||n===Ic||n===Pc||n===Ea||n===Lc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ac||n===Rc)return o===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ic)return r.COMPRESSED_R11_EAC;if(n===Pc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ea)return r.COMPRESSED_RG11_EAC;if(n===Lc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Dc||n===Nc||n===Uc||n===Fc||n===Oc||n===Bc||n===zc||n===Hc||n===kc||n===Gc||n===Vc||n===Wc||n===Xc||n===qc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Gc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yc||n===Zc||n===$c)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Yc)return o===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jc||n===Kc||n===Ta||n===Qc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var V1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W1=`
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

}`,df=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Jo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ze({vertexShader:V1,fragmentShader:W1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new St(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pf=class extends di{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,_=typeof XRWebGLBinding<"u",g=new df,m={},x=e.getContextAttributes(),v=null,y=null,M=[],E=[],S=new dt,b=null,D=null,P=new fn;P.viewport=new Ne;let F=new fn;F.viewport=new Ne;let H=[P,F],$=new lc,N=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let At=M[Q];return At===void 0&&(At=new wr,M[Q]=At),At.getTargetRaySpace()},this.getControllerGrip=function(Q){let At=M[Q];return At===void 0&&(At=new wr,M[Q]=At),At.getGripSpace()},this.getHand=function(Q){let At=M[Q];return At===void 0&&(At=new wr,M[Q]=At),At.getHandSpace()};function nt(Q){let At=E.indexOf(Q.inputSource);if(At===-1)return;let Ot=M[At];Ot!==void 0&&(Ot.update(Q.inputSource,Q.frame,c||o),Ot.dispatchEvent({type:Q.type,data:Q.inputSource}))}function K(){s.removeEventListener("select",nt),s.removeEventListener("selectstart",nt),s.removeEventListener("selectend",nt),s.removeEventListener("squeeze",nt),s.removeEventListener("squeezestart",nt),s.removeEventListener("squeezeend",nt),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",xt);for(let Q=0;Q<M.length;Q++){let At=E[Q];At!==null&&(E[Q]=null,M[Q].disconnect(At))}N=null,q=null,g.reset();for(let Q in m)delete m[Q];if(t.setRenderTarget(v),d=null,f=null,h=null,s=null,y=null,Ut.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(S.width,S.height,!1),D!==null){let Q=D.camera;Q.fov=D.fov,Q.zoom=D.zoom,Q.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",nt),s.addEventListener("selectstart",nt),s.addEventListener("selectend",nt),s.addEventListener("squeeze",nt),s.addEventListener("squeezestart",nt),s.addEventListener("squeezeend",nt),s.addEventListener("end",K),s.addEventListener("inputsourceschange",xt),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(S),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ot=null,Vt=null,yt=null;x.depth&&(yt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ot=x.stencil?zi:Ni,Vt=x.stencil?zs:ii);let It={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(It),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Xe(f.textureWidth,f.textureHeight,{format:si,type:Tn,depthTexture:new Fi(f.textureWidth,f.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,Ot),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ot={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Ot),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Xe(d.framebufferWidth,d.framebufferHeight,{format:si,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ut.setContext(s),Ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function xt(Q){for(let At=0;At<Q.removed.length;At++){let Ot=Q.removed[At],Vt=E.indexOf(Ot);Vt>=0&&(E[Vt]=null,M[Vt].disconnect(Ot))}for(let At=0;At<Q.added.length;At++){let Ot=Q.added[At],Vt=E.indexOf(Ot);if(Vt===-1){for(let It=0;It<M.length;It++)if(It>=E.length){E.push(Ot),Vt=It;break}else if(E[It]===null){E[It]=Ot,Vt=It;break}if(Vt===-1)break}let yt=M[Vt];yt&&yt.connect(Ot)}}function B(Q,At){At===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(At.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let At=Q.near,Ot=Q.far;g.texture!==null&&(g.depthNear>0&&(At=g.depthNear),g.depthFar>0&&(Ot=g.depthFar)),$.near=F.near=P.near=At,$.far=F.far=P.far=Ot,(N!==$.near||q!==$.far)&&(s.updateRenderState({depthNear:$.near,depthFar:$.far}),N=$.near,q=$.far),$.layers.mask=Q.layers.mask|6,P.layers.mask=$.layers.mask&-5,F.layers.mask=$.layers.mask&-3;let Vt=Q.parent,yt=$.cameras;B($,Vt);for(let It=0;It<yt.length;It++)B(yt[It],Vt);$.projectionMatrix.copy(P.projectionMatrix),$.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&Q.isPerspectiveCamera&&(D={camera:Q,fov:Q.fov,zoom:Q.zoom}),J(Q,$,Vt)};function J(Q,At,Ot){Ot===null?Q.matrix.copy(At.matrixWorld):(Q.matrix.copy(Ot.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(At.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(At.projectionMatrix),Q.projectionMatrixInverse.copy(At.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Er*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh($)},this.getCameraTexture=function(Q){return m[Q]};let it=null;function vt(Q,At){if(u=At.getViewerPose(c||o),p=At,u!==null){let Ot=u.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Vt=!1;Ot.length!==$.cameras.length&&($.cameras.length=0,Vt=!0);for(let Nt=0;Nt<Ot.length;Nt++){let Rt=Ot[Nt],re=null;if(d!==null)re=d.getViewport(Rt);else{let O=h.getViewSubImage(f,Rt);re=O.viewport,Nt===0&&(t.setRenderTargetTextures(y,O.colorTexture,O.depthStencilTexture),t.setRenderTarget(y))}let C=H[Nt];C===void 0&&(C=new fn,C.layers.enable(Nt),C.viewport=new Ne,H[Nt]=C),C.matrix.fromArray(Rt.transform.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale),C.projectionMatrix.fromArray(Rt.projectionMatrix),C.projectionMatrixInverse.copy(C.projectionMatrix).invert(),C.viewport.set(re.x,re.y,re.width,re.height),Nt===0&&($.matrix.copy(C.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),Vt===!0&&$.cameras.push(C)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let Nt=h.getDepthInformation(Ot[0]);Nt&&Nt.isValid&&Nt.texture&&g.init(Nt,s.renderState)}if(yt&&yt.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let Nt=0;Nt<Ot.length;Nt++){let Rt=Ot[Nt].camera;if(Rt){let re=m[Rt];re||(re=new Jo,m[Rt]=re);let C=h.getCameraImage(Rt);re.sourceTexture=C}}}}for(let Ot=0;Ot<M.length;Ot++){let Vt=E[Ot],yt=M[Ot];Vt!==null&&yt!==void 0&&yt.update(Vt,At,c||o)}it&&it(Q,At),At.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:At}),p=null}let Ut=new a0;Ut.setAnimationLoop(vt),this.setAnimationLoop=function(Q){it=Q},this.dispose=function(){}}},X1=new se,x0=new ne;x0.set(-1,0,0,0,1,0,0,0,1);function q1(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,$u(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,x,v,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,x,v):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===qe&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===qe&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=t.get(m),v=x.envMap,y=x.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(X1.makeRotationFromEuler(y)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(x0),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=v*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qe&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Y1(i,t,e,n){let s={},r={};function o(x,v){let y=v.program;n.uniformBlockBinding(x,y,s[x.id])}function a(x,v){let y=s[x.id];y===void 0&&(p(x),y=l(x),s[x.id]=y,x.addEventListener("dispose",g));let M=v.program;n.updateUBOMapping(x,M);let E=t.render.frame;r[x.id]!==E&&(c(x),r[x.id]=E)}function l(x){let v=i.createBuffer(),y=x.__size,M=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,y,M),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(x){let v=s[x.id],y=x.uniforms,M=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,S=y.length;E<S;E++){let b=y[E];if(Array.isArray(b))for(let D=0,P=b.length;D<P;D++)u(b[D],E,D,M);else u(b,E,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,v,y,M){if(f(x,v,y,M)===!0){let E=x.__offset,S=x.value;if(Array.isArray(S)){let b=0;for(let D=0;D<S.length;D++){let P=S[D],F=_(P,!0);h(P,x.__data,b),b+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else h(S,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,x.__data)}}function h(x,v,y){typeof x=="number"||typeof x=="boolean"?v[y]=x:x.isMatrix3?(v[y]=x.elements[0],v[y+1]=x.elements[1],v[y+2]=x.elements[2],v[y+3]=0,v[y+4]=x.elements[3],v[y+5]=x.elements[4],v[y+6]=x.elements[5],v[y+7]=0,v[y+8]=x.elements[6],v[y+9]=x.elements[7],v[y+10]=x.elements[8],v[y+11]=0):ArrayBuffer.isView(x)?v.set(x.subarray(0,v.length-y),y):x.toArray(v,y)}function f(x,v,y,M){let E=x.value,S=v+"_"+y;if(Array.isArray(E)){M[S]===void 0&&(M[S]=[]);let b=M[S],D=!1;for(let P=0;P<E.length;P++)d(E[P],b,P)===!0&&(D=!0);return D}return d(E,M,S)}function d(x,v,y){if(v[y]===void 0)return typeof x=="number"||typeof x=="boolean"?v[y]=x:ArrayBuffer.isView(x)?v[y]=x.slice():v[y]=x.clone(),!0;{let M=v[y];if(typeof x=="number"||typeof x=="boolean"){if(M!==x)return v[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(M.equals(x)===!1)return M.copy(x),!0}}return!1}function p(x){let v=x.uniforms,y=0,M=16;for(let S=0,b=v.length;S<b;S++){let D=Array.isArray(v[S])?v[S]:[v[S]];for(let P=0,F=D.length;P<F;P++){let H=D[P],$=Array.isArray(H.value)?H.value:[H.value],N=Array.isArray(v[S])||Array.isArray(H.value),q=y;for(let K=0,xt=$.length;K<xt;K++){let B=$[K],J=_(B,N),it=y%M,vt=it%J.boundary,Ut=it+vt;y+=vt,Ut!==0&&M-Ut<J.storage&&(y+=M-Ut),K===0&&(q=y),y+=J.storage}let nt=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new nt((y-q)/Float32Array.BYTES_PER_ELEMENT),H.__offset=q}}let E=y%M;return E>0&&(y+=M-E),x.__size=y,x.__cache={},this}function _(x,v){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",x),v===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(x){let v=x.target;v.removeEventListener("dispose",g),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:m}}var Z1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function $1(){return vi===null&&(vi=new Xo(Z1,16,16,us,rn),vi.name="DFG_LUT",vi.minFilter=gn,vi.magFilter=gn,vi.wrapS=zn,vi.wrapT=zn,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var nh=class{constructor(t={}){let{canvas:e=Rp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Tn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=d,g=new Set([Sc,Mc,vc]),m=new Set([Tn,ii,kr,zs,xc,_c]),x=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},M=null,E=null,S=[],b=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,F=!1,H=null,$=null,N=null,q=null;this._outputColorSpace=Re;let nt=0,K=0,xt=null,B=-1,J=null,it=new Ne,vt=new Ne,Ut=null,Q=new Qt(0),At=0,Ot=e.width,Vt=e.height,yt=1,It=null,he=null,Nt=new Ne(0,0,Ot,Vt),Rt=new Ne(0,0,Ot,Vt),re=!1,C=new rs,O=new Hl,L=!1,V=!1,z=new se,ct=new w,et=new Ne,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},G=!1;function Z(){return xt===null?yt:1}let I=n;function gt(A,k){return e.getContext(A,k)}let pt,zt,X,ut,Y,bt,R,T,W,ft,at,_t,wt,lt,ot,mt,U,ht,st,Pt,Mt,Ct,Xt;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",ue,!1),e.addEventListener("webglcontextcreationerror",Ht,!1),I===null){let k="webgl2";if(I=gt(k,A),I===null)throw gt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(A){throw e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),ee("WebGLRenderer: "+A.message),A}function ie(){pt=new ov(I),pt.init(),Mt=new G1(I,pt),zt=new $y(I,pt,t,Mt),X=new H1(I,pt),zt.reversedDepthBuffer&&f&&X.buffers.depth.setReversed(!0),$=I.createFramebuffer(),N=I.createFramebuffer(),q=I.createFramebuffer(),ut=new cv(I),Y=new w1,bt=new k1(I,pt,X,Y,zt,Mt,ut),R=new rv(P),T=new ux(I),Ct=new Yy(I,T),W=new av(I,T,ut,Ct),ft=new uv(I,W,T,Ct,ut),ht=new hv(I,zt,bt),ot=new Jy(Y),at=new T1(P,R,pt,zt,Ct,ot),_t=new q1(P,Y),wt=new R1,lt=new N1(pt),U=new qy(P,R,X,ft,p,l),mt=new z1(P,ft,zt),Xt=new Y1(I,ut,zt,X),st=new Zy(I,pt,ut),Pt=new lv(I,pt,ut),ut.programs=at.programs,P.capabilities=zt,P.extensions=pt,P.properties=Y,P.renderLists=wt,P.shadowMap=mt,P.state=X,P.info=ut}_!==Tn&&(D=new dv(_,e.width,e.height,a,s,r));let Et=new pf(P,I);this.xr=Et,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let A=pt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=pt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(A){A!==void 0&&(yt=A,this.setSize(Ot,Vt,!1))},this.getSize=function(A){return A.set(Ot,Vt)},this.setSize=function(A,k,rt=!0){if(Et.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ot=A,Vt=k,e.width=Math.floor(A*yt),e.height=Math.floor(k*yt),rt===!0&&(e.style.width=A+"px",e.style.height=k+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(Ot*yt,Vt*yt).floor()},this.setDrawingBufferSize=function(A,k,rt){Ot=A,Vt=k,yt=rt,e.width=Math.floor(A*rt),e.height=Math.floor(k*rt),this.setViewport(0,0,A,k)},this.setEffects=function(A){if(_===Tn){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let k=0;k<A.length;k++)if(A[k].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(it)},this.getViewport=function(A){return A.copy(Nt)},this.setViewport=function(A,k,rt,j){A.isVector4?Nt.set(A.x,A.y,A.z,A.w):Nt.set(A,k,rt,j),X.viewport(it.copy(Nt).multiplyScalar(Z()).round())},this.getScissor=function(A){return A.copy(Rt)},this.setScissor=function(A,k,rt,j){A.isVector4?Rt.set(A.x,A.y,A.z,A.w):Rt.set(A,k,rt,j),X.scissor(vt.copy(Rt).multiplyScalar(Z()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(A){X.setScissorTest(re=A)},this.setOpaqueSort=function(A){It=A},this.setTransparentSort=function(A){he=A},this.getClearColor=function(A){return A.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,rt=!0){let j=0;if(A){let tt=!1;if(xt!==null){let Bt=xt.texture.format;tt=g.has(Bt)}if(tt){let Bt=xt.texture.type,Yt=m.has(Bt),Ft=U.getClearColor(),Gt=U.getClearAlpha(),Jt=Ft.r,ae=Ft.g,ge=Ft.b;Yt?(x[0]=Jt,x[1]=ae,x[2]=ge,x[3]=Gt,I.clearBufferuiv(I.COLOR,0,x)):(v[0]=Jt,v[1]=ae,v[2]=ge,v[3]=Gt,I.clearBufferiv(I.COLOR,0,v))}else j|=I.COLOR_BUFFER_BIT}k&&(j|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(j|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&I.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),H=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),U.dispose(),wt.dispose(),lt.dispose(),bt.dispose(),Y.dispose(),R.dispose(),ft.dispose(),W.dispose(),Ct.dispose(),Xt.dispose(),at.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",Zf),Et.removeEventListener("sessionend",$f),ys.stop()};function Kt(A){A.preventDefault(),zo("WebGLRenderer: Context Lost."),F=!0}function ue(){zo("WebGLRenderer: Context Restored."),F=!1;let A=ut.autoReset,k=mt.enabled,rt=mt.autoUpdate,j=mt.needsUpdate,tt=mt.type;ie(),ut.autoReset=A,mt.enabled=k,mt.autoUpdate=rt,mt.needsUpdate=j,mt.type=tt}function Ht(A){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function be(A){let k=A.target;k.removeEventListener("dispose",be),Ke(k)}function Ke(A){Ki(A),Y.remove(A)}function Ki(A){let k=Y.get(A).programs;k!==void 0&&(k.forEach(function(rt){at.releaseProgram(rt)}),A.isShaderMaterial&&at.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,rt,j,tt,Bt){k===null&&(k=Tt);let Yt=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,Ft=Lm(A,k,rt,j,tt);X.setMaterial(j,Yt);let Gt=rt.index,Jt=1;if(j.wireframe===!0){if(Gt=W.getWireframeAttribute(rt),Gt===void 0)return;Jt=2}let ae=rt.drawRange,ge=rt.attributes.position,Zt=ae.start*Jt,xe=(ae.start+ae.count)*Jt;Bt!==null&&(Zt=Math.max(Zt,Bt.start*Jt),xe=Math.min(xe,(Bt.start+Bt.count)*Jt)),Gt!==null?(Zt=Math.max(Zt,0),xe=Math.min(xe,Gt.count)):ge!=null&&(Zt=Math.max(Zt,0),xe=Math.min(xe,ge.count));let Ge=xe-Zt;if(Ge<0||Ge===1/0)return;Ct.setup(tt,j,Ft,rt,Gt);let Ae,Te=st;if(Gt!==null&&(Ae=T.get(Gt),Te=Pt,Te.setIndex(Ae)),tt.isMesh)j.wireframe===!0?(X.setLineWidth(j.wireframeLinewidth*Z()),Te.setMode(I.LINES)):Te.setMode(I.TRIANGLES);else if(tt.isLine){let ln=j.linewidth;ln===void 0&&(ln=1),X.setLineWidth(ln*Z()),tt.isLineSegments?Te.setMode(I.LINES):tt.isLineLoop?Te.setMode(I.LINE_LOOP):Te.setMode(I.LINE_STRIP)}else tt.isPoints?Te.setMode(I.POINTS):tt.isSprite&&Te.setMode(I.TRIANGLES);if(tt.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))Te.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let ln=tt._multiDrawStarts,$t=tt._multiDrawCounts,pn=tt._multiDrawCount,Me=Gt?T.get(Gt).bytesPerElement:1,vs=Y.get(j).currentProgram.getUniforms();for(let cn=0;cn<pn;cn++)vs.setValue(I,"_gl_DrawID",cn),Te.render(ln[cn]/Me,$t[cn])}else if(tt.isInstancedMesh)Te.renderInstances(Zt,Ge,tt.count);else if(rt.isInstancedBufferGeometry){let ln=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,$t=Math.min(rt.instanceCount,ln);Te.renderInstances(Zt,Ge,$t)}else Te.render(Zt,Ge)};function Yf(A,k,rt,j){H!==null&&A.isNodeMaterial&&H.setObject(j,A),L===!0&&ot.setState(A,rt,!1),A.transparent===!0&&A.side===De&&A.forceSinglePass===!1?(A.side=qe,A.needsUpdate=!0,go(A,k,j),A.side=hs,A.needsUpdate=!0,go(A,k,j),A.side=De):go(A,k,j)}this.compile=function(A,k,rt=null){rt===null&&(rt=A),H!==null&&H.renderStart(A,k,rt),E=lt.get(rt),E.init(k),b.push(E),rt.traverseVisible(function(tt){tt.isLight&&tt.layers.test(k.layers)&&(E.pushLight(tt),tt.castShadow&&E.pushShadow(tt))}),A!==rt&&A.traverseVisible(function(tt){tt.isLight&&tt.layers.test(k.layers)&&(E.pushLight(tt),tt.castShadow&&E.pushShadow(tt))}),E.setupLights(),H!==null&&H.updateLights(E.state.lightsArray),V=this.localClippingEnabled,L=ot.init(this.clippingPlanes,V),L===!0&&ot.setGlobalState(this.clippingPlanes,k),H!==null&&mt.render(E.state.shadowsArray,rt,k);let j=new Set;return A.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let Bt=tt.material;if(Bt)if(Array.isArray(Bt))for(let Yt=0;Yt<Bt.length;Yt++){let Ft=Bt[Yt];Yf(Ft,rt,k,tt),j.add(Ft)}else Yf(Bt,rt,k,tt),j.add(Bt)}),E=b.pop(),H!==null&&H.renderEnd(),j},this.compileAsync=function(A,k,rt=null){let j=this.compile(A,k,rt);return new Promise(tt=>{function Bt(){if(j.forEach(function(Yt){let Gt=Y.get(Yt).currentProgram;(Gt===void 0||Gt.isReady())&&j.delete(Yt)}),j.size===0){tt(A);return}setTimeout(Bt,10)}pt.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let Vh=null;function Im(A){Vh&&Vh(A)}function Zf(){ys.stop()}function $f(){ys.start()}let ys=new a0;ys.setAnimationLoop(Im),typeof self<"u"&&ys.setContext(self),this.setAnimationLoop=function(A){Vh=A,Et.setAnimationLoop(A),A===null?ys.stop():ys.start()},Et.addEventListener("sessionstart",Zf),Et.addEventListener("sessionend",$f),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;H!==null&&H.renderStart(A,k);let rt=Et.enabled===!0&&Et.isPresenting===!0,j=D!==null&&(xt===null||rt)&&D.begin(P,xt);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(k),k=Et.getCamera()),A.isScene===!0&&A.onBeforeRender(P,A,k,xt),E=lt.get(A,b.length),E.init(k),E.state.textureUnits=bt.getTextureUnits(),b.push(E),z.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?O.setFromArrayCamera(k):C.setFromProjectionMatrix(z,Hn,k.reversedDepth),V=this.localClippingEnabled,L=ot.init(this.clippingPlanes,V),M=wt.get(A,S.length),M.init(),S.push(M),this.info.render.frame++,Et.enabled===!0&&Et.isPresenting===!0){let Yt=P.xr.getDepthSensingMesh();Yt!==null&&Wh(Yt,k,-1/0,P.sortObjects)}Wh(A,k,0,P.sortObjects),M.finish(),H!==null&&H.updateLights(E.state.lightsArray),P.sortObjects===!0&&M.sort(It,he),G=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,G&&U.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),L===!0&&ot.beginShadows();let tt=E.state.shadowsArray;if(mt.render(tt,A,k),L===!0&&ot.endShadows(),(j&&D.hasRenderPass())===!1){let Yt=M.opaque,Ft=M.transmissive;if(E.setupLights(),k.isArrayCamera){let Gt=k.cameras;if(Ft.length>0)for(let Jt=0,ae=Gt.length;Jt<ae;Jt++){let ge=Gt[Jt];Kf(Yt,Ft,A,ge)}G&&U.render(A);for(let Jt=0,ae=Gt.length;Jt<ae;Jt++){let ge=Gt[Jt];Jf(M,A,ge,ge.viewport)}}else Ft.length>0&&Kf(Yt,Ft,A,k),G&&U.render(A),Jf(M,A,k)}xt!==null&&K===0&&(bt.updateMultisampleRenderTarget(xt),bt.updateRenderTargetMipmap(xt)),j&&D.end(P),A.isScene===!0&&A.onAfterRender(P,A,k),Ct.resetDefaultState(),B=-1,J=null,b.pop(),b.length>0?(E=b[b.length-1],bt.setTextureUnits(E.state.textureUnits),L===!0&&ot.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,S.pop(),S.length>0?M=S[S.length-1]:M=null,H!==null&&H.renderEnd()};function Wh(A,k,rt,j){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)rt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){let Yt=k.isArrayCamera?O:C;if(!A.frustumCulled||A.intersectsFrustum(Yt)){j&&et.setFromMatrixPosition(A.matrixWorld).applyMatrix4(z);let Ft=ft.update(A),Gt=A.material;Gt.visible&&M.push(A,Ft,Gt,rt,et.z,null,k)}}else if(A.isMesh||A.isLine||A.isPoints){let Yt=k.isArrayCamera?O:C;if(!A.frustumCulled||A.intersectsFrustum(Yt)){let Ft=ft.update(A),Gt=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),et.copy(A.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),et.copy(Ft.boundingSphere.center)),et.applyMatrix4(A.matrixWorld).applyMatrix4(z)),Array.isArray(Gt)){let Jt=Ft.groups;for(let ae=0,ge=Jt.length;ae<ge;ae++){let Zt=Jt[ae],xe=Gt[Zt.materialIndex];xe&&xe.visible&&M.push(A,Ft,xe,rt,et.z,Zt,k)}}else Gt.visible&&M.push(A,Ft,Gt,rt,et.z,null,k)}}}let Bt=A.children;for(let Yt=0,Ft=Bt.length;Yt<Ft;Yt++)Wh(Bt[Yt],k,rt,j)}function Jf(A,k,rt,j){let{opaque:tt,transmissive:Bt,transparent:Yt}=A;E.setupLightsView(rt),L===!0&&ot.setGlobalState(P.clippingPlanes,rt),j&&X.viewport(it.copy(j)),tt.length>0&&qa(tt,k,rt),Bt.length>0&&qa(Bt,k,rt),Yt.length>0&&qa(Yt,k,rt),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function Kf(A,k,rt,j){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[j.id]===void 0){let Zt=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[j.id]=new Xe(1,1,{generateMipmaps:!0,type:Zt?rn:Tn,minFilter:Bi,samples:Math.max(4,zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let Bt=E.state.transmissionRenderTarget[j.id],Yt=j.viewport||it;Bt.setSize(Yt.z*P.transmissionResolutionScale,Yt.w*P.transmissionResolutionScale);let Ft=P.getRenderTarget(),Gt=P.getActiveCubeFace(),Jt=P.getActiveMipmapLevel();P.setRenderTarget(Bt),P.getClearColor(Q),At=P.getClearAlpha(),At<1&&P.setClearColor(16777215,.5),P.clear(),G&&U.render(rt);let ae=P.toneMapping;P.toneMapping=_i;let ge=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),E.setupLightsView(j),L===!0&&ot.setGlobalState(P.clippingPlanes,j),qa(A,rt,j),bt.updateMultisampleRenderTarget(Bt),bt.updateRenderTargetMipmap(Bt),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let xe=0,Ge=k.length;xe<Ge;xe++){let Ae=k[xe],{object:Te,geometry:ln,material:$t,group:pn}=Ae;if($t.side===De&&Te.layers.test(j.layers)){let Me=$t.side;$t.side=qe,$t.needsUpdate=!0,Qf(Te,rt,j,ln,$t,pn),$t.side=Me,$t.needsUpdate=!0,Zt=!0}}Zt===!0&&(bt.updateMultisampleRenderTarget(Bt),bt.updateRenderTargetMipmap(Bt))}P.setRenderTarget(Ft,Gt,Jt),P.setClearColor(Q,At),ge!==void 0&&(j.viewport=ge),P.toneMapping=ae}function qa(A,k,rt){let j=k.isScene===!0?k.overrideMaterial:null;for(let tt=0,Bt=A.length;tt<Bt;tt++){let Yt=A[tt],{object:Ft,geometry:Gt,group:Jt}=Yt,ae=Yt.material;ae.allowOverride===!0&&j!==null&&(ae=j),Ft.layers.test(rt.layers)&&Qf(Ft,k,rt,Gt,ae,Jt)}}function Qf(A,k,rt,j,tt,Bt){H!==null&&tt.isNodeMaterial&&H.setObject(A,tt),A.onBeforeRender(P,k,rt,j,tt,Bt),A.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),tt.onBeforeRender(P,k,rt,j,A,Bt),tt.transparent===!0&&tt.side===De&&tt.forceSinglePass===!1?(tt.side=qe,tt.needsUpdate=!0,P.renderBufferDirect(rt,k,j,tt,A,Bt),tt.side=hs,tt.needsUpdate=!0,P.renderBufferDirect(rt,k,j,tt,A,Bt),tt.side=De):P.renderBufferDirect(rt,k,j,tt,A,Bt),A.onAfterRender(P,k,rt,j,tt,Bt)}function jf(A){let k=0;for(let rt of A)rt.texture!==null&&k++;return k}function go(A,k,rt){k.isScene!==!0&&(k=Tt);let j=Y.get(A),tt=E.state.lights,Bt=E.state.shadowsArray,Yt=tt.state.version,Ft=at.getParameters(A,tt.state,Bt,k,rt,E.state.lightProbeGridArray),Gt=at.getProgramCacheKey(Ft),Jt=j.programs;j.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?k.environment:null,j.fog=k.fog;let ae=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;j.envMap=R.get(A.envMap||j.environment,ae),j.envMapRotation=j.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Jt===void 0&&(A.addEventListener("dispose",be),Jt=new Map,j.programs=Jt,j.programVariants=new Map);let ge=Jt.get(Gt);if(ge!==void 0){if(j.currentProgram===ge&&j.lightsStateVersion===Yt)return ed(A,Ft),ge}else Ft.uniforms=at.getUniforms(A),H!==null&&A.isNodeMaterial&&H.build(A,rt,Ft),A.onBeforeCompile(Ft,P),ge=at.acquireProgram(Ft,Gt),Jt.set(Gt,ge),j.uniforms=Ft.uniforms;let Zt=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Zt.clippingPlanes=ot.uniform),ed(A,Ft),j.needsLights=Nm(A),j.lightsStateVersion=Yt,j.needsLights&&(Zt.ambientLightColor.value=tt.state.ambient,Zt.lightProbe.value=tt.state.probe,Zt.sunLights.value=tt.state.sun,Zt.sunLightShadows.value=tt.state.sunShadow,Zt.directionalLights.value=tt.state.directional,Zt.directionalLightShadows.value=tt.state.directionalShadow,Zt.spotLights.value=tt.state.spot,Zt.spotLightShadows.value=tt.state.spotShadow,Zt.rectAreaLights.value=tt.state.rectArea,Zt.ltc_1.value=tt.state.rectAreaLTC1,Zt.ltc_2.value=tt.state.rectAreaLTC2,Zt.pointLights.value=tt.state.point,Zt.pointLightShadows.value=tt.state.pointShadow,Zt.hemisphereLights.value=tt.state.hemi,Zt.sunShadowMatrix.value=tt.state.sunShadowMatrix,Zt.sunShadowCascade.value=tt.state.sunShadowCascade,Zt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Zt.spotLightMatrix.value=tt.state.spotLightMatrix,Zt.spotLightMap.value=tt.state.spotLightMap,Zt.pointShadowMatrix.value=tt.state.pointShadowMatrix),j.numLightProbeGrids=jf(E.state.lightProbeGridArray),j.currentProgram=ge,j.uniformsList=null,ge}function Pm(A,k,rt,j,tt){let Bt=Y.get(A),Yt=Bt.currentProgram.id+","+j+","+tt,Ft=Bt.programVariants.get(Yt);return Ft===void 0?(Ft=go(A,k,rt),Bt.programVariants.set(Yt,Ft)):(Bt.currentProgram=Ft,Bt.uniformsList=null,Bt.outputColorSpace=j,Bt.toneMapping=tt),Ft}function td(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=Gr.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function ed(A,k){let rt=Y.get(A);rt.outputColorSpace=k.outputColorSpace,rt.batching=k.batching,rt.batchingColor=k.batchingColor,rt.instancing=k.instancing,rt.instancingColor=k.instancingColor,rt.instancingMorph=k.instancingMorph,rt.skinning=k.skinning,rt.morphTargets=k.morphTargets,rt.morphNormals=k.morphNormals,rt.morphColors=k.morphColors,rt.morphTargetsCount=k.morphTargetsCount,rt.numClippingPlanes=k.numClippingPlanes,rt.numIntersection=k.numClipIntersection,rt.vertexAlphas=k.vertexAlphas,rt.vertexTangents=k.vertexTangents,rt.toneMapping=k.toneMapping}function Lm(A,k,rt,j,tt){k.isScene!==!0&&(k=Tt),bt.resetTextureUnits();let Bt=k.fog,Yt=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?k.environment:null,Ft=xt===null?P.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:pe.workingColorSpace,Gt=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Jt=R.get(j.envMap||Yt,Gt),ae=j.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ge=!!rt.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Zt=!!rt.morphAttributes.position,xe=!!rt.morphAttributes.normal,Ge=!!rt.morphAttributes.color,Ae=_i;j.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(Ae=P.toneMapping);let Te=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,ln=Te!==void 0?Te.length:0,$t=Y.get(j),pn=E.state.lights;if(L===!0&&(V===!0||A!==J)){let Fe=A===J&&j.id===B;ot.setState(j,A,Fe)}let Me=!1,vs=!1;j.version===$t.__version?$t.needsLights&&$t.lightsStateVersion!==pn.state.version||tt.isBatchedMesh&&$t.batching===!1||!tt.isBatchedMesh&&$t.batching===!0||tt.isBatchedMesh&&$t.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&$t.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&$t.instancing===!1||!tt.isInstancedMesh&&$t.instancing===!0||tt.isSkinnedMesh&&$t.skinning===!1||!tt.isSkinnedMesh&&$t.skinning===!0||tt.isInstancedMesh&&$t.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&$t.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&$t.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&$t.instancingMorph===!1&&tt.morphTexture!==null||$t.envMap!==Jt||j.fog===!0&&$t.fog!==Bt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==ot.numPlanes||$t.numIntersection!==ot.numIntersection)||$t.vertexAlphas!==ae||$t.vertexTangents!==ge||$t.morphTargets!==Zt||$t.morphNormals!==xe||$t.morphColors!==Ge||$t.morphTargetsCount!==ln||$t.numLightProbeGrids!==jf(E.state.lightProbeGridArray)?Me=!0:($t.outputColorSpace!==Ft||$t.toneMapping!==Ae)&&(vs=!0):(Me=!0,$t.__version=j.version);let cn=$t.currentProgram;(Me===!0||vs===!0)&&(cn=vs===!0?Pm(j,k,tt,Ft,Ae):go(j,k,tt),H&&j.isNodeMaterial&&H.onUpdateProgram(j,cn,$t));let Ya=!1,Qi=!1,Ms=!1,ye=cn.getUniforms(),nn=$t.uniforms;if(X.useProgram(cn.program)&&(Ya=!0,Qi=!0,Ms=!0),j.id!==B&&(B=j.id,Qi=!0),Ya||J!==A){X.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ye.setValue(I,"projectionMatrix",A.projectionMatrix),ye.setValue(I,"viewMatrix",A.matrixWorldInverse);let Qe=ye.map.cameraPosition;Qe!==void 0&&Qe.setValue(I,ct.setFromMatrixPosition(A.matrixWorld)),zt.logarithmicDepthBuffer&&ye.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ye.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),J!==A&&(J=A,Qi=!0,Ms=!0)}if($t.needsLights&&(pn.state.sunShadowMap.length>0&&ye.setValue(I,"sunShadowMap",pn.state.sunShadowMap,bt),pn.state.directionalShadowMap.length>0&&ye.setValue(I,"directionalShadowMap",pn.state.directionalShadowMap,bt),pn.state.spotShadowMap.length>0&&ye.setValue(I,"spotShadowMap",pn.state.spotShadowMap,bt),pn.state.pointShadowMap.length>0&&ye.setValue(I,"pointShadowMap",pn.state.pointShadowMap,bt)),tt.isSkinnedMesh){ye.setOptional(I,tt,"bindMatrix"),ye.setOptional(I,tt,"bindMatrixInverse");let Fe=tt.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),ye.setValue(I,"boneTexture",Fe.boneTexture,bt))}tt.isBatchedMesh&&(ye.setOptional(I,tt,"batchingTexture"),ye.setValue(I,"batchingTexture",tt._matricesTexture,bt),ye.setOptional(I,tt,"batchingIdTexture"),ye.setValue(I,"batchingIdTexture",tt._indirectTexture,bt),ye.setOptional(I,tt,"batchingColorTexture"),tt._colorsTexture!==null&&ye.setValue(I,"batchingColorTexture",tt._colorsTexture,bt));let Kn=rt.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&ht.update(tt,rt,cn),(Qi||$t.receiveShadow!==tt.receiveShadow)&&($t.receiveShadow=tt.receiveShadow,ye.setValue(I,"receiveShadow",tt.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&k.environment!==null&&(nn.envMapIntensity.value=k.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=$1()),Qi){if(ye.setValue(I,"toneMappingExposure",P.toneMappingExposure),$t.needsLights&&Dm(nn,Ms),Bt&&j.fog===!0&&_t.refreshFogUniforms(nn,Bt),_t.refreshMaterialUniforms(nn,j,yt,Vt,E.state.transmissionRenderTarget[A.id]),$t.needsLights&&$t.numLightProbeGrids>0){let Fe=y,Qe=0;for(let wi of E.state.lightProbeGridArray)wi.texture!==null&&(Fe.textures[Qe]=wi.texture,Fe.min[Qe]=wi.boundingBox.min,Fe.max[Qe]=wi.boundingBox.max,Fe.resolution[Qe]=wi.resolution,Qe++);for(let wi in Fe)Fe[wi].length=Qe;nn.probesSH.value=Fe.textures,nn.probesMin.value=Fe.min,nn.probesMax.value=Fe.max,nn.probesResolution.value=Fe.resolution}Gr.upload(I,td($t),nn,bt)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Gr.upload(I,td($t),nn,bt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ye.setValue(I,"center",tt.center),ye.setValue(I,"modelViewMatrix",tt.modelViewMatrix),ye.setValue(I,"normalMatrix",tt.normalMatrix),ye.setValue(I,"modelMatrix",tt.matrixWorld),j.uniformsGroups!==void 0){let Fe=j.uniformsGroups;for(let Qe=0,wi=Fe.length;Qe<wi;Qe++){let id=Fe[Qe];Xt.update(id,cn),Xt.bind(id,cn)}}return cn}function Dm(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.sunLights.needsUpdate=k,A.sunLightShadows.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function Nm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return nt},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return xt},this.setRenderTargetTextures=function(A,k,rt){let j=Y.get(A);j.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Y.get(A.texture).__webglTexture=k,Y.get(A.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:rt,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){let rt=Y.get(A);rt.__webglFramebuffer=k,rt.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,rt=0){xt=A,nt=k,K=rt;let j=null,tt=!1,Bt=!1;if(A){let Ft=Y.get(A);if(Ft.__useDefaultFramebuffer!==void 0){X.bindFramebuffer(I.FRAMEBUFFER,Ft.__webglFramebuffer),it.copy(A.viewport),vt.copy(A.scissor),Ut=A.scissorTest,X.viewport(it),X.scissor(vt),X.setScissorTest(Ut),B=-1;return}else if(Ft.__webglFramebuffer===void 0)bt.setupRenderTarget(A);else if(Ft.__hasExternalTextures)bt.rebindTextures(A,Y.get(A.texture).__webglTexture,Y.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ae=A.depthTexture;if(Ft.__boundDepthTexture!==ae){if(ae!==null&&Y.has(ae)&&(A.width!==ae.image.width||A.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");bt.setupDepthRenderbuffer(A)}}let Gt=A.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Bt=!0);let Jt=Y.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Jt[k])?j=Jt[k][rt]:j=Jt[k],tt=!0):A.samples>0&&bt.useMultisampledRTT(A)===!1?j=Y.get(A).__webglMultisampledFramebuffer:Array.isArray(Jt)?j=Jt[rt]:j=Jt,it.copy(A.viewport),vt.copy(A.scissor),Ut=A.scissorTest}else it.copy(Nt).multiplyScalar(yt).floor(),vt.copy(Rt).multiplyScalar(yt).floor(),Ut=re;if(rt!==0&&(j=$),X.bindFramebuffer(I.FRAMEBUFFER,j)&&X.drawBuffers(A,j),X.viewport(it),X.scissor(vt),X.setScissorTest(Ut),tt){let Ft=Y.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ft.__webglTexture,rt)}else if(Bt){let Ft=k;for(let Gt=0;Gt<A.textures.length;Gt++){let Jt=Y.get(A.textures[Gt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Gt,Jt.__webglTexture,rt,Ft)}}else if(A!==null&&rt!==0){let Ft=Y.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ft.__webglTexture,rt)}B=-1};function nd(A){let k=Y.get(A);return(k.__readFormat!==A.format||k.__readType!==A.type)&&(k.__readFormat=A.format,k.__readType=A.type,k.__formatReadable=zt.textureFormatReadable(A.format),k.__typeReadable=zt.textureTypeReadable(A.type)),k}this.readRenderTargetPixels=function(A,k,rt,j,tt,Bt,Yt,Ft=0){if(!(A&&A.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=Y.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Yt!==void 0&&(Gt=Gt[Yt],Array.isArray(Gt)&&(Gt=Gt[0])),Gt){X.bindFramebuffer(I.FRAMEBUFFER,Gt);try{let Jt=A.textures[Ft],ae=Jt.format,ge=Jt.type;A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ft);let Zt=nd(Jt);if(Zt.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-j&&rt>=0&&rt<=A.height-tt&&I.readPixels(k,rt,j,tt,Mt.convert(ae),Mt.convert(ge),Bt)}finally{let Jt=xt!==null?Y.get(xt).__webglFramebuffer:null;X.bindFramebuffer(I.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(A,k,rt,j,tt,Bt,Yt,Ft=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=Y.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Yt!==void 0&&(Gt=Gt[Yt],Array.isArray(Gt)&&(Gt=Gt[0])),Gt)if(k>=0&&k<=A.width-j&&rt>=0&&rt<=A.height-tt){X.bindFramebuffer(I.FRAMEBUFFER,Gt);let Jt=A.textures[Ft],ae=Jt.format,ge=Jt.type;A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ft);let Zt=nd(Jt);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,xe),I.bufferData(I.PIXEL_PACK_BUFFER,Bt.byteLength,I.STREAM_READ),I.readPixels(k,rt,j,tt,Mt.convert(ae),Mt.convert(ge),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let Ge=xt!==null?Y.get(xt).__webglFramebuffer:null;X.bindFramebuffer(I.FRAMEBUFFER,Ge);let Ae=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Ip(I,Ae,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,xe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Bt),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(xe),I.deleteSync(Ae),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,rt=0){let j=Math.pow(2,-rt),tt=Math.floor(A.image.width*j),Bt=Math.floor(A.image.height*j),Yt=k!==null?k.x:0,Ft=k!==null?k.y:0;bt.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,rt,0,0,Yt,Ft,tt,Bt),X.unbindTexture()},this.copyTextureToTexture=function(A,k,rt=null,j=null,tt=0,Bt=0){let Yt,Ft,Gt,Jt,ae,ge,Zt,xe,Ge,Ae=A.isCompressedTexture?A.mipmaps[Bt]:A.image;if(rt!==null)Yt=rt.max.x-rt.min.x,Ft=rt.max.y-rt.min.y,Gt=rt.isBox3?rt.max.z-rt.min.z:1,Jt=rt.min.x,ae=rt.min.y,ge=rt.isBox3?rt.min.z:0;else{let ye=Math.pow(2,-tt);Yt=Math.floor(Ae.width*ye),Ft=Math.floor(Ae.height*ye),A.isDataArrayTexture?Gt=Ae.depth:A.isData3DTexture?Gt=Math.floor(Ae.depth*ye):Gt=1,Jt=0,ae=0,ge=0}j!==null?(Zt=j.x,xe=j.y,Ge=j.z):(Zt=0,xe=0,Ge=0);let Te=Mt.convert(k.format),ln=Mt.convert(k.type),$t;k.isData3DTexture?(bt.setTexture3D(k,0),$t=I.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(bt.setTexture2DArray(k,0),$t=I.TEXTURE_2D_ARRAY):(bt.setTexture2D(k,0),$t=I.TEXTURE_2D),X.activeTexture(I.TEXTURE0),X.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,k.flipY),X.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),X.pixelStorei(I.UNPACK_ALIGNMENT,k.unpackAlignment);let pn=X.getParameter(I.UNPACK_ROW_LENGTH),Me=X.getParameter(I.UNPACK_IMAGE_HEIGHT),vs=X.getParameter(I.UNPACK_SKIP_PIXELS),cn=X.getParameter(I.UNPACK_SKIP_ROWS),Ya=X.getParameter(I.UNPACK_SKIP_IMAGES);X.pixelStorei(I.UNPACK_ROW_LENGTH,Ae.width),X.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ae.height),X.pixelStorei(I.UNPACK_SKIP_PIXELS,Jt),X.pixelStorei(I.UNPACK_SKIP_ROWS,ae),X.pixelStorei(I.UNPACK_SKIP_IMAGES,ge);let Qi=A.isDataArrayTexture||A.isData3DTexture,Ms=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){let ye=Y.get(A),nn=Y.get(k),Kn=Y.get(ye.__renderTarget),Fe=Y.get(nn.__renderTarget);X.bindFramebuffer(I.READ_FRAMEBUFFER,Kn.__webglFramebuffer),X.bindFramebuffer(I.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Qe=0;Qe<Gt;Qe++)Qi&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Y.get(A).__webglTexture,tt,ge+Qe),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Y.get(k).__webglTexture,Bt,Ge+Qe)),I.blitFramebuffer(Jt,ae,Jt+Yt,ae+Ft,Zt,xe,Zt+Yt,xe+Ft,I.DEPTH_BUFFER_BIT,I.NEAREST);X.bindFramebuffer(I.READ_FRAMEBUFFER,null),X.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(tt!==0||A.isRenderTargetTexture||Y.has(A)){let ye=Y.get(A),nn=Y.get(k);X.bindFramebuffer(I.READ_FRAMEBUFFER,N),X.bindFramebuffer(I.DRAW_FRAMEBUFFER,q);for(let Kn=0;Kn<Gt;Kn++)Qi?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ye.__webglTexture,tt,ge+Kn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ye.__webglTexture,tt),Ms?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,nn.__webglTexture,Bt,Ge+Kn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,nn.__webglTexture,Bt),tt!==0?I.blitFramebuffer(Jt,ae,Jt+Yt,ae+Ft,Zt,xe,Zt+Yt,xe+Ft,I.COLOR_BUFFER_BIT,I.NEAREST):Ms?I.copyTexSubImage3D($t,Bt,Zt,xe,Ge+Kn,Jt,ae,Yt,Ft):I.copyTexSubImage2D($t,Bt,Zt,xe,Jt,ae,Yt,Ft);X.bindFramebuffer(I.READ_FRAMEBUFFER,null),X.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ms?A.isDataTexture||A.isData3DTexture?I.texSubImage3D($t,Bt,Zt,xe,Ge,Yt,Ft,Gt,Te,ln,Ae.data):k.isCompressedArrayTexture?I.compressedTexSubImage3D($t,Bt,Zt,xe,Ge,Yt,Ft,Gt,Te,Ae.data):I.texSubImage3D($t,Bt,Zt,xe,Ge,Yt,Ft,Gt,Te,ln,Ae):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Bt,Zt,xe,Yt,Ft,Te,ln,Ae.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Bt,Zt,xe,Ae.width,Ae.height,Te,Ae.data):I.texSubImage2D(I.TEXTURE_2D,Bt,Zt,xe,Yt,Ft,Te,ln,Ae);X.pixelStorei(I.UNPACK_ROW_LENGTH,pn),X.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Me),X.pixelStorei(I.UNPACK_SKIP_PIXELS,vs),X.pixelStorei(I.UNPACK_SKIP_ROWS,cn),X.pixelStorei(I.UNPACK_SKIP_IMAGES,Ya),Bt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&I.generateMipmap($t),X.unbindTexture()},this.initRenderTarget=function(A){Y.get(A).__webglFramebuffer===void 0&&bt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?bt.setTextureCube(A,0):A.isData3DTexture?bt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?bt.setTexture2DArray(A,0):bt.setTexture2D(A,0),X.unbindTexture()},this.resetState=function(){nt=0,K=0,xt=null,X.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var te=i=>document.getElementById(i),Xr=new w,J1=new w,_0=new Be,rh=class{constructor(t,e,n){this.settings=t,this.input=e,this.audio=n,this.game=null,this.admin=null,this.messages=[],this.damageFlash=0,this.adminReturn="main",this.el={hud:te("hud"),shield:te("bar-shield"),hull:te("bar-hull"),boost:te("bar-boost"),heat:te("bar-heat"),heatLabel:te("heat-label"),speed:te("speed"),throttle:te("bar-throttle"),missiles:te("missiles"),missileCount:te("missile-count"),score:te("score"),lives:te("lives"),cruisers:te("cruisers-left"),fightersCount:te("fighters-count"),status:te("status"),msgs:te("messages"),target:te("target-box"),targetName:te("target-name"),targetDist:te("target-dist"),targetHp:te("target-hp"),lead:te("lead-pip"),arrow:te("target-arrow"),lock:te("lock-indicator"),damage:te("damage-flash"),radar:te("radar"),mainMenu:te("main-menu"),pauseMenu:te("pause-menu"),endMenu:te("end-menu"),adminPanel:te("admin-panel"),endTitle:te("end-title"),endStats:te("end-stats"),padStatus:te("pad-status-menu"),crosshair:te("crosshair"),targetInfo:te("target-info"),squadCount:te("squad-count"),squadOrder:te("squad-order"),stationHp:te("station-hp"),brackets:te("brackets"),holoShield:te("holo-shield"),holoHull:te("holo-hull"),holoSpeed:te("holo-speed"),holoWeapons:te("holo-weapons-state"),holoFoils:te("holo-foils-state"),holoReticle:document.querySelector("#holo-svg .reticle")},this.bracketPool=[],this.radarCtx=this.el.radar.getContext("2d");for(let s=0;s<Lt.missile.max;s++){let r=document.createElement("div");r.className="missile-icon",this.el.missiles.appendChild(r)}this.missileIcons=[...this.el.missiles.children],te("btn-start").onclick=()=>this.startGame(),te("btn-admin-main").onclick=()=>this.openAdmin("main"),te("btn-resume").onclick=()=>this.resume(),te("btn-admin-pause").onclick=()=>this.openAdmin("pause"),te("btn-quit").onclick=()=>this.toMainMenu(),te("btn-restart").onclick=()=>this.startGame(),te("btn-end-menu").onclick=()=>this.toMainMenu()}bindingHint(t){let e=this.settings.keys[t],n=[];return e&&e[0]&&n.push(xo(e[0])),this.input.gamepadConnected&&this.settings.pad[t]&&n.push(_o(this.settings.pad[t])),n.join(" / ")||"\u2014"}show(t,e){t.classList.toggle("hidden",!e)}startGame(){this.audio.init(),this.show(this.el.mainMenu,!1),this.show(this.el.pauseMenu,!1),this.show(this.el.endMenu,!1),this.show(this.el.adminPanel,!1),this.show(this.el.hud,!0),this.clearMessages(),this.game.newGame()}showPause(){this.game.state="paused",this.audio.setEngine(!1,0,!1),this.show(this.el.pauseMenu,!0)}resume(){this.audio.init(),this.show(this.el.pauseMenu,!1),this.show(this.el.adminPanel,!1),this.game.state="playing"}toMainMenu(){this.show(this.el.pauseMenu,!1),this.show(this.el.endMenu,!1),this.show(this.el.adminPanel,!1),this.show(this.el.hud,!1),this.show(this.el.mainMenu,!0),this.audio.setEngine(!1,0,!1),this.game.state="menu",this.game.buildWorld(),this.game.player.mesh.visible=!1,this.clearMessages()}showEnd(t,e){this.show(this.el.hud,!1),this.show(this.el.endMenu,!0),this.el.endTitle.textContent=t?"SIEG! Alle Zerst\xF6rer vernichtet":e.endReason==="station"?"MISSION GESCHEITERT \u2013 Station verloren":"MISSION GESCHEITERT",this.el.endTitle.className=t?"good":"alert";let n=e.kills;this.el.endStats.innerHTML=`Punkte: <b>${e.player.score}</b><br>Zerst\xF6rer: ${n.cruisers} \xB7 J\xE4ger: ${n.fighters} \xB7 Gesch\xFCtzt\xFCrme: ${n.turrets} \xB7 Teilsysteme: ${n.subsystems}<br>Absch\xFCsse der Staffel: ${n.squad} \xB7 Fl\xFCgelm\xE4nner \xFCbrig: ${e.wingmen.filter(s=>s.alive).length} / ${Lt.wingman.count}<br>`+(e.station?`Station: ${Math.max(0,Math.round(100*e.station.hp/e.station.maxHp))} %<br>`:"")+`Einsatzzeit: ${Math.floor(e.time/60)}:${String(Math.floor(e.time%60)).padStart(2,"0")}`}openAdmin(t){this.adminReturn=t,this.audio.init(),this.show(this.el.mainMenu,!1),this.show(this.el.pauseMenu,!1),this.admin.open(),this.show(this.el.adminPanel,!0)}closeAdmin(){this.admin.close(),this.show(this.el.adminPanel,!1),this.adminReturn==="pause"?this.show(this.el.pauseMenu,!0):this.show(this.el.mainMenu,!0)}adminOpen(){return!this.el.adminPanel.classList.contains("hidden")}updateMenus(){let t=this.game;if(this.adminOpen()){this.admin.tick();return}t.state==="menu"?(this.el.padStatus.textContent=this.input.gamepadConnected?"\u{1F3AE} Gamepad verbunden \u2013 Start/Feuer-Taste zum Starten":"Kein Gamepad erkannt (Taste am Gamepad dr\xFCcken, um es zu aktivieren)",(this.input.pressed("pause")||this.input.pressed("fireMissile"))&&this.startGame()):(t.state==="victory"||t.state==="gameover")&&(this.input.pressed("fireMissile")&&this.startGame(),this.input.pressed("pause")&&this.toMainMenu())}message(t,e=2.5,n="",s=null){if(s){let o=this.messages.find(a=>a.key===s);if(o){o.t=e;return}}let r=document.createElement("div");for(r.className="msg "+n,r.textContent=t,this.el.msgs.appendChild(r),this.messages.push({div:r,t:e,key:s});this.messages.length>5;)this.messages.shift().div.remove()}clearMessages(){for(let t of this.messages)t.div.remove();this.messages=[]}flashDamage(){this.damageFlash=.5}update(t,e){let n=t.player,s=Lt.player,r=this.el;for(let h=this.messages.length-1;h>=0;h--){let f=this.messages[h];f.t-=e,f.div.style.opacity=Math.min(1,f.t*2),f.t<=0&&(f.div.remove(),this.messages.splice(h,1))}this.damageFlash=Math.max(0,this.damageFlash-e),r.damage.style.opacity=this.damageFlash,r.shield.style.width=100*Math.max(0,n.shield)/s.shieldMax+"%",r.hull.style.width=100*Math.max(0,n.hull)/s.hullMax+"%",r.hull.classList.toggle("critical",n.hull<30),r.boost.style.width=100*n.boost/s.boostMax+"%",r.heat.style.width=n.heat+"%",r.heat.classList.toggle("overheat",n.overheated),r.heatLabel.textContent=n.overheated?"LASER \xDCBERHITZT":"LASER-HITZE",r.speed.textContent=Math.round(n.speed),r.throttle.style.width=n.throttle*100+"%",r.missileCount.textContent=n.missiles+" / "+Lt.missile.max,this.missileIcons.forEach((h,f)=>h.classList.toggle("empty",f>=n.missiles)),r.score.textContent=n.score,r.lives.textContent="\u25B2".repeat(Math.max(0,n.lives));let o=t.cruisers.filter(h=>h.alive).length;r.cruisers.textContent=o+" / "+t.cruisers.length,r.fightersCount.textContent=t.fighters.length;let a=t.wingmen.filter(h=>h.alive);r.squadCount.textContent=a.length+" / "+Lt.wingman.count;let l={free:"FREI",attack:"ANGRIFF",cover:"DECKUNG",defend:"STATION"};if(r.squadOrder.textContent=a.length&&l[a[0].order]||"",t.station){let h=Math.max(0,Math.round(100*t.station.hp/t.station.maxHp));r.stationHp.textContent=h+" %",r.stationHp.style.color=h<30?"#ff6a50":h<60?"#ffd040":"#7fffb0"}let c="",u="";t.playerInOwnHangar&&n.alive?(c="HANGAR \xB7 TR\xC4GER BASTION \u2013 Raketen & Rumpf werden aufgef\xFCllt",u="good"):t.enemyHangar?(c="FEINDLICHER HANGAR \xB7 NUR RAKETEN \u2013 Reaktor zerst\xF6ren!",u="alert"):n.missiles===0&&(c="RAKETEN LEER \u2013 zur\xFCck zum Hangar des Tr\xE4gers",u="warn"),r.status.textContent=c,r.status.className=u,r.crosshair.classList.toggle("blocked",!!t.enemyHangar),document.getElementById("hud").classList.toggle("cockpit",t.cameraMode==="cockpit"),this.updateTarget(t),this.updateBrackets(t),this.drawRadar(t),t.cameraMode==="cockpit"&&this.updateHolo(t)}project(t,e){Xr.copy(t).project(e);let n=J1.copy(t).applyMatrix4(e.matrixWorldInverse).z>0;return{x:(Xr.x*.5+.5)*window.innerWidth,y:(-Xr.y*.5+.5)*window.innerHeight,ndcX:Xr.x,ndcY:Xr.y,behind:n}}updateTarget(t){let e=this.el,n=t.player,s=n.target;if(this.show(this.el.targetInfo,!!(n.alive&&s&&s.alive)),!n.alive||!s||!s.alive){this.show(e.target,!1),this.show(e.lead,!1),this.show(e.arrow,!1),this.show(e.lock,!1);return}let r=t.camera,o=s.getWorldPos(new w),a=o.distanceTo(n.pos),l=this.project(o,r);if(!l.behind&&Math.abs(l.ndcX)<.95&&Math.abs(l.ndcY)<.95){this.show(e.target,!0),this.show(e.arrow,!1);let f=Math.max(34,Math.min(220,s.radius*2*window.innerHeight/(a*Math.tan(r.fov*Math.PI/360)*2)*1.6));e.target.style.transform=`translate(${l.x-f/2}px, ${l.y-f/2}px)`,e.target.style.width=e.target.style.height=f+"px"}else{this.show(e.target,!1),this.show(e.arrow,!0);let f=l.ndcX,d=l.ndcY;l.behind&&(f=-f,d=-d);let p=Math.atan2(d,f),_=window.innerWidth*.42,g=window.innerHeight*.4,m=window.innerWidth/2+Math.cos(p)*_,x=window.innerHeight/2-Math.sin(p)*g;e.arrow.style.transform=`translate(${m-14}px, ${x-14}px) rotate(${-p}rad)`}e.targetName.textContent=s.name,e.targetDist.textContent=Math.round(a)+" m",e.targetHp.style.width=Math.max(0,100*s.hp/s.maxHp)+"%";let u=t.leadPoint(s);if(u&&s.vel&&a<1e3){let f=this.project(u,r);f.behind?this.show(e.lead,!1):(this.show(e.lead,!0),e.lead.style.transform=`translate(${f.x-7}px, ${f.y-7}px)`)}else this.show(e.lead,!1);let h=t.isLockable(s)||s.type==="reactor";this.show(e.lock,h&&n.missiles>0),e.target.classList.toggle("locked",h)}updateHolo(t){let e=t.player,n=Lt.player,s=this.el;s.holoShield.style.strokeDasharray=`${100*Math.max(0,e.shield)/n.shieldMax} 100`,s.holoHull.style.strokeDasharray=`${100*Math.max(0,e.hull)/n.hullMax} 100`,s.holoHull.classList.toggle("critical",e.hull<30),s.holoSpeed.textContent=Math.round(e.speed)+" m/s";let r=!!t.enemyHangar;s.holoWeapons.textContent=r?"[GESPERRT]":e.overheated?"[\xDCBERHITZT]":"[BEREIT]",s.holoWeapons.classList.toggle("hot",r||e.overheated);let o=e.mesh.userData.foil??1;s.holoFoils.textContent=o>.95?"ANGRIFFSSTELLUNG":o<.05?"REISESTELLUNG":"IN BEWEGUNG",s.holoReticle.classList.toggle("blocked",r)}updateBrackets(t){let e=t.camera,n=t.player,s=[];if(n.alive){for(let o of t.fighters)o.alive&&o!==n.target&&s.push([o,!1]);for(let o of t.wingmen)o.alive&&o.mode!=="docked"&&o.mode!=="launchWait"&&s.push([o,!0])}let r=0;for(let[o,a]of s){let l=o.pos.distanceTo(n.pos);if(l>2500)continue;let c=this.project(o.pos,e);if(c.behind||Math.abs(c.ndcX)>1||Math.abs(c.ndcY)>1)continue;let u=this.bracketPool[r];u||(u=document.createElement("div"),u.innerHTML='<span class="c tl"></span><span class="c tr"></span><span class="c bl"></span><span class="c br"></span><span class="tag"></span>',this.el.brackets.appendChild(u),this.bracketPool.push(u)),r++;let h=Math.max(18,Math.min(70,2600/Math.max(l,1)+14));u.className="bracket"+(a?" friend":""),u.style.display="block",u.style.width=u.style.height=h+"px",u.style.transform=`translate(${c.x-h/2}px, ${c.y-h/2}px)`,u.lastChild.textContent=a?o.name:""}for(let o=r;o<this.bracketPool.length;o++)this.bracketPool[o].style.display="none"}drawRadar(t){let e=this.radarCtx,n=this.el.radar.width,s=this.el.radar.height,r=n/2,o=s/2,a=n/2-4,l=4e3;e.clearRect(0,0,n,s),e.fillStyle="rgba(10,30,50,0.55)",e.beginPath(),e.arc(r,o,a,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(90,200,255,0.5)",e.lineWidth=1;for(let h of[1,.66,.33])e.beginPath(),e.arc(r,o,a*h,0,Math.PI*2),e.stroke();e.beginPath(),e.moveTo(r,o-a),e.lineTo(r,o+a),e.moveTo(r-a,o),e.lineTo(r+a,o),e.stroke();let c=t.player;_0.copy(c.quat).invert();let u=(h,f,d,p="dot",_=!1)=>{let g=Xr.subVectors(h,c.pos).applyQuaternion(_0),m=g.x/l,x=g.z/l,v=Math.hypot(m,x);v>1&&(m/=v,x/=v);let y=r+m*a,M=o+x*a;e.globalAlpha=g.y<-40?.5:1,e.fillStyle=f,p==="square"?e.fillRect(y-d,M-d,d*2,d*2):(e.beginPath(),e.arc(y,M,d,0,Math.PI*2),e.fill()),Math.abs(g.y)>40&&(e.strokeStyle=f,e.beginPath(),e.moveTo(y,M),e.lineTo(y,M+(g.y>0?-6:6)),e.stroke()),_&&(e.strokeStyle="#fff",e.beginPath(),e.arc(y,M,d+3,0,Math.PI*2),e.stroke()),e.globalAlpha=1};u(t.carrier.center,"#4ab0ff",6,"square"),t.station&&u(t.station.center,t.station.alive?"#7fd8ff":"#777",5,"square");for(let h of t.wingmen)h.alive&&h.mode!=="docked"&&u(h.pos,"#7fffb0",2.5);for(let h of t.cruisers)if(h.wreck&&u(h.center,"#777",5,"square"),!!h.alive){u(h.center,"#ff4030",6,"square",c.target===h);for(let f of h.turrets)f.alive&&c.target===f&&u(f.worldPos,"#ffa040",2.5,"dot",!0)}for(let h of t.fighters)h.alive&&u(h.pos,"#ff7070",2.5,"dot",c.target===h);for(let h of t.missiles)h.alive&&u(h.mesh.position,"#ffd070",1.5);e.fillStyle="#7fffb0",e.beginPath(),e.moveTo(r,o-6),e.lineTo(r-4,o+4),e.lineTo(r+4,o+4),e.closePath(),e.fill()}};var ks=i=>document.getElementById(i),oh=class{constructor(t,e,n,s){this.settings=t,this.input=e,this.audio=n,this.ui=s,this.activeBtn=null,this.tbody=ks("bind-table-body"),this.notice=ks("admin-notice"),this.padStatus=ks("pad-status"),ks("btn-admin-back").onclick=()=>{this.cancelCapture(),s.closeAdmin()},ks("btn-admin-reset").onclick=()=>{this.cancelCapture();let r=hd();for(let o of Object.keys(r))this.settings[o]=r[o];this.save(),this.render(),this.setNotice("Standardbelegung wiederhergestellt.")},this.bindSetting("opt-invert","invertPitch","checkbox"),this.bindSetting("opt-bloom","bloom","checkbox"),this.bindSetting("opt-sens","sensitivity","range"),this.bindSetting("opt-deadzone","deadzone","range"),this.bindSetting("opt-vol-master","volumeMaster","range"),this.bindSetting("opt-vol-sfx","volumeSfx","range"),this.bindSetting("opt-vol-music","volumeMusic","range"),this.render()}bindSetting(t,e,n){let s=ks(t),r=ks(t+"-val"),o=()=>{this.settings[e]=n==="checkbox"?s.checked:parseFloat(s.value),r&&(r.textContent=Math.round(this.settings[e]*100)+"%"),this.save()};s.addEventListener("input",o),s.addEventListener("change",o),this.syncers=this.syncers||[],this.syncers.push(()=>{n==="checkbox"?s.checked=!!this.settings[e]:s.value=this.settings[e],r&&(r.textContent=Math.round(this.settings[e]*100)+"%")})}save(){cd(this.settings),this.audio.applyVolumes()}setNotice(t){this.notice.textContent=t}open(){this.render(),this.setNotice("Klick auf eine Belegung und dr\xFCcke dann die gew\xFCnschte Taste bzw. Gamepad-Taste/-Achse. Rechtsklick l\xF6scht eine Belegung.")}close(){this.cancelCapture()}cancelCapture(){this.input.cancelCapture(),this.activeBtn&&this.activeBtn.classList.remove("capturing"),this.activeBtn=null,this.render()}render(){for(let t of this.syncers||[])t();this.tbody.innerHTML="";for(let t of er){let e=document.createElement("tr"),n=document.createElement("td");n.textContent=t.label,e.appendChild(n);for(let o=0;o<2;o++){let a=document.createElement("td"),l=document.createElement("button");l.className="bind",l.textContent=xo(this.settings.keys[t.id][o]),l.onclick=()=>this.captureKey(t,o,l),l.oncontextmenu=c=>{c.preventDefault(),this.settings.keys[t.id][o]=null,this.save(),this.render()},a.appendChild(l),e.appendChild(a)}let s=document.createElement("td"),r=document.createElement("button");r.className="bind pad",r.textContent=_o(this.settings.pad[t.id]),r.onclick=()=>this.capturePad(t,r),r.oncontextmenu=o=>{o.preventDefault(),this.settings.pad[t.id]=null,this.save(),this.render()},s.appendChild(r),e.appendChild(s),this.tbody.appendChild(e)}}beginCapture(t){return this.activeBtn===t?(this.cancelCapture(),!1):(this.activeBtn&&this.cancelCapture(),this.activeBtn=t,t.classList.add("capturing"),!0)}captureKey(t,e,n){this.beginCapture(n)&&(n.textContent="Taste dr\xFCcken\u2026",this.input.startCapture("key",s=>{this.activeBtn=null;let r=null;for(let o of er){let a=this.settings.keys[o.id];for(let l=0;l<2;l++)a[l]===s&&!(o.id===t.id&&l===e)&&(a[l]=null,r=o.label)}this.settings.keys[t.id][e]=s,this.save(),this.render(),this.setNotice(`\u201E${t.label}\u201C \u2192 ${xo(s)}`+(r?` (von \u201E${r}\u201C entfernt)`:""))}))}capturePad(t,e){if(!this.input.getPad()){this.setNotice("Kein Gamepad erkannt. Gamepad verbinden und eine Taste darauf dr\xFCcken.");return}this.beginCapture(e)&&(e.textContent="Gamepad-Taste/Achse\u2026",this.input.startCapture("pad",n=>{this.activeBtn=null;let s=null;for(let r of er){let o=this.settings.pad[r.id];r.id!==t.id&&o&&o.type===n.type&&o.index===n.index&&(o.type==="button"||o.sign===n.sign)&&(this.settings.pad[r.id]=null,s=r.label)}this.settings.pad[t.id]=n,this.save(),this.render(),this.setNotice(`\u201E${t.label}\u201C \u2192 ${_o(n)}`+(s?` (von \u201E${s}\u201C entfernt)`:""))}))}tick(){let t=this.input.getPad();this.padStatus.textContent=t?`\u{1F3AE} Verbunden: ${t.id}`:"Kein Gamepad verbunden \u2013 Gamepad anschlie\xDFen und eine Taste dr\xFCcken."}};var qr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ln=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},K1=new Us(-1,1,1,-1,0,1),mf=class extends le{constructor(){super(),this.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Wt([0,2,0,0,2,0],2))}},Q1=new mf,fs=class{constructor(t){this._mesh=new St(Q1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,K1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Yr=class extends Ln{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ze?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Gi.clone(t.uniforms),this.material=new ze({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new fs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Pa=class extends Ln{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ah=class extends Ln{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var lh=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new dt);this._width=n.width,this._height=n.height,e=new Xe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:rn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Yr(qr),this.copyPass.material.blending=Oi,this.timer=new ha}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Pa!==void 0&&(o instanceof Pa?n=!0:o instanceof ah&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new dt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ch=class extends Ln{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Qt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var y0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Qt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Zr=class i extends Ln{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new dt(t.x,t.y):new dt(256,256),this.clearColor=new Qt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Xe(r,o,{type:rn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new Xe(r,o,{type:rn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let f=new Xe(r,o,{type:rn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=y0;this.highPassUniforms=Gi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ze({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new dt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Gi.clone(qr.uniforms),this.blendMaterial=new ze({uniforms:this.copyUniforms,vertexShader:qr.vertexShader,fragmentShader:qr.fragmentShader,premultipliedAlpha:!0,blending:We,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Qt,this._oldClearAlpha=1,this._basic=new Le,this._fsQuad=new fs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new dt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new ze({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new dt(.5,.5)},direction:{value:new dt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new ze({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Zr.BlurDirectionX=new dt(1,0);Zr.BlurDirectionY=new dt(0,1);var La={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var hh=class extends Ln{constructor(){super(),this.isOutputPass=!0,this.uniforms=Gi.clone(La.uniforms),this.material=new Ur({name:La.name,uniforms:this.uniforms,vertexShader:La.vertexShader,fragmentShader:La.fragmentShader}),this._fsQuad=new fs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},pe.getTransfer(this._outputColorSpace)===ve&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===da?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===pa?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ma?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Os?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===_a?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ga&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var uh=class extends ws{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new _e;t.deleteAttribute("uv");let e=new qt({side:qe}),n=new qt,s=new ni(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new St(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new qo(t,n,6),a=new Ce;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new St(t,$r(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new St(t,$r(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new St(t,$r(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new St(t,$r(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new St(t,$r(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new St(t,$r(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function $r(i){return new sa({color:0,emissive:16777215,emissiveIntensity:i})}function vn(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new sn(s);return r.wrapS=r.wrapT=ei,n&&(r.colorSpace=Re),r.anisotropy=8,r}function en(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function gf(i,t,e,n,s,r,o,a={}){let{c:l,e:c,b:u,ro:h}=i,f=a.frame||"#6a707a";l.fillStyle=f,l.fillRect(t-1,e-1,n+2,s+2);let d=l.createLinearGradient(t,e,t+n*.4,e+s);d.addColorStop(0,"#5d7088"),d.addColorStop(.35,"#18232f"),d.addColorStop(1,"#0b1118"),l.fillStyle=d,l.fillRect(t,e,n,s);let p=a.mullions||(n>=9?Math.floor(n/6):0);l.fillStyle=f;for(let _=1;_<=p;_++)l.fillRect(t+Math.round(n*_/(p+1)),e,1,s);if(a.transom&&s>=8&&l.fillRect(t,e+Math.round(s*.38),n,1),u&&(u.fillStyle="#c8c8c8",u.fillRect(t-1,e-1,n+2,s+2),u.fillStyle="#3a3a3a",u.fillRect(t,e,n,s)),h&&(h.fillStyle="#1c1c1c",h.fillRect(t,e,n,s)),r&&c){let _=o()<.72,g=.45+o()*.55,m=_?[255,196,120]:[165,205,255],x=c.createLinearGradient(t,e,t,e+s),v=y=>`rgb(${Math.floor(m[0]*g*y)},${Math.floor(m[1]*g*y)},${Math.floor(m[2]*g*y)})`;x.addColorStop(0,v(.55)),x.addColorStop(1,v(1)),c.fillStyle=x,c.fillRect(t,e,n,s),c.fillStyle="#000";for(let y=1;y<=p;y++)c.fillRect(t+Math.round(n*y/(p+1)),e,1,s);a.transom&&s>=8&&c.fillRect(t,e+Math.round(s*.38),n,1),o()<.12&&c.fillRect(t+Math.floor(o()*(n-2)),e+Math.floor(s*.35),2,s-Math.floor(s*.35))}}var fh={};function M0(i="grey"){if(fh[i])return fh[i];let t=1024,e=i==="white",n=en(e?21:7),s=()=>{let g=document.createElement("canvas");return g.width=g.height=t,g},r=s(),o=s(),a=s(),l=s(),c={c:r.getContext("2d"),e:o.getContext("2d"),b:a.getContext("2d"),ro:l.getContext("2d")},{c:u,e:h,b:f,ro:d}=c;u.fillStyle=e?"#e4e6e9":"#bcbfc4",u.fillRect(0,0,t,t),h.fillStyle="#000",h.fillRect(0,0,t,t),f.fillStyle="#808080",f.fillRect(0,0,t,t),d.fillStyle="#909090",d.fillRect(0,0,t,t);let p=[32,64,64,96,128,192];for(let g=0;g<700;g++){let m=p[Math.floor(n()*p.length)],x=p[Math.floor(n()*4)]/(n()<.5?1:2),v=Math.floor(n()*(t/32))*32,y=Math.floor(n()*(t/32))*32,M=e?218+Math.floor(n()*26):176+Math.floor(n()*40);u.fillStyle=`rgb(${M},${M+1},${M+3})`,u.fillRect(v,y,m,x);let E=118+Math.floor(n()*20);f.fillStyle=`rgb(${E},${E},${E})`,f.fillRect(v,y,m,x);let S=110+Math.floor(n()*70);d.fillStyle=`rgb(${S},${S},${S})`,d.fillRect(v,y,m,x)}u.strokeStyle=e?"rgba(110,116,126,0.55)":"rgba(40,42,48,0.6)",f.strokeStyle="#3a3a3a",u.lineWidth=f.lineWidth=1;for(let g=0;g<360;g++){let m=Math.floor(n()*(t/32))*32+.5,x=Math.floor(n()*(t/32))*32+.5,v=p[Math.floor(n()*p.length)],y=p[Math.floor(n()*4)]/2;u.strokeRect(m,x,v,y),f.strokeRect(m,x,v,y)}for(let g=0;g<=t;g+=128)for(let m of[u,f])m.beginPath(),m.moveTo(g+.5,0),m.lineTo(g+.5,t),m.moveTo(0,g+.5),m.lineTo(t,g+.5),m.stroke();u.fillStyle=e?"rgba(120,126,136,0.6)":"rgba(60,62,68,0.7)",f.fillStyle="#b0b0b0";for(let g=0;g<40;g++){let m=Math.floor(n()*(t/32))*32+3,x=Math.floor(n()*t);for(let v=x;v<Math.min(t,x+120);v+=6)u.fillRect(v,m,1,1),f.fillRect(v,m,1,1)}for(let g=0;g<120;g++){let m=6+Math.floor(n()*26),x=4+Math.floor(n()*10),v=Math.floor(n()*(t-m)),y=Math.floor(n()*(t-x));if(u.fillStyle=e?"rgba(150,156,166,0.8)":"rgba(70,72,80,0.85)",u.fillRect(v,y,m,x),f.fillStyle=n()<.5?"#606060":"#a0a0a0",f.fillRect(v,y,m,x),n()<.5){u.fillStyle="rgba(20,22,26,0.6)",f.fillStyle="#505050";for(let M=y+1;M<y+x-1;M+=2)u.fillRect(v+1,M,m-2,1),f.fillRect(v+1,M,m-2,1)}}for(let g=0;g<9;g++){let m=48+g*112+Math.floor(n()*10),x=n()<.5,v=Math.floor(n()*60);for(;v<t-20;){let y=n()<.08,M=y?26:9,E=y?13:10,S=y?1+Math.floor(n()*3):4+Math.floor(n()*18),b=n()<.8;for(let D=0;D<S&&v+M<t-2;D++)gf(c,v,m,M,E,b&&n()<.82,n,{mullions:y?3:0,transom:y}),x&&gf(c,v,m+18,M,E,b&&n()<.75,n),v+=M+(y?4:6);v+=24+Math.floor(n()*140)}}let _=(g,m)=>{let x=new sn(g);return x.wrapS=x.wrapT=ei,m&&(x.colorSpace=Re),x.anisotropy=8,x};return fh[i]={map:_(r,!0),emissive:_(o,!0),bump:_(a,!1),rough:_(l,!1)},fh[i]}function dh(){return M0("grey").map}function ph(i,t=16769184,e=.8,n="grey"){let s=M0(n);return new qt({color:i,map:s.map,emissive:t,emissiveMap:s.emissive,emissiveIntensity:e,bumpMap:s.bump,bumpScale:1.2,roughnessMap:s.rough,metalness:.45,roughness:.9})}function j1(i,t){let[e,n]=i,[s,r]=t,o=[],a=(l,c)=>{c[0]-l[0]>.01&&c[1]-l[1]>.01&&c[2]-l[2]>.01&&o.push([l,c])};return a([e[0],e[1],e[2]],[s[0],n[1],n[2]]),a([r[0],e[1],e[2]],[n[0],n[1],n[2]]),a([s[0],e[1],e[2]],[r[0],s[1],n[2]]),a([s[0],r[1],e[2]],[r[0],n[1],n[2]]),a([s[0],s[1],e[2]],[r[0],r[1],s[2]]),a([s[0],s[1],r[2]],[r[0],r[1],n[2]]),o}function Na(i,t=1){return new Le({color:i,transparent:!0,opacity:t,blending:We,depthWrite:!1})}var Da=null;function Qr(){if(Da)return Da;let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,0.6)"),e.addColorStop(.6,"rgba(255,255,255,0.12)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Da=new sn(i),Da.colorSpace=Re,Da}function $e(i,t){let e=new ss(new Ui({map:Qr(),color:i,blending:We,depthWrite:!1,transparent:!0}));return e.scale.set(t,t,t),e}var Gs=new w,Vs=new w,Kr=new w,Jr=new w,xf=new w;function Ua(i,t){let e=i.attributes.position,n=new Float32Array(e.count*2);for(let s=0;s<e.count;s+=3){Gs.fromBufferAttribute(e,s),Vs.fromBufferAttribute(e,s+1),Kr.fromBufferAttribute(e,s+2),Jr.subVectors(Kr,Vs).cross(xf.subVectors(Gs,Vs));let r=Math.abs(Jr.x),o=Math.abs(Jr.y),a=Math.abs(Jr.z);for(let l=0;l<3;l++){let c=l===0?Gs:l===1?Vs:Kr,u,h;o>=r&&o>=a?(u=c.x,h=c.z):r>=a?(u=c.z,h=c.y):(u=c.x,h=c.y),n[(s+l)*2]=u/t,n[(s+l)*2+1]=h/t}}i.setAttribute("uv",new Ee(n,2))}function ds(i,{capStart:t=!0,capEnd:e=!0,unit:n=0}={}){let s=[],r=i.map(h=>{let f=0,d=0;for(let p of h.pts)f+=p[0],d+=p[1];return new w(f/h.pts.length,d/h.pts.length,h.z)}),o=(h,f,d,p)=>{Gs.set(...h),Vs.set(...f),Kr.set(...d),Jr.subVectors(Vs,Gs).cross(xf.subVectors(Kr,Gs));let _=xf.copy(Gs).add(Vs).add(Kr).multiplyScalar(1/3).sub(p);Jr.dot(_)<0?s.push(...h,...d,...f):s.push(...h,...f,...d)},a=(h,f)=>{let d=i[h],p=d.pts[(f+d.pts.length)%d.pts.length];return[p[0],p[1],d.z]};for(let h=0;h<i.length-1;h++){let f=i[h].pts.length,d=r[h].clone().lerp(r[h+1],.5);for(let p=0;p<f;p++){let _=a(h,p),g=a(h,p+1),m=a(h+1,p+1),x=a(h+1,p),v=(_[2]+m[2])/2,y=i[h+1].z===i[h].z?.5:(v-i[h].z)/(i[h+1].z-i[h].z),M=r[h].clone().lerp(r[h+1],y);o(_,g,m,M),o(_,m,x,M)}}let l=(h,f)=>{let d=i[h].pts.length,p=r[h],_=p.clone().addScaledVector(new w(0,0,1),-f*10);for(let g=0;g<d;g++)o([p.x,p.y,p.z],a(h,g),a(h,g+1),_)},c=Math.sign(i[i.length-1].z-i[0].z)||1;t&&l(0,-c),e&&l(i.length-1,c);let u=new le;return u.setAttribute("position",new Wt(s,3)),u.computeVertexNormals(),n&&Ua(u,n),u}function mh(i,t,e,n=.3,s=0,r=0){let o=i*(1-n),a=t-(t-e)*n*.5,l=e+(t-e)*n*.5;return[[s+o,r+t],[s+i,r+a],[s+i,r+l],[s+o,r+e],[s-o,r+e],[s-i,r+l],[s-i,r+a],[s-o,r+t]]}var tM=48;function Ws(i,t){let e=-Math.PI/2+t*Math.PI*2,n=Math.cos(e),s=Math.sin(e),r=2/i.n,o=(i.top+i.bot)/2,a=(i.top-i.bot)/2;return[Math.sign(n)*Math.abs(n)**r*i.hw,o+Math.sign(s)*Math.abs(s)**r*a]}function oi(i,t){if(t<=i[0].z)return i[0];for(let e=0;e<i.length-1;e++){let n=i[e],s=i[e+1];if(t<=s.z){let r=(t-n.z)/(s.z-n.z),o=a=>n[a]+(s[a]-n[a])*r;return{z:t,hw:o("hw"),top:o("top"),bot:o("bot"),n:o("n")}}}return i[i.length-1]}function jr(i,t){let e=(i.top+i.bot)/2,n=(i.top-i.bot)/2,s=Math.min(1,Math.abs((t-e)/n));return i.hw*Math.pow(1-Math.pow(s,i.n),1/i.n)}function ai(i,{capStart:t=!0,capEnd:e=!0,vUnit:n=100}={}){let s=[],r=[],o=[],a=tM;for(let h of i)for(let f=0;f<=a;f++){let[d,p]=Ws(h,f/a);s.push(d,p,h.z),r.push(f/a,h.z/n)}let l=a+1;for(let h=0;h<i.length-1;h++)for(let f=0;f<a;f++){let d=h*l+f,p=d+1,_=d+l,g=_+1;o.push(d,p,_,p,g,_)}let c=(h,f)=>{let d=i[h],p=s.length/3;s.push(0,(d.top+d.bot)/2,d.z),r.push(.5,.5);for(let _=0;_<=a;_++){let[g,m]=Ws(d,_/a);s.push(g,m,d.z),r.push(g/200+.5,m/200+.5)}for(let _=0;_<a;_++)f?o.push(p,p+2+_,p+1+_):o.push(p,p+1+_,p+2+_)};t&&c(0,!0),e&&c(i.length-1,!1);let u=new le;return u.setAttribute("position",new Wt(s,3)),u.setAttribute("uv",new Wt(r,2)),u.setIndex(o),u.computeVertexNormals(),u}function gh(i,t,e,n=null){let s=i[0].z,r=i[i.length-1].z;for(let o=s;o<r-.01;o+=t){let a=Math.min(r,o+t),l=oi(i,o),c=oi(i,a),u={hw:Math.min(l.hw,c.hw),top:Math.min(l.top,c.top),bot:Math.max(l.bot,c.bot),n:Math.min(l.n,c.n)},h=(u.top+u.bot)/2,f=(u.top-u.bot)/2;for(let d of[.25,.55,.92]){let p=f*d,_=jr(u,h+p)*.97,g=[[-_,h-p,o],[_,h+p,a]];if(n){let m=[n[0].map((x,v)=>Math.max(x,g[0][v])),n[1].map((x,v)=>Math.min(x,g[1][v]))];if(m[1][0]-m[0][0]>0&&m[1][1]-m[0][1]>0)for(let[x,v]of j1(g,m))e(x,v);else e(g[0],g[1])}else e(g[0],g[1])}}}function S0(i,t,{pw:e=64,ph:n=48,frame:s="#6a707a",litProb:r=.85,seed:o=3,tint:a=null}={}){let l=i*e,c=t*n,u=en(o),h=()=>{let m=document.createElement("canvas");return m.width=l,m.height=c,m},f=h(),d=h(),p={c:f.getContext("2d"),e:d.getContext("2d")};p.c.fillStyle=s,p.c.fillRect(0,0,l,c),p.e.fillStyle="#000",p.e.fillRect(0,0,l,c);let _=Math.max(3,Math.round(e*.08));for(let m=0;m<t;m++)for(let x=0;x<i;x++)gf(p,x*e+_,m*n+_,e-2*_,n-2*_,u()<r,u,{frame:s,mullions:1,transom:!0});a&&(p.e.globalCompositeOperation="multiply",p.e.fillStyle=a,p.e.fillRect(0,0,l,c));let g=m=>{let x=new sn(m);return x.colorSpace=Re,x.anisotropy=8,x};return{map:g(f),emissive:g(d)}}function b0(){let i=new me,t=new qt({color:4865088,metalness:.8,roughness:.4}),e=new St(new oe(4,5,3,10),t);e.position.y=1.5,i.add(e);let n=new me;n.position.y=4.5;let s=new St(new Ie(3.2,12,8,0,Math.PI*2,0,Math.PI/2),t);n.add(s);let r=new me;r.position.y=1.2;let o=new qt({color:2236450,metalness:.9,roughness:.3});for(let l of[-1.1,1.1]){let c=new St(new oe(.4,.5,7,6),o);c.rotation.x=Math.PI/2,c.position.set(l,0,-3.5),r.add(c)}let a=new St(new Ie(.7,8,6),new qt({color:2228224,emissive:16719888,emissiveIntensity:2}));return a.position.set(0,.8,-1.5),n.add(a),n.add(r),i.add(n),i.userData.head=n,i.userData.barrels=r,i}function E0(){let i=new me,t=new St(new oe(.18,.18,1.6,6),new qt({color:14540253,metalness:.5,roughness:.4}));t.rotation.x=Math.PI/2,i.add(t);let e=new St(new mi(.18,.5,6),new qt({color:16734746,emissive:4198400}));e.rotation.x=-Math.PI/2,e.position.z=-1.05,i.add(e);let n=$e(16755268,2.4);return n.position.z=1.1,i.add(n),i}var Si=new w(0,.85,-.45);function eM(){let i=en(42),t=256,e=512,n=()=>{let h=document.createElement("canvas");return h.width=t,h.height=e,h},s=n(),r=n(),o=s.getContext("2d"),a=r.getContext("2d");o.fillStyle="#2a2e34",o.fillRect(0,0,t,e),a.fillStyle="#000",a.fillRect(0,0,t,e),o.strokeStyle="#15181c";for(let h=0;h<e;h+=64)o.strokeRect(4.5,h+4.5,t-9,56);let l=["#ff5030","#40ff80","#ffd040","#40c0ff","#ffffff"];for(let h=12;h<e-12;h+=64)for(let f=0;f<10;f++){let d=14+f%5*46,p=h+(f<5?6:30);if(o.fillStyle="#4a5058",o.fillRect(d,p,30,16),o.fillStyle="#111",o.fillRect(d+3,p+3,24,10),i()<.6){let _=l[Math.floor(i()*l.length)];a.fillStyle=_,a.fillRect(d+4,p+4,22,8),o.fillStyle=_,o.fillRect(d+4,p+4,22,8)}}let c=new sn(s),u=new sn(r);return c.colorSpace=u.colorSpace=Re,{map:c,emissive:u}}function T0(){let i=new me,t=Math.tan(yi.degToRad(37)),e=t*16/9,n=(X,ut,Y)=>new w(Si.x+(X-.5)*2*e*Y,Si.y+(.5-ut)*2*t*Y,Si.z-Y),s=vn(64,512,(X,ut,Y)=>{X.fillStyle="#808080",X.fillRect(0,0,ut,Y);for(let bt=0;bt<Y;bt+=8)bt%256>64||(X.fillStyle="#9a9a9a",X.fillRect(0,bt,ut,4),X.fillStyle="#5a5a5a",X.fillRect(0,bt+4,ut,2));X.fillStyle="#5a5a5a",X.fillRect(ut/2-2,0,4,Y)},!1),r=new qt({color:6975608,metalness:.45,roughness:.58,bumpMap:s,bumpScale:.6}),o=new qt({color:3949129,metalness:.45,roughness:.6,bumpMap:s,bumpScale:.5}),a=new qt({color:4870232,metalness:.6,roughness:.55,map:dh(),side:De}),l=new qt({color:2303788,metalness:.5,roughness:.55,side:De}),c=new qt({color:2764597,metalness:.6,roughness:.45}),u=eM(),h=new qt({color:16777215,map:u.map,emissive:16777215,emissiveMap:u.emissive,emissiveIntensity:1.3,metalness:.3,roughness:.6,side:De}),f=X=>new qt({color:1118481,emissive:X,emissiveIntensity:2.2}),d=[f(16724e3),f(16748576),f(3211120),f(16764992)],p=new qt({color:5722185,metalness:.1,roughness:.8}),_=new qt({color:3025447,metalness:.15,roughness:.75}),g=new qt({color:5722943,metalness:.05,roughness:.95}),m=(X,ut,Y=ut*.8,bt=r,R=48)=>{let T=new gi(X.map(([Mt,Ct,Xt])=>n(Mt,Ct,Xt))),W=[[-1,-.6],[-.7,-1],[.7,-1],[1,-.6],[1,.6],[.7,1],[-.7,1],[-1,.6]],ft=[],at=[],_t=[],wt=T.getLength(),lt=new w,ot=new w,mt=new w,U=new w;for(let Mt=0;Mt<=R;Mt++){let Ct=Mt/R;T.getPointAt(Ct,U),T.getTangentAt(Ct,lt),ot.subVectors(U,Si).normalize(),mt.crossVectors(lt,ot).normalize(),ot.crossVectors(mt,lt).normalize();for(let Xt=0;Xt<=W.length;Xt++){let[ie,Et]=W[Xt%W.length];ft.push(U.x+mt.x*ie*ut+ot.x*Et*Y,U.y+mt.y*ie*ut+ot.y*Et*Y,U.z+mt.z*ie*ut+ot.z*Et*Y),at.push(Xt/W.length,Ct*wt*.9)}}let ht=W.length+1;for(let Mt=0;Mt<R;Mt++)for(let Ct=0;Ct<W.length;Ct++){let Xt=Mt*ht+Ct,ie=Xt+1,Et=Xt+ht,Kt=Et+1;_t.push(Xt,Et,ie,ie,Et,Kt)}let st=new le;st.setAttribute("position",new Wt(ft,3)),st.setAttribute("uv",new Wt(at,2)),st.setIndex(_t),st.computeVertexNormals();let Pt=new St(st,new qt().copy(bt));return Pt.material.side=De,i.add(Pt),Pt};m([[.232,.7,.76],[.24,.52,.78],[.27,.38,.8],[.31,.3,.82],[.4,.245,.85],[.5,.232,.86],[.6,.245,.85],[.69,.3,.82],[.73,.38,.8],[.76,.52,.78],[.768,.7,.76]],.03,.035),m([[.355,.67,.84],[.357,.45,.86],[.38,.35,.88],[.44,.305,.9],[.5,.298,.9],[.56,.305,.9],[.62,.35,.88],[.643,.45,.86],[.645,.67,.84]],.014,.016,o);for(let X of[-1,1]){let ut=Y=>X<0?Y:1-Y;m([[ut(.31),.305,.82],[ut(.24),.16,.8],[ut(.14),0,.74],[ut(.02),-.2,.64],[ut(-.05),-.5,.5]],.038,.04),m([[ut(.232),.7,.74],[ut(.16),.72,.66],[ut(.08),.76,.56],[ut(0),.8,.46],[ut(-.15),.88,.34]],.03,.03,o)}m([[.02,-.2,.64],[.25,-.12,.74],[.5,-.1,.76],[.75,-.12,.74],[.98,-.2,.64]],.03,.035,o);let x=new qt({color:10467536,metalness:1,roughness:.05,transparent:!0,opacity:.07,depthWrite:!1,side:De}),v=new St(new Ie(.9,32,16,Math.PI*.12,Math.PI*1.76,0,Math.PI*.62),x);v.position.copy(Si),v.renderOrder=5,i.add(v);let y=(X,ut)=>{let Y=X.map(([at,_t,wt])=>n(at,_t,wt)),bt=Y.reduce((at,_t)=>at.add(_t),new w).multiplyScalar(1/Y.length),R=[];for(let at=0;at<Y.length;at++){let _t=Y[at],wt=Y[(at+1)%Y.length];R.push(bt.x,bt.y,bt.z,_t.x,_t.y,_t.z,wt.x,wt.y,wt.z)}let T=new le;T.setAttribute("position",new Wt(R,3));let W=[];for(let at=0;at<R.length;at+=3)W.push(R[at]*4,R[at+1]*4);T.setAttribute("uv",new Wt(W,2)),T.computeVertexNormals();let ft=new St(T,ut);return i.add(ft),ft},M=(X,ut,Y,bt,R,T,W)=>{let ft=new St(new _e(bt,R,T),W);return ft.position.copy(n(X,ut,Y)),ft.lookAt(Si),i.add(ft),ft},E=new qt({color:1974822,metalness:.4,roughness:.7,map:dh(),side:De}),S=(X,ut)=>{let Y=new St(new _e(ut[0]-X[0],ut[1]-X[1],ut[2]-X[2]),E);Y.position.set((X[0]+ut[0])/2,(X[1]+ut[1])/2,(X[2]+ut[2])/2),i.add(Y)};S([-.56,.3,-1.12],[.56,.33,.48]),S([-.58,.3,-1.12],[-.55,.62,.48]),S([.55,.3,-1.12],[.58,.62,.48]),S([-.58,.3,-1.14],[.58,.6,-1.11]),S([-.58,.3,.46],[.58,1.1,.49]),i.userData.clipBox={min:new w(-.55,.33,-1.11),max:new w(.55,3,.46)};let b=.58;y([[.3,.668,b],[.7,.668,b],[.745,.73,b-.02],[.75,.86,b-.03],[.25,.86,b-.03],[.255,.73,b-.02]],a),y([[.25,.86,b-.03],[.75,.86,b-.03],[.75,1.1,.5],[.25,1.1,.5]],l);let D=M(.5,.95,.52,.09,.14,.04,a);D.rotateX(-.5);let P=new St(new In(.075,.11),h);P.position.z=.021,D.add(P);let F=M(.5,.676,b-.04,.27,.022,.08,l);for(let X=0;X<7;X++){let ut=new St(new _e(.014,.008,.006),d[[0,1,0,3,0,1,0][X]]);ut.position.set(-.045+X*.015,0,.041),F.add(ut)}for(let X of[.36,.64]){let ut=M(X,.676,b-.03,.06,.014,.05,c);for(let Y=0;Y<4;Y++){let bt=new St(new _e(.05,.0015,.002),l);bt.position.set(0,-.004+Y*.003,.026),ut.add(bt)}}let H=[],$=(X,ut,Y,bt,R,T,W)=>{let ft=new me;ft.position.copy(n(X,ut,b-.02)),ft.lookAt(Si),ft.rotateY(W),i.add(ft);let at=new St(new _e(Y+.03,bt+.03,.02),c);ft.add(at);let _t=document.createElement("canvas");_t.width=R,_t.height=T;let wt=new sn(_t);wt.colorSpace=Re;let lt=new St(new In(Y,bt),new Le({map:wt,toneMapped:!1}));lt.position.z=.0105,ft.add(lt);for(let ot of[-1,1])for(let mt=0;mt<4;mt++){let U=new St(new _e(.007,.007,.004),mt<2?d[2]:d[ot<0?0:2]);U.position.set(ot*(Y/2+.009),bt/2-.012-mt*.013,.011),ft.add(U)}for(let ot=0;ot<5;ot++){let mt=new St(new _e(.012,.006,.004),c);mt.position.set(-Y/2+.02+ot*(Y-.04)/4,-bt/2-.009,.012),ft.add(mt)}return H.push({cv:_t,ctx:_t.getContext("2d"),tex:wt}),ft};$(.392,.752,.11,.075,256,176,.25),$(.5,.758,.125,.09,256,184,0),$(.608,.752,.11,.075,256,176,-.25);let N=M(.5,.835,b-.03,.05,.012,.01,c),q=new St(new In(.044,.008),d[2]);q.position.z=.0055,N.add(q);for(let X of[.455,.545]){let ut=M(X,.835,b-.035,.016,.016,.012,c);ut.geometry=new oe(.009,.01,.012,14).rotateX(Math.PI/2)}for(let X of[.3,.7]){let ut=M(X,.76,b-.03,.05,.08,.006,h)}for(let X of[-1,1]){let ut=R=>X<0?R:1-R;y([[ut(.255),.73,b-.02],[ut(.25),.86,b-.03],[ut(.2),.98,.42],[ut(.05),1.05,.3],[ut(0),.9,.32],[ut(.12),.78,.46]],a),M(ut(.225),.86,.47,.07,.05,.005,h).rotateX(-.6);let bt=X<0?[0,2,3,1]:[2,0,3,0];for(let R=0;R<4;R++)M(ut(.2+R%2*.035),.92+Math.floor(R/2)*.035,.4,.016,.012,.008,d[bt[R]]).rotateX(-.6)}let nt=new me;nt.position.copy(n(.16,.95,.36)),nt.lookAt(Si),i.add(nt);let K=new St(new oe(.032,.036,.012,24),o);K.rotation.x=Math.PI/2,nt.add(K);let xt=new St(new ke(.028,24),new qt({color:1052688,emissive:16777215,emissiveIntensity:.8,emissiveMap:nM()}));xt.position.z=.007,nt.add(xt);let B=new St(new _e(.0025,.024,.001),d[1]);B.geometry.translate(0,.01,0),B.position.z=.008,nt.add(B);let J=new qt({color:10122592,metalness:0,roughness:.85}),it=1.2,vt=new me;vt.position.copy(n(.335,.97,.42)),i.add(vt);let Ut=new St(new _e(.07,.03,.14),o);vt.add(Ut);let Q=new St(new _e(.012,.004,.11),l);Q.position.y=.016,vt.add(Q);let At=new me;vt.add(At);let Ot=new St(new oe(.008,.01,.05,8),r);Ot.position.y=.025,At.add(Ot);let Vt=new St(new _n(.02,.06,4,12),_);Vt.position.y=.09,At.add(Vt);let yt=new St(new oe(.024,.022,.016,16),d[0]);yt.position.y=.135,At.add(yt);let It=v0(p,_,g,J);It.scale.set(-it,it,it),It.position.y=.088,It.rotation.y=-.25,At.add(It);let he=new me;he.position.copy(n(.68,1.02,.46)),i.add(he);let Nt=new St(new oe(.025,.045,.05,12),_);he.add(Nt);let Rt=new me;he.add(Rt);let re=new St(new oe(.009,.011,.1,8),r);re.position.y=.05,Rt.add(re);let C=new St(new _n(.019,.075,4,12),o);C.position.y=.13,Rt.add(C);let O=new St(new _n(.024,.024,4,12),o);O.rotation.x=Math.PI/2,O.position.set(0,.19,-.01),Rt.add(O);for(let[X,ut,Y,bt]of[[-.012,.207,-.026,0],[.012,.207,-.022,1],[0,.214,.004,1]]){let R=new St(new oe(.0065,.0065,.008,10),bt===0?d[0]:c);R.position.set(X,ut,Y),Rt.add(R)}let L=new St(new _e(.012,.02,.012),d[0]);L.position.set(0,.165,-.026),Rt.add(L);let V=v0(p,_,g,J);V.scale.setScalar(it),V.position.y=.125,V.rotation.y=.2,Rt.add(V);let z=new qt({color:4078639,metalness:0,roughness:.95});for(let X of[.405,.595]){let ut=n(X,.99,.56),Y=new w(ut.x*.8,ut.y-.08,Si.z+.02),bt=new w().subVectors(ut,Y),R=bt.length(),T=new St(new _n(.068,R,6,14),z);T.quaternion.setFromUnitVectors(new w(0,1,0),bt.normalize()),T.position.copy(Y).addScaledVector(bt,R*.5),i.add(T)}let ct=new ni(10471679,.6,2.2,1.5);ct.position.set(0,1,-.2),i.userData.light=ct;let et="#5fe8ff",Tt="#1f6a7a",G=(X,ut,Y,bt)=>{let R=X.createRadialGradient(ut/2,Y/2,10,ut/2,Y/2,ut*.7);R.addColorStop(0,"#062a30"),R.addColorStop(1,"#021014"),X.fillStyle=R,X.fillRect(0,0,ut,Y),X.strokeStyle=Tt,X.lineWidth=2,X.strokeRect(3,3,ut-6,Y-6),X.lineWidth=1,X.fillStyle=et,X.font="bold 12px monospace",X.fillText(bt,9,17)},Z=(X,ut,Y,bt,R,T,W)=>{X.fillStyle=et,X.font="bold 12px monospace",X.fillText(R,ut,Y-3),X.fillText(String(Math.round(T*100)).padStart(3," ")+"%",ut+bt-36,Y-3),X.strokeStyle=Tt,X.strokeRect(ut+.5,Y+.5,bt,9),X.fillStyle=W,X.fillRect(ut+2,Y+2,Math.max(0,(bt-3)*Math.min(1,T)),6)},I=(X,ut,Y,bt)=>{X.strokeStyle=Tt;for(let R of[1,.66,.33])X.beginPath(),X.arc(ut,Y,bt*R,0,Math.PI*2),X.stroke();X.beginPath(),X.moveTo(ut-bt,Y),X.lineTo(ut+bt,Y),X.moveTo(ut,Y-bt),X.lineTo(ut,Y+bt),X.stroke()},gt=new Be,pt=new w,zt=new w;return i.userData.update=(X,ut)=>{let Y=H[0].ctx;G(Y,256,176,"ZIEL"),I(Y,128,88,60),gt.copy(ut.quat).invert();let bt=ut.target;if(bt&&bt.alive){pt.copy(bt.getWorldPos(zt)).sub(ut.pos);let mt=pt.length();pt.applyQuaternion(gt).normalize();let U=Math.acos(yi.clamp(-pt.z,-1,1))/Math.PI,ht=Math.hypot(pt.x,pt.y)||1,st=128+pt.x/ht*U*60,Pt=88-pt.y/ht*U*60;Y.strokeStyle="#ff5040",Y.lineWidth=2,Y.strokeRect(st-7,Pt-7,14,14),Y.lineWidth=1,Y.fillStyle="#ff8060",Y.font="bold 12px monospace",Y.fillText(bt.name.slice(0,26),9,166),Y.fillText(Math.round(mt)+" m",190,17),Y.strokeStyle="#7f3f30",Y.strokeRect(150.5,158.5,96,7),Y.fillStyle="#ff6040",Y.fillRect(152,160,93*Math.max(0,bt.hp/bt.maxHp),4)}else Y.fillStyle=Tt,Y.font="bold 12px monospace",Y.fillText("KEIN ZIEL",9,166);H[0].tex.needsUpdate=!0,Y=H[1].ctx,G(Y,256,184,"RADAR");let R=128,T=96,W=66,ft=4500,at=Y.createRadialGradient(R,T,5,R,T,W);at.addColorStop(0,"rgba(60,220,255,0.25)"),at.addColorStop(1,"rgba(60,220,255,0.05)"),Y.fillStyle=at,Y.beginPath(),Y.arc(R,T,W,0,Math.PI*2),Y.fill(),Y.strokeStyle="#2fb8d0",Y.beginPath(),Y.arc(R,T,W,0,Math.PI*2),Y.stroke(),Y.strokeStyle="rgba(80,210,240,0.45)";for(let mt of[.35,.7])Y.beginPath(),Y.ellipse(R,T,W,W*mt,0,0,Math.PI*2),Y.stroke(),Y.beginPath(),Y.ellipse(R,T,W*mt,W,0,0,Math.PI*2),Y.stroke();Y.beginPath(),Y.moveTo(R-W,T),Y.lineTo(R+W,T),Y.moveTo(R,T-W),Y.lineTo(R,T+W),Y.stroke();let _t=(mt,U,ht)=>{pt.subVectors(mt,ut.pos).applyQuaternion(gt);let st=pt.x/ft,Pt=pt.z/ft,Mt=Math.hypot(st,Pt);Mt>1&&(st/=Mt,Pt/=Mt),Y.fillStyle=U,Y.fillRect(R+st*W-ht/2,T+Pt*W*.7-ht/2-pt.y/ft*W*.3,ht,ht)};_t(X.carrier.center,"#4ab0ff",6),X.station&&_t(X.station.center,"#9fe8ff",6);for(let mt of X.cruisers)mt.alive&&_t(mt.center,"#ff4030",7);for(let mt of X.fighters)mt.alive&&_t(mt.pos,"#ff7060",3);for(let mt of X.wingmen)mt.alive&&_t(mt.pos,"#7fffb0",3);Y.fillStyle="#ffffff",Y.fillRect(R-2,T-2,4,4);let wt=ut.atmoAlt??0;Y.fillStyle=wt<0?"#ff5040":wt<1900?"#ffc040":et,Y.font="bold 12px monospace",Y.fillText("ATM "+(wt<0?"EINTRITT":"+"+Math.round(wt)+" m"),140,17),Y.fillStyle=et,Y.fillText("TEMPO "+Math.round(ut.speed)+" m/s",9,178),H[1].tex.needsUpdate=!0,Y=H[2].ctx,G(Y,256,176,"SYSTEME"),Z(Y,10,36,236,"SCHILD",ut.shield/100,"#4ab0ff"),Z(Y,10,64,236,"RUMPF",ut.hull/100,ut.hull<30?"#ff4030":"#5ae08a"),Z(Y,10,92,236,"BOOST",ut.boost/100,"#ffc040"),Z(Y,10,120,236,"SCHUB",ut.throttle,"#7fe8c0"),Y.strokeStyle="#6aff9a",Y.strokeRect(10+236*.35,119,236*.3,12),Y.font="bold 12px monospace",Y.fillStyle=ut.overheated?"#ff5040":et,Y.fillText(ut.overheated?"LASER \xDCBERHITZT":"LASER "+Math.round(ut.heat)+"\xB0",10,152);for(let mt=0;mt<10;mt++)Y.fillStyle=mt<ut.missiles?"#ffb040":"#1f3a40",Y.fillRect(130+mt*11,142,8,12);let lt=X.wingmen.filter(mt=>mt.alive).length;Y.fillStyle="#7fffb0",Y.fillText("STAFFEL "+lt+"/4",10,170),H[2].tex.needsUpdate=!0,At.rotation.x=-.35+ut.throttle*.7;let ot=ut.input||{pitch:0,roll:0,yaw:0};Rt.rotation.x=yi.clamp(-ot.pitch,-1,1)*.25,Rt.rotation.z=yi.clamp(-ot.roll-ot.yaw*.5,-1,1)*.25,B.rotation.z=2.2-ut.speed/175*4.4},i.userData.eye=Si.clone(),i.userData.fov=74,i}function nM(){return vn(128,128,(i,t)=>{i.fillStyle="#000",i.fillRect(0,0,t,t),i.strokeStyle="#ffb060",i.lineWidth=3;for(let e=0;e<=10;e++){let n=Math.PI*.75+e/10*Math.PI*1.5;i.beginPath(),i.moveTo(64+Math.cos(n)*48,64+Math.sin(n)*48),i.lineTo(64+Math.cos(n)*58,64+Math.sin(n)*58),i.stroke()}i.fillStyle="#ff6030",i.font="bold 16px monospace",i.fillText("2000",44,98)})}function v0(i,t,e,n){let s=new me,r=new St(new Ie(1,16,12),i);r.scale.set(.026,.043,.03),r.position.set(.026,-.004,.02),s.add(r);let o=new St(new _e(.012,.06,.036),t);o.position.set(.045,-.002,.024),o.rotation.y=-.6,s.add(o);for(let d=0;d<4;d++){let p=.03-d*.02,_=.03-(d===3?.002:0),g=new St(new yn(_,.0105,8,16,Math.PI*1.05),d%2?i:t);g.rotation.set(Math.PI/2,0,0),g.rotation.order="YXZ",g.rotation.y=Math.PI*.95,g.position.y=p,s.add(g);let m=new St(new Ie(.0118,10,8),t);m.position.set(.026,p,-.016),s.add(m);let x=new St(new Ie(.0098,10,8),n);x.position.set(_*Math.cos(-Math.PI*.95),p,_*Math.sin(-Math.PI*.95)),s.add(x)}let a=new St(new _n(.011,.035,4,10),i);a.position.set(-.004,.055,.016),a.rotation.set(.5,0,1),s.add(a);let l=new w(.35,-.5,1).normalize(),c=new w(0,1,0),u=new w(.024,-.035,.04),h=new St(new oe(.036,.034,.06,14),t);h.quaternion.setFromUnitVectors(c,l),h.position.copy(u).addScaledVector(l,.035),s.add(h);let f=new St(new _n(.043,.28,6,14),e);return f.quaternion.setFromUnitVectors(c,l),f.position.copy(u).addScaledVector(l,.21),s.add(f),s}function Ue(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new le;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0,d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=w0(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][f]);let p=w0(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function w0(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new Ee(o,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let f=0,d=u.count;f<d;f++)for(let p=0;p<e;p++){let _=u.getComponent(f,p);a.setComponent(f+h,p,_)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}function Vi(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function Wi(i,t=!0){let e=new sn(i);return e.wrapS=e.wrapT=ei,t&&(e.colorSpace=Re),e.anisotropy=8,e}function ps(i,t=6){let e=i.map(([r,o,a,l,c])=>({z:r,hw:o,top:a,bot:l,n:c})),n=[],s=(r,o,a,l,c)=>.5*(2*o+(-r+a)*c+(2*r-5*o+4*a-l)*c*c+(-r+3*o-3*a+l)*c*c*c);for(let r=0;r<e.length-1;r++){let o=e[Math.max(0,r-1)],a=e[r],l=e[r+1],c=e[Math.min(e.length-1,r+2)],u=Math.max(1,Math.ceil((l.z-a.z)/t));for(let h=0;h<u;h++){let f=h/u,d={z:a.z+(l.z-a.z)*f};for(let p of["hw","top","bot","n"])d[p]=s(o[p],a[p],l[p],c[p],f);d.hw=Math.max(.5,d.hw),d.n=Math.max(2,d.n),d.top-d.bot<1&&(d.top=d.bot+1),n.push(d)}}return n.push({...e[e.length-1]}),n}function A0(i,t,e,n=0){let s=i.attributes.position,r=i.attributes.uv;for(let o=0;o<s.count;o++)r.setXY(o,s.getZ(o)/t,(s.getY(o)-n)/e);return r.needsUpdate=!0,i}function iM(){let e=en(21),n=Vi(1024,1024),s=Vi(1024,1024),r=n.getContext("2d"),o=s.getContext("2d");r.fillStyle="#e3e5e8",r.fillRect(0,0,1024,1024),o.fillStyle="#808080",o.fillRect(0,0,1024,1024);let a=128,l=512;for(let c=0;c<1024/a;c++){let u=c%2*l*.5;for(let h=-1;h<1024/l+1;h++){let f=c*a,d=h*l+u,p=229+Math.floor(e()*8)-(e()<.06?6:0);if(r.fillStyle=`rgb(${p},${p+2},${p+4})`,r.fillRect(f,d,a,l),e()<.45){let _=d+Math.floor(l*(.3+e()*.4)),g=p-3+Math.floor(e()*6);r.fillStyle=`rgb(${g},${g+2},${g+4})`,r.fillRect(f,_,a,d+l-_);for(let m of[r,o])m.fillStyle=m===r?"rgba(96,104,116,0.3)":"#505050",m.fillRect(f,_,a,2)}for(let _ of[r,o])_.fillStyle=_===r?"rgba(84,92,104,0.5)":"#3c3c3c",_.fillRect(f,d,a,2),_.fillRect(f,d,2,l);if(r.fillStyle="rgba(255,255,255,0.5)",r.fillRect(f+2,d+2,a-2,1),e()<.35){let _=f+14+Math.floor(e()*(a-50)),g=d+20+Math.floor(e()*(l-60)),m=14+Math.floor(e()*22),x=8+Math.floor(e()*18);r.strokeStyle="rgba(90,98,110,0.55)",r.lineWidth=1.5,r.strokeRect(_,g,m,x),o.strokeStyle="#555",o.strokeRect(_,g,m,x)}if(e()<.12){r.fillStyle="rgba(70,76,86,0.7)";let _=f+10+Math.floor(e()*(a-30)),g=d+10+Math.floor(e()*(l-30));for(let m=0;m<3;m++)r.fillRect(_+m*6,g,4,10)}}}for(let c=0;c<90;c++)r.fillStyle=`rgba(120,126,136,${.02+e()*.03})`,r.beginPath(),r.arc(e()*1024,e()*1024,6+e()*40,0,Math.PI*2),r.fill();return{map:Wi(n),bump:Wi(s,!1)}}function sM(){let e=en(7),n=Vi(1024,512),s=Vi(1024,512),r=Vi(1024,512),o=n.getContext("2d"),a=s.getContext("2d"),l=r.getContext("2d");o.fillStyle="#232a33",o.fillRect(0,0,1024,512),a.fillStyle="#000",a.fillRect(0,0,1024,512),l.fillStyle="#606060",l.fillRect(0,0,1024,512);let c=64;for(let u=0;u<512;u+=c){o.fillStyle="#3b444f",o.fillRect(0,u,1024,8),l.fillStyle="#a0a0a0",l.fillRect(0,u,1024,8);let h=4;for(;h<1008;){let f=4+Math.floor(e()*14),d=e()<.78;for(let p=0;p<f&&h<1008;p++){let _=d&&e()<.8;if(o.fillStyle=_?"#cfd6dc":"#2e3742",o.fillRect(h,u+22,12,26),l.fillStyle="#404040",l.fillRect(h,u+22,12,26),_){let g=e()<.55,m=.55+e()*.45,x=g?[255,214,150]:[190,220,255];a.fillStyle=`rgb(${Math.floor(x[0]*m)},${Math.floor(x[1]*m)},${Math.floor(x[2]*m)})`,a.fillRect(h,u+22,12,26),o.fillStyle=`rgb(${x[0]},${x[1]},${x[2]})`,o.fillRect(h+1,u+23,10,24)}h+=18}h+=10+Math.floor(e()*30)}}for(let u=0;u<1024;u+=256)o.fillStyle="#151a20",o.fillRect(u,0,22,512),o.fillStyle="#4a535e",o.fillRect(u+22,0,3,512),a.fillStyle="#000",a.fillRect(u,0,25,512);for(let u=0;u<10;u++){let h=Math.floor(e()*1024),f=Math.floor(e()*512/c)*c+10;o.fillStyle="#5a636e",o.fillRect(h,f,30+e()*50,50),a.fillStyle="#000",a.fillRect(h,f,80,50)}return{map:Wi(n),emissive:Wi(s),bump:Wi(r,!1)}}function rM(){let e=en(13),n=Vi(512,512),s=Vi(512,512),r=n.getContext("2d"),o=s.getContext("2d"),a=c=>Math.round((1-(c-20)/48)*512);r.fillStyle="#d9dde1",r.fillRect(0,0,512,512);let l=(c,u,h,f,d)=>{let p=r.createLinearGradient(0,f,0,h);if(p.addColorStop(0,"#d8e8ee"),p.addColorStop(.5,"#a9c6d0"),p.addColorStop(1,"#7d9ca8"),r.fillStyle=p,r.fillRect(c,f,u-c,h-f),!d){r.fillStyle="#e8eef0",r.fillRect(c,f,u-c,(h-f)*.18);for(let g=c+8;g<u-4;g+=22)r.fillStyle="#ffffff",r.fillRect(g,f+(h-f)*.08,12,3)}let _=(h-f)*(d?.35:.4);for(let g=0;g<(d?14:10);g++){let m=c+e()*(u-c),x=h-e()*_*.7,v=(d?8:6)+e()*(d?14:8),y=90+Math.floor(e()*70);r.fillStyle=`rgb(${40+Math.floor(e()*30)},${y},${40+Math.floor(e()*25)})`,r.beginPath(),r.arc(m,x-v*.5,v,0,Math.PI*2),r.fill(),r.fillStyle="rgba(160,220,120,0.35)",r.beginPath(),r.arc(m-v*.3,x-v*.8,v*.45,0,Math.PI*2),r.fill()}r.fillStyle="#41623a",r.fillRect(c,h-6,u-c,6),r.save(),r.beginPath(),r.rect(c,f,u-c,h-f),r.clip(),r.strokeStyle="rgba(255,255,255,0.35)",r.lineWidth=10;for(let g=0;g<2;g++){let m=c+e()*(u-c);r.beginPath(),r.moveTo(m,f),r.lineTo(m+90,h),r.stroke()}r.restore()};return l(10,250,a(25.5),a(37.5),!1),l(262,502,a(25.5),a(37.5),!1),l(14,498,a(42),a(68),!0),o.fillStyle="#000",o.fillRect(0,0,512,512),o.globalAlpha=.55,o.drawImage(n,0,0),o.globalAlpha=1,o.fillStyle="#000",o.fillRect(0,0,14,512),o.fillRect(250,a(37.5),12,a(25.5)-a(37.5)),o.fillRect(498,0,14,512),o.fillRect(0,a(42),512,a(37.5)-a(42)),{map:Wi(n),emissive:Wi(s)}}function oM(){let e=en(9),n=Vi(512,512),s=Vi(512,512),r=n.getContext("2d"),o=s.getContext("2d");r.fillStyle="#1e252e",r.fillRect(0,0,512,512),o.fillStyle="#000",o.fillRect(0,0,512,512);for(let a=0;a<40;a++){let l=34+Math.floor(e()*20);r.fillStyle=`rgb(${l},${l+6},${l+14})`,r.fillRect(e()*512,e()*512,20+e()*90,10+e()*60)}r.strokeStyle="#3a4552";for(let a=0;a<512;a+=64)r.strokeRect(a,0,64,512);for(let a=0;a<26;a++){let l=e()*512,c=e()*512,u=e()<.75;o.fillStyle=u?"#6ac8ff":"#ffd9a0",r.fillStyle=u?"#9fdcff":"#ffe6c0";let h=8+e()*26;o.fillRect(l,c,h,5),r.fillRect(l,c,h,5)}return{map:Wi(n),emissive:Wi(s)}}var aM=[[-252,48,46,22,3],[-228,60,60,26,4.4],[-180,67,70,28,5.6],[-100,70,76,30,5.8],[-56,70,80,34,5.8],[-16,70,85,52,5.8],[30,69,89,72,5.8],[80,67,90,76,5.8],[120,62,85,66,5.6],[156,52,72,48,5],[182,38,57,34,4],[200,20,43,28,2.6],[208,6,37,30,2.2]],lM=[[-252,55,28,-30,3.2],[-228,67,26,-31,4.6],[-180,74,20,-34,6.2],[-80,78,16,-36,6.6],[-50,78,22,-34,6.6],[-10,78,24,-26,6.6],[100,77,25,-22,6.6],[148,68,22,-22,6],[185,52,17,-22,4.6],[212,30,11,-16,3],[226,10,5,-8,2.4]],cM=[[-252,50,-24,-56,3],[-228,61,-24,-60,4],[-180,64,-24,-60,4.8],[-132,64,-24,-58,4.8],[-104,48,-24,-50,4],[-66,46,-26,-50,4],[-34,62,-34,-56,4.6],[0,65,-36,-60,4.8],[70,64,-37,-61,4.8],[130,59,-38,-59,4.6],[170,46,-37,-53,4],[198,29,-31,-44,2.6],[214,11,-26,-34,2.2]],hM=[[-250,46,30,-28,5],[-200,59,34,-32,6],[-60,61,36,-38,6],[0,61,36,-42,6],[130,58,34,-43,6],[172,44,28,-40,5],[205,26,20,-30,4],[222,8,10,-20,3]],uM=[[-84,22,34,24,4],[-60,61,52,22,5],[-10,63,80,22,5],[100,62,82,22,5],[140,54,64,22,5],[170,40,48,22,4],[186,16,34,24,3]],fM=[[-126,18,-38,-52,3],[-108,52,-36,-60,3.6],[-66,56,-36,-62,3.6],[-42,50,-38,-62,3.4],[-24,18,-42,-58,3]],dM=[[-132,18,-50,-60,2.6],[-110,56,-55,-69,3.6],[-66,60,-56,-71,3.6],[-40,52,-57,-69,3.4],[-18,16,-58,-64,2.6]],Dn={x:86,z:238,yUp:14,yLo:-76,k:1.1};function R0(){let i=new me,t=iM(),e=sM(),n=rM(),s=oM(),r=(G,Z,I)=>{let gt=G.clone();return gt.repeat.set(Z,I),gt},o=new qt({color:16777215,map:r(t.map,3,.8),bumpMap:r(t.bump,3,.8),bumpScale:.6,metalness:.12,roughness:.55}),a=new qt({color:15659250,map:t.map,bumpMap:t.bump,bumpScale:.5,metalness:.15,roughness:.5}),l=new qt({color:16777215,map:e.map,emissive:16777215,emissiveMap:e.emissive,emissiveIntensity:1.25,bumpMap:e.bump,bumpScale:.8,metalness:.4,roughness:.6}),c=new qt({color:16777215,map:n.map,emissive:16777215,emissiveMap:n.emissive,emissiveIntensity:.55,metalness:.35,roughness:.12}),u=new qt({color:16777215,map:r(s.map,3,2),emissive:16777215,emissiveMap:r(s.emissive,3,2),emissiveIntensity:1.2,metalness:.6,roughness:.4}),h=new qt({color:2501426,metalness:.7,roughness:.45}),f=new qt({color:9278621,map:t.map,metalness:.55,roughness:.45}),d=new qt({color:7568003,metalness:.75,roughness:.4}),p=new qt({color:9417924,metalness:.9,roughness:.06,emissive:2775658,emissiveIntensity:.6}),_=new Le({color:9427199}),g=new Le({color:16728128}),m=new Le({color:4259696}),x=new qt({color:8029070,metalness:.5,roughness:.6,map:dh()}),v=new Le({color:8377599}),y=new Map,M=(G,Z)=>{y.has(G)||y.set(G,[]);let I=Z.index?Z.toNonIndexed():Z;for(let gt of Object.keys(I.attributes))["position","normal","uv"].includes(gt)||I.deleteAttribute(gt);I.attributes.normal||I.computeVertexNormals(),y.get(G).push(I)},E=new Ce,S=(G,Z=[0,0,0],I=[0,0,0],gt=[1,1,1])=>(E.position.set(...Z),E.rotation.set(...I),E.scale.set(...gt),E.updateMatrix(),G.applyMatrix4(E.matrix)),b=(G,Z)=>{let I=new _e(Z[0]-G[0],Z[1]-G[1],Z[2]-G[2]);return S(I,[(G[0]+Z[0])/2,(G[1]+Z[1])/2,(G[2]+Z[2])/2])},D=(G,Z,I=2.2)=>{let gt=new w(...G),pt=new w(...Z),zt=new _e(I,I,gt.distanceTo(pt));return E.position.copy(gt).add(pt).multiplyScalar(.5),E.scale.set(1,1,1),E.lookAt(pt),E.updateMatrix(),zt.applyMatrix4(E.matrix)},P=[],F=(G,Z)=>P.push({min:new w(...G),max:new w(...Z)}),H=[[-35,-20,-266],[35,16,-110]],$=[[-35,-20,-400],[35,16,-110]],N=ps(aM),q=ps(lM),nt=ps(cM),K=ps(hM),xt=ps(uM),B=ps(fM),J=ps(dM);M(o,ai(N,{capStart:!1,vUnit:100})),M(o,ai(q,{capStart:!1,vUnit:100})),M(o,ai(nt,{capStart:!1,vUnit:100})),M(o,ai(J,{vUnit:100})),M(l,A0(ai(K,{capStart:!1}),64,32)),M(c,A0(ai(xt),44,48,20)),M(u,ai(B,{vUnit:100}));for(let G of[N,q,nt,K])gh(G,46,F,$);gh(J,56,F);let vt=ps([[-268,52,40,-47,2.8],[-264,60,47,-55,3],[-256,63,50,-58,3.2],[-244,62,50,-58,3.2]],3);M(o,ai(vt,{capStart:!1,capEnd:!1,vUnit:100})),gh(vt,12,F,$);let Ut=new En;for(let G=0;G<=64;G++){let[Z,I]=Ws(vt[0],G/64);G===0?Ut.moveTo(Z,I):Ut.lineTo(Z,I)}let Q=new os;Q.moveTo(-36,-21),Q.lineTo(36,-21),Q.lineTo(36,17),Q.lineTo(-36,17),Q.closePath(),Ut.holes.push(Q);let At=new Ls(Ut,4);At.rotateY(Math.PI),M(a,S(At,[0,0,-268])),M(f,b([-44,17,-269.5],[44,23,-266])),M(f,b([-44,-27,-269.5],[44,-21,-266])),M(f,b([-44,-21,-269.5],[-36,17,-266])),M(f,b([36,-21,-269.5],[44,17,-266]));for(let[G,Z]of[[[-37,16.5,-270.2],[37,18,-269]],[[-37,-22,-270.2],[37,-20.5,-269]],[[-37.5,-22,-270.2],[-36,18,-269]],[[36,-22,-270.2],[37.5,18,-269]]])M(v,b(G,Z));for(let G=0;G<5;G++)for(let Z of[-1,1])M(_,D([Z*(6+G*6),-31,-268.6],[Z*(10+G*6),-35,-268.6],1.2));M(x,b([-36,-21,-266],[36,-20,-110])),M(x,b([-36,16,-266],[36,17,-110])),M(x,b([-36,-21,-266],[-35,17,-110])),M(x,b([35,-21,-266],[36,17,-110])),M(x,b([-35,-20,-111],[35,16,-110]));for(let G=-250;G<=-122;G+=16)M(f,b([-35,-20,G],[-33.5,16,G+2])),M(f,b([33.5,-20,G],[35,16,G+2])),M(f,b([-35,14.5,G],[35,16,G+2])),M(v,b([-20,15.6,G+6],[20,15.9,G+8]));for(let G=-262;G<=-116;G+=8){for(let Z of[-28,28])M(_,b([Z-.8,-19.9,G-1.5],[Z+.8,-19.6,G+1.5]));M(_,b([-.4,-19.9,G-2.5],[.4,-19.7,G+2.5]))}for(let[G,Z]of[[[-18,-20,-111.2],[-16,8,-111]],[[16,-20,-111.2],[18,8,-111]],[[-18,6,-111.2],[18,8,-111]]])M(v,b(G,Z));let Ot=new ni(12573951,3,260,1.2);Ot.position.set(0,10,-185),i.add(Ot);let Vt=140,yt=oi(N,Vt).top;M(p,S(new Ie(16,32,12,0,Math.PI*2,0,Math.PI/2),[0,yt-3,Vt],[0,0,0],[1,.6,1.5])),M(a,S(new yn(16,1.6,8,40),[0,yt-2.6,Vt],[Math.PI/2,0,0],[1,1.5,1])),M(a,S(new Ie(20,28,10,0,Math.PI*2,0,Math.PI/2),[0,yt-6,Vt],[0,0,0],[1,.4,1.7]));for(let[G,Z,I]of[[-4,170,30],[3,176,42],[-1,183,24]]){let gt=oi(N,Z).top-1;M(f,S(new oe(.5,1.1,I,6),[G,gt+I/2,Z])),M(g,S(new Ie(1.1,8,6),[G,gt+I,Z]))}for(let G of[-1,1]){for(let Z=-200;Z<170;Z+=34)for(let I=0;I<3;I++){let gt=Z+I*4,pt=oi(q,gt),zt=pt.bot+(pt.top-pt.bot)*.12,X=jr(pt,zt)+.2;M(_,b([G*X-.4,zt-.5,gt],[G*X+.4,zt+.5,gt+2.4]))}for(let Z=-190;Z<150;Z+=46){let I=oi(N,Z),gt=I.bot+3,pt=jr(I,gt)+.2;M(_,b([G*pt-.4,gt-.4,Z],[G*pt+.4,gt+.4,Z+3]))}}let It=(G,Z)=>{let I=new En,gt=new os;for(let pt=0;pt<8;pt++){let zt=Math.PI/8+pt*Math.PI/4;pt===0?(I.moveTo(Math.cos(zt)*G,Math.sin(zt)*G),gt.moveTo(Math.cos(zt)*Z,Math.sin(zt)*Z)):(I.lineTo(Math.cos(zt)*G,Math.sin(zt)*G),gt.lineTo(Math.cos(zt)*Z,Math.sin(zt)*Z))}return I.closePath(),gt.closePath(),I.holes.push(gt),I},he=(G,Z,I,gt)=>{for(let pt of[-2.5,2.5]){let zt=new xi(It(gt,gt-3.2),{depth:2,bevelEnabled:!1});M(d,S(zt,[G,Z,I+pt-1]))}for(let pt=0;pt<8;pt++){let zt=Math.PI/8+pt*Math.PI/4,X=G+Math.cos(zt)*(gt-1.6),ut=Z+Math.sin(zt)*(gt-1.6);M(d,D([X,ut,I-3.5],[X,ut,I+3.5],1.6));let Y=Math.PI/8+(pt+1)*Math.PI/4;M(d,D([X,ut,I-2.5],[G+Math.cos(Y)*(gt-1.6),Z+Math.sin(Y)*(gt-1.6),I+2.5],.9))}},Nt={cy:-78,R:28,zs:[-68,-36]};for(let G of Nt.zs)he(0,Nt.cy,G,Nt.R);for(let G of[Math.PI/8+Math.PI,-Math.PI/8,Math.PI+Math.PI*3/8,-Math.PI*3/8]){let Z=Math.cos(G)*(Nt.R-1.6),I=Nt.cy+Math.sin(G)*(Nt.R-1.6);M(d,D([Z,I,Nt.zs[0]],[Z,I,Nt.zs[1]],1.8))}M(d,D([-Nt.R+3,Nt.cy-6,Nt.zs[0]],[Nt.R-3,Nt.cy+6,Nt.zs[1]],1.2)),F([-Nt.R,Nt.cy-Nt.R,Nt.zs[0]-4],[Nt.R,-58,Nt.zs[1]+4]);let Rt={cy:-86,R:35,zs:[62,90,118,146]};for(let G of Rt.zs)he(0,Rt.cy,G,Rt.R);for(let G=0;G<8;G++){let Z=Math.PI/8+G*Math.PI/4,I=Math.cos(Z)*(Rt.R-1.6),gt=Rt.cy+Math.sin(Z)*(Rt.R-1.6);M(d,D([I,gt,Rt.zs[0]],[I,gt,Rt.zs[3]],1.8))}for(let G=0;G<3;G++)for(let Z of[-1,1])M(d,D([Z*(Rt.R-2),Rt.cy-8,Rt.zs[G]],[Z*(Rt.R-2),Rt.cy+8,Rt.zs[G+1]],1.1));M(h,b([-22,-66,56],[22,-58,152]));for(let G=60;G<150;G+=9)M(f,b([-20,-69,G],[20,-64,G+4]));M(a,S(new _n(20,74,10,24),[0,Rt.cy-4,104],[Math.PI/2,0,0],[1.1,1,1])),M(_,b([-22.2,Rt.cy-5,70],[-21.8,Rt.cy-3,140])),M(_,b([21.8,Rt.cy-5,70],[22.2,Rt.cy-3,140])),M(a,S(new _n(15,20,8,20),[0,-64,40],[Math.PI/2,0,0],[1.4,1,1])),F([-Rt.R,Rt.cy-Rt.R,Rt.zs[0]-4],[Rt.R,-60,Rt.zs[3]+4]);let re=(G,Z)=>{let I=new gi(G.map(gt=>new w(...gt)));M(a,new Ds(I,32,Z,16));for(let gt=.1;gt<.9;gt+=.2){let pt=I.getPoint(gt);F([pt.x-Z*.7,pt.y-Z*.7,pt.z-Z*.7],[pt.x+Z*.7,pt.y+Z*.7,pt.z+Z*.7])}},C=[[22,-54],[25.5,-55],[28.5,-51],[30.5,-42],[31,-30],[30.5,-6],[29.5,12],[27,26],[22,38],[16,46],[12,52],[0,53]],O=()=>{let G=new Is(C.map(([Z,I])=>new dt(Z,I)),48);return G.rotateX(Math.PI/2),G},L=Dn.z,V=Dn.x,z=Dn.k;for(let G of[-1,1]){let Z=G*V;for(let zt of[{y:Dn.yUp,s:1},{y:Dn.yLo,s:-1}]){let X=(bt,R,T=[0,0,0],W=[0,0,0],ft=[1,1,1])=>{S(R,T,W,ft),M(bt,S(R,[Z,zt.y,L],[0,0,0],[z,z,z]))},ut=[1.12,.94,1];X(a,O(),[0,0,0],[0,0,0],ut),X(h,new oe(22,22,22,40,1,!0),[0,0,-45],[Math.PI/2,0,0],ut),X(h,new ke(22.2,40),[0,0,-35],[0,Math.PI,0],ut),X(h,new oe(6,9,5,24),[0,0,-37],[-Math.PI/2,0,0],ut),X(f,new yn(23.6,2,10,48),[0,0,-54.5],[0,0,0],ut),X(h,new oe(30.9,30.9,5,48,1,!0),[0,0,4],[Math.PI/2,0,0],ut),X(a,new Ie(14,20,12),[G*20,zt.s*12,4],[0,0,0],[.7,.7,2.7]),X(f,new oe(12,9,10,32,1,!0),[0,0,56],[Math.PI/2,0,0]),X(a,new mi(7,22,20),[0,0,64],[Math.PI/2,0,0]),X(_,new _e(5,3,6),[-G*2,-zt.s*27,-6]);let Y=new St(new ke(10*z,32),Na(11066623));Y.position.set(Z,zt.y,L+60.5*z),i.add(Y);for(let[bt,R,T]of[[120,92,5941503],[50,66,13626111]]){let W=$e(T,bt*z);W.position.set(Z,zt.y,L+R*z),i.add(W)}F([Z-32*z,zt.y-28*z,L-56*z],[Z+32*z,zt.y+28*z,L+52*z])}let I=Dn.yLo+24*z,gt=Dn.yUp-24*z,pt=(I+gt)/2;M(a,b([Z-8,I,L-4],[Z+8,gt,L+28])),M(f,b([Z-10,pt-6,L-2],[Z+10,pt+6,L+26])),M(h,b([Z-8.4,pt-11,L+4],[Z+8.4,pt-9,L+20])),F([Z-8,I,L-4],[Z+8,gt,L+28]),re([[G*38,34,110],[G*52,Dn.yUp+8,168],[G*(V-36),Dn.yUp+2,L-22],[G*(V-20),Dn.yUp,L+6]],13),re([[G*38,-42,110],[G*52,Dn.yLo+12,168],[G*(V-36),Dn.yLo+2,L-22],[G*(V-20),Dn.yLo,L+6]],13)}for(let[G,Z,I]of[[-30,-214,24],[-22,-206,18],[-36,-160,20],[30,-214,24],[22,-206,18],[36,-160,20]]){let gt=oi(nt,Z),pt=gt.bot+(gt.top-gt.bot)*.2;M(f,S(new oe(.8,1.2,I,6),[G,pt-I/2,Z])),M(f,S(new oe(1.6,1.6,2,8),[G,pt-I*.7,Z]))}M(g,S(new Ie(2,8,6),[-61,0,-250])),M(m,S(new Ie(2,8,6),[61,0,-250]));for(let[G,Z]of y){let I=Ue(Z,!1),gt=new St(I,G);i.add(gt)}i.userData.colliders=P,i.userData.hangar={min:new w(...H[0]),max:new w(...H[1])};let ct=()=>new w(0,0,-1),et=[[0,-8,-170],[-12,-8,-156],[12,-8,-156],[-24,-8,-142],[24,-8,-142]].map(G=>({pos:new w(...G),dir:ct()}));i.userData.spawns=et,i.userData.spawn={pos:et[0].pos.clone(),dir:ct()};let Tt=new Gn;return i.traverse(G=>{G.isMesh&&(G.geometry.computeBoundingBox(),Tt.union(G.geometry.boundingBox.clone().applyMatrix4(G.matrix)))}),i.userData.radius=Math.ceil(Math.max(Tt.min.length(),Tt.max.length())+4),i}var C0=-340,ms=200,Oa=260,D0=160,on=-36,Xi=46,io=-135,Mh=60,bi={min:[-38,on,-75],max:[38,-13,45]},to={min:[-20,-33,-128],max:[20,-22,-96]},no=-80,eo=i=>i>=no?-on:Xs(28,-on,yf((i-io)/(no-io),0,1)),yf=(i,t,e)=>Math.max(t,Math.min(e,i)),Xs=(i,t,e)=>i+(t-i)*e;function _f(i,t=!0){let e=0;return(i>-180||t&&i===-180)&&(e+=2.5),(i>5||t&&i===5)&&(e+=2.5),e}function Xn(i,t=_f(i)){let e=yf((i-C0)/(ms-C0),0,1),n=D0*e+t*Math.min(1,e*4),s=8*(.55+.45*e),r=s+32*e,o=s+40*e,a=Math.min(16,n*.12),l=1.4*Math.min(1,e*3),c=Math.min(5,n*.05),u=s*.22,h=0;i>-200&&i<110&&(h=i<io?(i+200)/65:i>Mh?(110-i)/50:1);let f=Xi*h,d=Math.min(-o,Xs(-o,-eo(i),h)),p=v=>-o+(o-s)*v/Math.max(n,1e-6),_,g;f>.5&&d<p(f)-.05?(_=Math.min(n*.97,(-o-d+1.25*f)/(1.25-(o-s)/Math.max(n,1e-6))),g=p(_)):(f=0,d=-o,_=0,g=-o,h=0);let m=n-a;return{z:i,s:e,hw:n,E:s,R:r,K:o,ins:a,st:l,d:c,lip:u,kw:f,yk:d,xj:_,yj:g,xi:m,yT:v=>r-(r-s)*v/Math.max(n,1e-6),V:p,keel:h}}function Mn(i,t,e=Xn(t)){let n=Math.min(Math.abs(i),e.hw);return n<=e.xi?e.R-(e.R-(e.yT(e.xi)+e.st))*n/Math.max(e.xi,1e-6):e.yT(n)}function Nn(i,t,e=Xn(t)){let n=Math.min(Math.abs(i),e.hw);return n<=e.kw?e.yk:n<=e.xj?e.kw===e.xj?e.yk:Xs(e.yk,e.yj,(n-e.kw)/(e.xj-e.kw)):e.V(n)}var N0=D0+5,xh=i=>ms+(Oa-ms)*(1-Math.min(1,Math.abs(i)/N0)),_h=null;function pM(){if(_h)return _h;let i=1024,t=en(41),e=[];for(let l=0;l<260;l++){let c=[64,96,128,128,192,256][Math.floor(t()*6)],u=[32,64,64,96,128][Math.floor(t()*5)];e.push([Math.floor(t()*16)*64,Math.floor(t()*32)*32,c,u,t(),t()])}let n=[];for(let l=0;l<260;l++)n.push([Math.floor(t()*i),Math.floor(t()*i),4+Math.floor(t()*18),3+Math.floor(t()*9),t(),t()]);let s=[];for(let l=0;l<420;l++)s.push([Math.floor(t()*64)*16,Math.floor(t()*64)*16,t()<.5,16+Math.floor(t()*8)*16]);let r=l=>(c,u,h)=>{c.fillStyle=l?"#808080":"#bfc3c8",c.fillRect(0,0,u,h);for(let[f,d,p,_,g,m]of e){if(l){let x=120+Math.floor(g*22);c.fillStyle=`rgb(${x},${x},${x})`}else{let x=158+Math.floor(g*58);c.fillStyle=`rgb(${x},${x+2},${x+5})`}c.fillRect(f,d,p,_),c.strokeStyle=l?"#3c3c3c":`rgba(44,48,56,${.6+m*.3})`,c.lineWidth=2,c.strokeRect(f+.5,d+.5,p,_)}c.strokeStyle=l?"#606060":"rgba(60,64,72,0.42)",c.lineWidth=1;for(let[f,d,p,_]of s)c.beginPath(),c.moveTo(f+.5,d+.5),p?c.lineTo(f+_+.5,d+.5):c.lineTo(f+.5,d+_+.5),c.stroke();c.strokeStyle=l?"#2e2e2e":"rgba(40,44,50,0.55)",c.lineWidth=2;for(let f=0;f<=i;f+=256)c.beginPath(),c.moveTo(f,0),c.lineTo(f,i),c.moveTo(0,f),c.lineTo(i,f),c.stroke();for(let[f,d,p,_,g,m]of n)if(l?c.fillStyle=g<.5?"#5a5a5a":"#b4b4b4":c.fillStyle=g<.5?"rgba(84,88,96,0.85)":"rgba(222,225,230,0.9)",c.fillRect(f,d,p,_),m<.35){c.fillStyle=l?"#404040":"rgba(30,32,36,0.6)";for(let x=d+1;x<d+_-1;x+=2)c.fillRect(f+1,x,p-2,1)}},o=vn(i,i,r(!1)),a=vn(i,i,r(!0),!1);return _h={map:o,bump:a},_h}var yh=null;function mM(){return yh||(yh=vn(256,256,(i,t)=>{let e=t/2,n=i.createRadialGradient(e,e,0,e,e,e);n.addColorStop(0,"#ffffff"),n.addColorStop(.25,"#d8f4ff"),n.addColorStop(.6,"#4fb4ff"),n.addColorStop(.85,"#1a5aa8"),n.addColorStop(1,"#061a38"),i.fillStyle=n,i.fillRect(0,0,t,t),i.strokeStyle="rgba(0,10,30,0.55)",i.lineWidth=3;for(let s=0;s<24;s++){let r=s/24*Math.PI*2;i.beginPath(),i.moveTo(e+Math.cos(r)*e*.32,e+Math.sin(r)*e*.32),i.lineTo(e+Math.cos(r)*e*.95,e+Math.sin(r)*e*.95),i.stroke()}for(let s of[.45,.7,.93])i.beginPath(),i.arc(e,e,e*s,0,Math.PI*2),i.stroke()}),yh)}var I0=new w,P0=new w,Fa=new w,Ba=class{constructor(t){this.units=t,this.data={}}tri(t,e,n,s,r){let o=this.data[t]||(this.data[t]=[]);I0.set(n[0]-e[0],n[1]-e[1],n[2]-e[2]),P0.set(s[0]-e[0],s[1]-e[1],s[2]-e[2]),Fa.crossVectors(I0,P0),!(Fa.lengthSq()<1e-10)&&(r&&Fa.x*r[0]+Fa.y*r[1]+Fa.z*r[2]<0?o.push(...e,...s,...n):o.push(...e,...n,...s))}quad(t,e,n,s,r,o){this.tri(t,e,n,s,o),this.tri(t,e,s,r,o)}box(t,e,n,s=""){let[r,o,a]=e,[l,c,u]=n;s.includes("px")||this.quad(t,[l,o,a],[l,c,a],[l,c,u],[l,o,u],[1,0,0]),s.includes("nx")||this.quad(t,[r,o,a],[r,c,a],[r,c,u],[r,o,u],[-1,0,0]),s.includes("py")||this.quad(t,[r,c,a],[l,c,a],[l,c,u],[r,c,u],[0,1,0]),s.includes("ny")||this.quad(t,[r,o,a],[l,o,a],[l,o,u],[r,o,u],[0,-1,0]),s.includes("pz")||this.quad(t,[r,o,u],[l,o,u],[l,c,u],[r,c,u],[0,0,1]),s.includes("nz")||this.quad(t,[r,o,a],[l,o,a],[l,c,a],[r,c,a],[0,0,-1])}prism(t,e,n,s,r,o=null){let a=0,l=0;for(let[u,h]of t)a+=u,l+=h;a/=t.length,l/=t.length;let c=t.length;for(let u=0;u<c;u++){let[h,f]=t[u],[d,p]=t[(u+1)%c],_=[(h+d)/2-a,0,(f+p)/2-l];s&&this.quad(s,[h,e,f],[d,e,p],[d,n,p],[h,n,f],_)}for(let u=1;u<c-1;u++){let h=t[0],f=t[u],d=t[u+1];r&&this.tri(r,[h[0],n,h[1]],[f[0],n,f[1]],[d[0],n,d[1]],[0,1,0]),o&&this.tri(o,[h[0],e,h[1]],[f[0],e,f[1]],[d[0],e,d[1]],[0,-1,0])}}geo(t,e,n){let s=(e.index?e.toNonIndexed():e).clone();n&&s.applyMatrix4(n);let r=s.attributes.position.array,o=this.data[t]||(this.data[t]=[]);for(let a=0;a<r.length;a++)o.push(r[a])}build(t,e){let n={};for(let[s,r]of Object.entries(this.data)){if(!r.length)continue;let o=new le;o.setAttribute("position",new Wt(r,3)),o.computeVertexNormals(),Ua(o,this.units[s]||40);let a=new St(o,e[s]);t.add(a),n[s]=a}return n}};function Sh(i,t,e,n,s,r,o=6,a=6){let{z0:l,z1:c,xr:u}=s,h=r>=0?1:-1,f=(d,p,_)=>[d,n(d,p)+_,p];for(let d=0;d<o;d++){let p=Xs(l,c,d/o),_=Xs(l,c,(d+1)/o),[g,m]=u(p),[x,v]=u(_),y=(b,D)=>{let P=[];for(let F=0;F<=a;F++)P.push(Xs(b,D,F/a));return b<0&&D>0&&(P.push(0),P.sort((F,H)=>F-H)),P},M=y(g,m),E=y(x,v),S=Math.min(M.length,E.length);for(let b=0;b<S-1;b++)i.quad(t,f(M[b],p,r),f(M[b+1],p,r),f(E[b+1],_,r),f(E[b],_,r),[0,h,0]);e&&(i.quad(e,f(g,p,-h*.6),f(x,_,-h*.6),f(x,_,r),f(g,p,r),[-1,0,0]),i.quad(e,f(m,p,-h*.6),f(v,_,-h*.6),f(v,_,r),f(m,p,r),[1,0,0]))}if(e)for(let[d,p]of[[l,-1],[c,1]]){let[_,g]=u(d),m=_<0&&g>0?[_,0,g]:[_,g];for(let x=0;x<m.length-1;x++)i.quad(e,f(m[x],d,-h*.6),f(m[x+1],d,-h*.6),f(m[x+1],d,r),f(m[x],d,r),[0,0,p])}}function vh(i,t,e,n,s,r,o){let l={z0:n.z0-1.3,z1:n.z1+1.3,xr:c=>{let[u,h]=n.xr(c);return[u-1.3,h+1.3]}};Sh(i,"dark",null,e,l,s*.6,r,o),Sh(i,t,"dark",e,n,s,r,o)}function L0(i,t,e,n,s,r,o,a=16){let l=s[0]-n[0],c=s[1]-n[1],u=Math.hypot(l,c),h=-c/u*r*.5,f=l/u*r*.5,d=o>=0?1:-1;for(let p=0;p<a;p++){let _=p/a,g=(p+1)/a,m=n[0]+l*_,x=n[1]+c*_,v=n[0]+l*g,y=n[1]+c*g,M=(E,S)=>[E,e(E,S)+o,S];Math.abs(e(m+h,x+f)-e(m-h,x-f))>r*.7||Math.abs(e(v,y)-e(m,x))>u/a||i.quad(t,M(m-h,x-f),M(m+h,x+f),M(v+h,y+f),M(v-h,y-f),[0,d,0])}}function U0(){let i=new me;i.name="destroyer";let t=pM(),e={deck:new qt({color:14869736,map:t.map,bumpMap:t.bump,bumpScale:1.1,metalness:.35,roughness:.78}),deckHi:new qt({color:16053751,map:t.map,bumpMap:t.bump,bumpScale:1.1,metalness:.3,roughness:.75}),wall:ph(12764876,16769720,1.1),trench:ph(6053992,16766628,1.5),dark:ph(8159368,16765088,.35),nozzle:new qt({color:4869976,metalness:.85,roughness:.35,side:De}),hangar:new qt({color:9208968,map:t.map,bumpMap:t.bump,bumpScale:.8,metalness:.4,roughness:.7,emissive:2755076,emissiveIntensity:1}),hangarDark:new qt({color:4867144,map:t.map,metalness:.6,roughness:.55}),hangarLight:Na(16734758,.95),frame:new Le({color:16724e3})},n={deck:110,deckHi:110,wall:34,trench:30,dark:40,hangar:50,hangarDark:40,hangarLight:40,frame:40},s=new Ba(n),r=[],o=(C,O)=>r.push({min:new w(...C),max:new w(...O)}),a=[[-340,0],[-310,0],[-280,0],[-250,0],[-235,0],[-210,0],[-180,0],[-180,2.5],[-160,2.5],[-135,2.5],[-105,2.5],[-80,2.5],[-75,2.5],[-45,2.5],[-20,2.5],[5,2.5],[5,5],[30,5],[60,5],[85,5],[110,5],[140,5],[170,5],[200,5]],l=["deck","dark","deck","deck","dark","trench","dark","deck","deck","deck","flat"],c=C=>[[0,C.R],[C.xi,C.yT(C.xi)+C.st],[C.xi+C.ins*.18,C.yT(C.xi+C.ins*.18)],[C.hw,C.E],[C.hw,C.E-C.lip],[C.hw-C.d,C.E-C.lip],[C.hw-C.d,-C.E+C.lip],[C.hw,-C.E+C.lip],[C.hw,-C.E],[C.xj,C.yj],[C.kw,C.yk],[0,C.yk]],u=(C,O)=>{let L=c(C),V=[];for(let z=0;z<L.length;z++)V.push({p:[L[z][0],L[z][1],O(L[z][0])],seg:l[Math.min(z,10)]});for(let z=L.length-2;z>=1;z--)V.push({p:[-L[z][0],L[z][1],O(-L[z][0])],seg:l[z-1]});return V},h=a.map(([C,O])=>({z:C,prm:Xn(C,O),pts:u(Xn(C,O),()=>C)})),f=Xn(ms,5);h.push({z:Oa,prm:f,chev:!0,pts:u(f,C=>xh(C))});for(let C=0;C<h.length-1;C++){let O=h[C],L=h[C+1],V=O.pts.length,z=O.z>=io&&L.z<=Mh;for(let ct=0;ct<V;ct++){let et=O.pts[ct],Tt=O.pts[(ct+1)%V],G=L.pts[ct],Z=L.pts[(ct+1)%V],I=et.seg;if(I==="flat"){if(z)continue;I="deck"}let gt;if(O.z===L.z&&!L.chev)gt=[0,0,-1];else{let pt=Z.p[0]-G.p[0],zt=Z.p[1]-G.p[1];Math.abs(pt)+Math.abs(zt)<1e-6&&(pt=Tt.p[0]-et.p[0],zt=Tt.p[1]-et.p[1]),gt=[-zt,pt,0]}s.quad(I,et.p,Tt.p,Z.p,G.p,gt)}}{let C=h[h.length-1].pts,O=[0,0,Oa];for(let L=0;L<C.length;L++)s.tri("dark",O,C[L].p,C[(L+1)%C.length].p,[0,0,1])}let d=(C,O,L,V,z)=>[[C+z,L],[O-z,L],[O,L+z],[O,V-z],[O-z,V],[C+z,V],[C,V-z],[C,L+z]],p=d(bi.min[0],bi.max[0],bi.min[2],bi.max[2],9),_=d(to.min[0],to.max[0],to.min[2],to.max[2],4);{let C=V=>V.map(([z,ct])=>new dt(z,ct)),O=(V,z)=>{let ct=kn.triangulateShape(C(V),[C(z)]),et=[...V,...z];for(let[Tt,G,Z]of ct){let I=gt=>[et[gt][0],-eo(et[gt][1]),et[gt][1]];s.tri("deck",I(Tt),I(G),I(Z),[0,-1,0])}};O([[-Xi,io],[Xi,io],[Xi,no],[-Xi,no]],_),O([[-Xi,no],[Xi,no],[Xi,Mh],[-Xi,Mh]],p);let L=(V,z)=>{for(let ct=0;ct<V.length;ct++){let[et,Tt]=V[ct],[G,Z]=V[(ct+1)%V.length],I=Math.hypot(G-et,Z-Tt),gt=(Z-Tt)/I*z,pt=-(G-et)/I*z,zt=-eo(Tt)-.35,X=-eo(Z)-.35;s.quad("frame",[et,zt,Tt],[G,X,Z],[G+gt,X,Z+pt],[et+gt,zt,Tt+pt],[0,-1,0])}};L(p.slice().reverse(),-2.2),L(_.slice().reverse(),-1.4)}for(let C of[1,-1]){L0(s,"dark",Nn,[C*30,140],[C*150,196],3,-1.1,24),L0(s,"dark",Nn,[C*36,105],[C*100,10],3,-1.1,24),Sh(s,"dark","dark",Nn,{z0:92,z1:124,xr:O=>C>0?[74+(124-O)*.2,106-(124-O)*.2]:[-106+(124-O)*.2,-74-(124-O)*.2]},-.6,3,4);for(let O of[-1,0,1]){let L=C*(90+O*8),V=110,z=Nn(L,V)-.6;s.box("wall",[L-2.2,z-2.2,V-3],[L+2.2,z+1,V+3]),s.box("dark",[L-1.2,z-1.6,V-9],[L-.4,z-.8,V-3]),s.box("dark",[L+.4,z-1.6,V-9],[L+1.2,z-.8,V-3])}Sh(s,"deckHi","dark",Nn,{z0:150,z1:178,xr:()=>C>0?[96,120]:[-120,-96]},-.8,3,3)}vh(s,"deckHi",Mn,{z0:-292,z1:-240,xr:C=>[-6-(C+292)*.08,6+(C+292)*.08]},.9,4,4),vh(s,"deckHi",Mn,{z0:-178,z1:-104,xr:()=>[-24,24]},.9,5,6);for(let C of[1,-1])vh(s,"deckHi",Mn,{z0:-92,z1:28,xr:O=>{let L=Xn(O).hw-18;return C>0?[18,Math.min(86,L)]:[-Math.min(86,L),-18]}},.9,6,6),vh(s,"deckHi",Mn,{z0:-210,z1:-150,xr:()=>C>0?[20,34]:[-34,-20]},.8,3,3);for(let C of[1,-1])for(let O=-300;O<196;O+=24){let L=Xn(O);if(L.hw<12)continue;let V=L.hw-L.d,z=L.hw-.4,ct=L.E-L.lip;s.box("dark",[C>0?V:-z,-ct,O-.8],[C>0?z:-V,ct,O+.8])}let g=(C,O,L)=>Math.min(O,xh(C)-L),m=(C,O,L,V,z,ct)=>{let et=[];for(let[gt,pt]of V)et.push([gt,pt]);for(let gt of[C,C*.5,0,-C*.5,-C])et.push([gt,g(gt,z,ct)]);for(let gt=V.length-1;gt>=1;gt--)et.push([-V[gt][0],V[gt][1]]);s.prism(et,O,L-1.6,"wall",null);let Tt=0,G=0;for(let[gt,pt]of et)Tt+=gt,G+=pt;Tt/=et.length,G/=et.length;let Z=et.map(([gt,pt])=>{let zt=gt-Tt,X=pt-G,ut=Math.hypot(zt,X)||1;return[gt+zt/ut*1.6,pt+X/ut*1.6]});s.prism(Z,L-1.6,L,"dark","dark"),s.prism(et,L,L+.3,"dark","deck");let I=V[V.length-1][1];if(o([-C,O,I],[C,L-.2,g(C,z,ct)]),V.length>1){let gt=V[0][1],pt=C*.4,zt=Xs(gt,V[1][1],yf(pt/V[1][0],0,1));I-zt>4&&o([-pt,O,zt],[pt,L-.2,I])}return et};m(100,6,29,[[0,32],[60,40],[100,52]],236,6),m(80,10,44,[[0,-36],[60,14],[80,14]],240,5),m(62,14,58,[[0,12],[62,24]],238,5),m(48,20,70,[[0,40],[48,46]],232,5),m(34,30,81,[[0,70],[34,74]],222,5);for(let C of[1,-1]){let O=[[0,60],[5,64],[5,160],[0,166]].map(([V,z])=>[C*(80+V),z]);C<0&&O.reverse(),s.prism(O,29,39,"wall","deck");let L=[[0,100],[4,104],[4,200],[0,206]].map(([V,z])=>[C*(62+V),z]);C<0&&L.reverse(),s.prism(L,44,53,"wall","deck")}for(let C of[1,-1])for(let O of[78,102,126,150]){let L=C*89;s.box("dark",[L-7,29.3,O-7],[L+7,30.6,O+7]),s.box("trench",[L-5.6,30.6,O-5],[L+5.6,34.6,O+6]),s.box("wall",[L-4,34.6,O-3.4],[L+4,35.8,O+4.6]);for(let V of[-2,2])s.box("dark",[L+V-.55,31.8,O-13],[L+V+.55,32.9,O-4.2])}for(let[C,O,L,V,z]of[[0,120,8,14,3],[-18,150,6,10,2.5],[18,150,6,10,2.5],[0,30,12,8,2.5],[-40,70,7,7,2],[40,70,7,7,2]]){let ct=(O<60?58:O<100?70:81)+.3;s.box("wall",[C-L/2,ct,O-V/2],[C+L/2,ct+z,O+V/2])}s.box("wall",[-2.5,Mn(0,-120)-.5,-130],[2.5,Mn(0,-120)+2.2,-110]),s.prism([[-11,168],[11,168],[13,200],[-13,200]],76,96,"wall",null),o([-11,78,170],[11,95,198]);{let C=ds([{z:196,pts:[[13,106],[13,76],[-13,76],[-13,106]]},{z:259,pts:[[24,38],[24,28],[-24,28],[-24,38]]}],{});s.geo("wall",C),o([-12,78,198],[12,90,212]),o([-14,58,212],[14,72,228]),o([-17,44,228],[17,56,244])}let x=[],v=[],y=new Le({map:mM(),color:12576511,transparent:!0,blending:We,depthWrite:!1}),M=[],E=[],S=(C,O,L)=>{let V=Math.abs(C)+L+4,z=Math.min(xh(Math.max(0,Math.abs(C)-L-4)),Oa),ct=xh(V)-8;s.box("dark",[C-L-4,O-L-4,ct],[C+L+4,O+L+4,z+2]);let et=z+2,Tt=L*.95,G=new oe(L*1,L*1.12,Tt,32,1,!0);G.rotateX(Math.PI/2),G.translate(C,O,et+Tt/2),x.push(G);let Z=new yn(L*1.1,L*.08,6,32);Z.translate(C,O,et+Tt),x.push(Z);let I=new ke(L,32);I.translate(C,O,et+1.5),v.push(I);let gt=new ke(L*.96,32);gt.translate(C,O,et+2),M.push(gt);let pt=$e(7128831,L*4.6);pt.position.set(C,O,et+Tt+L*.4),i.add(pt),E.push(pt),L>10&&o([C-L*.68,O-L*.68,et-4],[C+L*.68,O+L*.68,et+Tt-1])};S(0,-4,19),S(-76,-4,19),S(76,-4,19);for(let C of[-1,1])S(C*38,12,8),S(C*38,-18,8);let b=C=>C.map(O=>{let L=O.index?O.toNonIndexed():O;for(let V of Object.keys(L.attributes))["position","normal","uv"].includes(V)||L.deleteAttribute(V);return L});i.add(new St(Ue(b(x)),e.nozzle)),i.add(new St(Ue(b(v)),new Le({color:661030}))),i.add(new St(Ue(b(M)),y));let D=new qt({color:13948892,map:t.map,metalness:.45,roughness:.45,flatShading:!0}),P=125;{let C=new St(new Ie(36,32,8,0,Math.PI*2,Math.PI/2,Math.PI/2),e.dark);C.scale.set(1,.3,1),C.position.set(0,-40,P),i.add(C);let O=new St(new oe(35.5,36,13,32,1,!0),e.dark);O.position.set(0,-34.5,P),i.add(O);let L=new St(new Ie(23,24,10,0,Math.PI*2,Math.PI/2,Math.PI/2),D);L.scale.set(1,.6,1),L.position.set(0,-42,P),i.add(L),o([-15,-54,P-15],[15,-42,P+15]),o([-24,-43.5,P-24],[24,-37,P+24])}let F=(C,O)=>{let[L,,V]=C.min,[z,ct,et]=C.max,Tt=-eo(V),G=-eo(et);s.quad("hangar",[L,ct,V],[z,ct,V],[z,ct,et],[L,ct,et],[0,-1,0]),s.quad("hangar",[L,Tt,V],[L,ct,V],[L,ct,et],[L,G,et],[1,0,0]),s.quad("hangar",[z,Tt,V],[z,ct,V],[z,ct,et],[z,G,et],[-1,0,0]),s.quad("hangar",[L,Tt,V],[z,Tt,V],[z,ct,V],[L,ct,V],[0,0,1]),s.quad("hangar",[L,G,et],[z,G,et],[z,ct,et],[L,ct,et],[0,0,-1]),O&&(s.box("hangarLight",[L+.2,ct-6,V+2],[L+.7,ct-5,et-2]),s.box("hangarLight",[z-.7,ct-6,V+2],[z-.2,ct-5,et-2]))};F(bi,!0),F(to,!0);{let[C,O,L]=bi.min,[V,z,ct]=bi.max;for(let et of[-66,-50,-34,-18,-2,12])s.box("hangarDark",[C,z-2.4,et-1.4],[V,z,et+1.4]);for(let et of[-22,22])s.box("hangarDark",[et-1.4,z-2,L],[et+1.4,z,ct]);for(let et=L+8;et<ct-2;et+=12)s.box("hangarDark",[C,O+1,et-.9],[C+1.4,z,et+.9]),s.box("hangarDark",[V-1.4,O+1,et-.9],[V,z,et+.9]);for(let et of[-1,1]){let Tt=et<0?C:V-3.2,G=et<0?C+3.2:V;s.box("hangarDark",[Tt,O+9,L],[G,O+10,ct]),s.box("hangarLight",[et<0?C+3.2:V-3.5,O+9.2,L+1],[et<0?C+3.5:V-3.2,O+9.8,ct-1])}for(let et of[-58,-42,-26,-10])for(let Tt of[-11,11])s.box("hangarDark",[Tt-3,z-4.5,et-2],[Tt+3,z-2.4,et+2]),s.box("hangarLight",[Tt-2,z-4.8,et-1],[Tt+2,z-4.5,et+1]);for(let et of[-58,-26,6])s.box("hangarLight",[-4,z-.4,et-5],[4,z-.1,et+5]);s.box("hangarLight",[C+4,O+2,ct-.6],[V-4,O+3,ct-.2]),s.box("hangarLight",[C+4,O+2,L+.2],[V-4,O+3,L+.6])}let H=new ni(16738864,3,150,1.2);H.position.set(0,-24,-20),i.add(H);let $=new me;$.position.set(0,-23.5,29);let N=new qt({color:3346688,emissive:16747040,emissiveIntensity:2.5}),q=new St(new Nr(6.5,1),N);$.add(q);let nt=new qt({color:5919832,metalness:.9,roughness:.3}),K=[];for(let[C,O]of[[0,Math.PI/2],[Math.PI/2,0],[Math.PI/2,Math.PI/4],[Math.PI/2,-Math.PI/4]]){let L=new yn(9.2,.6,6,28);L.rotateX(C),L.rotateY(O),K.push(L)}let xt=new oe(2.2,3.2,5,10);xt.translate(0,8.6,0),K.push(xt);let B=new oe(1.2,1.2,7.5,8);B.rotateX(Math.PI/2),B.translate(0,0,12.5),K.push(B),$.add(new St(Ue(b(K)),nt));let J=$e(16742944,36);$.add(J),i.add($),s.build(i,e);let it=new me;it.name="bridge";{let C=(ct,et,Tt)=>{let G=(et+Tt)/2;return[[ct-7,Tt],[ct,G],[ct-7,et],[-ct+7,et],[-ct,G],[-ct+7,Tt]]},O=ds([{z:156,pts:C(50,108,121)},{z:165,pts:C(56,92,121.5)},{z:199,pts:C(56,92,121.5)},{z:207,pts:C(50,99,120)}],{unit:34});it.add(new St(O,e.wall));let L=new Ba(n);L.prism([[-42,160],[42,160],[48,168],[48,198],[42,204],[-42,204],[-48,198],[-48,168]],121.4,122.4,"dark","deck"),L.box("wall",[-14,122.4,176],[14,125.4,194]),L.box("dark",[-9,125.4,180],[9,127,190]);for(let ct of[-10,-4,4,10])L.box("dark",[ct-.4,125.4,184],[ct+.4,134,184.8]);L.box("dark",[-16,133.6,183.8],[16,134.4,185]),L.box("trench",[-56.4,103,170],[-55.6,109,194]),L.box("trench",[55.6,103,170],[56.4,109,194]),L.build(it,e);let V=S0(28,1,{pw:40,ph:44,frame:"#3a3e46",litProb:.8,seed:23}),z=new St(new In(84,8),new qt({map:V.map,emissive:16777215,emissiveMap:V.emissive,emissiveIntensity:1.5,metalness:.7,roughness:.15}));z.position.set(0,114.6,155.8),z.rotation.y=Math.PI,it.add(z)}i.add(it),o([-54,93,166],[54,121,198]),o([-44,109,158],[44,120,166]);let vt=[],Ut=new Nr(8.5,2);for(let C of[-1,1]){let O=new me;O.name="shieldGen";let L=C*42,V=174,z=new St(new oe(4.2,5.6,6,12),e.dark);z.position.set(L,125,V),O.add(z);let ct=new St(Ut,D);ct.position.set(L,134,V),O.add(ct),i.add(O),vt.push({object:O,center:new w(L,132,V),radius:10.5}),o([L-5.8,122.5,V-5.8],[L+5.8,139.5,V+5.8])}let Q=new me;Q.name="hangarSystem";{let C=new Ba(n);C.box("dark",[-26,on-4,48],[26,on,58]),C.box("wall",[-18,on-6,50],[18,on-4,56]);for(let z of[-20,20])C.box("dark",[z-2,on-9,51],[z+2,on-4,55]);C.box("frame",[-24,on-4.3,47.6],[24,on-3.9,48]),C.build(Q,e);let O=[];for(let z of[-12,0,12]){let ct=new oe(2.6,3.4,3,14);ct.translate(z,on-7.5,53),O.push(ct)}Q.add(new St(Ue(b(O)),e.nozzle));let L=[];for(let z of[-12,0,12]){let ct=new ke(2.3,16);ct.rotateX(Math.PI/2),ct.translate(z,on-9.1,53),L.push(ct)}Q.add(new St(Ue(b(L)),Na(16742960)));let V=$e(16738856,14);V.position.set(0,on-10,53),Q.add(V)}i.add(Q),o([-25,on-3.8,48.5],[25,on,57.5]);let At=[bi,to].map(C=>[C.min,C.max]),Ot=(C,O)=>{let L=[[C,O]];for(let V of At){let z=[];for(let[ct,et]of L){let Tt=V[0].map((Z,I)=>Math.max(Z,ct[I])),G=V[1].map((Z,I)=>Math.min(Z,et[I]));if(G[0]-Tt[0]>0&&G[1]-Tt[1]>0&&G[2]-Tt[2]>0){let Z=ct,I=et,gt=(pt,zt)=>{zt[0]-pt[0]>.01&&zt[1]-pt[1]>.01&&zt[2]-pt[2]>.01&&z.push([pt,zt])};gt([Z[0],Z[1],Z[2]],[Tt[0],I[1],I[2]]),gt([G[0],Z[1],Z[2]],[I[0],I[1],I[2]]),gt([Tt[0],Z[1],Z[2]],[G[0],Tt[1],I[2]]),gt([Tt[0],G[1],Z[2]],[G[0],I[1],I[2]]),gt([Tt[0],Tt[1],Z[2]],[G[0],G[1],Tt[2]]),gt([Tt[0],Tt[1],G[2]],[G[0],G[1],I[2]])}else z.push([ct,et])}L=z}for(let[V,z]of L)o(V,z)},Vt=[-310,-270,-235,-200,-165,-135,-105,-75,-45,-15,15,45,60,85,110,140,170,200];for(let C=0;C<Vt.length-1;C++){let O=Vt[C],L=Vt[C+1],V=Xn(O,_f(O,!1)),z=Xn(L,_f(L,!1)),ct=Math.min(V.hw,z.hw),et=Z=>Math.min(Mn(Z,O,V),Mn(Z,L,z)),Tt=Z=>Math.max(Nn(Z,O,V),Nn(Z,L,z)),G=Math.min(V.E-V.lip,z.E-z.lip);ct>8&&Ot([-(ct-Math.max(V.d,z.d)),-G,O],[ct-Math.max(V.d,z.d),G,L]);for(let Z of ct>30?[.22,.55,.85]:[.4,.8]){let I=ct*Z,gt=et(I),pt=Tt(I);gt-pt>1&&Ot([-I,pt,O],[I,gt,L])}}for(let[C,O]of[[200,222],[222,242],[242,256]]){let L=N0*(1-(O-ms)/(Oa-ms))*.98;for(let V of[.3,.65,.95]){let z=L*V,ct=Mn(z,ms,f),et=Nn(z,ms,f);z>f.hw-f.d||o([-z,et,C],[z,ct,O])}}let yt=[],It=(C,O)=>{let V=(Mn(C+.5,O)-Mn(C-.5,O))/1,z=(Mn(C,O+.5)-Mn(C,O-.5))/(2*.5);return new w(-V,1,-z).normalize().toArray().map(et=>+et.toFixed(3))},he=(C,O)=>{let V=(Nn(C+.5,O)-Nn(C-.5,O))/1,z=(Nn(C,O+.5)-Nn(C,O-.5))/(2*.5);return new w(V,-1,z).normalize().toArray().map(et=>+et.toFixed(3))},Nt=C=>C.map(O=>+O.toFixed(2));for(let C of[-250,-160,-75,30,110,170]){let O=Xn(C);for(let L of[1,-1]){let V=L*(O.xi+O.ins*.5);yt.push({pos:Nt([V,Mn(V,C,O),C]),up:It(V,C)})}}for(let C of[-310,-225])yt.push({pos:Nt([0,Mn(0,C),C]),up:[0,1,0]});yt.push({pos:[-96,29.3,196],up:[0,1,0]},{pos:[96,29.3,196],up:[0,1,0]}),yt.push({pos:[-55,58.3,60],up:[0,1,0]},{pos:[55,58.3,60],up:[0,1,0]});for(let C of[-140,-20,110]){let O=Xn(C);for(let L of[1,-1])yt.push({pos:Nt([L*(O.hw-O.d),0,C]),up:[L,0,0]})}for(let C of[-200,-45,85,170]){let O=Xn(C);for(let L of[1,-1]){let V=L*(O.xj+(O.hw-O.xj)*.45);yt.push({pos:Nt([V,Nn(V,C,O),C]),up:he(V,C)})}}i.userData.colliders=r,i.userData.hangar={min:new w(...bi.min),max:new w(...bi.max)},i.userData.reactor={group:$,core:q,mat:N,glow:J,radius:9},i.userData.launch={pos:new w(0,-27,-30),dir:new w(0,-1,-.35).normalize()},i.userData.turretMounts=yt,i.userData.subsystems={bridge:{object:it,center:new w(0,107,181),radius:30},shieldGens:vt,hangarSystem:{object:Q,center:new w(0,on-5,53),radius:12}},i.userData.engines=E;let Rt=0,re=new w;return i.updateMatrixWorld(!0),i.traverse(C=>{if(!C.isMesh)return;let O=C.geometry.attributes.position;for(let L=0;L<O.count;L++)re.fromBufferAttribute(O,L).applyMatrix4(C.matrixWorld),Rt=Math.max(Rt,re.length())}),i.userData.radius=Math.ceil(Rt+2),i}var so=232,za=280,li=23,Sn=11,vf=76,gs=[2.5,1.5,.5,-.5,-1.5,-2.5].map(i=>i*vf),F0=[2,4],qn=66,an=30;function ro(i,t,e=1){let n=i.length,s=[0];for(let u=1;u<n;u++)s.push(s[u-1]+Math.hypot(i[u][0]-i[u-1][0],i[u][1]-i[u-1][1]));let r=s[n-1]||1,o=[],a=[],l=[];for(let u=0;u<=t;u++){let h=u/t*Math.PI*2,f=Math.sin(h),d=Math.cos(h);for(let p=0;p<n;p++)o.push(i[p][0]*f,i[p][1],i[p][0]*d),a.push(u/t*e,s[p]/r)}for(let u=0;u<t;u++)for(let h=0;h<n-1;h++){let f=u*n+h,d=f+n,p=f+n+1,_=f+1;l.push(f,d,_,p,_,d)}let c=new le;return c.setAttribute("position",new Wt(o,3)),c.setAttribute("uv",new Wt(a,2)),c.setIndex(l),c.computeVertexNormals(),c}function bh(i){let t=[];for(let e of i)t.push(e,e);return t}function G0(){let i=[],t={},e=(o,a,l)=>{i.push([o,a]),l&&(t[l]=i.length-1)},n=(o,a,l)=>{for(let c=1;c<=6;c++){let u=l+c/6*(Math.PI/2);e(o+Sn*Math.cos(u),a+Sn*Math.sin(u))}};e(so,li-Sn,"in0"),e(so,-li+Sn,"in1"),n(so+Sn,-li+Sn,Math.PI),t.bot0=i.length-1,e(za-Sn,-li,"bot1"),n(za-Sn,-li+Sn,Math.PI*1.5),t.out0=i.length-1,e(za,li-Sn,"out1"),n(za-Sn,li-Sn,0),t.top0=i.length-1,e(so+Sn,li,"top1"),n(so+Sn,li-Sn,Math.PI*.5);let s=[0];for(let o=1;o<i.length;o++)s.push(s[o-1]+Math.hypot(i[o][0]-i[o-1][0],i[o][1]-i[o-1][1]));let r={};for(let o in t)r[o]=s[t[o]];return{pts:i,key:r,P:s[s.length-1]}}var gM=[.264,.736];function xM(i,t,e,n,s,r,o){i.fillStyle="#2b4a2e",i.fillRect(e,n,s,r);let a=["#3f6b35","#57873f","#6e9e4c","#86b35a","#4d7a3c","#9cc46a"],l=Math.max(6,Math.floor(s*r/18));for(let u=0;u<l;u++){i.fillStyle=a[Math.floor(o()*a.length)];let h=1+o()*3.2;i.beginPath(),i.arc(e+o()*s,n+r*(.25+o()*.8),h,0,Math.PI*2),i.fill()}let c=i.createLinearGradient(0,n,0,n+r);c.addColorStop(0,"rgba(190,220,235,0.45)"),c.addColorStop(.3,"rgba(190,220,235,0.05)"),c.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=c,i.fillRect(e,n,s,r),t.fillStyle="#1c3416",t.fillRect(e,n,s,r)}function O0(i,t,e,n,s,r,o,a){if(o){let c=i.createLinearGradient(0,n,0,n+r);c.addColorStop(0,"#c4e8ff"),c.addColorStop(1,"#5aa6dc"),i.fillStyle=c,i.fillRect(e,n,s,r),t.fillStyle="#3f90d4",t.fillRect(e,n,s,r);return}let l=i.createLinearGradient(e,n,e+s*.3,n+r);l.addColorStop(0,"#aebdcb"),l.addColorStop(.35,"#66788b"),l.addColorStop(1,"#4a5b6d"),i.fillStyle=l,i.fillRect(e,n,s,r);for(let c=0;c<s/6;c++){if(a()<.5)continue;let u=e+a()*(s-4),h=r*(.2+a()*.4);i.fillStyle=a()<.5?"rgba(200,220,240,0.45)":"rgba(70,86,104,0.55)",i.fillRect(u,n+r-h-1,2+a()*5,h),t.fillStyle="rgba(60,90,120,0.6)",t.fillRect(u,n+r-h-1,2,h)}}function B0(i,t,e){let{key:r,P:o}=G0(),a=en(i),l=()=>{let M=document.createElement("canvas");return M.width=2048,M.height=512,M},c=l(),u=l(),h=l(),f=c.getContext("2d"),d=u.getContext("2d"),p=h.getContext("2d"),_=M=>M*2048,g=M=>512*(1-M/o);f.fillStyle="#cfd3d8",f.fillRect(0,0,2048,512),d.fillStyle="#000",d.fillRect(0,0,2048,512),p.fillStyle="#808080",p.fillRect(0,0,2048,512);for(let M=0;M<500;M++){let E=Math.floor(a()*64)*32,S=Math.floor(a()*32)*16,b=32*(1+Math.floor(a()*4)),D=16*(1+Math.floor(a()*3)),P=196+Math.floor(a()*30);f.fillStyle=`rgb(${P},${P+2},${P+5})`,f.fillRect(E,S,b,D);let F=120+Math.floor(a()*18);p.fillStyle=`rgb(${F},${F},${F})`,p.fillRect(E,S,b,D)}let m=(M,E,S,b=2)=>{f.fillStyle=E,f.fillRect(0,g(M)-b/2,2048,b),p.fillStyle=S,p.fillRect(0,g(M)-b/2,2048,b)};for(let M of["in0","in1","bot0","bot1","out0","out1","top0","top1"])m(r[M],"rgba(110,118,130,0.7)","#505050");let x=M=>{for(let E of[-3,3])f.fillStyle="rgba(80,88,100,0.85)",f.fillRect(_(M)+E-1,0,2,512),p.fillStyle="#404040",p.fillRect(_(M)+E-1,0,2,512)};for(let M of[0,.118,.41,.5,.59,.882,1])x(M);let v=(M,E,S,b,D,P,F)=>{let H=_(M),$=_(E),N=g(b),q=g(S);f.fillStyle="#8f98a3",f.fillRect(H-4,N-4,$-H+8,q-N+8),f.fillStyle="#56606b",f.fillRect(H,N,$-H,q-N),p.fillStyle="#c0c0c0",p.fillRect(H-4,N-4,$-H+8,q-N+8),p.fillStyle="#383838",p.fillRect(H,N,$-H,q-N);let nt=6,K=3,xt=($-H-nt*(D+1))/D;for(let B=0;B<D;B++){let J=H+nt+B*(xt+nt),it=N+K,vt=q-N-2*K,Ut=a();Ut<P?xM(f,d,J,it,xt,vt,a):O0(f,d,J,it,xt,vt,Ut>1-F,a),f.fillStyle="#c3cad2";for(let Q=1;Q<3;Q++)f.fillRect(J+xt*Q/3,it,1.5,vt);d.fillStyle="#000";for(let Q=1;Q<3;Q++)d.fillRect(J+xt*Q/3,it,1.5,vt)}};for(let[M,E]of[[r.top0+3.5,r.top1-3.5],[r.bot0+3.5,r.bot1-3.5]])f.fillStyle="#98a0aa",f.fillRect(0,g(E),2048,g(M)-g(E)),f.fillStyle="rgba(90,98,110,0.8)",f.fillRect(0,g(E)-1,2048,2),f.fillStyle="rgba(240,244,248,0.9)",f.fillRect(0,g(M)-1,2048,2),p.fillStyle="#606060",p.fillRect(0,g(E),2048,g(M)-g(E));for(let M of gM){v(M-.13,M+.13,r.out0+2.5,r.out1-2.5,3+Math.floor(a()*2),t,.08),v(M-.14,M+.14,r.top0+6,r.top1-6,4+Math.floor(a()*2),e,.06),v(M-.14,M+.14,r.bot0+6,r.bot1-6,4+Math.floor(a()*2),e*.5,.08);let E=(r.in0+r.in1)/2;for(let S=M-.11;S<M+.11;S+=.012)f.fillStyle="#5d6670",f.fillRect(_(S)-1,g(E+3)-1,12,g(E-3)-g(E+3)+2),O0(f,d,_(S),g(E+3),10,g(E-3)-g(E+3),a()<.4,a)}let y=(M,E)=>{let S=new sn(M);return S.wrapS=S.wrapT=ei,E&&(S.colorSpace=Re),S.anisotropy=8,S};return{map:y(c,!0),emissive:y(u,!0),bump:y(h,!1)}}function _M(){let i=en(77),t=vn(512,512,(n,s,r)=>{n.fillStyle="#dfe2e6",n.fillRect(0,0,s,r);for(let o=0;o<160;o++){let a=Math.floor(i()*16)*32,l=Math.floor(i()*16)*32,c=212+Math.floor(i()*30);n.fillStyle=`rgb(${c},${c+2},${c+5})`,n.fillRect(a,l,32*(1+Math.floor(i()*3)),32*(1+Math.floor(i()*2)))}n.strokeStyle="rgba(110,118,130,0.55)",n.lineWidth=1.5;for(let o=0;o<=s;o+=128)n.beginPath(),n.moveTo(o,0),n.lineTo(o,r),n.moveTo(0,o),n.lineTo(s,o),n.stroke();for(let o=0;o<30;o++)n.fillStyle="rgba(150,158,168,0.8)",n.fillRect(Math.floor(i()*30)*16+4,Math.floor(i()*30)*16+4,10+Math.floor(i()*20),6+Math.floor(i()*8))}),e=vn(512,512,(n,s,r)=>{n.fillStyle="#808080",n.fillRect(0,0,s,r),n.strokeStyle="#303030",n.lineWidth=2;for(let o=0;o<=s;o+=128)n.beginPath(),n.moveTo(o,0),n.lineTo(o,r),n.moveTo(0,o),n.lineTo(s,o),n.stroke()},!1);return{map:t,bump:e}}function yM(){return vn(64,128,(i,t,e)=>{let n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"#3a8ad0"),n.addColorStop(.2,"#8fd2ff"),n.addColorStop(.5,"#e4f6ff"),n.addColorStop(.8,"#8fd2ff"),n.addColorStop(1,"#3a8ad0"),i.fillStyle=n,i.fillRect(0,0,t,e),i.fillStyle="rgba(20,60,110,0.35)";for(let s=6;s<e;s+=12)i.fillRect(0,s,t,2)})}function qs(){let i=[];return{list:i,add:(e,n)=>{let s=e.index?e.toNonIndexed():e;n&&s.applyMatrix4(n);for(let r of Object.keys(s.attributes))r!=="position"&&r!=="normal"&&s.deleteAttribute(r);return s.attributes.normal||s.computeVertexNormals(),i.push(s),s}}}var z0=new Be,H0=new bn;function oo(i,t,e=null){H0.set(0,i,0),z0.setFromEuler(H0);let n=new se().compose(new w(0,t,0),z0,new w(1,1,1));return e&&n.multiply(e),n}function Se(i,t,e,n,s,r,o,a,l){let c=new _e(o,a,l);c.translate(n,s,r),i.add(c,oo(t,e))}function k0(i,t,e,n,s,r){return ds([{z:i,pts:mh(e,s*.9,-s*.9,r)},{z:t-5,pts:mh(n,s,-s,r)},{z:t,pts:mh(n-4,s-4,-s+4,r)}])}function vM(i,t,e,n){let s=ro([[0,304],[5,304],[7,308],[8.5,316],[8.2,328],[5.6,338],[2.2,344.5],[0,346.5]],16);s.rotateX(Math.PI/2),i.add(s,oo(e,n));for(let r of[1,-1]){let o=new En,a=[[303,5],[322,5],[309,18],[303,18]];o.moveTo(a[0][0],a[0][1]*r);for(let c=1;c<a.length;c++)o.lineTo(a[c][0],a[c][1]*r);let l=new xi(o,{depth:2.2,bevelEnabled:!1});l.translate(0,0,-1.1),l.rotateY(-Math.PI/2),i.add(l,oo(e,n))}Se(i,e,n,0,0,312,30,1.6,9),Se(t,e,n,0,1,326,16.8,3,13),Se(t,e,n,0,0,324,4,17.2,9)}function V0(){let i=new me;i.name="station";let{pts:t}=G0(),e=B0(31,.2,.55),n=B0(57,.42,.75),s=B=>new qt({color:14738407,map:B.map,emissive:16777215,emissiveMap:B.emissive,emissiveIntensity:1,bumpMap:B.bump,bumpScale:1.2,metalness:.45,roughness:.45}),r=[s(e),s(n)],o=_M(),a=new qt({color:13817563,map:o.map,bumpMap:o.bump,bumpScale:1,metalness:.45,roughness:.5}),l=new qt({color:4608091,metalness:.5,roughness:.5}),c=new qt({color:10792118,metalness:.4,roughness:.6}),u=new Le({color:5944558}),h=new Le({map:yM()}),f=[],d=(B,J,it,vt=0)=>{if(!J.list.length)return null;let Ut=Ue(J.list,!1);vt&&Ua(Ut,vt);let Q=new St(Ut,it);return B.add(Q),Q},p=ro(t,160,4),_=bh([[142,6],[142,-6],[184,-6],[184,6],[142,6]]),g=[];gs.forEach((B,J)=>{let it=new me;it.name="ring"+J;let vt=qs(),Ut=qs(),Q=qs(),At=qs(),Ot=new St(p,r[J%2]);Ot.position.y=B,it.add(Ot),vt.add(ro(_,96),new se().makeTranslation(0,B-3,0));for(let yt=0;yt<16;yt++)Se(At,(yt+.5)/16*Math.PI*2,B-3,0,0,163,30,12.6,32);for(let yt=0;yt<8;yt++){let It=yt/8*Math.PI*2,he=yt%2===0;he?vt.add(k0(222,287,40,47,30,.4),oo(It,B)):vt.add(k0(226,285,24,28,26,.38),oo(It,B));let Nt=he?24:16;Se(vt,It,B,0,0,(qn-4+224)/2,Nt,10,224-qn+4),Se(At,It,B,0,0,(qn+224)/2,Nt*.6,10.6,224-qn-8);for(let Rt=qn+14;Rt<222;Rt+=26)Se(vt,It,B,0,0,Rt,Nt+3,12,3);if(he){if(Se(Ut,It,B,0,0,286.6,36,20,1.2),Se(Ut,It,B,-29,0,284.4,4,16,1.4),Se(Ut,It,B,29,0,284.4,4,16,1.4),J===0)Se(Q,It,B,0,0,287,28,12,1.4);else if(J===5)for(let Rt=-6;Rt<=6;Rt+=3)Se(vt,It,B,0,Rt,287,30,1.2,1.4);else F0.includes(J)||(Se(vt,It,B,0,0,287,24,13,1.6),Se(Ut,It,B,0,0,287.6,18,8,.8));Se(vt,It,B,0,0,252,48,62,34),Se(Ut,It,B,0,0,252,28,62.6,3)}else Se(Ut,It,B,0,0,285.4,15,12,1.2),Se(Q,It,B,0,0,285.8,11,8,1.2),Se(Ut,It,B,0,0,256,16,52.8,16),Se(vt,It,B,0,0,256,10,53.4,10),J<gs.length-1&&Se(vt,It,B,0,-vf/2,250,7,vf-50,7);if(he&&F0.includes(J)){Se(Ut,It,B,0,0,286.6,20,14,1.6),Se(vt,It,B,0,0,292,10,10,12);let Rt=new _n(9.5,44,4,14);Rt.rotateZ(Math.PI/2),Rt.translate(0,0,297),vt.add(Rt,oo(It,B)),Se(Ut,It,B,0,0,297,60,3,19.6),Se(Ut,It,B,-26,0,297,2,20,20),Se(Ut,It,B,26,0,297,2,20,20),vM(vt,Ut,It,B)}}d(it,vt,a,90),d(it,Ut,l),d(it,At,c);let Vt=d(it,Q,u);Vt&&f.push(Vt),i.add(it),g.push(it)});let m=qs(),x=qs(),v=qs(),y=gs[0],M=gs[gs.length-1],E=new oe(13,13,y-M,24,1,!0);E.translate(0,(y+M)/2,0),m.add(E);for(let B of[0,Math.PI/2,Math.PI,Math.PI*1.5])Se(x,B,(y+M)/2,0,0,13,4,y-M,3);for(let B=1;B<gs.length;B++){let J=gs[B];m.add(ro(bh([[0,J-an],[54,J-an],[qn,J-an+7],[qn,J+an-7],[54,J+an],[0,J+an]]),40))}m.add(ro(bh([[0,y-an],[54,y-an],[qn,y-an+7],[qn,y+27],[52,y+37],[48,y+38],[46,y+44],[34,y+49],[30,y+49],[24,y+51],[13,y+53],[9,y+72],[6,y+73],[0,y+73]]),48));let S=new oe(1.4,2.4,46,8);S.translate(0,y+95,0),m.add(S);let b=new Ie(2.6,10,8);b.translate(0,y+119,0),m.add(b);for(let B of[-21,21]){let J=new oe(1.1,1.6,40,6);J.translate(B,y+66,0),m.add(J);let it=new oe(3,3.5,3,8);it.translate(B,y+49,0),m.add(it)}for(let B=0;B<4;B++){let J=(B+.5)/4*Math.PI*2;Se(x,J,y+14,0,0,qn,22,13,1.6),Se(v,J,y+14,0,0,qn+.3,16,8,1.6)}Se(x,0,y+43,0,0,40,20,4,6),m.add(ro(bh([[0,M-88],[26,M-88],[31,M-85],[40,M-77],[46,M-75],[46,M-46],[56,M-45],[60,M-42],[76,M-42],[84,M-32],[84,M-26],[70,M-24],[0,M-24]]),48));let D=new oe(48,48,26,40,1,!0);D.translate(0,M-60,0);let P=new St(D,h);i.add(P),f.push(P);for(let B=0;B<12;B++){let J=(B+.5)/12*Math.PI*2;Se(m,J,M-60,0,0,50,6,32,8)}let F=new oe(12,12,2,24);F.translate(0,M-88.5,0),x.add(F);let H=(B,J)=>{let it=new yn(B,.9,4,64);it.rotateX(Math.PI/2),it.translate(0,J,0),x.add(it)};for(let[B,J]of[[qn,27],[48,38],[40,46],[30,49],[20,52]])H(B,y+J);for(let[B,J]of[[84,-26],[76,-42],[56,-45],[44,-76],[31,-85],[20,-88]])H(B,M+J);d(i,m,a,90),d(i,x,l);let $=d(i,v,u);$&&f.push($);let N=[],q=(B,J)=>N.push({min:new w(...B),max:new w(...J)}),nt=(B,J,it,vt,Ut)=>{for(let Q=0;Q<B;Q++){let At=1/0,Ot=-1/0,Vt=1/0,yt=-1/0;for(let It=0;It<=4;It++){let he=(Q+It/4)/B*Math.PI*2,Nt=Math.sin(he)*J,Rt=Math.cos(he)*J;At=Math.min(At,Nt),Ot=Math.max(Ot,Nt),Vt=Math.min(Vt,Rt),yt=Math.max(yt,Rt)}q([At-it,vt,Vt-it],[Ot+it,Ut,yt+it])}};for(let B of gs)nt(32,(so+za)/2,19,B-li,B+li),nt(16,163,15,B-9,B+3),q([-56,B-an,-26],[56,B+an,26]),q([-26,B-an,-56],[26,B+an,56]),q([-44,B-an,-44],[44,B+an,44]);q([-12,M,-12],[12,y,12]),q([-44,y+an,-44],[44,y+44,44]),q([-24,y+44,-24],[24,y+52,24]),q([-8,y+52,-8],[8,y+73,8]),q([-60,M-42,-60],[60,M-an,60]),q([-34,M-75,-34],[34,M-42,34]),q([-24,M-88,-24],[24,M-75,24]);let K=0,xt=new w;return i.updateMatrixWorld(!0),i.traverse(B=>{if(!B.isMesh)return;let J=B.geometry.attributes.position;for(let it=0;it<J.count;it++)xt.fromBufferAttribute(J,it).applyMatrix4(B.matrixWorld),K=Math.max(K,xt.lengthSq())}),i.userData.rotors=g,i.userData.colliders=N,i.userData.hangar={min:new w,max:new w},i.userData.radius=Math.ceil(Math.sqrt(K))+2,i.userData.lights=f,i}var Eh=class{constructor(t,e=4e3){this.max=e,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.base=new Float32Array(e*3),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.next=0;let n=new le;n.setAttribute("position",new Ee(this.pos,3)),n.setAttribute("color",new Ee(this.col,3)),this.geo=n;let s=new As({size:2.2,map:Qr(),vertexColors:!0,transparent:!0,blending:We,depthWrite:!1,sizeAttenuation:!0});this.points=new Pr(n,s),this.points.frustumCulled=!1,t.add(this.points);for(let r=0;r<e;r++)this.pos[r*3+1]=-1e6;this.flashes=[],this.scene=t,this.ringGeo=new Ps(.85,1,40)}emit(t,e,n,s){let r=this.next;this.next=(this.next+1)%this.max,this.pos[r*3]=t.x,this.pos[r*3+1]=t.y,this.pos[r*3+2]=t.z,this.vel[r*3]=e.x,this.vel[r*3+1]=e.y,this.vel[r*3+2]=e.z,this.base[r*3]=n.r,this.base[r*3+1]=n.g,this.base[r*3+2]=n.b,this.life[r]=s,this.maxLife[r]=s}explosion(t,e=1,n="fire"){let s=Math.floor(60*e+20),r=new Qt,o=new w;for(let a=0;a<s;a++)o.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize(),o.multiplyScalar((10+Math.random()*40)*Math.sqrt(e)),n==="fire"?r.setHSL(.03+Math.random()*.1,1,.5+Math.random()*.3):n==="blue"?r.setHSL(.55+Math.random()*.05,1,.6):r.setHSL(0,0,.8),this.emit(t,o,r,.6+Math.random()*.9*Math.sqrt(e));for(let a=0;a<s/2;a++)o.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize(),o.multiplyScalar((50+Math.random()*80)*Math.sqrt(e)),r.setRGB(1,.9,.6),this.emit(t,o,r,.3+Math.random()*.4);this.flash(t,e)}sparks(t,e=16764006,n=10){let s=new Qt(e),r=new w;for(let o=0;o<n;o++)r.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize().multiplyScalar(20+Math.random()*40),this.emit(t,r,s,.2+Math.random()*.3)}trail(t,e,n=.5){W0.set(e),X0.set((Math.random()-.5)*2,(Math.random()-.5)*2,(Math.random()-.5)*2),this.emit(t,X0,W0,n)}flash(t,e){let n=new ss(new Ui({map:Qr(),color:16765072,blending:We,depthWrite:!1,transparent:!0}));n.position.copy(t),n.scale.setScalar(10*e),this.scene.add(n);let s=new St(this.ringGeo,new Le({color:16756848,transparent:!0,blending:We,depthWrite:!1,side:De}));s.position.copy(t),s.lookAt(t.x+Math.random()-.5,t.y+1,t.z+Math.random()-.5),this.scene.add(s),this.flashes.push({s:n,ring:s,t:0,dur:.5+e*.25,size:e})}update(t){for(let e=0;e<this.max;e++){if(this.life[e]<=0)continue;this.life[e]-=t;let n=e*3;if(this.life[e]<=0){this.pos[n+1]=-1e6,this.col[n]=this.col[n+1]=this.col[n+2]=0;continue}let s=1-1.2*t;this.vel[n]*=s,this.vel[n+1]*=s,this.vel[n+2]*=s,this.pos[n]+=this.vel[n]*t,this.pos[n+1]+=this.vel[n+1]*t,this.pos[n+2]+=this.vel[n+2]*t;let r=this.life[e]/this.maxLife[e];this.col[n]=this.base[n]*r,this.col[n+1]=this.base[n+1]*r,this.col[n+2]=this.base[n+2]*r}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0;for(let e=this.flashes.length-1;e>=0;e--){let n=this.flashes[e];n.t+=t;let s=n.t/n.dur;if(s>=1){this.scene.remove(n.s),this.scene.remove(n.ring),n.s.material.dispose(),n.ring.material.dispose(),this.flashes.splice(e,1);continue}n.s.material.opacity=1-s,n.s.scale.setScalar(10*n.size*(1+s)),n.ring.scale.setScalar(4+s*30*n.size),n.ring.material.opacity=(1-s)*.8}}},W0=new Qt,X0=new w,Ys=class{constructor(t,e,n=300){this.items=[];let s=new oe(.18,.18,7,5);s.rotateX(Math.PI/2);let r=new oe(.07,.07,6,4);r.rotateX(Math.PI/2);let o=new Le({color:e,transparent:!0,blending:We,depthWrite:!1}),a=new Le({color:16777215});for(let l=0;l<n;l++){let c=new St(s,o);c.add(new St(r,a)),c.visible=!1,t.add(c),this.items.push({mesh:c,vel:new w,prev:new w,life:0,damage:0,active:!1,owner:null})}this.next=0}fire(t,e,n,s,r,o,a){let l=this.items[this.next];return this.next=(this.next+1)%this.items.length,l.active=!0,l.life=s,l.damage=r,l.owner=o,l.vel.copy(e).multiplyScalar(n),a&&l.vel.add(a),l.mesh.position.copy(t),l.prev.copy(t),l.mesh.visible=!0,q0.setFromUnitVectors(MM,e),l.mesh.quaternion.copy(q0),l}kill(t){t.active=!1,t.mesh.visible=!1}update(t){for(let e of this.items)if(e.active){if(e.life-=t,e.life<=0){this.kill(e);continue}e.prev.copy(e.mesh.position),e.mesh.position.addScaledVector(e.vel,t)}}clear(){for(let t of this.items)this.kill(t)}},q0=new Be,MM=new w(0,0,-1),SM=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 p = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * p;
  }
`,bM=`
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
`;function Mf(i,t,e,n,s){let r=new Float32Array(i*3),o=new Float32Array(i*3),a=new Qt,l=new w,c=new w(.25,1,.35).normalize();for(let f=0;f<i;f++){do l.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1);while(l.lengthSq()>1||l.lengthSq()<.01);l.normalize(),Math.random()<.45&&l.addScaledVector(c,-l.dot(c)*.85).normalize(),l.multiplyScalar(t),r.set([l.x,l.y,l.z],f*3);let d=Math.random();a.setHSL(d<.6?.6:d<.85?.1:0,.25+Math.random()*.45,.65+Math.random()*.3);let p=n+Math.random()*(s-n);o.set([a.r*p,a.g*p,a.b*p],f*3)}let u=new le;u.setAttribute("position",new Ee(r,3)),u.setAttribute("color",new Ee(o,3));let h=new Pr(u,new As({size:e,sizeAttenuation:!1,vertexColors:!0,depthWrite:!1,fog:!1,map:Qr(),transparent:!0,blending:We}));return h.renderOrder=-9,h}var Th=new w(5e3,2400,-4e3);function Z0(i){let t=new me,e=new St(new Ie(9500,48,32),new ze({vertexShader:SM,fragmentShader:bM,side:qe,depthWrite:!1,fog:!1}));e.renderOrder=-10,t.add(e),t.add(Mf(9e3,9e3,2.2,.25,.7)),t.add(Mf(2200,9e3,3.6,.5,1)),t.add(Mf(160,9e3,7.5,.8,1.4));let n=Y0(16773328,1400);n.position.copy(Th),t.add(n);let s=Y0(16777215,380);s.position.copy(n.position),t.add(s),i.add(t);let r=new oa(10139880,3153960,.7);i.add(r);let o=new Fr(16773853,2.3);o.position.copy(Th),i.add(o);let a=new Fr(7312592,.75);a.position.set(0,-1,0),i.add(a);let l=new ca(3158080,.4);return i.add(l),t}function Y0(i,t){let e=new ss(new Ui({map:Qr(),color:i,transparent:!0,blending:We,depthWrite:!1,fog:!1}));return e.scale.setScalar(t),e}var wh=class{constructor(t,e=700,n=220){this.count=e,this.range=n,this.pts=new Float32Array(e*3),this.pos=new Float32Array(e*6),this.col=new Float32Array(e*6);let s=new le;s.setAttribute("position",new Ee(this.pos,3)),s.setAttribute("color",new Ee(this.col,3)),this.geo=s,this.mat=new Ir({vertexColors:!0,transparent:!0,opacity:0,blending:We,depthWrite:!1}),this.lines=new Yo(s,this.mat),this.lines.frustumCulled=!1,t.add(this.lines),this.initialized=!1}respawn(t,e,n,s){let r=this.range,o,a,l;do o=Math.random()*2-1,a=Math.random()*2-1,l=Math.random()*2-1;while(o*o+a*a+l*l>1);let c=EM.set(o*r,a*r,l*r).add(e);s&&c.addScaledVector(n,r*(.6+Math.random()*.5)),this.pts[t*3]=c.x,this.pts[t*3+1]=c.y,this.pts[t*3+2]=c.z}update(t,e,n){let s=TM.copy(e).normalize(),r=e.length();if(!this.initialized){for(let c=0;c<this.count;c++)this.respawn(c,t,s,!1);this.initialized=!0}let o=this.range*this.range,a=.02+r*(.012+n*.09),l=Math.min(1,r/150)*.1+n*.9;this.mat.opacity=l,this.lines.visible=l>.01;for(let c=0;c<this.count;c++){let u=c*3,h=this.pts[u]-t.x,f=this.pts[u+1]-t.y,d=this.pts[u+2]-t.z;h*h+f*f+d*d>o&&this.respawn(c,t,s,r>1);let p=this.pts[u],_=this.pts[u+1],g=this.pts[u+2],m=c*6;this.pos[m]=p,this.pos[m+1]=_,this.pos[m+2]=g,this.pos[m+3]=p-e.x*a,this.pos[m+4]=_-e.y*a,this.pos[m+5]=g-e.z*a;let x=.5+c*37%50/100;this.col[m]=.75*x,this.col[m+1]=.85*x,this.col[m+2]=1*x,this.col[m+3]=0,this.col[m+4]=0,this.col[m+5]=0}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0}hide(){this.lines.visible=!1}},EM=new w,TM=new w,$0={uniforms:{tDiffuse:{value:null},strength:{value:0},center:{value:new dt(.5,.5)}},vertexShader:`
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
  `};var Sf={hull:"#e8eaec",hull2:"#cfd4d9",panel:"rgba(70,78,88,0.55)",panelLight:"rgba(255,255,255,0.55)",nose:"#6a7179",noseDark:"#4a5058",accent:"#ec8a2e",blue:"#5f87a3",blueDark:"#4b6d86",dark:"#41464d",darker:"#272b30",metal:"#9097a0",edge:"#aab1b9",engRear:"#555b63",lip:"#8fb6d6",glowCol:"#7cc8f0",glowEm:"#1d6fb8",flame:5618687,glass:4156042,glassEm:662056,frame:13817820,seatLight:"#ffb040"},em={leader:Sf,wing:{...Sf,accent:"#d8402a"},enemy:{...Sf,hull:"#5c6169",hull2:"#4c5158",panel:"rgba(20,22,26,0.6)",panelLight:"rgba(255,255,255,0.12)",nose:"#2c2f35",noseDark:"#1f2226",accent:"#d02a2a",blue:"#8a2a30",blueDark:"#6a2025",dark:"#24272c",darker:"#16181b",metal:"#4f545c",edge:"#454a52",engRear:"#33373d",lip:"#a04040",glowCol:"#ffb0a0",glowEm:"#ff5a40",flame:16726562,glass:3804172,glassEm:3147270,frame:4869975,seatLight:"#ff4030"}},wM=.36,J0=.015,K0={x:.62,y:.1},Yn={x:.86,y:.42},Ei={x:3.96,y:.11},AM=-2.47,Df=3.82,RM=2,nm=i=>4.8-.9*i/Df,Q0=i=>.09-.055*i/Df,ao=[[-6.62,.13,.02,.025,.05,.075,.1,.055,.06,-.06,.02,.075],[-6.35,.29,.02,.045,.13,.19,.24,.13,.16,-.17,.05,.19],[-5.7,.45,.02,.06,.21,.31,.39,.21,.26,-.32,.08,.31],[-4.82,.6,.02,.07,.29,.44,.52,.29,.35,-.43,.1,.44],[-3.4,.71,.02,.08,.37,.6,.62,.37,.43,-.47,.12,.6],[-2.2,.77,.025,.085,.45,.72,.68,.42,.49,-.49,.15,.72],[-1.26,.8,.03,.09,.6,.735,.74,.44,.52,-.5,.3,.735],[-1.18,.805,.03,.09,.6,.735,.745,.44,.525,-.5,.5,.46],[.4,.83,.03,.1,.6,.74,.76,.45,.55,-.52,.5,.46],[.48,.83,.03,.1,.5,.8,.76,.45,.55,-.52,.2,.8],[4.55,.82,.03,.1,.5,.8,.75,.45,.54,-.5,.2,.8],[5,.7,.03,.08,.42,.7,.63,.38,.45,-.42,.17,.7]],CM=(i,t)=>{for(let e=0;e<ao.length-1;e++){let n=ao[e],s=ao[e+1];if(i<=s[0]){let r=Math.max(0,(i-n[0])/(s[0]-n[0]));return n[t]+(s[t]-n[t])*r}}return ao[ao.length-1][t]},bf=[{z:-2.05,b:.3,by:.715,s:[.2,.76],t:[.07,.775]},{z:-1.25,b:.615,by:.73,s:[.52,.93],t:[.28,1.01]},{z:-.3,b:.63,by:.735,s:[.53,.975],t:[.33,1.055]},{z:.62,b:.61,by:.74,s:[.51,.95],t:[.31,1.03]},{z:.85,b:.5,by:.79,s:[.43,.88],t:[.25,.93]}],im=[[1.42,.33,"intake"],[1.29,.425,"lip"],[1.27,.478,"lip2"],[1.36,.483,"band"],[1.98,.483,"white"],[3.42,.48,"white2"],[3.6,.4,"step"],[3.62,.36,"rear"],[5.18,.36,"blue"],[5.32,.365,"nozzle"],[5.92,.33,"rim"],[5.92,.27,"inner"],[5.8,.265,null]],sm=[[-1.97,0,"metal"],[-1.97,.042,"metal"],[-.62,.046,"dark"],[-.62,.078,"collar"],[-.4,.078,"dark"],[-.4,.056,"glow"],[1.28,.062,"dark"],[1.28,.105,"cone"],[1.45,.17,"rib"],[1.86,.17,"white2"],[1.92,.195,"white"],[3.22,.195,"white2"],[3.3,.165,"white"],[3.92,.165,"ring"],[3.98,.185,"white"],[4.08,.185,"cap"],[4.32,.15,"dark"],[4.34,0,null]],rm=i=>{let t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+Math.hypot(i[e][0]-i[e-1][0],i[e][1]-i[e-1][1]));return t.map(e=>e/t[t.length-1])},om={W:2048,H:1280,S:160},Rf=["hull","hull2","dark","darker","metal","nose","edge","blue"],Ef=i=>[716+Rf.indexOf(i)*40,976],am={W:2048,H:1024,SW:120},lm={x:560,y:0,w:512,h:1024},cm={x:1100,y:0,w:256,h:1024},hm={cx:1520,cy:140,r:120},um={cx:1520,cy:410,r:120},Cf=["hull","hull2","dark","darker","metal","edge"],Tf=i=>[1416+Cf.indexOf(i)*40,620],Dt=(i,t,e,n,s,r)=>{i.fillStyle=t,i.fillRect(e,n,s,r)},qi=(i,t,e)=>{i.fillStyle=t,i.beginPath(),e.forEach(([n,s],r)=>r?i.lineTo(n,s):i.moveTo(n,s)),i.closePath(),i.fill()},ce=(i,t,e,n,s=!1)=>{i.strokeStyle=t,i.lineWidth=e,i.beginPath(),n.forEach(([r,o],a)=>a?i.lineTo(r,o):i.moveTo(r,o)),s&&i.closePath(),i.stroke()},Zn=(i,t,e,n,s,r,o)=>{i.strokeStyle=t,i.lineWidth=e,i.strokeRect(n,s,r,o)},Zs=(i,t,e,n,s,r=0)=>{i.beginPath(),i.arc(e,n,s,0,Math.PI*2),r?(i.strokeStyle=t,i.lineWidth=r,i.stroke()):(i.fillStyle=t,i.fill())},Yi=(i,t,e,n=0)=>Array.from({length:6},(s,r)=>[i+e*Math.cos(n+r*Math.PI/3),t+e*Math.sin(n+r*Math.PI/3)]);function lo(i,t,e,n,s,r,o,a){for(let l=0;l<o;l++){i.fillStyle=t()<.5?"rgba(0,0,0,0.035)":"rgba(255,255,255,0.05)";let c=a*(.3+t()),u=a*(.2+t()*.6);i.fillRect(e+t()*s,n+t()*r,c,u)}}function If(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function Pf(i,t=!0){let e=new sn(i);return t&&(e.colorSpace=Re),e.anisotropy=8,e}function IM(i){let{W:t,H:e,S:n}=om,s=If(t,e),r=s.getContext("2d"),o=en(11);Dt(r,i.hull,0,0,t,e),Rf.forEach(h=>Dt(r,i[h],700+Rf.indexOf(h)*40,960,32,32));let a=.013,l=(h,f,d)=>r.setTransform(n,0,0,d?-n:n,h,f);r.save(),r.beginPath(),r.rect(0,0,t,320),r.clip(),l(6.7*n,n,!1),lo(r,o,-6.7,-1,11.8,2,260,.25),Dt(r,i.hull2,-4.82,-.2,2.6,.4);for(let h of[1,-1])ce(r,i.panel,a,[[-4.82,h*.2],[-2.2,h*.2]]),ce(r,i.panel,a,[[-4.82,h*.33],[-2.25,h*.45],[-1.3,h*.6]]),ce(r,i.panel,a,[[.5,h*.45],[4.9,h*.45]]),qi(r,i.blue,[[-3.35,h*.42],[-1.35,h*.6],[-1.35,h*.68],[-3.35,h*.5]]),Dt(r,i.accent,-.22,h*.62,.7,h*.13);for(let h of[-3.6,-2.9])ce(r,i.panel,a,[[h,-.33],[h,.33]]);Dt(r,i.nose,-6.75,-1,1.93,2),ce(r,i.noseDark,.03,[[-4.82,-.7],[-4.82,.7]]);for(let h of[1,-1])ce(r,i.noseDark,a,[[-4.85,h*.27],[-6.45,h*.08]]);Dt(r,i.noseDark,-5.9,-.075,.7,.15),Dt(r,"#8a929b",-5.82,-.035,.54,.07),Dt(r,i.accent,-4.72,-.16,.74,.32),Zn(r,"rgba(120,60,10,0.5)",a,-4.72,-.16,.74,.32),Dt(r,i.blue,-2.45,-.11,.3,.22),Dt(r,i.panel,-3.3,-.04,.12,.08),Dt(r,i.darker,-1.25,-.6,1.72,1.2),Dt(r,"#3a3f46",-.2,-.22,.6,.44),Dt(r,"#4a5058",-.15,-.16,.45,.32),Dt(r,"#30343a",.3,-.18,.12,.36),Dt(r,"#2f3338",-1.18,-.46,.3,.92);for(let h=0;h<9;h++)Dt(r,h%3?i.seatLight:"#60c0ff",-1.12+h%3*.08,-.38+Math.floor(h/3)*.3,.05,.1);for(let h of[1,-1]){Dt(r,"#30343a",-.85,h*.3,.85,h*.17);for(let f=0;f<5;f++)Dt(r,f%2?i.seatLight:"#d0d8e0",-.8+f*.16,h*.36,.06,h*.05)}Dt(r,i.dark,.9,-.36,4.05,.72),Zn(r,i.darker,.02,.9,-.36,4.05,.72);for(let h of[1,-1]){ce(r,i.metal,.035,[[1,h*.29],[4.85,h*.29]]);for(let f of[1.7,2.1,3.3,3.75,4.2])Dt(r,i.darker,f,h*.06,.28,h*.18)}Dt(r,"#5a6068",1.75,-.12,.5,.24),Dt(r,"#5a6068",3.15,-.14,.45,.28);for(let h=0;h<4;h++)Dt(r,i.darker,3.95+h*.22,-.2,.14,.4);ce(r,i.darker,.02,[[1,0],[4.85,0]]);for(let h of[1,-1]){for(let f of[1,2.2,3.4])Zn(r,i.panel,a,f,h*.4,1.1,h*.45);Dt(r,i.hull2,4.55,h*.36,.45,h*.55),Dt(r,i.panel,1.4,h*.55,.3,h*.08)}ce(r,i.panel,a,[[4.55,-.9],[4.55,.9]]),r.restore(),r.save(),r.beginPath(),r.rect(0,320,t,320),r.clip(),r.setTransform(1,0,0,1,0,0),Dt(r,i.hull2,0,320,t,320),l(6.7*n,320+n,!1),lo(r,o,-6.7,-1,11.8,2,260,.25),Dt(r,i.nose,-6.75,-1,1.93,2),ce(r,i.noseDark,.03,[[-4.82,-.7],[-4.82,.7]]),Dt(r,i.noseDark,-5.6,-.05,.4,.1);for(let h of[1,-1])ce(r,i.panel,a,[[-4.75,h*.24],[4.95,h*.26]]),Dt(r,i.darker,-3.2,h*.37,2.7,h*.07),ce(r,i.panelLight,.01,[[-3.2,h*.36],[-.5,h*.36]]),Dt(r,i.dark,4.12,h*.07,.5,h*.17),Zn(r,i.panel,a,2.6,h*.3,1.5,h*.35);for(let h of[-3,-1,.5,2.3,4])ce(r,i.panel,a,[[h,-.55],[h,.55]]);Zn(r,i.panel,a,.65,-.24,1.6,.48),ce(r,i.panel,a,[[.65,0],[2.25,0]]),Dt(r,i.darker,-2.25,-.09,.42,.18),Dt(r,i.dark,-1.75,-.08,.22,.16),Zn(r,i.panel,a,-4.4,-.14,.9,.28),Dt(r,i.panel,3,-.05,.3,.1),r.restore(),r.save(),r.beginPath(),r.rect(0,640,t,304),r.clip(),l(6.7*n,640+1.15*n,!0),Dt(r,i.hull2,-6.75,-.07,12,-.7),lo(r,o,-6.7,-.75,11.8,1.9,220,.25),qi(r,i.nose,[[-6.75,1.15],[-5.08,1.15],[-5.05,.5],[-4.66,-.6],[-4.6,-.8],[-6.75,-.8]]),ce(r,i.noseDark,.025,[[-5.05,.5],[-4.66,-.6]]),ce(r,i.noseDark,a,[[-6.6,.02],[-4.86,.02]]),Dt(r,i.noseDark,-5.6,-.2,.35,.06);let c=h=>CM(h,5);qi(r,i.accent,[[-5,c(-5)-.02],[-3.9,c(-3.9)-.02],[-3.9,c(-3.9)-.08],[-5,c(-5)-.08]]),Dt(r,i.blue,-4.75,.04,.7,.21),Dt(r,i.blue,-3.4,.1,2.16,.2),Dt(r,i.blueDark,-3.4,.1,2.16,.03),Dt(r,i.accent,-.25,.04,.4,.3),Dt(r,i.accent,-.25,-.08,.4,-.18),Dt(r,i.accent,-4.5,-.15,.4,-.05),qi(r,i.edge,[[-2.65,.35],[-2,.35],[-2.1,.53],[-2.5,.53]]),r.fillStyle=i.darker,r.beginPath(),r.roundRect(-3.4,-.31,1.75,.13,.06),r.fill(),Zs(r,"#6a7079",-1.86,-.245,.04),Zs(r,"#6a7079",-1.75,-.245,.04);for(let h of[-3.6,-1.52,-.21,1.14,3,4.55])ce(r,i.panel,a,[[h,-.7],[h,1.1]]);ce(r,i.panel,a,[[-4.86,.11],[5,.13]]),ce(r,i.panel,a,[[-4.86,-.07],[5,-.07]]),ce(r,i.panel,a,[[-4.6,.36],[-1.3,.55]]),Zn(r,i.panel,a,-1.3,.2,.9,.22),Dt(r,i.panel,-1,.27,.1,.05),Dt(r,i.panel,-.85,.27,.1,.05),Dt(r,i.metal,1.2,-.42,3.8,.78);for(let h=0;h<8;h++)Dt(r,i.dark,1.5+h*.42,-.25,.26,.42);ce(r,i.darker,.02,[[1.2,.36],[5,.36]]),ce(r,i.darker,.02,[[1.2,-.42],[5,-.42]]),Dt(r,i.hull2,4.55,-.5,.45,1.3),r.restore(),r.save(),r.beginPath(),r.rect(0,944,330,304),r.clip(),l(n,944+1.15*n,!0),Dt(r,i.nose,-1,-.8,2,2),ce(r,i.noseDark,a,[[-.3,.02],[.3,.02]]),r.restore(),r.save(),r.beginPath(),r.rect(340,944,330,304),r.clip(),l(340+n,944+1.15*n,!0),Dt(r,i.hull2,-1,-.8,2,2);let u=.14;qi(r,i.dark,Yi(0,u,.52));for(let h=0;h<48;h++){let f=h/48*Math.PI*2;ce(r,h%2?i.darker:"#5a6068",.018,[[Math.cos(f)*.24,u+Math.sin(f)*.24],[Math.cos(f)*.47,u+Math.sin(f)*.47]])}return ce(r,"#6a7079",.02,Yi(0,u,.47),!0),qi(r,"#3a3f46",Yi(0,u,.25)),ce(r,"#6a7079",.02,Yi(0,u,.25),!0),qi(r,i.darker,Yi(0,u,.14)),ce(r,"#5a6068",.015,Yi(0,u,.14),!0),Dt(r,i.edge,-.16,.6,.32,.1),r.restore(),Pf(s)}function PM(i){let{W:t,H:e,SW:n}=am,s=If(t,e),r=If(t,e),o=s.getContext("2d"),a=r.getContext("2d"),l=en(23);Dt(o,i.hull,0,0,t,e),Dt(a,"#000",0,0,t,e),Cf.forEach(x=>Dt(o,i[x],1400+Cf.indexOf(x)*40,604,32,32));let c=.014,u=x=>o.setTransform(n,0,0,n,16,x-1.9*n);u(16),lo(o,l,0,1.9,4.1,3.2,160,.25);let h=x=>nm(x);Dt(o,i.hull2,0,1.9,1.3,3.2),Dt(o,i.hull,1.4,2.1,.46,1.15),Zn(o,i.panel,c,1.4,2.1,.46,1.15);for(let x of[1.48,1.6,1.72])Dt(o,i.dark,x,2.75,.06,.4);Dt(o,i.dark,1.38,3.3,.5,.95);for(let x=0;x<10;x++)for(let v=0;v<19;v++)Zs(o,i.darker,1.41+x*.047,3.33+v*.047,.014);qi(o,i.hull,[[1.38,4.25],[1.88,4.25],[1.88,4.4],[1.38,4.6]]),ce(o,i.panel,c,[[1.9,2.25],[1.9,h(1.9)]]),ce(o,i.panel,c,[[1.3,2.25],[3.7,2.25]]),ce(o,i.panel,c,[[3.7,2.25],[3.7,h(3.7)]]),ce(o,i.panel,c,[[1.9,3.55],[2.42,3.55],[2.42,h(2.42)]]),ce(o,i.panel,c,[[2.42,2.25],[2.42,2.98]]),ce(o,i.panel,c,[[.3,3],[1.3,3]]),Dt(o,i.edge,0,1.9,4.1,.24),ce(o,i.panel,c,[[0,2.14],[4.1,2.14]]),Dt(o,i.blue,2.9,2.3,.55,.84),Dt(o,i.blue,2.42,2.98,1.03,.16),ce(o,i.blueDark,c,[[2.9,2.3],[3.45,2.3],[3.45,3.14],[2.42,3.14],[2.42,2.98],[2.9,2.98]],!0),ce(o,"rgba(255,255,255,0.8)",.02,[[3.02,2.92],[3.22,2.72]]),ce(o,"rgba(255,255,255,0.8)",.02,[[3.13,2.72],[3.22,2.72],[3.22,2.81]]);let f=(x,v)=>qi(o,v,[[x,h(x)-.55],[x+.13,h(x+.13)-.55],[x+.13,h(x+.13)+.1],[x,h(x)+.1]]);f(2.5,i.accent);for(let x of[2.72,2.94,3.16])f(x,i.blue);Zn(o,i.panel,c,2.55,3.45,.22,.08),Dt(o,i.panel,2,2.5,.16,.06),Dt(o,i.hull2,3.7,1.9,.4,3.2),ce(o,i.dark,.03,[[0,h(0)-.015],[4.1,h(4.1)-.015]]),o.setTransform(1,0,0,1,0,0),o.save(),o.beginPath(),o.rect(0,420,530,400),o.clip(),Dt(o,i.hull2,0,420,530,400),u(436),lo(o,l,0,1.9,4.1,3.2,160,.25),Dt(o,i.edge,0,1.9,4.1,.24);for(let[x,v,y,M]of[[1.95,3,.6,.6],[2.85,3.15,.4,.4],[1.4,2.4,.38,.5]])Dt(o,i.dark,x,v,y,M),ce(o,i.metal,.02,[[x,v],[x+y,v]]),Dt(o,i.darker,x+.05,v+.08,y-.1,.06);Dt(o,i.accent,3.3,2.28,.1,.24),ce(o,i.panel,c,[[1.3,2.25],[3.7,2.25]]);for(let x of[1.3,2.7,3.7])ce(o,i.panel,c,[[x,2.25],[x,h(x)]]);ce(o,i.dark,.03,[[0,h(0)-.015],[4.1,h(4.1)-.015]]),o.restore();let d=(x,v,y)=>{let M=rm(v);for(let E=0;E<v.length-1;E++){let S=x.y+M[E]*x.h,b=x.y+M[E+1]*x.h;y(v[E][2],x.x,S,x.w,Math.max(1,b-S))}},p="rgba(60,66,74,0.6)";d(lm,im,(x,v,y,M,E)=>{let S={intake:i.darker,lip:i.lip,lip2:"#6f98bb",band:i.blue,white:i.hull,white2:i.hull2,step:i.dark,rear:i.engRear,blue:"#6aa8d8",nozzle:"#2e3238",rim:"#4a4f56",inner:"#1c1f23"}[x];if(Dt(o,S,v,y-.5,M,E+1),x==="band"&&(Dt(o,i.accent,v,y+E*.62,M,E*.12),Dt(o,"rgba(255,255,255,0.18)",v,y,M,E*.08),Dt(o,"rgba(0,0,0,0.25)",v,y+E*.96,M,E*.04)),x==="white"){for(let b=0;b<8;b++)Dt(o,p,v+b/8*M,y,2,E);Dt(o,p,v,y+E*.45,M,2);for(let b of[.25,.75])Dt(o,i.dark,v+(b-.035)*M,y+E*.08,.07*M,E*.12),Zn(o,p,2,v+(b-.07)*M,y+E*.55,.14*M,E*.3),Dt(o,i.dark,v+(b-.025)*M,y+E*.82,.05*M,E*.1);Dt(o,i.dark,v+.47*M,y+E*.2,.06*M,E*.5),lo(o,l,v,y,M,E,60,18)}if(x==="rear"){for(let b=0;b<12;b++)Dt(o,"rgba(30,34,40,0.6)",v+b/12*M,y,2,E);for(let b of[.2,.55,.85])Dt(o,"rgba(30,34,40,0.6)",v,y+b*E,M,2);for(let b of[.25,.75])Zn(o,"rgba(160,170,180,0.5)",2,v+(b-.06)*M,y+E*.28,.12*M,E*.22)}if(x==="blue"&&Dt(o,"rgba(255,255,255,0.3)",v,y+E*.2,M,E*.2),x==="nozzle")for(let b=0;b<E;b+=7)Dt(o,"#454a51",v,y+b,M,3);x==="inner"&&Dt(a,"#103050",v,y,M,E)}),d(cm,sm,(x,v,y,M,E)=>{let S={metal:"#a3aab2",dark:"#3a3f46",collar:"#5c636c",glow:i.glowCol,cone:"#4a5058",rib:"#3a3f46",white:i.hull,white2:i.hull2,ring:"#3a3f46",cap:i.hull2}[x];if(Dt(o,S,v,y-.5,M,E+1),x==="glow"){Dt(a,i.glowEm,v,y,M,E);for(let b of[.2,.7])Dt(o,"#e8f8ff",v+b*M,y,.1*M,E),Dt(a,"#8ad4ff",v+b*M,y,.1*M,E)}if(x==="rib")for(let b=0;b<E;b+=8)Dt(o,"#8a929b",v,y+b,M,3);if(x==="white"){for(let b of[0,.25,.5,.75])Dt(o,p,v+b*M,y,2,E);Dt(o,p,v,y+E*.5,M,2);for(let b of[.25,.75])Zn(o,p,2,v+(b-.08)*M,y+E*.12,.16*M,E*.3),Dt(o,i.dark,v+(b-.03)*M,y+E*.62,.06*M,E*.2)}});let _=hm;Zs(o,"#24282d",_.cx,_.cy,_.r+4);for(let x=0;x<40;x++){let v=x/40*Math.PI*2;o.strokeStyle=x%2?"#3c4248":"#4c535b",o.lineWidth=3,o.beginPath(),o.moveTo(_.cx+Math.cos(v)*28,_.cy+Math.sin(v)*28),o.lineTo(_.cx+Math.cos(v+.25)*_.r,_.cy+Math.sin(v+.25)*_.r),o.stroke()}Zs(o,"#5a6068",_.cx,_.cy,_.r*.98,6),Zs(o,"#6a7079",_.cx,_.cy,30);let g=um;o.setTransform(1,0,0,1,0,0),Zs(o,"#1c2a3a",g.cx,g.cy,g.r+4);let m=(x,v,y,M)=>{let E=x.createRadialGradient(g.cx,g.cy,0,g.cx,g.cy,g.r);return E.addColorStop(0,v),E.addColorStop(.55,y),E.addColorStop(1,M),E};o.fillStyle=m(o,"#ffffff",i.glowCol,"#3a7fc0"),o.beginPath(),Yi(g.cx,g.cy,g.r*.92).forEach(([x,v],y)=>y?o.lineTo(x,v):o.moveTo(x,v)),o.closePath(),o.fill(),ce(o,"rgba(20,40,70,0.6)",3,Yi(g.cx,g.cy,g.r*.62),!0);for(let x=0;x<24;x++){let v=x/24*Math.PI*2;ce(o,"rgba(30,60,100,0.35)",2,[[g.cx+Math.cos(v)*g.r*.62,g.cy+Math.sin(v)*g.r*.62],[g.cx+Math.cos(v)*g.r*.88,g.cy+Math.sin(v)*g.r*.88]])}return a.fillStyle=m(a,"#ffffff",i.glowEm,"#0a2a50"),a.beginPath(),Yi(g.cx,g.cy,g.r*.92).forEach(([x,v],y)=>y?a.lineTo(x,v):a.moveTo(x,v)),a.closePath(),a.fill(),{map:Pf(s),emissiveMap:Pf(r)}}var Ha=new w,Ah=new w,Rh=new w,j0=new w,tm=new w,LM=new w;function Un(i,t,e,n){let s=i.attributes.position,r=new Float32Array(s.count*2);for(let o=0;o<s.count;o+=3){Ha.fromBufferAttribute(s,o),Ah.fromBufferAttribute(s,o+1),Rh.fromBufferAttribute(s,o+2),j0.subVectors(Ah,Ha).cross(LM.subVectors(Rh,Ha)).normalize(),tm.copy(Ha).add(Ah).add(Rh).multiplyScalar(1/3);for(let a=0;a<3;a++){let[l,c]=n(j0,tm,a===0?Ha:a===1?Ah:Rh);r[(o+a)*2]=l/t,r[(o+a)*2+1]=1-c/e}}return i.setAttribute("uv",new Ee(r,2)),i}var ci=i=>{let t=i.index?i.toNonIndexed():i;return t.deleteAttribute("uv"),t},hi=(i,t,e,n)=>i.translate(t,e,n);function DM(i,t=!0,e=!0){let n=[],s=(a,l)=>{let c=i[a],u=c.pts[(l+c.pts.length)%c.pts.length];return[u[0],u[1],c.z]};for(let a=0;a<i.length-1;a++)for(let l=0;l<i[a].pts.length;l++){let c=s(a,l),u=s(a+1,l),h=s(a+1,l+1),f=s(a,l+1);n.push(...c,...u,...f,...u,...h,...f)}let r=(a,l)=>{let c=i[a].pts.length,u=0,h=0;for(let d of i[a].pts)u+=d[0]/c,h+=d[1]/c;let f=[u,h,i[a].z];for(let d=0;d<c;d++)n.push(...f,...l?s(a,d+1):s(a,d),...l?s(a,d):s(a,d+1))};t&&r(0,!1),e&&r(i.length-1,!0);let o=new le;return o.setAttribute("position",new Wt(n,3)),o.computeVertexNormals(),o}function Lf(i,t,e,n,s,r,o){let a=rm(i),l=[],c=[],u=[];for(let f=0;f<i.length-1;f++){let[d,p]=i[f],[_,g]=i[f+1],m=Math.hypot(_-d,g-p)||1,x=(_-d)/m,v=-(g-p)/m,y=1-(s.y+a[f]*s.h)/o,M=1-(s.y+a[f+1]*s.h)/o;for(let E=0;E<n;E++){let S=E/n*Math.PI*2,b=(E+1)/n*Math.PI*2,D=(s.x+E/n*s.w)/r,P=(s.x+(E+1)/n*s.w)/r,F=[t+p*Math.cos(S),e+p*Math.sin(S),d,S,D,y],H=[t+p*Math.cos(b),e+p*Math.sin(b),d,b,P,y],$=[t+g*Math.cos(b),e+g*Math.sin(b),_,b,P,M],N=[t+g*Math.cos(S),e+g*Math.sin(S),_,S,D,M];for(let q of[F,H,N,H,$,N])l.push(q[0],q[1],q[2]),c.push(x*Math.cos(q[3]),x*Math.sin(q[3]),v),u.push(q[4],q[5])}}let h=new le;return h.setAttribute("position",new Wt(l,3)),h.setAttribute("normal",new Wt(c,3)),h.setAttribute("uv",new Wt(u,2)),h}var Ch=null;function NM(){if(Ch)return Ch;let{W:i,H:t,S:e}=om,n=ao.map(([l,c,u,h,f,d,p,_,g,m,x,v])=>{let y=[[x,v],[f,d],[p,_],[c,u+h],[c,u-h],[g,m]];return{z:l,pts:[...y,...y.slice().reverse().map(([M,E])=>[-M,E])]}}),s=DM(n),r=l=>()=>Ef(l);Un(s,i,t,(l,c,u)=>{let h=Math.abs(l.x),f=Math.abs(l.y),d=Math.abs(l.z);return Math.abs(c.x)<.59&&c.y>.42&&c.y<.85&&c.z>-1.32&&c.z<.52&&f<.9?Ef("darker"):d>h&&d>f?c.z>4.7?[340+(u.x+1)*e,944+(1.15-u.y)*e]:c.z<-4.6?[(u.x+1)*e,944+(1.15-u.y)*e]:Ef("hull2"):f>=h?[(u.z+6.7)*e,(l.y>0?0:320)+(u.x+1)*e]:[(u.z+6.7)*e,640+(1.15-u.y)*e]});let o=[s];for(let[l,c]of[[1.35,.2],[2.72,.18]]){o.push(Un(ci(hi(new oe(c+.05,c+.07,.08,16),0,.82,l)),i,t,r("darker")));let u=ci(new Ie(c,16,6,0,Math.PI*2,0,Math.PI/2));u.scale(1,.75,1),o.push(Un(hi(u,0,.86,l),i,t,r("metal"))),o.push(Un(ci(hi(new oe(c*.45,c*.45,.04,12),0,.86+c*.75,l)),i,t,r("dark")))}for(let l of[1,-1]){let c=ci(new oe(.035,.035,3.8,6));c.rotateX(Math.PI/2),o.push(Un(hi(c,l*.29,.81,2.9),i,t,r("metal")))}let a=Lf([[4.98,.56,0],[5.07,.55,0],[5.07,.47,0],[4.99,.46,null]],0,.14,6,{x:812,y:966,w:8,h:20},i,t);return a.deleteAttribute("normal"),a.computeVertexNormals(),o.push(a),Ch=Ue(o.map(l=>(l.attributes.normal||l.computeVertexNormals(),l))),Ch}var Ih=null,wf=null;function UM(){if(Ih)return[Ih,wf];let i=bf.map(o=>({z:o.z,pts:[[o.b,o.by],o.s,o.t,[-o.t[0],o.t[1]],[-o.s[0],o.s[1]],[-o.b,o.by]]}));Ih=ds(i);let t=[],e=(o,a,l)=>[o*1.025,.6+(a-.6)*1.03,l],n=new Ce,s=(o,a,l)=>{let c=new w(...o),u=new w(...a),h=new _e(l,l,c.distanceTo(u)+l*.6);n.position.copy(c).add(u).multiplyScalar(.5),n.lookAt(u),n.updateMatrix(),h.applyMatrix4(n.matrix),t.push(h)},r=bf.map(o=>[e(o.b,o.by,o.z),e(o.s[0],o.s[1],o.z),e(o.t[0],o.t[1],o.z),e(-o.t[0],o.t[1],o.z),e(-o.s[0],o.s[1],o.z),e(-o.b,o.by,o.z)]);for(let o of[1,2,3,4])for(let a=0;a<5;a++)s(r[o][a],r[o][a+1],o===1?.055:.045);for(let o=0;o<bf.length-1;o++)for(let a=0;a<6;a++)s(r[o][a],r[o+1][a],a===0||a===5?.06:.04);return wf=Ue(t),[Ih,wf]}var Ph=null;function FM(){if(Ph)return Ph;let{W:i,H:t,SW:e}=am,n=f=>()=>Tf(f),s=[],r=f=>{let d=Q0(f),p=RM,_=nm(f);return{z:f,pts:[[-p,0],[-(p+.16),d],[-(_-.12),d*.65],[-_,0],[-(_-.12),-d*.65],[-(p+.16),-d]]}},o=ds([r(0),r(Df)]);o.rotateY(Math.PI/2);let a=(f,d,p)=>Math.abs(f.y)>.7?[16+p.x*e,(f.y>0?16:436)+(p.z-1.9)*e]:Tf("edge");s.push(Un(o,i,t,a));let l=ci(new _e(.46,.13,1.15));s.push(Un(hi(l,1.63,Q0(1.55)+.05,2.675),i,t,(f,d,p)=>f.y>.7?[16+p.x*e,16+(p.z-1.9)*e]:Tf("hull2"))),s.push(Lf(im,Yn.x,Yn.y,24,lm,i,t));let c=(f,d,p,_)=>{let g=ci(new ke(f,24));return p&&g.rotateY(Math.PI),hi(g,Yn.x,Yn.y,d),Un(g,i,t,(m,x,v)=>[_.cx+(v.x-Yn.x)/f*_.r,_.cy-(v.y-Yn.y)/f*_.r])};s.push(c(.33,1.42,!0,hm)),s.push(c(.265,5.8,!1,um));let u=ci(new mi(.085,.2,12));u.rotateX(-Math.PI/2),s.push(Un(hi(u,Yn.x,Yn.y,1.32),i,t,n("metal")));for(let f=0;f<3;f++){let d=ci(new _e(.26,.045,.025));d.translate(.16,0,0),d.rotateZ(Math.PI/2+f*Math.PI*2/3),s.push(Un(hi(d,Yn.x,Yn.y,1.37),i,t,n("metal")))}s.push(Lf(sm,Ei.x,Ei.y,14,cm,i,t));let h=ci(new mi(.03,.5,8));h.rotateX(-Math.PI/2),s.push(Un(hi(h,Ei.x,Ei.y,-2.22),i,t,n("metal")));for(let f=0;f<3;f++){let d=Math.PI/2+f*Math.PI*2/3,p=ci(new _e(.13,.03,.04));p.translate(.065,0,0),p.rotateZ(d),s.push(Un(hi(p,Ei.x,Ei.y,-1.97),i,t,n("metal")));let _=ci(new _e(.026,.026,.34));_.rotateX(0),_.translate(.125,0,-.15),_.rotateZ(d),s.push(Un(hi(_,Ei.x,Ei.y,-1.97),i,t,n("metal")))}return Ph=Ue(s),Ph}var Af={};function OM(i){if(!Af[i]){let t=em[i];Af[i]={hull:IM(t),quarter:PM(t)}}return Af[i]}function BM(i){let t=em[i],e=OM(i),n=new me,s=new qt({map:e.hull,metalness:.25,roughness:.5}),r=new qt({map:e.quarter.map,emissiveMap:e.quarter.emissiveMap,emissive:16777215,emissiveIntensity:1.2,metalness:.3,roughness:.48}),o=new qt({color:t.glass,metalness:.6,roughness:.08,emissive:t.glassEm,transparent:!0,opacity:.86,flatShading:!0}),a=new qt({color:t.frame,metalness:.35,roughness:.45});n.add(new St(NM(),s));let[l,c]=UM(),u=new St(l,o);u.renderOrder=1;let h=new St(c,a);n.add(u,h),n.userData.canopyParts=[u,h];let f=FM(),d=[],p=[],_=[];for(let x of[1,-1])for(let v of[1,-1]){let y=new me;y.position.set(x*K0.x,v*K0.y,0),y.userData.sign=x*v,n.add(y),d.push(y);let M=new St(f,r);M.scale.set(x,v,1),y.add(M);let E=$e(t.flame,1.6);E.position.set(x*Yn.x,v*Yn.y,6.3),y.add(E),p.push(E);let S=new Ce;S.position.set(x*Ei.x,v*Ei.y,AM),y.add(S),_.push(S)}let g=_.map(()=>new w),m=-1;return n.userData.setFoil=x=>{if(Math.abs(x-m)<1e-4)return;m=x;let v=J0+(wM-J0)*x;for(let y of d)y.rotation.z=y.userData.sign*v,y.updateMatrix();_.forEach((y,M)=>g[M].copy(y.position).applyMatrix4(y.parent.matrix))},n.userData.setFoil(1),n.userData.foil=1,n.userData.engines=p,n.userData.muzzles=[g[0],g[3],g[1],g[2]],n.userData.missileMuzzle=new w(0,-.62,-2),n}function Nf(i="leader"){return BM(i==="wing"?"wing":"leader")}var zM=[[0,-6],[.3,-5.72],[.55,-5.25],[.76,-4.8],[.92,-4.3],[1.03,-3.75],[1.14,-3.2],[1.26,-2.6],[1.4,-2.1],[1.62,-1.8],[1.96,-1.52],[2.36,-.98],[2.89,-.2],[3.42,.36],[3.98,.88],[4.54,1.38],[5.07,1.86],[5.45,2.12],[5.75,2.42],[5.95,2.78],[6.07,3.15],[6.12,3.45]],HM=[[0,5],[1,4.85],[2.3,4.5],[2.6,4.42],[3.2,3.72],[3.76,3.16],[4.4,3.5],[5,3.95],[5.5,4.3],[5.85,4.52],[6.04,4.62],[6.1,4.45],[6.12,4.1]],kM=[[0,-.14],[.8,-.06],[1.5,.12],[2.2,.24],[3,.2],[3.8,.08],[4.6,-.08],[5.4,-.28],[6.12,-.48]],GM=[[0,.07],[1,.08],[1.5,.22],[2.2,.32],[3,.3],[4,.22],[5,.14],[5.8,.08],[6.12,.04]];function Nh(i,t){if(t<=i[0][0])return i[0][1];for(let e=0;e<i.length-1;e++){let n=i[e],s=i[e+1];if(t<=s[0])return n[1]+(s[1]-n[1])*((t-n[0])/(s[0]-n[0]))}return i[i.length-1][1]}var $s=null;function gm(i){if(!$s){$s=new Rs(zM.map(e=>new dt(e[0],e[1]))).getPoints(400).map(e=>[e.x,e.y]);for(let e=1;e<$s.length;e++)$s[e][0]=Math.max($s[e][0],$s[e-1][0]+1e-5)}return Nh($s,i)}var $n=2048,Jn=1024,fm=80,dm=6.4,pm=[[0,0],[Jn,0],[0,Jn],[Jn,Jn]];function Ga(i,t,e,n){let s,r;i===0||i===1?(s=t,r=n):i===2?(s=n,r=-e):(s=t,r=-e);let o=Math.min(Jn-2,Math.max(2,(s+dm)*fm)),a=Math.min(Jn-2,Math.max(2,(r+dm)*fm));return[pm[i][0]+o,pm[i][1]+a]}var Lh=new w,Uf=new w,Ff=new w,ka=new w,VM=new w;function xm(i,t=!1){let e=i.attributes.position,n=new Float32Array(e.count*2);for(let s=0;s<e.count;s+=3){Lh.fromBufferAttribute(e,s),Uf.fromBufferAttribute(e,s+1),Ff.fromBufferAttribute(e,s+2),ka.subVectors(Uf,Lh).cross(VM.subVectors(Ff,Lh));let r=Math.abs(ka.x),o=Math.abs(ka.y),a=Math.abs(ka.z),l;t||o>=Math.max(r,a)*.9?l=ka.y>=0?0:1:l=r>=a?2:3;for(let c=0;c<3;c++){let u=c===0?Lh:c===1?Uf:Ff,[h,f]=Ga(l,u.x,u.y,u.z);n[(s+c)*2]=h/$n,n[(s+c)*2+1]=1-f/$n}}return i.setAttribute("uv",new Ee(n,2)),i}var xs=null;function WM(){if(xs)return xs;let i={top:(o,a)=>Ga(0,o,0,a),bot:(o,a)=>Ga(1,o,0,a),side:(o,a)=>Ga(2,0,a,o),front:(o,a)=>Ga(3,o,a,0)},t=(o,a,l,c)=>{o.beginPath(),l.forEach((u,h)=>{let[f,d]=a(u[0],u[1]);h?o.lineTo(f,d):o.moveTo(f,d)}),c&&o.closePath()},e=o=>o.map(a=>[-a[0],a[1]]),n=[];for(let o=.5;o<=6.1;o+=.05)n.push([o,gm(o)]);let s=(o,a,l=.5,c=6.1)=>{let u=[];for(let h=0;h<n.length;h++){let f=n[h];if(f[0]<l||f[0]>c)continue;let d=n[Math.min(n.length-1,h+1)],p=n[Math.max(0,h-1)],_=d[0]-p[0],g=d[1]-p[1],m=Math.hypot(_,g)||1;_/=m,g/=m;let x=(f[0]-.5)/5.6,v=o+(a-o)*x;u.push([f[0]-g*v,f[1]+_*v])}return u},r=(o,a)=>{let l=en(7);if(a)o.fillStyle="#000",o.fillRect(0,0,$n,$n);else{o.fillStyle="#561b19",o.fillRect(0,0,$n,$n),o.fillStyle="#a24a47",o.fillRect(Jn,0,Jn,Jn),o.fillStyle="#6c2523",o.fillRect(0,Jn,Jn,Jn);for(let m=0;m<9e3;m++){let x=l()*$n,v=l()*$n,y=2+l()*26,M=2+l()*10;o.fillStyle=l()<.5?"rgba(40,6,6,0.07)":"rgba(255,140,120,0.05)",o.fillRect(x,v,y,M)}}let c=(m,x,v=!1,y=2)=>{a||(t(o,m,x,v),o.strokeStyle="rgba(55,10,10,0.85)",o.lineWidth=y,o.stroke(),o.save(),o.translate(1.5,1.5),t(o,m,x,v),o.strokeStyle="rgba(255,150,130,0.18)",o.lineWidth=1,o.stroke(),o.restore())},u=(m,x,v,y=null)=>{a||(t(o,m,x,!0),o.fillStyle=v,o.fill(),y&&(o.strokeStyle=y,o.lineWidth=2,o.stroke()))},h=(m,x,v=5)=>{a?(o.save(),o.shadowColor="#ff2010",o.shadowBlur=14,t(o,m,x,!1),o.strokeStyle="#ff2a12",o.lineWidth=v+2,o.lineCap="round",o.lineJoin="round",o.stroke(),o.restore(),t(o,m,x,!1),o.strokeStyle="#ffb49a",o.lineWidth=Math.max(1.5,v*.4),o.stroke()):(t(o,m,x,!1),o.strokeStyle="#ff6a50",o.lineWidth=v,o.lineCap="round",o.stroke())},f=m=>{m(x=>x),m(e)},d=i.top;f(m=>{let x=s(-.03,-.03,.5,6.05),v=s(.22,.42,.5,6);u(d,m([...x,...v.reverse()]),"#38383d","rgba(20,20,24,0.9)"),a||(t(o,d,m(s(.2,.4,.5,5.95)),!1),o.strokeStyle="rgba(120,120,130,0.5)",o.lineWidth=2,o.stroke()),c(d,m(s(1.25,1.05,2.2,5.6))),c(d,m([[2.35,4.05],[3.3,3.25],[3.76,2.75],[4.5,3.05],[5.2,3.6],[5.75,4]])),c(d,m([[3.3,3.25],[3.55,3.7]])),c(d,m([[4.5,3.05],[4.4,3.5]])),c(d,m([[3,.9],[3.05,3.5]])),c(d,m([[4.55,1.85],[4.6,3.1]])),c(d,m([[5.55,2.6],[5.7,4]])),c(d,m([[2.25,-.4],[2.3,4]])),c(d,m([[.3,-.9],[.3,4.9]])),c(d,m([[.62,-4.6],[.78,-1.2]])),c(d,m([[0,.6],[.3,.6]])),c(d,m([[0,2.6],[.3,2.6]])),c(d,m([[0,4.2],[.3,4.2]])),c(d,m([[1.15,1.7],[1.8,1.7],[1.8,2.75],[1.15,2.75]]),!0),c(d,m([[1.1,3.2],[1.9,3.2]])),c(d,m([[.78,4.35],[2.2,4.35]])),u(d,m([[.75,4.72],[2.25,4.72],[2.25,5.1],[.75,5.1]]),"#3a3a40"),u(d,m([[2.1,1],[2.28,1.1],[2.28,2.5],[2.1,2.6]]),"#36363c"),h(d,m([[.62,-1.35],[.5,-.2],[.42,.9],[.38,1.5]])),h(d,m([[2.02,-1.1],[2.25,-.6],[2.5,-.15],[2.66,.12]])),h(d,m([[2.73,.22],[3.4,.75],[4.08,1.27]])),h(d,m([[2.78,.3],[2.88,.9],[2.94,1.43]])),h(d,m([[.7,-4.95],[.8,-4.3]]),4),h(d,m([[6.08,2.95],[6.12,3.5]]),6),h(d,m([[2.12,1.6],[2.12,2.15]]),3),h(d,m([[.3,3.3],[.3,3.65]]),3)});let p=i.bot;f(m=>{let x=s(-.03,-.03,.5,6.05),v=s(.22,.42,.5,6);u(p,m([...x,...v.reverse()]),"#38383d","rgba(20,20,24,0.9)"),c(p,m(s(1.25,1.05,2.2,5.6))),c(p,m([[2.35,4.05],[3.3,3.25],[3.76,2.75],[4.5,3.05],[5.2,3.6],[5.75,4]])),c(p,m([[3,.9],[3.05,3.5]])),c(p,m([[4.55,1.85],[4.6,3.1]])),c(p,m([[.45,-4.4],[.45,4.9]])),c(p,m([[0,-3],[.45,-3]])),c(p,m([[0,-1],[.45,-1]])),c(p,m([[0,1.2],[.45,1.2]])),c(p,m([[0,3.4],[.45,3.4]])),c(p,m([[1.1,1.6],[1.95,1.6],[1.95,3],[1.1,3]]),!0),u(p,m([[1,-.6],[1.75,-.75],[2.15,-.3],[2.1,.9],[1.1,1.05],[.95,.4]]),"#3c3c42","#202024"),u(p,m([[1.15,-.4],[1.7,-.5],[1.98,-.2],[1.95,.75],[1.2,.85],[1.1,.3]]),"#0e0e10"),u(p,m([[.75,4.72],[2.25,4.72],[2.25,5.1],[.75,5.1]]),"#3a3a40"),h(p,m(s(.45,.5,2.2,3.05))),h(p,m(s(.45,.5,3.75,5.75))),h(p,m([[.74,-4.8],[.74,-4.35]]),5),h(p,m([[1.68,3.45],[1.68,3.7]]),5),h(p,m([[6.08,2.85],[6.12,3.4]]),6)});let _=i.side;u(_,[[-5.6,-.12],[-3.5,-.05],[-1,-.02],[1,.1],[2.8,.45],[3.6,.55],[3.6,.3],[2.6,.15],[.8,-.2],[-1.2,-.3],[-3.6,-.32],[-5.4,-.3]],"#3a3a40","rgba(20,20,24,0.9)"),u(_,[[2.95,1.2],[3.25,1.2],[4.95,2.45],[4.75,2.55]],"#3a3a40"),u(_,[[4.72,-.7],[5.1,-.7],[5.1,1],[4.72,1]],"#3a3a40"),u(_,[[3.1,-.65],[3.35,-.65],[4.4,-1.6],[4.15,-1.7]],"#3a3a40"),c(_,[[-4.4,.55],[-4.2,.05],[-1.4,0],[-1,.75]]),c(_,[[-.6,.5],[3.4,.55]]),c(_,[[.5,-.5],[.5,.4]]),c(_,[[2,-.5],[2,.6]]),c(_,[[3.6,-.5],[3.6,.9]]),c(_,[[1,.8],[2.4,.8],[2.4,1.05],[1,1.05]],!0),h(_,[[-1.05,1.28],[.2,1.3],[1.1,1.26]]),h(_,[[-1,.56],[.5,.55]]),h(_,[[.7,.16],[2,.08],[3.4,-.08]]),h(_,[[-4.75,-.12],[-4.4,-.12]],7),h(_,[[3.95,-.75],[4.2,-.75]],6),h(_,[[1.5,.95],[1.9,.95]],4);let g=i.front;f(m=>{c(g,m([[.35,.6],[.35,-.7]])),h(g,m([[.5,-.25],[.62,-.25]]),7),h(g,m([[.98,.2],[1.1,.16]]),6)})};xs={map:vn($n,$n,o=>r(o,!1)),emissive:vn($n,$n,o=>r(o,!0))};for(let o of[xs.map,xs.emissive])o.wrapS=o.wrapT=zn;return xs.nozzle=vn(128,128,o=>{let a=o.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,"#fff2e0"),a.addColorStop(.22,"#ffa080"),a.addColorStop(.55,"#ff3a20"),a.addColorStop(.85,"#a01008"),a.addColorStop(1,"#300404"),o.fillStyle=a,o.fillRect(0,0,128,128)}),xs.canopy=vn(256,512,(o,a,l)=>{let c=o.createLinearGradient(0,0,a,0);c.addColorStop(0,"#300808"),c.addColorStop(.3,"#7a201e"),c.addColorStop(.5,"#963430"),c.addColorStop(.7,"#7a201e"),c.addColorStop(1,"#300808"),o.fillStyle=c,o.fillRect(0,0,a,l),o.fillStyle="rgba(40,6,6,0.75)",o.beginPath(),o.ellipse(a/2,l*.6,a*.17,l*.13,0,0,Math.PI*2),o.fill(),o.fillRect(a*.36,l*.66,a*.28,l*.12),o.fillStyle="rgba(30,4,4,0.8)",o.fillRect(a*.3,l*.3,a*.4,l*.07),o.fillStyle="#ff6040";for(let u of[.38,.5,.62])o.fillRect(a*u-4,l*.32,8,6);o.fillStyle="rgba(255,200,190,0.25)",o.fillRect(a*.62,l*.08,a*.05,l*.5)}),xs}function On(i){let t=i.index?i.toNonIndexed():i;t.attributes.normal||t.computeVertexNormals(),t.attributes.uv||t.setAttribute("uv",new Ee(new Float32Array(t.attributes.position.count*2),2));for(let e of Object.keys(t.attributes))e!=="position"&&e!=="normal"&&e!=="uv"&&t.deleteAttribute(e);return t.clearGroups(),t}function XM(i){let t=On(i.clone());t.applyMatrix4(new se().makeScale(-1,1,1));for(let e of["position","normal","uv"]){let n=t.attributes[e],s=n.itemSize,r=n.array;for(let o=0;o<n.count;o+=3)for(let a=0;a<s;a++){let l=r[(o+1)*s+a];r[(o+1)*s+a]=r[(o+2)*s+a],r[(o+2)*s+a]=l}}return t}var we=i=>[On(i),XM(i)],co=(i,t=0,e={})=>ai(i,e).translate(t,0,0);function Fn(i,t=16){let e=new Is(i.map(n=>new dt(n[0],n[1])).reverse(),t);return e.rotateX(Math.PI/2),e}function Of(i,t,e,n,s,r,o=!1){let a=new En;for(let c=0;c<=32;c++){let[u,h]=Ws({hw:i,top:t,bot:-t,n:e},c/32);c?a.lineTo(u,h):a.moveTo(u,h)}let l=new Ls(a);return o||l.rotateY(Math.PI),l.translate(n,s,r),l}function mm(i,t,e,n){let s=new En;e.forEach((c,u)=>u?s.lineTo(c[0],c[1]):s.moveTo(c[0],c[1])),s.closePath();let r=new xi(s,{depth:n,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:1});r.translate(0,0,-n/2);let o=new w(0,0,1),a=new w(t[0],t[1],0).normalize(),l=new w().crossVectors(o,a);return r.applyMatrix4(new se().makeBasis(o,a,l).setPosition(i[0],i[1],0)),r}var Bf=null;function qM(){if(Bf)return Bf;let i=[];for(let u=0;u<5.95;u+=.15)i.push(u);i.push(6,6.05,6.09,6.12);let t=[...i.slice(1).reverse().map(u=>-u),...i],e=12,n=[],s=[],r=u=>Math.sqrt(u)*(1-u)/.385,o=[],a=[];for(let u of t){let h=Math.abs(u),f=gm(h),d=Nh(HM,h),p=Nh(kM,h),_=Nh(GM,h),g=n.length/3;for(let x=0;x<=e;x++){let v=(1-Math.cos(Math.PI*x/e))/2;n.push(u,p+_*r(v),f+v*(d-f))}let m=n.length/3;for(let x=0;x<=e;x++){let v=(1-Math.cos(Math.PI*x/e))/2;n.push(u,p-_*.85*r(v),f+v*(d-f))}o.push(g),a.push(m)}for(let u=0;u<t.length-1;u++)for(let h=0;h<e;h++){let f=o[u]+h,d=o[u+1]+h,p=d+1,_=f+1;s.push(f,_,d,d,_,p),f=a[u]+h,d=a[u+1]+h,p=d+1,_=f+1,s.push(f,d,_,d,p,_)}let l=t.length-1;for(let u=0;u<e;u++){let h=o[l]+u,f=a[l]+u;s.push(h,h+1,f,h+1,f+1,f),h=o[0]+u,f=a[0]+u,s.push(h,f,h+1,h+1,f,f+1)}let c=new le;return c.setAttribute("position",new Wt(n,3)),c.setIndex(s),c.computeVertexNormals(),c=On(c),xm(c,!0),Bf=c,c}var YM=[{z:-6,hw:.03,top:-.07,bot:-.13,n:2},{z:-5.75,hw:.24,top:.1,bot:-.27,n:2.2},{z:-5.3,hw:.44,top:.34,bot:-.42,n:2.3}],ZM=[{z:-5.3,hw:.44,top:.34,bot:-.42,n:2.3},{z:-4.6,hw:.64,top:.58,bot:-.55,n:2.4},{z:-3.6,hw:.84,top:.78,bot:-.66,n:2.5},{z:-2.4,hw:.95,top:.88,bot:-.78,n:2.6},{z:-1,hw:.95,top:1.12,bot:-.84,n:2.6},{z:.5,hw:.85,top:1.12,bot:-.84,n:2.6},{z:2.5,hw:.75,top:1.04,bot:-.76,n:2.6},{z:4.4,hw:.7,top:.9,bot:-.64,n:2.6},{z:5,hw:.62,top:.72,bot:-.55,n:2.6},{z:5.12,hw:.52,top:.64,bot:-.5,n:2.6}],zf=[{z:-4.85,hw:.1,top:.6,bot:.38,n:2},{z:-4.35,hw:.52,top:.98,bot:.38,n:2.2},{z:-3.5,hw:.74,top:1.36,bot:.42,n:2.3},{z:-2.6,hw:.78,top:1.5,bot:.48,n:2.3},{z:-1.8,hw:.72,top:1.47,bot:.55,n:2.3},{z:-1.25,hw:.52,top:1.32,bot:.6,n:2.2},{z:-.95,hw:.18,top:1.16,bot:.7,n:2}],Ti=1.5,$M=[{z:-.45,hw:.56,top:.45,bot:-.5,n:2.6},{z:.2,hw:.7,top:1,bot:-.72,n:2.6},{z:1.2,hw:.74,top:1.22,bot:-.8,n:2.6},{z:3.8,hw:.74,top:1.2,bot:-.76,n:2.6},{z:4.8,hw:.7,top:.98,bot:-.64,n:2.6},{z:5.05,hw:.66,top:.85,bot:-.55,n:2.6}],ho=.15,Js={x:1.57,y:-.02,muzzle:-3.5},Ks={x:3.55,y:-.56,muzzle:-.42},Dh=null;function JM(){if(Dh)return Dh;let i=[],t=[],e=[],n=[],s=[],r=[],o=[];i.push(On(co(ZM,0,{capStart:!1}))),t.push(On(co(YM,0,{capEnd:!1})));{let x=co(zf),v=x.attributes.position,y=x.attributes.uv;for(let M=0;M<v.count;M++)y.setXY(M,(v.getX(M)+.8)/1.6,1-(v.getZ(M)+4.9)/4);s.push(On(x))}let a=(x,v,y=!1)=>On(new Ds(new gi(x,y),Math.max(8,x.length*4),v,5,y)),l=(x,v,y=1.03)=>{let M=oi(zf,x),[E,S]=Ws(M,v),b=(M.top+M.bot)/2;return new w(E*y,b+(S-b)*y,x)};for(let x of[-3.75,-2.45,-1.4]){let v=[];for(let y=.2;y<=.801;y+=.05)v.push(l(x,y));t.push(a(v,.08))}for(let x of[.38,.62]){let v=[];for(let y=-4.15;y<=-1.05;y+=.25)v.push(l(y,x));t.push(a(v,.04))}{let x=[],v=[];for(let M=-4.6;M<=-1;M+=.2)v.push(M);let y=(M,E)=>{let S=oi(zf,M),b=S.bot+(S.top-S.bot)*.22;return new w(E*jr(S,b)*1.02,b,M)};for(let M of v)x.push(y(M,1));x.push(new w(0,.86,-.86));for(let M of v.slice().reverse())x.push(y(M,-1));x.push(new w(0,.55,-4.8)),t.push(a(x,.12,!0))}let c=qM();i.push(...we(co($M,Ti)));let u=[{z:-.62,hw:.6,top:.38,bot:-.56,n:2.4},{z:-.4,hw:.6,top:.42,bot:-.56,n:2.4}];t.push(...we(co(u,Ti,{capStart:!1,capEnd:!1}))),n.push(...we(Of(.48,.27,2.2,Ti,-.3,-.5)));let h=[{z:-.1,hw:.6,top:1.34,bot:.66,n:2.4},{z:.5,hw:.64,top:1.32,bot:.7,n:2.4},{z:1.05,hw:.6,top:1.26,bot:.75,n:2.4},{z:1.4,hw:.5,top:1.2,bot:.8,n:2.4}];t.push(...we(co(h,Ti,{capStart:!1}))),n.push(...we(Of(.5,.27,2.4,Ti,1,-.08))),i.push(...we(mm([1.72,1],[.4,.92],[[2.75,0],[4.6,1.85],[5.3,1.85],[5.15,0]],.22))),i.push(...we(mm([1.3,-.68],[.75,-.66],[[3.15,0],[4.2,1.45],[4.6,1.45],[4.95,0]],.18)));{let x=[[0,.92],[.5,.92],[.85,.86],[1.95,.88],[2.45,.42],[2.5,-.05],[2,-.6],[.95,-.62],[.5,-.8],[0,-.8]],v=new En;[...x,...x.slice(1,-1).reverse().map(E=>[-E[0],E[1]])].forEach((E,S)=>S?v.lineTo(E[0],E[1]):v.moveTo(E[0],E[1])),v.closePath();let M=new xi(v,{depth:.22,bevelEnabled:!0,bevelThickness:.04,bevelSize:.05,bevelSegments:1});M.translate(0,0,4.96),e.push(On(M))}for(let[x,v,y]of[[Ti,ho,.74],[0,.5,.36],[0,-.3,.36]]){let M=new ke(y,6);M.rotateZ(x?Math.PI/6:0),M.translate(x,v,5.23);let E=new Ps(y*.94,y*1.1,6);E.rotateZ(x?Math.PI/6:0),E.translate(x,v,5.235),x?(n.push(...we(M)),t.push(...we(E))):(n.push(On(M)),t.push(On(E)))}let f=Fn([[.6,5.15],[.64,5.25],[.65,5.4],[.6,5.42],[.62,5.6],[.57,5.62],[.57,5.9],[.5,5.95],[.44,5.9],[.42,5.6]],20);t.push(...we(f.clone().translate(Ti,ho,0))),n.push(...we(Of(.44,.44,2,Ti,ho,5.58,!0))),o.push(...we(new ke(.38,20).translate(Ti,ho,5.62)));let d=Fn([[.3,5.2],[.31,5.45],[.25,5.48],[.21,5.35]],14);for(let x of[.5,-.3])t.push(On(d.clone().translate(0,x,0))),o.push(On(new ke(.22,16).translate(0,x,5.38)));for(let x of[1,-1]){let v=new ke(.09,3);v.rotateZ(x>0?0:Math.PI),r.push(On(v.translate(x*2.42,ho+.16,5.25)))}let p=Js;t.push(...we(Fn([[.02,-2.62],[.16,-2.5],[.22,-2.25],[.23,-1.5],[.17,-1.1],[.02,-1]],12).translate(p.x,p.y,0))),t.push(...we(Fn([[.11,-2.62],[.12,-2.4],[0,-2.38]],10).translate(p.x,p.y,0))),t.push(...we(Fn([[.065,p.muzzle],[.075,p.muzzle+.15],[.075,-2.5]],8).translate(p.x,p.y,0))),t.push(...we(Fn([[.1,p.muzzle-.02],[.1,p.muzzle+.14]],8).translate(p.x,p.y,0))),r.push(...we(Fn([[.09,p.muzzle+.32],[.09,p.muzzle+.44]],8).translate(p.x,p.y,0)));let _=Ks;i.push(...we(Fn([[.2,.62],[.3,.95],[.31,2.5],[.26,2.8],[.02,2.85]],14).translate(_.x,_.y,0))),t.push(...we(Fn([[.02,.5],[.22,.55],[.31,.8],[.32,1.05],[.29,1.08]],14).translate(_.x,_.y,0))),t.push(...we(Fn([[.25,2.55],[.27,2.8],[.2,3.05],[.02,3.1]],12).translate(_.x,_.y,0))),t.push(...we(Fn([[.08,_.muzzle],[.085,_.muzzle+.2],[.085,.6]],8).translate(_.x,_.y,0))),t.push(...we(Fn([[.11,_.muzzle-.02],[.11,_.muzzle+.14]],8).translate(_.x,_.y,0))),r.push(...we(Fn([[.1,_.muzzle+.32],[.1,_.muzzle+.44]],8).translate(_.x,_.y,0))),r.push(...we(new yn(.24,.04,6,18).translate(_.x,_.y,.52))),o.push(...we(new ke(.18,16).rotateY(Math.PI).translate(_.x,_.y,.48))),o.push(...we(new ke(.2,16).translate(_.x,_.y,3.11)));let g=new _e(.12,.5,1.6);return g.translate(_.x,_.y+.36,1.75),i.push(...we(g)),Dh={hull:Ue([xm(Ue(i)),c]),dark:Ue(t),plate:Ue(e),black:Ue(n),glass:Ue(s),glow:Ue(r),nozzle:Ue(o)},Dh}function _m(){let i=WM(),t=JM(),e=new me,n=new qt({color:16777215,map:i.map,emissive:16777215,emissiveMap:i.emissive,emissiveIntensity:1.6,metalness:.15,roughness:.62}),s=new qt({color:3816e3,metalness:.55,roughness:.5,side:De}),r=new qt({color:2763312,metalness:.5,roughness:.6}),o=new qt({color:1052691,metalness:.2,roughness:.8,side:De}),a=new qt({color:16777215,map:i.canopy,metalness:.35,roughness:.12,emissive:16777215,emissiveMap:i.canopy,emissiveIntensity:.12}),l=new qt({color:4198416,emissive:16723992,emissiveIntensity:2.2}),c=new qt({color:2098694,emissive:16777215,emissiveMap:i.nozzle,emissiveIntensity:1.8,side:De});for(let[h,f]of[["hull",n],["dark",s],["plate",r],["black",o],["glass",a],["glow",l],["nozzle",c]])e.add(new St(t[h],f));let u=[];for(let h of[1,-1]){let f=$e(16728096,1.6);f.position.set(h*Ti,ho,6.15),e.add(f),u.push(f)}return e.userData.engines=u,e.userData.muzzles=[new w(Js.x,Js.y,Js.muzzle-.05),new w(-Js.x,Js.y,Js.muzzle-.05),new w(Ks.x,Ks.y,Ks.muzzle-.05),new w(-Ks.x,Ks.y,Ks.muzzle-.05)],e.userData.missileMuzzle=new w(0,-.9,-2),e}var _s=Lt.planet,Hf=new w(0,-(_s.radius+_s.atmosphere+_s.clearance),0),ym=new w;function KM(i){return ym.subVectors(i,Hf).length()-_s.radius}function Qs(i){return KM(i)-_s.atmosphere}function Va(i,t){return t.subVectors(Hf,i).normalize()}var QM=`
  varying vec2 vNdc;
  void main() {
    vNdc = position.xy;
    gl_Position = vec4(position.xy, 1.0, 1.0); // ganz hinten (Tiefe 1): nur dort sichtbar, wo nichts anderes ist
  }
`,jM=`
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
`,Uh=class{constructor(t,e){this.uniforms={uInvProj:{value:new se},uCamWorld:{value:new se},uUp:{value:new w(0,1,0)},uH:{value:1e5},uR:{value:_s.radius},uA:{value:_s.atmosphere},uSun:{value:e.clone().normalize()},uAxis:{value:new w(0,.57,.82).normalize()},uTime:{value:0}},this.mesh=new St(new In(2,2),new ze({uniforms:this.uniforms,vertexShader:QM,fragmentShader:jM,transparent:!0,premultipliedAlpha:!0,blending:hc,blendSrc:uc,blendDst:fa,depthWrite:!1,depthTest:!0,fog:!1})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-8,t.add(this.mesh)}update(t,e){let n=this.uniforms;t.updateMatrixWorld(),n.uInvProj.value.copy(t.projectionMatrixInverse),n.uCamWorld.value.copy(t.matrixWorld);let s=ym.subVectors(t.position,Hf),r=s.length();n.uUp.value.copy(s).divideScalar(r),n.uH.value=Math.max(1,r-_s.radius),n.uTime.value=e}};var uo=new w(0,0,-1),Vf=new w(0,1,0),ui=new w,tr=new w,Je=new w,vm=new w,fo=new Be,wm=new bn,Mm=new se;function $i(i,t,e,n){ui.subVectors(t,i);let s=ui.lengthSq(),r=0;return s>0&&(r=Math.max(0,Math.min(1,tr.subVectors(e,i).dot(ui)/s))),Je.copy(i).addScaledVector(ui,r),Je.distanceToSquared(e)<=n*n}var po=class{constructor(t){this.group=t,this.colliders=t.userData.colliders,this.hangarBox=t.userData.hangar,this.scale=t.scale.x,this.radius=t.userData.radius*this.scale,this.center=new w,this.inv=new se,this.normalMat=new ne,this.refresh()}refresh(){this.group.updateMatrixWorld(!0),this.inv.copy(this.group.matrixWorld).invert(),this.normalMat.setFromMatrix4(this.group.matrixWorld),this.group.getWorldPosition(this.center)}near(t,e=0){let n=this.radius+e;return t.distanceToSquared(this.center)<n*n}toLocal(t,e){return e.copy(t).applyMatrix4(this.inv)}pointInside(t,e=0){if(!this.near(t,e))return!1;let n=this.toLocal(t,ui);e/=this.scale;for(let s of this.colliders)if(n.x>s.min.x-e&&n.x<s.max.x+e&&n.y>s.min.y-e&&n.y<s.max.y+e&&n.z>s.min.z-e&&n.z<s.max.z+e)return!0;return!1}pushOut(t,e){if(!this.near(t,e+5))return null;let n=this.toLocal(t,tr);e/=this.scale;let s=null;for(let r=0;r<3;r++){let o=null;for(let a of this.colliders){if(n.x<=a.min.x-e||n.x>=a.max.x+e||n.y<=a.min.y-e||n.y>=a.max.y+e||n.z<=a.min.z-e||n.z>=a.max.z+e)continue;let l=[[n.x-(a.min.x-e),-1,0,0],[a.max.x+e-n.x,1,0,0],[n.y-(a.min.y-e),0,-1,0],[a.max.y+e-n.y,0,1,0],[n.z-(a.min.z-e),0,0,-1],[a.max.z+e-n.z,0,0,1]],c=l[0];for(let u of l)u[0]<c[0]&&(c=u);o=c;break}if(!o)break;n.x+=o[1]*o[0],n.y+=o[2]*o[0],n.z+=o[3]*o[0],s=new w(o[1],o[2],o[3])}return s?(t.copy(n).applyMatrix4(this.group.matrixWorld),s.applyMatrix3(this.normalMat).normalize()):null}inHangar(t){if(!this.near(t))return!1;let e=this.toLocal(t,ui),n=this.hangarBox;return e.x>n.min.x&&e.x<n.max.x&&e.y>n.min.y&&e.y<n.max.y&&e.z>n.min.z&&e.z<n.max.z}},Fh=class{constructor(t){this.mesh=Nf("leader"),this.type="player",this.name="Falke 1",t.add(this.mesh),this.radius=Lt.player.radius,this.vel=new w,this.angVel=new w,this.lives=Lt.player.lives,this.score=0,this.reset()}get pos(){return this.mesh.position}get quat(){return this.mesh.quaternion}forward(t=new w){return t.copy(uo).applyQuaternion(this.mesh.quaternion)}reset(){this.alive=!0,this.shield=Lt.player.shieldMax,this.hull=Lt.player.hullMax,this.missiles=Lt.missile.max,this.heat=0,this.overheated=!1,this.laserCd=0,this.missileCd=0,this.muzzleIdx=0,this.speed=0,this.throttle=0,this.input={pitch:0,yaw:0,roll:0},this.boost=Lt.player.boostMax,this.boosting=!1,this.inHangar=!1,this.lastDamage=-99,this.target=null,this.vel.set(0,0,0),this.angVel.set(0,0,0),this.mesh.visible=!0}spawnAt(t,e){this.reset(),this.mesh.position.copy(t),this.mesh.quaternion.setFromUnitVectors(uo,e.clone().normalize())}maneuver(){let t=Lt.player;if(this.boosting)return t.turnAtBoost;let e=this.speed/t.maxSpeed,[n,s]=t.sweetSpot;return e<n?.85+.15*(e/n):e<=s?1:1-(1-t.turnAtFull)*Math.min(1,(e-s)/(1-s))}updateFlight(t,e,n){let s=Lt.player,r=n.sensitivity,o=n.invertPitch?-1:1,a=this.maneuver(),l=e.axis("pitchUp","pitchDown")*s.pitchRate*r*o*a,c=e.axis("yawLeft","yawRight")*s.yawRate*r*a,u=e.axis("rollLeft","rollRight")*s.rollRate*r;this.input={pitch:l/s.pitchRate,yaw:c/s.yawRate,roll:u/s.rollRate};let h=1-Math.exp(-8*t);this.angVel.x+=(l-this.angVel.x)*h,this.angVel.y+=(c-this.angVel.y)*h,this.angVel.z+=(u-this.angVel.z)*h,fo.setFromEuler(wm.set(this.angVel.x*t,this.angVel.y*t,this.angVel.z*t,"XYZ")),this.mesh.quaternion.multiply(fo).normalize(),this.throttle+=e.axis("throttleUp","throttleDown")*.7*t;let f=e.value("brake")>.3;f&&(this.throttle-=1.2*t),this.throttle=Math.max(0,Math.min(1,this.throttle));let d=this.throttle*s.maxSpeed;this.boosting=!1,e.value("boost")>.3&&this.boost>0?(d=s.boostSpeed,this.boosting=!0,this.boost=Math.max(0,this.boost-s.boostDrain*t)):this.boost=Math.min(s.boostMax,this.boost+s.boostRegen*t),f&&(d=0);let p=(this.boosting?s.accel*1.8:s.accel)*(f?1.5:1);this.speed<d?this.speed=Math.min(d,this.speed+p*t):this.speed=Math.max(d,this.speed-p*t),this.forward(this.vel).multiplyScalar(this.speed),this.mesh.position.addScaledVector(this.vel,t);let _=.5+this.speed/s.boostSpeed*1.6+(this.boosting?.9:0);for(let x of this.mesh.userData.engines)x.scale.setScalar(_*(.9+Math.random()*.2));let g=this.boosting||this.inHangar?0:1,m=this.mesh.userData;if(m.setFoil){let x=1.6*t;m.foil+=Math.max(-x,Math.min(x,g-m.foil)),m.setFoil(m.foil*m.foil*(3-2*m.foil))}}muzzleWorld(t,e){return e.copy(this.mesh.userData.muzzles[t]).applyMatrix4(this.mesh.matrixWorld)}},He=new w,Zi=new w,js=new w,Sm=new w;function bm(i,t){return i.fwd?t.copy(i.fwd):i.forward?i.forward(t):t.set(0,0,-1)}var Oh=class{constructor(t,e,n){this.scene=t,this.mesh=e,t.add(e),this.radius=n.radius,this.turnRate=n.turnRate,this.cruise=n.speed,this.maxSpeed=n.maxSpeed,this.fireRange=n.fireRange,this.laserSpeed=n.laserSpeed,this.alive=!0,this.speed=40,this.fwd=new w(0,0,-1),this.prevFwd=new w(0,0,-1),this.vel=new w,this.target=null,this.mode="idle",this.timer=0,this.evadeTimer=0,this.evadeCd=1+Math.random()*2,this.evadeDir=new w,this.mergeTimer=0,this.mergeSide=new w,this.fireCd=1+Math.random(),this.skill=.75+Math.random()*.4,this.lastHit=-99}get pos(){return this.mesh.position}getWorldPos(t){return t.copy(this.mesh.position)}forward(t=new w){return t.copy(this.fwd)}steer(t,e,n){let s=this.fwd.angleTo(t);if(s<1e-4)return;let r=Math.min(1,e*n/s);this.fwd.lerp(t,r).normalize()}startEvade(t=1.4+Math.random()*1.2){this.evadeCd>0||(this.evadeTimer=t,this.evadeCd=t+2.5+Math.random()*2.5,He.set(Math.random()-.5,Math.random()-.5,Math.random()-.5),He.addScaledVector(this.fwd,-He.dot(this.fwd)).normalize(),this.evadeDir.copy(this.fwd).multiplyScalar(.25).add(He).normalize())}threatenedBy(t){for(let e of t){if(!e||!e.alive)continue;He.subVectors(this.pos,e.pos);let n=He.length();if(!(n>520||n<1)&&bm(e,Zi).dot(He.divideScalar(n))>.96)return e}return null}pursue(t,e,n){let s=He.subVectors(t.pos,this.pos),r=s.length(),o=Zi.copy(s).divideScalar(r||1),a=bm(t,js),l=t.vel||Sm.set(0,0,0),c=t.speed!==void 0?t.speed:l.length(),h=Sm.copy(t.pos).addScaledVector(l,r/this.laserSpeed*this.skill).sub(this.pos),f=h.length();h.divideScalar(f||1);let d=this.fwd.dot(h),p=-a.dot(o),_=this.cruise;if(this.canFire=r<this.fireRange&&d>.993,this.mergeTimer>0)return e.copy(this.mergeSide),_=this.cruise,this.canFire=!1,_;if(r<320&&p>.55&&this.fwd.dot(o)>.4)return this.mergeTimer=1.6+Math.random()*.8,js.set(Math.random()-.5,Math.random()-.5,Math.random()-.5),js.addScaledVector(o,-js.dot(o)).normalize(),this.mergeSide.copy(o).multiplyScalar(.35).add(js).normalize(),e.copy(this.mergeSide),_;if(r>900)e.copy(h),_=this.maxSpeed;else{let g=js.copy(t.pos).addScaledVector(a,-110).sub(this.pos).normalize(),m=d>.95?1:.55;e.copy(g).multiplyScalar(1-m).addScaledVector(h,m).normalize(),d>.7&&r<420?_=yi.clamp(c+(r-170)*.25,35,this.maxSpeed):p<-.3?_=this.maxSpeed*.95:_=this.cruise*.85}return _}strafe(t,e,n){let s=He.subVectors(t,this.pos),r=s.length();return s.divideScalar(r||1),this.mode==="egress"?(e.copy(this.evadeDir),this.canFire=!1,this.timer<=0&&(this.mode="attack"),this.maxSpeed):(e.copy(s),this.canFire=r<n+this.fireRange&&this.fwd.dot(s)>.985,r<n+160&&(this.mode="egress",this.timer=4+Math.random()*2,Zi.set(Math.random()-.5,Math.random()-.5,Math.random()-.5),Zi.addScaledVector(s,-Zi.dot(s)).normalize(),this.evadeDir.copy(s).multiplyScalar(-.6).add(Zi).normalize()),r>1200?this.maxSpeed:this.cruise)}avoid(t,e,n,s){let r=50+this.speed*.9;for(let a of e.hulls)a.near(this.pos,200)&&(He.copy(this.pos).addScaledVector(this.fwd,r),a.pointInside(He,18)&&a!==n&&(Zi.subVectors(this.pos,a.center).normalize(),t.addScaledVector(Zi,2.5).normalize(),this.mergeTimer=0));if(s)for(let a of s){if(a===this||!a.alive)continue;He.subVectors(this.pos,a.pos);let l=He.length();l<30&&l>.01&&t.addScaledVector(He,(30-l)/(30*l)).normalize()}let o=Qs(this.pos);o<700&&t.addScaledVector(Va(this.pos,He),-3*(1-o/700)).normalize(),this.pos.length()>Lt.arenaRadius-300&&t.copy(this.pos).negate().normalize()}move(t,e,n,s,r=1){this.steer(t,this.turnRate*r,n),this.speed+=(e-this.speed)*Math.min(1,1.2*n),this.vel.copy(this.fwd).multiplyScalar(this.speed),this.pos.addScaledVector(this.vel,n);for(let l of s.hulls)l.pushOut(this.pos,this.radius);let o=He.subVectors(this.fwd,this.prevFwd).divideScalar(Math.max(n,.001));this.prevFwd.copy(this.fwd);let a=Zi.set(0,1,0).applyQuaternion(this.mesh.quaternion);a.addScaledVector(o,.8).addScaledVector(this.fwd,-a.dot(this.fwd)).normalize(),Mm.lookAt(js.set(0,0,0),this.fwd,a),fo.setFromRotationMatrix(Mm),this.mesh.quaternion.slerp(fo,Math.min(1,7*n)),this.mesh.updateMatrixWorld()}fireAt(t,e,n,s,r){let a=this.mesh.userData.muzzles;this.muzzleIdx=((this.muzzleIdx||0)+1)%a.length;let l=a[this.muzzleIdx].clone().applyMatrix4(this.mesh.matrixWorld);He.copy(e);let c=.03/this.skill;He.x+=(Math.random()-.5)*c,He.y+=(Math.random()-.5)*c,He.z+=(Math.random()-.5)*c,He.normalize(),n.fire(l,He,r,1.5,s,this.team),t.audio.laser(this.team==="enemy",l.distanceTo(t.camera.position))}updateEngines(){let t=.5+this.speed/this.maxSpeed*1.4;for(let e of this.mesh.userData.engines||[])e.scale.setScalar(t*1.6*(.9+Math.random()*.2))}},tS=0,Bh=class extends Oh{constructor(t,e,n){let s=Lt.enemyFighter;super(t,_m(),{radius:s.radius,turnRate:s.turnRate,speed:s.speed,maxSpeed:s.maxSpeed,fireRange:s.fireRange,laserSpeed:s.laserSpeed}),this.id=++tS,this.team="enemy",this.cruiser=e,this.type="fighter",this.bomber=!!(n&&n.station&&n.station.alive&&Math.random()<s.bomberShare),this.name=this.bomber?"Blutfalke-Bomber":"Blutfalke-J\xE4ger",this.hp=s.hp,this.maxHp=this.hp,this.mode="launch",this.timer=2.2,this.retarget=0;let r=e.group.userData.launch,o=r.pos.clone().add(new w((Math.random()-.5)*20,0,(Math.random()-.5)*40));o.applyMatrix4(e.group.matrixWorld),this.mesh.position.copy(o),this.fwd.copy(r.dir).transformDirection(e.group.matrixWorld),this.prevFwd.copy(this.fwd),this.mesh.quaternion.setFromUnitVectors(uo,this.fwd),this.speed=60}damage(t,e){this.alive&&(this.hp-=t,this.lastHit=e.time,this.hp<=0?(this.alive=!1,e.onFighterDestroyed(this)):Math.random()<.6&&this.startEvade())}chooseTarget(t){if(this.bomber&&t.station&&t.station.alive)return t.station;let e=null,n=1/0;for(let s of t.friendlies()){let r=s.pos.distanceTo(this.pos)*(s===t.player?.75:1);r<n&&(n=r,e=s)}return e}update(t,e){let n=Lt.enemyFighter,s=tr;this.timer-=t,this.fireCd-=t,this.evadeCd-=t,this.evadeTimer-=t,this.mergeTimer-=t,this.retarget-=t;let r=this.cruise;if(this.canFire=!1,this.mode==="launch")s.copy(this.fwd),r=n.speed,this.timer<=0&&(this.mode="attack");else{(this.retarget<=0||!this.target||!this.target.alive||this.target===e.player&&e.playerInOwnHangar)&&(this.target=this.chooseTarget(e),this.retarget=4+Math.random()*3),this.evadeTimer<=0&&Math.random()<t*1.5&&this.threatenedBy(e.friendlies())&&this.startEvade();let o=this.target;if(this.evadeTimer>0)s.copy(this.evadeDir),r=this.maxSpeed,Math.random()<t*.8&&this.evadeDir.applyAxisAngle(this.fwd,Math.PI*(.5+Math.random()));else if(o){if(o.type==="station")r=this.strafe(o.center,s,o.size),this.canFire&&this.fireCd<=0&&(this.fireCd=n.fireCooldown*(.7+Math.random()*.5),this.fireAt(e,Je.subVectors(o.center,this.pos).normalize(),e.enemyLasers,n.laserDamage,n.laserSpeed));else if(r=this.pursue(o,s,t),this.canFire&&this.fireCd<=0){this.fireCd=n.fireCooldown*(.8+Math.random()*.6);let a=o.pos.distanceTo(this.pos);Je.copy(o.pos).addScaledVector(o.vel,a/n.laserSpeed*this.skill).sub(this.pos).normalize(),this.fireAt(e,Je,e.enemyLasers,n.laserDamage,n.laserSpeed)}}else{Je.subVectors(this.cruiser.center,this.pos);let a=Je.length();s.copy(Je).normalize(),a<this.cruiser.hull.radius+300&&s.cross(Vf).normalize(),r=this.cruise*.8}}this.avoid(s,e,this.mode==="launch"?this.cruiser.hull:null,e.fighters),this.move(s,r,t,e,this.evadeTimer>0?1.25:1),this.updateEngines()}dispose(){this.wrecked||this.scene.remove(this.mesh)}},Em=[[-26,2,22],[26,2,22],[-52,4,44],[52,4,44]],zh=class extends Oh{constructor(t,e){let n=Lt.wingman;super(t,Nf("wing"),{radius:n.radius,turnRate:n.turnRate,speed:n.speed,maxSpeed:n.maxSpeed,fireRange:n.fireRange,laserSpeed:Lt.laser.speed}),this.index=e,this.team="friend",this.type="wingman",this.name=n.callsigns[e]||"Falke "+(e+2),this.shield=n.shield,this.hull=n.hull,this.hp=n.shield+n.hull,this.maxHp=this.hp,this.order="cover",this.orderTarget=null,this.kills=0,this.skill=.85+Math.random()*.25}dock(t,e,n){this.mesh.position.copy(t),this.fwd.copy(e),this.prevFwd.copy(e),this.launchDir=n.clone(),this.mesh.quaternion.setFromUnitVectors(uo,e),this.mode="docked",this.speed=0,this.vel.set(0,0,0),this.mesh.userData.setFoil&&(this.mesh.userData.foil=0,this.mesh.userData.setFoil(0)),this.mesh.updateMatrixWorld()}launch(t){this.mode="launchWait",this.timer=t}damage(t,e){!this.alive||this.mode==="docked"||(this.lastHit=e.time,this.shield>0?(this.shield-=t,this.shield<0&&(this.hull+=this.shield,this.shield=0)):this.hull-=t,this.hp=Math.max(0,this.shield)+Math.max(0,this.hull),this.hull<=0?(this.alive=!1,e.onWingmanDestroyed(this)):Math.random()<.5&&this.startEvade())}chooseTarget(t){let e=t.fighters.filter(h=>h.alive),n=t.player,s=(h,f,d=null)=>{let p=null,_=f;for(let g of e){if(d&&!d(g))continue;let m=g.pos.distanceTo(h);m<_&&(_=m,p=g)}return p};if(this.order==="attack"&&this.orderTarget&&this.orderTarget.alive)return this.orderTarget;this.order==="attack"&&(this.order="free");let r=n.alive&&!t.playerInOwnHangar;if(this.order==="cover"&&r)return s(n.pos,900,h=>h.target===n)||s(this.pos,600,h=>h.target===this);if(this.order==="defend"&&t.station&&t.station.alive)return s(t.station.center,2200)||s(this.pos,1200);let o=t.station&&t.station.alive?s(t.station.center,1100):null,a=n.alive?s(n.pos,700,h=>h.target===n):null,l=s(this.pos,900);if(l)return l;let c=s(this.pos,3200),u=[a,o,c].filter(Boolean);return u.length?u[this.index%u.length]:null}update(t,e){let n=Lt.wingman,s=tr,r=e.player;this.timer-=t,this.fireCd-=t,this.evadeCd-=t,this.evadeTimer-=t,this.mergeTimer-=t,this.retarget=(this.retarget||0)-t,this.canFire=!1;let o=this.cruise;if(this.mode==="docked"){this.updateEngines();return}if(this.mode==="launchWait"){this.timer<=0&&(this.mode="launch",this.timer=5),this.updateEngines();return}if(this.mode==="launch"){s.copy(this.launchDir),o=n.speed,this.speed=Math.min(this.speed+35*t,n.speed),this.timer<=0&&!e.carrier.inHangar(this.pos)&&(this.mode="fly"),this.fwd.copy(this.launchDir),this.vel.copy(this.fwd).multiplyScalar(this.speed),this.pos.addScaledVector(this.vel,t),this.mesh.updateMatrixWorld(),this.updateEngines(),this.updateFoil(t,0);return}if(this.evadeTimer<=0&&Math.random()<t*1.2&&this.threatenedBy(e.fighters)&&this.startEvade(),this.retarget<=0||!this.target||!this.target.alive){let c=this.target;c&&c.alive&&c.type==="fighter"&&c.pos.distanceTo(this.pos)<1e3&&(this.order!=="attack"||c===this.orderTarget)||(this.target=this.chooseTarget(e)),this.retarget=2+Math.random()*1.5}let a=this.target;if(this.evadeTimer>0)s.copy(this.evadeDir),o=this.maxSpeed;else if(a&&a.type==="fighter"){if(o=this.pursue(a,s,t),this.canFire&&this.fireCd<=0){this.fireCd=n.fireCooldown*(.8+Math.random()*.5);let c=a.pos.distanceTo(this.pos);Je.copy(a.pos).addScaledVector(a.vel,c/Lt.laser.speed).sub(this.pos).normalize(),this.fireAt(e,Je,e.wingLasers,n.laserDamage,Lt.laser.speed)}}else if(a){let c=a.getWorldPos(vm);o=this.strafe(c,s,(a.radius||10)+40),this.canFire&&this.fireCd<=0&&(this.fireCd=n.fireCooldown,this.fireAt(e,Je.subVectors(c,this.pos).normalize(),e.wingLasers,n.laserDamage,Lt.laser.speed))}else if(r.alive&&!e.playerInOwnHangar){let c=Em[this.index%Em.length],u=Je.set(c[0],c[1],c[2]).applyQuaternion(r.quat).add(r.pos),h=r.forward(vm);u.addScaledVector(h,40);let f=u.sub(this.pos),d=f.length();s.copy(f).divideScalar(d||1),d<60&&s.lerp(h,1-d/60).normalize();let p=f.dot(h);this.catchUp=d>250,o=yi.clamp(r.speed+p*.6,20,this.catchUp?Lt.player.boostSpeed:this.maxSpeed),r.boosting&&(o=Math.max(o,r.speed))}else{let c=e.station&&e.station.alive?e.station.center:e.carrier.center;Je.subVectors(c,this.pos),s.copy(Je).normalize(),Je.length()<900&&s.cross(Vf).normalize()}if(this.avoid(s,e,null,e.wingmen),r.alive){Je.subVectors(this.pos,r.pos);let c=Je.length();c<18&&c>.01&&s.addScaledVector(Je,1/c).normalize()}let l=r.boosting||this.catchUp&&!a&&this.evadeTimer<=0;(a||this.evadeTimer>0)&&(this.catchUp=!1),this.move(s,Math.min(o,l?Lt.player.boostSpeed:this.maxSpeed),t,e,this.evadeTimer>0?1.25:1),this.updateEngines(),this.updateFoil(t,a||this.evadeTimer>0?1:r.boosting?0:1),e.time-this.lastHit>3&&(this.shield=Math.min(n.shield,this.shield+10*t)),this.hp=Math.max(0,this.shield)+Math.max(0,this.hull)}updateFoil(t,e){let n=this.mesh.userData;if(!n.setFoil)return;let s=1.6*t;n.foil+=Math.max(-s,Math.min(s,e-n.foil)),n.setFoil(n.foil*n.foil*(3-2*n.foil))}dispose(){this.wrecked||this.scene.remove(this.mesh)}},kf=class{constructor(t,e){this.cruiser=t,this.type="turret",this.name="Gesch\xFCtzturm",this.mesh=b0(),this.mesh.position.set(...e.pos),this.mesh.quaternion.setFromUnitVectors(Vf,new w(...e.up));let n=1.5;this.mesh.scale.setScalar(n/t.group.scale.x),t.group.add(this.mesh),this.radius=6*n,this.hp=Lt.cruiser.turretHp,this.maxHp=this.hp,this.alive=!0,this.cd=Math.random()*Lt.cruiser.turretCooldown,this.worldPos=new w,this.inv=new se}refresh(){this.mesh.updateMatrixWorld(!0),this.mesh.localToWorld(this.worldPos.set(0,5,0)),this.inv.copy(this.mesh.matrixWorld).invert()}getWorldPos(t){return t.copy(this.worldPos)}damage(t,e){this.alive&&(this.hp-=t,this.hp<=0&&(this.alive=!1,this.mesh.userData.head.visible=!1,e.onTurretDestroyed(this)))}update(t,e){if(!this.alive)return;this.cd-=t;let n=null,s=Lt.cruiser.turretRange;for(let f of e.friendlies()){let d=this.worldPos.distanceTo(f.pos);d<s&&(s=d,n=f)}if(!n)return;let r=s/420,o=ui.copy(n.pos).addScaledVector(n.vel,r*.85),a=tr.copy(o).applyMatrix4(this.inv);a.y-=5;let l=this.mesh.userData.head,c=this.mesh.userData.barrels;l.rotation.y=Math.atan2(-a.x,-a.z);let u=Math.hypot(a.x,a.z),h=Math.atan2(a.y,u);if(c.rotation.x=Math.max(-.05,h),!(h<.04)&&this.cd<=0){this.cd=Lt.cruiser.turretCooldown*(.7+Math.random()*.6);let f=Je.subVectors(o,this.worldPos).normalize();f.x+=(Math.random()-.5)*.03,f.y+=(Math.random()-.5)*.03,f.z+=(Math.random()-.5)*.03,f.normalize();let d=this.worldPos.clone().addScaledVector(f,9);e.fireTurretLaser(d,f,Lt.cruiser.turretDamage)}}},Gf=class{constructor(t){this.cruiser=t,this.type="reactor",this.name="Reaktorkern";let e=t.group.userData.reactor;this.data=e,this.radius=e.radius*t.group.scale.x,this.hp=Lt.cruiser.reactorHp,this.maxHp=this.hp,this.alive=!0,this.worldPos=new w}refresh(){this.data.group.getWorldPosition(this.worldPos)}getWorldPos(t){return t.copy(this.worldPos)}damage(t,e){this.alive&&(this.hp-=t,this.hp<=0&&(this.alive=!1,this.cruiser.startDying(e,"reactor")))}update(t,e){let n=2+Math.sin(e*(this.hp<this.maxHp?12:3))*.8;this.data.mat.emissiveIntensity=n,this.data.core.rotation.y+=t*.6,this.data.core.rotation.x+=t*.3}},Tm={shield:{name:"Schildgenerator",hp:()=>Lt.cruiser.shieldGenHp},bridge:{name:"Br\xFCcke",hp:()=>Lt.cruiser.bridgeHp},hangar:{name:"Hangar",hp:()=>Lt.cruiser.hangarHp}},Wa=class{constructor(t,e,n){this.cruiser=t,this.type="subsystem",this.kind=e,this.name=Tm[e].name+" \xB7 "+t.name,this.object=n.object||null,this.local=n.center&&n.center.isVector3?n.center.clone():new w(...n.center||[0,0,0]),this.radius=(n.radius||10)*t.group.scale.x,this.hp=Tm[e].hp(),this.maxHp=this.hp,this.alive=!0,this.worldPos=new w,this.refresh()}refresh(){this.worldPos.copy(this.local).applyMatrix4(this.cruiser.group.matrixWorld)}getWorldPos(t){return t.copy(this.worldPos)}get shielded(){return this.kind==="bridge"&&this.cruiser.shieldGens.some(t=>t.alive)}damage(t,e,n=!0){if(!(!this.alive||!this.cruiser.alive||this.cruiser.dying)){if(this.shielded){n&&e.hud.message("Br\xFCcke ist abgeschirmt \u2013 zerst\xF6re zuerst beide Schildgeneratoren (Kuppeln)!",2,"warn","bridgeShield");return}this.hp-=t,this.hp<=0&&(this.hp=0,this.alive=!1,e.onSubsystemDestroyed(this))}}},mo=class{constructor(t,e,n){this.scene=t,this.group=e,this.index=n,this.type="cruiser",this.name="Zerst\xF6rer "+["Alpha","Beta","Gamma","Delta","Epsilon"][n%5],t.add(e),this.hull=new po(e),this.center=this.hull.center,this.radius=e.userData.radius*e.scale.x*.35,this.wreck=!1,this.hp=Lt.cruiser.hullHp,this.maxHp=this.hp,this.alive=!0,this.dying=!1,this.dieTimer=0,this.spawnTimer=3+n*2.5,this.fighters=new Set,this.turrets=e.userData.turretMounts.map(r=>new kf(this,r)),this.reactor=new Gf(this),e.updateMatrixWorld(!0);let s=e.userData.subsystems||{};this.shieldGens=(s.shieldGens||[]).map(r=>new Wa(this,"shield",r)),this.bridge=s.bridge?new Wa(this,"bridge",s.bridge):null,this.hangarSys=s.hangarSystem?new Wa(this,"hangar",s.hangarSystem):null,this.subsystems=[...this.shieldGens,this.bridge,this.hangarSys].filter(Boolean),this.hangarDestroyed=!1;for(let r of this.turrets)r.refresh();this.reactor.refresh()}getWorldPos(t){return t.copy(this.center)}damage(t,e){!this.alive||this.dying||(this.hp-=t,this.hp<=0&&this.startDying(e,"hull"))}startDying(t,e){this.dying||!this.alive||(this.dying=!0,this.dieTimer=3.2,t.onCruiserDying(this,e))}randomHullPoint(t){let e=this.hull.colliders[Math.floor(Math.random()*this.hull.colliders.length)];return t.set(e.min.x+Math.random()*(e.max.x-e.min.x),e.max.y,e.min.z+Math.random()*(e.max.z-e.min.z)),Math.random()<.5&&(t.y=e.min.y),t.applyMatrix4(this.group.matrixWorld)}update(t,e,n){if(this.wreck){this.updateWreck(t,e);return}if(this.alive){if(this.reactor.update(t,n),this.dying){if(this.dieTimer-=t,Math.random()<t*10){let s=this.randomHullPoint(new w);e.effects.explosion(s,2+Math.random()*2),e.audio.explosion(1.5,s.distanceTo(e.camera.position))}this.dieTimer<=0&&e.onCruiserDestroyed(this);return}for(let s of this.turrets)s.update(t,e);this.spawnTimer-=t,this.spawnTimer<=0&&(this.spawnTimer=Lt.cruiser.spawnInterval*(.8+Math.random()*.4),!this.hangarDestroyed&&this.fighters.size<Lt.cruiser.maxFightersPerCruiser&&e.fighters.length<Lt.cruiser.maxFightersTotal&&e.spawnFighter(this))}}};mo.prototype.becomeWreck=function(i){this.alive=!1,this.dying=!1,this.wreck=!0,this.wreckTime=0,this.falling=!1,this.burnedUp=!1,this.vel=new w((Math.random()-.5)*4,(Math.random()-.5)*2,(Math.random()-.5)*4),this.tumble=new w((Math.random()-.5)*.012,(Math.random()-.5)*.006,(Math.random()-.5)*.01);for(let e of this.turrets)e.alive=!1;for(let e of this.subsystems)e.alive=!1;this.materials=new Set,this.group.traverse(e=>{e.isPointLight&&(e.visible=!1),e.isSprite&&(e.visible=!1),e.material&&e.material.blending===We&&(e.visible=!1),e.isMesh&&e.material&&this.materials.add(e.material)});for(let e of this.materials)e.isMeshBasicMaterial&&e.color.multiplyScalar(.15),e.isMeshStandardMaterial&&(e.color.multiplyScalar(.6),e.emissiveIntensity=0);this.fires=[];let t=new se().copy(this.group.matrixWorld).invert();for(let e=0;e<7;e++){let n=$e(16742954,40+Math.random()*50);n.position.copy(this.randomHullPoint(new w).applyMatrix4(t)),this.group.add(n),this.fires.push(n)}this.heatGlow=$e(16738848,1),this.heatGlow.visible=!1,this.group.add(this.heatGlow),this.heat=0};mo.prototype.updateWreck=function(i,t){let e=Lt.planet;this.wreckTime+=i;let n=Qs(this.center);if(!this.falling&&n<e.fallZone&&(this.falling=!0,t.hud.message(this.name+" ist man\xF6vrierunf\xE4hig und st\xFCrzt auf den Planeten!",3.5,"alert")),this.falling){let s=e.gravity*(n<0?2.2:1);this.vel.addScaledVector(Va(this.center,ui),s*i),n<0&&this.vel.multiplyScalar(1-.08*i),this.tumble.x+=(.015-this.tumble.x)*i*.2}this.group.position.addScaledVector(this.vel,i),this.group.rotateX(this.tumble.x*i),this.group.rotateY(this.tumble.y*i),this.group.rotateZ(this.tumble.z*i),this.hull.refresh();for(let s of this.fires)s.material.opacity=.55+Math.random()*.45;if(Math.random()<i*(this.falling&&n<0?4:1.4)){let s=this.randomHullPoint(new w);t.effects.explosion(s,1.5+Math.random()*2),t.audio.explosion(1.2,s.distanceTo(t.camera.position))}if(n<0){this.heat=Math.min(1,-n/1500);let s=this.group.scale.x;this.heatGlow.visible=!0,this.heatGlow.scale.setScalar((300+this.heat*500)/s),this.heatGlow.material.opacity=.35+this.heat*.6,this.heatGlow.position.copy(this.group.worldToLocal(ui.copy(this.center).addScaledVector(Va(this.center,tr),120)));for(let o of this.materials)o.isMeshStandardMaterial&&(o.emissiveMap&&(o.emissiveMap=null,o.needsUpdate=!0),o.emissive.setRGB(1,.35,.08),o.emissiveIntensity=this.heat*1.4);if(Math.random()<i*12){let o=this.randomHullPoint(new w);t.effects.explosion(o,1+this.heat*1.5)}let r=Math.max(0,Math.min(1,(-n-2200)/1500));if(r>0){for(let o of this.materials)o.transparent=!0,o.opacity=1-r;for(let o of this.fires)o.material.opacity*=1-r;this.heatGlow.material.opacity*=1-r*.7}r>=1&&(this.burnedUp=!0,t.onWreckGone(this,"burned"))}else!this.falling&&this.wreckTime>30&&(this.burnedUp=!0,t.onWreckGone(this,"breakup"))};var Xa=class{constructor(t,e,n){this.scene=t,this.mesh=e,this.vel=n.clone(),this.spin=new w((Math.random()-.5)*4,(Math.random()-.5)*3,(Math.random()-.5)*6),this.alive=!0,this.life=2.5+Math.random()*2.5,this.falling=!1,this.heat=0;for(let s of e.userData.engines||[])s.visible=!1;this.mats=new Set,e.traverse(s=>{s.isMesh&&s.material&&s.material.isMeshStandardMaterial&&this.mats.add(s.material)});for(let s of this.mats)s.color.multiplyScalar(.5);this.fire=$e(16740384,6),e.add(this.fire),this.plasma=$e(16742960,1),this.plasma.visible=!1,e.add(this.plasma)}get pos(){return this.mesh.position}update(t,e){let n=Lt.planet,s=Qs(this.mesh.position);if(!this.falling&&s<n.fallZone&&(this.falling=!0),this.falling?this.vel.addScaledVector(Va(this.mesh.position,ui),n.gravity*(s<0?3:1.5)*t):this.life-=t,this.mesh.position.addScaledVector(this.vel,t),fo.setFromEuler(wm.set(this.spin.x*t,this.spin.y*t,this.spin.z*t)),this.mesh.quaternion.multiply(fo),this.fire.material.opacity=.5+Math.random()*.5,Math.random()<.7&&e.effects.trail(this.mesh.position,s<0?16756832:9079434,s<0?1.4:1),s<0){this.heat=Math.min(1,-s/600),this.plasma.visible=!0,this.plasma.scale.setScalar(8+this.heat*22),this.plasma.material.opacity=.5+this.heat*.5;for(let r of this.mats)r.emissive.setRGB(1,.4,.1),r.emissiveIntensity=this.heat*1.5;e.effects.trail(this.mesh.position,16736288,1.8),s<-1400&&(e.effects.explosion(this.mesh.position.clone(),.8),this.alive=!1)}else!this.falling&&this.life<=0&&(e.effects.explosion(this.mesh.position.clone(),1.4),e.audio.explosion(1.1,this.mesh.position.distanceTo(e.camera.position)),this.alive=!1);for(let r of e.hulls)if(r.pointInside(this.mesh.position,2)){e.effects.explosion(this.mesh.position.clone(),1.4),this.alive=!1;break}}dispose(){this.scene.remove(this.mesh)}},Hh=class{constructor(t,e,n,s,r){this.mesh=E0(),this.scene=t,t.add(this.mesh),this.mesh.position.copy(e),this.prev=e.clone(),this.dir=n.clone().normalize(),this.target=s,this.speed=Math.max(60,r),this.life=Lt.missile.life,this.alive=!0,this.mesh.quaternion.setFromUnitVectors(uo,this.dir),this.arm=.15}update(t,e){let n=Lt.missile;if(this.life-=t,this.arm-=t,this.speed=Math.min(n.speed,this.speed+260*t),this.target&&this.target.alive&&this.arm<=0){let s=this.target.getWorldPos(ui),r=tr.subVectors(s,this.mesh.position).normalize(),o=this.dir.angleTo(r);if(o>1e-4){let a=Math.min(1,n.turnRate*t/o);this.dir.lerp(r,a).normalize()}}this.prev.copy(this.mesh.position),this.mesh.position.addScaledVector(this.dir,this.speed*t),this.mesh.quaternion.setFromUnitVectors(uo,this.dir),Math.random()<.9&&e.effects.trail(this.mesh.position,16752720,.6),this.life<=0&&e.explodeMissile(this,null)}dispose(){this.scene.remove(this.mesh)}},kh=class{constructor(t,e){this.scene=t,this.group=e,t.add(e),e.updateMatrixWorld(!0),this.hull=new po(e),this.center=this.hull.center,this.type="station",this.name="Raumstation Kranich",this.size=e.userData.radius*e.scale.x*.75,this.radius=this.size,this.hp=Lt.station.hp,this.maxHp=this.hp,this.alive=!0,this.vel=new w,this.rotors=e.userData.rotors||[],this.fires=[],this.lastWarn=-99}get pos(){return this.center}getWorldPos(t){return t.copy(this.center)}damage(t,e,n){if(this.alive){if(this.hp-=t,n&&this.fires.length<14&&Math.random()<.04){let s=$e(16742954,25+Math.random()*25);s.position.copy(this.group.worldToLocal(n.clone())),this.group.add(s),this.fires.push(s)}e.time-this.lastWarn>12&&(this.lastWarn=e.time,e.hud.message("Die Station wird angegriffen! ("+Math.max(0,Math.round(100*this.hp/this.maxHp))+" %)",2.5,"alert"),e.audio.alarm()),this.hp<=0&&(this.hp=0,this.alive=!1,e.onStationDestroyed(this))}}update(t){this.rotors.forEach((e,n)=>{e.rotation.y+=t*(n%2?-.02:.025)});for(let e of this.fires)e.material.opacity=.5+Math.random()*.5}};var Ji=new w,Am=new w,Wf=new w,Xf=new Be,qf=Lt.arenaRadius;function Rm(i,t){i.scale.setScalar(t),i.traverse(e=>{e.isPointLight&&(e.distance*=t)}),i.updateMatrixWorld(!0)}var Gh=class{constructor(t,e,n,s,r){this.settings=e,this.input=n,this.audio=s,this.hud=r,this.state="menu",this.time=0,this.cameraMode="chase",this.renderer=new nh({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.toneMapping=Os,this.renderer.toneMappingExposure=1.05,this.scene=new ws,this.scene.background=new Qt(131850),this.camera=new fn(70,window.innerWidth/window.innerHeight,.5,3e4),this.sky=Z0(this.scene),this.planet=new Uh(this.scene,Th);let o=new Vr(this.renderer);this.scene.environment=o.fromScene(new uh,.04).texture,this.scene.environmentIntensity=.35,o.dispose(),this.composer=new lh(this.renderer),this.composer.addPass(new ch(this.scene,this.camera)),this.bloom=new Zr(new dt(window.innerWidth,window.innerHeight),.7,.45,.92),this.composer.addPass(this.bloom),this.zoomBlur=new Yr($0),this.composer.addPass(this.zoomBlur),this.composer.addPass(new hh),this.speedLines=new wh(this.scene),this.boostFx=0,this.effects=new Eh(this.scene),this.playerLasers=new Ys(this.scene,4251903,160),this.wingLasers=new Ys(this.scene,5298431,200),this.enemyLasers=new Ys(this.scene,16724e3,220),this.turretLasers=new Ys(this.scene,16734752,120);for(let a of this.turretLasers.items)a.mesh.scale.set(2.2,2.2,1.6);this.player=new Fh(this.scene),this.cockpit=T0(),this.cockpit.visible=!1,this.player.mesh.add(this.cockpit),this.cockpitLight=this.cockpit.userData.light,this.renderer.localClippingEnabled=!0,this.cockpitClip=[0,1,2,3,4,5].map(()=>new Rn),this.applyCockpitClip(),this.player.mesh.add(this.cockpitLight),this.cockpitTimer=0,this.carrierGroup=null,this.cruisers=[],this.fighters=[],this.wingmen=[],this.station=null,this.wrecks=[],this.missiles=[],this.hulls=[],this.endReason="",window.addEventListener("resize",()=>this.onResize()),this.buildWorld(),this.player.mesh.visible=!1}onResize(){let t=window.innerWidth,e=window.innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.composer.setSize(t,e)}clearWorld(){this.carrierGroup&&this.scene.remove(this.carrierGroup),this.station&&this.scene.remove(this.station.group),this.station=null;for(let t of this.cruisers)this.scene.remove(t.group);for(let t of this.fighters)t.dispose();for(let t of this.wingmen)t.dispose();this.wingmen=[];for(let t of this.missiles)t.dispose();for(let t of this.wrecks)t.dispose();this.cruisers=[],this.fighters=[],this.missiles=[],this.wrecks=[],this.hulls=[],this.playerLasers.clear(),this.wingLasers.clear(),this.enemyLasers.clear(),this.turretLasers.clear()}buildWorld(){this.clearWorld(),this.carrierGroup=R0(),Rm(this.carrierGroup,Lt.scale.carrier),this.scene.add(this.carrierGroup),this.carrier=new po(this.carrierGroup),this.carrier.name="Tr\xE4ger Bastion",this.hulls.push(this.carrier);let t=V0();t.position.set(...Lt.station.position),this.station=new kh(this.scene,t),this.hulls.push(this.station.hull);let e=[new w(-2900,450,-5200),new w(2900,-150,-5600),new w(300,-1500,-6900),new w(-4200,300,-1800),new w(4500,200,-2500)],n=Math.min(Lt.cruiser.count,e.length);for(let s=0;s<n;s++){let r=U0(),o=e[s];r.position.copy(o),Rm(r,Lt.scale.cruiser);let a=Ji.copy(this.station.center).sub(o).setY(0).normalize();r.rotation.y=Math.atan2(-a.x,-a.z)+(s%2?.3:-.3);let l=new mo(this.scene,r,s);this.cruisers.push(l),this.hulls.push(l.hull)}}carrierSpawn(t){let e=this.carrierGroup.userData,n=e.spawns&&e.spawns[t]||e.spawn,s=n.pos.clone().applyMatrix4(this.carrierGroup.matrixWorld),r=n.dir.clone().transformDirection(this.carrierGroup.matrixWorld);return e.spawns||(s.x+=(t%2?1:-1)*Math.ceil(t/2)*16),{pos:s,dir:r}}friendlies(){if(this._friendliesTime===this.time&&this._friendlies)return this._friendlies;let t=[];this._friendliesTime=this.time,this._friendlies=t,this.player.alive&&!this.playerInOwnHangar&&t.push(this.player);for(let e of this.wingmen)e.alive&&e.mode!=="docked"&&e.mode!=="launchWait"&&t.push(e);return t}newGame(){this.buildWorld(),this.player.lives=Lt.player.lives,this.player.score=0,this.kills={fighters:0,turrets:0,cruisers:0,subsystems:0,squad:0},this.endReason="";let t=new w(0,0,-1).transformDirection(this.carrierGroup.matrixWorld);for(let e=0;e<Lt.wingman.count;e++){let n=new zh(this.scene,e),s=this.carrierSpawn(e+1);n.dock(s.pos,s.dir,t),this.wingmen.push(n)}this.squadLaunched=!1,this.respawnPlayer(),this.state="playing",this.endTimer=0,this.pendingEnd=null,this.time=0,this.hud.message("Staffel Falke: Starte aus dem Hangar! Schub mit "+this.hud.bindingHint("throttleUp")+" \u2013 deine 4 Fl\xFCgelm\xE4nner folgen dir.",6),this.hud.message("Verteidige die Raumstation und vernichte die feindlichen Zerst\xF6rer (Reaktor im Hangar oder Br\xFCcke nach den Schildgeneratoren)!",8)}respawnPlayer(){let{pos:t,dir:e}=this.carrierSpawn(0);this.player.spawnAt(t,e),this.player.mesh.updateMatrixWorld(!0),this.playerInOwnHangar=!0,this.enemyHangar=null,this.respawnTimer=0,this.snapCamera()}firePlayerLaser(){let t=this.player,e=Lt.laser;if(t.laserCd>0)return;if(this.enemyHangar){this.audio.denied(),this.hud.message("Im feindlichen Hangar: nur Raketen einsetzbar!",1.5,"warn","onlyMissiles"),t.laserCd=.4;return}if(t.overheated){this.audio.denied(),t.laserCd=.3;return}t.laserCd=1/e.fireRate,t.heat+=e.heatPerShot,t.heat>=100&&(t.heat=100,t.overheated=!0,this.hud.message("Laser \xFCberhitzt!",1.5,"warn","overheat"));let n=t.muzzleWorld(t.muzzleIdx,Ji);t.muzzleIdx=(t.muzzleIdx+1)%t.mesh.userData.muzzles.length;let s=t.forward(Am),r=Wf.copy(t.pos).addScaledVector(s,350),o=this.leadPoint(t.target);if(o){let l=o.clone().sub(t.pos);l.length()<900&&l.normalize().dot(s)>.985&&(r=o)}let a=r.clone().sub(n).normalize();this.playerLasers.fire(n,a,e.speed,e.life,e.damage,"player",t.vel),this.audio.laser(!1)}firePlayerMissile(){let t=this.player;if(t.missileCd>0)return;if(t.missiles<=0){this.audio.denied(),this.hud.message("Keine Raketen mehr \u2013 fliege zum Hangar des Tr\xE4gers zum Aufmunitionieren!",3,"warn","noMissiles"),t.missileCd=.5;return}t.missileCd=Lt.missile.cooldown,t.missiles--;let e=null;this.enemyHangar&&this.enemyHangar.reactor.alive?e=this.enemyHangar.reactor:t.target&&t.target.alive&&this.isLockable(t.target)&&(e=t.target);let n=t.mesh.userData.missileMuzzle.clone().applyMatrix4(t.mesh.matrixWorld),s=new Hh(this.scene,n,t.forward(Ji),e,t.speed+40);this.missiles.push(s),this.audio.missile(),t.missiles===0&&this.hud.message("Letzte Rakete abgefeuert!",2,"warn")}isLockable(t){let e=this.player,n=t.getWorldPos(Ji),s=Am.subVectors(n,e.pos);return s.length()>2500?!1:s.normalize().dot(e.forward(Wf))>.5}fireEnemyLaser(t,e,n){this.enemyLasers.fire(t,e,420,1.6,n,"enemy"),this.audio.laser(!0,t.distanceTo(this.camera.position))}fireTurretLaser(t,e,n){this.turretLasers.fire(t,e,420,2,n,"turret"),this.audio.laser(!0,t.distanceTo(this.camera.position)*.8)}leadPoint(t){if(!t||!t.alive)return null;let e=t.getWorldPos(new w);if(t.vel){let n=e.distanceTo(this.player.pos);e.addScaledVector(t.vel,n/Lt.laser.speed)}return e}explodeMissile(t,e){let n=e||t.mesh.position;this.effects.explosion(n.clone(),1.2),this.audio.explosion(1,n.distanceTo(this.camera.position)),t.alive=!1}allTargets(){let t=[];for(let e of this.fighters)e.alive&&t.push(e);for(let e of this.cruisers)if(!(!e.alive||e.dying)){t.push(e);for(let n of e.subsystems)n.alive&&t.push(n);for(let n of e.turrets)n.alive&&t.push(n)}return t}cycleTarget(){let t=this.player,e=t.forward(new w),n=this.allTargets().map(r=>{let o=r.getWorldPos(new w).sub(t.pos),a=o.length(),c=(1-o.normalize().dot(e))*3+a/1500+(r.type==="fighter"?0:r.type==="subsystem"?.3:r.type==="turret"?.5:.8);return{t:r,score:c}}).sort((r,o)=>r.score-o.score);if(!n.length){t.target=null;return}let s=n.findIndex(r=>r.t===t.target);t.target=n[(s+1)%Math.min(n.length,8)].t,this.audio.lock()}autoTarget(){let t=this.player;if(t.target&&t.target.alive&&!t.target.dying)return;t.target=null;let e=t.forward(new w),n=null,s=1/0;for(let r of this.fighters){if(!r.alive)continue;let o=r.pos.clone().sub(t.pos),a=o.length(),l=o.normalize().dot(e);if(l<.8||a>1200)continue;let c=(1-l)*5+a/1200;c<s&&(s=c,n=r)}t.target=n}spawnFighter(t){let e=new Bh(this.scene,t,this);this.fighters.push(e),t.fighters.add(e)}onFighterDestroyed(t){let e=Qs(t.pos)<Lt.planet.fallZone+400;if(Math.random()<(e?.8:.45)?(t.wrecked=!0,this.wrecks.push(new Xa(this.scene,t.mesh,t.vel)),this.effects.explosion(t.pos.clone(),.6)):this.effects.explosion(t.pos.clone(),1.4),this.audio.explosion(1.2,t.pos.distanceTo(this.camera.position)),t.killedByWing){this.kills.squad++;return}this.player.score+=Lt.enemyFighter.score,this.kills.fighters++,this.hud.message("J\xE4ger zerst\xF6rt +"+Lt.enemyFighter.score,1.2,"good")}onWingmanDestroyed(t){Math.random()<.5?(t.wrecked=!0,this.wrecks.push(new Xa(this.scene,t.mesh,t.vel)),this.effects.explosion(t.pos.clone(),.7,"blue")):this.effects.explosion(t.pos.clone(),1.4,"blue"),this.audio.explosion(1.2,t.pos.distanceTo(this.camera.position));let e=this.wingmen.filter(n=>n.alive).length;this.hud.message(t.name+" abgeschossen! Staffel: "+e+" Fl\xFCgelm\xE4nner \xFCbrig",3,"alert")}onSubsystemDestroyed(t){let e=t.cruiser,n=Lt.cruiser;this.kills.subsystems++,this.effects.explosion(t.worldPos.clone(),t.kind==="bridge"?6:3.5),this.audio.explosion(2.5,t.worldPos.distanceTo(this.camera.position)),this.player.target===t&&(this.player.target=null),t.kind==="shield"?(t.object&&(t.object.visible=!1),this.player.score+=n.shieldGenScore,e.shieldGens.every(s=>!s.alive)?this.hud.message("Schild der Br\xFCcke von "+e.name+" ausgefallen \u2013 die Br\xFCcke ist jetzt angreifbar!",3.5,"good"):this.hud.message("Schildgenerator zerst\xF6rt +"+n.shieldGenScore+" \u2013 noch einer!",2.5,"good")):t.kind==="hangar"?(e.hangarDestroyed=!0,this.player.score+=n.hangarScore,this.hud.message("Hangar von "+e.name+" zerst\xF6rt +"+n.hangarScore+" \u2013 dort starten keine J\xE4ger mehr!",3.5,"good"),this.addFires(e,t,5)):t.kind==="bridge"&&(this.addFires(e,t,6),e.startDying(this,"bridge"))}addFires(t,e,n){let s=new se().copy(t.group.matrixWorld).invert();for(let r=0;r<n;r++){let o=$e(16742954,(20+Math.random()*30)/t.group.scale.x),a=e.worldPos.clone().add(new w(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(e.radius*1.2));o.position.copy(a.applyMatrix4(s)),t.group.add(o)}}onStationDestroyed(t){for(let e=0;e<8;e++){let n=t.center.clone().add(new w(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(t.size*1.4));this.effects.explosion(n,6)}this.effects.explosion(t.center.clone(),12),this.audio.explosion(5,t.center.distanceTo(this.camera.position)*.5),this.hud.message("DIE RAUMSTATION IST ZERST\xD6RT!",5,"alert"),t.group.traverse(e=>{e.isMesh&&e.material&&e.material.isMeshStandardMaterial&&(e.material.color.multiplyScalar(.35),e.material.emissiveIntensity=0)}),this.pendingEnd||(this.endReason="station",this.endTimer=5,this.pendingEnd="gameover")}onTurretDestroyed(t){this.effects.explosion(t.worldPos.clone(),1.6),this.audio.explosion(1.3,t.worldPos.distanceTo(this.camera.position)),this.player.score+=Lt.cruiser.turretScore,this.kills.turrets++,this.hud.message("Gesch\xFCtzturm zerst\xF6rt +"+Lt.cruiser.turretScore,1.2,"good")}onCruiserDying(t,e){e==="reactor"?this.hud.message("REAKTOR ZERST\xD6RT! "+t.name+" explodiert \u2013 raus aus dem Hangar!",3.5,"alert"):e==="bridge"?this.hud.message("BR\xDCCKE ZERST\xD6RT! "+t.name+" ist f\xFChrungslos und bricht auseinander!",3.5,"good"):this.hud.message(t.name+" bricht auseinander!",3,"alert"),this.effects.explosion(t.reactor.worldPos.clone(),4),this.audio.explosion(3,t.reactor.worldPos.distanceTo(this.camera.position)),t.reactor.data.group.visible=!1}onCruiserDestroyed(t){t.alive=!1,t.dying=!1;for(let e=0;e<6;e++){let n=t.randomHullPoint(new w);this.effects.explosion(n,5)}this.effects.explosion(t.reactor.worldPos.clone(),10),this.audio.explosion(5,t.center.distanceTo(this.camera.position)*.5),t.becomeWreck(this),this.player.score+=Lt.cruiser.score,this.kills.cruisers++,this.hud.message(t.name+" vernichtet! +"+Lt.cruiser.score,3,"good"),this.player.alive&&t.hull.inHangar(this.player.pos)&&this.killPlayer("Mit dem Zerst\xF6rer explodiert"),this.enemyHangar===t&&(this.enemyHangar=null),(this.player.target===t||this.player.target&&this.player.target.cruiser===t)&&(this.player.target=null),this.cruisers.every(e=>!e.alive)&&this.pendingEnd!=="gameover"&&(this.endTimer=7,this.pendingEnd="victory")}onWreckGone(t,e){if(e==="breakup"){for(let n=0;n<6;n++)this.effects.explosion(t.randomHullPoint(new w),5);this.audio.explosion(4,t.center.distanceTo(this.camera.position)*.5)}else this.hud.message("Wrack von "+t.name+" ist in der Atmosph\xE4re vergl\xFCht",3);t.wreck=!1,this.scene.remove(t.group),this.hulls=this.hulls.filter(n=>n!==t.hull)}damagePlayer(t){let e=this.player;!e.alive||this.playerInOwnHangar||(e.lastDamage=this.time,this.hud.flashDamage(),e.shield>0?(e.shield-=t,this.audio.hit(!0),e.shield<0&&(e.hull+=e.shield,e.shield=0)):(e.hull-=t,this.audio.hit(!1)),e.hull<30&&this.audio.alarm(),e.hull<=0&&this.killPlayer("Abgeschossen"))}killPlayer(t){let e=this.player;e.alive&&(e.alive=!1,e.hull=0,e.mesh.visible=!1,this.effects.explosion(e.pos.clone(),2.5,"blue"),this.audio.explosion(2.5,0),e.lives--,this.hud.message(t+"!",3,"alert"),e.lives>0?(this.respawnTimer=3.5,this.hud.message("Neuer J\xE4ger startet aus dem Hangar\u2026 ("+e.lives+" \xFCbrig)",3.5)):(this.endTimer=3,this.pendingEnd||(this.pendingEnd="gameover",this.endReason="lives")))}update(t){if(this.input.update(),this.state==="playing"){if(this.input.pressed("pause")){this.hud.showPause();return}this.time+=t,this.updatePlaying(t)}else this.state==="menu"?(this.time+=t,this.updateMenuCamera(t),this.effects.update(t)):this.state==="paused"&&this.input.pressed("pause")&&!this.hud.adminOpen()&&this.hud.resume();this.render()}updatePlaying(t){let e=this.player,n=this.input;if(n.pressed("camera")&&this.setCameraMode(this.cameraMode==="chase"?"cockpit":"chase"),e.alive){e.inHangar=this.playerInOwnHangar,e.updateFlight(t,n,this.settings);for(let a of this.hulls){let l=a.pushOut(e.pos,e.radius);if(l){let c=-e.vel.dot(l);c>25&&!this.playerInOwnHangar?(this.damagePlayer(c*.35),this.effects.sparks(e.pos.clone(),16765056,20)):c>25&&this.effects.sparks(e.pos.clone(),16765056,8),c>5&&(e.speed*=.5)}}let s=e.pos.length();s>qf&&(this.hud.message("Einsatzgebiet verlassen \u2013 kehre um!",1.5,"warn","arena"),s>qf+300&&e.pos.setLength(qf+300)),this.updateAtmosphere(t),e.mesh.updateMatrixWorld();let r=this.playerInOwnHangar;this.playerInOwnHangar=this.carrier.inHangar(e.pos),this.playerInOwnHangar&&this.serviceInHangar(t,!r);let o=this.enemyHangar;this.enemyHangar=null;for(let a of this.cruisers)a.alive&&a.hull.inHangar(e.pos)&&(this.enemyHangar=a);this.enemyHangar&&this.enemyHangar!==o&&(this.hud.message("Feindlicher Hangar! Nur Raketen \u2013 ziele auf den Reaktorkern!",3,"alert"),this.enemyHangar.reactor.alive&&(e.target=this.enemyHangar.reactor)),!this.enemyHangar&&e.target&&e.target.type==="reactor"&&(e.target=null),e.laserCd-=t,e.missileCd-=t,e.heat=Math.max(0,e.heat-Lt.laser.coolRate*t*(n.value("fireLaser")>.3?.35:1)),e.overheated&&e.heat<=Lt.laser.overheatResume&&(e.overheated=!1),e.alive&&n.value("fireLaser")>.3&&this.firePlayerLaser(),e.alive&&n.pressed("fireMissile")&&this.firePlayerMissile(),n.pressed("nextTarget")&&this.cycleTarget(),this.autoTarget(),this.squadCommands(n),this.time-e.lastDamage>Lt.player.shieldRegenDelay&&(e.shield=Math.min(Lt.player.shieldMax,e.shield+Lt.player.shieldRegenRate*t)),this.audio.setEngine(!0,e.speed/Lt.player.boostSpeed,e.boosting)}else this.audio.setEngine(!1,0,!1),this.respawnTimer>0&&(this.respawnTimer-=t,this.respawnTimer<=0&&(this.respawnPlayer(),this.hud.message("Bereit zum Start!",2,"good")));!this.squadLaunched&&e.alive&&!this.playerInOwnHangar&&(this.squadLaunched=!0,this.wingmen.forEach((s,r)=>s.launch(.6+r*.55)),this.hud.message("Falke 2 bis 5: Starten \u2013 wir folgen dir, Anf\xFChrer!",3,"good"));for(let s of this.wingmen)s.alive&&s.update(t,this);this.station&&this.station.update(t);for(let s of this.cruisers)s.update(t,this,this.time);for(let s of this.fighters)s.alive&&s.update(t,this);for(let s of this.missiles)s.alive&&s.update(t,this);for(let s of this.wrecks)s.alive&&s.update(t,this);this.playerLasers.update(t),this.wingLasers.update(t),this.enemyLasers.update(t),this.turretLasers.update(t),this.collisions(),this.fighters=this.fighters.filter(s=>s.alive?!0:(s.dispose(),s.cruiser.fighters.delete(s),!1)),this.wingmen=this.wingmen.filter(s=>s.alive?!0:(s.dispose(),!1)),this.missiles=this.missiles.filter(s=>s.alive?!0:(s.dispose(),!1)),this.wrecks=this.wrecks.filter(s=>s.alive?!0:(s.dispose(),!1)),this.effects.update(t),this.updateCamera(t),this.endTimer>0&&(this.endTimer-=t,this.endTimer<=0&&(this.state=this.pendingEnd,this.audio.setEngine(!1,0,!1),this.hud.showEnd(this.pendingEnd==="victory",this))),this.hud.update(this,t)}squadCommands(t){let e=this.player,n=this.wingmen.filter(r=>r.alive),s=(r,o,a)=>{for(let l of n)l.order=r,l.orderTarget=o,l.retarget=0,r!=="attack"&&(l.target=null);this.hud.message(a,2.5,"good","squadCmd"),this.audio.lock()};if(!n.length){(t.pressed("cmdAttack")||t.pressed("cmdCover")||t.pressed("cmdDefend"))&&this.hud.message("Keine Fl\xFCgelm\xE4nner mehr",2,"warn","squadCmd");return}t.pressed("cmdAttack")&&(e.target&&e.target.alive?s("attack",e.target,"Staffel: Greift mein Ziel an \u2013 "+e.target.name+"!"):s("free",null,"Staffel: Freie Jagd \u2013 greift jeden Gegner an!")),t.pressed("cmdCover")&&s("cover",null,"Staffel: Formation \u2013 gebt mir Deckung!"),t.pressed("cmdDefend")&&s("defend",null,"Staffel: Verteidigt die Station!")}updateAtmosphere(t){let e=this.player,n=Lt.planet,s=Qs(e.pos);if(e.atmoAlt=s,s<0){this.hud.message("ATMOSPH\xC4RE! H\xFClle \xFCberhitzt \u2013 steig auf!",1.2,"alert","atmo");let r=n.heatDamage*(1+Math.min(3,-s/500))*t;e.lastDamage=this.time,e.shield>0?e.shield=Math.max(0,e.shield-r*2):e.hull-=r,Math.random()<.8&&this.effects.trail(e.pos,16742960,.6),Math.random()<t*3&&this.audio.hit(e.shield>0),e.hull<30&&this.audio.alarm(),e.hull<=0&&this.killPlayer("In der Atmosph\xE4re vergl\xFCht")}else s<n.fallZone&&this.hud.message("Planetenn\xE4he \u2013 Atmosph\xE4re "+Math.round(s)+" m unter dir",1.2,"warn","atmo")}serviceInHangar(t,e){let n=this.player;n.missiles<Lt.missile.max?(n.missiles=Lt.missile.max,this.audio.refill(),this.hud.message("Hangar: Raketen aufmunitioniert ("+Lt.missile.max+"/"+Lt.missile.max+")",2.5,"good")):e&&this.time>3&&this.hud.message("Im Hangar des Tr\xE4gers \u2013 Schiff wird gewartet",2),n.shield=Lt.player.shieldMax,n.hull=Math.min(Lt.player.hullMax,n.hull+30*t),n.heat=Math.max(0,n.heat-60*t)}friendlyLaserHit(t,e){let n=t.prev,s=t.mesh.position;for(let r of this.fighters)if(r.alive&&$i(n,s,r.pos,r.radius+.5))return!e&&r.hp<=t.damage&&(r.killedByWing=!0),r.damage(t.damage,this),this.effects.sparks(s.clone(),8448255,8),this.audio.impact(s.distanceTo(this.camera.position)),!0;for(let r of this.cruisers)if(!(!r.alive||!r.hull.near(s,40))){for(let o of r.turrets)if(o.alive&&$i(n,s,o.worldPos,o.radius))return o.damage(t.damage,this),this.effects.sparks(s.clone(),8448255,8),!0;for(let o of r.subsystems)if(o.alive&&$i(n,s,o.worldPos,o.radius))return o.damage(t.damage,this,e),this.effects.sparks(s.clone(),o.shielded?6336767:16755296,o.shielded?6:10),!0;if(r.reactor.alive&&$i(n,s,r.reactor.worldPos,r.reactor.radius))return this.effects.sparks(s.clone(),16777215,6),e&&this.hud.message("Reaktor ist abgeschirmt \u2013 nur Raketen wirken!",2,"warn","reactorShield"),!0;if(r.hull.pointInside(s))return r.damage(e?2:1,this),this.effects.sparks(s.clone(),16755296,5),!0}for(let r of this.hulls)if(r.pointInside(s))return this.effects.sparks(s.clone(),8438015,4),!0;return!1}collisions(){let t=this.player;for(let e of this.playerLasers.items)e.active&&this.friendlyLaserHit(e,!0)&&this.playerLasers.kill(e);for(let e of this.wingLasers.items)e.active&&this.friendlyLaserHit(e,!1)&&this.wingLasers.kill(e);for(let e of[this.enemyLasers,this.turretLasers])for(let n of e.items){if(!n.active)continue;let s=n.mesh.position;if(t.alive&&$i(n.prev,s,t.pos,t.radius+.8)){this.damagePlayer(n.damage),this.effects.sparks(s.clone(),t.shield>0?6336767:16752704,10),e.kill(n);continue}let r=!1;for(let o of this.wingmen)if(o.alive&&o.mode!=="docked"&&$i(n.prev,s,o.pos,o.radius+.8)){o.damage(n.damage,this),this.effects.sparks(s.clone(),o.shield>0?6336767:16752704,8),r=!0;break}if(!r&&this.station&&this.station.alive&&this.station.hull.pointInside(s)&&(this.station.damage(n.damage*Lt.station.laserMul,this,s),this.effects.sparks(s.clone(),16744512,6),r=!0),!r){for(let o of this.hulls)if(o.pointInside(s)){this.effects.sparks(s.clone(),16736320,3),r=!0;break}}r&&e.kill(n)}for(let e of this.missiles){if(!e.alive)continue;let n=e.prev,s=e.mesh.position;for(let r of this.cruisers)if(!(!r.alive||!r.reactor.alive)&&$i(n,s,r.reactor.worldPos,r.reactor.radius+1)){r.reactor.damage(Lt.missile.damage*(5/6),this),r.reactor.alive&&this.hud.message("Reaktor getroffen! Noch ein Treffer!",2,"good"),this.explodeMissile(e,s);break}if(e.alive){for(let r of this.allTargets()){if(r.type==="cruiser")continue;let o=r.getWorldPos(Ji);if($i(n,s,o,r.radius+1.5)){r.damage(Lt.missile.damage,this),this.explodeMissile(e,s);break}}if(e.alive){for(let r of this.cruisers)if(r.alive&&r.hull.pointInside(s)){r.damage(Lt.missile.damage*.8,this),this.explodeMissile(e,s);break}e.alive&&this.hulls.some(r=>r.pointInside(s))&&this.explodeMissile(e,s)}}}if(t.alive)for(let e of this.fighters)e.alive&&e.pos.distanceToSquared(t.pos)<(e.radius+t.radius)**2&&(e.damage(999,this),this.damagePlayer(40))}chaseTarget(t,e){let n=this.player;if(this.cameraMode==="cockpit")t.copy(this.cockpit.userData.eye).applyQuaternion(n.quat).add(n.pos),e.copy(n.quat);else{let s=13+n.speed/Lt.player.boostSpeed*4;t.set(0,3.6,s).applyQuaternion(n.quat).add(n.pos),Xf.setFromAxisAngle(Wf.set(1,0,0),-.06),e.copy(n.quat).multiply(Xf)}}snapCamera(){this.chaseTarget(this.camera.position,this.camera.quaternion)}updateCamera(t){let e=this.player;if(e.alive){let n=Ji,s=Xf.clone();this.chaseTarget(n,s),this.cameraMode==="cockpit"?(this.camera.position.copy(n),this.camera.quaternion.copy(s)):(this.camera.position.lerp(n,1-Math.exp(-10*t)),this.camera.quaternion.slerp(s,1-Math.exp(-8*t)));let r=this.cameraMode==="cockpit";e.mesh.visible=!0,this.cockpit.visible=r;for(let a of e.mesh.userData.canopyParts)a.visible=!r;if(e.mesh.updateMatrixWorld(),this.updateCockpitClip(r),r&&(this.cockpitTimer-=t,this.cockpitTimer<=0&&(this.cockpitTimer=.1,this.cockpit.userData.update(this,e))),this.boostFx+=((e.boosting?1:0)-this.boostFx)*Math.min(1,(e.boosting?3:2)*t),this.boostFx>.05){let a=this.boostFx*.06;this.camera.position.x+=(Math.random()-.5)*a,this.camera.position.y+=(Math.random()-.5)*a}this.speedLines.update(this.camera.position,e.vel,this.boostFx),this.cockpitLight.intensity=r?.6:0;let o=(r?this.cockpit.userData.fov:68)+e.speed/Lt.player.boostSpeed*(r?4:10)+this.boostFx*8;Math.abs(this.camera.fov-o)>.05&&(this.camera.fov+=(o-this.camera.fov)*Math.min(1,3*t),this.camera.updateProjectionMatrix())}else this.boostFx=0,this.speedLines.hide(),this.camera.position.addScaledVector(Ji.subVectors(this.camera.position,e.pos).normalize(),8*t),this.camera.lookAt(e.pos)}applyCockpitClip(){let t=new Set;this.player.mesh.traverse(e=>{if(e===this.cockpit)return;let n=e;for(;n;){if(n===this.cockpit)return;n=n.parent}if(e.isMesh&&e.material)for(let s of Array.isArray(e.material)?e.material:[e.material])t.add(s)});for(let e of t)e.clippingPlanes=this.cockpitClip,e.clipIntersection=!0}updateCockpitClip(t){let e=this.cockpit.userData.clipBox,n=this.cockpitClip;if(!t){for(let o=0;o<6;o++)n[o].set(Ji.set(0,1,0),1e9);return}let s=this.player.mesh.matrixWorld;[[[1,0,0],e.min.x],[[-1,0,0],-e.max.x],[[0,1,0],e.min.y],[[0,-1,0],-e.max.y],[[0,0,1],e.min.z],[[0,0,-1],-e.max.z]].forEach(([o,a],l)=>{n[l].set(Ji.set(-o[0],-o[1],-o[2]),a).applyMatrix4(s)})}setCameraMode(t){this.cameraMode=t,this.camera.near=t==="cockpit"?.05:.5,this.camera.updateProjectionMatrix()}updateMenuCamera(t){let e=this.time*.04;this.camera.position.set(-600+Math.sin(e)*2600,300+Math.sin(e*.7)*250,-900+Math.cos(e)*2600),this.camera.lookAt(-650,-250,-900),this.station&&this.station.update(t);for(let n of this.cruisers)n.reactor.update(t,this.time)}render(){this.sky.position.copy(this.camera.position),this.planet.update(this.camera,this.time);let t=this.state==="playing"?this.boostFx*.11:0;this.zoomBlur.uniforms.strength.value=t,this.zoomBlur.enabled=t>.002,this.state!=="playing"&&this.speedLines.hide(),this.bloom.enabled=!!this.settings.bloom,this.settings.bloom||this.zoomBlur.enabled?this.composer.render():this.renderer.render(this.scene,this.camera)}};function Cm(){let i=ld(),t=new Za(i),e=new $a(i),n=new rh(i,t,e),s=new Gh(document.getElementById("game-canvas"),i,t,e,n);n.game=s,n.admin=new oh(i,t,e,n),window.__spaceRangers={game:s,ui:n,input:t,audio:e,settings:i};let r=performance.now();function o(a){let l=Math.min(.05,(a-r)/1e3);r=a;try{s.update(l),n.updateMenus()}catch(c){console.error(c)}requestAnimationFrame(o)}requestAnimationFrame(o),document.getElementById("loading").classList.add("hidden")}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Cm):Cm();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
