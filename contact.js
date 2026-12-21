// Sends the contact form in the background and shows a thank-you message,
// so visitors stay on the page. Without JavaScript the form still works
// as a normal form post to Formspree.

const form = document.querySelector(".contact-form");
const status = form.querySelector(".form-status");
const button = form.querySelector("button[type=submit]");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  button.disabled = true;
  button.textContent = "Sending…";
  status.className = "form-status";
  status.textContent = "";

  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    });
    if (!response.ok) throw new Error("Send failed");
    form.reset();
    status.classList.add("success");
    status.textContent = "Thanks! Your message has been sent.";
  } catch {
    status.classList.add("error");
    status.textContent = "Sorry, your message couldn't be sent. Please try again in a moment.";
  } finally {
    button.disabled = false;
    button.textContent = "Send message";
  }
});
