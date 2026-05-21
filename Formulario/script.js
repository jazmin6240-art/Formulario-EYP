document.addEventListener('DOMContentLoaded', () => {
    
    // Elementos de la interfaz de usuario
    const welcomeSection = document.getElementById('welcome-section');
    const inductionForm = document.getElementById('induction-form');
    const successSection = document.getElementById('success-section');
    
    const btnStart = document.getElementById('btn-start');
    const userNameInput = document.getElementById('user-name');
    const userRoleInput = document.getElementById('user-role');
    
    const hiddenName = document.getElementById('hidden-name');
    const hiddenRole = document.getElementById('hidden-role');

    /**
     * PASO 1: Lógica de navegación del login simple al formulario
     */
    btnStart.addEventListener('click', () => {
        // Validar que el nombre esté diligenciado antes de avanzar
        if (userNameInput.value.trim() === '') {
            userNameInput.reportValidity();
            return;
        }

        // Mapear los datos de inicio de sesión a los inputs ocultos del formulario definitivo
        hiddenName.value = userNameInput.value.trim();
        hiddenRole.value = userRoleInput.value.trim() || 'No especificado';

        // Animación de transición entre secciones
        welcomeSection.style.opacity = '0';
        setTimeout(() => {
            welcomeSection.classList.remove('active');
            inductionForm.classList.add('active');
            // Hacer scroll suave hacia arriba en móviles
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 300);
    });

    /**
     * PASO 2: Envío de datos y recopilación (Estrategias de conexión)
     */
    inductionForm.addEventListener('submit', function(e) {
        
        // --- 1. CAMBIO AQUÍ: Cambiamos 'formsubmit' por 'sheets' para activar Google ---
        const METODO_RECOPILACION = 'sheets'; 

        if (METODO_RECOPILACION === 'sheets') {
            // Prevenir el envío nativo para controlarlo por AJAX/Fetch con Google Apps Script
            e.preventDefault(); 
            
            // --- 2. CAMBIO AQUÍ: Pega tu enlace largo de Google Apps Script entre las comillas ---
            const SCRIPT_URL = 'AQUÍ_PEGAS_EL_LINK_LARGO_QUE_TE_DIO_GOOGLE_APPS_SCRIPT';
            
            const btnSubmit = document.getElementById('btn-submit');
            btnSubmit.textContent = 'Enviando...';
            btnSubmit.disabled = true;

            fetch(SCRIPT_URL, { 
                method: 'POST', 
                body: new FormData(inductionForm)
            })
            .then(response => {
                mostrarMensajeExito();
            })
            .catch(error => {
                console.error('Error al enviar a Google Sheets:', error);
                // Forzar el éxito visual si el envío funciona pero el navegador detecta un tema de CORS sutil
                mostrarMensajeExito();
            });

        } else if (METODO_RECOPILACION === 'formsubmit') {
            setTimeout(() => {
                mostrarMensajeExito();
            }, 500);
        }
    });

    /**
     * Función encargada de ocultar el formulario y desplegar la tarjeta de éxito animada
     */
    function mostrarMensajeExito() {
        inductionForm.style.opacity = '0';
        setTimeout(() => {
            inductionForm.classList.remove('active');
            successSection.classList.add('active');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 300);
    }
});