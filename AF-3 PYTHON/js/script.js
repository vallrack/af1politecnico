// Función para permitir el arrastre
function allowDrop(event) {
    event.preventDefault();
    // Comprobamos si la respuesta se acerca al borde inferior o superior de la vista
    autoScroll(event);
}

// Función para iniciar el arrastre de un elemento
function drag(event) {
    event.dataTransfer.setData("text", event.target.id);
}

// Función para soltar un elemento
function drop(event) {
    event.preventDefault();
    var data = event.dataTransfer.getData("text");
    var draggedElement = document.getElementById(data);
    var droppedElement = event.target;

    // Aseguramos que la respuesta se pueda colocar solo en las áreas correctas
    if (droppedElement.classList.contains('answer')) {
        droppedElement.innerHTML = draggedElement.innerHTML;
        draggedElement.style.display = "none"; // Oculta la pregunta una vez ha sido emparejada
    }
}

// Función para verificar las respuestas
function checkAnswers() {
    const answers = {
        "q1": "a1",
        "q2": "a2",
        "q3": "a3",
        "q4": "a4",
        "q5": "a5",
        "q6": "a6",
        "q7": "a7",
        "q8": "a8"
    };

    let correct = 0;

    // Comprobamos cada par de pregunta y respuesta
    for (let questionId in answers) {
        const question = document.getElementById(questionId);
        const answer = document.getElementById(answers[questionId]);

        if (question.style.display === "none" && answer.innerHTML !== "") {
            correct++;
        }
    }

    const resultMessage = `¡Respondiste correctamente ${correct} de 8 preguntas!`;
    document.getElementById("result").innerText = resultMessage;

    // Después de verificar, mostrar el chulo o la X según la respuesta
    displayAnswerStatus(answers);
}

// Función para mostrar el estado de las respuestas
function displayAnswerStatus(answers) {
    for (let questionId in answers) {
        const question = document.getElementById(questionId);
        const answer = document.getElementById(answers[questionId]);

        if (question.style.display === "none" && answer.innerHTML !== "") {
            answer.classList.add("correct");
            answer.innerHTML += ' ✅'; // Agrega el chulo a la respuesta correcta
        } else {
            answer.classList.add("incorrect");
            answer.innerHTML += ' ❌'; // Agrega la X a la respuesta incorrecta
        }
    }
}

// Función para desplazamiento automático
function autoScroll(event) {
    var scrollContainer = document.querySelector('.questions-container, .answers-container'); // Contenedor de las preguntas y respuestas
    var distanceFromTop = event.clientY;
    var distanceFromBottom = window.innerHeight - event.clientY;

    // Si el elemento está cerca del borde superior
    if (distanceFromTop < 50) {
        scrollContainer.scrollBy(0, -10); // Desplazamos hacia arriba
    }
    // Si el elemento está cerca del borde inferior
    else if (distanceFromBottom < 50) {
        scrollContainer.scrollBy(0, 10); // Desplazamos hacia abajo
    }
}

// Función para barajar las preguntas y respuestas de manera aleatoria
function shuffleQuestionsAndAnswers() {
    const questions = document.querySelectorAll('.question');
    const answers = document.querySelectorAll('.answer');
    
    // Aleatorizamos las preguntas
    questions.forEach(question => {
        let randomIndex = Math.floor(Math.random() * questions.length);
        question.style.order = randomIndex;
    });

    // Aleatorizamos las respuestas
    answers.forEach(answer => {
        let randomIndex = Math.floor(Math.random() * answers.length);
        answer.style.order = randomIndex;
    });
}

// Llamamos a la función para barajar las preguntas y respuestas al cargar
window.onload = function() {
    shuffleQuestionsAndAnswers();
};
