const asistentes = [
  { id: 101, nombre: "Ana", acreditado: true },
  { id: 102, nombre: "Pedro", acreditado: false },
  { id: 103, nombre: "Lucía", acreditado: true },
  { id: 104, nombre: "Carlos", acreditado: true },
  { id: 105, nombre: "Marta", acreditado: false }
];

const buscarAsistente =(asistentes, id) => {
    return asistentes.find(asistente => asistente.id == id);
}

const acreditarAsistente = (asistentes, id) =>{
    let index = asistentes.findIndex(asistente => asistente.id == id);
    if(index !== -1){
        asistentes[index].acreditado = true;
        return "Asistente acreditado";
    } else{
        return "Asistente no encontrado";
    }
}
const asistentesDentro = new Set();

const registrarEntrada = (id) => {
    const asistente = buscarAsistente(asistentes, id);
    if(asistente == undefined){
        return "Asistente no encontrado";
    }else if(asistente.acreditado == false){
        return "Acceso denegado, no acreditado";
    }else if(asistentesDentro.has(id)){
        return "Asistente ya dentro";
    }else{
        asistentesDentro.add(id);
        return "Entrada registrada";
    }
}
const registrarSalida = (id) => {
    if(!asistentesDentro.has(id)){
        return "Asistente no dentro";
    }else{
        asistentesDentro.delete(id);
        return "Salida registrada";
    }
}
const consultarOcupacion = () => {
    return asistentesDentro.size;
}
const cerrarEvento = () => {
    asistentesDentro.clear();
    return "Evento cerrado";
}