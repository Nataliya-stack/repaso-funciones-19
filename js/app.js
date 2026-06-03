const inputOrdenado = document.getElementById("inputOrdenado");
const btnOrdenar = document.getElementById("btnOrdenar");
const resultadoOrdenado = document.getElementById("resultadoOrdenado");

const ordenarAscYDesc = (arrayNumeros) => {
    let copiaAsc = [...arrayNumeros];
    let copiaDesc = [...arrayNumeros];

    copiaAsc.sort((a, b) => a - b);

    copiaDesc.sort((a, b) => b - a);

    return {
        asc: copiaAsc,
        desc: copiaDesc
    };
};

btnOrdenar.addEventListener("click", () => {
    const valorInput = inputOrdenado.value;

    if (valorInput.trim() === "") {
        resultadoOrdenado.textContent = "Por favor, ingrese números.";
        return;
    }

    const arrayOriginal = valorInput.split(/[\s,]+/).filter(Boolean).map(Number);

    if (arrayOriginal.some(isNaN)) {
        resultadoOrdenado.textContent = "Error: utilice solo números.";
        return;
    }

    const objetoResultado = ordenarAscYDesc(arrayOriginal);
    const textoAsc = objetoResultado.asc.join(", ");
    const textoDesc = objetoResultado.desc.join(", ");

    resultadoOrdenado.innerHTML = `
        <strong>Asc:</strong> ${textoAsc || "Ninguno"} <br>
        <strong>Desc:</strong> ${textoDesc || "Ninguno"}
    `;

    inputOrdenado.value = "";
    inputOrdenado.focus();
});
