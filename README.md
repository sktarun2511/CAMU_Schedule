# Ex08 CAMU Schedule using Bootstrap
## Date: 07-12-2026

## AIM:
To design a responsive and visually appealing CAMU Schedule using Bootstrap.

## DESIGN STEPS:

### Step 1:
Clone the repository from GitHub.

### Step 2:
Create the website structure with an HTML page and a separate JavaScript file.

### Step 3:
Add the Bootstrap 5 and Bootstrap Icons CDN links inside the `<head>` section.

### Step 4:
Create a responsive navigation bar and student profile card using Bootstrap components.

### Step 5:
Add interactive day tabs and render the selected day's timetable from JavaScript data.

### Step 6:
Use the system date and time to select the current day and highlight an active class.

### Step 7:
Add a responsive timetable table, mobile class cards and a student information footer.

### Step 8:
Run the website on localhost and verify the desktop and mobile layouts.

## PROGRAM :

### index.html

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="A responsive weekly CAMU college schedule for TARUN K.">
  <title>CAMU Schedule | TARUN K</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossorigin="anonymous">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
</head>
<body class="bg-body-tertiary">
  <nav class="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
    <div class="container">
      <a class="navbar-brand fw-semibold" href="#home"><i class="bi bi-calendar3 me-2" aria-hidden="true"></i>CAMU Schedule</a>
      <div class="d-flex align-items-center gap-2 order-lg-3">
        <a class="d-flex align-items-center gap-2 text-white text-decoration-none" href="#profile" aria-label="View TARUN K's profile">
          <span class="rounded-circle bg-white text-primary d-inline-flex align-items-center justify-content-center p-2" aria-hidden="true"><i class="bi bi-person-fill"></i></span>
          <span class="small fw-medium d-none d-md-inline">TARUN K</span>
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavigation" aria-controls="mainNavigation" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
      </div>
      <div class="collapse navbar-collapse" id="mainNavigation">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item"><a class="nav-link" href="#home">Home</a></li>
          <li class="nav-item"><a class="nav-link" href="#timetable">Timetable</a></li>
          <li class="nav-item"><a class="nav-link" href="#profile">Profile</a></li>
        </ul>
      </div>
    </div>
  </nav>

  <main id="home" class="container py-4 py-lg-5">
    <header class="mb-4">
      <p class="text-primary fw-semibold text-uppercase small mb-2">Student portal</p>
      <h1 class="h2 fw-bold mb-1">My Schedule</h1>
      <p class="text-secondary mb-0">Your weekly classes, all in one place.</p>
    </header>

    <section id="profile" class="card border-0 shadow-sm rounded-4 mb-4" aria-labelledby="profileHeading">
      <div class="card-body p-4">
        <div class="row align-items-center g-4">
          <div class="col-auto">
            <span class="rounded-circle bg-primary-subtle text-primary d-inline-flex align-items-center justify-content-center p-4" role="img" aria-label="Profile photograph unavailable">
              <i class="bi bi-person-fill display-5" aria-hidden="true"></i>
            </span>
          </div>
          <div class="col">
            <p class="small text-secondary text-uppercase fw-semibold mb-1">Student profile</p>
            <h2 id="profileHeading" class="h4 fw-bold mb-1">TARUN K</h2>
            <p class="text-secondary mb-0">Registration Number: 26015012</p>
          </div>
          <div class="col-12 col-lg-5">
            <div class="row g-3">
              <div class="col-12 col-sm-6">
                <p class="small text-secondary mb-1">Department</p>
                <p class="fw-medium mb-0">Computer Science and Engineering (CSE)</p>
              </div>
              <div class="col-6">
                <p class="small text-secondary mb-1">Academic Year</p>
                <p class="fw-medium mb-0">First Year</p>
              </div>
              <div class="col-6">
                <p class="small text-secondary mb-1">Semester</p>
                <p class="fw-medium mb-0">First Semester</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="timetable" class="card border-0 shadow-sm rounded-4" aria-labelledby="timetableHeading">
      <div class="card-body p-3 p-md-4">
        <div class="d-flex flex-column flex-md-row justify-content-md-between align-items-start gap-2 mb-3">
          <div>
            <h2 id="timetableHeading" class="h4 fw-bold mb-1">Weekly timetable</h2>
            <p class="text-secondary mb-0">Select a day to view your classes.</p>
          </div>
          <span id="todayLabel" class="badge rounded-pill text-bg-primary"></span>
        </div>

        <div id="dayTabs" class="nav nav-pills flex-nowrap overflow-x-auto gap-2 mb-4" role="tablist" aria-label="Days of the week"></div>
        <div id="timetableContent" role="tabpanel" aria-live="polite"></div>
      </div>
    </section>
  </main>

  <footer class="bg-white border-top mt-5">
    <div class="container py-4">
      <div class="row g-3 align-items-center">
        <div class="col-md">
          <p class="fw-semibold mb-1">TARUN K <span class="text-secondary fw-normal">· 26015012</span></p>
          <p class="small text-secondary mb-0">Computer Science and Engineering · First Year · First Semester</p>
        </div>
        <div class="col-md-auto text-md-end">
          <p class="small text-secondary mb-1">Developed by TARUN K</p>
          <p class="small text-secondary mb-0">&copy; <span id="copyrightYear"></span> CAMU Schedule</p>
        </div>
      </div>
    </div>
  </footer>

  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz" crossorigin="anonymous"></script>
  <script src="script.js"></script>
</body>
</html>
```

### script.js

```js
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
```

## OUTPUT:

**Desktop view**

![Desktop output](assets/images/desktop.png)

**Mobile view**

![Mobile output](assets/images/mobile.png)

## RESULT:
A responsive and visually appealing CAMU Schedule web page using Bootstrap is designed successfully.
