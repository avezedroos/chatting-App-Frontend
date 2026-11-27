export function timeAgo(timestamp) {
    if (!timestamp) return "Unknown";

    const date = new Date(timestamp);
    const now = new Date();

    const diffInSeconds = Math.floor((now - date) / 1000);
    const diffInHours = diffInSeconds / 3600;
    const diffInDays = diffInSeconds / 86400;

    // Less than 1 hour: Your old logic
    if (diffInSeconds < 3600) {
        if (diffInSeconds < 60) return "Just now";

        const minutes = Math.floor(diffInSeconds / 60);
        return `${minutes} minutes ago`;
    }

    // Format time (8:30 PM)
    const time = date.toLocaleTimeString("en-IN", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true
    });

    // 1–23 hours
    if (diffInHours < 24) {
        return `today at ${time}`;
    }

    // Yesterday
    if (diffInDays < 2) {
        return `yesterday at ${time}`;
    }

    // 2–6 days
    if (diffInDays < 7) {
        const day = date.toLocaleDateString("en-IN", {
            weekday: "long"
        });

        return `${day} at ${time}`;
    }

    // 7+ days
    const formattedDate = date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

    return `${formattedDate}`;
}


