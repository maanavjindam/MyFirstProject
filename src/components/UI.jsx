import React, {useEffect, useRef} from 'react';
import styled from 'styled-components';
import { gsap } from 'gsap';

const Hud = styled.div`
  position:absolute;left:16px;top:16px;z-index:60;color:var(--outline);
`;

const Phase = styled.div`
  background:linear-gradient(180deg,rgba(255,255,255,0.85),rgba(255,255,255,0.6));padding:8px 12px;border-radius:8px;border:3px solid rgba(0,0,0,0.06);font-weight:700;box-shadow:0 4px 0 rgba(0,0,0,0.05)
`;

const DonOverlay = styled.div`
  position:absolute;left:50%;top:30%;transform:translate(-50%,-50%);z-index:120;pointer-events:none;font-size:72px;font-weight:900;color:var(--sunset);text-shadow:2px 2px 0 rgba(0,0,0,0.12);
`;

export default function UI({phase, showDon}){
  const donRef = useRef();

  useEffect(()=>{
    if(showDon){
      gsap.fromTo(donRef.current,{scale:0,opacity:0,rotation:-10},{scale:1.2,opacity:1,rotation:6,duration:0.6,ease:'back.out(2)'});
      gsap.to(donRef.current,{scale:1,delay:0.7,duration:0.2});
    }
  },[showDon]);

  return (
    <>
      <Hud>
        <Phase>Phase: {phase}</Phase>
      </Hud>
      {showDon && (<DonOverlay ref={donRef}>DON!</DonOverlay>)}
    </>
  )
}
