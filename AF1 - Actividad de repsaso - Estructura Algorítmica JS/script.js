document.querySelector('.hint-btn').addEventListener('click', function() {
  alert('Para la estructura "JS" los anagramas son las palabras: "<script>", "let", "alert", "prompt", "document", "alert", "</script>"');
});

const correctOrder = ['s', 'l', 'a', 'p', 'd', 'al', 'sc'];

function checkOrder() {
  let currentOrder = [];
  document.querySelectorAll('.letter').forEach(letter => {
    currentOrder.push(letter.dataset.letter);
  });

  if (currentOrder.join('') === correctOrder.join('')) {
    alert('¡Felicidades! Has organizado las palabras correctamente.');
  } else {
    alert('El orden no es correcto. Intenta de nuevo.');
  }
}

function findAnagramms() {
  let newWord = '';
  const container = document.querySelector('.word');
  Array.from(document.querySelectorAll('.letter')).forEach(letter => newWord += letter.dataset.letter);
  if (anagrammsArr.includes(newWord)) {
    container.style.borderColor = 'rgb(0, 128, 0)';
    container.style.backgroundColor = 'rgba(153, 255, 0, 0.5)';
  } else {
    container.style.borderColor = 'rgb(255, 0, 0)';
    container.style.backgroundColor = 'rgba(239, 205, 190, 0.8)';
  }
}

function fnDragStart(e) {
  if (e.target.closest('.letter')) {
    e.target.style.borderStyle = 'dashed';
  }
}

function fnDragEnd(e) {
  if (e.target.closest('.letter')) {
    e.target.style.borderStyle = '';
  }
}

function fnDragEnter(e) {
  if (e.target.closest('.letter')) {
    e.preventDefault();
    e.target.classList.add('selected');
  }
}

function fnDragLeave(e) {
  if (e.target.closest('.letter')) {
    e.target.classList.remove('selected');
  }
}

function fnDragDrop(e) {
  if (e.target.closest('.letter')) {
    const destination = document.elementFromPoint(e.clientX, e.clientY);
    if (!destination.classList.contains('letter')) return;
    const childrenArray = [...this.children].map((el) => el.dataset.letter);
    const initialPositionOfDraggableLetter = childrenArray.indexOf(e.target.dataset.letter);
    const destinationPositionToDropLetter = childrenArray.indexOf(destination.dataset.letter);
    if (initialPositionOfDraggableLetter > destinationPositionToDropLetter) {
      destination.before(e.target)
    } else if (initialPositionOfDraggableLetter < destinationPositionToDropLetter) {
      destination.after(e.target)
    }
    findAnagramms();
  }
}

function shuffleLetters() {
  const container = document.querySelector('.word');
  const letters = Array.from(container.children);
  while (letters.length) {
    container.appendChild(letters.splice(Math.floor(Math.random() * letters.length), 1)[0]);
  }
}

document.querySelector('.word').addEventListener('dragstart', fnDragStart);
document.querySelector('.word').addEventListener('dragend', fnDragEnd);
document.querySelector('.word').addEventListener('dragenter', fnDragEnter);
document.querySelector('.word').addEventListener('dragend', fnDragDrop);
document.querySelector('.word').addEventListener('dragleave', fnDragLeave);
document.querySelector('.word').addEventListener('drop', fnDragDrop);

document.querySelector('.check-btn').addEventListener('click', checkOrder);

// Shuffle letters on page load
window.addEventListener('load', shuffleLetters);
