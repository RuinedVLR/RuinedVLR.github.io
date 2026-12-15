// Видео в превью проектов плавно проявляется и играет только пока курсор над картинкой (или фокус на ссылке)
document.addEventListener('DOMContentLoaded', function() {
  const FADE_MS = 1000; // должно совпадать с opacity-transition в projects.css

  document.querySelectorAll('.project-card .thumb').forEach(thumb => {
    const v = thumb.querySelector('.project-video');
    if (!v) return;

    // Картинка-заглушка под видео, чтобы при затухании видео было что показывать
    const poster = v.getAttribute('poster');
    if (poster) {
      const img = document.createElement('img');
      img.className = 'project-media';
      img.src = poster;
      img.alt = '';
      img.setAttribute('aria-hidden', 'true');
      thumb.insertBefore(img, v);
    }

    let hovered = false;
    let resetTimer = null;

    // Подставляем источники при первом наведении (preload="none" — до этого ничего не грузится)
    const ensureSources = () => {
      if (v.querySelector('source')) return;
      const webm = v.dataset.srcWebm;
      const mp4 = v.dataset.srcMp4;
      if (webm) {
        const s = document.createElement('source');
        s.src = webm; s.type = 'video/webm';
        v.appendChild(s);
      }
      if (mp4) {
        const s = document.createElement('source');
        s.src = mp4; s.type = 'video/mp4';
        v.appendChild(s);
      }
      v.load();
    };

    // Проявляем видео, когда оно реально пошло, а не пока грузится
    v.addEventListener('playing', () => {
      if (hovered) v.classList.add('is-playing');
    });

    const start = () => {
      hovered = true;
      clearTimeout(resetTimer);
      ensureSources();
      // если видео ещё играло (курсор вернулся во время затухания), 'playing' не сработает снова
      if (!v.paused && v.readyState >= 2) v.classList.add('is-playing');
      v.play().catch(() => {/* silent */});
    };

    const stop = () => {
      hovered = false;
      v.classList.remove('is-playing');
      clearTimeout(resetTimer);
      // после затухания останавливаем и сбрасываем видео (load() возвращает начало)
      resetTimer = setTimeout(() => {
        v.pause();
        if (v.querySelector('source')) v.load();
      }, FADE_MS);
    };

    thumb.addEventListener('mouseenter', start);
    thumb.addEventListener('mouseleave', stop);
    thumb.addEventListener('focus', start);
    thumb.addEventListener('blur', stop);
  });
});
