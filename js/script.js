/* ==========================================================
   Personal website – Colwyn Gilbert
   JavaScript enhancements (5 features):
   1. Time-based welcome message
   2. Dark / light mode toggle
   3. Live digital clock and date
   4. Add skills to the table from a form
   5. Back-to-top button
   ========================================================== */

/* ---------- Feature 1: welcome message based on time ---------- */
function getGreeting(hour) {
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

function showWelcomeMessage() {
  const welcome = document.getElementById("welcome-message");
  if (!welcome) return;

  const hour = new Date().getHours(); // visitor's local time
  welcome.textContent = getGreeting(hour) + "! Welcome to my website.";
}

/* ---------- Feature 2: dark / light mode toggle ---------- */
function applyTheme(theme) {
  const button = document.getElementById("theme-toggle");
  const isDark = theme === "dark";

  document.body.classList.toggle("dark-mode", isDark);
  button.textContent = isDark ? "Light mode" : "Dark mode";
  button.setAttribute("aria-pressed", String(isDark));
}

function setupThemeToggle() {
  const button = document.getElementById("theme-toggle");
  if (!button) return;

  // Remember the visitor's choice between visits
  applyTheme(localStorage.getItem("theme") || "light");

  button.addEventListener("click", function () {
    const newTheme = document.body.classList.contains("dark-mode") ? "light" : "dark";
    applyTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  });
}

/* ---------- Feature 3: live digital clock and date ---------- */
function updateClock() {
  const clock = document.getElementById("clock");
  const now = new Date();

  const date = now.toLocaleDateString("en-GB", {
    weekday: "short", day: "numeric", month: "short", year: "numeric"
  });
  const time = now.toLocaleTimeString("en-GB"); // hh:mm:ss

  clock.textContent = date + " | " + time;
}

function startClock() {
  if (!document.getElementById("clock")) return;
  updateClock();                    // show immediately
  setInterval(updateClock, 1000);   // then refresh every second
}

/* ---------- Feature 4: add a skill row from form values ---------- */
function addSkillRow(name, level) {
  const tableBody = document.getElementById("skills-body");

  // Create the new row and cells, then add them to the table
  const row = document.createElement("tr");
  const nameCell = document.createElement("td");
  const levelCell = document.createElement("td");

  nameCell.textContent = name;   // textContent keeps user input safe
  levelCell.textContent = level;

  row.appendChild(nameCell);
  row.appendChild(levelCell);
  tableBody.appendChild(row);
}

function setupSkillForm() {
  const form = document.getElementById("skill-form");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page from reloading

    const nameInput = document.getElementById("skill-name");
    const levelSelect = document.getElementById("skill-level");
    const message = document.getElementById("skill-message");

    const name = nameInput.value.trim();
    const level = levelSelect.value;

    // Validate the value that was typed in
    if (name === "") {
      message.textContent = "Please enter a skill name.";
      return;
    }

    addSkillRow(name, level);
    message.textContent = "Added: " + name + " (" + level + ")";
    form.reset();
    nameInput.focus();
  });
}

/* ---------- Feature 5: back-to-top button ---------- */
function setupBackToTop() {
  const button = document.getElementById("back-to-top");
  if (!button) return;

  // Show the button only after scrolling down 300px
  window.addEventListener("scroll", function () {
    button.hidden = window.scrollY < 300;
  });

  button.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---------- Start everything once the page is ready ---------- */
showWelcomeMessage();
setupThemeToggle();
startClock();
setupSkillForm();
setupBackToTop();
