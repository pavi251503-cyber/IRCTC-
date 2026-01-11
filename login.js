const textElement = document.getElementById("text");
const texts = ["LOYALTY", "UP TO 10% CASHBACK"];
let i = 0;

setInterval(() => {
  textElement.classList.add("flip");

  setTimeout(() => {
    i = (i + 1) % texts.length;
    textElement.textContent = texts[i];
    textElement.classList.remove("flip");
  }, 300);

}, 3000);
const loginBtn = document.getElementById("loginBtn");
const modal = document.getElementById("loginModal");
const closeBtn = document.querySelector(".close");

// Open modal
loginBtn.onclick = function () {
  modal.style.display = "block";
};

// Close modal
closeBtn.onclick = function () {
  modal.style.display = "none";
};

// Close when clicking outside
window.onclick = function (event) {
  if (event.target === modal) {
    modal.style.display = "none";
  }
};