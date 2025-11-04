
document.addEventListener('DOMContentLoaded', () => {

  let tablero = [
    [' ', ' ', ' '],
    [' ', ' ', ' '],
    [' ', ' ', ' ']
  ];

  let jugadorActual = 'X';

  let juegoTerminado = false;

  const celdas = document.querySelectorAll('.celda');


  if (!celdas || celdas.length === 0) {
    console.error('No se encontraron elementos con la clase .celda. Revisa el HTML.');
    return; // No hay nada que hacer
  }

  celdas.forEach((celda, index) => {
    celda.addEventListener('click', function () {
      if (juegoTerminado) return;

     
      const fila = Math.floor(index / 3);
      const columna = index % 3;

      if (marcarCelda(fila, columna, jugadorActual)) {
        
        celda.classList.add(jugadorActual.toLowerCase());

        const lineaGanadora = obtenerLineaGanadora(jugadorActual);
        if (lineaGanadora) {
          juegoTerminado = true;
          lineaGanadora.forEach(idx => {
            if (celdas[idx]) celdas[idx].classList.add('ganadora');
          });
          alert(`${jugadorActual} ha ganado!`);
          return; 
        }

      
        if (comprobarEmpate()) {
          juegoTerminado = true;
          alert('Empate!');
          return;
        }

       
        jugadorActual = (jugadorActual === 'X') ? 'O' : 'X';
      }
    });
  });

 
  function marcarCelda(fila, columna, jugador) {
    if (typeof fila !== 'number' || typeof columna !== 'number') {
      console.error('marcarCelda: fila o columna no son números', { fila, columna });
      return false;
    }
    if (!tablero[fila] || typeof tablero[fila][columna] === 'undefined') {
      console.error('marcarCelda: índices fuera de rango', { fila, columna });
      return false;
    }

    if (tablero[fila][columna] === ' ') {
      
      tablero[fila][columna] = jugador;
      console.log('Tablero actualizado:', tablero);
      return true;
    } else {
     
      return false;
    }
  }
  
 
  function obtenerLineaGanadora(jugador) {
    for (let r = 0; r < 3; r++) {
      if (tablero[r][0] === jugador && tablero[r][1] === jugador && tablero[r][2] === jugador) {
        return [r * 3 + 0, r * 3 + 1, r * 3 + 2];
      }
    }
    for (let c = 0; c < 3; c++) {
      if (tablero[0][c] === jugador && tablero[1][c] === jugador && tablero[2][c] === jugador) {
        return [0 * 3 + c, 1 * 3 + c, 2 * 3 + c];
      }
    }
    if (tablero[0][0] === jugador && tablero[1][1] === jugador && tablero[2][2] === jugador) {
      return [0, 4, 8];
    }
    if (tablero[0][2] === jugador && tablero[1][1] === jugador && tablero[2][0] === jugador) {
      return [2, 4, 6];
    }
    return null;
  }

  function comprobarEmpate() {
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        if (tablero[r][c] === ' ') return false;
      }
    }
    return true;
  }
  
  function findWinner() {
    const xLine = obtenerLineaGanadora('X');
    if (xLine) return { player: 'X', line: xLine };
    const oLine = obtenerLineaGanadora('O');
    if (oLine) return { player: 'O', line: oLine };
    return null;
  }

  
  function markWinning(line) {
    line.forEach(i => {
      if (celdas[i]) celdas[i].classList.add('ganadora');
    });
  }

 
  function reiniciarJuego() {
    tablero = [
      [' ', ' ', ' '],
      [' ', ' ', ' '],
      [' ', ' ', ' ']
    ];

    
    jugadorActual = 'X';
    juegoTerminado = false;

   
    celdas.forEach(celda => {
      celda.textContent = '';
      celda.classList.remove('ganadora', 'x', 'o');
    });

    console.log('Juego reiniciado');
  }

 
  const botonReiniciar = document.getElementById('reiniciar');
  if (botonReiniciar) {
    botonReiniciar.addEventListener('click', reiniciarJuego);
  }

  
  window.findWinner = findWinner;
  window.markWinning = markWinning;
});
 