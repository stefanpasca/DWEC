import { EnvioEstandar, EnvioUrgente } from "./tiposEnvio.js";
import { generarResumen, calcularFacturacion } from "./utilidades.js";

const envios = [
    new EnvioEstandar("E001", "Madrid", 5),
    new EnvioUrgente("E002", "Barcelona", 3),
    new EnvioEstandar("E003", "Valencia", 8),
    new EnvioUrgente("E004", "Sevilla", 2),
    new EnvioEstandar("E005", "Bilbao", 4)
];