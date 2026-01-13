const rollDiceButton = document.getElementById('rollDice');
const diceResultDisplay = document.getElementById('diceResult');
const currentPositionDisplay = document.getElementById('currentPosition');
const questionModal = document.getElementById('questionModal');
const questionText = document.getElementById('questionText');
const answersContainer = document.querySelector('.answers');
const introModal = document.getElementById('introModal');
const startGameButton = document.getElementById('startGame');
const board = document.querySelector('.board');
const nextQuestionButton = document.getElementById('nextQuestion');
const finalMessage = document.getElementById('finalMessage'); // Para el mensaje final

let currentPosition = 0;
let currentQuestionIndex = 0;
let rollResult = 0; // Guarda el resultado del dado

const questions = [
    { question: "¿Qué es un IDE?", answers: [
        { text: "Un sistema operativo", correct: false },
        { text: "Un navegador web", correct: false },
        { text: "Un lenguaje de programación", correct: false },
        { text: "Un entorno de desarrollo integrado", correct: true },
    ]},
    { question: "¿Cuál es una característica de Visual Studio Code?", answers: [
        { text: "Es un editor ligero", correct: true },
        { text: "No tiene extensiones", correct: false },
        { text: "Solo sirve para Python", correct: false },
        { text: "Es un compilador", correct: false }
    ]},
    { question: "¿Para qué sirven los IDEs?", answers: [
        { text: "Solo para diseñar gráficos", correct: false },
        { text: "Para facilitar el desarrollo", correct: true },
        { text: "Para navegar en internet", correct: false },
        { text: "Para ver videos", correct: false }
    ]},
    { question: "¿Qué lenguaje de programación es compatible con Visual Studio Code?", answers: [
        { text: "Solo Python", correct: false },
        { text: "Solo Java", correct: false },
        { text: "JavaScript", correct: true },
        { text: "Solo HTML", correct: false }
    ]},
    { question: "¿Qué extensión ayuda a trabajar con Python en Visual Studio Code?", answers: [
        { text: "Live Server", correct: false },
        { text: "Debugger for Chrome", correct: false },
        { text: "HTML CSS Support", correct: false },
        { text: "Python", correct: true },
    ]},
    { question: "¿Qué herramienta puedes usar en Visual Studio Code para depurar código?", answers: [
        { text: "El depurador integrado", correct: true },
        { text: "La consola de comandos", correct: false },
        { text: "El compilador", correct: false },
        { text: "El editor de texto", correct: false }
    ]},
    { question: "¿Visual Studio Code es gratuito?", answers: [
        { text: "No", correct: false },
        { text: "Sí", correct: true },
        { text: "Solo en versiones antiguas", correct: false },
        { text: "Solo para empresas", correct: false }
    ]},
    { question: "¿Cómo puedes abrir Visual Studio Code desde la terminal?", answers: [
        { text: "Usando el comando 'start'", correct: false },
        { text: "Usando el comando 'vscode'", correct: false },
        { text: "Usando el comando 'editor'", correct: false },
        { text: "Usando el comando 'code'", correct: true },
    ]},
    { question: "¿Qué es Git?", answers: [
        { text: "Un lenguaje de programación", correct: false },
        { text: "Un compilador", correct: false },
        { text: "Un sistema de control de versiones", correct: true },
        { text: "Un sistema operativo", correct: false }
    ]},
    { question: "¿Cómo puedes integrar Git en Visual Studio Code?", answers: [
        { text: "Instalando la extensión de Git", correct: true },
        { text: "Con un comando en la terminal", correct: false },
        { text: "Reiniciando Visual Studio Code", correct: false },
        { text: "No se puede integrar", correct: false }
    ]},
    { question: "¿Visual Studio Code es adecuado para desarrollo web?", answers: [
        { text: "No", correct: false },
        { text: "Solo para JavaScript", correct: false },
        { text: "Sí", correct: true },
        { text: "Solo para C++", correct: false }
    ]},
    { question: "¿Cuál de estas características tiene Visual Studio Code?", answers: [
        { text: "Autocompletado de código", correct: true },
        { text: "No tiene soporte para JavaScript", correct: false },
        { text: "No permite depuración", correct: false },
        { text: "Solo tiene soporte para Python", correct: false }
    ]},
    { question: "¿Para qué sirve la extensión Live Server?", answers: [
        { text: "Para ver en tiempo real los cambios en una página web", correct: true },
        { text: "Para depurar el código JavaScript", correct: false },
        { text: "Para generar código HTML automáticamente", correct: false },
        { text: "Para gestionar bases de datos", correct: false }
    ]},
    { question: "¿Visual Studio Code soporta desarrollo móvil?", answers: [
        { text: "Sí, con extensiones como React Native", correct: true },
        { text: "No, solo es para desarrollo web", correct: false },
        { text: "Solo para aplicaciones de escritorio", correct: false },
        { text: "Solo para proyectos en Java", correct: false }
    ]},
    { question: "¿Qué función tiene el panel de extensiones en Visual Studio Code?", answers: [
        { text: "Permite instalar extensiones para añadir funcionalidades", correct: true },
        { text: "Solo muestra los archivos del proyecto", correct: false },
        { text: "Permite escribir código automáticamente", correct: false },
        { text: "Muestra el historial de cambios", correct: false }
    ]},
    { question: "¿Qué es el IntelliSense de Visual Studio Code?", answers: [
        { text: "Es una herramienta de autocompletado de código", correct: true },
        { text: "Es un depurador de código", correct: false },
        { text: "Es una terminal de comandos", correct: false },
        { text: "Es un editor de imágenes", correct: false }
    ]},
    { question: "¿Qué tipo de archivo puedes crear en Visual Studio Code?", answers: [
        { text: "Archivos de código fuente", correct: true },
        { text: "Archivos de diseño gráfico", correct: false },
        { text: "Archivos de video", correct: false },
        { text: "Archivos de audio", correct: false }
    ]},
    { question: "¿Qué es una extensión en Visual Studio Code?", answers: [
        { text: "Un complemento que añade nuevas funcionalidades al editor", correct: true },
        { text: "Un programa que se instala por separado", correct: false },
        { text: "Un archivo que puedes usar para ejecutar código", correct: false },
        { text: "Una nueva versión de Visual Studio Code", correct: false }
    ]},
    { question: "¿Visual Studio Code permite trabajar con bases de datos?", answers: [
        { text: "Sí, con la extensión adecuada", correct: true },
        { text: "No", correct: false },
        { text: "Solo con bases de datos SQL", correct: false },
        { text: "Solo con bases de datos NoSQL", correct: false }
    ]},
    { question: "¿Cómo puedes ejecutar código Python en Visual Studio Code?", answers: [
        { text: "Usando el terminal integrado", correct: false },
        { text: "No es posible", correct: false },
        { text: "Solo en el navegador", correct: false },
        { text: "Instalando la extensión de Python", correct: true }
    ]},
    { question: "¿Qué función tiene la terminal integrada de Visual Studio Code?", answers: [
        { text: "Permite ver el historial de código", correct: false },
        { text: "Permite ejecutar comandos del sistema sin salir del editor", correct: true },
        { text: "Permite depurar el código directamente", correct: false },
        { text: "Permite instalar nuevas versiones del editor", correct: false }
    ]},
    [
        { 
            "question": "¿Qué significa la abreviatura 'IDE'?", 
            "answers": [
                { "text": "Un entorno de desarrollo integrado", "correct": true },
                { "text": "Un editor de texto", "correct": false },
                { "text": "Un sistema operativo", "correct": false },
                { "text": "Un servidor de base de datos", "correct": false }
            ]
        },
        { 
            "question": "¿Qué ventaja tiene Visual Studio Code sobre otros editores de texto?", 
            "answers": [
                { "text": "Es ligero y extensible", "correct": true },
                { "text": "Solo es compatible con Python", "correct": false },
                { "text": "No tiene soporte para JavaScript", "correct": false },
                { "text": "Es un compilador", "correct": false }
            ]
        },
        { 
            "question": "¿Qué lenguaje de programación es más utilizado en Visual Studio Code?", 
            "answers": [
                { "text": "JavaScript", "correct": true },
                { "text": "Python", "correct": false },
                { "text": "C++", "correct": false },
                { "text": "Java", "correct": false }
            ]
        },
        { 
            "question": "¿Cuál es una característica principal de los IDEs?", 
            "answers": [
                { "text": "Integrar herramientas como editores, depuradores y compiladores", "correct": true },
                { "text": "Solo ser compatible con un lenguaje de programación", "correct": false },
                { "text": "Solo para diseñar interfaces gráficas", "correct": false },
                { "text": "Ser solo de código abierto", "correct": false }
            ]
        },
        { 
            "question": "¿Qué herramienta de depuración ofrece Visual Studio Code?", 
            "answers": [
                { "text": "Un depurador integrado", "correct": true },
                { "text": "Un compilador de código", "correct": false },
                { "text": "Un sistema de control de versiones", "correct": false },
                { "text": "Un gestor de base de datos", "correct": false }
            ]
        },
        { 
            "question": "¿Qué extensión se usa en Visual Studio Code para trabajar con Python?", 
            "answers": [
                { "text": "Python Extension", "correct": true },
                { "text": "HTML Extension", "correct": false },
                { "text": "CSS Extension", "correct": false },
                { "text": "JavaScript Extension", "correct": false }
            ]
        },
        { 
            "question": "¿Cómo puedes agregar extensiones en Visual Studio Code?", 
            "answers": [
                { "text": "A través del marketplace de extensiones", "correct": true },
                { "text": "Desde la configuración del sistema", "correct": false },
                { "text": "Instalándolas manualmente", "correct": false },
                { "text": "No se pueden agregar extensiones", "correct": false }
            ]
        },
        { 
            "question": "¿Cuál es el atajo de teclado para abrir la terminal en Visual Studio Code?", 
            "answers": [
                { "text": "Ctrl + `", "correct": true },
                { "text": "Ctrl + T", "correct": false },
                { "text": "Ctrl + Alt + T", "correct": false },
                { "text": "Ctrl + Shift + P", "correct": false }
            ]
        },
        { 
            "question": "¿Qué es Git y cómo se integra con Visual Studio Code?", 
            "answers": [
                { "text": "Es un sistema de control de versiones", "correct": true },
                { "text": "Es una base de datos", "correct": false },
                { "text": "Es un lenguaje de programación", "correct": false },
                { "text": "Es un sistema operativo", "correct": false }
            ]
        },
        { 
            "question": "¿Cómo puedes ver los errores en tu código en Visual Studio Code?", 
            "answers": [
                { "text": "En la pestaña 'Problemas' o 'Problems'", "correct": true },
                { "text": "En el menú 'Ver'", "correct": false },
                { "text": "Solo con la consola de JavaScript", "correct": false },
                { "text": "Usando una extensión de error", "correct": false }
            ]
        },
        { 
            "question": "¿Qué es el 'Live Server' en Visual Studio Code?", 
            "answers": [
                { "text": "Una extensión que permite ver cambios en tiempo real en el navegador", "correct": true },
                { "text": "Un servidor de base de datos", "correct": false },
                { "text": "Un editor de imágenes", "correct": false },
                { "text": "Un gestor de tareas", "correct": false }
            ]
        },
        { 
            "question": "¿Cómo se llama el archivo de configuración principal en un proyecto de Visual Studio Code?", 
            "answers": [
                { "text": "settings.json", "correct": true },
                { "text": "config.xml", "correct": false },
                { "text": "app.config", "correct": false },
                { "text": "settings.yml", "correct": false }
            ]
        },
        { 
            "question": "¿Qué es un 'Debug Configuration' en Visual Studio Code?", 
            "answers": [
                { "text": "Es una configuración para depurar el código", "correct": true },
                { "text": "Es una extensión para ejecutar el código", "correct": false },
                { "text": "Es un archivo de configuración de red", "correct": false },
                { "text": "Es un servidor de base de datos", "correct": false }
            ]
        },
        { 
            "question": "¿Qué lenguaje de programación no es compatible de manera predeterminada en Visual Studio Code?", 
            "answers": [
                { "text": "COBOL", "correct": true },
                { "text": "HTML", "correct": false },
                { "text": "JavaScript", "correct": false },
                { "text": "C#", "correct": false }
            ]
        },
        { 
            "question": "¿Cómo puedes dividir la pantalla de trabajo en Visual Studio Code?", 
            "answers": [
                { "text": "Usando la opción 'Dividir Editor'", "correct": true },
                { "text": "Arrastrando el archivo a otra ventana", "correct": false },
                { "text": "Solo puedes ver un archivo a la vez", "correct": false },
                { "text": "Usando un atajo de teclado", "correct": false }
            ]
        },
        { 
            "question": "¿Qué es el 'IntelliSense' en Visual Studio Code?", 
            "answers": [
                { "text": "Es una herramienta de autocompletado y sugerencias de código", "correct": true },
                { "text": "Es un depurador de código", "correct": false },
                { "text": "Es un gestor de versiones", "correct": false },
                { "text": "Es una base de datos integrada", "correct": false }
            ]
        }
    ]
];

function showQuestion() {
    const question = questions[currentQuestionIndex];
    questionText.textContent = question.question;

    // Mezcla las respuestas aleatoriamente
    const shuffledAnswers = [...question.answers].sort(() => Math.random() - 0.5);
    
    // Limpia las respuestas anteriores
    answersContainer.innerHTML = '';

    // Crea y muestra las nuevas respuestas
    shuffledAnswers.forEach(answer => {
        const answerButton = document.createElement('button');
        answerButton.textContent = answer.text;
        answerButton.classList.add('answer');
        answerButton.onclick = () => checkAnswer(answer);
        answersContainer.appendChild(answerButton);
    });
}

function checkAnswer(answer) {
    if (answer.correct) {
        // Lógica cuando la respuesta es correcta
        alert("¡Respuesta correcta!");
    } else {
        // Lógica cuando la respuesta es incorrecta
        alert("Respuesta incorrecta");
    }

    // Muestra la siguiente pregunta
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        finalMessage.textContent = "¡Has terminado el juego!";
    }
}

startGameButton.addEventListener('click', () => {
    introModal.style.display = 'none'; // Oculta el modal de introducción
    showQuestion(); // Muestra la primera pregunta
});

// Modal de introducción
startGameButton.addEventListener('click', () => {
    introModal.style.visibility = 'hidden';
    rollDiceButton.disabled = false;
    createBoard();
});

// Crear tablero de juego
function createBoard() {
    for (let i = 0; i < 30; i++) {
        const tile = document.createElement('div');
        tile.classList.add('tile');
        tile.textContent = `Casilla ${i + 1}`;
        tile.setAttribute('data-index', i); // Asignamos un índice a cada casilla
        tile.addEventListener('click', () => selectTile(i));
        board.appendChild(tile);
    }
}

// Lanzar dado
function rollDice() {
    rollResult = Math.floor(Math.random() * 6) + 1;
    diceResultDisplay.textContent = `Resultado del dado: ${rollResult}`;
    currentPosition += rollResult;
    if (currentPosition >= 29) {
        currentPosition = 29;
        alert("¡Felicidades, llegaste a la meta!");
        showFinalMessage();
        return;
    }
    currentPositionDisplay.textContent = `Posición actual: Casilla ${currentPosition + 1}`;

    // Deshabilitar la selección de casillas hasta que el jugador lance nuevamente el dado
    enableBoard(false);

    // Habilitar la casilla correcta para selección
    const selectedTile = document.querySelector(`.tile[data-index="${currentPosition}"]`);
    selectedTile.classList.add('highlight');
}

// Habilitar o deshabilitar la selección de casillas
function enableBoard(enable) {
    const tiles = document.querySelectorAll('.tile');
    tiles.forEach(tile => {
        if (enable) {
            tile.addEventListener('click', () => selectTile(parseInt(tile.getAttribute('data-index'))));
        } else {
            tile.removeEventListener('click', () => selectTile(parseInt(tile.getAttribute('data-index'))));
        }
    });
}

// Seleccionar casilla
function selectTile(tileIndex) {
    if (tileIndex === currentPosition) {
        triggerQuestion();
    }
}

// Mostrar la pregunta
function triggerQuestion() {
    const question = questions[currentQuestionIndex];
    questionText.textContent = question.question;
    answersContainer.innerHTML = '';
    question.answers.forEach(answer => {
        const button = document.createElement('button');
        button.textContent = answer.text;
        button.addEventListener('click', () => checkAnswer(answer.correct));
        answersContainer.appendChild(button);
    });
    questionModal.style.visibility = 'visible';
}

// Verificar respuesta
function checkAnswer(isCorrect) {
    if (isCorrect) {
        alert("¡Respuesta correcta!");
        currentQuestionIndex++;
        if (currentQuestionIndex >= questions.length) currentQuestionIndex = 0;
    } else {
        alert("Respuesta incorrecta. Retrocedes dos casillas.");
        currentPosition = Math.max(0, currentPosition - 2); // No dejar que retroceda por debajo de 0
    }
    currentPositionDisplay.textContent = `Posición actual: Casilla ${currentPosition + 1}`;
    questionModal.style.visibility = 'hidden';

    // Después de responder, permitir la selección nuevamente
    enableBoard(true);
    // Quitar el resaltado de la casilla seleccionada
    const selectedTile = document.querySelector(`.tile[data-index="${currentPosition}"]`);
    selectedTile.classList.remove('highlight');

    // Hacer desaparecer la casilla seleccionada
    const tileToRemove = document.querySelector(`.tile[data-index="${currentPosition}"]`);
    tileToRemove.style.display = 'none';

    // Ajustar las demás casillas
    setTimeout(() => {
        // Reorganizar las casillas que quedan
        adjustBoard();
    }, 500); // Pequeña demora para el efecto visual
}

// Ajustar el tablero
function adjustBoard() {
    const remainingTiles = document.querySelectorAll('.tile');
    remainingTiles.forEach(tile => {
        tile.style.transition = "transform 0.5s ease";
        tile.style.transform = "scale(0.9)"; // Escala las casillas para un efecto de ajuste
    });

    // Después de unos segundos, restaurar el tamaño de las casillas
    setTimeout(() => {
        remainingTiles.forEach(tile => {
            tile.style.transform = "scale(1)";
        });
    }, 500);
}

// Mostrar mensaje final de felicitaciones
function showFinalMessage() {
    finalMessage.style.visibility = 'visible';
    finalMessage.textContent = "¡Felicidades! Has completado el juego.";
}

// Cerrar modal de la pregunta
function closeQuestionModal() {
    questionModal.style.visibility = 'hidden';
}

// Inicialización
rollDiceButton.addEventListener('click', rollDice);
introModal.style.visibility = 'visible';

