const interests = ["Painting", "Dancing", "Music", "Novels", "Basketball", "Kho-Kho", "Debate"];
const box = document.getElementById("chips");
for (let i = 0; i < interests.length; i++) {
  const chip = document.createElement("span");
  chip.textContent = interests[i];
  box.appendChild(chip);
}

const page = location.pathname.split("/").pop() || "index.html";
const links = document.querySelectorAll("nav a");
for (let i = 0; i < links.length; i++) {
  if (links[i].getAttribute("href") === page) {
    links[i].classList.add("active");
  }
}