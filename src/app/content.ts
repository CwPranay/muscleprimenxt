import { BadgeCheck, Dumbbell, Flame, HeartPulse, PersonStanding, Phone, MapPin, Clock, Star, Users, Facebook, Instagram, Youtube, Twitter, BotMessageSquare } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const GYM_NAME = 'Muscle Prime NXT';
export const RATING = 4.2;
export const REVIEWS_COUNT = 381;

export const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#programs', label: 'Programs' },
  { href: '#trainers', label: 'Trainers' },
  { href: '#plans', label: 'Plans' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
];

export const HERO_CONTENT = {
  headline: 'Transform Your Body at Muscle Prime NXT',
  subheading: 'Strength | Fat Loss | Cardio | Personal Training',
  image: PlaceHolderImages.find(p => p.id === 'hero-background'),
};

export const STATS_CARDS = [
  { icon: Users, value: `${REVIEWS_COUNT}+`, label: 'Happy Members' },
  { icon: Star, value: `${RATING}`, label: 'Google Rating' },
  { icon: BadgeCheck, value: 'Certified', label: 'Trainers' },
  { icon: Dumbbell, value: 'Modern', label: 'Equipment' },
];

export const ABOUT_CONTENT = {
  title: 'About Muscle Prime NXT',
  paragraph1: 'Welcome to Muscle Prime NXT, Ulhasnagar\'s top-rated fitness destination. We are more than just a gym; we are a community dedicated to helping you achieve your health and wellness goals in a clean, motivating, and supportive environment.',
  paragraph2: 'Our team of friendly, certified trainers specializes in creating personalized weight loss and strength transformation programs. With state-of-the-art equipment and a passion for fitness, we\'re here to guide you every step of the way.',
  image: PlaceHolderImages.find(p => p.id === 'about-interior'),
};

export const PROGRAMS = [
  { icon: Dumbbell, title: 'Strength Training', description: 'Build lean muscle and increase your power with our comprehensive strength training programs and equipment.' },
  { icon: Flame, title: 'Fat Loss Program', description: 'Our targeted programs combine cardio and resistance training to help you shed pounds and feel your best.' },
  { icon: PersonStanding, title: 'Personal Training', description: 'Get one-on-one guidance, customized workout plans, and nutritional advice from our expert trainers.' },
  { icon: HeartPulse, title: 'Cardio Workouts', description: 'Improve your heart health and endurance with our wide range of modern cardio machines.' },
];

export const TRANSFORMATION_CONTENT = {
  title: 'Real Results, Real People',
  beforeImage: PlaceHolderImages.find(p => p.id === 'transformation-before'),
  afterImage: PlaceHolderImages.find(p => p.id === 'transformation-after'),
  story: {
    before: '94kg',
    after: '86kg',
    name: 'Rohan S.',
    quote: '"Joining this gym was the best decision. The trainers are amazing and helped me lose 8kg in 3 months!"',
  }
};

export const TRAINERS = [
  { name: 'Vikram Singh', role: 'Head Coach & Fat Loss Expert', description: 'With over 10 years of experience, Vikram specializes in creating effective fat loss and body recomposition plans.' },
  { name: 'Priya Sharma', role: 'Strength & Conditioning Coach', description: 'Priya is passionate about helping members build strength, improve their form, and reach new personal records.' },
  { name: 'Anil Kumar', role: 'Certified Personal Trainer', description: 'Anil provides personalized support to beginners and experienced members, ensuring they stay motivated and on track.' },
];

export const PLANS = [
  { name: 'Monthly', price: '₹1500', features: ['Access to all equipment', 'General trainer guidance', 'Flexible timings'], bestValue: false },
  { name: 'Quarterly', price: '₹4000', features: ['Access to all equipment', 'General trainer guidance', 'Flexible timings', '1 Free PT Session'], bestValue: true },
  { name: 'Yearly', price: '₹12000', features: ['Access to all equipment', 'General trainer guidance', 'Flexible timings', 'Monthly Body-fat Analysis'], bestValue: false },
];

export const GALLERY_IMAGES = PlaceHolderImages.filter(p => p.id.startsWith('gallery-'));

export const REVIEWS = [
  { name: 'Sandeep Patil', rating: 5, text: 'Very well-equipped gym with all the necessary machines. The trainers are friendly and always ready to help. The environment is very motivating.' },
  { name: 'Pooja Gupta', rating: 5, text: 'I joined to lose weight and the results have been amazing. The fat loss program is effective and the trainers kept me on track. Highly recommend!' },
  { name: 'Amit Desai', rating: 4, text: 'A clean and hygienic gym which is very important. The crowd is good and the timings are flexible, which is great for my work schedule.' },
];

export const CTA_CONTENT = {
  title: 'Start Your Fitness Journey Today',
};

export const CONTACT_INFO = {
  address: 'Powai Chowk, above Punjab National Bank, Ulhasnagar, Maharashtra 421003',
  phone: '+919876543210',
  email: 'contact@muscleprimenxt.com',
  openHours: 'Open Daily: 6 AM - 12 AM',
};

export const SOCIAL_LINKS = [
  { name: 'Facebook', icon: Facebook, href: '#' },
  { name: 'Instagram', icon: Instagram, href: '#' },
  { name: 'Youtube', icon: Youtube, href: '#' },
  { name: 'Twitter', icon: Twitter, href: '#' },
];

export const WHATSAPP_INFO = {
  number: CONTACT_INFO.phone,
  message: 'Hello! I am interested in joining Muscle Prime NXT Gym.'
}
