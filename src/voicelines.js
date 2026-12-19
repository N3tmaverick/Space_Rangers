// Funksprüche als Sprachclips (Improvements 7): mit Higgsfield (ElevenLabs v4, Emotions-Tags wie [screaming],
// [panicked], [excited]) erzeugt, an den Sprecherpausen geschnitten und per Spracherkennung gegen den Text geprüft.
// Die Radio-Klasse spielt einen Clip, wenn der gewählte Spruch genau diesem Text entspricht; alle übrigen Sprüche
// spricht weiter die Sprachausgabe des Browsers. Eingebettet über den esbuild-Loader „binary“ (Uint8Array).
// mood: Stimmung des Clips (siehe MOODS in radio.js) · voice: Higgsfield-Stimme · role: wer ihn sprechen darf
// ('pilot' = Funkklasse friend, 'control' = Leitstelle/Alarm) – eine Pilotenstimme passt nicht zum Rufzeichen der Leitstelle

import v_launch from './assets/voice/launch.mp3';
import v_ffOpen from './assets/voice/ffOpen.mp3';
import v_destroyerFirst from './assets/voice/destroyerFirst.mp3';
import v_destroyerNext from './assets/voice/destroyerNext.mp3';
import v_destroyerDown from './assets/voice/destroyerDown.mp3';
import v_victory from './assets/voice/victory.mp3';
import v_allDestroyers from './assets/voice/allDestroyers.mp3';
import v_relaunch from './assets/voice/relaunch.mp3';
import v_stationTarget from './assets/voice/stationTarget.mp3';
import v_respawn from './assets/voice/respawn.mp3';
import v_missile from './assets/voice/missile.mp3';
import v_mateDown from './assets/voice/mateDown.mp3';
import v_spot from './assets/voice/spot.mp3';
import v_tail from './assets/voice/tail.mp3';
import v_reactor from './assets/voice/reactor.mp3';
import v_wingLostPlayer from './assets/voice/wingLostPlayer.mp3';
import v_ackAttack from './assets/voice/ackAttack.mp3';
import v_squadLaunch from './assets/voice/squadLaunch.mp3';
import v_wingKill from './assets/voice/wingKill.mp3';
import v_shield from './assets/voice/shield.mp3';
import v_cruiserShields from './assets/voice/cruiserShields.mp3';
import v_bridge from './assets/voice/bridge.mp3';
import v_lowHull from './assets/voice/lowHull.mp3';
import v_ackCover from './assets/voice/ackCover.mp3';
import v_spot2 from './assets/voice/spot2.mp3';
import v_leadDown from './assets/voice/leadDown.mp3';
import v_down from './assets/voice/down.mp3';
import v_wingLost from './assets/voice/wingLost.mp3';
import v_underAttack2 from './assets/voice/underAttack2.mp3';

export const VOICE_LINES = [
  { id: 'launch', voice: 'Harrison', role: 'control', mood: 'calm', text: "Blue Squadron, Bastion Control. Cleared for launch. Good hunting.", data: v_launch },
  { id: 'ffOpen', voice: 'Harrison', role: 'control', mood: 'calm', text: "Force field is down. Blue Squadron, you are clear to launch.", data: v_ffOpen },
  { id: 'destroyerFirst', voice: 'Harrison', role: 'control', mood: 'alarm', text: "Warning! Enemy destroyer dropping out of subspace! Here they come!", data: v_destroyerFirst },
  { id: 'destroyerNext', voice: 'Harrison', role: 'control', mood: 'alarm', text: "Heads up! Another destroyer just jumped in!", data: v_destroyerNext },
  { id: 'destroyerDown', voice: 'Harrison', role: 'control', mood: 'cheer', text: "Destroyer down! Great work, Blue Squadron!", data: v_destroyerDown },
  { id: 'victory', voice: 'Harrison', role: 'control', mood: 'cheer', text: "All hostiles eliminated! Outstanding work, Blue Squadron!", data: v_victory },
  { id: 'allDestroyers', voice: 'Harrison', role: 'control', mood: 'control', text: "All destroyers are down! Clean up the remaining fighters!", data: v_allDestroyers },
  { id: 'relaunch', voice: 'Harrison', role: 'control', mood: 'control', text: "Replacement squadron launching. Get out there!", data: v_relaunch },
  { id: 'stationTarget', voice: 'Harrison', role: 'control', mood: 'alarm', text: "All carriers lost! The destroyers are targeting the station!", data: v_stationTarget },
  { id: 'respawn', voice: 'Harrison', role: 'control', mood: 'calm', text: "Blue One, your replacement fighter is ready. Get back out there!", data: v_respawn },
  { id: 'missile', voice: 'Knox', role: 'pilot', mood: 'urgent', text: "Lead, missile on your six! Break, break, break!", data: v_missile },
  { id: 'mateDown', voice: 'Knox', role: 'pilot', mood: 'grim', text: "No... we lost one. Damn it.", data: v_mateDown },
  { id: 'spot', voice: 'Knox', role: 'pilot', mood: 'tense', text: "Bandits! Twelve o'clock, coming in hot!", data: v_spot },
  { id: 'tail', voice: 'Knox', role: 'pilot', mood: 'urgent', text: "Lead, check six! Check six! Bandit behind you!", data: v_tail },
  { id: 'reactor', voice: 'Knox', role: 'pilot', mood: 'urgent', text: "She's going to blow! Get out of that hangar! Now!", data: v_reactor },
  { id: 'wingLostPlayer', voice: 'Knox', role: 'pilot', mood: 'alarm', text: "Lead, your wing is gone! Easy on the stick!", data: v_wingLostPlayer },
  { id: 'ackAttack', voice: 'Knox', role: 'pilot', mood: 'calm', text: "Roger, moving on your target!", data: v_ackAttack },
  { id: 'squadLaunch', voice: 'Knox', role: 'pilot', mood: 'calm', text: "Blue Squadron, all wings launching. Form up on lead!", data: v_squadLaunch },
  { id: 'wingKill', voice: 'Dylan', role: 'pilot', mood: 'cheer', text: "Splash one! Yeah! Got him!", data: v_wingKill },
  { id: 'shield', voice: 'Dylan', role: 'pilot', mood: 'panic', text: "Shields gone! Shields gone! Taking hull damage!", data: v_shield },
  { id: 'cruiserShields', voice: 'Dylan', role: 'pilot', mood: 'cheer', text: "Their shields just failed! Hit the bridge!", data: v_cruiserShields },
  { id: 'bridge', voice: 'Dylan', role: 'pilot', mood: 'cheer', text: "Yes! Bridge is gone! She's breaking up!", data: v_bridge },
  { id: 'lowHull', voice: 'Dylan', role: 'pilot', mood: 'tense', text: "Lead, you're trailing smoke! Get back to the hangar!", data: v_lowHull },
  { id: 'ackCover', voice: 'Dylan', role: 'pilot', mood: 'calm', text: "Copy, I'm on your wing.", data: v_ackCover },
  { id: 'spot2', voice: 'Dylan', role: 'pilot', mood: 'tense', text: "Contact! Enemy squadron launching from the destroyer!", data: v_spot2 },
  { id: 'leadDown', voice: 'Sloane', role: 'pilot', mood: 'panic', text: "Lead is down! Lead is down!", data: v_leadDown },
  { id: 'down', voice: 'Sloane', role: 'pilot', mood: 'panic', text: "I'm hit! I'm hit! I'm going down!", data: v_down },
  { id: 'wingLost', voice: 'Sloane', role: 'pilot', mood: 'panic', text: "I lost a wing! She's pulling hard!", data: v_wingLost },
  { id: 'underAttack2', voice: 'Sloane', role: 'pilot', mood: 'panic', text: "Taking fire! Taking fire! Somebody get this guy off me!", data: v_underAttack2 },
];
