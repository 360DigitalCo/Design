(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector("[data-theme-toggle]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const timers = new WeakMap();
  const lastExpress = new WeakMap();
  const releaseTimers = new WeakMap();
  const heldExpressive = new Set();

  const expressiveSelector = [
    ".c-btn",".c-icon-btn",".theme-button",".c-switch",".c-check",".c-radio",".c-tab",
    ".c-chip",".c-navitem",".top-nav a",".c-list__row",".c-card-action",".field",
    ".range-wrap",".accordion summary","[data-express]"
  ].join(",");

  try{
    const savedTheme = localStorage.getItem("wbe-theme");
    if(savedTheme === "dark" || savedTheme === "light") root.dataset.theme = savedTheme;
  }catch{}

  function updateThemeLabel(){
    if(!themeButton) return;
    themeButton.setAttribute("aria-label",root.dataset.theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
  }

  updateThemeLabel();

  function setButtonTiming(element){
    if(!element || !element.matches(".c-btn")) return 320;

    const width = element.getBoundingClientRect().width;
    const extra = Math.max(0,width - 180);
    const morphTime = Math.min(560,Math.round(320 + extra * .22));
    const fillTime = Math.min(460,Math.round(240 + extra * .16));

    element.style.setProperty("--wbe-morph-time",morphTime + "ms");
    element.style.setProperty("--wbe-fill-time",fillTime + "ms");
    return morphTime;
  }

  function express(element,duration=280){
    if(!element || reduceMotion) return;
    const now = Date.now();
    if(now - (lastExpress.get(element) || 0) < 100) return;

    lastExpress.set(element,now);
    if(element.matches(".c-btn")) duration = Math.max(duration,setButtonTiming(element));

    element.classList.remove("is-expressing");
    void element.offsetWidth;
    element.classList.add("is-expressing");

    clearTimeout(timers.get(element));
    timers.set(element,setTimeout(() => {
      element.classList.remove("is-expressing");
      timers.delete(element);
    },duration));
  }

  function holdExpression(element){
    if(!element || reduceMotion) return;
    if(element.matches(".c-btn")) setButtonTiming(element);

    clearTimeout(timers.get(element));
    timers.delete(element);
    element.classList.add("is-expressing");
    heldExpressive.add(element);
  }

  function targetFor(node){
    if(!(node instanceof Element)) return null;
    if(node.closest("[data-signature-fixed],dialog,.c-dropdown,.c-menu,.toast")) return null;
    return node.closest(expressiveSelector);
  }

  function pressTarget(element){
    return element && element.matches(".c-btn,.c-icon-btn,.theme-button,.c-switch,.c-tab,.c-chip,.c-navitem,.top-nav a,.c-list__row,.c-card-action");
  }

  function releasePressed(){
    heldExpressive.forEach(element => element.classList.remove("is-expressing"));
    heldExpressive.clear();

    document.querySelectorAll(".is-pressed").forEach(element => {
      clearTimeout(releaseTimers.get(element));
      releaseTimers.set(element,setTimeout(() => {
        element.classList.remove("is-pressed");
        releaseTimers.delete(element);
      },60));
    });
  }

  function showToast(message){
    const toast = document.querySelector("#demo-toast");
    if(!toast) return;
    if(message) toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("show"),2400);
  }

  document.addEventListener("pointerdown",event => {
    const target = targetFor(event.target);
    if(!target) return;

    if(target.matches(".c-btn,.c-icon-btn,.theme-button")){
      holdExpression(target);
    }else{
      express(target,280);
    }

    if(pressTarget(target)) target.classList.add("is-pressed");
  });

  document.addEventListener("pointerup",releasePressed);
  document.addEventListener("pointercancel",releasePressed);
  window.addEventListener("blur",releasePressed);

  document.addEventListener("click",event => {
    const switchButton = event.target.closest("[data-switch]");
    if(switchButton){
      const next = switchButton.getAttribute("aria-checked") !== "true";
      switchButton.setAttribute("aria-checked",String(next));
      express(switchButton);
    }

    const tab = event.target.closest('[role="tab"]');
    if(tab){
      const group = tab.closest('[role="tablist"]');
      if(group){
        group.querySelectorAll('[role="tab"]').forEach(item => {
          item.setAttribute("aria-selected",String(item === tab));
          item.tabIndex = item === tab ? 0 : -1;
        });
      }
    }

    const chip = event.target.closest("[data-chip]");
    if(chip){
      const group = chip.closest("[data-chip-group]");
      if(group){
        group.querySelectorAll("[data-chip]").forEach(item => {
          item.setAttribute("aria-pressed",String(item === chip));
        });
      }
    }

    const navItem = event.target.closest("[data-nav-group] a.c-navitem");
    if(navItem){
      event.preventDefault();
      navItem.closest("[data-nav-group]").querySelectorAll("a.c-navitem").forEach(item => item.removeAttribute("aria-current"));
      navItem.setAttribute("aria-current","page");
    }

    const selectedRow = event.target.closest("[data-select-row]");
    if(selectedRow){
      selectedRow.setAttribute("aria-selected",String(selectedRow.getAttribute("aria-selected") !== "true"));
    }

    const dialogOpen = event.target.closest("[data-dialog-open]");
    if(dialogOpen){
      const dialog = document.querySelector(dialogOpen.dataset.dialogOpen);
      if(dialog && typeof dialog.showModal === "function") dialog.showModal();
    }

    const dialogClose = event.target.closest("[data-dialog-close]");
    if(dialogClose) dialogClose.closest("dialog")?.close();

    const toastButton = event.target.closest("[data-toast]");
    if(toastButton) showToast(toastButton.dataset.toast || "Saved for this demo");

    const progressButton = event.target.closest("[data-progress-play]");
    if(progressButton){
      const progress = document.querySelector("#motion-progress");
      if(progress){
        progress.classList.remove("is-running");
        progress.style.setProperty("--progress","0%");
        void progress.offsetWidth;
        progress.classList.add("is-running");
        progressButton.disabled = true;
        clearTimeout(progress._wbeFinishTimer);
        progress._wbeFinishTimer = setTimeout(() => {
          progress.classList.remove("is-running");
          progress.style.setProperty("--progress","100%");
          progressButton.disabled = false;
          clearTimeout(progress._wbeResetTimer);
          progress._wbeResetTimer = setTimeout(() => progress.style.setProperty("--progress","45%"),900);
        },1500);
      }
    }

    const motionButton = event.target.closest("[data-motion-play]");
    if(motionButton){
      const shape = document.querySelector("#motion-ball");
      if(shape){
        shape.classList.remove("is-active","is-returning");
        void shape.offsetWidth;
        shape.classList.add("is-active");
        clearTimeout(shape._wbeReturnTimer);
        clearTimeout(shape._wbeResetTimer);
        shape._wbeReturnTimer = setTimeout(() => {
          shape.classList.remove("is-active");
          shape.classList.add("is-returning");
        },300);
        shape._wbeResetTimer = setTimeout(() => shape.classList.remove("is-returning"),620);
      }
    }

    const loadingButton = event.target.closest("[data-loading-toggle]");
    if(loadingButton){
      const spinner = document.querySelector("#motion-spinner");
      if(spinner){
        const paused = spinner.classList.toggle("is-paused");
        loadingButton.setAttribute("aria-pressed",String(paused));
        loadingButton.textContent = paused ? "Resume preview" : "Pause preview";
      }
    }

    if(event.detail === 0){
      const target = targetFor(event.target);
      if(target) express(target,target.matches(".c-btn,.c-icon-btn,.theme-button") ? 380 : 280);
    }
  });

  document.addEventListener("focusin",event => {
    const field = event.target.closest(".field");
    if(!field) return;
    field.classList.add("has-focus");
    express(field);
  });

  document.addEventListener("focusout",event => {
    const field = event.target.closest(".field");
    if(field && !field.contains(event.relatedTarget)) field.classList.remove("has-focus");
  });

  document.addEventListener("input",event => {
    const range = event.target.closest('input[type="range"]');
    if(range){
      const output = document.querySelector(range.dataset.range);
      if(output) output.textContent = range.value;
      const wrapper = range.closest(".range-wrap");
      if(wrapper) express(wrapper,220);
      return;
    }

    const input = event.target.closest(".field input,.field textarea,.field select");
    if(input) input.closest(".field")?.classList.add("has-value");
  });

  document.addEventListener("change",event => {
    const input = event.target;
    if(input.matches('input[type="checkbox"],input[type="radio"]')){
      express(input.closest(".c-check,.c-radio") || input);
    }
  });

  document.querySelectorAll('input[data-indeterminate="true"]').forEach(input => {
    input.indeterminate = true;
  });

  document.querySelectorAll("[data-range]").forEach(range => {
    const output = document.querySelector(range.dataset.range);
    if(output) output.textContent = range.value;
  });

  document.querySelectorAll("form[data-demo-form]").forEach(form => {
    form.addEventListener("submit",event => {
      event.preventDefault();
      const status = form.querySelector("[role=status]");
      if(status) status.textContent = "Demo submitted. No data was sent.";
      showToast("Demo submitted. No data was sent.");
    });
  });

  document.querySelectorAll("[data-toast-dismiss]").forEach(button => {
    button.addEventListener("click",() => document.querySelector("#demo-toast")?.classList.remove("show"));
  });

  if(themeButton){
    themeButton.addEventListener("click",() => {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      updateThemeLabel();
      try{localStorage.setItem("wbe-theme",root.dataset.theme)}catch{}
    });
  }
})();