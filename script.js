// admin.js

document.addEventListener('DOMContentLoaded', function () {
    const navLinks = document.querySelectorAll('.nav-link');
    const pageContents = document.querySelectorAll('.page-content');
    const modals = document.querySelectorAll('.modal');
    const openModalButtons = document.querySelectorAll('[data-modal]');
    const closeModalButtons = document.querySelectorAll('.close-modal, .close-modal-btn');

    // Função para navegar entre as páginas
    const navigateTo = (hash) => {
        // Remove a classe 'active' de todos os links e páginas
        navLinks.forEach(link => link.classList.remove('active'));
        pageContents.forEach(page => page.classList.remove('active'));

        // Encontra o link e a página correspondente ao hash
        const targetLink = document.querySelector(`.nav-link[href="${hash}"]`);
        const targetPage = document.querySelector(hash);

        // Adiciona a classe 'active' ao link e página de destino
        if (targetLink && targetPage) {
            targetLink.classList.add('active');
            targetPage.classList.add('active');
        }
    };

    // Navegação baseada no clique nos links da sidebar
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const hash = this.getAttribute('href');
            window.location.hash = hash;
        });
    });

    // Ouvinte para mudanças no hash da URL (permite usar os botões de voltar/avançar do navegador)
    window.addEventListener('hashchange', () => {
        const hash = window.location.hash || '#dashboard';
        navigateTo(hash);
    });

    // Carrega a página correta com base no hash da URL ao carregar o script
    const initialHash = window.location.hash || '#dashboard';
    navigateTo(initialHash);

    // --- Lógica dos Modais ---

    // Função para abrir um modal
    const openModal = (modalId) => {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'flex';
        }
    };

    // Função para fechar todos os modais
    const closeModal = () => {
        modals.forEach(modal => {
            modal.style.display = 'none';
        });
    };

    // Adiciona evento para botões que abrem modais
    openModalButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modalId = button.getAttribute('data-modal');
            openModal(modalId);
        });
    });

    // Adiciona evento para botões que fecham modais
    closeModalButtons.forEach(button => {
        button.addEventListener('click', () => {
            closeModal();
        });
    });
    
    // Fecha o modal se o usuário clicar fora do conteúdo
    window.addEventListener('click', (event) => {
        modals.forEach(modal => {
            if (event.target === modal) {
                closeModal();
            }
        });
    });
});