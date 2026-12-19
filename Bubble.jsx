import * as React from 'react';
import './bubble.css';

export function ChannelTile({title='Meadow', number='01', href='#menu', children, ...props}) {
  const id = React.useId();
  return <a className="rp rp-tile" href={href} {...props}>
    {children ?? <svg viewBox="0 0 160 90" aria-hidden="true">
      <defs><linearGradient id={id} x2="0" y2="1"><stop stopColor="#159eea"/><stop offset="1" stopColor="#d9ffff"/></linearGradient></defs>
      <rect width="160" height="90" fill={`url(#${id})`}/>
      <path fill="white" d="M30 35q4-8 15-6c4-15 23-14 26 0q12-1 16 6Z"/>
      <path fill="#a7e437" d="M0 75Q95 44 160 58V90H0Z"/><path fill="#65c338" d="M0 60Q75 62 160 90H0Z"/>
    </svg>}
    <small>{title}<b>{number}</b></small>
  </a>;
}

export function PillButton({children='Start', ...props}) {
  return <button type="button" className="rp rp-pill" {...props}>{children}</button>;
}

export function ToggleSwitch({children='Sound', ...props}) {
  return <label className="rp rp-switch"><input type="checkbox" role="switch" {...props}/>{children}</label>;
}

export function OrbButton({children, label='Home', ...props}) {
  return <button type="button" className="rp rp-orb" aria-label={label} {...props}>
    {children ?? <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M2 11 12 2l10 9M5 9v12h5v-7h4v7h5V9"/></svg>}
  </button>;
}

export function SegmentedControl({options=['Grid','List'], name, label='View', value, defaultValue=options[0], onChange}) {
  const id = React.useId();
  return <div className="rp rp-tabs" role="group" aria-label={label}>
    {options.map(option => <label key={option}><input type="radio" name={name ?? id} value={option} onChange={onChange}
      {...(value === undefined ? {defaultChecked:defaultValue===option} : {checked:value===option})}/><span>{option}</span></label>)}
  </div>;
}

export function SearchField(props) {
  return <label className="rp rp-field"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6"/></svg>
    <input type="search" placeholder="Search…" aria-label="Search" {...props}/></label>;
}

export function AquaSlider(props) {
  return <input className="rp rp-range" type="range" min="0" max="100" aria-label="Volume" {...props}/>;
}

export function StatusLight({children='Online', ...props}) {
  return <span className="rp rp-tag" role="status" {...props}>{children}</span>;
}

export function DockClock({time='7:42', dateTime='07:42', date='Sat, Oct 10'}) {
  return <div className="rp rp-clock"><time dateTime={dateTime}>{time}</time>{date}</div>;
}

export function PageDots({count=4, name, label='Pages', value, defaultValue=1, onChange}) {
  const id = React.useId();
  return <div className="rp rp-dots" role="group" aria-label={label}>
    {Array.from({length:count}, (_,i) => <input key={i} type="radio" name={name ?? id} value={i+1} aria-label={`Page ${i+1}`} onChange={onChange}
      {...(value === undefined ? {defaultChecked:defaultValue===i+1} : {checked:Number(value)===i+1})}/>)}
  </div>;
}

export function Disclosure({title='Details', children, ...props}) {
  return <details className="rp rp-fold" {...props}><summary>{title}</summary><div>{children}</div></details>;
}

export function SilverDock({home='#library', menu='#menu', children='Menu', ...props}) {
  return <nav className="rp rp-dock" aria-label="Dock" {...props}>
    <a href={home} aria-label="Home">⌂</a>{children}<a href={menu} aria-label="Channels">▦</a>
  </nav>;
}
