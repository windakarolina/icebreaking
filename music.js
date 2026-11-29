// The original game and visuals are unchanged; replace the metronome with a song.
const song=new Audio('musik-anak-ceria.mp3?v=3');
song.loop=true;song.preload='auto';song.volume=.65;
function syncSong(){if(running&&sound&&items[idx][4]!=='video'&&$('panel').classList.contains('active'))song.play().catch(()=>{});else song.pause()}
const oldToggle=toggle;toggle=function(){oldToggle();syncSong()};
const oldReset=resetActivity;resetActivity=function(){song.pause();song.currentTime=0;oldReset()};
const oldHome=goHome;goHome=function(){song.pause();song.currentTime=0;oldHome()};
const oldFinish=finish;finish=function(){song.pause();oldFinish()};
const oldSound=$('sound').onclick;$('sound').onclick=function(e){oldSound.call(this,e);syncSong()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)song.pause();else syncSong()});
