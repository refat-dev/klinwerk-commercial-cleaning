import { services, serviceCard } from "./render.js";
document.getElementById("svc-list").innerHTML = services.map(serviceCard).join("");
