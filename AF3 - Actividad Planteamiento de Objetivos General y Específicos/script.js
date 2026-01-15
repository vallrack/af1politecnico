/* script.js */
const dragItems = document.querySelectorAll('.drag-item');
const dropZones = document.querySelectorAll('.drop-zone');

dragItems.forEach(item => {
    item.addEventListener('dragstart', dragStart);
    item.addEventListener('dragend', dragEnd);
});

dropZones.forEach(zone => {
    zone.addEventListener('dragover', dragOver);
    zone.addEventListener('dragenter', dragEnter);
    zone.addEventListener('dragleave', dragLeave);
    zone.addEventListener('drop', dragDrop);
});

function dragStart(e) {
    e.dataTransfer.setData('text/plain', e.target.id);
    setTimeout(() => {
        e.target.classList.add('hidden');
    }, 0);
}

function dragEnd(e) {
    e.target.classList.remove('hidden');
}

function dragOver(e) {
    e.preventDefault();
}

function dragEnter(e) {
    e.preventDefault();
    e.target.classList.add('hovered');
}

function dragLeave(e) {
    e.target.classList.remove('hovered');
}

function dragDrop(e) {
    const id = e.dataTransfer.getData('text/plain');
    const draggable = document.getElementById(id);
    e.target.appendChild(draggable);
    e.target.classList.remove('hovered');
}

function checkAnswers() {
    const generales = document.getElementById('generales').children;
    const especificos = document.getElementById('especificos').children;
    const correctGenerales = ['item1', 'item3'];
    const correctEspecificos = ['item2', 'item4'];
    let isCorrect = true;

    for (let i = 1; i < generales.length; i++) {
        if (!correctGenerales.includes(generales[i].id)) {
            isCorrect = false;
        }
    }

    for (let i = 1; i < especificos.length; i++) {
        if (!correctEspecificos.includes(especificos[i].id)) {
            isCorrect = false;
        }
    }

    const result = document.getElementById('result');
    if (isCorrect) {
        result.textContent = '¡Correcto! Todos los elementos están en la categoría correcta.';
        result.style.color = 'green';
    } else {
        result.textContent = 'Algunos elementos no están en la categoría correcta. Inténtalo de nuevo.';
        result.style.color = 'red';
    }
}
