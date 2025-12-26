const scriptURL = 'https://script.google.com/macros/s/AKfycbzADujf2F_0Kb78Jcvrywrn7FPH3UYq6VZB4ZG5MZqXcSWuPa_dfC-7SGc5EwVr3vwnew/exec';
const form = document.forms['storyForm'];

form.addEventListener('submit', e => {
    e.preventDefault(); // Prevent default form submission behavior

    fetch(scriptURL, { method: 'POST', body: new FormData(form) })
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.text();
    })
    .then(() => {
        alert("Thank you! Your form has been submitted successfully.");
        form.reset(); // Reset the form after submission
    })
    .catch(error => {
        alert("There was an error submitting the form. Please try again.");
        console.error('Error!', error);
    });
});