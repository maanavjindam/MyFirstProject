import { useEffect, useRef, useState } from 'react';

const KEYMAP = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
  w: 'up',
  a: 'left',
  s: 'down',
  d: 'right'
};

export default function useControls(){
  const keys = useRef({up:false,down:false,left:false,right:false});
  const [look, setLook] = useState({x:0,y:0});

  useEffect(()=>{
    function down(e){
      const k = KEYMAP[e.key];
      if(k) { keys.current[k]=true; e.preventDefault(); }
    }
    function up(e){
      const k = KEYMAP[e.key];
      if(k) { keys.current[k]=false; e.preventDefault(); }
    }
    function move(e){
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const mx = e.clientX - vw/2;
      const my = e.clientY - vh/2;
      setLook({x: Math.max(-1, Math.min(1, mx/(vw/2))), y: Math.max(-1, Math.min(1, my/(vh/2))) });
    }

    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    window.addEventListener('mousemove', move);

    return ()=>{
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      window.removeEventListener('mousemove', move);
    }
  },[]);

  function getKeys(){ return {...keys.current}; }

  return { getKeys, look };
}
