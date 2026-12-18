// Reload button for the web app: a home-screen app has no browser reload.
document.querySelectorAll("[data-refresh]").forEach((button) => {
  button.addEventListener("click", () => window.location.reload());
});
