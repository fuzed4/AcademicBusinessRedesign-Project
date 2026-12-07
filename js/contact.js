// Contact form: this is a class project with no server,
// so instead of sending the message we just show a "thank you" note.
// Before that, we check each box and show a message under any that are wrong.

const form = document.getElementById("contact-form");
const thanks = document.getElementById("form-thanks");

// Simple email check: something@something.something
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Each field and the rule it has to pass.
// check() returns an error message, or "" if the box is fine.
const fields = [
  {
    input: document.getElementById("name"),
    check: function (value) {
      if (value === "") return "Please enter your name.";
      if (value.length < 2) return "Name must be at least 2 characters.";
      return "";
    },
  },
  {
    input: document.getElementById("email"),
    check: function (value) {
      if (value === "") return "Please enter your email.";
      if (!emailPattern.test(value)) return "Please enter a valid email, like name@example.com.";
      return "";
    },
  },
  {
    input: document.getElementById("subject"),
    check: function (value) {
      if (value === "") return "Please pick a subject.";
      return "";
    },
  },
  {
    input: document.getElementById("message"),
    check: function (value) {
      if (value === "") return "Please write a message.";
      if (value.length < 10) return "Message must be at least 10 characters.";
      return "";
    },
  },
];

// Check one field, then show or clear its error message. Returns true if it passed.
function validateField(field) {
  const message = field.check(field.input.value.trim());
  const errorBox = document.getElementById(field.input.id + "-error");

  errorBox.textContent = message;
  field.input.classList.toggle("invalid", message !== "");
  field.input.setAttribute("aria-invalid", message !== "");

  return message === "";
}

// Once a box has an error, re-check it as the person fixes it
// so the red message goes away as soon as it's correct.
fields.forEach(function (field) {
  const eventName = field.input.tagName === "SELECT" ? "change" : "input";
  field.input.addEventListener(eventName, function () {
    if (field.input.classList.contains("invalid")) validateField(field);
  });
});

form.addEventListener("submit", function (event) {
  event.preventDefault();      // stop the page from reloading
  thanks.hidden = true;

  // Check every field (not just until the first error) so all messages show at once
  const results = fields.map(validateField);
  const firstBadIndex = results.indexOf(false);

  if (firstBadIndex !== -1) {
    fields[firstBadIndex].input.focus();   // jump to the first box that needs fixing
    return;
  }

  thanks.hidden = false;       // show the thank-you message
  form.reset();                // clear the boxes
});
