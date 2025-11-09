/**
 * Bujinkan Centroamérica - Directorio JavaScript
 * Funcionalidad específica para la página de directorio
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // Filtrado de instructores por país
    // ============================================
    const countryFilter = document.getElementById('country-filter');
    const instructorCards = document.querySelectorAll('.instructor-card');

    if (countryFilter) {
        countryFilter.addEventListener('change', function() {
            const selectedCountry = this.value;
            
            instructorCards.forEach(card => {
                const cardCountry = card.getAttribute('data-country');
                
                if (selectedCountry === 'all' || selectedCountry === cardCountry) {
                    card.style.display = 'flex';
                    // Animación de entrada
                    card.style.animation = 'fadeIn 0.5s ease-in';
                } else {
                    card.style.display = 'none';
                }
            });
            
            // Mostrar mensaje si no hay resultados
            checkNoResults();
        });
    }

    // ============================================
    // Verificar si no hay resultados
    // ============================================
    function checkNoResults() {
        const visibleCards = Array.from(instructorCards).filter(
            card => card.style.display !== 'none'
        );
        
        const grid = document.getElementById('instructors-grid');
        let noResultsMsg = document.getElementById('no-results-message');
        
        if (visibleCards.length === 0) {
            if (!noResultsMsg) {
                noResultsMsg = document.createElement('div');
                noResultsMsg.id = 'no-results-message';
                noResultsMsg.className = 'no-results';
                noResultsMsg.innerHTML = `
                    <div style="text-align: center; padding: 3rem; grid-column: 1/-1;">
                        <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin: 0 auto 1rem;">
                            <circle cx="11" cy="11" r="8"></circle>
                            <path d="m21 21-4.35-4.35"></path>
                        </svg>
                        <h3 style="color: var(--color-text-light); margin-bottom: 0.5rem;">No se encontraron instructores</h3>
                        <p style="color: var(--color-text-light);">Intenta con otro filtro</p>
                    </div>
                `;
                grid.appendChild(noResultsMsg);
            }
        } else {
            if (noResultsMsg) {
                noResultsMsg.remove();
            }
        }
    }

    // ============================================
    // Animación de entrada para cards
    // ============================================
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: scale(0.95);
            }
            to {
                opacity: 1;
                transform: scale(1);
            }
        }
    `;
    document.head.appendChild(style);

});