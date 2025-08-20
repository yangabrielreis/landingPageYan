document.getElementById('listenBtn').addEventListener('click', function() {
    window.open('https://open.spotify.com/', '_blank');
});

const form = document.getElementById('fan-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const formMessage = document.getElementById('form-message');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    formMessage.textContent = '';
    formMessage.className = '';
    nameInput.style.borderColor = 'rgba(255,255,255,0.3)';
    emailInput.style.borderColor = 'rgba(255,255,255,0.3)';

    const nameValue = nameInput.value.trim();
    const emailValue = emailInput.value.trim();

    let errors = [];

    if (nameValue === '') {
        errors.push('O campo nome é obrigatório.');
        nameInput.style.borderColor = '#ff8f8f';
    }

    if (emailValue === '') {
        errors.push('O campo e-mail é obrigatório.');
        emailInput.style.borderColor = '#ff8f8f';
    } else if (!isValidEmail(emailValue)) {
        errors.push('Por favor, insira um e-mail válido.');
        emailInput.style.borderColor = '#ff8f8f';
    }

    if (errors.length > 0) {
        formMessage.textContent = errors.join(' ');
        formMessage.classList.add('error');
    } else {
        formMessage.textContent = 'Obrigado por se inscrever!';
        formMessage.classList.add('success');
        form.reset();
    }
});

function isValidEmail(email) {
    return email.includes('@') && email.includes('.') && email.indexOf('@') < email.lastIndexOf('.');
}
