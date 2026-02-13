window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('buffer-screen').style.opacity = '0';
        setTimeout(() => {
            document.getElementById('buffer-screen').style.display = 'none';
            document.getElementById('main-header').classList.remove('hidden');
            document.getElementById('main-container').classList.remove('hidden');
            document.getElementById('main-header').classList.add('revealed');
            document.getElementById('main-container').classList.add('revealed');
            revealElement(document.getElementById('step1'));
        }, 500);
    }, 3000);
});

let selectedDate = null;
buildFebruaryCalendar();

function playLoveSong() {
    const song = document.getElementById('loveSong');
    if (!song) {
        return;
    }

    song.play().catch(() => {
        alert('Tap again to play music.');
    });
}

function revealElement(element) {
    element.classList.remove('hidden');
    requestAnimationFrame(() => {
        element.classList.add('revealed');
    });
}

function hideElement(element) {
    element.classList.remove('revealed');
    element.classList.add('hidden');
}

function toggleMenu() {
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    sidebar.classList.toggle('active');
    backdrop.classList.toggle('active');
}

document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') {
        return;
    }

    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    sidebar.classList.remove('active');
    backdrop.classList.remove('active');
});

function calculateLove() {
    const name = document.getElementById('herName').value;
    if (!name) {
        alert('Please enter her name first! 🌹');
        return;
    }

    playLoveSong();

    hideElement(document.getElementById('step1'));
    revealElement(document.getElementById('step2'));

    let count = 0;
    const target = Math.floor(Math.random() * 5) + 94;
    const fill = document.getElementById('fill');
    const pct = document.getElementById('percent');

    const timer = setInterval(() => {
        count++;
        fill.style.width = count + '%';
        pct.innerText = count + '% Match';
        if (count >= target) {
            clearInterval(timer);
            setTimeout(() => {
                hideElement(document.getElementById('step2'));
                revealElement(document.getElementById('step3'));
            }, 1000);
        }
    }, 45);
}

const noBtn = document.getElementById('noBtn');
noBtn.addEventListener('mouseover', () => {
    const maxX = Math.max(40, window.innerWidth - 150);
    const maxY = Math.max(90, window.innerHeight - 100);
    noBtn.style.position = 'fixed';
    noBtn.style.left = Math.random() * maxX + 'px';
    noBtn.style.top = Math.random() * maxY + 'px';
});

function showFinal() {
    hideElement(document.getElementById('step3'));
    revealElement(document.getElementById('step4'));
}

function openCalendarStep() {
    hideElement(document.getElementById('step4'));
    revealElement(document.getElementById('step5'));
}

function buildFebruaryCalendar() {
    const daysContainer = document.getElementById('calendarDays');
    if (!daysContainer) {
        return;
    }

    daysContainer.innerHTML = '';

    for (let i = 1; i <= 28; i++) {
        const dayBtn = document.createElement('button');
        dayBtn.type = 'button';
        dayBtn.className = 'day-cell';
        dayBtn.innerText = i;
        dayBtn.setAttribute('aria-label', `Choose February ${i}, 2026`);
        dayBtn.addEventListener('click', () => selectDate(i));
        daysContainer.appendChild(dayBtn);
    }
}

function selectDate(day) {
    selectedDate = `February ${day}, 2026`;
    const days = document.querySelectorAll('.day-cell');
    days.forEach((button) => {
        if (button.innerText === String(day)) {
            button.classList.add('active');
        } else {
            button.classList.remove('active');
        }
    });

    const status = document.getElementById('dateStatus');
    status.innerText = `Selected: ${selectedDate} ❤️`;
    document.getElementById('confirmDateBtn').disabled = false;
}

function confirmDate() {
    if (!selectedDate) {
        return;
    }
    document.getElementById('dateStatus').innerText = `Perfect! Our date is fixed for ${selectedDate} 💖`;
    document.getElementById('meetText').innerText = `We will meet on ${selectedDate} 💖`;
    setTimeout(() => {
        hideElement(document.getElementById('step5'));
        revealElement(document.getElementById('step6'));
    }, 450);
}

function goHome() {
    hideElement(document.getElementById('step6'));
    revealElement(document.getElementById('step1'));

    selectedDate = null;
    document.getElementById('herName').value = '';
    document.getElementById('fill').style.width = '0%';
    document.getElementById('percent').innerText = '0%';
    document.getElementById('dateStatus').innerText = 'No date selected yet.';
    document.getElementById('confirmDateBtn').disabled = true;
    document.querySelectorAll('.day-cell').forEach((button) => button.classList.remove('active'));

    noBtn.style.position = 'absolute';
    noBtn.style.left = '';
    noBtn.style.top = '';
}

function spawnHeart() {
    const field = document.getElementById('heart-field');
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.innerText = Math.random() > 0.6 ? '❤' : '♡';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = 12 + Math.random() * 18 + 'px';
    heart.style.animationDuration = 4.5 + Math.random() * 3 + 's';
    field.appendChild(heart);
    setTimeout(() => {
        heart.remove();
    }, 8000);
}

setInterval(spawnHeart, 420);
