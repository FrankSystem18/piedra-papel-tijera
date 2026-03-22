let victorias_K = 0;
let derrotas_J = 0;

/////////////////////////////////////////////////////////////////////
// Mapeo de letras a iconos de Font Awesome para mostrar en pantalla
/////////////////////////////////////////////////////////////////////

const iconos = {
    'A': '<i class="fas fa-hand-rock"></i>',
    'B': '<i class="fas fa-hand-paper"></i>',
    'C': '<i class="fas fa-hand-scissors"></i>'
};

// 
//////////////////////////////////////////////////////////////
// Función principal que se dispara al hacer clic en un botón
//////////////////////////////////////////////////////////////
// 
function jugar(seleccionUsuario_X) {

    ///////////////////////////////////////////////
    // 3. Selección Aleatoria de la Máquina (Y)
    //////////////////////////////////////////////

    const opciones = ['A', 'B', 'C'];
    const indiceAleatorio = Math.floor(Math.random() * 3);
    const seleccionMaquina_Y = opciones[indiceAleatorio];

    //////////////////////////////////////////////////////
    // Mostrar las elecciones en la interfaz (X vs Y)
    //////////////////////////////////////////////////////

    document.getElementById('icono-x').innerHTML = iconos[seleccionUsuario_X];
    document.getElementById('icono-y').innerHTML = iconos[seleccionMaquina_Y];

    ////////////////////////////////////////////////////////////
    // 4. Lógica de comparación
    ////////////////////////////////////////////////////////////

    let resultadoFinal = "";

    if (seleccionUsuario_X === seleccionMaquina_Y) {

        /////////////////////////////////////////////////
        // Empate: A=B=C (cuando son iguales)
        /////////////////////////////////////////////////

        resultadoFinal = "¡Es un Empate!";
        document.getElementById('texto-resultado').style.color = "#fca311";
    } 
    else if (
        (seleccionUsuario_X === 'A' && seleccionMaquina_Y === 'C') || // A > C
        (seleccionUsuario_X === 'B' && seleccionMaquina_Y === 'A') || // B > A
        (seleccionUsuario_X === 'C' && seleccionMaquina_Y === 'B')    // C > B
    ) {

        ///////////////////////
        // Victoria (K): X > Y
        ///////////////////////
        
        victorias_K++;
        resultadoFinal = "¡Victoria (K)!";
        document.getElementById('texto-resultado').style.color = "#4ecca3"; 
    } 
    else {

        ////////////////////////
        // Derrota (J): X < Y
        ///////////////////////

        derrotas_J++;
        resultadoFinal = "¡Derrota (J)!";
        document.getElementById('texto-resultado').style.color = "#e94560"; 
    }

    ////////////////////////////////////////////
    // 5. Actualizar el marcador en el HTML
    ////////////////////////////////////////////

    actualizarPantalla(resultadoFinal);
}

function actualizarPantalla(mensaje) {
    document.getElementById('contador-k').innerText = victorias_K;
    document.getElementById('contador-j').innerText = derrotas_J;
    document.getElementById('texto-resultado').innerText = mensaje;
}