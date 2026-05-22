// Custom middleware to allow access only during working hours

const path = require("path");

function workingHours(req, res, next) {

    // Get current date
    const date = new Date();

    // Get day (0 = Sunday, 6 = Saturday)
    const day = date.getDay();

    // Get current hour
    const hour = date.getHours();

    // Monday to Friday
    const isWeekDay = day >= 1 && day <= 5;

    // Working hours: 9 AM to 5 PM
    const isWorkingHour = hour >= 9 && hour < 17;

    // Allow access
    if (isWeekDay && isWorkingHour) {
        next();
    } else {

        // Deny access
        res.sendFile(path.join(__dirname, "../views/closed.html"));
    }
}

module.exports = workingHours;