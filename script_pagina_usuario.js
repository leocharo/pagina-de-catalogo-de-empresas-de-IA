// Datos de ejemplo (después se cargarán desde la base de datos)
let companies = [{
    id: 1,
    name: "OpenAI",
    sector: "Tecnología",
    aiType: "IA Generativa, NLP",
    description: "Líder en investigación de inteligencia artificial y desarrollo de modelos de lenguaje avanzados como GPT y DALL-E.",
    technologies: ["Deep Learning", "Transformers", "GPT", "DALL-E"],
    website: "https://openai.com",
    email: "info@openai.com",
    funFact: "GPT-3 tiene 175 mil millones de parámetros, lo que lo convierte en uno de los modelos de lenguaje más grandes jamás creados."
}, {
    id: 2,
    name: "DeepMind",
    sector: "Investigación",
    aiType: "Machine Learning, Robótica",
    description: "Compañía de investigación en IA adquirida por Google, conocida por AlphaGo y avances en aprendizaje por refuerzo.",
    technologies: ["Reinforcement Learning", "Neural Networks", "AlphaGo", "AlphaFold"],
    website: "https://deepmind.com",
    email: "contact@deepmind.com",
    funFact: "AlphaFold resolvió uno de los mayores desafíos de la biología: predecir la estructura 3D de las proteínas."
}, {
    id: 3,
    name: "Tesla AI",
    sector: "Automotriz",
    aiType: "Visión por Computadora, Robótica",
    description: "División de IA de Tesla enfocada en conducción autónoma y sistemas de visión para vehículos eléctricos.",
    technologies: ["Computer Vision", "Neural Networks", "Autopilot", "Dojo"],
    website: "https://tesla.com/ai",
    email: "ai@tesla.com",
    funFact: "Tesla está construyendo Dojo, una de las supercomputadoras más poderosas del mundo para entrenar sus modelos de IA."
}, {
    id: 4,
    name: "Anthropic",
    sector: "Tecnología",
    aiType: "NLP, IA Generativa",
    description: "Empresa de investigación en IA enfocada en crear sistemas de IA seguros y comprensibles, desarrolladores de Claude.",
    technologies: ["Constitutional AI", "NLP", "Large Language Models"],
    website: "https://anthropic.com",
    email: "hello@anthropic.com",
    funFact: "Anthropic fue fundada por ex-miembros de OpenAI con un enfoque en la seguridad y alineación de la IA."
}, {
    id: 5,
    name: "Boston Dynamics",
    sector: "Robótica",
    aiType: "Robótica, Visión por Computadora",
    description: "Pioneros en robótica avanzada, creadores de robots como Spot, Atlas y Handle con capacidades de navegación autónoma.",
    technologies: ["Robotics", "Computer Vision", "Motion Planning", "Control Systems"],
    website: "https://bostondynamics.com",
    email: "info@bostondynamics.com",
    funFact: "Su robot Atlas puede hacer parkour, saltos mortales hacia atrás y mantener el equilibrio en terrenos difíciles."
}, {
    id: 6,
    name: "Stability AI",
    sector: "Arte y Diseño",
    aiType: "IA Generativa, Visión",
    description: "Creadores de Stable Diffusion, democratizando el acceso a herramientas de generación de imágenes con IA.",
    technologies: ["Diffusion Models", "Stable Diffusion", "Computer Vision", "Generative AI"],
    website: "https://stability.ai",
    email: "contact@stability.ai",
    funFact: "Stable Diffusion es de código abierto, permitiendo que cualquiera pueda ejecutarlo en su propia computadora."
}];

let filteredCompanies = [...companies];

// Inicializar página
window.onload = function() {
    loadUserInfo();
    displayCompanies();
    updateStats();
};

// Cargar información del usuario
function loadUserInfo() {
    // Aquí cargarás los datos reales del usuario desde el backend
    const userName = localStorage.getItem('userName') || 'Usuario';
    document.getElementById('userName').textContent = userName;
}

// Mostrar empresas
function displayCompanies() {
    const grid = document.getElementById('companiesGrid');

    if (filteredCompanies.length === 0) {
        grid.innerHTML = `
                    <div class="empty-state" style="grid-column: 1/-1;">
                        <div class="icon">🔍</div>
                        <h3>No se encontraron empresas</h3>
                        <p>Intenta ajustar tus filtros de búsqueda</p>
                    </div>
                `;
        return;
    }

    grid.innerHTML = filteredCompanies.map(company => `
                <div class="company-card" onclick="showDetails(${company.id})">
                    <div class="company-header">
                        <div class="company-logo">🤖</div>
                        <div class="company-info">
                            <div class="company-name">${company.name}</div>
                            <div class="company-sector">${company.sector}</div>
                        </div>
                    </div>
                    <div class="company-description">${company.description}</div>
                    <div class="company-tags">
                        ${company.aiType.split(',').map(type => 
                            `<span class="tag ai-type">${type.trim()}</span>`
                        ).join('')}
                    </div>
                    <div class="company-footer">
                        <button class="btn-details" onclick="event.stopPropagation(); showDetails(${company.id})">
                            Ver detalles →
                        </button>
                        <a href="${company.website}" class="company-link" target="_blank" onclick="event.stopPropagation()">
                            🌐 Sitio web
                        </a>
                    </div>
                </div>
            `).join('');
        }

        // Buscar empresas
        function searchCompanies() {
            const searchTerm = document.getElementById('searchInput').value.toLowerCase();
            filteredCompanies = companies.filter(company => 
                company.name.toLowerCase().includes(searchTerm) ||
                company.description.toLowerCase().includes(searchTerm) ||
                company.technologies.some(tech => tech.toLowerCase().includes(searchTerm)) ||
                company.sector.toLowerCase().includes(searchTerm)
            );
            displayCompanies();
            updateStats();
        }

        // Filtrar empresas
        function filterCompanies() {
            const typeFilter = document.getElementById('filterType').value.toLowerCase();
            const sectorFilter = document.getElementById('filterSector').value.toLowerCase();
            const searchTerm = document.getElementById('searchInput').value.toLowerCase();

            filteredCompanies = companies.filter(company => {
                const matchesSearch = !searchTerm || 
                    company.name.toLowerCase().includes(searchTerm) ||
                    company.description.toLowerCase().includes(searchTerm) ||
                    company.technologies.some(tech => tech.toLowerCase().includes(searchTerm));
                
                const matchesType = !typeFilter || company.aiType.toLowerCase().includes(typeFilter);
                const matchesSector = !sectorFilter || company.sector.toLowerCase() === sectorFilter;

                return matchesSearch && matchesType && matchesSector;
            });

            displayCompanies();
            updateStats();
        }

        // Actualizar estadísticas
        function updateStats() {
            document.getElementById('totalCompanies').textContent = filteredCompanies.length;
        }

        // Mostrar detalles de empresa
        function showDetails(companyId) {
            const company = companies.find(c => c.id === companyId);
            if (!company) return;

            document.getElementById('modalCompanyName').textContent = company.name;
            document.getElementById('modalCompanySector').textContent = company.sector;
            document.getElementById('modalDescription').textContent = company.description;
            document.getElementById('modalAIType').textContent = company.aiType;
            document.getElementById('modalFunFact').textContent = company.funFact;
            document.getElementById('modalWebsite').href = company.website;
            document.getElementById('modalWebsite').textContent = company.website;
            document.getElementById('modalEmail').textContent = company.email;

            const techList = document.getElementById('modalTechnologies');
            techList.innerHTML = company.technologies.map(tech => 
                `<span class="tech-item">${tech}</span>`
            ).join('');

            document.getElementById('companyModal').classList.add('active');
        }

        // Cerrar modal
        function closeModal() {
            document.getElementById('companyModal').classList.remove('active');
        }

        // Cambiar vista (grid/list)
        function changeView(view) {
            const buttons = document.querySelectorAll('.view-btn');
            buttons.forEach(btn => btn.classList.remove('active'));
            event.target.classList.add('active');
            
            // Aquí puedes implementar la vista de lista si lo deseas
            console.log('Vista cambiada a:', view);
        }

        // Cerrar sesión
        function logout() {
            if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
                localStorage.clear();
                window.location.href = 'index.html'; // Redirigir a login
            }
        }

        // Cerrar modal al hacer clic fuera
        document.getElementById('companyModal').addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal();
            }
        });