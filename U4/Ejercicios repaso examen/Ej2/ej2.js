const configuracionBase = {
  idioma: "es",
  tema: "claro",
  notificaciones: true,
  tamanoFuente: 16
};
const preferenciasUsuario = {
  tema: "oscuro",
  tamanoFuente: 20
};

const personalizarConfiguracion = (configuracionBase, preferenciasUsuario) => {
    return {...configuracionBase, ...preferenciasUsuario}
}

const desactivarNotificaciones = (configuracion) => {
    return {...configuracion, notificaciones: false}
}
const combinarPerfiles = (...perfiles) => {
    return perfiles.reduce((acumulador, perfil) => ({...acumulador, ...perfil}), {})
}