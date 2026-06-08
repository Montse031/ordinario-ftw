let listaMascotas = [];

fetch("../xml/mascotas.xml")
    .then(response => response.text())
    .then(data => {
        const parser = new DOMParser();
        const xml = parser.parseFromString(data, "text/xml");
        const mascotas = xml.getElementsByTagName("mascota");

        for (let i = 0; i < mascotas.length; i++) {
            listaMascotas.push({
                nombre: mascotas[i].getElementsByTagName("nombre")[0].textContent,
                tipo: mascotas[i].getElementsByTagName("tipo")[0].textContent,
                edad: mascotas[i].getElementsByTagName("edad")[0].textContent,
                sexo: mascotas[i].getElementsByTagName("sexo")[0].textContent,
                tamaño: mascotas[i].getElementsByTagName("tamaño")[0].textContent,
                descripcion: mascotas[i].getElementsByTagName("descripcion")[0].textContent
            });
        }
        mostrarMascotas(listaMascotas);
    })
    .catch(error => console.error("Error al cargar XML:", error));

function mostrarMascotas(mascotas) {
    const contenedor = document.getElementById("contenedor-tarjetas");
    contenedor.innerHTML = ""; 

    mascotas.forEach(mascota => {
        const tarjeta = document.createElement("div");
        tarjeta.className = "tarjeta"; // Esta clase se encargará del estilo CSS
        
        tarjeta.innerHTML = `
            <h3>${mascota.nombre}</h3>
            <p><strong>Tipo:</strong> ${mascota.tipo}</p>
            <p><strong>Edad:</strong> ${mascota.edad} | <strong>Sexo:</strong> ${mascota.sexo}</p>
            <p><strong>Tamaño:</strong> ${mascota.tamaño}</p>
            <p>${mascota.descripcion}</p>
        `;
        
        contenedor.appendChild(tarjeta);
    });
}

document.getElementById("filtroTipo")
    .addEventListener("change", function () {
        const valor = this.value;
        if (valor === "todos") {
            mostrarMascotas(listaMascotas);
        } else {
            const filtradas = listaMascotas.filter(mascota => mascota.tipo === valor);
            mostrarMascotas(filtradas);
        }
    });