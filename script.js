
const dateInput = document.getElementById("appointmentDate");

// Bugungi sanadan oldingi sanalarni tanlash mumkin emas
const today = new Date();

const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateInput.min = localToday;
