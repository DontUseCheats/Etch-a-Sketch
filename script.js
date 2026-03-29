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

const button = document.querySelector("#button");

button.addEventListener("click", () => {
    gridContainer.innerHTML ="";
    let newGridSize = Number(prompt("Enter new grid size"));
        for (let i = 0; i < newGridSize - 1; i++) {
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
})