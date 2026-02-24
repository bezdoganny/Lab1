// Додавання тексту
document.getElementById("addText").addEventListener("click", function() {
    const p = document.createElement("p");
    p.textContent = "Новий абзац додано через JavaScript!";
    document.getElementById("content").appendChild(p);
});

// Перемикання теми
document.getElementById("toggleTheme").addEventListener("click", function() {
    document.body.classList.toggle("dark");
});