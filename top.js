// Back, forward and reload open a page at the top instead of where it was left.
history.scrollRestoration='manual';
addEventListener('pageshow',e=>{
  const nav=performance.getEntriesByType('navigation')[0];
  if(e.persisted||(nav&&nav.type!=='navigate'))scrollTo({top:0,behavior:'instant'});
});
// Back and forward between sections of the same page go to that section, or to the top if there is none.
addEventListener('popstate',()=>{
  const el=location.hash&&document.getElementById(location.hash.slice(1));
  if(el)el.scrollIntoView();else scrollTo({top:0});
});
