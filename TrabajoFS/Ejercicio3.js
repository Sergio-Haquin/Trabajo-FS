/*Ejercicio 3
Instrucciones:
Crear un archivo llamado contactos.json con el siguiente contenido inicial:
json
Copiar
Editar
[
    {
        "nombre": "Juan Pérez",
        "telefono": "123-456-7890",
        "email": "juan@example.com"
    }
]
Crear una función en Node.js que agregue un nuevo contacto al archivo contactos.json. El contacto debe ser un objeto con los siguientes campos:
json
Copiar
Editar
{
    "nombre": "[Tu Nombre]",
    "telefono": "[Tu Teléfono]",
    "email": "[Tu Email]"
}
crear una funcion para Leer y mostrar en la consola todos los contactos almacenados en contactos.json.
Agregar una función que elimine un contacto dado su nombre.
// Código de prueba
agregarContacto('Carlos López', '987-654-3210', 'carlos@example.com');
mostrarContactos();
eliminarContacto('Juan Pérez');
mostrarContactos();
 */
const fs = require('fs')
try {
    fs.writeFileSync('contactos.json', JSON.stringify([
    {
        "nombre": "Juan Pérez",
        "telefono": "123-456-7890",
        "email": "juan@example.com"
    }
    ], null, 2))
} catch (err) {
    return console.error('Error al crear el archivo contactos.json:', err);
}

function agregarContacto (nombre, telefono, email) {
    try {
        const data = fs.readFileSync('contactos.json', 'utf8')
        let contactos = JSON.parse(data)
        
        contactos.push({nombre, telefono, email})
        
        fs.writeFileSync('contactos.json', JSON.stringify(contactos, null, 2))
        console.log(`Contacto ${nombre} agregado con éxito.`)
    } catch (err) {
        return console.error('Error al agregar el contacto:', err)
    }
}

function mostrarContactos () {
    try {
        const data = fs.readFileSync('contactos.json', 'utf8')
        const contactos = JSON.parse(data)
        console.log('(------------Contactos almacenados------------)')
        contactos.forEach((contacto, index) => {
            console.log(`Nombre: ${contacto.nombre}`)
            console.log(`Teléfono: ${contacto.telefono}`)
            console.log(`Email: ${contacto.email}`)
            console.log('---------------------------------------------')
        })
    } catch (err) {
        return console.error('Error al mostrar los contactos:', err)
    }
}

function eliminarContacto (nombre) {
    try {
        const data = fs.readFileSync('contactos.json', 'utf8')
        let contactos = JSON.parse(data)
        const indiceInicial = contactos.length
        contactos = contactos.filter(c => c.nombre !== nombre)
        if (contactos.length < indiceInicial) {
            fs.writeFileSync('contactos.json', JSON.stringify(contactos, null, 2))
            console.log(`Contacto "${nombre}" eliminado con éxito.`)
        } else {
            console.log(`Contacto "${nombre}" no encontrado.`)
        }
    } catch (err) {
        return console.error('Error al eliminar el contacto:', err)
    }
}

agregarContacto('Carlos López', '987-654-3210', 'carlos@example.com')
mostrarContactos()
eliminarContacto('Juan Pérez')
mostrarContactos()