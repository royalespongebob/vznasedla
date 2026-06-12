const pages = Array.from(document.querySelectorAll(".main-container"));

let currentIndex = 0;
let history = [0];

function showPage(index) {
  pages.forEach((p, i) => {
    p.style.display = i === index ? "block" : "none";
  });
}

function goTo(index, pushHistory = true) {
  if (index < 0 || index >= pages.length) return;

  if (pushHistory) {
    history.push(index);
  }

  currentIndex = index;
  showPage(currentIndex);
}

function goBack() {
  if (history.length > 1) {
    history.pop(); // remove current
    const prev = history[history.length - 1];
    currentIndex = prev;
    showPage(prev);
  }
}

showPage(0);

document.querySelectorAll(".nav-menu .home").forEach(btn => {
  btn.addEventListener("click", () => goTo(0));
});

// Vznášedla → page 5 (index 4)
document.querySelectorAll(".nav-menu .rides").forEach(btn => {
  btn.addEventListener("click", () => goTo(4));
});

// Profil → last container
document.querySelectorAll(".nav-menu .account").forEach(btn => {
  btn.addEventListener("click", () => goTo(pages.length - 1));
});

document.querySelectorAll(".payment.button").forEach(btn => {
  if (btn.textContent.includes("Potvrdit")) {
    btn.addEventListener("click", () => goTo(1));
  }
});

document.querySelectorAll(".car-type .car-price").forEach(btn => {
  btn.addEventListener("click", () => goTo(2));
});

document.querySelectorAll(".payment.button").forEach(btn => {
  if (btn.textContent.includes("Pokračovat")) {
    btn.addEventListener("click", () => goTo(3));
  }
});

document.querySelectorAll(".payment.button").forEach(btn => {
  if (btn.textContent.includes("Zaplatit")) {
    btn.addEventListener("click", () => {
      // intentionally empty
    });
  }
});

document.querySelectorAll(".go-back").forEach(btn => {
  btn.addEventListener("click", goBack);
});

document.querySelectorAll(".steps-container .step").forEach(step => {
  step.addEventListener("click", () => {
    const text = step.textContent.trim();

    if (text.includes("Kde a kdy")) {
      goTo(0);
    }

    if (text.includes("Výběr")) {
      goTo(1);
    }

    if (text.includes("Souhrn")) {
      goTo(3);
    }
  });
});