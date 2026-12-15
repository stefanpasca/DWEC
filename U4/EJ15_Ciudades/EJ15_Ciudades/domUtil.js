// ====
// MÓDULO: domUtil.js
// Funciones de utilidad y cálculo
// ====

function obtenerNombreCiudad(arrayCiudades){
    let nombresCiudades = arrayCiudades.map((div) => div.textContent.trim());
    return nombresCiudades;
}

function crearRutaImagen(nombreCiudad){
    
    return "images/" + nombreCiudad.toLowerCase() + ".jpg";
}