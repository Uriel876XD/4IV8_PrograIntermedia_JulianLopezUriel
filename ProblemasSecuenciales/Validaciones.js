function leerNumero(id) {
    const valor = document.getElementById(id).value.trim();

    if (valor === "") return null;

    const numero = Number(valor);

    if (!Number.isFinite(numero)) return null;

    return numero;
}

function mostrar(id, mensaje, tipo) {
    const caja = document.getElementById(id);
    caja.textContent = mensaje;
    caja.className = "resultado " + tipo;
}

function calcularInteres() {
    const capital = leerNumero("capital");
    const meses = leerNumero("meses");

    if (capital === null || meses === null) {
        mostrar("resultado", "Completa los campos.", "error");
        return;
    }

    if (capital <= 0 || meses <= 0) {
        mostrar("resultado", "Valores mayores a 0.", "error");
        return;
    }

    if (capital > 1000000 || meses > 120) {
        mostrar("resultado", "Valores demasiado grandes.", "error");
        return;
    }

    const interes = capital * 0.02 * meses;
    const total = capital + interes;
    
    document.getElementById("Resultado").value = total;
    //mostrar("Resultado", total, "");
}