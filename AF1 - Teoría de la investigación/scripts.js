document.addEventListener('DOMContentLoaded', function() {
    // Inicializar el primer elemento
    document.querySelector('.timeline-item').classList.add('active');

    // Botones de navegación
    document.querySelectorAll('button.next-btn, button.prev-btn').forEach(button => {
        button.addEventListener('click', function() {
            const target = document.querySelector(this.getAttribute('data-target'));
            document.querySelector('.timeline-item.active').classList.remove('active');
            target.classList.add('active');
        });
    });

    // Funcionalidad de acordeón
    document.querySelectorAll('.accordion h3').forEach(header => {
        header.addEventListener('click', function() {
            this.classList.toggle('active');
            const panel = this.nextElementSibling;
            if (panel.style.maxHeight) {
                panel.style.maxHeight = null;
            } else {
                panel.style.maxHeight = panel.scrollHeight + "px";
            }
        });
    });
});
