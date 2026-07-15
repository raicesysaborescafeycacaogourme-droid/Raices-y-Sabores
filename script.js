// Smooth scrolling para links de navegación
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

// Manejo del formulario de contacto
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Obtener valores del formulario
        const nombre = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const mensaje = this.querySelector('textarea').value;
        
        // Crear mailto link
        const mailtoLink = `mailto:contacto@raicesysabores.com?subject=Contacto de ${nombre}&body=Email: ${email}%0A%0AMensaje:%0A${mensaje}`;
        
        // Copiar mensaje al portapapeles (alternativa)
        const contactoInfo = `Nombre: ${nombre}\nEmail: ${email}\nMensaje:\n${mensaje}`;
        navigator.clipboard.writeText(contactoInfo).then(() => {
            alert('¡Gracias por tu mensaje! Nos pondremos en contacto pronto.\n\nTus datos han sido copiados al portapapeles.');
            this.reset();
        }).catch(() => {
            alert('¡Gracias por tu mensaje! Nos pondremos en contacto pronto.');
            this.reset();
        });
    });
}

// Animación de entrada para elementos cuando entran en vista
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar tarjetas de productos
document.querySelectorAll('.producto-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Observar secciones de valores
document.querySelectorAll('.valor').forEach(valor => {
    valor.style.opacity = '0';
    valor.style.transform = 'translateY(20px)';
    valor.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(valor);
});

// Agregar clase activa a enlace de navegación según scroll
window.addEventListener('scroll', () => {
    let current = '';
    
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Log de inicialización
console.log('✓ Raices y Sabores - Sitio cargado correctamente');