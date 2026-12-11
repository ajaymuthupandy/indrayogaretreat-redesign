export const WA = 'https://wa.me/6282342517478';
export const waMsg = (t: string) => `${WA}?text=${encodeURIComponent(t)}`;
export const EMAIL = 'info@indrayogaretreat.com';
export const PHONES = ['+62 823-4251-7478', '+62 857-9262-7598', '+62 815-2910-0370'];
export const ADDRESS = 'Jl. Sesandan, Megati, Selemadeg Timur, Tabanan, Bali';
export const IG = 'https://www.instagram.com/indrayogaretreat/';
export const FB = 'https://www.facebook.com/share/1ARRaRFFfv/';

export const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'rooms', label: 'Rooms' },
  { id: 'activities', label: 'Activities' },
  { id: 'advantages', label: 'Why Stay' },
  { id: 'founder', label: 'Our Founder' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export const ROOMS = [
  { name: 'Arjuna 1', tag: 'Private Room', img: '/img/single-sharedroom.webp', text: 'Our premium room with bathtub, full amenities and a private terrace seating area.' },
  { name: 'Arjuna 2 & 3', tag: 'Private Room', img: '/img/twinroom.webp', text: 'Comfortable private rooms with modern shower and complete amenities.' },
  { name: 'Villa Package', tag: 'Retreat Package', img: '/img/gallery7.webp', text: 'For solo travellers or groups, with our full retreat programme included.' },
];

export const ACTIVITIES = [
  { name: 'Yoga & Meditation', img: '/img/gallery1.webp', text: 'Daily practice in the open-air shala, facing the jungle.' },
  { name: 'Waterfall Trekking', img: '/img/gallery5.webp', text: 'Guided walks to hidden waterfalls and cool river pools.' },
  { name: 'Spiritual Healing', img: '/img/founder7.webp', text: 'Traditional Balinese healing and temple ceremonies.' },
  { name: 'Balinese Massage', img: '/img/gallery4.webp', text: 'Restorative bodywork rooted in island tradition.' },
  { name: 'Scenic Views', img: '/img/gallery19.webp', text: 'Terraced rice paddies and fresh mountain air all around.' },
  { name: 'Restaurant & Gazebos', img: '/img/gallery21.webp', text: 'Fresh local food and riverside gazebos to rest in.' },
];

export const FOUNDER_IMGS = ['founder2-portrait', 'founder6', 'founder7', 'founder1', 'founder4', 'founder3'].map((f) => `/img/${f}.webp`);

const GALLERY_ALTS = [
  'Yoga pavilion in the garden', 'Beach yoga session', 'Making Balinese offerings', 'Partner yoga practice', 'Waterfall swim',
  'Beach yoga flow', 'Villa on the hill', 'Rice terraces', 'Paddy fields by the road', 'Garden path to the rooms',
  'Villa grounds', 'Rice paddy and temple gate', 'Garden lawn', 'Jungle lawn', 'Temple shrine in the garden',
  'Bungalow among the trees', 'Bungalow garden', 'Villas in the jungle', 'Terraced rice fields', 'River below the retreat',
  'Riverside gazebo', 'River and rocks',
];
export const GALLERY = GALLERY_ALTS.map((alt, i) => ({ src: `/img/gallery${i + 1}.webp`, alt }));
