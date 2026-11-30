/** Site-wide settings that are not language specific. */
export const site = {
  name: 'Viktoria',
  /** WhatsApp Business number, as displayed. */
  whatsappDisplay: '+33 7 75 25 42 57',
  /** Same number in the format wa.me expects: digits only, with country code. */
  whatsappNumber: '33775254257',
} as const;

export const whatsappUrl = `https://wa.me/${site.whatsappNumber}`;
