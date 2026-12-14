// Built by @frenkiofficial — https://github.com/frenkiofficial
const AUDIT_DATA = {
  checks: [
    { id: "images", cat: "Speed", label: "Images are compressed and sized for the web", weight: 10, fix: "Compress hero and product images to WebP and cap them at 1600px wide.", impact: "Faster first paint, fewer visitors bouncing on mobile data." },
    { id: "load", cat: "Speed", label: "Homepage loads in under 3 seconds", weight: 10, fix: "Remove unused plugins/scripts and enable page caching.", impact: "Every extra second of load time costs conversions." },
    { id: "meta", cat: "SEO", label: "Page titles and meta descriptions are written", weight: 10, fix: "Write a unique title + 150-character description for each key page.", impact: "Search results that explain the offer get more clicks." },
    { id: "google", cat: "SEO", label: "Google Business Profile is linked and current", weight: 8, fix: "Claim the profile, add hours, photos and the website link.", impact: "Shows up in map results where local buyers actually look." },
    { id: "headings", cat: "SEO", label: "Headings use the words customers search for", weight: 7, fix: "Put the service + city in the main heading of each page.", impact: "Helps Google match the page to real searches." },
    { id: "mobile", cat: "Mobile", label: "Layout works cleanly on a phone", weight: 10, fix: "Fix overlapping text and make buttons at least 44px tall.", impact: "Most local traffic arrives on a phone." },
    { id: "tapcall", cat: "Mobile", label: "Tap-to-call phone number in the header", weight: 5, fix: "Make the header number a tel: link, visible without scrolling.", impact: "One tap from landing to calling." },
    { id: "reviews", cat: "Trust", label: "Customer reviews are shown on the site", weight: 8, fix: "Add 4–6 recent reviews with names near the main offer.", impact: "Proof from real customers beats claims." },
    { id: "address", cat: "Trust", label: "Address and opening hours are easy to find", weight: 7, fix: "Put address + hours in the footer of every page.", impact: "Visitors check this before they visit or book." },
    { id: "cta", cat: "Conversion", label: "One clear call to action above the fold", weight: 10, fix: "One primary button — Book, Order or Get a quote — in the hero.", impact: "Visitors should never wonder what to do next." },
    { id: "whatsapp", cat: "Conversion", label: "WhatsApp chat button is available", weight: 8, fix: "Add a floating WhatsApp button with a pre-filled greeting.", impact: "Many customers prefer chat over forms." },
    { id: "prices", cat: "Conversion", label: "Prices or starting prices are visible", weight: 7, fix: "Show 'from $X' pricing for the main services.", impact: "Hidden prices send buyers to competitors." }
  ],
  presets: [
    { name: "Luna Boutique", url: "lunaboutique.example", type: "Fashion store", failing: ["images", "google", "tapcall", "whatsapp"] },
    { name: "Bright Dental Studio", url: "brightdental.example", type: "Dental clinic", failing: ["load", "headings", "reviews", "prices"] },
    { name: "Pulse Fitness", url: "pulsefitness.example", type: "Gym", failing: ["reviews", "prices"] },
    { name: "Harbor Cafe", url: "harborcafe.example", type: "Cafe", failing: ["meta", "mobile", "cta", "google", "address"] }
  ]
};
