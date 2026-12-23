// DEMO CONFIGURATION
// Replace this with the real boutique WhatsApp number, including country code.
// Example India: 919876543210 (do not include + or spaces)
const WHATSAPP_NUMBER = "919876543210";

document.getElementById("leadForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const formData = new FormData(this);
  const message = [
    "New enquiry for Ahalya's Boutique",
    "Name: " + formData.get("name"),
    "Phone: " + formData.get("phone"),
    "Email: " + (formData.get("email") || "Not provided"),
    "Interested in: " + formData.get("requirement"),
    "Message: " + (formData.get("message") || "Not provided")
  ].join("\\n");

  const whatsappUrl = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
  window.open(whatsappUrl, "_blank", "noopener");
  document.getElementById("formStatus").textContent =
    "Your enquiry is being opened in WhatsApp. Please press Send there to submit it.";
});
