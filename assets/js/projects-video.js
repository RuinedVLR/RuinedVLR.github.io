// Видео в превью проектов играет только пока курсор над картинкой (или фокус на ссылке)
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.project-card .thumb').forEach(thumb => {
    const v = thumb.querySelector('.project-video');
    if (!v) return;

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

    const start = () => {
      ensureSources();
      v.play().catch(() => {/* silent */});
    };

    // load() сбрасывает видео, и снова показывается poster
    const stop = () => {
      v.pause();
      if (v.querySelector('source')) v.load();
    };

    thumb.addEventListener('mouseenter', start);
    thumb.addEventListener('mouseleave', stop);
    thumb.addEventListener('focus', start);
    thumb.addEventListener('blur', stop);
  });
});
