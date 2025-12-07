import React from 'react';
import styled from 'styled-components';

const MapRoot = styled.div`
  position:absolute;left:0;top:0;width:2400px;height:1400px;pointer-events:none;
  background: radial-gradient(circle at 30% 20%, #cfeaf9 0%, transparent 20%), linear-gradient(180deg,#2b9bd3 10%, #78c7f7 30%, #ffe9b3 60%);
  border:8px solid rgba(0,0,0,0.06);box-shadow:inset 0 120px 160px rgba(255,255,255,0.06);
`;

const Island = styled.div`
  position:absolute;width:520px;height:320px;border-radius:50%;left:520px;top:300px;background:radial-gradient(circle at 40% 30%, #f6e2b1 0%, #e8c78b 60%);box-shadow:0 10px 0 rgba(0,0,0,0.06);border:4px solid var(--outline);
`;

const DottedPath = styled.div`
  position:absolute;left:200px;top:220px;width:1200px;height:1200px;background-image:radial-gradient(var(--outline) 2px, transparent 2px);background-size:30px 30px;opacity:0.12;transform:rotate(-10deg)
`;

const Treasure = styled.div`
  position:absolute;width:40px;height:40px;border-radius:6px;background:linear-gradient(180deg,#ffc842,#ff8f1a);border:4px solid var(--outline);box-shadow:0 8px 0 rgba(0,0,0,0.12);left:860px;top:440px;z-index:30;
`;

const Compass = styled.div`
  position:absolute;right:20px;bottom:20px;width:120px;height:120px;border-radius:50%;background:linear-gradient(180deg,#fff7ea,#f5e3b8);border:4px solid var(--outline);display:flex;align-items:center;justify-content:center;font-weight:700;color:var(--outline);opacity:0.9;
`;

export default function MapLayer({treasureRef}){
  return (
    <MapRoot>
      <DottedPath />
      <Island />
      <Treasure ref={treasureRef} />
      <Compass>◉ N</Compass>
    </MapRoot>
  )
}
