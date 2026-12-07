const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const timetable = {
  Monday: [
    { time: "8:00–10:00", subject: "Python", venue: "Venue not provided" },
    { time: "10:00–12:00", subject: "Web Dev", venue: "Venue not provided" },
    { time: "12:00–1:00", subject: "Lunch", venue: "" },
    { time: "1:00–3:00", subject: "", venue: "" },
    { time: "3:00–5:00", subject: "", venue: "" }
  ],
  Tuesday: [
    { time: "8:00–10:00", subject: "Python", venue: "Venue not provided" },
    { time: "10:00–12:00", subject: "Comp Arch", venue: "Venue not provided" },
    { time: "12:00–1:00", subject: "Lunch", venue: "" },
    { time: "1:00–3:00", subject: "Calculus", venue: "Venue not provided" },
    { time: "3:00–5:00", subject: "", venue: "" }
  ],
  Wednesday: [
    { time: "8:00–10:00", subject: "Python", venue: "Venue not provided" },
    { time: "10:00–12:00", subject: "", venue: "" },
    { time: "12:00–1:00", subject: "Lunch", venue: "" },
    { time: "1:00–3:00", subject: "", venue: "" },
    { time: "3:00–5:00", subject: "EDM", venue: "Venue not provided" }
  ],
  Thursday: [
    { time: "8:00–10:00", subject: "Comp Arch", venue: "Venue not provided" },
    { time: "10:00–12:00", subject: "Statistics", venue: "Venue not provided" },
    { time: "12:00–1:00", subject: "Lunch", venue: "" },
    { time: "1:00–3:00", subject: "EDM", venue: "Venue not provided" },
    { time: "3:00–5:00", subject: "Web Dev", venue: "Venue not provided" }
  ],
  Friday: [
    { time: "8:00–10:00", subject: "Statistics", venue: "Venue not provided" },
    { time: "10:00–12:00", subject: "", venue: "" },
    { time: "12:00–1:00", subject: "Lunch", venue: "" },
    { time: "1:00–3:00", subject: "", venue: "" },
    { time: "3:00–5:00", subject: "", venue: "" }
  ],
  Saturday: [
    { time: "8:00–10:00", subject: "", venue: "" },
    { time: "10:00–12:00", subject: "Calculus", venue: "Venue not provided" },
    { time: "12:00–1:00", subject: "Lunch", venue: "" },
    { time: "1:00–3:00", subject: "Career Dev", venue: "Venue not provided" },
    { time: "3:00–5:00", subject: "Web Dev", venue: "Venue not provided" }
  ],
  Sunday: []
};

const dayTabs = document.getElementById("dayTabs");
const timetableContent = document.getElementById("timetableContent");
const todayLabel = document.getElementById("todayLabel");

function getToday() {
  return days[(new Date().getDay() + 6) % 7];
}

function getActiveClass(day, entry) {
  if (!entry.subject || entry.subject === "Lunch" || day !== getToday()) {
    return false;
  }

  const [startHour, endHour] = entry.time.split("–").map((time) => {
    const [hour, minute] = time.split(":").map(Number);
    return hour * 60 + (minute || 0);
  });
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  return currentMinutes >= startHour && currentMinutes < endHour;
}

function createClassBlock(entry, isActive) {
  if (!entry.subject) {
    return "";
  }
  if (entry.subject === "Lunch") {
    return '<div class="rounded-3 bg-warning-subtle text-warning-emphasis p-3 fw-semibold"><i class="bi bi-cup-hot me-2" aria-hidden="true"></i>Lunch</div>';
  }

  const blockColor = isActive ? "bg-primary text-white" : "bg-primary-subtle text-primary-emphasis";
  const nowBadge = isActive ? '<span class="badge text-bg-light text-primary ms-2">NOW</span>' : "";
  return `<div class="rounded-3 ${blockColor} p-3"><div class="d-flex flex-wrap align-items-center fw-semibold">${entry.subject}${nowBadge}</div><div class="small mt-1">${entry.time}</div><div class="small">${entry.venue}</div></div>`;
}

function renderTimetable(selectedDay) {
  const entries = timetable[selectedDay];
  if (entries.length === 0) {
    timetableContent.innerHTML = '<div class="alert alert-light border mb-0" role="status"><i class="bi bi-calendar-check me-2 text-primary" aria-hidden="true"></i>No classes scheduled for Sunday.</div>';
    return;
  }

  const rows = entries.map((entry) => {
    const isActive = getActiveClass(selectedDay, entry);
    const classBlock = createClassBlock(entry, isActive);
    const rowHighlight = isActive ? "table-primary" : "";
    return `<tr class="${rowHighlight}"><th scope="row" class="text-nowrap align-middle">${entry.time}</th><td class="align-middle">${classBlock}</td></tr>`;
  }).join("");

  const mobileCards = entries.map((entry) => {
    const isActive = getActiveClass(selectedDay, entry);
    const classBlock = createClassBlock(entry, isActive);
    const content = classBlock || '<div class="py-2" aria-label="Free period">&nbsp;</div>';
    return `<article class="card border-0 bg-body-tertiary mb-3"><div class="card-body p-3"><p class="small text-secondary fw-semibold mb-2">${entry.time}</p>${content}</div></article>`;
  }).join("");

  timetableContent.innerHTML = `<div class="d-none d-md-block"><div class="table-responsive"><table class="table table-bordered table-striped table-hover align-middle mb-0"><thead class="table-light"><tr><th scope="col">Time</th><th scope="col">${selectedDay}</th></tr></thead><tbody>${rows}</tbody></table></div></div><div class="d-md-none" aria-label="${selectedDay} classes">${mobileCards}</div>`;
}

function selectDay(day) {
  dayTabs.querySelectorAll("button").forEach((button) => {
    const isSelected = button.dataset.day === day;
    button.classList.toggle("active", isSelected);
    button.setAttribute("aria-selected", String(isSelected));
    button.tabIndex = isSelected ? 0 : -1;
  });
  todayLabel.textContent = `Today: ${getToday()}`;
  renderTimetable(day);
}

days.forEach((day) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "nav-link text-nowrap";
  button.id = `tab-${day.toLowerCase()}`;
  button.dataset.day = day;
  button.setAttribute("role", "tab");
  button.setAttribute("aria-controls", "timetableContent");
  button.addEventListener("click", () => selectDay(day));
  dayTabs.appendChild(button);
  button.textContent = day;
});

document.getElementById("copyrightYear").textContent = new Date().getFullYear();
selectDay(getToday());
window.setInterval(() => selectDay(dayTabs.querySelector('[aria-selected="true"]').dataset.day), 30000);
