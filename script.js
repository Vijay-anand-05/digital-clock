const hourHand = document.getElementById("hour-hand");
const minuteHand = document.getElementById("minute-hand");
const secondHand = document.getElementById("second-hand");
const digitalClock = document.getElementById("clock");
const dateElement = document.getElementById("date");
const ticksElement = document.getElementById("ticks");
const timezoneElement = document.getElementById("timezone");
const dayPeriodElement = document.getElementById("day-period");
const timeFormatElement = document.getElementById("time-format");
const timeDisplayElement = document.getElementById("time-display");
const button12h = document.getElementById("btn-12h");
const button24h = document.getElementById("btn-24h");

let use24Hour = true;

function formatTime(now, is24Hour) {
    if (is24Hour) {
        return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
    }

    return now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    });
}

function updateFormatButtons() {
    if (!button12h || !button24h) {
        return;
    }

    button12h.classList.toggle("active", !use24Hour);
    button24h.classList.toggle("active", use24Hour);
    button12h.setAttribute("aria-pressed", String(!use24Hour));
    button24h.setAttribute("aria-pressed", String(use24Hour));
}

function setTimeFormat(is24Hour) {
    use24Hour = is24Hour;
    updateFormatButtons();
}

function renderTicks() {
    for (let i = 0; i < 60; i += 1) {
        const tick = document.createElement("span");
        tick.className = i % 5 === 0 ? "tick hour" : "tick";
        tick.style.transform = `translate(-50%, -50%) rotate(${i * 6}deg)`;
        ticksElement.appendChild(tick);
    }
}

function updateClock() {
    const now = new Date();

    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const milliseconds = now.getMilliseconds();

    // Use fractional values for smooth hand movement.
    const smoothSeconds = seconds + milliseconds / 1000;
    const smoothMinutes = minutes + smoothSeconds / 60;
    const smoothHours = (hours % 12) + smoothMinutes / 60;

    const hourDeg = smoothHours * 30;
    const minuteDeg = smoothMinutes * 6;
    const secondDeg = smoothSeconds * 6;

    hourHand.style.transform = `rotate(${hourDeg}deg)`;
    minuteHand.style.transform = `rotate(${minuteDeg}deg)`;
    secondHand.style.transform = `rotate(${secondDeg}deg)`;

    const timeString = formatTime(now, use24Hour);

    const dateString = now.toLocaleDateString([], {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });

    const dayPeriod = hours < 12 ? "Morning" : hours < 17 ? "Afternoon" : hours < 21 ? "Evening" : "Night";
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || "Local Time";
    const formatLabel = use24Hour ? "24-Hour" : "12-Hour";

    digitalClock.innerText = timeString;
    dateElement.innerText = dateString;

    if (timezoneElement) {
        timezoneElement.innerText = timezone;
    }

    if (dayPeriodElement) {
        dayPeriodElement.innerText = dayPeriod;
    }

    if (timeFormatElement) {
        timeFormatElement.innerText = formatLabel;
    }

    if (timeDisplayElement) {
        timeDisplayElement.innerText = timeString;
    }

    requestAnimationFrame(updateClock);
}

renderTicks();
updateFormatButtons();

if (button12h) {
    button12h.addEventListener("click", () => setTimeFormat(false));
}

if (button24h) {
    button24h.addEventListener("click", () => setTimeFormat(true));
}

updateClock();