document.addEventListener('DOMContentLoaded', () => {
    
    const navLinks = document.querySelectorAll('.menu-principal a');

    navLinks.forEach(link => {
        link.addEventListener('click' (evento) => {

            if (!link.classList.contains('btn-primario')&& link.getAttribute('href') !== '#doacao') {

                evento.preventDefault();

                const path = evento.target.getAttribute('href');

                console.log('Interceptado clique para:${path}. Carregando conteúdo via JS.');

            }
        });
    });
});


const DADOS_PROJETOS = [
    { id: 1, titulo: "Cozinha Solidária", descricao: "Distribuição diária de refeições...", badge: "Alimentação", imagem: "cozinhasolidaria.jpg"},
    { id: 2, titulo: "Educação e Futuro", descricao: "Apoio escolar e atividades culturais...", badge: "Educação", imagem: "educacaoefuturo.jpg" },
];


function gerarTemplateProjetos() {
    let cardsHTML = '';


    DADOS_PROJETOS.forEach(projeto => {
        cardsHTML += `
            <div class="col-12 col-md-6 col-lg-6">
                <div class="card">
                    <div class="card-imagem">
                        <img src="img/${projeto.imagem}" alt="Projeto ${projeto.titulo}">
                    </div>
                    <div class="card-conteudo">
                        <h3>${projeto.titulo}</h3>
                        <p>${projeto.descricao} 
                            <span class="badge-primario">${projeto.badge}</span>
                        </p>
                    </div>
                    <div class="card-footer">
                        <a href="#" class="btn-primario">Saiba Mais</a>
                    </div>
                </div>
            </div>
        `;
    });


    return `
        <section class="projetos">
            <div class="container">
                <div class="col-12">
                    <h2>Projetos Sociais</h2>
                </div>
                <div class="col-12">
                    <div class="cards-grid">
                        ${cardsHTML}
                    </div>
                </div>
            </div>
        </section>
    `;
}


function carregarConteudo(path) {
    const mainContent = document.querySelector('main');
    let novoHTML = '';
    
    if (path.includes('projetos.html')) {

        novoHTML = gerarTemplateProjetos();
        
    } else if (path.includes('index.html') || path === 'index.html') {

        novoHTML = '<h2>Bem-vindo à Mãos Solidárias!</h2><p>Conteúdo da página inicial carregado dinamicamente.</p>';
    }
    
    if (novoHTML) {
        mainContent.innerHTML = novoHTML;
        
    }
}


document.addEventListener('DOMContentLoaded', () => {
    
    const navLinks = document.querySelectorAll('.menu-principal a');

    navLinks.forEach(link => {
        link.addEventListener('click', (evento) => {
            if (!link.classList.contains('btn-primario') && link.getAttribute('href').endsWith('.html')) {
                
                evento.preventDefault(); 
                const path = evento.target.getAttribute('href');
                
                carregarConteudo(path);
            }
        });
    });
});