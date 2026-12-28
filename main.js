const menuIcon = document.querySelector('#menu-icon');
const naviLinks = document.querySelector('.nav-list');

menuIcon.onclick = () => {
    naviLinks.classList.toggle('active');
}