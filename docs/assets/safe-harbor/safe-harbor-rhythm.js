/* Original Safe Harbor practice: 4 bars at 100 BPM. No third-party game assets or music. */
(function (root) {
  "use strict";
  const START = 38.4, BEAT = .6, LENGTH = 9.6, TOLERANCE = .22;
  function makeChart() {
    return Array.from({length:16}, (_,i)=>({time:START+i*BEAT, lane:i%2===0?'pulse':'backbeat',beat:i%4+1,bar:Math.floor(i/4)+17,state:'pending'}));
  }
  function judge(chart, lane, time) {
    const eligible = chart.filter(n=>n.state==='pending' && n.lane===lane && Math.abs(n.time-time)<=TOLERANCE).sort((a,b)=>Math.abs(time-a.time)-Math.abs(time-b.time));
    if (!eligible.length) return null;
    eligible[0].state='hit'; return eligible[0];
  }
  function expire(chart,time) {chart.forEach(n=>{if(n.state==='pending' && time>n.time+TOLERANCE)n.state='miss';});}
  if(typeof module!=='undefined' && module.exports){module.exports={START,BEAT,LENGTH,TOLERANCE,makeChart,judge,expire};return;}
  const panel=root.getElementById('safe-harbor-rhythm');
  if(!panel)return;
  const el=id=>root.getElementById(id);
  const pulseMarker=el('harbor-pulse-marker'), beatMarker=el('harbor-backbeat-marker');
  const reduceMotion=typeof matchMedia==='function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function showMarker(n,t){pulseMarker.setAttribute('visibility','hidden');beatMarker.setAttribute('visibility','hidden');if(!n)return;const marker=n.lane==='pulse'?pulseMarker:beatMarker;const offset=reduceMotion||mode==='step'?0:-Math.min(85,Math.max(0,(n.time-t)*85));marker.setAttribute('transform','translate(0 '+offset+')');marker.setAttribute('visibility','visible');}
  const audio=el('harbor-audio'), status=el('harbor-feedback'), cue=el('harbor-cue'), result=el('harbor-result'), progress=el('harbor-progress');
  const start=el('harbor-start'), pause=el('harbor-pause'), reset=el('harbor-reset'), step=el('harbor-step'), p=el('harbor-pulse'), b=el('harbor-backbeat');
  let chart=makeChart(), mode='idle', raf=0, stepIndex=0, lastCue='', lastStatus='';
  function announce(message){if(message!==lastStatus){status.textContent=message;lastStatus=message;}}
  function nextCue(n){const label=n.lane==='pulse'?'PULSE · left / A':'BACKBEAT · right / L';
    if (label+' '+n.bar+' '+n.beat!==lastCue){cue.textContent='Bar '+n.bar+', beat '+n.beat+' — '+label;lastCue=label+' '+n.bar+' '+n.beat;}}
  function render(){const hits=chart.filter(n=>n.state==='hit').length, misses=chart.filter(n=>n.state==='miss').length;
    result.textContent=hits+' of '+chart.length+' beats matched · '+misses+' passed';progress.value=hits+misses;}
  function finish(){showMarker(null,0);cancelAnimationFrame(raf);audio.pause();mode='idle';pause.disabled=true;start.disabled=false;render();cue.textContent='Exercise complete';announce('Try again or download the original practice materials below. Your score does not control access.');}
  function loop(){if(mode!=='timed')return;
    const t=audio.currentTime;expire(chart,t);render();
    const n=chart.find(x=>x.state==='pending');
    if(n){nextCue(n);showMarker(n,t);}else if(t>=START+LENGTH-.15){finish();return;}
    if(t>=START+LENGTH){finish();return;}
    raf=requestAnimationFrame(loop);
  }
  function clear(){showMarker(null,0);cancelAnimationFrame(raf);audio.pause();chart=makeChart();mode='idle';stepIndex=0;lastCue='';render();cue.textContent='Choose timed or untimed practice.';announce('Ready.');pause.disabled=true;pause.textContent='Pause';start.disabled=false;}
  async function begin(){clear();mode='timed';start.disabled=true;pause.disabled=false;pause.textContent='Pause';
    announce('Starting at the four-bar chorus. Match the two beat lanes.');
    try {
      if(audio.readyState<1) await new Promise((resolve,reject)=>{audio.addEventListener('loadedmetadata',resolve,{once:true});audio.addEventListener('error',reject,{once:true});audio.load();});
      if(mode!=='timed')return;
      audio.currentTime=START-1.2;
      await audio.play();
      if(mode!=='timed'){audio.pause();return;}
      nextCue(chart[0]);raf=requestAnimationFrame(loop);
    } catch(e){mode='idle';start.disabled=false;pause.disabled=true;announce('Playback was unavailable. Untimed practice and the score remain available.');}
  }
  function doTap(lane){if(mode==='timed'){const n=judge(chart,lane,audio.currentTime);
      if(n){announce('Matched bar '+n.bar+' beat '+n.beat+'.');render();}
      else announce('Keep the pulse; try the upcoming beat.');}
    else if(mode==='step'){const n=chart[stepIndex];if(!n)return;if(n.lane!==lane){announce('Try the other lane. No time limit.');return;}n.state='hit';stepIndex++;render();
      if(stepIndex>=chart.length)finish();else{nextCue(chart[stepIndex]);showMarker(chart[stepIndex],0);announce('Matched. Continue when ready.');}}
    else announce('Start a timed or untimed exercise first.');}
  start.addEventListener('click',begin);reset.addEventListener('click',clear);step.addEventListener('click',()=>{clear();mode='step';nextCue(chart[0]);showMarker(chart[0],0);announce('Untimed mode. Match each labeled beat at your own pace.');});
  pause.addEventListener('click',async()=>{if(mode==='timed'){mode='paused';audio.pause();cancelAnimationFrame(raf);pause.textContent='Resume';announce('Paused.');}else if(mode==='paused'){try{await audio.play();mode='timed';pause.textContent='Pause';raf=requestAnimationFrame(loop);}catch(e){announce('Could not resume. Try untimed practice.');}}});
  p.addEventListener('click',()=>doTap('pulse'));b.addEventListener('click',()=>doTap('backbeat'));
  panel.addEventListener('keydown',e=>{if(e.repeat||e.altKey||e.metaKey||e.ctrlKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;const key=e.key.toLowerCase();if(key==='a'||key==='l'){e.preventDefault();doTap(key==='a'?'pulse':'backbeat');}});
  audio.addEventListener('seeking',()=>{if(mode==='timed'&&(audio.currentTime<START-1.3||audio.currentTime>START+LENGTH+.05)){clear();announce('Playback position changed. Start a new exercise when ready.');}});
  audio.addEventListener('ended',()=>{if(mode==='timed'||mode==='paused')finish();});
  clear();
}(typeof document!=='undefined'?document:null));
