//GRID SIZE
const gridSize = 100;
//pen settings
let penColour = "black";
let penSize = 3;

document.querySelector("#smallBtn").addEventListener("click", () => {
    penSize = 1;
});

document.querySelector("#medBtn").addEventListener("click", () => {
    penSize = 3;
});

document.querySelector("#largeBtn").addEventListener("click", () => {
    penSize = 5;
});

const screen = document.querySelector(".screen");
const settingsContainer = document.querySelector(".settingsContainer");
const settingsMenu = document.querySelector(".settingsMenu");

//toolbar Buttons
const clearBtn = document.querySelector(".clearContainer");
clearBtn.addEventListener("click", () => {
    const squares = document.querySelectorAll(".square")
    squares.forEach((square) => {
        square.style.background = "#f2f2f2"
    })
})

const eraserBtn = document.querySelector(".eraserContainer");
eraserBtn.addEventListener("click", () => {
    penColour = "#f2f2f2";
    
});

const drawBtn = document.querySelector(".penContainer");
drawBtn.addEventListener("click", () => {
    penColour = "black";
});

// colour buttons
const colourBtns = document.querySelectorAll(".colourBtns");
colourBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        penColour = btn.dataset.color;
    });
});



function createGrid(gridBase)
{
    for (let i = 0; i < gridBase; i++)
{
        for (let j = 0; j < gridBase; j++ ) 
        {
            const square = document.createElement("div");
            square.classList.add("square");
            
            square.style.width = `${100 / gridBase}%`;
            square.style.height = `${100 /gridBase}%`;
            screen.appendChild(square);
            
        }
    
    
}
}



createGrid(gridSize);

const squares = document.querySelectorAll(".square");
let isDrawing = false;

screen.addEventListener("mousedown", () => {
    isDrawing = true;
});

screen.addEventListener("mouseup", () => {
    isDrawing = false;
});

squares.forEach((square) => {
    square.addEventListener("mouseover", () => {
        if (isDrawing) {
            colourAround(square);
        }
    });
});

document.addEventListener("mouseup", () => {
    isDrawing = false;
})



settingsContainer.addEventListener("click", () => {
    settingsMenu.classList.toggle("hidden");
});

function colourAround(targetSquare) {
    const index = Array.from(squares).indexOf(targetSquare);
    const rowSize = gridSize;

    for (let dy = -Math.floor(penSize/ 2);dy <= Math.floor(penSize /2); dy++)
    {
        for (let dx = -Math.floor(penSize /2); dx <= Math.floor(penSize /2); dx++ )
        {
            const neighbourRow = Math.floor(index / rowSize) + dy;
            const neighbourCol = (index % rowSize) + dx;
            if (neighbourRow < 0 || neighbourRow >= rowSize || neighbourCol < 0 || neighbourCol >= rowSize)
            {
                continue;
            }

            const neighbourIndex = neighbourRow * rowSize + neighbourCol;
            squares[neighbourIndex].style.background = penColour;
        }
    }
}