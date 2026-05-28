addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('.form');
    const nameInput = document.querySelector('#name');
    const emailInput = document.querySelector('#email');
    const messageInput = document.querySelector('#message');
    const submitButton = document.querySelector('#submit');


form.addEventListener('submit', function(event) {
    event.preventDefault();
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (name === '' || email === '' || message === '') {
        alert('Please fill in all fields.');
        return;
    }
    alert('Form submitted successfully!');
    form.reset();
    });
});

