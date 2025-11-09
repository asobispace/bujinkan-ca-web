/**
 * Bujinkan Centroamérica - Blog JavaScript
 * Funcionalidad específica para la página de blog
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // Búsqueda de artículos
    // ============================================
    const searchInput = document.getElementById('search-input');
    const searchButton = document.getElementById('search-button');
    const blogCards = document.querySelectorAll('.blog-card');

    function performSearch() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        
        blogCards.forEach(card => {
            const title = card.getAttribute('data-title').toLowerCase();
            const category = card.getAttribute('data-category').toLowerCase();
            const excerpt = card.querySelector('.blog-excerpt').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || 
                category.includes(searchTerm) || 
                excerpt.includes(searchTerm) ||
                searchTerm === '') {
                card.style.display = 'flex';
                card.style.animation = 'fadeIn 0.5s ease-out';
            } else {
                card.style.display = 'none';
            }
        });
        
        checkNoResults(searchTerm);
    }

    // Buscar al hacer clic en el botón
    searchButton.addEventListener('click', performSearch);

    // Buscar al presionar Enter
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    // Búsqueda en tiempo real (opcional)
    searchInput.addEventListener('input', function() {
        // Descomentar para búsqueda en tiempo real
        // performSearch();
    });

    // ============================================
    // Verificar si no hay resultados
    // ============================================
    function checkNoResults(searchTerm) {
        const visibleCards = Array.from(blogCards).filter(
            card => card.style.display !== 'none'
        );
        
        const grid = document.getElementById('blog-grid');
        let noResultsMsg = document.getElementById('no-results-message');
        
        if (visibleCards.length === 0) {
            if (!noResultsMsg) {
                noResultsMsg = document.createElement('div');
                noResultsMsg.id = 'no-results-message';
                noResultsMsg.style.cssText = 'grid-column: 1/-1;';
                noResultsMsg.innerHTML = `
                    <div style="text-align: center; padding: 4rem 2rem; background: var(--color-white); border-radius: var(--border-radius); box-shadow: var(--shadow);">
                        <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin: 0 auto 1rem; color: var(--color-text-light);">
                            <circle cx="11" cy="11" r="8"></circle>
                            <path d="m21 21-4.35-4.35"></path>
                        </svg>
                        <h3 style="color: var(--color-text); margin-bottom: 0.5rem;">No se encontraron artículos</h3>
                        <p style="color: var(--color-text-light);">
                            No hay artículos que coincidan con "${searchTerm}".<br>
                            Intenta con otros términos de búsqueda.
                        </p>
                        <button id="clear-search" style="margin-top: 1rem; padding: 0.75rem 1.5rem; background: var(--color-accent); color: var(--color-primary); border: none; border-radius: 30px; font-weight: 600; cursor: pointer;">
                            Ver todos los artículos
                        </button>
                    </div>
                `;
                grid.appendChild(noResultsMsg);
                
                // Agregar evento al botón de limpiar búsqueda
                document.getElementById('clear-search').addEventListener('click', function() {
                    searchInput.value = '';
                    performSearch();
                });
            }
        } else {
            if (noResultsMsg) {
                noResultsMsg.remove();
            }
        }
    }

    // ============================================
    // Filtrar por categoría desde la URL
    // ============================================
    const urlParams = new URLSearchParams(window.location.search);
    const categoryFilter = urlParams.get('category');
    
    if (categoryFilter) {
        searchInput.value = categoryFilter;
        performSearch();
    }

    // ============================================
    // Simular carga de artículo completo
    // ============================================
    const readMoreLinks = document.querySelectorAll('.blog-link');
    
    readMoreLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const articleTitle = this.closest('.blog-content').querySelector('.blog-title').textContent;
            showNotification(`Cargando artículo: "${articleTitle}"...<br>En una implementación real, esto abriría el artículo completo.`, 'info');
        });
    });

    // ============================================
    // Ordenar artículos por fecha
    // ============================================
    function sortArticlesByDate(ascending = false) {
        const grid = document.getElementById('blog-grid');
        const articles = Array.from(blogCards);
        
        articles.sort((a, b) => {
            const dateA = getArticleDate(a);
            const dateB = getArticleDate(b);
            return ascending ? dateA - dateB : dateB - dateA;
        });
        
        articles.forEach(article => grid.appendChild(article));
    }

    function getArticleDate(articleCard) {
        const dateText = articleCard.querySelector('.blog-meta-item span').textContent;
        const months = {
            'Ene': 0, 'Feb': 1, 'Mar': 2, 'Abr': 3, 'May': 4, 'Jun': 5,
            'Jul': 6, 'Ago': 7, 'Sep': 8, 'Oct': 9, 'Nov': 10, 'Dic': 11
        };
        
        const parts = dateText.split(' ');
        const day = parseInt(parts[0]);
        const month = months[parts[1]];
        const year = parseInt(parts[2]);
        
        return new Date(year, month, day);
    }

    // Ordenar artículos más recientes primero
    sortArticlesByDate(false);

    // ============================================
    // Contador de lectura estimado
    // ============================================
    function addReadingTime() {
        blogCards.forEach(card => {
            const excerpt = card.querySelector('.blog-excerpt').textContent;
            const wordCount = excerpt.split(' ').length;
            const readingTime = Math.ceil((wordCount * 5) / 200); // Asumiendo artículo completo 5x más largo
            
            const meta = card.querySelector('.blog-meta');
            const readingTimeElement = document.createElement('div');
            readingTimeElement.className = 'blog-meta-item';
            readingTimeElement.innerHTML = `
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
                <span>${readingTime} min lectura</span>
            `;
            meta.appendChild(readingTimeElement);
        });
    }

    addReadingTime();

    // ============================================
    // Animaciones CSS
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