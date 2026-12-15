import Envio from "envio.js";

export class EnvioEstandar extends Envio{
    constructor(referencia, destino, peso, diasEntrega = 5){
        super(referencia, destino, peso);
        this.diasEntrega = diasEntrega;
    }
    calcularCoste(){
        return super.calcularCoste();
    }
}
export class EnvioUrgente extends Envio{
    constructor(referencia, destino, peso, recargo = 8){
        super(referencia, destino, peso);
        this.recargo = recargo;
    }
    calcularCoste(){
        return super.calcularCoste() + this.recargo;
    }
}