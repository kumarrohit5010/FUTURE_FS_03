import { MessageCircle } from "lucide-react";

function WhatsAppButton() {
  const phone = "9817705010"; // Replace with the café's WhatsApp number

  return (
    <a
      className="whatsapp-button"
      href={`https://wa.me/${phone}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Cozy Cup on WhatsApp"
    >
      <MessageCircle size={25} />
    </a>
  );
}

export default WhatsAppButton;