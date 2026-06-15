// Central content source — all text is taken verbatim from sssblinds.com reference.
// Do not alter the wording here.

export const site = {
  name: "SSS Blinds",
  taglines: [
    "Custom Window Treatments in Sacramento",
    "Custom Window Treatments in Northern California – Free In-Home Consultation",
    "The Art of Attiring Your Windows",
    "Created for You, Perfected in Style",
  ],
  heroHeadline:
    "Discover why Northern California chooses SSS Blinds for premium window coverings, blinds, and shades California, and luxury motorized solutions.",
  about:
    "At SSS Blinds, we craft window coverings that shape how you experience your home. As the premier source for custom window treatments in Northern California, we design each piece as a unique blend of light, style, and artistry.",
  galleryNote:
    "Look into our gallery and witness how SSS Blinds has enriched interiors for California, Elk Grove, and Folsom owners.",
  contact: {
    phone: "916-952-5200",
    phoneHref: "tel:+19169525200",
    email: "info@sssblinds.com",
    emailHref: "mailto:info@sssblinds.com",
    address: "180 Promenade Cir North, #300, Sacramento, CA 95834",
    whatsapp: "https://wa.me/19169525200",
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
  },
  stats: [
    { value: "350+", label: "Projects Completed" },
    { value: "Free", label: "Fabric Samples & Dedicated Support" },
    { value: "Premium", label: "Custom Blinds" },
  ],
  features: [
    {
      title: "Expert Guidance",
      desc: "Specialists who help you choose the perfect coverings for every room.",
    },
    {
      title: "Premium Preference",
      desc: "Materials and finishes selected for lasting quality and beauty.",
    },
    {
      title: "Made-to-Measure Solutions",
      desc: "Every treatment is custom built to fit your windows precisely.",
    },
    {
      title: "Stylish Options",
      desc: "A curated range of fabrics, textures, and colors to match your home.",
    },
    {
      title: "Free In-Home Consultation",
      desc: "We come to you to measure, advise, and bring samples — at no cost.",
    },
  ],
  process: [
    {
      step: "01",
      title: "In-home consultation",
      desc: "We visit your home, understand your vision, and bring fabric samples.",
    },
    {
      step: "02",
      title: "Custom Window Treatments",
      desc: "Each piece is made-to-measure for a flawless, tailored fit.",
    },
    {
      step: "03",
      title: "Your Vision Perfected",
      desc: "Professional setup that brings light, style, and artistry together.",
    },
  ],
  testimonials: [
    {
      quote:
        "SSS blinds was fast and easy to work with. Priced at a very great price for the quality. The whole process was so quick. I would highly recommend them.",
      author: "Vivica Yang",
    },
    {
      quote:
        "Their pricing was very competitive, and the customer service was outstanding from start to finish. The quality of the blinds exceeded my expectations.",
      author: "Chandu Divya",
    },
    {
      quote:
        "We are very happy with our new shutters! Great experience from start to finish. Everything was done on time and at a fair price.",
      author: "Edgar González",
    },
  ],
  serviceAreas: [
    "Sacramento",
    "Rancho Cordova",
    "Folsom",
    "Elk Grove",
    "Roseville",
    "Tracy",
    "El Dorado Hills",
    "Lathrop",
    "Mountain House",
    "Vacaville",
    "Dixon",
  ],
  faqs: [
    {
      q: "What happens during a Free In-Home Consultation California?",
      a: "Our specialist visits your home to measure your windows, understand your style, and present fabric samples so you can see and feel the options in your own light — all at no cost or obligation.",
    },
    {
      q: "Do you offer measurement and professional setup?",
      a: "Yes. Every order includes precise in-home measurement and professional, made-to-measure setup by our experienced team to ensure a flawless finish.",
    },
    {
      q: "What is the standard lead time to get my order?",
      a: "Because every treatment is custom built, lead times vary by product. Your specialist will confirm an exact timeline during your consultation.",
    },
    {
      q: "Can you beat competitor pricing?",
      a: "Our pricing is highly competitive for the quality we deliver. Share your quote during the consultation and we will do our best to earn your business.",
    },
  ],
};

// Product / service pages — each becomes its own route.
export const products = [
  {
    slug: "shades",
    name: "Shades",
    tagline: "Light, softened and shaped to your room.",
    intro:
      "From sheer diffusion to total blackout, our shades transform how light moves through your home.",
    variants: ["Roller", "Zebra", "Honeycomb", "Roman", "Triple"],
    blurb:
      "Roller, Zebra, Honeycomb, Roman, and Triple shades — each crafted to control light, privacy, and mood with effortless elegance.",
  },
  {
    slug: "drapes",
    name: "Drapes",
    tagline: "Timeless fabric, tailored to your windows.",
    intro:
      "Floor-to-ceiling drapery that adds warmth, texture, and a sense of occasion to any space.",
    variants: ["Custom Fabrics", "Pleated", "Layered Sheers"],
    blurb:
      "Made-to-measure drapery in a curated range of premium fabrics — the finishing touch that frames a room.",
  },
  {
    slug: "motorization",
    name: "Motorization",
    tagline: "Your windows, perfectly choreographed.",
    intro:
      "Luxury motorized solutions that raise, lower, and tilt your coverings at a touch — or on schedule.",
    variants: ["App Control", "Voice Control", "Scheduled Scenes"],
    blurb:
      "Motorized blinds and shades you can control from your phone, your voice, or automated scenes throughout the day.",
  },
  {
    slug: "blinds",
    name: "Blinds",
    tagline: "Classic control, beautifully built.",
    intro:
      "Precision-engineered blinds that deliver timeless style and exacting light control.",
    variants: ["Wood", "Faux Wood", "Aluminum"],
    blurb:
      "Wood, faux wood, and aluminum blinds — durable, refined, and tailored to fit every window perfectly.",
  },
  {
    slug: "shutters",
    name: "Shutters",
    tagline: "Architectural elegance, built to last.",
    intro:
      "Custom shutters that add structure, insulation, and enduring value to your home.",
    variants: ["Plantation", "Custom Finishes", "Made-to-Measure"],
    blurb:
      "Premium custom shutters crafted as a permanent, beautiful feature of your windows.",
  },
  {
    slug: "outdoor",
    name: "Outdoor",
    tagline: "Extend your living space outside.",
    intro:
      "Outdoor solutions that shade patios and decks while standing up to the elements.",
    variants: ["Patio Shades", "Exterior Screens", "Weather-Ready"],
    blurb:
      "Outdoor shades and screens designed to make your patio comfortable in every season.",
  },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shades", label: "Shades" },
  { href: "/drapes", label: "Drapes" },
  { href: "/motorization", label: "Motorization" },
  { href: "/blinds", label: "Blinds" },
  { href: "/shutters", label: "Shutters" },
  { href: "/outdoor", label: "Outdoor" },
];
