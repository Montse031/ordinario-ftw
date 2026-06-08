async function calcularResultado() {
    let perro = 0;
    let gato = 0;

    // Obtener valores
    const vivienda = document.querySelector('input[name="vivienda"]:checked')?.value;
    const tiempo = document.querySelector('input[name="tiempo"]:checked')?.value;
    const preferencia = document.querySelector('input[name="preferencia"]:checked')?.value;
    const espacio = document.querySelector('input[name="espacio"]:checked')?.value;

    if (!vivienda || !tiempo || !preferencia || !espacio) {
        alert("Por favor, responde todas las preguntas.");
        return;
    }

    // Lógica de puntos
    if (vivienda === "patio") perro += 3; else gato += 2;
    if (tiempo === "mas5") perro += 3; else gato += 2;
    if (preferencia === "caminar") perro += 3; else gato += 2;
    if (espacio === "mucho") perro += 3; else gato += 2;

    let tipoRecomendado = (perro > gato) ? "Perro" : "Gato";

    mostrarRecomendacion(tipoRecomendado);
}

async function mostrarRecomendacion(tipo) {
    try {
        const respuesta = await fetch('mascotas.xml');
        const textoXML = await respuesta.text();
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(textoXML, "text/xml");
        
        const listaMascotas = xmlDoc.getElementsByTagName("mascota");
        let candidatos = [];

        // Filtrar mascotas del tipo ganador
        for (let i = 0; i < listaMascotas.length; i++) {
            const mascota = listaMascotas[i];
            const tipoMascota = mascota.getElementsByTagName("tipo")[0].textContent;
            
            if (tipoMascota.toLowerCase() === tipo.toLowerCase()) {
                candidatos.push({
                    nombre: mascota.getElementsByTagName("nombre")[0].textContent,
                    edad: mascota.getElementsByTagName("edad")[0].textContent,
                    sexo: mascota.getElementsByTagName("sexo")[0].textContent,
                    tamaño: mascota.getElementsByTagName("tamaño")[0].textContent,
                    desc: mascota.getElementsByTagName("descripcion")[0].textContent
                });
            }
        }

        // Elegir uno al azar de los candidatos
        const elegido = candidatos[Math.floor(Math.random() * candidatos.length)];
        
        // 5. Mostrar en el HTML
        const contenedorResultado = document.getElementById("resultado-final");
        contenedorResultado.innerHTML = `
            <h3>¡Tu compañero ideal es ${elegido.nombre}!</h3>
            <p><strong>Edad:</strong> ${elegido.edad}</p>
            <p><strong>Sexo:</strong> ${elegido.sexo}</p>
            <p><strong>Tamaño:</strong> ${elegido.tamaño}</p>
            <p><strong>Descripción:</strong> ${elegido.desc}</p>
        `;
    } catch (error) {
        console.error("Error al leer el archivo XML:", error);
        document.getElementById("resultado-final").innerHTML = "Hubo un error al buscar tu mascota ideal. Asegúrate de usar Live Server.";
    }
}