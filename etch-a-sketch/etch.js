const container = document.getElementById("container");
const buttonAsk = document.getElementById("buttonAsk");

function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

function createGrid(size) {
    container.innerHTML = "";

    // 960 / 100 = 9.6px.
    const squareSize = 960 / size;
    const total = size * size;

    for (let i = 0; i < total; i++) {
        const square = document.createElement("div");
        square.classList.add("square");

        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;

        square.addEventListener("mouseover", () => {
            square.style.backgroundColor = getRandomColor();
        });

        container.appendChild(square);
    }
}

buttonAsk.addEventListener("click", () => {
    let userSize = Number(prompt("Squares per side (1-100)"));

    if (userSize > 0 && userSize <= 100) {
        createGrid(userSize);
    } else {
        alert("Not over a 100!");
    }
});

createGrid(100); // Start small