const menuToggles = document.querySelectorAll(".menu-toggle");

menuToggles.forEach((toggle) => {
  const nav = toggle.parentElement?.querySelector(".site-nav");

  if (!nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
});

document.querySelectorAll(".newsletter-form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = form.querySelector("input[type='email']");
    const formName = form.getAttribute("data-form-name") ?? "表單";

    if (!email || !(email instanceof HTMLInputElement)) return;

    if (!email.value.trim()) {
      email.focus();
      return;
    }

    window.alert(`${formName} 已收到，我們會盡快聯絡您。`);
    form.reset();
  });
});
