export default class Envio {
    constructor(referencia, destino, peso){
        this.referencia = referencia;
        this.destino = destino;
        this.peso = peso;
    }
    calcularCoste(){
        return this.peso * 2;
    }
    mostrarInformacion(){
        return "Referencia: " + this.referencia + ", Destino: " + this.destino + ", Peso: " + this.peso + ", Coste: " + this.calcularCoste();
    }
}