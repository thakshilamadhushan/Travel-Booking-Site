const scriptURL = 'https://script.google.com/macros/s/AKfycbyLVQ1ELZUAye8FIQrGxpe04DPWmWL8MJirnpdkq2jrlG-nBKLptysBbi1XVoTQ3MvQCA/exec';
const form = document.forms['bookingdetails'];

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
        emailSend();
        form.reset(); // Reset the form after submission
    })
    .catch(error => {
        alert("There was an error submitting the form. Please try again.");
        console.error('Error!', error);
    });
});
