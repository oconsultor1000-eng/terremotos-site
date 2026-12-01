export const WHATSAPP_NUMBER = "5571997130121";

export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Oi! Quero um orçamento de peça. Pode me ajudar?"
)}`;

export const whatsappCategoryLink = (category: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Oi! Quero orçamento de ${category}. Pode me ajudar?`
  )}`;

export const INSTAGRAM_LINK = "https://www.instagram.com/terremotos.2";

export const GOOGLE_MAPS_LINK =
  "https://www.google.com/maps/search/Terremotos+moto+pe%C3%A7as+Porto+de+Sauipe";