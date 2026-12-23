/* DX-BAIT 3.0 APRS + Sky View demonstration
 * Synthetic browser-only data. No GPS, network, RF, Bluetooth or transmitter APIs.
 */
(() => {
  'use strict';
  const aprs = document.querySelector('#page-aprs .aprs');
  const sky = document.querySelector('#page-aprs .sky');
  if (!aprs || !sky) return;

  const style = document.createElement('style');
  style.textContent = `
    .demo-packet-card{margin-top:9px;padding:10px;border:1px solid #1d4567;border-radius:9px;background:#081827;color:#b9eaff;font:11px/1.7 ui-monospace,monospace}
    .demo-packet-card strong{color:#72d8ff}
    .sky{isolation:isolate}
    .sky-orbit{position:absolute;inset:12% 18%;border:1px solid #245477;border-radius:50%;opacity:.8}
    .sky-orbit.orbit-two{inset:25% 7%;transform:rotate(-28deg)}
    .sky-marker{position:absolute;width:7px;height:7px;border-radius:50%;background:#8de8ff;box-shadow:0 0 10px #58d7ff;transform:translate(-50%,-50%)}
    .sky-marker:nth-of-type(2){background:#ffd27c;box-shadow:0 0 10px #ffd27c}
    .sky-marker:nth-of-type(3){background:#9ce8bd;box-shadow:0 0 10px #73e0b0}
    .sky-demo-caption{position:absolute;left:8px;bottom:7px;color:#82a9c8;font:9px ui-monospace,monospace}
    .aprs-demo-controls{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:8px;color:#82a9c8;font:10px ui-monospace,monospace}
    .aprs-demo-controls button{padding:6px 9px;font-size:10px}
    @media(prefers-reduced-motion:reduce){.sky-marker{box-shadow:none}}
  `;
  document.head.appendChild(style);

  const packets = [
    {id:'SAMPLE-0008',call:'DXBAIT-01',lat:'14.0000° N',lon:'121.0000° E',kind:'POSITION DEMO'},
    {id:'SAMPLE-0009',call:'DXBAIT-02',lat:'14.1250° N',lon:'120.8750° E',kind:'STATUS DEMO'},
    {id:'SAMPLE-0010',call:'DXBAIT-03',lat:'13.9500° N',lon:'121.1000° E',kind:'BEACON DEMO'}
  ];
  const packetCard = document.createElement('div');
  packetCard.className = 'demo-packet-card';
  packetCard.setAttribute('aria-live','polite');
  packetCard.innerHTML = '<strong>SYNTHETIC PACKET FEED</strong><div id="demoPacketId">SAMPLE-0008</div><div id="demoPacketMeta">LOCAL PREVIEW · NO RECEIVER</div>';
  aprs.appendChild(packetCard);

  const layer = document.createElement('div');
  layer.setAttribute('aria-label','Illustrative synthetic satellite markers');
  layer.innerHTML = '<span class="sky-orbit"></span><span class="sky-orbit orbit-two"></span>';
  const points = [{x:22,y:35},{x:76,y:28},{x:68,y:73}];
  points.forEach((point,index)=>{
    const marker=document.createElement('span');
    marker.className='sky-marker';
    marker.style.left=point.x+'%';
    marker.style.top=point.y+'%';
    marker.setAttribute('aria-hidden','true');
    marker.style.animation='dxSkyDrift '+(8+index*2)+'s ease-in-out infinite alternate';
    layer.appendChild(marker);
  });
  const caption=document.createElement('span');
  caption.className='sky-demo-caption';
  caption.textContent='SYNTHETIC MARKERS · NOT SATELLITE DATA';
  layer.appendChild(caption);
  sky.appendChild(layer);

  const controls=document.createElement('div');
  controls.className='aprs-demo-controls';
  controls.innerHTML='<span id="aprsDemoState">DEMO FEED · RUNNING</span><button type="button" id="aprsDemoToggle" aria-pressed="false">Pause demo</button>';
  aprs.parentElement.appendChild(controls);

  const keyframes=document.createElement('style');
  keyframes.textContent='@keyframes dxSkyDrift{from{translate:-4px -3px}to{translate:5px 4px}}';
  document.head.appendChild(keyframes);

  let index=0, paused=false, timer=0;
  function render(){
    const packet=packets[index%packets.length];
    const id=document.getElementById('demoPacketId');
    const meta=document.getElementById('demoPacketMeta');
    if(id)id.textContent=packet.id+' · '+packet.kind;
    if(meta)meta.textContent=packet.call+' · '+packet.lat+' · '+packet.lon+' · FICTIONAL';
    index++;
  }
  function stop(){if(timer){clearInterval(timer);timer=0;}}
  function start(){stop();timer=setInterval(render,2400);}
  document.getElementById('aprsDemoToggle').addEventListener('click',event=>{
    paused=!paused;
    const button=event.currentTarget;
    button.textContent=paused?'Resume demo':'Pause demo';
    button.setAttribute('aria-pressed',String(paused));
    document.getElementById('aprsDemoState').textContent=paused?'DEMO FEED · PAUSED':'DEMO FEED · RUNNING';
    if(paused)stop();else start();
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else if(!paused)start();});
  render();
  start();
  window.addEventListener('pagehide',stop,{once:true});
  window.DXBAIT_APRS_SKY_DEMO=true;
})();