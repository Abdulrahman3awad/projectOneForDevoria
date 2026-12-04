
const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');

menuToggle.addEventListener('click', () => {

    mobileMenu.classList.toggle('show');

    const isOpen = mobileMenu.classList.contains('show');

    menuToggle.setAttribute('aria-expanded', isOpen);

    menuToggle.querySelector('.material-icons').textContent =
        isOpen ? 'close' : 'menu';

});


// Close menu after clicking a link
const mobileLinks = document.querySelectorAll('.mobile-menu a');

mobileLinks.forEach(link => {

    link.addEventListener('click', () => {

        mobileMenu.classList.remove('show');

        menuToggle.setAttribute('aria-expanded', 'false');

        menuToggle.querySelector('.material-icons').textContent = 'menu';

    });

});
