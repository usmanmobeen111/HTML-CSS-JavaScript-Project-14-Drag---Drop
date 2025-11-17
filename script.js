const draggables = document.querySelectorAll(".draggable");
const dropZone = document.getElementById("dropZone");

draggables.forEach(item => {
    item.addEventListener("dragstart", () => {
        item.classList.add("dragging");
    });

    item.addEventListener("dragend", () => {
        item.classList.remove("dragging");
    });
});

dropZone.addEventListener("dragover", e => {
    e.preventDefault();
    dropZone.classList.add("hover");

    const draggingItem = document.querySelector(".dragging");
    if (draggingItem) dropZone.appendChild(draggingItem);
});

dropZone.addEventListener("dragleave", () => {
    dropZone.classList.remove("hover");
});

dropZone.addEventListener("drop", () => {
    dropZone.classList.remove("hover");
    const text = dropZone.querySelector("p");
    if (text) text.style.display = "none";
});
