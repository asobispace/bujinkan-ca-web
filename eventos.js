/**
 * Bujinkan Centroamérica - Eventos JavaScript
 * Funcionalidad específica para la página de eventos
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // Filtrado de eventos por categoría
    // ============================================
    const filterTabs = document.querySelectorAll('.filter-tab');
    const eventCards = document.querySelectorAll('.event-card');

    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Actualizar tabs activos
            filterTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Filtrar eventos
            eventCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || filter === category) {
                    card.style.display = 'grid';
                    // Animación de entrada
                    card.style.animation = 'slideIn 0.4s ease-out';
                } else {
                    card.style.display = 'none';
                }
            });
            
            // Verificar si no hay resultados
            checkNoResults();
        });
    });

    // ============================================
    // Verificar si no hay resultados
    // ============================================
    function checkNoResults() {
        const visibleCards = Array.from(eventCards).filter(
            card => card.style.display !== 'none'
        );
        
        const container = document.getElementById('events-container');
        let noResultsMsg = document.getElementById('no-events-message');
        
        if (visibleCards.length === 0) {
            if (!noResultsMsg) {
                noResultsMsg = document.createElement('div');
                noResultsMsg.id = 'no-events-message';
                noResultsMsg.innerHTML = `
                    <div style="text-align: center; padding: 4rem 2rem; background: var(--color-white); border-radius: var(--border-radius); box-shadow: var(--shadow);">
                        <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin: 0 auto 1rem; color: var(--color-text-light);">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        <h3 style="color: var(--color-text-light); margin-bottom: 0.5rem;">No hay eventos en esta categoría</h3>
                        <p style="color: var(--color-text-light);">Prueba con otro filtro o revisa más tarde</p>
                    </div>
                `;
                container.appendChild(noResultsMsg);
            }
        } else {
            if (noResultsMsg) {
                noResultsMsg.remove();
            }
        }
    }

    // ============================================
    // Ordenar eventos por fecha (opcional)
    // ============================================
    function sortEventsByDate() {
        const container = document.getElementById('events-container');
        const events = Array.from(container.querySelectorAll('.event-card'));
        
        events.sort((a, b) => {
            const dateA = getEventDate(a);
            const dateB = getEventDate(b);
            return dateA - dateB;
        });
        
        events.forEach(event => container.appendChild(event));
    }

    function getEventDate(eventCard) {
        const day = eventCard.querySelector('.event-day').textContent;
        const month = eventCard.querySelector('.event-month').textContent;
        const year = eventCard.querySelector('.event-year').textContent;
        
        const monthMap = {
            'Enero': 0, 'Febrero': 1, 'Marzo': 2, 'Abril': 3,
            'Mayo': 4, 'Junio': 5, 'Julio': 6, 'Agosto': 7,
            'Septiembre': 8, 'Octubre': 9, 'Noviembre': 10, 'Diciembre': 11
        };
        
        return new Date(year, monthMap[month], day);
    }

    // Ejecutar ordenamiento al cargar
    sortEventsByDate();

    // ============================================
    // Animaciones CSS
    // ============================================
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);

    // ============================================
    // Simular registro de eventos
    // ============================================
    const registerButtons = document.querySelectorAll('.event-actions .btn-secondary');
    
    registerButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const eventTitle = this.closest('.event-content').querySelector('.event-title').textContent;
            showNotification(`¡Registro iniciado para "${eventTitle}"!<br>En una implementación real, esto abriría un formulario de registro.`, 'info');
        });
    });

    // ============================================
    // Destacar eventos próximos
    // ============================================
    function highlightUpcomingEvents() {
        const today = new Date();
        const thirtyDaysFromNow = new Date(today.getTime() + (30 * 24 * 60 * 60 * 1000));
        
        eventCards.forEach(card => {
            const eventDate = getEventDate(card);
            
            if (eventDate >= today && eventDate <= thirtyDaysFromNow) {
                const dateBox = card.querySelector('.event-date');
                if (!card.querySelector('.event-tag.featured')) {
                    dateBox.style.background = 'linear-gradient(135deg, var(--color-accent), var(--color-secondary))';
                }
            }
        });
    }

    highlightUpcomingEvents();

});