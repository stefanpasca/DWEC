function Impresora(modelo, ubicacion, color){
    this.modelo = modelo;
    this.ubicacion = ubicacion;
    this.color = color;

    
}
Impresora.prototype.mostrarInformacion = function() {
        if(this.color){
            return ("Modelo: " + this.modelo + ", Ubicación: " + this.ubicacion + ", Impresión a color");
        } else {
            return ("Modelo: " + this.modelo + ", Ubicación: " + this.ubicacion + ", Impresión en blanco y negro");
        }
    }
Impresora.prototype.imprimirDocumento = function(nombreDocumento, numeroDePaginas){
        return("Imprimiendo " + nombreDocumento + " (" + numeroDePaginas + " páginas)" + "en " + this.modelo);
    } 