import React, {useEffect, useRef, useState} from 'react';
import styled from 'styled-components';
import { gsap } from 'gsap';
import useControls from '../hooks/useControls';
import MapLayer from './MapLayer';
import Player from './Player';
import UI from './UI';
import { within } from '../utils/collision';

const Viewport = styled.div`
  width:100%;height:100%;position:relative;overflow:hidden;background:linear-gradient(180deg,rgba(255,255,255,0.02),transparent);
`;

export default function GameCanvas(){
  const mapRef = useRef();
  const playerRef = useRef();
  const treasureRef = useRef();
  const containerRef = useRef();
  const { getKeys, look } = useControls();

  const [playerPos, setPlayerPos] = useState({x:900,y:500});
  const [phase, setPhase] = useState(1);
  const [showDon, setShowDon] = useState(false);
  const completedRef = useRef(false);

  useEffect(()=>{
    let raf = null;
    let last = performance.now();
    const speed = 240;

    function loop(t){
      const dt = Math.min(32, t - last)/1000;
      last = t;
      const k = getKeys();
      let dx = 0; let dy = 0;
      if(k.left) dx -= 1;
      if(k.right) dx += 1;
      if(k.up) dy -= 1;
      if(k.down) dy += 1;
      if(dx!==0 && dy!==0){ const inv = 1/Math.sqrt(2); dx*=inv; dy*=inv; }
      if(dx!==0 || dy!==0){
        setPlayerPos(p=>{
          const next = { x: Math.max(40, Math.min(2200, p.x + dx*speed*dt)), y: Math.max(40, Math.min(1300, p.y + dy*speed*dt)) };
          if(playerRef.current){ gsap.to(playerRef.current, { x: next.x, y: next.y, duration: 0.12, ease: 'power2.out' }); }
          return next;
        });
      }

      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);
    return ()=> cancelAnimationFrame(raf);
  },[getKeys]);

  useEffect(()=>{
    const vw = window.innerWidth; const vh = window.innerHeight;
    const cx = vw/2; const cy = vh/2;
    const mapX = Math.max( -(2400 - vw), Math.min(0, -(playerPos.x - cx) + look.x*80 ));
    const mapY = Math.max( -(1400 - vh), Math.min(0, -(playerPos.y - cy) + look.y*50 ));
    if(mapRef.current){ gsap.to(mapRef.current, { x: mapX, y: mapY, duration: 0.45, ease: 'power3.out' }); }
  },[playerPos, look]);

  useEffect(()=>{
    if(playerRef.current){ gsap.set(playerRef.current, { x: playerPos.x, y: playerPos.y }); }
  },[]);

  useEffect(()=>{
    const check = setInterval(()=>{
      if(!treasureRef.current || completedRef.current) return;
      const trRect = treasureRef.current.getBoundingClientRect();
      const mapRect = mapRef.current.getBoundingClientRect();
      const tCenter = { x: trRect.left - mapRect.left + trRect.width/2, y: trRect.top - mapRect.top + trRect.height/2 };
      if(within(playerPos, tCenter, 60)){
        completedRef.current = true;
        gsap.to(treasureRef.current, { scale: 1.4, duration: 0.35, ease: 'elastic.out(1,0.6)' });
        setShowDon(true);
        setTimeout(()=>{
          setPhase(p=>p+1);
          setShowDon(false);
          completedRef.current = false;
          if(treasureRef.current){ gsap.to(treasureRef.current, { x: 400 + Math.random()*1200, y: 200 + Math.random()*800, duration: 0.8, ease:'power2.inOut', onComplete:()=> gsap.set(treasureRef.current,{scale:1}) }); }
        }, 1400);
      }
    }, 180);
    return ()=> clearInterval(check);
  },[playerPos]);

  return (
    <Viewport ref={containerRef}>
      <div ref={mapRef} style={{position:'absolute',left:0,top:0}}>
        <MapLayer treasureRef={treasureRef} />
      </div>
      <Player ref={playerRef} />
      <UI phase={phase} showDon={showDon} />
    </Viewport>
  )
}
