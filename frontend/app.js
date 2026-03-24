// URL del backend (cambiar en producción)
const API_URL = 'https://crud-render-ltjr.onrender.com/api/usuarios';

// Elementos del DOM
const userForm = document.getElementById('user-form');
const usersList = document.getElementById('users-list');
const formTitle = document.getElementById('form-title');
const userId = document.getElementById('user-id');
const nombreInput = document.getElementById('nombre');
const emailInput = document.getElementById('email');
const telefonoInput = document.getElementById('telefono');
const cancelBtn = document.getElementById('cancel-btn');

// ==================== FUNCIONES ====================

// Cargar todos los usuarios
async function loadUsers() {
    try {
        const response = await fetch(API_URL);
        const users = await response.json();
        renderUsers(users);
    } catch (error) {
        console.error('Error al cargar usuarios:', error);
        alert('Error al cargar los usuarios. Verifica que el backend esté corriendo.');
    }
}

// Renderizar usuarios en el HTML
function renderUsers(users) {
    usersList.innerHTML = '';
    
    if (users.length === 0) {
        usersList.innerHTML = '<p style="text-align: center; color: #999;">No hay usuarios registrados</p>';
        return;
    }
    
    users.forEach(user => {
        const userCard = document.createElement('div');
        userCard.className = 'user-card';
        userCard.innerHTML = `
            <div class="user-info">
                <h3>${user.nombre}</h3>
                <p>📧 ${user.email}</p>
                <p>📱 ${user.telefono || 'Sin teléfono'}</p>
            </div>
            <div class="user-actions">
                <button class="btn-edit" onclick="editUser(${user.id}, '${user.nombre}', '${user.email}', '${user.telefono || ''}')">
                    ✏️ Editar
                </button>
                <button class="btn-delete" onclick="deleteUser(${user.id})">
                    🗑️ Eliminar
                </button>
            </div>
        `;
        usersList.appendChild(userCard);
    });
}

// Crear o actualizar usuario
userForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const userData = {
        nombre: nombreInput.value,
        email: emailInput.value,
        telefono: telefonoInput.value
    };
    
    try {
        let response;
        let url = API_URL;
        let method = 'POST';
        
        // Si hay un ID, es una actualización
        if (userId.value) {
            url = `${API_URL}/${userId.value}`;
            method = 'PUT';
        }
        
        response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        });
        
        if (response.ok) {
            alert(userId.value ? 'Usuario actualizado correctamente' : 'Usuario creado correctamente');
            resetForm();
            loadUsers();
        } else {
            alert('Error al guardar el usuario');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error de conexión con el servidor');
    }
});

// Editar usuario (cargar datos en el formulario)
function editUser(id, nombre, email, telefono) {
    userId.value = id;
    nombreInput.value = nombre;
    emailInput.value = email;
    telefonoInput.value = telefono || '';
    
    formTitle.textContent = 'Editar Usuario';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Eliminar usuario
async function deleteUser(id) {
    if (!confirm('¿Estás seguro de eliminar este usuario?')) return;
    
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            alert('Usuario eliminado correctamente');
            loadUsers();
        } else {
            alert('Error al eliminar el usuario');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error de conexión con el servidor');
    }
}

// Cancelar edición y resetear formulario
function resetForm() {
    userForm.reset();
    userId.value = '';
    formTitle.textContent = 'Agregar Usuario';
}

cancelBtn.addEventListener('click', resetForm);

// ==================== INICIALIZAR ====================
document.addEventListener('DOMContentLoaded', loadUsers);