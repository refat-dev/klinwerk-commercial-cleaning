import { team, memberCard } from "./render.js";
const more = [{ name: "Fatima Noor", role: "HR & Training", color: "#0E3B43" }, { name: "Tom Krüger", role: "Fleet & Logistics", color: "#F7A600" }, { name: "Ines Sousa", role: "Key Accounts", color: "#2E7D74" }, { name: "Paul Weber", role: "Healthcare Lead", color: "#E2574C" }];
document.getElementById("t-grid").innerHTML = [...team, ...more].map(memberCard).join("");
