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
    let textoHTML = ""; 

    if (valorInput.trim() === "") {
        textoHTML = "Por favor, ingrese números.";
    } else {
        const arrayOriginal = valorInput.split(/[\s,]+/).filter(Boolean).map(Number);

        if (arrayOriginal.some(isNaN)) {
            textoHTML = "Error: utilice solo números.";
        } else {
            const objetoResultado = ordenarAscYDesc(arrayOriginal);
            const textoAsc = objetoResultado.asc.join(", ");
            const textoDesc = objetoResultado.desc.join(", ");

            textoHTML = `
                <strong>Asc:</strong> ${textoAsc || "Ninguno"} <br>
                <strong>Desc:</strong> ${textoDesc || "Ninguno"}
            `;
        }
    }

    resultadoOrdenado.innerHTML = textoHTML;

    inputOrdenado.value = "";
    inputOrdenado.focus();
});

