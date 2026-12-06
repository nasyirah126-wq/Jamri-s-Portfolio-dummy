function updateDateTime() {

    const now = new Date();

    // Display local time
    const time = now.toLocaleTimeString("en-MY", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    });

    // Display day
    const day = now.toLocaleDateString("en-MY", {
        weekday: "long"
    });

    // Display date
    const date = now.toLocaleDateString("en-MY", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    document.getElementById("clock").textContent = time;
    document.getElementById("day").textContent = day;
    document.getElementById("date").textContent = date;

}

// Update immediately
updateDateTime();

// Update every second
setInterval(updateDateTime, 1000);


