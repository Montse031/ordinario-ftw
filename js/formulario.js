document.querySelector("form").addEventListener("submit", function(event) {
    event.preventDefault();

    const nombre = document.getElementById("nomb").value;

    alert("¡Muchas gracias, " + nombre + "! Tu solicitud de adopción ha sido enviada con éxito.");
    this.reset();
});