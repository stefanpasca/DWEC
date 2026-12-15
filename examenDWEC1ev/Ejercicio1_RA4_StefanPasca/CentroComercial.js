export class CentroComercial{
    constructor(nombre, calle, numero, codigoPostal){
        this.nombre = nombre;
        this.direccion = {
            calle: calle,
            numero: numero,
            codigoPostal: codigoPostal
        }
        console.log("Construido nuevo centro comercial: "
             + this.nombre + ", Calle: " + this.direccion.calle + ", nº: " + this.direccion.numero + ", CP: " + this.direccion.codigoPostal);
    }
    modificarNombre(nuevoNombre){
        if(nuevoNombre === this.nombre){
            return "El centro comercial ya se llama así";
        } else{
            this.nombre = nuevoNombre;
            return "Nombre cambiado a " + nuevoNombre;
        }
    }

    modificarDireccion(nuevaCalle, nuevoNumero, nuevoCodigoPostal){
        this.direccion = {
            calle : nuevaCalle,
            numero: nuevoNumero,
            codigoPostal: nuevoCodigoPostal
        }
    }

    mostrarPlantasyLocales(){
        console.log(this.planta)
    }

    agregarPlantasYLocales(numPlantas, numLocales){


    asignarTiendas(...tiendas){

    }
}