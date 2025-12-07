import React from 'react';
import styled from 'styled-components';

const PlayerWrap = styled.div`
  width:64px;height:88px;position:absolute;left:0;top:0;transform-origin:center center;z-index:40;
  display:flex;align-items:flex-start;flex-direction:column;pointer-events:none;
`;

const Hat = styled.div`
  width:72px;height:22px;background:linear-gradient(180deg,#f7bf49,#f2a834);border-radius:50%/60% 60% 40% 40%;border:4px solid var(--outline);position:relative;left:-4px;top:6px;box-shadow:0 6px 0 rgba(0,0,0,0.07) inset;
`;

const Head = styled.div`
  width:44px;height:44px;background:linear-gradient(180deg,#ffdca1,#f6c58a);border:4px solid var(--outline);border-radius:50%;margin:-12px auto 2px;position:relative;z-index:2;
`;

const Body = styled.div`
  width:48px;height:36px;background:linear-gradient(180deg,#ff6b4a,#d9442b);border:4px solid var(--outline);border-radius:8px;margin:0 auto;position:relative;z-index:1;
`;

export default React.forwardRef(function Player(_, ref){
  return (
    <PlayerWrap ref={ref}>
      <Hat />
      <Head />
      <Body />
    </PlayerWrap>
  )
});
