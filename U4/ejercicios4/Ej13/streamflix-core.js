//clase base
export class ContenidoMultimedia {
    constructor(titulo, duracion){
        this.titulo = titulo;
        this.duracion = duracion;
        this.reproducciones = 0;
    }
    play(){
        this.reproducciones++;
        return("Reproduciendo " + this.titulo );
    }
    getInfo(){
        return "Título: " + this.titulo + ", Duración: " + this.duracion + ", Reproducciones: " + this.reproducciones;
    }
    
}

//clase pelicula
export class Pelicula extends ContenidoMultimedia {
    constructor(titulo, duracion, director){
        super(titulo, duracion);
        this.director = director;
    }
    mostrarCreditos(){
        return "Pelicula dirigida por " + this.director;
    }
}

//clase serie
export class Serie extends ContenidoMultimedia{
    constructor(titulo,duracion,capitulos){
        super(titulo, duracion);
        this.capitulos = capitulos;
    }
    play(){
        return "Reproduciendo capítulo de " + this.titulo + ", quedan " + (this.capitulos) + " capítulos por ver";
    }
    maraton(){
        this.reproducciones += this.capitulos;
        return "Preparando palomitas para ver " + this.capitulos + " capitulos seguidos de " + this.titulo;
    }
    
}