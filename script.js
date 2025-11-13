document.addEventListener('DOMContentLoaded', () => {
    const pageItems = document.querySelectorAll('.page-item');
    const header = document.querySelector('.header');
    const doneBtn = document.querySelector('.done-btn');

    const monitorIcon = `<svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0.5" y="0.5" width="22" height="22" rx="6" fill="white" stroke="#CDCDCD" stroke-opacity="0.6"/>
        <rect x="4" y="5" width="15" height="10" rx="1" fill="none" stroke="#FFFFFF" stroke-width="1.5"/>
        <path d="M8 8 L11 11 L14 8" stroke="#FFFFFF" stroke-width="1.5" fill="none"/>
    </svg>`;

    const checkIconVariant5 = `<svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0.5" y="0.5" width="22" height="22" rx="6" fill="#2469F6"/>
        <path d="M6 12 L9 15 L17 7" stroke="white" stroke-width="2" fill="none"/>
    </svg>`;

    const checkIconVariant6 = `<svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0.5" y="0.5" width="22" height="22" rx="6" fill="#5087F8"/>
        <path d="M6 12 L9 15 L17 7" stroke="white" stroke-width="2" fill="none"/>
    </svg>`;

    // Initialize icons
    pageItems.forEach(item => {
        item.querySelector('.icon').innerHTML = monitorIcon;
    });

    // Click on "All pages"
    header.addEventListener('click', () => {
        if (header.classList.contains('selected')) {
            // Deselect all
            header.classList.remove('selected');
            header.querySelector('.icon').innerHTML = monitorIcon;
            pageItems.forEach(item => {
                item.classList.remove('selected');
                item.querySelector('.icon').innerHTML = monitorIcon;
            });
        } else {
            // Select all
            header.classList.add('selected');
            header.querySelector('.icon').innerHTML = checkIconVariant5;
            pageItems.forEach(item => {
                item.classList.add('selected');
                item.querySelector('.icon').innerHTML = checkIconVariant6;
            });
        }
    });

    // Click on individual page
    pageItems.forEach(item => {
        item.addEventListener('click', () => {
            const iconDiv = item.querySelector('.icon');
            if (item.classList.contains('selected')) {
                // Deselect
                item.classList.remove('selected');
                iconDiv.innerHTML = monitorIcon;
            } else {
                // Select
                item.classList.add('selected');
                iconDiv.innerHTML = checkIconVariant5;
            }
            // Check if pages 1-4 are all selected
            const firstFourSelected = Array.from(pageItems).slice(0, 4).every(i => i.classList.contains('selected'));
            if (firstFourSelected) {
                // Select all pages
                pageItems.forEach(i => {
                    i.classList.add('selected');
                    i.querySelector('.icon').innerHTML = checkIconVariant6;
                });
                header.classList.add('selected');
                header.querySelector('.icon').innerHTML = checkIconVariant5;
            } else {
                // Check if all selected
                const allSelected = Array.from(pageItems).every(i => i.classList.contains('selected'));
                if (allSelected) {
                    header.classList.add('selected');
                    header.querySelector('.icon').innerHTML = checkIconVariant5;
                } else {
                    header.classList.remove('selected');
                    header.querySelector('.icon').innerHTML = monitorIcon;
                }
            }
        });
    });

    doneBtn.addEventListener('click', () => {
        alert('Done clicked! In a real app, this would close the dropdown.');
    });
});
