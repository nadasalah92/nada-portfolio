document.addEventListener('DOMContentLoaded', function() {
    const projectButtons = document.querySelectorAll('.project-btn');
    projectButtons.forEach(button => {
        button.addEventListener('click', function() {
            const url = this.getAttribute('data-url');
            window.open(url, '_blank');
            this.style.transform = 'scale(0.97)';
            setTimeout(() => { this.style.transform = ''; }, 200);
        });
    });
});
