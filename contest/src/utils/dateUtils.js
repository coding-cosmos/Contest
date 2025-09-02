function formatDate(dateStr) {
    const date = new Date(dateStr);

    // Short day and month names
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    const dayName = days[date.getUTCDay()];
    const day = date.getUTCDate().toString().padStart(2, "0"); // Two digits
    const month = months[date.getUTCMonth()];
    const year = date.getUTCFullYear().toString().slice(-2); // Last two digits

    return `${dayName}, ${day} ${month}, ${year}`;
}

// Example Usage
console.log(formatDate("2025-04-07T09:05:00.000Z")); // Output: "Mon, 07 Apr, 25"

function getTimeFromNow(dateStr) {
    const now = new Date();
    const targetDate = new Date(dateStr);

    const diffInMs = targetDate - now; // Positive if future, negative if past

    if (diffInMs < 0) {
        return -1; // Return -1 if the date has passed
    }

    const diffInSeconds = Math.floor(diffInMs / 1000);
    const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

    if (diffInDays > 0) {
        return `${diffInDays} days`;
    } else if (diffInHours > 0) {
        return `${diffInHours} hours`;
    } else if (diffInMinutes > 0) {
        return `${diffInMinutes} minutes`;
    } else {
        return `${diffInSeconds} seconds`;
    }
}

// Example Usage
console.log(getTimeFromNow("2025-04-07T09:05:00.000Z")); // Future date → "In X days"
console.log(getTimeFromNow("2024-03-01T12:00:00.000Z")); // Past date → -1


export {getTimeFromNow,formatDate};