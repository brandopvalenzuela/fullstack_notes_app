//Definimos la URL de nuestro Backend Python  (Puerto 5000)
const API_URL = 'http://127.0.0.1:5000/api/notes';
const notesList = document.getElementById('notes-list');

//Función asíncrona para cargar y mostrar notas
async function fectchAndDisplayNotes(params) {
    try {
        //1. Solicitud a al API de Flask
        const response = await fetch(API_URL);
        //2. Convertir la respuesra a formato JSON
        const notes = await response.json();
        //Limpiar el mensaje de "Cargando..."
        notesList.innerHTML = '';
        //3. Iterar las notas y agregarlas al HTML
        notes.forEach(note => {
            const listItem = document.createElement('li');
            listItem.textContent = `ID ${note.id}: ${note.content}`;
            notesList.appendChild(listItem);
        });
    } catch (error) {
        //4. Manejo de errores
        console.error('Error al obtener las notas', error);
        notesList.innerHTML = '<li>Error al conectar con el Backend (¿Está corriendo en el puerto 5000?)</li>';
    }
}

//Ejecutar la función cuando el script se carga
fectchAndDisplayNotes();