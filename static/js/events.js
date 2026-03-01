document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('eventModal');
    const closeBtn = document.getElementById('closeModal');
    const modalBackdrop = modal.querySelector('.modal-backdrop');

    // Modal Elements
    const modalImage = document.getElementById('modalImage');
    const modalDate = document.getElementById('modalDate');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');

    const learnMoreBtns = document.querySelectorAll('.learn-more-btn');

    // Open Modal
    learnMoreBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();

            // Get data from button
            const title = btn.getAttribute('data-title');
            const date = btn.getAttribute('data-date');
            const image = btn.getAttribute('data-image');
            const desc = btn.getAttribute('data-desc');

            // Populate Modal
            modalTitle.textContent = title;
            modalDate.textContent = date;
            modalDesc.textContent = desc;
            modalImage.style.backgroundImage = `url('${image}')`;

            // Show Modal
            modal.classList.add('is-active');

            // Prevent body scrolling
            document.body.style.overflow = 'hidden';
        });
    });

    // Close Modal functions
    const closeModal = () => {
        modal.classList.remove('is-active');
        document.body.style.overflow = ''; // Restore scrolling
    };

    closeBtn.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', closeModal);

    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('is-active')) {
            closeModal();
        }
    });
});
