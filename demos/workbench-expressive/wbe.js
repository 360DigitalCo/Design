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

  const timers = new WeakMap();
  function express(element,duration=680){
    if(!element) return;
    element.classList.add("is-expressing");
    clearTimeout(timers.get(element));
    timers.set(element,setTimeout(() => element.classList.remove("is-expressing"),duration));
  }

  document.addEventListener("click",event => {
    const target = event.target.closest("[data-express]");
    if(target) express(target);
  });

  document.addEventListener("input",event => {
    const target = event.target.closest("[data-express]");
    if(target) express(target,420);
  });

  document.querySelectorAll("[data-switch]").forEach(control => {
    control.addEventListener("click",() => {
      const next = control.getAttribute("aria-checked") !== "true";
      control.setAttribute("aria-checked",String(next));
      express(control,520);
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

  document.querySelectorAll('input[data-indeterminate="true"]').forEach(input => { input.indeterminate = true; });

  document.querySelectorAll("[data-nav-group]").forEach(group => {
    group.querySelectorAll("a.c-navitem").forEach(link => {
      link.addEventListener("click",event => {
        event.preventDefault();
        group.querySelectorAll("a.c-navitem").forEach(item => item.removeAttribute("aria-current"));
        link.setAttribute("aria-current","page");
      });
    });
  });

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
      window.__wbeToastTimer = setTimeout(() => toast.classList.remove("show"),2200);
    });
  });

  document.querySelectorAll("form[data-demo-form]").forEach(form => {
    form.addEventListener("submit",event => {
      event.preventDefault();
      const status = form.querySelector("[role=status]");
      if(status) status.textContent = "Demo submitted. No data was sent.";
    });
  });
})();