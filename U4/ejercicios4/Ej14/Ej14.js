const dispositivos = [ 
    { id: 1, nombre: "Nevera", tipo: "Electrodoméstico", consumoW: 150, encendido: true }, 
    { id: 2, nombre: "Calefacción", tipo: "Climatización", consumoW: 1500, encendido: true }, 
    { id: 3, nombre: "TV Salón", tipo: "Entretenimiento", consumoW: 200, encendido: false }, 
    { id: 4, nombre: "Lámpara Techo", tipo: "Iluminación", consumoW: 15, encendido: true }, 
    { id: 5, nombre: "Consola", tipo: "Entretenimiento", consumoW: 180, encendido: false }, 
    { id: 6, nombre: "Lámpara Mesa", tipo: "Iluminación", consumoW: 10, encendido: true } 
]; 
const precioKwh = 0.15; // Precio del Kilovatio-hora en euros

const consumiendo = dispositivos.filter(dispositivo => dispositivo.encendido);
const arrayConsumiendo = dispositivos.map(dispositivo => dispositivo.encendido);
const calcularConsumo = consumiendo.reduce((total, dispositivo) => total + dispositivo.consumoW, 0);


