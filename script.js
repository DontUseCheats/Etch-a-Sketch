const gridContainer = document.querySelector("#gridContainer");
    for (let i = 0; i < 255; i++) {
        const div = document.createElement("div")
        div.classList.add("gridSquare");
        gridContainer.appendChild(div);
    }

const squares = document.querySelectorAll(".gridSquare");

squares.forEach((square) => {
    square.addEventListener("mouseover", () => {
        square.classList.add("colored");
    });
});