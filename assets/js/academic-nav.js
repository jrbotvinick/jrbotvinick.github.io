(() => {
  const menu = document.querySelector(".bar details");
  const close = () => {
    menu.open = false;
  };

  document.addEventListener("click", (event) => {
    if (!menu.contains(event.target) || event.target.closest("a")) close();
  });
  document.addEventListener("focusin", (event) => {
    if (!menu.contains(event.target)) close();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.open) {
      close();
      menu.querySelector("summary").focus();
    }
  });
  window.addEventListener("pageshow", close);
  window.matchMedia("(max-width: 930px)").addEventListener("change", close);
})();
