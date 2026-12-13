// Create the Web3Forms access key for stengineering825@gmail.com at https://web3forms.com/
// The access key determines the inbox that receives submissions.
const WEB3FORMS_ACCESS_KEY = "863ef37a-b041-4bf1-80e8-dcab71f90aac";

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("enquiry-form");
const statusBox = document.getElementById("form-status");
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  statusBox.className = "form-status";
  if (WEB3FORMS_ACCESS_KEY === "YOUR_WEB3FORMS_ACCESS_KEY") {
    statusBox.textContent = "Contact form setup pending: add your Web3Forms access key in script.js before testing.";
    statusBox.classList.add("error");
    return;
  }
  const submitButton = form.querySelector("button[type='submit']");
  submitButton.disabled = true;
  submitButton.textContent = "Sending...";
  try {
    const payload = Object.fromEntries(new FormData(form));
    payload.access_key = WEB3FORMS_ACCESS_KEY;
    payload.subject = "New website enquiry - ST Engineering";
    payload.from_name = "ST Engineering Website";
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!response.ok || !result.success) throw new Error(result.message || "Unable to submit enquiry.");
    form.reset();
    statusBox.textContent = "Thank you. Your enquiry has been submitted successfully.";
    statusBox.classList.add("success");
  } catch (error) {
    statusBox.textContent = error.message || "Something went wrong. Please try again.";
    statusBox.classList.add("error");
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Submit enquiry <span>→</span>';
  }
});
