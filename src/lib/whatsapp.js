export const WHATSAPP_NUMBER = "201001549749";

export function buildOrderMessage(productName, priceText, sizeLabel = null) {
  let msg = `السلام عليكم، عايز أطلب:\n`;
  
  // Icon based on category or generic
  const icon = productName.toLowerCase().includes('بيتزا') ? '🍕' : '🍔';
  
  msg += `${icon} الصنف: ${productName}\n`;
  
  if (sizeLabel) {
    msg += `📏 الحجم: ${sizeLabel}\n`;
  }
  
  msg += `💰 السعر: ${priceText}`;
  
  return encodeURIComponent(msg);
}

export function whatsappOrderUrl(productName, priceText, sizeLabel = null) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${buildOrderMessage(
    productName,
    priceText,
    sizeLabel
  )}`;
}

export function whatsappGeneralUrl(text = "السلام عليكم، عايز أسأل عن الطلبات") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
