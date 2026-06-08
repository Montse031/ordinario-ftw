let gatos = [];

fetch("/xml/mascotas.xml")
    .then(response => response.text())
    .then(data => {

        const parser = new DOMParser();
        const xml = parser.parseFromString(data, "text/xml");

        const mascotas = xml.getElementsByTagName("mascota");

        for (let i = 0; i < mascotas.length; i++) {

            const tipo = mascotas[i]
                .getElementsByTagName("tipo")[0]
                .textContent;

            if (tipo === "Gato") {

                gatos.push({
                    nombre: mascotas[i].getElementsByTagName("nombre")[0].textContent,
                    edad: mascotas[i].getElementsByTagName("edad")[0].textContent,
                    sexo: mascotas[i].getElementsByTagName("sexo")[0].textContent,
                    tamaño: mascotas[i].getElementsByTagName("tamaño")[0].textContent,
                    descripcion: mascotas[i].getElementsByTagName("descripcion")[0].textContent
                });
            }
        }

        mostrarGatos(gatos);
    });

function mostrarGatos(lista) {
    const contenedor = document.getElementById("contenedorGatos");
    contenedor.innerHTML = ""; // Limpiar contenedor

    if (lista.length === 0) {
        contenedor.innerHTML = "<p>No se encontraron gatos con esos filtros.</p>";
        return;
    }

    lista.forEach(gato => {
        contenedor.innerHTML += `
            <div class="tarjeta">
                <h2>🐱 ${gato.nombre}</h2>
                <p><strong>Edad:</strong> ${gato.edad}</p>
                <p><strong>Sexo:</strong> ${gato.sexo}</p>
                <p><strong>Tamaño:</strong> ${gato.tamaño}</p>
                <p>${gato.descripcion}</p>
            </div>
        `;
    });
}

function aplicarFiltros() {

    const tamano = document.getElementById("filtroTamano").value;
    const sexo = document.getElementById("filtroSexo").value;
    const nombre = document.getElementById("buscarGato").value.toLowerCase();

    let resultado = gatos;

    if (tamano !== "todos") {
        resultado = resultado.filter(
            gato => gato.tamaño === tamano
        );
    }

    if (sexo !== "todos") {
        resultado = resultado.filter(
            gato => gato.sexo === sexo
        );
    }

    if (nombre !== "") {
        resultado = resultado.filter(
            gato => gato.nombre.toLowerCase().includes(nombre)
        );
    }

    mostrarGatos(resultado);
}

document.getElementById("filtroTamano")
    .addEventListener("change", aplicarFiltros);

document.getElementById("filtroSexo")
    .addEventListener("change", aplicarFiltros);

document.getElementById("buscarGato")
    .addEventListener("input", aplicarFiltros);