document.addEventListener('DOMContentLoaded', function() {
    const navItems = document.querySelectorAll('.nav-item');
    const projectContents = document.querySelectorAll('.project-content');

    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            const projectId = this.getAttribute('data-project');
            
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            
            projectContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === projectId) {
                    content.classList.add('active');
                }
            });
        });
    });
});