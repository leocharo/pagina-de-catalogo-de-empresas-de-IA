// Variables globales
let technologies = [];
let onbTechnologies = [];
let isNewCompany = true; // Cambiar según si la empresa ya existe en BD

// Datos de la empresa (simulados - vendrán de la BD)
let companyData = null;

// Inicializar página
window.onload = function() {
    checkCompanyStatus();
};

// Verificar si la empresa ya está registrada
function checkCompanyStatus() {
    // Aquí verificarás en el backend si la empresa ya tiene datos
    // Por ahora simularemos con una variable

    // Simulación: Cambiar a false para ver el dashboard completo
    isNewCompany = true;

    if (isNewCompany) {
        // Mostrar onboarding
        document.getElementById('onboardingSection').classList.add('active');
        document.getElementById('dashboardSection').classList.remove('active');
    } else {
        // Mostrar dashboard con datos
        document.getElementById('onboardingSection').classList.remove('active');
        document.getElementById('dashboardSection').classList.add('active');
        loadCompanyData();
    }

    /* 
    Código real para conectar con backend:
            
    fetch('tu-backend-url/check-company.php', {
        headers: {
            'Authorization': 'Bearer ' + localStorage.getItem('token')
        }
    })
    .then(response => response.json())
    .then(data => {
        if (data.hasProfile) {
            isNewCompany = false;
            companyData = data.company;
            showDashboard();
        } else {
            showOnboarding();
        }
    });
    */
}

// Actualizar barra de progreso
function updateProgress() {
    const fields = [
        document.getElementById('onbName').value,
        document.getElementById('onbSector').value,
        document.getElementById('onbAIType').value,
        document.getElementById('onbDescription').value,
        document.getElementById('onbWebsite').value,
        document.getElementById('onbEmail').value
    ];

    const completed = fields.filter(field => field.trim() !== '').length;
    const total = fields.length;
    const percentage = (completed / total) * 100;

    document.getElementById('progressBar').style.width = percentage + '%';
}

// Agregar tecnología en onboarding
function addTechnologyOnb() {
    const input = document.getElementById('onbTechInput');
    const tech = input.value.trim();

    if (tech && !onbTechnologies.includes(tech)) {
        onbTechnologies.push(tech);
        displayOnbTechnologies();
        input.value = '';
    }
}

// Eliminar tecnología en onboarding
function removeOnbTechnology(index) {
    onbTechnologies.splice(index, 1);
    displayOnbTechnologies();
}

// Mostrar tecnologías en onboarding
function displayOnbTechnologies() {
    const techList = document.getElementById('onbTechList');
    techList.innerHTML = onbTechnologies.map((tech, index) => `
                <div class="tech-item">
                    ${tech}
                    <button type="button" onclick="removeOnbTechnology(${index})">×</button>
                </div>
            `).join('');
}

// Enviar formulario de onboarding
function submitOnboarding(event) {
    event.preventDefault();

    // Validar descripción mínima
    const description = document.getElementById('onbDescription').value;
    if (description.length < 100) {
        showAlert('warning', 'La descripción debe tener al menos 100 caracteres');
        return;
    }

    // Recopilar datos
    const newCompanyData = {
        name: document.getElementById('onbName').value,
        sector: document.getElementById('onbSector').value,
        aiType: document.getElementById('onbAIType').value,
        description: description,
        technologies: onbTechnologies,
        website: document.getElementById('onbWebsite').value,
        email: document.getElementById('onbEmail').value,
        funFact: document.getElementById('onbFunFact').value
    };

    console.log('Datos a enviar:', newCompanyData);

    // Aquí enviarás los datos al backend
    /*
    fetch('tu-backend-url/create-company.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + localStorage.getItem('token')
        },
        body: JSON.stringify(newCompanyData)
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            companyData = newCompanyData;
            isNewCompany = false;
            showDashboard();
            showAlert('success', '¡Tu empresa ha sido publicada exitosamente!');
        } else {
            showAlert('warning', 'Error al publicar: ' + data.message);
        }
    })
    .catch(error => {
        showAlert('warning', 'Error de conexión al publicar');
    });
    */

    // Simulación
    companyData = {
        ...newCompanyData,
        views: 0,
        lastUpdate: 'Ahora mismo'
    };
    technologies = [...onbTechnologies];

    // Cambiar a dashboard
    document.getElementById('onboardingSection').classList.remove('active');
    document.getElementById('dashboardSection').classList.add('active');
    loadCompanyData();
    showAlert('success', '¡Tu empresa ha sido publicada exitosamente en el catálogo!');
}

// Cargar datos de la empresa en dashboard
function loadCompanyData() {
    if (!companyData) return;

    document.getElementById('companyName').textContent = companyData.name;
    document.getElementById('viewsCount').textContent = companyData.views;
    document.getElementById('lastUpdate').textContent = companyData.lastUpdate;

    // Modo visualización
    document.getElementById('displayName').textContent = companyData.name;
    document.getElementById('displaySector').textContent = companyData.sector;
    document.getElementById('displayAIType').textContent = companyData.aiType;
    document.getElementById('displayDescription').textContent = companyData.description;
    document.getElementById('displayWebsite').textContent = companyData.website;
    document.getElementById('displayWebsite').href = companyData.website;
    document.getElementById('displayEmail').textContent = companyData.email;
    document.getElementById('displayFunFact').textContent = companyData.funFact || 'No especificado';

    // Tecnologías
    technologies = [...companyData.technologies];
    const techContainer = document.getElementById('displayTechnologies');
    techContainer.innerHTML = technologies.map(tech =>
        `<span class="tech-tag">${tech}</span>`
    ).join('');
}

// Alternar modo edición
function toggleEditMode() {
    const displayMode = document.getElementById('displayMode');
    const editMode = document.getElementById('editMode');
    const btnEdit = document.getElementById('btnEdit');

    displayMode.style.display = 'none';
    editMode.classList.add('active');
    btnEdit.style.display = 'none';

    // Cargar datos en formulario
    document.getElementById('inputName').value = companyData.name;
    document.getElementById('inputSector').value = companyData.sector;
    document.getElementById('inputAIType').value = companyData.aiType;
    document.getElementById('inputDescription').value = companyData.description;
    document.getElementById('inputWebsite').value = companyData.website;
    document.getElementById('inputEmail').value = companyData.email;
    document.getElementById('inputFunFact').value = companyData.funFact || '';

    displayTechnologies();
}

// Cancelar edición
function cancelEdit() {
    const displayMode = document.getElementById('displayMode');
    const editMode = document.getElementById('editMode');
    const btnEdit = document.getElementById('btnEdit');

    displayMode.style.display = 'grid';
    editMode.classList.remove('active');
    btnEdit.style.display = 'block';

    // Restaurar tecnologías originales
    technologies = [...companyData.technologies];
}

// Agregar tecnología
function addTechnology() {
    const input = document.getElementById('inputTech');
    const tech = input.value.trim();

    if (tech && !technologies.includes(tech)) {
        technologies.push(tech);
        displayTechnologies();
        input.value = '';
    }
}

// Eliminar tecnología
function removeTechnology(index) {
    technologies.splice(index, 1);
    displayTechnologies();
}

// Mostrar tecnologías
function displayTechnologies() {
    const techList = document.getElementById('techList');
    techList.innerHTML = technologies.map((tech, index) => `
                <div class="tech-item">
                    ${tech}
                    <button type="button" onclick="removeTechnology(${index})">×</button>
                </div>
            `).join('');
}

// Guardar cambios
function saveCompany(event) {
    event.preventDefault();

    // Recopilar datos del formulario
    const updatedData = {
        name: document.getElementById('inputName').value,
        sector: document.getElementById('inputSector').value,
        aiType: document.getElementById('inputAIType').value,
        description: document.getElementById('inputDescription').value,
        technologies: technologies,
        website: document.getElementById('inputWebsite').value,
        email: document.getElementById('inputEmail').value,
        funFact: document.getElementById('inputFunFact').value
    };

    console.log('Datos a actualizar:', updatedData);

    // Aquí enviarás los datos al backend
    /*
    fetch('tu-backend-url/update-company.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + localStorage.getItem('token')
        },
        body: JSON.stringify(updatedData)
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            companyData = {...companyData, ...updatedData, lastUpdate: 'Ahora mismo'};
            loadCompanyData();
            cancelEdit();
            showAlert('success', '¡Cambios guardados exitosamente!');
        } else {
            showAlert('warning', 'Error al guardar: ' + data.message);
        }
    })
    .catch(error => {
        showAlert('warning', 'Error de conexión al guardar');
    });
    */

    // Simulación
    companyData = {...companyData,
        ...updatedData,
        lastUpdate: 'Ahora mismo'
    };
    loadCompanyData();
    cancelEdit();
    showAlert('success', '¡Cambios guardados exitosamente!');
}

// Mostrar alerta
function showAlert(type, message) {
    const container = document.getElementById('alertContainer');
    const alertClass = type === 'success' ? 'alert-success' :
        type === 'info' ? 'alert-info' : 'alert-warning';

    container.innerHTML = `
                <div class="alert ${alertClass} show">
                    ${message}
                </div>
            `;

    setTimeout(() => {
        container.innerHTML = '';
    }, 5000);

    // Scroll al inicio para ver la alerta
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Ver catálogo público
function viewCatalog() {
    window.open('user-dashboard.html', '_blank');
}

// Cerrar sesión
function logout() {
    if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
        localStorage.clear();
        window.location.href = 'index.html';
    }
}

// Permitir Enter en campo de tecnologías
document.addEventListener('DOMContentLoaded', function() {
    const onbTechInput = document.getElementById('onbTechInput');
    if (onbTechInput) {
        onbTechInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                addTechnologyOnb();
            }
        });
    }
});