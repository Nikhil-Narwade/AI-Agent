document.addEventListener('DOMContentLoaded', () => {
    const userForm = document.getElementById('user-form');
    const introPage = document.getElementById('intro-page');
    const selectionPage = document.getElementById('selection-page');
    const container = document.querySelector('.container');
    const backButton = document.getElementById('back-button');

    // Placeholders - TO BE UPDATED BY USER
    const WHATSAPP_LINK = "https://chat.whatsapp.com/E20xx72poAN33kayH4rxvn?mode=gi_t";
    const TELEGRAM_LINK = "https://www.genspark.ai/agents?type=custom_super_agent&agent_id=364f0cf1-f193-4903-b0ed-6d852f5ee10f";

    document.getElementById('whatsapp-link').href = WHATSAPP_LINK;
    document.getElementById('telegram-link').href = TELEGRAM_LINK;

    userForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get values (In a real app, you'd send these to a backend)
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;

        if (name && email && phone) {
            // Transition to next page
            goToSelection();
        }
    });

    backButton.addEventListener('click', () => {
        goToIntro();
    });

    function goToSelection() {
        introPage.classList.remove('active');
        // Wait for CSS transition if we were using one, but for display swap:
        setTimeout(() => {
            introPage.style.display = 'none';
            selectionPage.style.display = 'block';

            // Add wide class to container for the grid layout
            container.classList.add('wide');

            // Small delay to allow display:block to render before adding active class for opacity transition
            setTimeout(() => {
                selectionPage.classList.add('active');
            }, 50);
        }, 500); // Match CSS transition time roughly
    }

    function goToIntro() {
        selectionPage.classList.remove('active');
        container.classList.remove('wide');

        setTimeout(() => {
            selectionPage.style.display = 'none';
            introPage.style.display = 'block';

            setTimeout(() => {
                introPage.classList.add('active');
            }, 50);
        }, 500);
    }
});
