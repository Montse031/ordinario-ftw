async function mostrarRecomendacion(tipo) {
    try {
        const respuesta = await fetch("../xml/mascotas.xml");

        if (!respuesta.ok) {
            throw new Error("No se pudo cargar el XML");
        }

        const textoXML = await respuesta.text();

        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(textoXML, "text/xml");

        const listaMascotas = xmlDoc.getElementsByTagName("mascota");

        let candidatos = [];

        for (let i = 0; i < listaMascotas.length; i++) {

            const mascota = listaMascotas[i];

            const tipoMascota = mascota
                .getElementsByTagName("tipo")[0]
                .textContent
                .trim();

            if (tipoMascota.toLowerCase() === tipo.toLowerCase()) {

                candidatos.push({
                    nombre: mascota.getElementsByTagName("nombre")[0]?.textContent || "Sin nombre",
                    edad: mascota.getElementsByTagName("edad")[0]?.textContent || "No disponible",
                    sexo: mascota.getElementsByTagName("sexo")[0]?.textContent || "No disponible",
                    tamaño: mascota.getElementsByTagName("tamaño")[0]?.textContent || "No disponible",
                    desc: mascota.getElementsByTagName("descripcion")[0]?.textContent || "Sin descripción"
                });

            }
        }

        if (candidatos.length === 0) {
            document.getElementById("resultado-final").innerHTML = `
                <p>No se encontraron mascotas del tipo ${tipo}.</p>
            `;
            return;
        }

        const elegido =
            candidatos[Math.floor(Math.random() * candidatos.length)];

        const contenedorResultado =
            document.getElementById("resultado-final");

        contenedorResultado.innerHTML = `
            <div class="tarjeta-resultado">
                <h2>🐾 ¡Tu compañero ideal es ${elegido.nombre}!</h2>

                <p><strong>Tipo:</strong> ${tipo}</p>
                <p><strong>Edad:</strong> ${elegido.edad}</p>
                <p><strong>Sexo:</strong> ${elegido.sexo}</p>
                <p><strong>Tamaño:</strong> ${elegido.tamaño}</p>
                <p><strong>Descripción:</strong> ${elegido.desc}</p>

                <button onclick="generarCertificado()">
                    Generar Certificado de Adopción
                </button>
            </div>
        `;

    } catch (error) {

        console.error(error);

        document.getElementById("resultado-final").innerHTML = `
            <p>
                No fue posible cargar las mascotas.
                Revisa la ruta del XML y ejecuta el proyecto con Live Server.
            </p>
        `;
    }

    function calcularResultado() {
    const vivienda = document.querySelector('input[name="vivienda"]:checked')?.value;
    const tiempo = document.querySelector('input[name="tiempo"]:checked')?.value;
    const preferencia = document.querySelector('input[name="preferencia"]:checked')?.value;
    const espacio = document.querySelector('input[name="espacio"]:checked')?.value;

    if (!vivienda || !tiempo || !preferencia || !espacio) {
        alert("Por favor, responde todas las preguntas del quiz.");
        return;
    }

    let tipoRecomendado = "";
    if (preferencia === "caminar" || espacio === "mucho" || vivienda === "patio") {
        tipoRecomendado = "Perro";
    } else {
        tipoRecomendado = "Gato";
    }

    // 4. Llamar a la función que ya tenías para mostrar el resultado
    mostrarRecomendacion(tipoRecomendado);
}
}