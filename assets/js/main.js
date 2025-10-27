document.addEventListener("DOMContentLoaded", () => {
  const toggleButton = document.getElementById("theme-toggle");
  const body = document.body;

  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    body.classList.add("dark");
    toggleButton.textContent = " Light";
  }

  toggleButton.addEventListener("click", () => {
    const isDark = body.classList.toggle("dark");

    if (isDark) {
      toggleButton.textContent = " Light";
      localStorage.setItem("theme", "dark");
    } else {
      toggleButton.textContent = " Dark";
      localStorage.setItem("theme", "light");
    }
  });
});
