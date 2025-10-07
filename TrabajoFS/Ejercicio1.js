/*
Ejercicio 1
Escribir en el archivo un mensaje de inicio cada vez que el programa se ejecuta, con la fecha y hora actual en el formato:
[YYYY-MM-DD HH:MM:SS] - Inicio del programa
Simular la ejecución de una tarea que tarda 5 segundos. Mientras la tarea se ejecuta, escribir en log.txt:
[YYYY-MM-DD HH:MM:SS] - Ejecutando tarea...
Cuando la tarea finaliza, escribir en log.txt:
[YYYY-MM-DD HH:MM:SS] - Tarea completada
*/

const fs = require('fs')
const tiempoActual = () => {
    const fechaActual = new Date();
    const ano = fechaActual.getFullYear();
    const mes = String(fechaActual.getMonth() + 1).padStart(2, '0');
    const dia = String(fechaActual.getDate()).padStart(2, '0');
    const hora = String(fechaActual.getHours()).padStart(2, '0');
    const minutos = String(fechaActual.getMinutes()).padStart(2, '0');
    const segundos = String(fechaActual.getSeconds()).padStart(2, '0');
    return `[${ano}-${mes}-${dia} ${hora}:${minutos}:${segundos}]`;
}
const escribirLog = (mensaje) => {
    const logMensaje = `${tiempoActual()} - ${mensaje}\n`;
    fs.appendFile('log.txt', logMensaje, (err) => {
        if (err) {
            console.error('Error al escribir en el archivo log:', err);
        } else {
            console.log(logMensaje.trim());
        }
    })
}

escribirLog('Inicio del programa');
escribirLog('Ejecutando tarea...');
setTimeout(()=> {
    escribirLog('Tarea completada');
},5000)