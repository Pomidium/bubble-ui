// Local placement hints, not mandatory page templates.
const placements={
 tile:['launcher','Beside peer destinations, with a short caption directly under the artwork.','dots','dock'],
 pill:['command','After the fields it commits. Keep alternate actions in the same row.','field','switch'],
 switch:['preference','Keep the setting label on the same baseline. Indent dependent controls below.','range','tag'],
 orb:['shortcut','At the end of a tool strip or on the outer edge of a dock.','dock'],
 tabs:['view mode','Attach to the top edge of the one view that changes. Keep its selection in place.','field','tile'],
 field:['filter','Immediately above the collection it searches; show match count at the collection edge.','tabs','tile'],
 range:['adjustment','Align label, track and numeric value. Put presets below the track.','switch'],
 tag:['feedback','Beside the object whose state it describes, never in a detached summary card.','switch','clock'],
 clock:['readout','In the quiet center of a dock or the trailing end of a status bar.','dock'],
 dots:['position','Directly below the paged view; pair with previous and next actions.','tile'],
 fold:['group','Start a subordinate group. Indent its contents one step under the header.','switch','range'],
 dock:['persistent tools','Share the lower edge of the view. Put actions at its ends and state between them.','orb','clock']
};
for(const c of components){const p=placements[c.id];if(p)c.placement={role:p[0],rule:p[1],companions:p.slice(2)}}
for(const c of components)c.traits={selector:'.rp-'+c.id,axes:c.id==='clock'?['pulse']:['glass','round','pulse']};
