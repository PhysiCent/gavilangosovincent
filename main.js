const menuIcon = document.querySelector('#menu-icon');
const naviLinks = document.querySelector('.nav-list');

menuIcon.onclick = () => {
    naviLinks.classList.toggle('active');
}

naviLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => naviLinks.classList.remove('active'));
});