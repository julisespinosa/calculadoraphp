function enviar(operacion) {
    // Tomamos los valores de los inputs
    let numero1 = document.getElementById("numero1").value;
    let numero2 = document.getElementById("numero2").value;

    // Armamos el JSON
    let datos = {
        numero1: Number(numero1),
        numero2: Number(numero2),
        operacion: operacion
    };

    // Enviamos con fetch al PHP
    fetch("calculos.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
    })
    .then(res => res.json())
    .then(data => {
        // Mostramos el resultado en el div
        document.getElementById("resultado").innerText = data.mensaje;
    })
    .catch(error => {
        console.error("Error:", error);
        document.getElementById("resultado").innerText = "Error en la petición";
    });
}
