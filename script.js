document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll(".nav-links a");

  links.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      alert(`You clicked on "${link.textContent}" — more coming soon!`);
    });
  });

  const btn = document.querySelector(".btn");
  btn.addEventListener("click", () => {
    alert("Thanks for exploring NeoFlow 🚀");
  });
});
