(() => {
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('wbe-theme');
  if(savedTheme === 'dark' || savedTheme === 'light'){
    root.dataset.theme = savedTheme;
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const timers = new WeakMap();

  function express(element, duration = 330){
    if(!element || reduceMotion) return;
    const oldTimer = timers.get(element);
    if(oldTimer) clearTimeout(oldTimer);
    element.classList.remove('wbe-expressing');
    void element.offsetWidth;
    element.classList.add('wbe-expressing');
    const timer = setTimeout(() => {
      element.classList.remove('wbe-expressing');
      timers.delete(element);
    }, duration);
    timers.set(element, timer);
  }

  function showToast(message){
    const toast = document.getElementById('demo-toast');
    if(!toast) return;
    toast.textContent = message || 'Saved';
    toast.classList.add('is-visible');
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove('is-visible'), 2100);
  }

  document.addEventListener('click', event => {
    const themeButton = event.target.closest('[data-theme-toggle]');
    if(themeButton){
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      localStorage.setItem('wbe-theme', next);
      return;
    }

    const expressTarget = event.target.closest('[data-express], .c-btn, .c-icon-btn');
    if(expressTarget && !expressTarget.disabled) express(expressTarget);

    const switchButton = event.target.closest('[data-switch]');
    if(switchButton){
      const next = switchButton.getAttribute('aria-checked') !== 'true';
      switchButton.setAttribute('aria-checked', String(next));
      switchButton.classList.add('is-changing');
      setTimeout(() => switchButton.classList.remove('is-changing'), reduceMotion ? 0 : 230);
    }

    const selectable = event.target.closest('[data-selectable]');
    if(selectable){
      const next = selectable.getAttribute('aria-pressed') !== 'true';
      selectable.setAttribute('aria-pressed', String(next));
      express(selectable, 300);
    }

    const tab = event.target.closest('[data-tab]');
    if(tab){
      const group = tab.closest('[data-tablist]');
      if(group){
        group.querySelectorAll('[data-tab]').forEach(item => {
          item.setAttribute('aria-selected', String(item === tab));
          item.tabIndex = item === tab ? 0 : -1;
        });
        const targetName = tab.getAttribute('data-tab');
        document.querySelectorAll('[data-panel]').forEach(panel => {
          panel.hidden = panel.getAttribute('data-panel') !== targetName;
        });
      }
    }

    const menuToggle = event.target.closest('[data-menu-toggle]');
    if(menuToggle){
      const menu = document.getElementById(menuToggle.getAttribute('aria-controls'));
      if(menu){
        const open = menu.hidden;
        menu.hidden = !open;
        menuToggle.setAttribute('aria-expanded', String(open));
      }
    }else if(!event.target.closest('.menu-wrap')){
      document.querySelectorAll('.c-menu:not([hidden])').forEach(menu => {
        menu.hidden = true;
        const toggle = document.querySelector('[aria-controls="' + menu.id + '"]');
        if(toggle) toggle.setAttribute('aria-expanded', 'false');
      });
    }

    const dialogOpen = event.target.closest('[data-dialog-open]');
    if(dialogOpen){
      const dialog = document.getElementById(dialogOpen.getAttribute('data-dialog-open'));
      if(dialog && typeof dialog.showModal === 'function') dialog.showModal();
    }

    const dialogClose = event.target.closest('[data-dialog-close]');
    if(dialogClose){
      const dialog = dialogClose.closest('dialog');
      if(dialog) dialog.close();
    }

    const toastButton = event.target.closest('[data-toast]');
    if(toastButton) showToast(toastButton.getAttribute('data-toast') || 'Changes saved');

    const progressButton = event.target.closest('[data-progress-play]');
    if(progressButton){
      const progress = document.getElementById(progressButton.getAttribute('data-progress-play'));
      if(progress){
        progress.style.setProperty('--progress','0%');
        requestAnimationFrame(() => {
          progress.style.setProperty('--progress','100%');
        });
        clearTimeout(progress._resetTimer);
        progress._resetTimer = setTimeout(() => progress.style.setProperty('--progress','0%'), 1500);
      }
    }

    const motionButton = event.target.closest('[data-motion-play]');
    if(motionButton){
      const shape = document.getElementById(motionButton.getAttribute('data-motion-play'));
      express(shape, 380);
    }

    const toastDismiss = event.target.closest('[data-toast-dismiss]');
    if(toastDismiss){
      const toast = document.getElementById('demo-toast');
      if(toast) toast.classList.remove('is-visible');
    }
  });

  document.addEventListener('keydown', event => {
    if(event.key === 'Escape'){
      document.querySelectorAll('.c-menu:not([hidden])').forEach(menu => {
        menu.hidden = true;
        const toggle = document.querySelector('[aria-controls="' + menu.id + '"]');
        if(toggle) toggle.setAttribute('aria-expanded', 'false');
      });
    }
  });

  document.querySelectorAll('[data-tablist]').forEach(group => {
    const active = group.querySelector('[data-tab][aria-selected="true"]') || group.querySelector('[data-tab]');
    if(active){
      group.querySelectorAll('[data-tab]').forEach(item => {
        item.tabIndex = item === active ? 0 : -1;
      });
      document.querySelectorAll('[data-panel]').forEach(panel => {
        panel.hidden = panel.getAttribute('data-panel') !== active.getAttribute('data-tab');
      });
    }
  });

  document.querySelectorAll('[data-toast-on-submit]').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      showToast(form.getAttribute('data-toast-on-submit') || 'Saved');
    });
  });
})();