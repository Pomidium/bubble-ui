const links={
 tile:['ChannelTile','launcher navigation preview','M3 4h18v16H3zM3 15h18M7 18h3'],
 pill:['PillButton','action launcher','M8 6h8a6 6 0 1 1 0 12H8A6 6 0 1 1 8 6zM10 12h4'],
 switch:['ToggleSwitch','settings binary state','M8 6h8a6 6 0 1 1 0 12H8A6 6 0 1 1 8 6zM18 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0'],
 orb:['OrbButton','action dock icon','M2 11 12 2l10 9M5 9v12h5v-7h4v7h5V9'],
 tabs:['SegmentedControl','selection radio filter','M3 5h18v14H3zM12 5v14M6 12h3'],
 field:['SearchField','filter icon','M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6'],
 range:['AquaSlider','settings selection','M2 12h9m6 0h5m-5 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0'],
 tag:['StatusLight','state readout','M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M8 12l3 3 5-6'],
 clock:['DockClock','dock readout','M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2'],
 dots:['PageDots','radio navigation selection','M5 12a1 1 0 1 1-2 0 1 1 0 1 1 2 0m9 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0m7 0a1 1 0 1 1-2 0 1 1 0 1 1 2 0'],
 fold:['Disclosure','binary preview','M3 4h18v16H3zM8 10l4 4 4-4'],
 dock:['SilverDock','dock navigation','M2 7q10-4 20 0v11H2zM6 12h1m10 0h1']
};
for(const c of components){const [name,tags]=links[c.id]||[];c.tags=tags?.split(' ')||[];c.react=name?{file:'Bubble.jsx',export:name}:null;c.url='Atlas.html#'+c.id}
for(const c of components)c.related=components.filter(d=>d!==c).map(d=>({id:d.id,shared:d.tags.filter(t=>c.tags.includes(t))})).filter(r=>r.shared.length).sort((a,b)=>b.shared.length-a.shared.length);
