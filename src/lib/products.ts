import apex1 from "@/assets/apex-1.jpg";
import apex2 from "@/assets/apex-2.jpg";
import apex3 from "@/assets/apex-3.jpg";
import aura1 from "@/assets/aura-1.jpg";
import aura2 from "@/assets/aura-2.jpg";
import aura3 from "@/assets/aura-3.jpg";
import pulse1 from "@/assets/pulse-1.jpg";
import pulse2 from "@/assets/pulse-2.jpg";
import pulse3 from "@/assets/pulse-3.jpg";
import trail1 from "@/assets/trail-1.jpg";
import trail2 from "@/assets/trail-2.jpg";
import trail3 from "@/assets/trail-3.jpg";

export type Review = { name: string; city: string; rating: number; title: string; body: string; date: string };
export type GalleryImage = { src: string; alt: string };

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  badge: string;
  description: string;
  price: number;
  mrp: number;
  images: GalleryImage[];
  highlights: string[];
  specs: { label: string; value: string }[];
  reviews: Review[];
};

export const products: Product[] = [
  {
    slug: "apex-pro",
    name: "TIMEPRO Apex Pro",
    tagline: "The flagship. Titanium, sapphire and seven days of power.",
    badge: "Flagship",
    description:
      "Apex Pro is our most complete watch: a featherlight titanium case, a sapphire-covered AMOLED display that stays readable in harsh sun, and health tracking that runs quietly around the clock.",
    price: 24999,
    mrp: 32999,
    images: [
      { src: apex1, alt: "TIMEPRO Apex Pro in matte black titanium, front view" },
      { src: apex2, alt: "TIMEPRO Apex Pro worn on a wrist" },
      { src: apex3, alt: "Close-up of the Apex Pro crown and case edge" },
    ],
    highlights: [
      "1.43\u2033 AMOLED display, 2,000 nits",
      "Up to 7 days of battery",
      "Heart rate, SpO\u2082 and ECG",
      "Dual-band GPS",
    ],
    specs: [
      { label: "Display", value: "1.43\u2033 AMOLED, 466 \u00d7 466, always-on" },
      { label: "Case", value: "46 mm titanium with sapphire glass" },
      { label: "Battery", value: "Up to 7 days, full charge in 60 minutes" },
      { label: "Health", value: "Heart rate, SpO\u2082, ECG, sleep and stress tracking" },
      { label: "Navigation", value: "Dual-band GPS with offline maps" },
      { label: "Water resistance", value: "5 ATM, swim-proof" },
      { label: "Connectivity", value: "Bluetooth 5.3 calling, Wi-Fi, NFC" },
      { label: "Weight", value: "48 g without strap" },
      { label: "Works with", value: "Android and iPhone" },
    ],
    reviews: [
      { name: "Arjun Mehta", city: "Bengaluru", rating: 5, title: "Feels like a far pricier watch", body: "The titanium case is so light I forget it is on. Battery easily lasts my whole work week with always-on display off.", date: "12 Nov 2026" },
      { name: "Sneha Iyer", city: "Chennai", rating: 5, title: "Screen is stunning outdoors", body: "I can read it in full afternoon sun on my runs. GPS locks in within seconds.", date: "3 Nov 2026" },
      { name: "Rohit Kulkarni", city: "Pune", rating: 4, title: "Great, strap could be softer", body: "Health tracking is accurate against my chest strap. I swapped the strap for a fabric one and now it is perfect.", date: "21 Oct 2026" },
      { name: "Farah Khan", city: "Hyderabad", rating: 5, title: "Calls from the wrist are clear", body: "I take most short calls on the watch now. The speaker is louder than I expected.", date: "9 Oct 2026" },
    ],
  },
  {
    slug: "pulse",
    name: "TIMEPRO Pulse",
    tagline: "Built for training. Light, bright and hard to tire out.",
    badge: "Sport",
    description:
      "Pulse is the training partner in the range. Over a hundred workout modes, a breathable sport strap and a case light enough to disappear during intervals.",
    price: 12999,
    mrp: 16999,
    images: [
      { src: pulse1, alt: "TIMEPRO Pulse with electric blue sport strap, front view" },
      { src: pulse2, alt: "TIMEPRO Pulse on a runner's wrist" },
      { src: pulse3, alt: "Heart-rate sensor on the back of the Pulse" },
    ],
    highlights: ["1.78\u2033 AMOLED display", "Up to 10 days of battery", "120+ workout modes", "Built-in GPS"],
    specs: [
      { label: "Display", value: "1.78\u2033 AMOLED, 368 \u00d7 448" },
      { label: "Case", value: "44 mm aluminium" },
      { label: "Battery", value: "Up to 10 days" },
      { label: "Health", value: "Heart rate, SpO\u2082, sleep tracking" },
      { label: "Training", value: "120+ workout modes, automatic detection" },
      { label: "Navigation", value: "Built-in GPS" },
      { label: "Water resistance", value: "5 ATM, swim-proof" },
      { label: "Weight", value: "32 g without strap" },
      { label: "Works with", value: "Android and iPhone" },
    ],
    reviews: [
      { name: "Karthik Rajan", city: "Coimbatore", rating: 5, title: "Perfect for marathon training", body: "Pace and heart-rate zones are easy to read mid-run. The strap never gets sticky.", date: "18 Nov 2026" },
      { name: "Priya Nair", city: "Kochi", rating: 4, title: "Light and comfortable", body: "I wear it to sleep as well. Would love a few more watch faces.", date: "30 Oct 2026" },
      { name: "Aman Verma", city: "Delhi", rating: 5, title: "Battery just keeps going", body: "Nine days with three gym sessions and two runs. Very happy.", date: "14 Oct 2026" },
    ],
  },
  {
    slug: "aura",
    name: "TIMEPRO Aura",
    tagline: "Quietly smart. A dress watch that knows your day.",
    badge: "Classic",
    description:
      "Aura hides its intelligence behind a polished steel case and a slim profile that slides under a cuff. It looks like a classic watch until you need it not to.",
    price: 18499,
    mrp: 22999,
    images: [
      { src: aura1, alt: "TIMEPRO Aura in polished steel with white strap, front view" },
      { src: aura2, alt: "TIMEPRO Aura worn with a blazer" },
      { src: aura3, alt: "Close-up of the Aura clasp and strap links" },
    ],
    highlights: ["1.32\u2033 AMOLED display", "Polished stainless steel", "Up to 5 days of battery", "Only 9.8 mm thin"],
    specs: [
      { label: "Display", value: "1.32\u2033 AMOLED, 466 \u00d7 466, always-on" },
      { label: "Case", value: "41 mm stainless steel, 9.8 mm thin" },
      { label: "Battery", value: "Up to 5 days" },
      { label: "Health", value: "Heart rate, SpO\u2082, sleep and cycle tracking" },
      { label: "Water resistance", value: "3 ATM" },
      { label: "Connectivity", value: "Bluetooth 5.3 calling, NFC" },
      { label: "Weight", value: "39 g without strap" },
      { label: "Works with", value: "Android and iPhone" },
    ],
    reviews: [
      { name: "Ananya Sharma", city: "Mumbai", rating: 5, title: "Finally a smartwatch that looks elegant", body: "It goes with office wear and sarees alike. Nobody guesses it is a smartwatch.", date: "20 Nov 2026" },
      { name: "Vikram Desai", city: "Ahmedabad", rating: 4, title: "Beautiful finish", body: "The steel case is flawless. Battery is shorter than the sport models but fine for me.", date: "2 Nov 2026" },
      { name: "Meera Pillai", city: "Thiruvananthapuram", rating: 5, title: "Slim and light", body: "Fits under my shirt cuff, and the sleep tracking has been spot on.", date: "17 Oct 2026" },
    ],
  },
  {
    slug: "trail",
    name: "TIMEPRO Trail",
    tagline: "Made for the long way round. Maps, altitude and grit.",
    badge: "Outdoor",
    description:
      "Trail is the watch for days that start before sunrise. A carbon-reinforced case, offline topographic maps and a battery that lasts through a long weekend off the grid.",
    price: 21999,
    mrp: 27999,
    images: [
      { src: trail1, alt: "TIMEPRO Trail rugged watch with navy woven strap, front view" },
      { src: trail2, alt: "TIMEPRO Trail on a hiker's wrist in the mountains" },
      { src: trail3, alt: "TIMEPRO Trail on wet rock with water droplets" },
    ],
    highlights: ["1.5\u2033 AMOLED display", "Up to 14 days of battery", "Offline topographic maps", "10 ATM water resistance"],
    specs: [
      { label: "Display", value: "1.5\u2033 AMOLED, 480 \u00d7 480" },
      { label: "Case", value: "48 mm carbon-fibre composite, steel bezel" },
      { label: "Battery", value: "Up to 14 days, 40 hours of continuous GPS" },
      { label: "Health", value: "Heart rate, SpO\u2082, sleep tracking" },
      { label: "Navigation", value: "Dual-band GPS, offline maps, compass, altimeter, barometer" },
      { label: "Water resistance", value: "10 ATM" },
      { label: "Weight", value: "58 g without strap" },
      { label: "Works with", value: "Android and iPhone" },
    ],
    reviews: [
      { name: "Nikhil Rao", city: "Manali", rating: 5, title: "Took it to Hampta Pass", body: "Maps worked with no signal for four days and I still had battery left.", date: "25 Nov 2026" },
      { name: "Divya Menon", city: "Bengaluru", rating: 5, title: "Tough as promised", body: "Scraped it on granite while climbing and there is not a mark on the bezel.", date: "8 Nov 2026" },
      { name: "Saurabh Joshi", city: "Dehradun", rating: 4, title: "Big but brilliant", body: "It is a large watch, so check the size. The altimeter is very accurate.", date: "19 Oct 2026" },
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function averageRating(reviews: Review[]): number {
  if (reviews.length === 0) return 0;
  return reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
}

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

export function formatPrice(amount: number): string {
  return inr.format(amount);
}
