
function validarDocumento(documento){
    let eleccion = document.querySelector('input[name="eleccion"]:checked').value;
    if(eleccion === 'a'){
        if(documento.length !== 9){
        return false;
        } else{
            let arrayDni = documento.split('');
            let numero = arrayDni.slice(0,8).join("");
            let letra = arrayDni[8].toUpperCase();
            let letras = 'TRWAGMYFPDXBNJZSQVHLCKE';
            let letraCalculada = letras[numero % 23];
            return letra === letraCalculada;
            }
    } else if(eleccion === 'b'){
        if(documento.length !== 9){
            return false;
        } else {
            let arrayNie = documento.split('');
            let letra = arrayNie[8].toUpperCase();
            let numero = arrayNie.slice(1,8).join("");
            if(arrayNie[0].toUpperCase() === 'X'){
                numero = '0' + numero;
            } else if(arrayNie[0].toUpperCase() === 'Y'){
                numero = '1' + numero;
            } else if(arrayNie[0].toUpperCase() === 'Z'){
                numero = '2' + numero;
            }
            let letras = 'TRWAGMYFPDXBNJZSQVHLCKE';
            let letraCalculada = letras[numero % 23];
            return letra === letraCalculada;
        }
    }
    
    
}

function mostrarResultado(){
    if(validarDocumento(document.getElementById('documento').value)){
        document.getElementById('mensaje').textContent = "DOCUMENTO válido";
    } else {
        document.getElementById('mensaje').textContent = "DOCUMENTO no válido";
    }
}