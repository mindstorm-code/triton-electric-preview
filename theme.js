/* Light / dark switch. Loaded in <head> so the saved theme applies before the page paints.
   Any button with [data-theme-toggle] flips it. Choice is kept in localStorage ('triton-theme'). */
(function(){
  var KEY = 'triton-theme', root = document.documentElement;
  function get(){ try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function apply(t){
    if (t === 'dark') root.setAttribute('data-theme', 'dark'); else root.removeAttribute('data-theme');
    var btns = document.querySelectorAll('[data-theme-toggle]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute('aria-pressed', t === 'dark' ? 'true' : 'false');
      btns[i].setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      btns[i].title = t === 'dark' ? 'Light mode' : 'Dark mode';
    }
  }
  apply(get());
  function wire(){
    apply(get());
    document.addEventListener('click', function(e){
      var b = e.target.closest && e.target.closest('[data-theme-toggle]');
      if (!b) return;
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(KEY, next); } catch (err) {}
      apply(next);
    });
    // keep both pages in step when they're open side by side (e.g. the preview frame)
    window.addEventListener('storage', function(e){ if (e.key === KEY) apply(e.newValue); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire); else wire();
})();
