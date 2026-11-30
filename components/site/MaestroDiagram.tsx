// @ts-nocheck -- behaviour carried over from the website draft as written (plain DOM script).
"use client"
// Maestro diagram: steps through Connected › Internet down › Reconnected; buttons, play/pause, reduced motion.
import { useEffect } from "react"

export function MaestroDiagram() {
  useEffect(() => {
    (function () {
      var fig = document.querySelector('.mdia');
      if (!fig) return;
      var STATES = {
        connected: { name: 'Connected.', text: 'Staff PCs and tablets open MYCURE from the desktop server over the local network. While the internet is up, the server syncs with the rest of your network.' },
        down: { name: 'Internet down.', text: 'The site’s internet connection drops. The team keeps registering patients and updating records on the site’s local network.' },
        reconnected: { name: 'Reconnected.', text: 'Changes sync when the connection returns. If the same entry is changed at the site and elsewhere in your network while the site is disconnected, only the later change is kept.' }
      };
      var ORDER = ['connected', 'down', 'reconnected'];
      var DWELL = 4800;
      var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
      var isStatic = /[?&]static\b/.test(location.search);
      var bar = fig.querySelector('.mdia-bar');
      var buttons = fig.querySelectorAll('[data-mdia-state]');
      var toggle = fig.querySelector('.mdia-toggle');
      var live = fig.querySelector('.mdia-desc');
      var nameEl = fig.querySelector('.mdia-name');
      var textEl = fig.querySelector('.mdia-text');
      var descs = fig.querySelectorAll('desc');
      var current = 'connected', playing = false, onscreen = true, timer = null, i;

      function motionOK() { return !isStatic && !(mq && mq.matches); }

      function show(key) {
        var s = STATES[key];
        current = key;
        fig.setAttribute('data-state', key);
        for (i = 0; i < buttons.length; i++) {
          buttons[i].setAttribute('aria-pressed', String(buttons[i].getAttribute('data-mdia-state') === key));
        }
        nameEl.textContent = s.name;
        textEl.textContent = s.text;
        for (i = 0; i < descs.length; i++) descs[i].textContent = s.name + ' ' + s.text;
      }

      function schedule() {
        clearTimeout(timer);
        timer = null;
        if (playing && onscreen && !document.hidden) {
          timer = setTimeout(function () {
            show(ORDER[(ORDER.indexOf(current) + 1) % ORDER.length]);
            schedule();
          }, DWELL);
        }
      }

      function setPlaying(p) {
        playing = !!p && motionOK();
        fig.classList.toggle('is-paused', !playing);
        toggle.textContent = playing ? 'Pause animation' : 'Play animation';
        // While it advances on its own, stay quiet; announce once the viewer is in control.
        live.setAttribute('aria-live', playing ? 'off' : 'polite');
        schedule();
      }

      function applyMotion() {
        var ok = motionOK();
        fig.classList.toggle('is-motion', ok);
        toggle.hidden = !ok;
        setPlaying(ok && playing);
      }

      for (i = 0; i < buttons.length; i++) {
        buttons[i].addEventListener('click', function () {
          setPlaying(false);
          show(this.getAttribute('data-mdia-state'));
        });
      }
      toggle.addEventListener('click', function () { setPlaying(!playing); });

      if (mq) {
        var onChange = function () { if (!motionOK()) playing = false; applyMotion(); };
        if (mq.addEventListener) mq.addEventListener('change', onChange);
        else if (mq.addListener) mq.addListener(onChange);
      }
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (entries) {
          onscreen = entries[entries.length - 1].isIntersecting;
          fig.classList.toggle('is-offscreen', !onscreen);
          schedule();
        }).observe(fig);
      }
      document.addEventListener('visibilitychange', schedule);

      bar.hidden = false;
      show('connected');
      playing = motionOK();
      applyMotion();
    })();
  }, [])
  return null
}
