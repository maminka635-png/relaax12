// State management
let currentPage = 'home';

// Navigation function
function navigateTo(pageName) {
    // Hide current page
    const currentPageElement = document.getElementById(currentPage);
    if (currentPageElement) {
        currentPageElement.classList.remove('active');
    }

    // Show new page
    const newPageElement = document.getElementById(pageName);
    if (newPageElement) {
        newPageElement.classList.add('active');
    }

    // Update navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        if (link.dataset.page === pageName) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Update current page
    currentPage = pageName;

    // Close mobile menu if open
    const nav = document.getElementById('mainNav');
    if (nav) {
        nav.classList.remove('open');
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Mobile menu toggle
function toggleMobileMenu() {
    const nav = document.getElementById('mainNav');
    if (nav) {
        nav.classList.toggle('open');
    }
}

// Form submission handler
async function handleFormSubmit(event) {
    event.preventDefault();

    // Get form values
    const form = document.getElementById('contactForm');
    const formData = new FormData(form);

    // Basic validation
    const requiredFields = ['name', 'email', 'phone', 'message'];
    for (const field of requiredFields) {
        if (!formData.get(field)) {
            alert('Prosím vyplňte všechna povinná pole.');
            return;
        }
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.innerText;
    submitBtn.disabled = true;
    submitBtn.innerText = 'Odesílám...';

    const successMessage = document.getElementById('successMessage');
    const errorMessage = document.getElementById('errorMessage');

    // Hide previous messages
    if (successMessage) successMessage.classList.remove('show');
    if (errorMessage) errorMessage.classList.remove('show');

    try {
        const response = await fetch('contact.php', {
            method: 'POST',
            body: formData
        });

        const result = await response.json();

        if (result.status === 'success') {
            // Show success message
            if (successMessage) successMessage.classList.add('show');
            form.reset();

            // Hide success message after 5 seconds
            setTimeout(() => {
                successMessage.classList.remove('show');
            }, 5000);
        } else {
            throw new Error(result.message || 'Chyba při odesílání.');
        }
    } catch (error) {
        console.error('Error:', error);
        if (errorMessage) {
            errorMessage.innerText = 'Chyba při odesílání formuláře: ' + error.message;
            errorMessage.classList.add('show');
        } else {
            alert('Chyba při odesílání formuláře. Prosím zkuste to později nebo zavolejte.');
        }
    } finally {
        submitBtn.disabled = false;
        submitBtn.innerText = originalBtnText;
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Set initial active page
    navigateTo('home');
});
