/* Mark's "get started" link: his prefilled Velocity Launchpad plan (Basic funnel, $997 + $100/mo, rep code JUDAH10).
   Paste the plan's private link between the quotes (https://mindstormlabs.vosapp.dev/discovery/r/...).
   While it is empty, every "get started" link stays hidden. One place to change it for all three pages. */
window.TRITON_PLAN_URL = 'https://mindstormlabs.vosapp.dev/discovery/r/9Md1YKUtllBu_rRjogpzqx8weuynftxmd-Z3VdqkfGY';
(function(){
  var url = window.TRITON_PLAN_URL;
  if (!/^https:\/\/[a-z0-9.-]+\.vosapp\.dev\/discovery\//.test(url)) return;
  function show(){
    [].slice.call(document.querySelectorAll('[data-plan-link]')).forEach(function(a){
      a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.hidden = false;
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show); else show();
})();
