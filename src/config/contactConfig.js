import { formatINR } from '../utils/formatters';

/**
 * CENTRAL CONTACT & WHATSAPP CONFIGURATION
 * Jewellery shop owners can update these values in one place.
 */
export const CONTACT_CONFIG = {
  brandName: 'Shree Jewels',
  tagline: 'Timeless Elegance',
  subTagline: 'Crafted with Love. Designed for You.',
  // Demo placeholder number (replace with your WhatsApp Business number with country code, no '+' or spaces)
  whatsappBusinessNumber: '910000000000',
  address: '123 Jewellery Market, Kolkata, West Bengal, India.',
  phone: '12345678',
  email: 'info@shreejewels.example',
  hours: 'Mon – Sun: 10:30 AM – 8:30 PM',
};

export function generateWhatsAppEnquiryMessage({ customer, items, total }) {
  const productLines = items
    .map((item) => {
      const unitLabel = item.quantity > 1 ? ' each' : '';
      return `${item.name}\nQuantity: ${item.quantity}\nPrice: ${formatINR(item.price)}${unitLabel}`;
    })
    .join('\n\n');

  const optionalTime = customer.preferredTime
    ? `\nPreferred Contact Time: ${customer.preferredTime}`
    : '';

  const additionalMsg = customer.message?.trim()
    ? customer.message.trim()
    : 'Please share more details and availability.';

  return [
    `Hello ${CONTACT_CONFIG.brandName}!`,
    'I would like to enquire about the following jewellery products.',
    '',
    'CUSTOMER DETAILS',
    `Name: ${customer.fullName.trim()}`,
    `Phone: ${customer.phone.trim()}`,
    `Address: ${customer.address.trim()}`,
    `City: ${customer.city.trim()}`,
    `PIN Code: ${customer.pincode.trim()}${optionalTime}`,
    '',
    'PRODUCT ENQUIRY',
    productLines,
    '',
    `Estimated Total: ${formatINR(total)}`,
    '',
    'Additional Message:',
    additionalMsg,
    '',
    'I am interested in these products. Please contact me regarding availability and purchase.',
    'Thank you!',
  ].join('\n');
}

export function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${CONTACT_CONFIG.whatsappBusinessNumber}?text=${encoded}`;
}
