class Incidencia {
        constructor(descripcion, prioridad, departamento) {
            this.descripcion = descripcion;
            this.prioridad = prioridad;
            this.departamento = departamento;
        }
    }

function registrarIncidencia(descripcion, prioridad = "Media", departamento = "General"){
    if(descripcion == null || descripcion == ""){
        throw new Error("La descripción no puede estar vacía");
    }else{
        return new Incidencia(descripcion, prioridad, departamento);
    }
}

function registrarLote(){
    let arrayArgumentos = Array.from(arguments);
    let arrayIncidencias = arrayArgumentos.map(descripcion => registrarIncidencia(descripcion));
    return arrayIncidencias;
}

const registrarPorDepartamento = (departamento, ...descripciones) => {
    let arrayIncidencias = descripciones.map(descripcion => registrarIncidencia(descripcion, "Media", departamento));
    return arrayIncidencias;
}