let perros = [];

fetch("../xml/mascotas.xml")
    .then(response => response.text())
    .then(data => {

        const parser = new DOMParser();
        const xml = parser.parseFromString(data, "text/xml");

        const mascotas = xml.getElementsByTagName("mascota");

        for (let i = 0; i < mascotas.length; i++) {

            const tipo = mascotas[i]
                .getElementsByTagName("tipo")[0]
                .textContent;

            if (tipo === "Perro") {

                perros.push({
                    nombre: mascotas[i].getElementsByTagName("nombre")[0].textContent,
                    edad: mascotas[i].getElementsByTagName("edad")[0].textContent,
                    sexo: mascotas[i].getElementsByTagName("sexo")[0].textContent,
                    tamaño: mascotas[i].getElementsByTagName("tamaño")[0].textContent,
                    descripcion: mascotas[i].getElementsByTagName("descripcion")[0].textContent
                });
            }
        }

        mostrarPerros(perros);
    });

// ... (tu lógica de fetch y filtrado sigue igual) ...

function mostrarPerros(lista) {
    const contenedor = document.getElementById("contenedorPerros");
    contenedor.innerHTML = ""; 

    if (lista.length === 0) {
        contenedor.innerHTML = "<p>No se encontraron perros que coincidan con los filtros.</p>";
        return;
    }

    lista.forEach(perro => {
        contenedor.innerHTML += `
            <div class="tarjeta">
                <h2>🐶 ${perro.nombre}</h2>
                <p><strong>Edad:</strong> ${perro.edad}</p>
                <p><strong>Sexo:</strong> ${perro.sexo}</p>
                <p><strong>Tamaño:</strong> ${perro.tamaño}</p>
                <p>${perro.descripcion}</p>
            </div>
        `;
    });
}

function aplicarFiltros() {

    const tamano = document.getElementById("filtroTamano").value;
    const sexo = document.getElementById("filtroSexo").value;
    const nombre = document.getElementById("buscarPerro").value.toLowerCase();

    let resultado = perros;

    if (tamano !== "todos") {
        resultado = resultado.filter(
            perro => perro.tamaño === tamano
        );
    }

    if (sexo !== "todos") {
        resultado = resultado.filter(
            perro => perro.sexo === sexo
        );
    }

    if (nombre !== "") {
        resultado = resultado.filter(
            perro => perro.nombre.toLowerCase().includes(nombre)
        );
    }

    mostrarPerros(resultado);
}

document.getElementById("filtroTamano")
    .addEventListener("change", aplicarFiltros);

document.getElementById("filtroSexo")
    .addEventListener("change", aplicarFiltros);

document.getElementById("buscarPerro")
    .addEventListener("input", aplicarFiltros);