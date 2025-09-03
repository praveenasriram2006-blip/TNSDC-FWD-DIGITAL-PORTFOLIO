// Modal functionality
const modal = document.querySelector('.modal');
const portfolioItems = document.querySelectorAll('.portfolio-item');

portfolioItems.forEach((item) => {
    item.addEventListener('click', () => {
        const projectId = item.dataset.projectId;
        const projectDetails = document.querySelector(`.project-details[data-project-id="${projectId}"]`);
        modal.innerHTML = projectDetails.innerHTML;
        modal.style.display = 'block';
    });
});

// Close modal
const closeModal = document.querySelector('.close-modal');
closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Filter functionality
const filterButtons = document.querySelectorAll('.filter-button');
const portfolioContainer = document.querySelector('.portfolio-container');

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const filterValue = button.dataset.filterValue;
        const portfolioItems = portfolioContainer.children;
        Array.from(portfolioItems).forEach((item) => {
            if (item.dataset.category === filterValue || filterValue === 'all') {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// Animation
const portfolioItemImages = document.querySelectorAll('.portfolio-item img');

portfolioItemImages.forEach((image) => {
    image.addEventListener('mouseover', () => {
        image.style.transform = 'scale(1.1)';
        image.style.transition = 'transform 0.3s ease-in-out';
    });
    image.addEventListener('mouseout', () => {
        image.style.transform = 'scale(1)';
    });
});