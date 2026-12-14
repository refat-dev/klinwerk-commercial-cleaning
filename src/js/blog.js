import { posts, postCard } from "./render.js";
document.getElementById("b-grid").innerHTML = posts.map(postCard).join("");
