// The contact form. The address is put together here, so that it is not in the page for spam bots.
document.getElementById('contactform')
    .setAttribute('action', 'https://formspree.io/' + 'thomas_loch' + '@' + 'hotmail' + '.' + 'com');

// The trace on the bar ends at the section you are reading
const links = [...document.querySelectorAll('.board-bar nav a')];
const sections = links.map(link => document.querySelector(link.hash));

function markSection() {
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    let current = -1;
    sections.forEach((section, i) => {
        if (section.getBoundingClientRect().top <= innerHeight * 0.35) current = i;
    });
    if (atEnd) current = sections.length - 1;
    links.forEach((link, i) => {
        if (i === current) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
    });
}
addEventListener('scroll', markSection, { passive: true });
addEventListener('resize', markSection);
markSection();

// A photo or video opens large. Without this script the link just opens it.
const viewer = document.querySelector('.viewer');
const stage = viewer.querySelector('.viewer-stage');
const shots = [...document.querySelectorAll('.shots a')];
let shown = 0;

function show(i) {
    shown = (i + shots.length) % shots.length;
    const shot = shots[shown];
    const caption = shot.querySelector('.caption');
    const text = caption ? caption.textContent : shot.querySelector('img').alt;
    const video = shot.href.match(/youtu\.be\/([\w-]+)/);
    const item = document.createElement(video ? 'iframe' : 'img');
    if (video) {
        item.title = text;
        item.allow = 'autoplay; fullscreen';
        item.src = 'https://www.youtube-nocookie.com/embed/' + video[1] + '?autoplay=1';
    } else {
        item.alt = text;
        item.src = shot.href;
    }
    stage.replaceChildren(item);
    viewer.querySelector('.viewer-caption').textContent = text;
    viewer.querySelector('.viewer-count').textContent = (shown + 1) + ' / ' + shots.length;
}

shots.forEach((shot, i) => shot.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    show(i);
    viewer.showModal();
}));

viewer.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (button && button.dataset.step) show(shown + Number(button.dataset.step));
    else if (button || event.target === viewer) viewer.close();
});
viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(shown - 1);
    if (event.key === 'ArrowRight') show(shown + 1);
});
// Emptying the stage also stops a video
viewer.addEventListener('close', () => stage.replaceChildren());
