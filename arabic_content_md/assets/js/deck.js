(() => {
  'use strict';

  const COURSE_TITLE = 'هندسة الأوامر والاستخدام المسؤول للذكاء الاصطناعي';
  const EXPECTED_DAYS = 5;
  const MINUTES_PER_DAY = 300;

  const deck = document.querySelector('#training-deck');
  const controls = document.querySelector('.deck-controls');
  const progress = document.querySelector('.progress');
  const progressFill = document.querySelector('[data-progress]');
  const counter = document.querySelector('[data-counter]');
  const previousButton = document.querySelector('[data-prev]');
  const nextButton = document.querySelector('[data-next]');
  const fullscreenButton = document.querySelector('[data-fullscreen]');
  const daySelector = document.querySelector('#day-selector');
  const digits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

  const arabicNumber = value => String(value).replace(/\d/g, digit => digits[Number(digit)]);
  const registry = window.AI_TRAINING_DAYS || {};
  const days = Object.values(registry).sort((first, second) => first.id - second.id);

  const requiredElements = [deck, controls, progress, progressFill, counter, previousButton, nextButton, fullscreenButton, daySelector];
  const dayIdsAreValid = days.every((day, index) => day.id === index + 1);
  const dayDataAreValid = days.every(day => {
    const agendaTotal = Array.isArray(day.agenda)
      ? day.agenda.reduce((total, item) => total + Number(item.minutes || 0), 0)
      : 0;
    return day.minutes === MINUTES_PER_DAY
      && agendaTotal === MINUTES_PER_DAY
      && Array.isArray(day.slides)
      && day.slides.length > 0
      && day.slides.every(slide => typeof slide === 'string' && slide.trim());
  });

  if (requiredElements.some(element => !element) || days.length !== EXPECTED_DAYS || !dayIdsAreValid || !dayDataAreValid) {
    const message = Object.assign(document.createElement('div'), {
      className: 'error-message',
      textContent: 'تعذر تحميل البرنامج أو أن بيانات أحد الأيام غير مكتملة. راجع ملفات الأيام الخمسة ثم أعد فتح الصفحة.'
    });
    if (deck) deck.replaceChildren(message);
    else document.body.append(message);
    return;
  }

  const records = days.flatMap(day => day.slides.map((content, dayIndex) => ({ day, dayIndex, content })));
  const dayStarts = new Map();
  let runningStart = 0;

  for (const day of days) {
    dayStarts.set(day.id, runningStart);
    runningStart += day.slides.length;

    const option = document.createElement('option');
    option.value = String(day.id);
    option.textContent = `${day.label} — ${day.theme}`;
    daySelector.append(option);
  }

  let activeIndex = 0;
  let touchStartX = null;

  const readHash = () => {
    const params = new URLSearchParams(location.hash.slice(1));
    const dayId = Number(params.get('day'));
    const slideNumber = Number(params.get('slide'));
    const selectedDay = days.find(item => item.id === dayId);

    if (!selectedDay || !Number.isInteger(slideNumber) || slideNumber < 1) return 0;
    const dayStart = dayStarts.get(dayId);
    return dayStart + Math.min(selectedDay.slides.length, slideNumber) - 1;
  };

  const writeHash = record => {
    const nextHash = `#day=${record.day.id}&slide=${record.dayIndex + 1}`;
    if (location.hash !== nextHash) history.replaceState(null, '', nextHash);
  };

  const createSlide = record => {
    const slide = document.createElement('section');
    slide.className = 'slide';
    slide.dataset.day = String(record.day.id);
    slide.dataset.slide = String(record.dayIndex + 1);
    slide.setAttribute('role', 'group');
    slide.setAttribute('aria-roledescription', 'شريحة');
    slide.innerHTML = [
      '<div class="slide-brand-logos" aria-hidden="true">',
      '<img src="assets/img/sdaia.svg" alt="">',
      '<img src="assets/img/academy.svg" alt="">',
      '</div>',
      '<div class="slide-content">',
      record.content,
      '</div>'
    ].join('');

    if (!slide.querySelector('.footer')) {
      slide.insertAdjacentHTML('beforeend', `<div class="footer"><span>${COURSE_TITLE}</span><span>${record.day.label}</span></div>`);
    }
    return slide;
  };

  const render = (nextIndex, updateHash = true) => {
    activeIndex = Math.max(0, Math.min(records.length - 1, nextIndex));
    const record = records[activeIndex];
    const slide = createSlide(record);

    deck.replaceChildren(slide);
    slide.append(controls, progress);

    const dailyProgress = ((record.dayIndex + 1) / record.day.slides.length) * 100;
    counter.textContent = `${record.day.label} · ${arabicNumber(record.dayIndex + 1)} / ${arabicNumber(record.day.slides.length)}`;
    progressFill.style.width = `${dailyProgress}%`;
    progress.setAttribute('role', 'progressbar');
    progress.setAttribute('aria-valuemin', '1');
    progress.setAttribute('aria-valuemax', String(record.day.slides.length));
    progress.setAttribute('aria-valuenow', String(record.dayIndex + 1));
    daySelector.value = String(record.day.id);
    previousButton.disabled = activeIndex === 0;
    nextButton.disabled = activeIndex === records.length - 1;

    const accessibleLabel = `${record.day.label}: الشريحة ${record.dayIndex + 1} من ${record.day.slides.length}`;
    slide.setAttribute('aria-label', accessibleLabel);
    deck.setAttribute('aria-label', accessibleLabel);
    document.title = `${record.day.label} · ${record.dayIndex + 1}/${record.day.slides.length} — ${COURSE_TITLE}`;

    if (updateHash) writeHash(record);
  };

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (deck.requestFullscreen) await deck.requestFullscreen();
    } catch (_) {
      // The deck stays fully usable when the browser blocks fullscreen.
    }
  };

  previousButton.addEventListener('click', () => render(activeIndex - 1));
  nextButton.addEventListener('click', () => render(activeIndex + 1));
  fullscreenButton.addEventListener('click', toggleFullscreen);
  daySelector.addEventListener('change', event => render(dayStarts.get(Number(event.target.value))));
  window.addEventListener('hashchange', () => render(readHash(), false));

  document.addEventListener('fullscreenchange', () => {
    const fullscreenActive = Boolean(document.fullscreenElement);
    fullscreenButton.title = fullscreenActive ? 'الخروج من ملء الشاشة' : 'ملء الشاشة';
    fullscreenButton.setAttribute('aria-label', fullscreenButton.title);
  });

  document.addEventListener('keydown', event => {
    if (event.target.closest('button, select, input, textarea, [contenteditable="true"]')) return;

    if (['ArrowLeft', 'ArrowDown', 'PageDown', ' '].includes(event.key)) {
      event.preventDefault();
      render(activeIndex + 1);
    } else if (['ArrowRight', 'ArrowUp', 'PageUp'].includes(event.key)) {
      event.preventDefault();
      render(activeIndex - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      render(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      render(records.length - 1);
    } else if (event.key.toLowerCase() === 'f') {
      event.preventDefault();
      toggleFullscreen();
    }
  });

  deck.addEventListener('touchstart', event => {
    touchStartX = event.changedTouches[0]?.clientX ?? null;
  }, { passive: true });

  deck.addEventListener('touchend', event => {
    if (touchStartX === null) return;
    const distance = (event.changedTouches[0]?.clientX ?? touchStartX) - touchStartX;
    touchStartX = null;
    if (Math.abs(distance) < 45) return;
    render(activeIndex + (distance < 0 ? 1 : -1));
  }, { passive: true });

  render(readHash());
})();
