const tabs = document.querySelectorAll(".tab-btn");
const screens = document.querySelectorAll(".phone-screen");

tabs.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.screen;

    tabs.forEach((item) => item.classList.remove("active"));
    btn.classList.add("active");

    screens.forEach((screen) => {
      screen.classList.toggle("active", screen.dataset.screen === target);
    });
  });
});

const d = document.getElementById("days");
const h = document.getElementById("hours");
const m = document.getElementById("mins");

if (d && h && m) {
  let fakeMinutes = 34;
  setInterval(() => {
    fakeMinutes -= 1;
    if (fakeMinutes < 0) fakeMinutes = 59;
    m.textContent = String(fakeMinutes).padStart(2, "0");
  }, 5000);
}
