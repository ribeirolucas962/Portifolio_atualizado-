// Timeline Toggle


// Mobile Menu Toggle
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');
const navLinks = document.querySelectorAll('.nav-links li');

// Certificates Data
let certificatesData = {
    "categories": {
        "python": {
            "title": "Python",
            "description": "Certificados relacionados à programação em Python para análise de dados e ciência de dados",
            "icon": "fab fa-python",
            "iconUrl": "imagens/icons8-python-48.png",
            "certificates": [
                {
                    "courseName": "Análise de Dados com Python",
                    "institution": "Escola DNC",
                    "filePath": "certificados/Python/Análise de Dados com Python.pdf"
                },
                {
                    "courseName": "Limpeza e Organização de Dados com Python",
                    "institution": "Escola DNC",
                    "filePath": "certificados/Python/Limpeza e Organização de Dados com Python.pdf"
                },
                {
                    "courseName": "Projeto: modelo de previsão de faturamento (Solução Casting)",
                    "institution": "Escola DNC",
                    "filePath": "certificados/Python/Projeto de Criação de modelo de previsao de faturamento.pdf"
                }
            ]
            
             
        },
        "sql": {
            "title": "SQL",
            "description": "Certificados relacionados a banco de dados e consultas SQL",
            "icon": null,
            "iconUrl": "imagens/servidor-sql.png",
            "certificates": [
                {
                    "courseName": "Fundamentos em MySQL",
                    "institution": "ProWay",
                    "filePath": "certificados/SQL/banco de dados mysql.pdf"
                },
                {
                    "courseName": "SQL para Análise de Dados",
                    "institution": "Escola DNC",
                    "filePath": "certificados/SQL/SQL para Análise de  Dados.pdf"
                }
            ]
        },
        "power_bi": {
            "title": "Power BI",
            "description": "Certificados relacionados à visualização de dados e business intelligence com Power BI",
            "icon": null,
            "iconUrl": "imagens/icons8-poder-bi-2021-48.png",
            "certificates": [
                {
                    "courseName": "Excel Básico",
                    "institution": "ProWay",
                    "filePath": "certificados/Power Bi/excel basico.pdf"
                },
                {
                    "courseName": "Excel Intermediário",
                    "institution": "ProWay",
                    "filePath": "certificados/Power Bi/excel intermediario.pdf"
                },
                {
                    "courseName": "Inteligência de Mercado",
                    "institution": "Escola DNC",
                    "filePath": "certificados/Power Bi/Inteligência de Mercado.pdf"
                },
                {
                    "courseName": "Projeto: dashboard para controle de reclamações (CSI Filtros e Nãotecidos)",
                    "institution": "Escola DNC",
                    "filePath": "certificados/Power Bi/Projeto de reclamcao.pdf"
                },
                {
                    "courseName": "Teste de Excel",
                    "institution": "NerdIn",
                    "filePath": "certificados/Power Bi/teste de excel.pdf"
                },
                {
                    "courseName": "Análise de Dados com Excel e Power BI",
                    "institution": "Escola DNC",
                    "filePath": "certificados/Power Bi/Análise de Dados com  Excel e Power BI.pdf"
                }
            ]
        },
        "data_science": {
            "title": "Ciência de Dados",
            "description": "Certificados relacionados à ciência de dados, machine learning e análise estatística",
            "icon": null,
            "iconUrl": "./imagens/ciencia-de-dados.png",
            "certificates": [
                {
                    "courseName": "Análise de Dados",
                    "institution": "Escola DNC",
                    "filePath": "certificados/Data science/Análise de Dados.pdf"
                },
                {
                    "courseName": "Projeto: machine learning para previsão de lucros (CBS Dance Factory)",
                    "institution": "Escola DNC",
                    "filePath": "certificados/Data science/CBS dance Factory.pdf"
                },
                {
                    "courseName": "Formação Completa em Estatística",
                    "institution": "Comunidade EstaTIdados",
                    "filePath": "certificados/Data science/Certificado de Conclusão do Curso Formação Completa em Estatística.pdf"
                },
                {
                    "courseName": "Ciência de Dados",
                    "institution": "Escola DNC",
                    "filePath": "certificados/Data science/Ciência de Dados.pdf"
                },
                {
                    "courseName": "Classificação em Machine Learning",
                    "institution": "Escola DNC",
                    "filePath": "certificados/Data science/Classifcação em Machine Learning.pdf"
                },
                {
                    "courseName": "Clusterização em Machine Learning",
                    "institution": "Escola DNC",
                    "filePath": "certificados/Data science/Clusterização em  Machine Learning.pdf"
                },
                {
                    "courseName": "Data Science Full Stack",
                    "institution": "Escola DNC",
                    "filePath": "certificados/Data science/Data Science Full Stack.pdf"
                },
                {
                    "courseName": "Formação Complementar em Ciências de Dados",
                    "institution": "Comunidade EstaTIdados",
                    "filePath": "certificados/Data science/Formação Complementar em DS estatidados.pdf"
                },
                {
                    "courseName": "Introdução a Modelo de Regressão Linear",
                    "institution": "Escola DNC",
                    "filePath": "certificados/Data science/Introdução a Modelo de  Regressão Linear.pdf"
                }
            ]
        },
        // SE QUISER CRIAR OUTRAS CATEGORIAS É POSSÍVEL
        "outra_categoria": {
            "title": "Formação Complementar",
            "description": "Computação em nuvem, inteligência artificial, algoritmos e outros cursos",
            // SE A CATEGORIA TIVER ICONE NO FONTAWESOME É POSSÍVEL USAR O FONTAWESOME COMO ABAIXO
            "icon": "fas fa-certificate",
            // SE A CATEGORIA NÃO TIVER ICONE NO FONTAWESOME É POSSÍVEL USAR UMA IMAGEM DA RAIZ DO PROJEO, OLHE COMO EXEMPLO A CATEGORIA PYTHON
            "iconUrl": null,
            "certificates": [
                {
                    "courseName": "Fundamentos Matemáticos",
                    "institution": "Ada Tech",
                    "filePath": "certificados/Outras categorias/ada tec fundamentos da matematica.pdf"
                },
                {
                    "courseName": "Trilha Digital Coders 24: Data Science",
                    "institution": "Ada Tech",
                    "filePath": "certificados/Outras categorias/Certificado - Trilha Digital _ Coders 24 _ Data Science (1).pdf"
                },
                {
                    "courseName": "História da Ciência da Computação",
                    "institution": "Ada Tech",
                    "filePath": "certificados/Outras categorias/certificado ada tec.pdf"
                },
                {
                    "courseName": "Trilha fluêncIA: Inteligência Artificial",
                    "institution": "Microsoft, IYF e ProWay",
                    "filePath": "certificados/Outras categorias/certificado de IA da proway.pdf"
                },
                {
                    "courseName": "Introdução à Lógica de Programação",
                    "institution": "ProWay",
                    "filePath": "certificados/Outras categorias/Certificado ILP.pdf"
                },
                {
                    "courseName": "Lógica de Programação e Algoritmos I",
                    "institution": "ProWay",
                    "filePath": "certificados/Outras categorias/Certificado LA1.pdf"
                },
                {
                    "courseName": "Lógica de Programação e Algoritmos II",
                    "institution": "ProWay",
                    "filePath": "certificados/Outras categorias/Certificado LA2.pdf"
                },
                {
                    "courseName": "Entendimento de Mercado",
                    "institution": "Ada Tech",
                    "filePath": "certificados/Outras categorias/entendimento do mercado.pdf"
                },
                {
                    "courseName": "Algoritmo (40 horas)",
                    "institution": "Curso em Vídeo",
                    "filePath": "certificados/Outras categorias/LUCAS-RIBEIRO-NEPOMUCENO-DE-ALMEIDA-Algoritmo-40-Horas-Certificado-Curso-em-Video.pdf"
                },
                {
                    "courseName": "ChatGPT4 MasterClass",
                    "institution": "Udemy",
                    "filePath": "certificados/Outras categorias/UC-03b79d3b-67ad-44d1-812f-ec29ac884638 CHATTGPT4.pdf"
                },
                {
                    "courseName": "AWS Academy Cloud Foundations",
                    "institution": "AWS Academy",
                    "filePath": "certificados/Outras categorias/AWS_Academy_Graduate___AWS_Academy_Cloud_Foundations_Badge20250515-27-coe5gz.pdf"
                }
            ]

        }
    }
};

burger.addEventListener('click', () => {
    // Toggle Navigation
    nav.classList.toggle('active');
    burger.classList.toggle('active');

    // Animate Links
    navLinks.forEach((link, index) => {
        if (link.style.animation) {
            link.style.animation = '';
        } else {
            link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
        }
    });
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !burger.contains(e.target)) {
        nav.classList.remove('active');
        burger.classList.remove('toggle');
    }
});

// Scroll Animation for Elements
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'all 0.5s ease-out';
    observer.observe(section);
});

// Form Submission
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // Add your form submission logic here
        alert('Mensagem enviada com sucesso!');
        contactForm.reset();
    });
}

// Close modal with Escape key (certificates modal)
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && certificatesModal.classList.contains('active')) {
        certificatesModal.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Typing animation (character by character)
function initTypingAnimation() {
    const typingEl = document.querySelector('.typing-text');
    if (!typingEl) return;

    const texts = JSON.parse(typingEl.getAttribute('data-texts'));
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentText = texts[textIndex];

        if (isDeleting) {
            typingEl.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingEl.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        let delay = isDeleting ? 55 : 100;

        if (!isDeleting && charIndex === currentText.length) {
            delay = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            delay = 400;
        }

        setTimeout(type, delay);
    }

    type();
}

// Scroll progress bar
function initScrollProgress() {
    const bar = document.getElementById('scroll-progress');
    if (!bar) return;
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = (scrollTop / docHeight * 100) + '%';
    });
}

// Navbar: glassmorphism ao rolar + link ativo
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const sections = document.querySelectorAll('section[id]');
    const navAnchors = document.querySelectorAll('.nav-links li a');

    // Efeito glassmorphism ao rolar
    window.addEventListener('scroll', () => {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Atualizar link ativo conforme seção visível
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navAnchors.forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href') === `#${current}`) {
                a.classList.add('active');
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initTypingAnimation();
    initScrollProgress();
    initNavbar();
    initHeroNetwork();
    initHeroCounters();
    initTimelineToggle();
});

// Certificates Modal
const certificatesModal = document.getElementById('certificates-modal');
const certificatesCloseBtn = certificatesModal.querySelector('.close-modal');

// Load certificates data
function loadCertificatesData() {
    displayCertificadosDestaque();
    displayCertificateCards();
}

function showCertificatesList(category) {
    displayCertificates(category);
    certificatesModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Certificados em destaque (os demais ficam recolhidos por categoria)
const certificadosDestaque = [
    { nome: "Data Science Full Stack", origem: "Escola DNC", arquivo: "certificados/Data science/Data Science Full Stack.pdf" },
    { nome: "Modelo de previsão de faturamento", origem: "Projeto com a Solução Casting · Escola DNC · 210h", arquivo: "certificados/Python/Projeto de Criação de modelo de previsao de faturamento.pdf" },
    { nome: "Dashboard para controle de reclamações", origem: "Projeto com a CSI Filtros e Nãotecidos · Escola DNC", arquivo: "certificados/Power Bi/Projeto de reclamcao.pdf" },
    { nome: "AWS Academy Cloud Foundations", origem: "AWS Academy · 20h", arquivo: "certificados/Outras categorias/AWS_Academy_Graduate___AWS_Academy_Cloud_Foundations_Badge20250515-27-coe5gz.pdf" },
    { nome: "Trilha fluêncIA: Inteligência Artificial", origem: "Microsoft, IYF e ProWay", arquivo: "certificados/Outras categorias/certificado de IA da proway.pdf" }
];

function displayCertificadosDestaque() {
    document.getElementById('certificados-destaque').innerHTML = certificadosDestaque.map(c => `
        <div class="certificado-destaque">
            <div class="certificate-info">
                <h3>${c.nome}</h3>
                <p>${c.origem}</p>
            </div>
            <button class="certificate-link" onclick="viewCertificate('${c.arquivo}')">Ver certificado</button>
        </div>`).join('');
}

function displayCertificateCards() {
    const grid = document.getElementById('certificates-grid');
    grid.innerHTML = '';

    Object.entries(certificatesData.categories).forEach(([category, data]) => {
        const card = document.createElement('div');
        card.className = 'certificate-card';
        card.innerHTML = `
            <div class="certificate-icon">
                ${data.iconUrl ? 
                    `<img src="${data.iconUrl}" alt="${data.title} Icon" class="certificate-logo">` : 
                    `<i class="${data.icon}"></i>`
                }
            </div>
            <h3>${data.title}</h3>
            <p>${data.description}</p>
            <button class="certificate-link" onclick="showCertificatesList('${category}')">Exibir Certificados</button>
        `;
        grid.appendChild(card);
    });
}

function displayCertificates(category) {
    const container = certificatesModal.querySelector('.certificates-list-container');
    container.innerHTML = '';

    const categoryData = certificatesData.categories[category];
    
    const categoryHeader = document.createElement('div');
    categoryHeader.className = 'category-header';
    categoryHeader.innerHTML = `
        <div class="category-icon">
            ${categoryData.iconUrl ? 
                `<img src="${categoryData.iconUrl}" alt="${categoryData.title} Icon" class="certificate-logo">` : 
                `<i class="${categoryData.icon}"></i>`
            }
        </div>
        <h3>${categoryData.title}</h3>
    `;
    container.appendChild(categoryHeader);

    // Add certificates list
    categoryData.certificates.forEach(cert => {
        const certificateItem = document.createElement('div');
        certificateItem.className = 'certificate-item';
        certificateItem.innerHTML = `
            <div class="certificate-info">
                <h3>${cert.courseName}</h3>
                <p>Instituição: ${cert.institution}</p>
            </div>
            <button class="view-certificate-btn" onclick="viewCertificate('${cert.filePath}')">Ver Certificado</button>
        `;
        container.appendChild(certificateItem);
    });
}

certificatesCloseBtn.addEventListener('click', () => {
    certificatesModal.classList.remove('active');
    document.body.style.overflow = '';
});

certificatesModal.addEventListener('click', (e) => {
    if (e.target === certificatesModal) {
        certificatesModal.classList.remove('active');
        document.body.style.overflow = '';
    }
});


// Function to view certificate
function viewCertificate(certificatePath) {
    // Create a new window to display the certificate
    const certificateWindow = window.open('', '_blank');
    certificateWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Visualizar Certificado</title>
            <style>
                body {
                    margin: 0;
                    padding: 0;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    min-height: 100vh;
                    background: #f8f9fa;
                }
                .certificate-container {
                    width: 100%;
                    height: 100vh;
                }
                .certificate-container iframe {
                    width: 100%;
                    height: 100%;
                    border: none;
                }
            </style>
        </head>
        <body>
            <div class="certificate-container">
                <iframe src="${certificatePath}"></iframe>
            </div>
        </body>
        </html>
    `);
    certificateWindow.document.close();
}

// Load certificates when the page loads
document.addEventListener('DOMContentLoaded', () => {
    loadCertificatesData();
}); 

// Rede de dados animada no hero: pontos que se movem e se ligam quando proximos
function initHeroNetwork() {
    const canvas = document.getElementById('hero-network');
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    const hero = canvas.parentElement;
    let pontos = [];
    let raf = null;
    let visivel = true;

    function dimensionar() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = hero.offsetWidth;
        const h = hero.offsetHeight;
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        canvas.style.width = w + 'px';
        canvas.style.height = h + 'px';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        // densidade proporcional a area, com teto para nao pesar em telas grandes
        const total = Math.min(Math.round((w * h) / 17000), 90);
        pontos = Array.from({ length: total }, () => ({
            x: Math.random() * w,
            y: Math.random() * h,
            vx: (Math.random() - 0.5) * 0.32,
            vy: (Math.random() - 0.5) * 0.32,
            r: Math.random() * 1.8 + 1.1
        }));
    }

    function desenhar() {
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        ctx.clearRect(0, 0, w, h);

        for (const p of pontos) {
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0 || p.x > w) p.vx *= -1;
            if (p.y < 0 || p.y > h) p.vy *= -1;
        }

        // ligacoes entre pontos proximos
        for (let i = 0; i < pontos.length; i++) {
            for (let j = i + 1; j < pontos.length; j++) {
                const dx = pontos[i].x - pontos[j].x;
                const dy = pontos[i].y - pontos[j].y;
                const dist = Math.hypot(dx, dy);
                if (dist < 135) {
                    ctx.strokeStyle = `rgba(34, 197, 94, ${0.22 * (1 - dist / 135)})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(pontos[i].x, pontos[i].y);
                    ctx.lineTo(pontos[j].x, pontos[j].y);
                    ctx.stroke();
                }
            }
        }

        for (const p of pontos) {
            ctx.fillStyle = 'rgba(74, 222, 128, 0.62)';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
        }

        raf = requestAnimationFrame(desenhar);
    }

    dimensionar();
    desenhar();

    let t = null;
    window.addEventListener('resize', () => {
        clearTimeout(t);
        t = setTimeout(dimensionar, 200);
    });

    // para de animar quando o hero sai da tela, para nao gastar CPU a toa
    new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting && !visivel) {
                visivel = true;
                desenhar();
            } else if (!e.isIntersecting && visivel) {
                visivel = false;
                cancelAnimationFrame(raf);
            }
        });
    }, { threshold: 0 }).observe(hero);
}

// Numeros do hero subindo de 0 ate o valor final
function initHeroCounters() {
    const nums = document.querySelectorAll('.hero-stat-num');
    if (!nums.length) return;

    const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    nums.forEach(el => {
        const alvo = parseInt(el.dataset.count, 10) || 0;
        const sufixo = el.dataset.suffix || '';

        if (reduzir) {
            el.textContent = alvo + sufixo;
            return;
        }

        const duracao = 1400;
        const inicio = performance.now() + 600;   // espera a entrada do bloco terminar

        function passo(agora) {
            if (agora < inicio) {
                requestAnimationFrame(passo);
                return;
            }
            const p = Math.min((agora - inicio) / duracao, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(alvo * eased) + sufixo;
            if (p < 1) requestAnimationFrame(passo);
        }
        requestAnimationFrame(passo);
    });
}


// Abre e fecha a trajetoria, revelando os itens em cascata na abertura
function initTimelineToggle() {
    const botao  = document.getElementById('timeline-toggle');
    const painel = document.getElementById('timeline-panel');
    if (!botao || !painel) return;

    const itens  = painel.querySelectorAll('.timeline-item');
    const titulo = botao.querySelector('.timeline-toggle-title');
    const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    botao.addEventListener('click', () => {
        const abrindo = !painel.classList.contains('is-open');
        painel.classList.toggle('is-open', abrindo);
        botao.setAttribute('aria-expanded', String(abrindo));
        if (titulo) {
            titulo.textContent = abrindo
                ? 'Ocultar minha trajetória'
                : 'Ver minha trajetória completa';
        }

        if (abrindo) {
            itens.forEach((item, i) => {
                setTimeout(() => item.classList.add('is-visible'), reduzir ? 0 : 120 + i * 75);
            });
        } else {
            itens.forEach(item => item.classList.remove('is-visible'));
            // devolve a pessoa ao botao, que pode ter saido da tela ao recolher
            botao.scrollIntoView({ behavior: reduzir ? 'auto' : 'smooth', block: 'center' });
        }
    });
}

// ===== Galeria dos projetos: miniatura abre a imagem ampliada =====
{
    const caixa = document.createElement('div');
    caixa.className = 'lightbox';
    caixa.setAttribute('role', 'dialog');
    caixa.setAttribute('aria-modal', 'true');
    caixa.innerHTML = `
        <button type="button" class="lightbox-fechar" aria-label="Fechar">✕</button>
        <button type="button" class="lightbox-anterior" aria-label="Imagem anterior">‹</button>
        <img alt="">
        <p></p>
        <button type="button" class="lightbox-proxima" aria-label="Próxima imagem">›</button>`;
    document.body.appendChild(caixa);

    const img = caixa.querySelector('img');
    const legenda = caixa.querySelector('p');
    let lista = [];
    let atual = 0;
    let origem = null;

    const mostrar = i => {
        atual = (i + lista.length) % lista.length;
        img.src = lista[atual].dataset.src;
        img.alt = legenda.textContent = lista[atual].dataset.legenda;
        const varias = lista.length > 1;
        caixa.querySelector('.lightbox-anterior').hidden = !varias;
        caixa.querySelector('.lightbox-proxima').hidden = !varias;
    };

    const fechar = () => {
        caixa.classList.remove('aberto');
        document.body.style.overflow = '';
        if (origem) origem.focus();
    };

    document.querySelectorAll('.project-galeria button').forEach(botao => {
        botao.addEventListener('click', e => {
            e.stopPropagation(); // não dispara o link do card
            lista = [...botao.parentElement.querySelectorAll('button')];
            origem = botao;
            mostrar(lista.indexOf(botao));
            caixa.classList.add('aberto');
            document.body.style.overflow = 'hidden';
            caixa.querySelector('.lightbox-fechar').focus();
        });
    });

    caixa.querySelector('.lightbox-fechar').addEventListener('click', fechar);
    caixa.querySelector('.lightbox-anterior').addEventListener('click', () => mostrar(atual - 1));
    caixa.querySelector('.lightbox-proxima').addEventListener('click', () => mostrar(atual + 1));
    caixa.addEventListener('click', e => { if (e.target === caixa) fechar(); });
    document.addEventListener('keydown', e => {
        if (!caixa.classList.contains('aberto')) return;
        if (e.key === 'Escape') fechar();
        if (e.key === 'ArrowLeft') mostrar(atual - 1);
        if (e.key === 'ArrowRight') mostrar(atual + 1);
    });
}
