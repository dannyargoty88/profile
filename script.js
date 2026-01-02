// ===== Navegación Responsive =====
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle menu
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Cerrar menu al hacer click en un link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ===== Scroll Smooth Automático =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ===== Efecto de Aparición al Scroll =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar elementos
document.querySelectorAll('.project-card, .experience-item, .skill-category, .stat').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===== Contador Animado =====
const animateCounters = () => {
    const stats = document.querySelectorAll('.stat h3');
    
    const runCounter = (element) => {
        const finalValue = parseInt(element.innerText);
        const increment = finalValue / 50;
        let currentValue = 0;

        const timer = setInterval(() => {
            currentValue += increment;
            if (currentValue >= finalValue) {
                element.innerText = finalValue + (element.innerText.includes('+') ? '+' : element.innerText.includes('%') ? '%' : '');
                clearInterval(timer);
            } else {
                element.innerText = Math.floor(currentValue) + (element.innerText.includes('+') ? '+' : element.innerText.includes('%') ? '%' : '');
            }
        }, 30);
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const h3 = entry.target.querySelector('h3');
                if (h3 && !h3.hasAttribute('data-animated')) {
                    h3.setAttribute('data-animated', 'true');
                    runCounter(h3);
                    statsObserver.unobserve(entry.target);
                }
            }
        });
    });

    document.querySelectorAll('.stat').forEach(stat => {
        statsObserver.observe(stat);
    });
};

animateCounters();

// ===== Cambio de Color de Navegación al Scroll =====
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.07)';
    }
});

// ===== Función de Notificación =====
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 9999;
        animation: slideIn 0.3s ease;
        font-weight: 600;
        max-width: 400px;
    `;
    notification.innerText = message;
    document.body.appendChild(notification);

    // Auto remover notificación
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// ===== Animaciones CSS Inyectadas =====
const style = document.createElement('style');
style.innerHTML = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== Actualizar Año en el Footer =====
const currentYear = new Date().getFullYear();
const yearElement = document.getElementById('year');
if (yearElement) {
    yearElement.innerText = currentYear;
}

// ===== Activo en la Navegación =====
window.addEventListener('scroll', () => {
    let current = '';
    
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.style.color = '#3b82f6';
        } else {
            link.style.color = '#e2e8f0';
        }
    });
});

// ===== Efecto Parallax (Opcional) =====
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.backgroundPosition = `center ${window.scrollY * 0.5}px`;
    }
});

// ===== Cargar Animación Inicial =====
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    
    // Animar elementos del hero
    const heroText = document.querySelector('.hero-text');
    if (heroText) {
        heroText.style.animation = 'fadeInUp 0.8s ease';
    }
    
    const heroImage = document.querySelector('.hero-image');
    if (heroImage) {
        heroImage.style.animation = 'fadeInDown 0.8s ease 0.2s backwards';
    }
});

// ===== Agregar Animaciones de Carga =====
const loadStyle = document.createElement('style');
loadStyle.innerHTML = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes fadeInDown {
        from {
            opacity: 0;
            transform: translateY(-30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    body {
        opacity: 0;
    }
`;
document.head.appendChild(loadStyle);

// ===== Toggle Menú Hamburguesa Mejorado =====
if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
    });
}

// Cerrar menú al hacer scroll
window.addEventListener('scroll', () => {
    if (navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// ===== Animación de Barras de Progreso ===== 
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const width = progressBar.getAttribute('data-width');
                setTimeout(() => {
                    progressBar.style.width = width + '%';
                }, 200);
                progressObserver.unobserve(progressBar);
            }
        });
    }, { threshold: 0.5 });
    
    progressBars.forEach(bar => {
        progressObserver.observe(bar);
    });
}

// Inicializar animaciones de barras de progreso
document.addEventListener('DOMContentLoaded', () => {
    animateProgressBars();
});

// ===== Sistema de Partículas Interactivas =====
function createParticles() {
    const particlesContainer = document.querySelector('.particles');
    if (!particlesContainer) return;
    
    // Crear partículas
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Posición aleatoria
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 4 + 's';
            particle.style.animationDuration = (Math.random() * 3 + 2) + 's';
            
            particlesContainer.appendChild(particle);
            
            // Remover partícula después de la animación
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 4000);
        }, i * 300);
    }
}

// ===== Efectos de Tecnologías Flotantes =====
document.addEventListener('DOMContentLoaded', () => {
    // Crear partículas periódicamente
    createParticles();
    setInterval(createParticles, 6000);
    
    // Efectos hover para tecnologías
    const techItems = document.querySelectorAll('.tech-item');
    techItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.animationPlayState = 'paused';
            createHoverParticles(item);
        });
        
        item.addEventListener('mouseleave', () => {
            item.style.animationPlayState = 'running';
        });
        
        // Efecto click
        item.addEventListener('click', () => {
            const techName = item.getAttribute('data-tech');
            showTechInfo(techName);
        });
    });
});

// Crear partículas al hacer hover sobre tecnologías
function createHoverParticles(element) {
    const rect = element.getBoundingClientRect();
    const container = document.querySelector('.floating-tech-container');
    
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: #10b981;
                border-radius: 50%;
                pointer-events: none;
                animation: particleFloat 1.5s ease-out forwards;
                left: 50%;
                top: 50%;
                transform: translate(-50%, -50%);
            `;
            
            container.appendChild(particle);
            
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 1500);
        }, i * 100);
    }
}

// Mostrar información de tecnología
function showTechInfo(techName) {
    const techInfo = {
        'Golang': '🚀 Go - Lenguaje moderno para backend de alto rendimiento',
        'JavaScript': '⚡ JavaScript - Lenguaje versátil para frontend y backend',
        'React': '⚛️ React - Biblioteca para interfaces de usuario dinámicas',
        'Node.js': '🟢 Node.js - Entorno de ejecución JavaScript del lado servidor',
        'PHP': '🐘 PHP - Lenguaje robusto para desarrollo web empresarial',
        'Docker': '🐳 Docker - Contenedorización y despliegue de aplicaciones',
        'PostgreSQL': '🐘 PostgreSQL - Base de datos relacional avanzada',
        'Git': '📚 Git - Control de versiones distribuido'
    };
    
    const info = techInfo[techName] || '🔧 Tecnología especializada';
    
    // Crear tooltip temporal
    const tooltip = document.createElement('div');
    tooltip.innerHTML = info;
    tooltip.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #1f2937, #374151);
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        font-size: 14px;
        max-width: 300px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 1000;
        animation: slideInRight 0.3s ease;
        border-left: 4px solid #10b981;
    `;
    
    // Agregar animación CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(tooltip);
    
    setTimeout(() => {
        tooltip.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (tooltip.parentNode) {
                tooltip.parentNode.removeChild(tooltip);
            }
            document.head.removeChild(style);
        }, 300);
    }, 3000);
}

// ===== Sistema de Traducción ===== 
const translations = {
    es: {
        nav: {
            home: "Inicio",
            about: "Sobre mí",
            experience: "Experiencia",
            education: "Educación",
            skills: "Habilidades",
            contact: "Contacto"
        },
        hero: {
            subtitle: "Ingeniero de Sistemas | Desarrollador Full Stack",
            description: "Especialista en desarrollo web con más de 10 años de experiencia. Creo soluciones tecnológicas innovadoras y escalables.",
            contact: "Contáctame",
            downloadCV: "Descargar CV"
        },
        about: {
            title: "Sobre mí",
            paragraph1: "Soy un Ingeniero de Sistemas apasionado por la tecnología con más de 10 años de experiencia en el análisis, diseño e implementación de soluciones tecnológicas en el contexto empresarial. Me destaco por mi enfoque proactivo, capacidad de adaptación, orientación a resultados y compromiso con la mejora continua de sistemas críticos.",
            paragraph2: "Me caracterizo por mi visión prospectiva, capacidad de adaptación, orientación a resultados y compromiso con la mejor ejecución, considerando siempre el impacto técnico como en gestión de proyectos y liderazgo de equipos.",
            stats: {
                experience: "Años de Experiencia",
                projects: "Proyectos Completados",
                satisfaction: "Satisfacción del Cliente"
            }
        },
        experience: {
            title: "Experiencia Profesional",
            job1: {
                title: "Processoft, Desarrollador Full Stack",
                dateStart: "Julio 2022",
                dateCurrent: "Actualmente",
                description: "Desarrollo e implementación de soluciones tecnológicas en el software financiero SIFIV2.0. Optimización de procesos internos para la gestión de créditos, logrando mayor eficiencia y escalabilidad del sistema con arquitectura de microservicios.",
                achievementsTitle: "Logros principales:",
                achievement1: "Implementación de microservicios con Golang para mejorar escalabilidad",
                achievement2: "Optimización de consultas de base de datos reduciendo tiempo de respuesta",
                achievement3: "Desarrollo de APIs REST robustas para integración de sistemas",
                achievement4: "Implementación de contenedores Docker para despliegues eficientes"
            },
            job2: {
                title: "Creaciones e Innovaciones, Desarrollador Freelance",
                dateStart: "Septiembre 2022",
                dateEnd: "Febrero 2025",
                description: "Diseño y mejora de aplicaciones web bajo un modelo de trabajo autónomo. Implementación de nuevas funcionalidades alineadas con objetivos del negocio y corrección de errores críticos, logrando mayor estabilidad en producción.",
                achievementsTitle: "Proyectos destacados:",
                achievement1: "Desarrollo de sistemas web empresariales con alta disponibilidad",
                achievement2: "Implementación de nuevas funcionalidades según necesidades del negocio",
                achievement3: "Corrección de errores críticos mejorando estabilidad del sistema",
                achievement4: "Optimización de rendimiento en aplicaciones en producción"
            },
            job3: {
                title: "Nexura, Director de Proyectos - Líder GIS",
                dateStart: "Mayo 2022",
                dateEnd: "Julio 2022",
                description: "Implementación de mejoras y automatización de procesos internos. Introducción de prácticas DevOps con Azure, optimizando despliegues y monitoreo de sistemas de información geográfica.",
                achievementsTitle: "Responsabilidades clave:",
                achievement1: "Automatización de procesos internos mejorando eficiencia operativa",
                achievement2: "Implementación de prácticas DevOps con Microsoft Azure",
                achievement3: "Optimización de despliegues y sistemas de monitoreo",
                achievement4: "Liderazgo técnico en proyectos de geolocalización"
            },
            job4: {
                title: "Colombia Software, Líder de Proyecto",
                dateStart: "Marzo 2022",
                dateEnd: "Mayo 2022",
                description: "Definición de la estrategia de modernización del software logístico SILOGTRAN, incorporando tecnologías innovadoras y mejores prácticas de desarrollo para mejorar la eficiencia del sistema.",
                achievementsTitle: "Logros principales:",
                achievement1: "Modernización completa del sistema logístico SILOGTRAN",
                achievement2: "Incorporación de tecnologías innovadoras y stack moderno",
                achievement3: "Implementación de mejores prácticas de desarrollo",
                achievement4: "Definición de arquitectura escalable para el sistema"
            },
            job5: {
                title: "Colombia Software, Líder de Desarrollo",
                dateStart: "Septiembre 2019",
                dateEnd: "Marzo 2022",
                description: "Coordinación de equipos de desarrollo, asegurando la entrega de proyectos en los plazos establecidos. Supervisión técnica y acompañamiento en la adopción de nuevas tecnologías.",
                achievementsTitle: "Responsabilidades clave:",
                achievement1: "Coordinación y liderazgo de equipos multidisciplinarios",
                achievement2: "Garantía de cumplimiento de plazos y calidad en entregas",
                achievement3: "Supervisión técnica y mentoring del equipo",
                achievement4: "Adopción e implementación de nuevas tecnologías"
            },
            job6: {
                title: "Colombia Software, Gestor de Desarrollo",
                dateStart: "Octubre 2011",
                dateEnd: "Agosto 2019",
                description: "Análisis, diseño y desarrollo de software empresarial. Cumplimiento de plazos de entrega con foco en la calidad y satisfacción del cliente, desarrollando soluciones robustas y escalables.",
                achievementsTitle: "Logros principales:",
                achievement1: "Desarrollo de múltiples sistemas empresariales de alta calidad",
                achievement2: "Cumplimiento consistente de plazos de entrega",
                achievement3: "Implementación de APIs REST y SOAP para integraciones",
                achievement4: "Enfoque en satisfacción del cliente y calidad del producto"
            }
        },
        education: {
            title: "Formación Académica",
            degree1: {
                title: "Ingeniería de Sistemas",
                institution: "I.U CESMAG",
                period: "2015 - 2020",
                description: "Formación integral en desarrollo de software, arquitectura de sistemas, bases de datos, redes y gestión de proyectos tecnológicos.",
                skill1: "Ingeniería de Software",
                skill2: "Arquitectura de Sistemas",
                skill3: "Bases de Datos"
            },
            course1: {
                title: "Desarrollo Web Moderno",
                institution: "Fedesoft - Talento 4.0",
                period: "2021 - 2022",
                description: "Especialización en desarrollo de aplicaciones web modernas con NodeJs y tecnologías de vanguardia."
            },
            course2: {
                title: "Desarrollo Móvil Android",
                institution: "Valkel & Johnson",
                period: "2020 - 2021",
                description: "Formación especializada en desarrollo de aplicaciones móviles nativas para la plataforma Android."
            },
            course3: {
                title: "Metodologías Ágiles",
                institution: "Scrum Agile Institute",
                period: "2021 - 2022",
                description: "Certificación como Scrum Developer con enfoque en metodologías ágiles y gestión de proyectos de software."
            },
            course4: {
                title: "Arquitectura Cloud",
                institution: "BDG Institute",
                period: "2022 - 2023",
                description: "Especialización en arquitectura de software en la nube y servicios distribuidos modernos.",
                skill1: "Cloud Computing",
                skill2: "Microservicios"
            },
            course5: {
                title: "Tecnologías Web",
                period: "2020 - 2021",
                description: "Cursos especializados en programación web, bases de datos y servicio al cliente para desarrollo integral.",
                skill3: "Customer Service"
            }
        },
        skills: {
            title: "Stack Tecnológico",
            backend: "Backend",
            frontend: "Frontend",
            database: "Bases de Datos",
            devops: "DevOps & Cloud"
        },
        contact: {
            title: "Contacto",
            email: "Email",
            phone: "Teléfono",
            location: "Ubicación",
            address: "Valle del Cauca, Colombia"
        }
    },
    en: {
        nav: {
            home: "Home",
            about: "About",
            experience: "Experience",
            education: "Education",
            skills: "Skills",
            contact: "Contact"
        },
        hero: {
            subtitle: "Systems Engineer | Full Stack Developer",
            description: "Web development specialist with over 10 years of experience. I create innovative and scalable technological solutions.",
            contact: "Contact Me",
            downloadCV: "Download CV"
        },
        about: {
            title: "About Me",
            paragraph1: "I am a Systems Engineer passionate about technology with over 10 years of experience in the analysis, design and implementation of technological solutions in the business context. I stand out for my proactive approach, adaptability, results orientation and commitment to continuous improvement of critical systems.",
            paragraph2: "I am characterized by my prospective vision, adaptability, results orientation and commitment to the best execution, always considering the technical impact as well as in project management and team leadership.",
            stats: {
                experience: "Years of Experience",
                projects: "Completed Projects",
                satisfaction: "Client Satisfaction"
            }
        },
        experience: {
            title: "Professional Experience",
            job1: {
                title: "Processoft, Full Stack Developer",
                dateStart: "July 2022",
                dateCurrent: "Currently",
                description: "Development and implementation of technological solutions in the SIFIV2.0 financial software. Optimization of internal processes for credit management, achieving greater efficiency and scalability of the system with microservices architecture.",
                achievementsTitle: "Main achievements:",
                achievement1: "Implementation of microservices with Golang to improve scalability",
                achievement2: "Database query optimization reducing response time",
                achievement3: "Development of robust REST APIs for system integration",
                achievement4: "Implementation of Docker containers for efficient deployments"
            },
            job2: {
                title: "Creaciones e Innovaciones, Freelance Developer",
                dateStart: "September 2022",
                dateEnd: "February 2025",
                description: "Design and improvement of web applications under an autonomous work model. Implementation of new functionalities aligned with business objectives and correction of critical errors, achieving greater stability in production.",
                achievementsTitle: "Featured projects:",
                achievement1: "Development of high-availability enterprise web systems",
                achievement2: "Implementation of new functionalities according to business needs",
                achievement3: "Critical error correction improving system stability",
                achievement4: "Performance optimization in production applications"
            },
            job3: {
                title: "Nexura, Project Director - GIS Leader",
                dateStart: "May 2022",
                dateEnd: "July 2022",
                description: "Implementation of improvements and automation of internal processes. Introduction of DevOps practices with Azure, optimizing deployments and monitoring of geographic information systems.",
                achievementsTitle: "Key responsibilities:",
                achievement1: "Automation of internal processes improving operational efficiency",
                achievement2: "Implementation of DevOps practices with Microsoft Azure",
                achievement3: "Optimization of deployments and monitoring systems",
                achievement4: "Technical leadership in geolocation projects"
            },
            job4: {
                title: "Colombia Software, Project Leader",
                dateStart: "March 2022",
                dateEnd: "May 2022",
                description: "Definition of the modernization strategy for the SILOGTRAN logistics software, incorporating innovative technologies and development best practices to improve system efficiency.",
                achievementsTitle: "Main achievements:",
                achievement1: "Complete modernization of SILOGTRAN logistics system",
                achievement2: "Incorporation of innovative technologies and modern stack",
                achievement3: "Implementation of development best practices",
                achievement4: "Definition of scalable architecture for the system"
            },
            job5: {
                title: "Colombia Software, Development Leader",
                dateStart: "September 2019",
                dateEnd: "March 2022",
                description: "Coordination of development teams, ensuring project delivery within established deadlines. Technical supervision and support in the adoption of new technologies.",
                achievementsTitle: "Key responsibilities:",
                achievement1: "Coordination and leadership of multidisciplinary teams",
                achievement2: "Guarantee of meeting deadlines and quality in deliveries",
                achievement3: "Technical supervision and team mentoring",
                achievement4: "Adoption and implementation of new technologies"
            },
            job6: {
                title: "Colombia Software, Development Manager",
                dateStart: "October 2011",
                dateEnd: "August 2019",
                description: "Analysis, design and development of enterprise software. Meeting delivery deadlines with a focus on quality and customer satisfaction, developing robust and scalable solutions.",
                achievementsTitle: "Main achievements:",
                achievement1: "Development of multiple high-quality enterprise systems",
                achievement2: "Consistent compliance with delivery deadlines",
                achievement3: "Implementation of REST and SOAP APIs for integrations",
                achievement4: "Focus on customer satisfaction and product quality"
            }
        },
        education: {
            title: "Academic Background",
            degree1: {
                title: "Systems Engineering",
                institution: "I.U CESMAG",
                period: "2015 - 2020",
                description: "Comprehensive training in software development, systems architecture, databases, networks and technological project management.",
                skill1: "Software Engineering",
                skill2: "Systems Architecture",
                skill3: "Databases"
            },
            course1: {
                title: "Modern Web Development",
                institution: "Fedesoft - Talento 4.0",
                period: "2021 - 2022",
                description: "Specialization in modern web application development with NodeJs and cutting-edge technologies."
            },
            course2: {
                title: "Android Mobile Development",
                institution: "Valkel & Johnson",
                period: "2020 - 2021",
                description: "Specialized training in native mobile application development for the Android platform."
            },
            course3: {
                title: "Agile Methodologies",
                institution: "Scrum Agile Institute",
                period: "2021 - 2022",
                description: "Certification as Scrum Developer with focus on agile methodologies and software project management."
            },
            course4: {
                title: "Cloud Architecture",
                institution: "BDG Institute",
                period: "2022 - 2023",
                description: "Specialization in cloud software architecture and modern distributed services.",
                skill1: "Cloud Computing",
                skill2: "Microservices"
            },
            course5: {
                title: "Web Technologies",
                period: "2020 - 2021",
                description: "Specialized courses in web programming, databases and customer service for integral development.",
                skill3: "Customer Service"
            }
        },
        skills: {
            title: "Tech Stack",
            backend: "Backend",
            frontend: "Frontend", 
            database: "Databases",
            devops: "DevOps & Cloud"
        },
        contact: {
            title: "Contact",
            email: "Email",
            phone: "Phone",
            location: "Location",
            address: "Valle del Cauca, Colombia"
        }
    }
};

// Variables globales para el sistema de idiomas
let currentLanguage = localStorage.getItem('language') || 'es';
const languageBtn = document.getElementById('languageBtn');
const languageMenu = document.getElementById('languageMenu');
const currentLanguageSpan = document.getElementById('current-language');

// Función para traducir la página
function translatePage(language) {
    const elements = document.querySelectorAll('[data-translate]');
    
    elements.forEach(element => {
        const key = element.getAttribute('data-translate');
        const keys = key.split('.');
        let translation = translations[language];
        
        // Navegar por el objeto de traducciones
        for (let k of keys) {
            translation = translation[k];
            if (!translation) break;
        }
        
        if (translation) {
            element.textContent = translation;
        }
    });
    
    // Actualizar el idioma actual en el botón
    currentLanguageSpan.textContent = language.toUpperCase();
    
    // Actualizar atributo lang del HTML
    document.documentElement.setAttribute('lang', language);
    
    // Actualizar opciones activas
    document.querySelectorAll('.language-option').forEach(option => {
        option.classList.remove('active');
        if (option.getAttribute('data-lang') === language) {
            option.classList.add('active');
        }
    });
}

// Event listeners para el selector de idioma
if (languageBtn) {
    languageBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        languageBtn.parentElement.classList.toggle('active');
    });
}

// Event listeners para las opciones de idioma
if (languageMenu) {
    languageMenu.addEventListener('click', (e) => {
        if (e.target.classList.contains('language-option')) {
            e.preventDefault();
            const selectedLanguage = e.target.getAttribute('data-lang');
            
            if (selectedLanguage && selectedLanguage !== currentLanguage) {
                currentLanguage = selectedLanguage;
                localStorage.setItem('language', currentLanguage);
                translatePage(currentLanguage);
            }
            
            // Cerrar el menú
            languageBtn.parentElement.classList.remove('active');
        }
    });
}

// Cerrar el menú al hacer click fuera
document.addEventListener('click', (e) => {
    if (!e.target.closest('.language-dropdown')) {
        document.querySelectorAll('.language-dropdown').forEach(dropdown => {
            dropdown.classList.remove('active');
        });
    }
});

// Inicializar traducciones al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    translatePage(currentLanguage);
});

// Asegurar que las traducciones se apliquen después de que todo esté cargado
window.addEventListener('load', () => {
    translatePage(currentLanguage);
});
