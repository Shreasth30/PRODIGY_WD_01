// Typewriter effect for h1 with id="typewriter"
document.addEventListener("DOMContentLoaded", function() {
    const h1 = document.getElementById("typewriter");
    if (!h1) return;
    const text = h1.getAttribute("data-text") || h1.textContent;
    h1.textContent = "";
    let i = 0;
    function type() {
        if (i <= text.length) {
            h1.textContent = text.slice(0, i);
            i++;
            setTimeout(type, 100);
        }
    }
    type();
});
