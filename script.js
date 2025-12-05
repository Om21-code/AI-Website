document.addEventListener('DOMContentLoaded', () => {
            const navLinks = document.getElementById('navLinks');
            const menuToggle = document.querySelector('.menu-toggle');
            const links = navLinks.querySelectorAll('a');
            function handleToggle() {
                navLinks.classList.toggle('open');
                menuToggle.classList.toggle('is-active');
            }

            menuToggle.addEventListener('click', handleToggle);
            links.forEach(link => {
                link.addEventListener('click', () => {
                    if (navLinks.classList.contains('open')) {
                        handleToggle();
                    }
                });
            });
        });