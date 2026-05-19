document.addEventListener('DOMContentLoaded', () => {

    // --- Intersection Observer for Scroll Animations ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1 // Trigger when 10% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the 'visible' class to trigger CSS animation
                entry.target.classList.add('visible');
                // Unobserve once animated to prevent repeating on scroll up
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Target all elements with the 'slide-up' class
    const elementsToAnimate = document.querySelectorAll('.slide-up');
    elementsToAnimate.forEach(el => observer.observe(el));


    // --- Modal Logic ---
    const modal = document.getElementById('imageModal');
    const modalImageContainer = document.getElementById('modalImageContainer');

    // Prevent scrolling on body when modal is open
    const toggleBodyScroll = (disable) => {
        if (disable) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    };

    window.openModal = (projectId) => {
        // Clear previous images
        modalImageContainer.innerHTML = '';

        // Example: Injecting dummy images based on the project clicked
        // In a real scenario, you'd have an array of image URLs per project
        let imagesToLoad = [];
        if (projectId === 'project1') {
            imagesToLoad = [
                'https://placehold.co/800x450/a18cd1/ffffff?text=E-Commerce+Preview+1',
                'https://placehold.co/800x600/fbc2eb/ffffff?text=E-Commerce+Preview+2'
            ];
        } else if (projectId === 'project2') {
            imagesToLoad = [
                'https://placehold.co/800x450/84fab0/ffffff?text=Task+App+Preview+1',
                'https://placehold.co/800x600/8fd3f4/ffffff?text=Task+App+Preview+2'
            ];
        }

        // Create img elements and append to container
        imagesToLoad.forEach(src => {
            const img = document.createElement('img');
            img.src = src;
            img.className = 'modal-image';
            img.alt = 'Project Image';
            modalImageContainer.appendChild(img);
        });

        modal.classList.add('active');
        toggleBodyScroll(true);
    };

    window.closeModal = () => {
        modal.classList.remove('active');
        toggleBodyScroll(false);
    };

    // Close modal on Escape key press
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

});
