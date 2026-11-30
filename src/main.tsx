import React, {useEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Flame, Play, Shield, Volume2, VolumeX, Menu, X} from 'lucide-react';
import {site, specialties} from './site-metadata';
import './style.css';
import './transitions.css';
function Mark(){return <img src="/submark.svg" alt="" width="23" height="28"/>}
function CTA({children='Watch the heat', secondary=false}:{children?:React.ReactNode,secondary?:boolean}){return <a className={'button '+(secondary?'secondary':'')} href={site.clips} target="_blank" rel="noreferrer">{children}<span><Mark/></span></a>}
function Scene({children}:{children:React.ReactNode}){
  const ref=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const el=ref.current!;const stage=el.firstElementChild as HTMLElement;
    const panels=Array.from(stage.children) as HTMLElement[];
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');let frame=0;
    const update=()=>{
      frame=0;
      const enabled=!reduced.matches&&innerWidth>900&&panels.every(p=>p.getBoundingClientRect().height<=innerHeight+2);
      el.toggleAttribute('data-scene',enabled);
      const travel=innerHeight*.9;
      const progress=Math.max(0,Math.min(1,-el.getBoundingClientRect().top/travel));
      el.style.setProperty('--progress',String(progress));
      panels.forEach((p,i)=>{p.inert=enabled&&(i===0?progress>.55:progress<=.55);});
    };
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(update);};
    const anchor=()=>{
      if(!el.hasAttribute('data-scene'))return;
      const target=location.hash?document.getElementById(location.hash.slice(1)):null;
      if(target&&panels[1].contains(target))window.scrollTo({top:scrollY+el.getBoundingClientRect().top+innerHeight*.9,behavior:'instant'});
    };
    const resize=new ResizeObserver(schedule);panels.forEach(p=>resize.observe(p));
    update();anchor();addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);addEventListener('hashchange',anchor);reduced.addEventListener('change',schedule);
    return()=>{cancelAnimationFrame(frame);resize.disconnect();removeEventListener('scroll',schedule);removeEventListener('resize',schedule);removeEventListener('hashchange',anchor);reduced.removeEventListener('change',schedule);};
  },[]);
  return <div className="scene" ref={ref}><div className="scene-stage">{children}</div></div>;
}
function useSectionFades(){
  useEffect(()=>{
    const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
    if(!('IntersectionObserver' in window)) return;
    const targets=Array.from(document.querySelectorAll<HTMLElement>('.section-top, .capabilities article, .feature, .clip-note, .portrait, .about-copy, .final-cta > :not(.orbit)'));
    let observer:IntersectionObserver | undefined;
    const reset=()=>{observer?.disconnect();targets.forEach(el=>el.removeAttribute('data-reveal'));};
    const setup=()=>{
      reset();
      if(preference.matches) return;
      observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
        if(entry.isIntersecting){entry.target.setAttribute('data-reveal','visible');observer?.unobserve(entry.target);}
      }),{threshold:0,rootMargin:'0px 0px -36px 0px'});
      targets.forEach(el=>{
        // Keep the initial viewport and deep-linked sections immediately readable.
        if(el.getBoundingClientRect().top<window.innerHeight) return;
        el.setAttribute('data-reveal','pending');observer!.observe(el);
      });
    };
    setup();preference.addEventListener('change',setup);
    return ()=>{reset();preference.removeEventListener('change',setup);};
  },[]);
}
function App(){useSectionFades();const [menu,setMenu]=useState(false);const [embers,setEmbers]=useState(true);return <>
<a className="skip" href="#main">Skip to content</a>
<header><a className="wordmark" href="#"><Mark/>RAVEOLEY<span>®</span></a><nav className={menu?'open':''} aria-label="Main navigation"><a href="#playstyle" onClick={()=>setMenu(false)}>The playstyle</a><a href="#clips" onClick={()=>setMenu(false)}>The heat</a><a href="#legend" onClick={()=>setMenu(false)}>The legend</a></nav><a className="nav-cta" href={site.clips} target="_blank" rel="noreferrer">Find me on Medal <Play size={13} fill="currentColor"/></a><button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></header>
<main id="main"><Scene><section className="hero"><img className="hero-art" src="/images/hero.webp" alt="Raveoley in his yellow combat gear, wielding a flamethrower against a wall of fire" fetchPriority="high"/><div className="hero-scrim"/>{embers&&<div className="embers" aria-hidden="true">{Array.from({length:20},(_,i)=><i key={i} style={{left:`${i*5+2}%`,animationDelay:`${i*.43}s`,animationDuration:`${4+i%4}s`}}/>)}</div>}<div className="hero-content"><div className="eyebrow"><span/> THE FINALS. TURNED UP.</div><h1>Some play<br/>with fire.<br/><em>He mains it.</em></h1><p>Meet Raveoley. Flamethrower fanatic.<br/>Heavy hitter. Your lobby’s heat problem.</p><div className="hero-actions"><CTA/><a className="text-link" href="#legend">Meet Raveoley <span>+</span></a></div></div><div className="hero-bottom"><span>YELLOW SUIT. ZERO CHILL.</span><span>SCROLL INTO THE FIRE <span className="down">↓</span></span><button onClick={()=>setEmbers(!embers)} aria-pressed={embers}>{embers?<Volume2 size={15}/>:<VolumeX size={15}/>} EFFECTS {embers?'ON':'OFF'}</button></div></section>
<section id="playstyle" className="section playstyle"><div className="section-top"><div><p className="eyebrow">THE PLAYSTYLE</p><h2>Heavy metal.<br/><em>Zero chill.</em></h2></div></div><div className="capabilities">{specialties.map((s,i)=><article key={s.title}><div className="icon">{i===0?<Flame/>:i===1?<Shield/>:<Play/>}</div><h3>{s.title}</h3><p>{s.text}</p></article>)}</div></section>
</Scene><section id="clips" className="section clips"><div className="section-top"><div><p className="eyebrow">DON’T TAKE OUR WORD FOR IT.</p><h2>Proof of fire.</h2></div><CTA secondary>Explore the clips</CTA></div><a className="feature" href={site.clips} target="_blank" rel="noreferrer"><img src="/images/action.webp" alt="Illustration of Raveoley unleashing his flamethrower across an arena" loading="lazy"/><div className="feature-overlay"/><span className="feature-label">RAVEOLEY / THE FINALS</span><span className="play-circle"><Play fill="currentColor" size={28}/></span><div className="feature-caption"><div><span className="eyebrow">RAVEOLEY ON MEDAL</span><h3>Run it back.</h3></div><span className="feature-watch">WATCH ON MEDAL <Mark/></span></div></a><div className="clip-note"><span><Flame size={15}/> GAMEPLAY. UNFILTERED.</span><p>Head to Raveoley’s Medal profile for the real clips. Artwork shown here is character art.</p></div></section>
<Scene><section id="legend" className="section about"><div className="portrait"><img src="/images/portrait.webp" alt="Portrait of Raveoley with his silver mullet, visor and signature yellow outfit, surrounded by flames" loading="lazy"/><span className="portrait-tag"><Mark/> THE MAN. THE MULLET. THE MENACE.</span></div><div className="about-copy"><p className="eyebrow">MEET YOUR LOBBY’S HEAT PROBLEM.</p><h2>The mullet.<br/>The menace.<br/><em>Raveoley.</em></h2><p>Gold visor. Yellow suit. A serious flamethrower problem.</p><a className="text-link" href={site.clips} target="_blank" rel="noreferrer">See him in action <Mark/></a></div></section>
<section className="final-cta"><div className="orbit orbit-top"/><p className="eyebrow">YOU’VE FELT THE HEAT. NOW WATCH IT.</p><h2>Feel the heat.</h2><CTA>Watch Raveoley on Medal</CTA><div className="orbit orbit-bottom"/></section></Scene></main>
<footer><a className="wordmark" href="#"><Mark/>RAVEOLEY<span>®</span></a><p>Made of heavy metal. Fueled by fire.</p><a href={site.clips} target="_blank" rel="noreferrer">MEDAL <Play size={12}/></a><small>Fan-made tribute. Not affiliated with Embark Studios. THE FINALS belongs to its respective owners.</small></footer>
</>};
createRoot(document.getElementById('root')!).render(<App/>);
