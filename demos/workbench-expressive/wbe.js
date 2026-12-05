(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector("[data-theme-toggle]");
  const savedTheme = (() => { try { return localStorage.getItem("wbe-theme"); } catch { return null; } })();
  if(savedTheme === "dark" || savedTheme === "light") root.dataset.theme = savedTheme;

  if(themeButton){
    themeButton.setAttribute("aria-label",root.dataset.theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
    themeButton.addEventListener("click",() => {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      themeButton.setAttribute("aria-label",root.dataset.theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
      try { localStorage.setItem("wbe-theme",root.dataset.theme); } catch {}
    });
  }

  const expressiveSelector = [
    ".c-btn",".c-icon-btn",".theme-button",".c-switch",".c-check",".c-radio",".c-tab",
    ".c-chip",".c-navitem",".top-nav a",".c-list__row",".c-card-action",".field",".range-wrap",
    ".accordion",".accordion summary","[data-express]"
  ].join(",");
  const timers = new WeakMap();
  const lastPress = new WeakMap();

  function express(element,duration=760){
    if(!element) return;
    element.classList.remove("is-expressing");
    void element.offsetWidth;
    element.classList.add("is-expressing");
    clearTimeout(timers.get(element));
    timers.set(element,setTimeout(() => element.classList.remove("is-expressing"),duration));
  }

  function targetFor(node){
    if(!(node instanceof Element)) return null;
    if(node.closest("[data-signature-fixed],dialog,.c-dropdown,.c-menu,.toast")) return null;
    return node.closest(expressiveSelector);
  }

  document.addEventListener("pointerover",event => {
    const target = targetFor(event.target);
    if(!target || (event.relatedTarget && target.contains(event.relatedTarget))) return;
    target.classList.add("is-hovering");
  });

  document.addEventListener("pointerout",event => {
    const target = targetFor(event.target);
    if(!target || (event.relatedTarget && target.contains(event.relatedTarget))) return;
    target.classList.remove("is-hovering");
  });

  document.addEventListener("pointerdown",event => {
    const target = targetFor(event.target);
    if(!target) return;
    const rect = target.getBoundingClientRect();
    target.style.setProperty("--press-x",(event.clientX - rect.left) + "px");
    target.style.setProperty("--press-y",(event.clientY - rect.top) + "px");
    target.classList.add("is-pressed","is-rippling");
    clearTimeout(target._wbePressTimer);
    target._wbePressTimer = setTimeout(() => target.classList.remove("is-rippling"),560);
    lastPress.set(target,Date.now());
    express(target,760);
  });

  ["pointerup","pointercancel"].forEach(type => {
    document.addEventListener(type,() => {
      document.querySelectorAll(".is-pressed").forEach(element => {
        clearTimeout(element._wbeReleaseTimer);
        element._wbeReleaseTimer = setTimeout(() => element.classList.remove("is-pressed"),90);
      });
    });
  });

  document.addEventListener("click",event => {
    const target = targetFor(event.target);
    if(!target) return;
    if(Date.now() - (lastPress.get(target) || 0) < 450) return;
    express(target,760);
  });

  document.addEventListener("focusin",event => {
    const target = event.target.closest(".field input,.field select,.field textarea");
    if(!target) return;
    const field = target.closest(".field");
    field.classList.add("has-focus");
    express(field,600);
  });

  document.addEventListener("focusout",event => {
    const field = event.target.closest(".field");
    if(field && !field.contains(event.relatedTarget)) field.classList.remove("has-focus");
  });

  document.addEventListener("input",event => {
    const target = event.target;
    if(target.matches(".field input,.field textarea,.field select")){
      express(target.closest(".field"),520);
    }else if(target.matches('input[type="range"]')){
      express(target.closest(".range-wrap") || target,440);
    }
  });

  document.addEventListener("change",event => {
    const input = event.target;
    if(input.matches('input[type="checkbox"],input[type="radio"]')){
      express(input.closest(".c-check,.c-radio") || input,520);
    }
  });

  document.querySelectorAll("[data-switch]").forEach(control => {
    control.addEventListener("click",() => {
      control.setAttribute("aria-checked",String(control.getAttribute("aria-checked") !== "true"));
      express(control,620);
    });
  });

  document.querySelectorAll('[role="tab"]').forEach(tab => {
    tab.addEventListener("click",() => {
      const group = tab.closest('[role="tablist"]');
      if(!group) return;
      group.querySelectorAll('[role="tab"]').forEach(item => item.setAttribute("aria-selected",String(item === tab)));
    });
  });

  document.querySelectorAll("[data-chip-group]").forEach(group => {
    group.querySelectorAll("[data-chip]").forEach(chip => {
      chip.addEventListener("click",() => {
        group.querySelectorAll("[data-chip]").forEach(item => item.setAttribute("aria-pressed",String(item === chip)));
      });
    });
  });

  document.querySelectorAll("[data-nav-group]").forEach(group => {
    group.querySelectorAll("a.c-navitem").forEach(link => {
      link.addEventListener("click",event => {
        event.preventDefault();
        group.querySelectorAll("a.c-navitem").forEach(item => item.removeAttribute("aria-current"));
        link.setAttribute("aria-current","page");
      });
    });
  });

  document.querySelectorAll('input[data-indeterminate="true"]').forEach(input => { input.indeterminate = true; });

  document.querySelectorAll("[data-select-row]").forEach(row => {
    row.addEventListener("click",() => row.setAttribute("aria-selected",String(row.getAttribute("aria-selected") !== "true")));
  });

  document.querySelectorAll("[data-range]").forEach(range => {
    const output = document.querySelector(range.dataset.range);
    const update = () => { if(output) output.textContent = range.value; };
    range.addEventListener("input",update);
    update();
  });

  document.querySelectorAll("[data-dialog-open]").forEach(button => {
    button.addEventListener("click",() => {
      const dialog = document.querySelector(button.dataset.dialogOpen);
      if(dialog && typeof dialog.showModal === "function") dialog.showModal();
    });
  });
  document.querySelectorAll("[data-dialog-close]").forEach(button => {
    button.addEventListener("click",() => button.closest("dialog")?.close());
  });

  document.querySelectorAll("[data-toast]").forEach(button => {
    button.addEventListener("click",() => {
      const toast = document.querySelector("#demo-toast");
      if(!toast) return;
      toast.classList.add("show");
      clearTimeout(window.__wbeToastTimer);
      window.__wbeToastTimer = setTimeout(() => toast.classList.remove("show"),2400);
    });
  });

  document.querySelectorAll("form[data-demo-form]").forEach(form => {
    form.addEventListener("submit",event => {
      event.preventDefault();
      const status = form.querySelector("[role=status]");
      if(status) status.textContent = "Demo submitted. No data was sent.";
    });
  });

  document.querySelectorAll("[data-motion-play]").forEach(button => {
    button.addEventListener("click",() => {
      const ball = document.querySelector("#motion-ball");
      if(!ball) return;
      ball.classList.remove("is-returning","is-active");
      void ball.offsetWidth;
      ball.classList.add("is-active");
      setTimeout(() => {
        ball.classList.remove("is-active");
        ball.classList.add("is-returning");
      },720);
      setTimeout(() => ball.classList.remove("is-returning"),1200);
    });
  });

  document.querySelectorAll("[data-loading-toggle]").forEach(button => {
    button.addEventListener("click",() => {
      const spinner = document.querySelector("#motion-spinner");
      if(!spinner) return;
      const paused = spinner.classList.toggle("is-paused");
      button.setAttribute("aria-pressed",String(paused));
      button.textContent = paused ? "Resume preview" : "Pause preview";
    });
  });

  document.querySelectorAll("[data-progress-play]").forEach(button => {
    button.addEventListener("click",() => {
      const progress = document.querySelector("#motion-progress");
      if(!progress) return;
      progress.classList.add("is-running");
      button.disabled = true;
      setTimeout(() => {
        progress.classList.remove("is-running");
        progress.style.setProperty("--progress","100%");
        button.disabled = false;
        setTimeout(() => progress.style.setProperty("--progress","45%"),900);
      },2100);
    });
  });
})();