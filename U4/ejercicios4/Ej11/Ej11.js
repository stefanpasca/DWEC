function procesarDatos(...argumentos){
    console.log("Se han recibido "+ argumentos.length + " argumentos");
    if(argumentos.length > 2){
    [argumentos[0], argumentos[2]] = [argumentos[2], argumentos[0]];
    console.log(argumentos.toString());
    }
}