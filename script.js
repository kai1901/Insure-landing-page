const menuBtn = document.getElementById('menu-btn');
const navMenu = document.getElementById('nav-menu');
const menuIcon = document.getElementById('menu-icon');

menuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');

    if(navMenu.classList.contains('active')) {
        menuIcon.src = './images/icon-close.svg';
        document.body.style.overflow = 'hidden';
    } else {
        menuIcon.src = './images/icon-hamburger.svg';
        document.body.style.overflow = 'auto';
    }
});