/*Ejercicio 2
Desarrollar un programa en Node.js que realice las siguientes operaciones utilizando el módulo `fs`:
1. Crear un archivo llamado `datos.txt` y escribir en él el siguiente contenido:
   ```
   Nombre: [Tu Nombre]
   Edad: [Tu Edad]
   Carrera: [Tu Carrera]
   ```

2. Leer el archivo `datos.txt` e imprimir su contenido en la consola.
3. Agregar al final del archivo la fecha y hora actuales en el siguiente formato:
   ```
   Fecha de modificación: [YYYY-MM-DD HH:MM:SS]
   ```
4. Renombrar el archivo `datos.txt` a `informacion.txt`.
5. Eliminar el archivo `informacion.txt` tras 10 segundos de haber sido renombrado.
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
const nombre = "Sergio"
const edad = 20
const carrera = "Tecnicatura en Programacion"

const contenido = `Nombre: ${nombre}\nEdad: ${edad}\nCarrera: ${carrera}\n`
fs.writeFile('datos.txt', contenido, (err) => {
    if (err) return console.error('Error al crear el archivo:', err);
    console.log('Archivo datos.txt creado con éxito.');
})

fs.readFile("datos.txt", "utf8", (err, data)=> {
    if (err) return console.error('Error al leer el archivo:', err);
    console.log('Contenido de datos.txt:\n', data);
    console.log(`Fecha de modificación: ${tiempoActual()}`);
})

fs.rename("datos.txt", "informacion.txt", (err) => {
    if (err) return console.error('Error al renombrar el archivo:', err);
    console.log('Archivo renombrado a informacion.txt con éxito.');
})
setTimeout(() => {
    fs.unlink('informacion.txt', (err) => {
        if (err) return console.error('Error al eliminar el archivo:', err);
        console.log('Archivo informacion.txt eliminado con éxito.');
    });
},10000)