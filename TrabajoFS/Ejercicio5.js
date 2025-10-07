/*
Ejercicio 5
Crear un programa en Node.js que copie el contenido de un archivo a otro.

1. Recibir dos parámetros desde la línea de comandos: el archivo de origen y el archivo de destino.
2. Verificar si el archivo de origen existe. Si no existe, mostrar un mensaje de error.
3. Copiar el contenido al archivo de destino y mostrar en consola un mensaje confirmando la copia.
*/
const fs = require('node:fs/promises');
const path = require('path');

async function copiarArchivo() {
    const archivoOrigen = process.argv[2];
    const archivoDestino = process.argv[3];

    if (!archivoOrigen || !archivoDestino) {
        console.error(" ERROR: Faltan argumentos.");
        console.log("Uso: node copiaArchivos.js <archivo_origen> <archivo_destino>");
        return;
    }
    const rutaOrigen = path.join(__dirname, archivoOrigen);
    const rutaDestino = path.join(__dirname, archivoDestino);

    try {
        console.log(` Verificando la existencia de: "${archivoOrigen}"...`);
        await fs.access(rutaOrigen);
        console.log(`Copiando contenido de "${archivoOrigen}" a "${archivoDestino}"...`);
        await fs.copyFile(rutaOrigen, rutaDestino);
        console.log(`\n COPIA EXITOSA: El contenido de "${archivoOrigen}" ha sido copiado a "${archivoDestino}".`);

    } catch (error) {
        if (error.code === 'ENOENT') {
            console.error(`\n ERROR: El archivo de origen ("${archivoOrigen}") no fue encontrado en la ruta especificada.`);
        } else {
            console.error(`\n ERROR: No se pudo completar la copia. Detalles:`, error.message);
        }
    }
}
copiarArchivo();