import React, {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Flame, Play, Shield, Volume2, VolumeX, Menu, X} from 'lucide-react';
import {site, specialties} from './site-metadata';
import './style.css';
import './transitions.css';
function Mark(){return <img src="/submark.svg" alt="" width="23" height="28"/>}
function CTA({children='Watch the heat', secondary=false}:{children?:React.ReactNode,secondary?:boolean}){return <a className={'button '+(secondary?'secondary':'')} href={site.clips} target="_blank" rel="noreferrer">{children}<span><Mark/></span></a>}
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
<main id="main"><section className="hero"><img className="hero-art" src="/images/hero.webp" alt="Raveoley in his yellow combat gear, wielding a flamethrower against a wall of fire" fetchPriority="high"/><div className="hero-scrim"/>{embers&&<div className="embers" aria-hidden="true">{Array.from({length:20},(_,i)=><i key={i} style={{left:`${i*5+2}%`,animationDelay:`${i*.43}s`,animationDuration:`${4+i%4}s`}}/>)}</div>}<div className="hero-content"><div className="eyebrow"><span/> THE FINALS. TURNED UP.</div><h1>Some play<br/>with fire.<br/><em>He mains it.</em></h1><p>Meet Raveoley. Flamethrower fanatic.<br/>Heavy hitter. Your lobby’s heat problem.</p><div className="hero-actions"><CTA/><a className="text-link" href="#legend">Meet the man behind the flames <span>+</span></a></div></div><div className="hero-bottom"><span>YELLOW SUIT. ZERO CHILL.</span><span>SCROLL INTO THE FIRE <span className="down">↓</span></span><button onClick={()=>setEmbers(!embers)} aria-pressed={embers}>{embers?<Volume2 size={15}/>:<VolumeX size={15}/>} EFFECTS {embers?'ON':'OFF'}</button></div></section>
<div className="ticker" aria-hidden="true"><div>{Array.from({length:6},(_,i)=><React.Fragment key={i}><span>BRING THE HEAT</span><Flame/><span>RAVEOLEY</span><Flame/></React.Fragment>)}</div></div>
<section id="playstyle" className="section playstyle"><div className="section-top"><div><p className="eyebrow">BUILT DIFFERENT. BURNS DIFFERENT.</p><h2>A little less subtle.<br/><span>A lot more fire.</span></h2></div><p className="intro">Some players find their lane.<br/>Raveoley sets his on fire. This is THE FINALS with the heat turned all the way up.</p></div><div className="capabilities">{specialties.map((s,i)=><article key={s.title}><div className="icon">{i===0?<Flame/>:i===1?<Shield/>:<Play/>}</div><h3>{s.title}</h3><p>{s.text}</p></article>)}</div></section>
<section id="clips" className="section clips"><div className="section-top"><div><p className="eyebrow">DON’T TAKE OUR WORD FOR IT.</p><h2>The heat.<br/><span>On repeat.</span></h2></div><CTA secondary>Explore the clips</CTA></div><a className="feature" href={site.clips} target="_blank" rel="noreferrer"><img src="/images/action.webp" alt="Illustration of Raveoley unleashing his flamethrower across an arena" loading="lazy"/><div className="feature-overlay"/><span className="feature-label">RAVEOLEY / THE FINALS</span><span className="play-circle"><Play fill="currentColor" size={28}/></span><div className="feature-caption"><div><span className="eyebrow">THE CLIPS LIVE ON MEDAL</span><h3>Proof of fire.</h3><p>All the chaos. Straight from the source.</p></div><span className="feature-watch">WATCH ON MEDAL <Mark/></span></div></a><div className="clip-note"><span><Flame size={15}/> GAMEPLAY. UNFILTERED.</span><p>Head to Raveoley’s Medal profile for the real clips. Artwork shown here is character art.</p></div></section>
<section id="legend" className="section about"><div className="portrait"><img src="/images/portrait.webp" alt="Portrait of Raveoley with his silver mullet, visor and signature yellow outfit, surrounded by flames" loading="lazy"/><span className="portrait-tag"><Mark/> THE MAN. THE MULLET. THE MENACE.</span></div><div className="about-copy"><p className="eyebrow">MEET YOUR LOBBY’S HEAT PROBLEM.</p><h2>One heavy.<br/>One flamethrower.<br/><em>Absolutely<br/>no chill.</em></h2><p>The silver mullet. The gold visor. The unmistakable yellow suit. You’ll see him coming. That doesn’t mean you’re ready.</p><p>Raveoley brings big personality and a serious love of the flamethrower to THE FINALS. This is his corner of the arena — built to celebrate the player, the playstyle, and the moments that deserve another watch.</p><a className="text-link" href={site.clips} target="_blank" rel="noreferrer">Get to know him through the clips <Mark/></a></div></section>
<section className="final-cta"><div className="orbit orbit-top"/><p className="eyebrow">YOU’VE FELT THE HEAT. NOW WATCH IT.</p><h2>Your next<br/><em>favorite menace.</em></h2><p>Enter the arena. Follow the flames.</p><CTA>Watch Raveoley on Medal</CTA><div className="orbit orbit-bottom"/></section></main>
<footer><a className="wordmark" href="#"><Mark/>RAVEOLEY<span>®</span></a><p>Made of heavy metal. Fueled by fire.</p><a href={site.clips} target="_blank" rel="noreferrer">MEDAL <Play size={12}/></a><small>Fan-made tribute. Not affiliated with Embark Studios. THE FINALS belongs to its respective owners.</small></footer>
</>};
createRoot(document.getElementById('root')!).render(<App/>);
