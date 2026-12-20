(() => {
  const toggle = document.getElementById("languageToggle");
  const year = document.getElementById("year");
  let language = "en";
  if (year) year.textContent = new Date().getFullYear();

  function setLanguage(next) {
    language = next;
    document.documentElement.lang = next;
    document.querySelectorAll("[data-en][data-id]").forEach((element) => {
      const value = element.getAttribute(next === "id" ? "data-id" : "data-en");
      if (value !== null) element.innerHTML = value;
    });
    if (toggle) {
      toggle.innerHTML = next === "en" ? "<strong>EN</strong> <span>/</span> ID" : "ID <span>/</span> <strong>EN</strong>";
      toggle.setAttribute("aria-label", next === "en" ? "Switch language to Indonesian" : "Switch language to English");
    }
    try { localStorage.setItem("portfolio-language", next); } catch (_) {}
  }

  if (toggle) toggle.addEventListener("click", () => setLanguage(language === "en" ? "id" : "en"));
  let saved = "en";
  try { saved = localStorage.getItem("portfolio-language") || "en"; } catch (_) {}
  setLanguage(saved === "id" ? "id" : "en");
})();