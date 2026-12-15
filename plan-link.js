/* Mark's Launch It! flow.
   - [data-launch-link]: Launch It! buttons (preview toggle, gold banners). They open launch.html, the line-by-line plan page.
   - [data-plan-link]: the checkout buttons on launch.html. They open Mark's prefilled Velocity Launchpad plan
     (Basic funnel, $997 + $100/mo, rep code JUDAH10).
   Paste the plan's private link between the quotes (https://mindstormlabs.vosapp.dev/discovery/r/...).
   While it is empty, every Launch It! and checkout button stays hidden. One place to change it for every page. */
window.TRITON_PLAN_URL = 'https://mindstormlabs.vosapp.dev/discovery/r/9Md1YKUtllBu_rRjogpzqx8weuynftxmd-Z3VdqkfGY';
/* Inside preview.html the toggle already has Launch It!, so pages hide their banner copy when framed. */
try { if (window.self !== window.top) document.documentElement.classList.add('framed'); } catch (e) { document.documentElement.classList.add('framed'); }
(function(){
  var url = window.TRITON_PLAN_URL;
  var ok = /^https:\/\/[a-z0-9.-]+\.vosapp\.dev\/discovery\//.test(url);
  function all(sel){ return [].slice.call(document.querySelectorAll(sel)); }
  function show(){
    if (!ok) return;
    all('[data-plan-link]').forEach(function(a){ a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.hidden = false; });
    all('[data-launch-link], [data-plan-note]').forEach(function(el){ el.hidden = false; });
    all('[data-plan-missing]').forEach(function(el){ el.hidden = true; });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show); else show();
})();
