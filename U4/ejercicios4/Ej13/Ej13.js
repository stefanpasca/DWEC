import { Pelicula, Serie } from './streamflix-core.js';
let pelicula1 = new Pelicula("Inception", 148, "Christopher Nolan");
      let serie1 = new Serie("Breaking Bad", 50, 62);
      pelicula1.play();
      alert(pelicula1.mostrarCreditos());
      alert(serie1.maraton());
      alert(pelicula1.getInfo());
      alert(serie1.getInfo());