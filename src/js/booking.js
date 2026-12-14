/** Booking page: min date = today, preselect service from ?service=… */
const d = document.getElementById("b-date"); d.min = new Date().toISOString().slice(0, 10);
const pre = new URLSearchParams(location.search).get("service");
if (pre) document.getElementById("b-svc").value = pre;
