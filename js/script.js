const tiempoDisplay = document.getElementById("tiempo");
    const minutosInput = document.getElementById("minutosInput");
    const segundosInput = document.getElementById("segundosInput");
    const iniciarBtn = document.getElementById("iniciarBtn");
    const pausarBtn = document.getElementById("pausarBtn");
    const resetBtn = document.getElementById("resetBtn");

    let totalSegundos = 0;
    let intervalo = null;
    let enMarcha = false;
    let tiempoInicial = 0;

    function actualizarDisplay(segundos) {
      const m = String(Math.floor(segundos / 60)).padStart(2, "0");
      const s = String(segundos % 60).padStart(2, "0");
      tiempoDisplay.textContent = `${m}:${s}`;
    }

    function iniciarTemporizador() {
      if (!enMarcha) {
        // Si es la primera vez, tomar los valores de input
        if (totalSegundos === 0) {
          const min = parseInt(minutosInput.value) || 0;
          const seg = parseInt(segundosInput.value) || 0;
          totalSegundos = min * 60 + seg;
          tiempoInicial = totalSegundos;
        }

        if (totalSegundos <= 0) return;

        intervalo = setInterval(() => {
          if (totalSegundos > 0) {
            totalSegundos--;
            actualizarDisplay(totalSegundos);
          } else {
            clearInterval(intervalo);
            enMarcha = false;
            alert("⏰ ¡Tiempo terminado!");
          }
        }, 1000);

        enMarcha = true;
      }
    }

    function pausarTemporizador() {
      clearInterval(intervalo);
      enMarcha = false;
    }

    function resetTemporizador() {
      clearInterval(intervalo);
      enMarcha = false;
      totalSegundos = tiempoInicial;
      actualizarDisplay(totalSegundos);
    }

    // Eventos
    iniciarBtn.addEventListener("click", iniciarTemporizador);
    pausarBtn.addEventListener("click", pausarTemporizador);
    resetBtn.addEventListener("click", resetTemporizador);

    // Inicializar display
    actualizarDisplay(0);