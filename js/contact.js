// Contact form: this is a class project with no server,
// so instead of sending the message we just show a "thank you" note.

const form = document.getElementById("contact-form");
const thanks = document.getElementById("form-thanks");

form.addEventListener("submit", function (event) {
  event.preventDefault();      // stop the page from reloading
  thanks.hidden = false;       // show the thank-you message
  form.reset();                // clear the boxes
});
