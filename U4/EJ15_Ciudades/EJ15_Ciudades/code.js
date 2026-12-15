// ====
// MÓDULO: code.js
// Lógica principal usando programación funcional y domUtil.js
// ====
document.addEventListener("DOMContentLoaded", () => {
    let ciudades = document.getElementsByClassName("ciudad");
    let arrayCiudades = Array.from(ciudades);
    let nombresCiudades = obtenerNombreCiudad(arrayCiudades);
    let setCiudades = new Set(nombresCiudades);
    let imagen = document.getElementById("imagen");
    arrayCiudades.forEach((div) => {
        div.addEventListener("click", () => {
            if (setCiudades.has(div.textContent.trim())) {
                let nombreCiudad = div.textContent.trim();
                imagen.src = crearRutaImagen(nombreCiudad);
                imagen.alt = "Fotografía de " +nombreCiudad;
            }
        });
    });
});