var Turno=false


function turno(boton) {
boton.disabled = true;
boton.value = Turno ? "X" : "O";
Turno = !Turno;
verificar();
}

function reiniciar() {
    window.location.reload();
}

function verificar() {
    var botones = document.querySelectorAll("input[type='button']");
    var style = document.createElement("style");
    if(botones[0].value === botones[1].value && botones[1].value === botones[2].value && botones[0].value !== "") {
        alert("¡Ganador: " + botones[0].value + "!");
        style.textContent = `tr:nth-child(1)::after{
        content: "";
        position: absolute;
        top: 50%;
        left: 0;
        right: 0;
        height: 5px;
        background-color: black;
        z-index: 1;
        pointer-events: none;  
}`;

    }else if(botones[3].value === botones[4].value && botones[4].value === botones[5].value && botones[3].value !== "") {
        alert("¡Ganador: " + botones[3].value + "!");
        style.textContent = `tr:nth-child(2)::after{
        content: "";
        position: absolute;
        top: 50%;
        left: 0;
        right: 0;
        height: 5px;
        background-color: black;
        z-index: 1;
        pointer-events: none;  
}`;
    }else if(botones[6].value === botones[7].value && botones[7].value === botones[8].value && botones[6].value !== "") {
        alert("¡Ganador: " + botones[6].value + "!");
        style.textContent = `tr:nth-child(3)::after{
        content: "";
        position: absolute;
        top: 50%;
        left: 0;
        right: 0;
        height: 5px;
        background-color: black;
        z-index: 1;
        pointer-events: none;  
}`;

    }else if(botones[0].value === botones[3].value && botones[3].value === botones[6].value && botones[0].value !== "") {
        alert("¡Ganador: " + botones[0].value + "!");
        style.textContent = `td:nth-child(1)::after{
        content: "";
        position: absolute;
        top: -1px;
        bottom: -1px;
        left: 50%;
        width: 5px;
        background-color: black;
        z-index: 1;
        pointer-events: none;  
}`;
    }else if(botones[1].value === botones[4].value && botones[4].value === botones[7].value && botones[1].value !== "") {
        alert("¡Ganador: " + botones[1].value + "!");
        style.textContent = `td:nth-child(2)::after{
        content: "";
        position: absolute;
        top: -1px;
        bottom: -1px;
        left: 50%;
        width: 5px;
        background-color: black;
        z-index: 1;
        pointer-events: none;  
}`;
    }else if(botones[2].value === botones[5].value && botones[5].value === botones[8].value && botones[2].value !== "") {
        alert("¡Ganador: " + botones[2].value + "!");
        style.textContent = `td:nth-child(3)::after{
        content: "";
        position: absolute;
        top: -1px;
        bottom: -1px;
        left: 50%;
        width: 5px;
        background-color: black;
        z-index: 1;
        pointer-events: none;  
}`;
    }else if(botones[0].value === botones[4].value && botones[4].value === botones[8].value && botones[0].value !== "") {
        alert("¡Ganador: " + botones[0].value + "!");
        style.textContent = `table::after{
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: calc(100% * 1.414);
    height: calc(100% * 1.414);
    border-top: 5px solid black;
    transform: rotate(45deg);
    transform-origin: top left;
    z-index: 1; 
    pointer-events: none;
}`;
    }else if(botones[2].value === botones[4].value && botones[4].value === botones[6].value && botones[2].value !== "") {
        alert("¡Ganador: " + botones[2].value + "!");
        style.textContent = `table::before{
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    width: calc(100% * 1.414);
    height: calc(100% * 1.414);
    border-top: 5px solid black;
    transform: rotate(-45deg);
    transform-origin: top right;
    z-index: 1; 
    pointer-events: none;
}`
    ;
    }else if(Array.from(botones).every(boton => boton.value !== "")) {
        alert("¡Empate!");
    }
    document.head.appendChild(style);
}