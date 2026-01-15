const REVIEWS = [
    {
        id: 6,
        name: 'Técnicas',
        role: 'Introducción',
        avatar: 'https://0701.static.prezi.com/preview/v2/r2y5yq26mhd4bzddkaj7z5iiqp6jc3sachvcdoaizecfr3dnitcq_3_0.png',
        review: `implican comunicar información sobre un tema tras realizar una investigación previa. La exposición oral, también conocida como conferencia o ponencia, requiere práctica para ser efectiva. Es crucial prepararse adecuadamente y practicar para comunicar de manera clara y efectiva ante un público, utilizando técnicas que faciliten la transmisión eficaz de información y aseguren una intervención exitosa.`,
    },
    {
        id: 0,
        name: 'Exposición Oral/Conferencia/Ponencia',
        role: 'Expresión Oral',
        avatar: 'https://img.freepik.com/vector-gratis/ilustracion-concepto-fracaso-empresarial_114360-6546.jpg',
        review: `Descripción: Implica hablar en público sobre un tema investigado. 

        Consejo Clave: Practicar previamente para asegurar una comunicación clara y efectiva.`,
    },
    {
        id: 2,
        name: 'Participación Grupal',
        role: 'Expresión Oral',
        avatar: 'https://www.questionpro.com/blog/wp-content/uploads/2021/08/1795-Portada-grupos-de-discusion.jpg',
        review: `Descripción: Colaboración entre varios individuos para discutir y analizar temas.

        Consejo Clave: Fomentar un ambiente colaborativo y respetuoso para maximizar la participación de todos los miembros. `,
    },
    {
        id: 3,
        name: 'Técnicas de Exposición',
        role: 'Expresión Oral',
        avatar: 'https://img.freepik.com/vector-gratis/ilustracion-avatar-gente-negocios_53876-17245.jpg?size=338&ext=jpg&ga=GA1.1.672697106.1719187200&semt=ais_user',
        review: `Descripción: Estrategias para estructurar y presentar información de manera efectiva.

        Consejo Clave: Utilizar recursos visuales y mantener una organización lógica para captar la atención del público.`,
    },
    {
        id: 13,
        name: 'La mesa redonda',
        role: 'Expresión Oral',
        avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReCJGdpzLoFmfc0BeOKxeDo72mMyntJIfSQg&s',
        review: `La técnica de participación grupal de la mesa redonda permite generar un espacio de exposiciones sucesivas de diferentes puntos de vista acerca de un mismo tema o problema.
        
        La mesa redonda es una de las técnicas de participación grupal más populares, que permite una mayor productividad y una mejor calidad de la discusión, ya que los miembros del grupo comparten sus pensamientos e ideas sin que otros los interrumpan.`,
    },
    {
        id: 4,
        name: 'El foro',
        role: 'Expresión Oral',
        avatar: 'https://www.evirtualplus.com/wp-content/uploads/2021/06/plataformas-de-foros-online-impulsando-participacion-estudiantes-1280x720.png',
        review: `El foro de discusión es un lugar donde la gente puede discutir cualquier cosa y todo. Es una plataforma que se puede utilizar para capacitaciones, e-learning y reuniones de negocios.`,
    },
    {
        id: 10,
        name: 'El simposio',
        role: 'Expresión Oral',
        avatar: 'https://www.shutterstock.com/image-vector/scientific-seminar-lecture-conference-presentation-260nw-2375885325.jpg',
        review: `El simposio es una forma antigua de participación grupal que se ha utilizado durante siglos. Es un tipo de hablar en público donde un grupo de personas se reúne y escucha a uno o más oradores.
        
        Este método de participación grupal se puede aplicar en la industria del aprendizaje electrónico y la capacitación, así como en entornos comerciales. También se puede utilizar para crear una plataforma de diálogo o debate.`,
    },
    {
        id: 11,
        name: 'La entrevista',
        role: 'Expresión Oral',
        avatar: 'https://www.bizneo.com/blog/wp-content/uploads/2018/02/tipos-de-entrevista-de-trabajo.jpg',
        review: `La entrevista existe desde hace mucho tiempo, pero todavía se considera uno de los medios más efectivos para recopilar información. La entrevista se puede realizar en persona o de forma remota, y se puede utilizar tanto para la investigación cualitativa como cuantitativa.`,
    },
    {
        id: 5,
        name: 'José Daniel Avendaño Morales',
        role: 'Docente - Magister en Direccionamiento Estratégico en Ingeniería de Software',
        avatar: 'https://img.freepik.com/psd-gratis/ilustracion-3d-avatar-o-perfil-humano_23-2150671142.jpg',
        review: `Estas técnicas son fundamentales para mejorar la comunicación oral y grupal, facilitando una mejor transmisión de conocimientos e ideas durante presentaciones y discusiones.`,
    },
];

// common vars
let currentCard;

// add reviews to DOM
function renderReviews() {
    const tplCard = document.querySelector("#tpl-card");
    const listCards = document.querySelector("#list-cards");

    REVIEWS.forEach((r, idx) => {
        const clone = tplCard.content.cloneNode(true);
        clone.querySelector("blockquote").innerText = `"${r.review}"`;
        clone.querySelector("[review-name]").innerText = r.name;
        clone.querySelector("[review-role]").innerText = r.role;
        clone.querySelector("[review-img]").src = r.avatar;
        if (idx === 0) {
            /// remove translate on first card
            clone.querySelector("div").classList.remove("opacity-0")
            clone.querySelector("blockquote").classList.remove("scale-0", "before:-translate-y-full")
            clone.querySelector(".details").classList.remove("scale-0", "translate-y-[150px]")
            currentCard = clone.querySelector("div");
        }
        listCards.append(clone)
    })
}

// SLIDER
function sliderInit() {
    // add reviews to DOM
    renderReviews()

    let currentİndex = 0;
    const slider = document.querySelector("#slider");
    const slides = slider.querySelectorAll(".card");
    const totalSlides = REVIEWS.length;
    const sliderButtons = document.querySelectorAll("[data-slide]");

    sliderButtons.forEach(btn => {
        btn.addEventListener("click", (e) => {

            sliderButtons[0].classList.add("translate-x-20")
            sliderButtons[1].classList.add("-translate-x-20")
           
            // slide out old current card
            currentCard.querySelector("blockquote").classList.add("scale-0", "before:-translate-y-full")
            currentCard.querySelector(".details").classList.add("scale-0", "translate-y-[150px]")

            // move currentİndex forwards or backwards
            if (btn.getAttribute("data-slide") === "prev") {
                currentİndex = (totalSlides + currentİndex - 1) % totalSlides;
            } else {
                currentİndex = (totalSlides + currentİndex + 1) % totalSlides;
            }
            // slide in new current card
            setTimeout(() => {
                currentCard = slides[currentİndex];
                currentCard.classList.remove("opacity-0")
                currentCard.querySelector("blockquote").classList.remove("scale-0","before:-translate-y-full")
                currentCard.querySelector(".details").classList.remove("scale-0", "translate-y-[150px]");

                sliderButtons[0].classList.remove("translate-x-20")
                sliderButtons[1].classList.remove("-translate-x-20")
            }, 500)
        })
    })
}

sliderInit();