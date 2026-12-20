/**
 * Modular configuration for the Shree Jewels Virtual Showroom Walkthrough.
 * Swap `gateImage`, `corridorImage`, or `hostMedia` (image/video) in one place.
 */

export const SHOWROOM_ASSETS = {
  gateImage: '/images/showroom-gate.jpg',
  corridorImage: '/images/showroom-corridor.jpg',
  welcomeHostMedia: {
    imageSrc: '/images/showroom-welcome.jpg',
    videoSrc: null, // Optional MP4/WebM loop for pre-rendered lifelike host motion
    alt: 'Shree Jewels showroom hosts welcoming guests with a warm Namaste',
  },
};

export const COUNTER_STOPS = [
  {
    id: 'counter-1',
    number: '01',
    shortLabel: 'Bridal Vault',
    title: 'Royal Bridal & Kundan Vault',
    subtitle: 'Hand-set Polki chokers, bridal haars & heirloom maang tikkas',
    shopLink: '/bridal',
    hostGestureSide: 'left',
    hostNote: 'Presenting our signature bridal trousseaus',
    productIds: ['sj-103', 'sj-102'],
  },
  {
    id: 'counter-2',
    number: '02',
    shortLabel: 'Heritage Gold',
    title: '22K Heritage & Temple Craft',
    subtitle: 'Sculpted Nakshi temple necklaces, carved kadas & gold chains',
    shopLink: '/necklaces',
    hostGestureSide: 'right',
    hostNote: '22K BIS 916 hallmarked karigar artistry',
    productIds: ['sj-105', 'sj-107'],
  },
  {
    id: 'counter-3',
    number: '03',
    shortLabel: 'Diamond Salon',
    title: 'IGI Certified Diamond Salon',
    subtitle: 'VVS-EF solitaire rings, pendants, earrings & bracelets',
    shopLink: '/shop',
    hostGestureSide: 'left',
    hostNote: 'Certified brilliance in 18K rose & yellow gold',
    productIds: ['sj-108', 'sj-101'],
  },
  {
    id: 'counter-4',
    number: '04',
    shortLabel: 'Grand Finale',
    title: 'Signature Statement Finale',
    subtitle: 'Heirloom mangalsutras, temple jhumkas & collector editions',
    shopLink: '/shop',
    hostGestureSide: 'right',
    hostNote: 'Private viewings available at our Kolkata salon',
    productIds: ['sj-106', 'sj-104'],
  },
];
