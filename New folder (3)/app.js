// Expected Ramadan 2027 start dates (local midnight)
const RAMADAN_DATES = {
  feb8: new Date(2027, 1, 8, 0, 0, 0), // Monday, February 8, 2027
  feb9: new Date(2027, 1, 9, 0, 0, 0)  // Tuesday, February 9, 2027 (local moon sighting option)
};

let currentDateKey = "feb8";
let targetDate = RAMADAN_DATES[currentDateKey];

const elements = {
  months: document.getElementById("months"),
  weeks: document.getElementById("weeks"),
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds"),
  grid: document.getElementById("countdownGrid"),
  mubarakBanner: document.getElementById("mubarakBanner"),
  targetLabel: document.getElementById("targetLabel"),
  toggleDateBtn: document.getElementById("toggleDateBtn")
};

function formatTwoDigits(value) {
  return String(Math.max(0, value)).padStart(2, "0");
}

function getRemainingTime(now, target) {
  if (now >= target) {
    return null;
  }

  // Calculate exact full calendar months without going past targetDate
  let months =
    (target.getFullYear() - now.getFullYear()) * 12 +
    (target.getMonth() - now.getMonth());

  let monthAnchor = new Date(now.getTime());
  monthAnchor.setMonth(monthAnchor.getMonth() + months);

  if (monthAnchor > target) {
    months -= 1;
    monthAnchor = new Date(now.getTime());
    monthAnchor.setMonth(monthAnchor.getMonth() + months);
  }

  // Break down remaining time after whole months
  const remainingMs = target.getTime() - monthAnchor.getTime();
  const totalSeconds = Math.floor(remainingMs / 1000);

  const seconds = totalSeconds % 60;
  const totalMinutes = Math.floor(totalSeconds / 60);
  const minutes = totalMinutes % 60;
  const totalHours = Math.floor(totalMinutes / 60);
  const hours = totalHours % 24;
  const totalDays = Math.floor(totalHours / 24);
  const weeks = Math.floor(totalDays / 7);
  const days = totalDays % 7;

  return {
    months,
    weeks,
    days,
    hours,
    minutes,
    seconds
  };
}

function updateCountdownUI() {
  const now = new Date();
  const remaining = getRemainingTime(now, targetDate);

  if (!remaining) {
    if (elements.grid) {
      elements.grid.style.display = "none";
    }
    if (elements.mubarakBanner) {
      elements.mubarakBanner.classList.add("active");
    }
    return;
  }

  if (elements.mubarakBanner) {
    elements.mubarakBanner.classList.remove("active");
  }
  if (elements.grid) {
    elements.grid.style.display = "";
  }

  if (elements.months) elements.months.textContent = formatTwoDigits(remaining.months);
  if (elements.weeks) elements.weeks.textContent = formatTwoDigits(remaining.weeks);
  if (elements.days) elements.days.textContent = formatTwoDigits(remaining.days);
  if (elements.hours) elements.hours.textContent = formatTwoDigits(remaining.hours);
  if (elements.minutes) elements.minutes.textContent = formatTwoDigits(remaining.minutes);
  if (elements.seconds) elements.seconds.textContent = formatTwoDigits(remaining.seconds);
}

function handleDateToggle() {
  if (currentDateKey === "feb8") {
    currentDateKey = "feb9";
    targetDate = RAMADAN_DATES.feb9;
    if (elements.targetLabel) {
      elements.targetLabel.textContent = "Counting down to expected start: Tuesday, February 9, 2027";
    }
    if (elements.toggleDateBtn) {
      elements.toggleDateBtn.textContent = "Switch to Feb 8, 2027";
    }
  } else {
    currentDateKey = "feb8";
    targetDate = RAMADAN_DATES.feb8;
    if (elements.targetLabel) {
      elements.targetLabel.textContent = "Counting down to expected start: Monday, February 8, 2027";
    }
    if (elements.toggleDateBtn) {
      elements.toggleDateBtn.textContent = "Switch to Feb 9, 2027";
    }
  }

  updateCountdownUI();
}

if (elements.toggleDateBtn) {
  elements.toggleDateBtn.addEventListener("click", handleDateToggle);
}

// Run immediately on load, then refresh every second
updateCountdownUI();
setInterval(updateCountdownUI, 1000);