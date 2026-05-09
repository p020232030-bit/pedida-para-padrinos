// Script actualizado - Sin sección de celebración final

const slidesData = [
    { // Portada (índice 0)
        type: 'cover',
        background: 'https://img.freepik.com/vector-premium/capas-graduacion-confeti-aire_763064-625.jpg',
        html: `
            <h1>✨ Un sueño por compartir ✨</h1>
            <h2>Para</h2>
            <div class="names">Mabidalia Palomera</div>
            <div class="names">y</div>
            <div class="names">Sergio Langarica</div>
            <button class="btn btn-large btn-start" id="startBtn">Inicio</button>
        `
    },
    { // Foto 1 (índice 1)
        background: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSi4DKvhoQf0EiIO2ifbCvc7UunqRvuaVJg2g&s',
        html: `<p>✨ Hay personas que tienen una manera muy especial de transmitir tranquilidad, alegría y cariño sin siquiera intentarlo.</p>
               <p>Ustedes son de esas personas que hacen sentir bonito a quienes los rodean.</p>`
    },
    { // Foto 2 (índice 2)
        background: 'https://png.pngtree.com/thumb_back/fh260/background/20250319/pngtree-elegant-graduation-celebration-background-with-gold-confetti-and-diploma-scroll-image_17076489.jpg',
        html: `<p>🤍 Admiro muchísimo la forma en la que comparten su felicidad y cómo iluminan cada momento con su esencia.</p>
               <p>Su presencia siempre deja algo lindo en el corazón.</p>`
    },
    { // Foto 3 (índice 3)
        background: 'https://png.pngtree.com/thumb_back/fh260/background/20250205/pngtree-graduation-cap-and-diploma-scroll-on-blue-background-image_16896347.jpg',
        html: `<p>🌿 A veces no hacen falta tantos años para sentir un cariño sincero por alguien.</p>
               <p>Hay conexiones que simplemente se sienten especiales desde el inicio.</p>`
    },
    { // Foto 4 (índice 4)
        background: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWmS2hl2ebdBtmSUrl0yFTICGlCweHAYxERw&s',
        html: `<p>✨🎓 Y cuando imagino uno de los momentos más importantes de mi vida, no puedo evitar pensar en personas que admiro y quiero muchísimo.</p>
               <p>Por eso, hay algo muy especial que quiero preguntarles…</p>`
    },
    { // Foto 5 - La gran pregunta (índice 5) - ÚLTIMA SECCIÓN
        type: 'question',
        background: 'https://t3.ftcdn.net/jpg/08/50/79/36/360_F_850793648_moSlOHvENiS6o8eNcFS5nqHaZWnD3nRS.jpg',
        html: `
            <h3>🎓 ¿Les gustaría ser mis padrinos de graduación? 🎓</h3>
            <div class="answer-buttons">
                <button class="btn btn-yes" id="yesBtn">Sí, con todo el corazón 💛</button>
                <button class="btn btn-no" id="noBtn">No (pero igual los quiero)</button>
            </div>
        `
    }
];

let currentIndex = 0;
let slidesWrapper = document.getElementById('slidesWrapper');
let prevBtn = document.getElementById('prevBtn');
let nextBtn = document.getElementById('nextBtn');
let dotsContainer = document.getElementById('progressDots');

let noButton = null;
let noBtnAttempts = 0;

function buildSlides() {
    slidesWrapper.innerHTML = '';
    slidesData.forEach((slide, idx) => {
        const slideDiv = document.createElement('div');
        slideDiv.classList.add('slide');
        slideDiv.style.backgroundImage = `url('${slide.background}')`;
        const contentDiv = document.createElement('div');
        contentDiv.classList.add('slide-content');
        contentDiv.innerHTML = slide.html;
        slideDiv.appendChild(contentDiv);
        slidesWrapper.appendChild(slideDiv);
    });
    updateDots();
    updateActiveSlide();
    attachSpecificEvents();
}

function updateActiveSlide() {
    const offset = -currentIndex * 100;
    slidesWrapper.style.transform = `translateX(${offset}%)`;
    updateDotsActive();
}

function updateDots() {
    dotsContainer.innerHTML = '';
    for (let i = 0; i < slidesData.length; i++) {
        const dot = document.createElement('button');
        dot.classList.add('dot');
        dot.dataset.index = i;
        dot.addEventListener('click', () => {
            goToSlide(i);
        });
        dotsContainer.appendChild(dot);
    }
    updateDotsActive();
}

function updateDotsActive() {
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, idx) => {
        if (idx === currentIndex) dot.classList.add('active');
        else dot.classList.remove('active');
    });
}

function goToSlide(index) {
    if (index < 0) index = 0;
    if (index >= slidesData.length) index = slidesData.length - 1;
    currentIndex = index;
    updateActiveSlide();
}

function nextSlide() { 
    if (currentIndex < slidesData.length - 1) goToSlide(currentIndex + 1);
}

function prevSlide() { 
    if (currentIndex > 0) goToSlide(currentIndex - 1);
}

function showThanksMessage() {
    const existingMsg = document.querySelector('.thanks-message');
    if(existingMsg) existingMsg.remove();
    
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('thanks-message');
    msgDiv.innerHTML = `
        <p>💛 ¡Muchas gracias, Mabidalia y Sergio! 💛</p>
        <p style="font-size: 1.5rem; margin-top: 15px;">Significa el mundo para mí que acepten ser mis padrinos.</p>
        <p style="font-size: 1.3rem; margin-top: 10px;">Los quiero y admiro profundamente. 🎓✨</p>
    `;
    document.body.appendChild(msgDiv);
    
    canvasConfetti({ 
        particleCount: 250, 
        spread: 120, 
        origin: { y: 0.6 },
        colors: ['#ffd966', '#e6bf7a', '#f9e0a0', '#ffb347']
    });
    
    canvasConfetti({ 
        particleCount: 150, 
        spread: 80, 
        origin: { y: 0.4, x: 0.2 },
        startVelocity: 25 
    });
    
    canvasConfetti({ 
        particleCount: 150, 
        spread: 80, 
        origin: { y: 0.5, x: 0.8 },
        startVelocity: 25 
    });
    
    setTimeout(() => {
        msgDiv.style.animation = 'fadeOut 0.5s forwards';
        setTimeout(() => msgDiv.remove(), 600);
    }, 5000);
}

function handleNoButtonMagic() {
    if (!noButton) return;
    noBtnAttempts++;
    
    if (noBtnAttempts === 1) {
        noButton.style.transform = 'translateX(40px)';
        noButton.style.opacity = '0.7';
    } else if (noBtnAttempts === 2) {
        noButton.style.transform = 'translateX(-50px) scale(0.8)';
    } else if (noBtnAttempts === 3) {
        noButton.style.opacity = '0';
        noButton.style.pointerEvents = 'none';
        setTimeout(() => {
            if(noButton) noButton.innerText = '✨ El "No" no es una opción ✨';
            setTimeout(() => {
                if(noButton) noButton.style.opacity = '0.3';
            }, 300);
        }, 100);
        
        const funnyMsg = document.createElement('div');
        funnyMsg.innerText = '😉 ¡El cariño es más fuerte que un "No"! 💛';
        funnyMsg.style.position = 'fixed';
        funnyMsg.style.bottom = '120px';
        funnyMsg.style.left = '50%';
        funnyMsg.style.transform = 'translateX(-50%)';
        funnyMsg.style.backgroundColor = 'rgba(0,0,0,0.8)';
        funnyMsg.style.color = '#FFD966';
        funnyMsg.style.padding = '10px 20px';
        funnyMsg.style.borderRadius = '40px';
        funnyMsg.style.zIndex = '200';
        funnyMsg.style.fontSize = '1rem';
        funnyMsg.style.fontWeight = '500';
        funnyMsg.style.whiteSpace = 'nowrap';
        document.body.appendChild(funnyMsg);
        setTimeout(() => funnyMsg.remove(), 2500);
    } else {
        noButton.style.display = 'none';
    }
}

function attachSpecificEvents() {
    const startBtn = document.getElementById('startBtn');
    if (startBtn) {
        startBtn.addEventListener('click', () => {
            goToSlide(1);
        });
    }
    
    const yesBtn = document.getElementById('yesBtn');
    if (yesBtn) {
        const newYesBtn = yesBtn.cloneNode(true);
        yesBtn.parentNode.replaceChild(newYesBtn, yesBtn);
        
        newYesBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            showThanksMessage();
            canvasConfetti({ particleCount: 200, spread: 100, origin: { y: 0.5 } });
        });
    }
    
    const noBtn = document.getElementById('noBtn');
    if (noBtn) {
        const newNoBtn = noBtn.cloneNode(true);
        noBtn.parentNode.replaceChild(newNoBtn, noBtn);
        noButton = newNoBtn;
        noBtnAttempts = 0;
        noButton.style.transform = '';
        noButton.style.opacity = '';
        noButton.style.display = 'inline-block';
        noButton.style.pointerEvents = 'auto';
        noButton.innerText = 'No (pero igual los quiero)';
        
        noButton.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            handleNoButtonMagic();
        });
    }
}

function resetNoButtonOnQuestionSlide() {
    if (currentIndex === 5) {
        const currentSlide = slidesWrapper.children[currentIndex];
        if (currentSlide) {
            const noBtnElem = currentSlide.querySelector('#noBtn');
            if (noBtnElem) {
                noButton = noBtnElem;
                noBtnAttempts = 0;
                noButton.style.transform = '';
                noButton.style.opacity = '';
                noButton.style.display = 'inline-block';
                noButton.style.pointerEvents = 'auto';
                noButton.innerText = 'No (pero igual los quiero)';
                
                const oldNoBtn = noButton;
                const newNoBtn = oldNoBtn.cloneNode(true);
                oldNoBtn.parentNode.replaceChild(newNoBtn, oldNoBtn);
                noButton = newNoBtn;
                noButton.addEventListener('click', (e) => {
                    e.stopPropagation();
                    handleNoButtonMagic();
                });
            }
        }
    }
}

slidesWrapper.addEventListener('transitionend', () => {
    resetNoButtonOnQuestionSlide();
});

prevBtn.addEventListener('click', prevSlide);
nextBtn.addEventListener('click', nextSlide);

window.addEventListener('keydown', (e) => {
    if(e.key === 'ArrowLeft') prevSlide();
    if(e.key === 'ArrowRight') nextSlide();
});

buildSlides();
resetNoButtonOnQuestionSlide();