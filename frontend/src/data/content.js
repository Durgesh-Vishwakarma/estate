const imageSet = {
  hero: "/images/hero-tower.jpg",
  overview: "/images/overview.jpg",
  amenities: "/images/amenities.webp",
  explore: [
    "/images/explore-1.jpg",
    "/images/explore-2.jpg",
    "/images/explore-3.jpg",
  ],
  floorPlan: "/images/floor-plan.jpg",
  video: "/images/video.webp",
  updates: [
    "/images/update-1.jpg",
    "/images/update-2.avif",
    "/images/update-3.jpeg",
  ],
};

const fallbackContent = {
  nav: {
    brand: "Vighnaharta Infinity",
    menu: [
      "Home",
      "Overview",
      "Connectivity",
      "Amenities",
      "Floor Plans",
      "Developer",
      "Contact",
    ],
    cta: "Enquiry Now",
  },
  hero: {
    kicker: "Thinking of a fantastic vicinity?",
    title: "Vighnaharta Infinity",
    subtitle: "Smart 1 BHK and Premium 2 BHK homes",
    priceLeftLabel: "Smart 1 BHK",
    priceLeft: "Rs 69.99 Lacs*",
    priceRightLabel: "Premium 2 BHK",
    priceRight: "Rs 96.99 Lacs*",
    location: "Circle - Kannamwar Nagar, Vikhroli (East)",
  },
  overview: {
    title: "About Project",
    body: "Every detail reflects a grand gesture of life. Guided by a humanist approach, the architecture places people at the heart of the space. Built on foundations of comfort, it evokes a true sense of freedom, protection, and belonging.",
    cta: "Download Brochure",
  },
  connectivity: {
    title: "Nearby Connectivity",
    items: [
      "5 mins to Eastern Express Highway",
      "8 mins to Metro Station",
      "10 mins to International School",
      "12 mins to Healthcare Hub",
    ],
  },
  amenities: {
    title: "Amenities",
    subtitle:
      "Thoughtfully crafted surroundings that reflect tradition, comfort, and a human-centered design approach.",
    items: [
      {
        title: "Gymnasium",
        description: "Modern fitness equipment and open training space.",
      },
      {
        title: "Kids Play Area",
        description: "Safe play zone with soft flooring.",
      },
      {
        title: "Jogging Track",
        description: "Green-lined loop for daily walks.",
      },
      { title: "Yoga Deck", description: "Calm deck for morning routines." },
      {
        title: "Co-working Lounge",
        description: "Quiet workspace with natural light.",
      },
      { title: "Sky Garden", description: "Elevated garden with city views." },
    ],
  },
  explore: {
    title: "Explore More Buildings in the Township",
    cards: [
      {
        title: "Newly Launched - Vighnaharta Enclave",
        subtitle: "Vikhroli East",
      },
      { title: "Vighnaharta Aaradhya", subtitle: "Vikhroli East" },
      { title: "Vighnaharta Parkview", subtitle: "Kanjurmarg" },
    ],
  },
  floorPlans: {
    title: "Floor Plans",
    tabs: ["1 BHK", "2 BHK", "5/6 BHK"],
    details: "Type - 1 BHK | Area 380-411 sq.ft | Price - Click for price",
    cta: "Download Floor Plan",
  },
  developer: {
    title: "About Developer",
    body: "Vighnaharta Developers is known for crafting value-driven communities. We deliver thoughtful design, quality construction, and a human-first approach across every project.",
    stats: [
      { label: "Projects", value: "6" },
      { label: "Sq.ft Developed", value: "1.32 LAC" },
      { label: "Happy Families", value: "449+" },
      { label: "Sq.ft Ongoing", value: "3.77 LAC" },
    ],
  },
  updates: {
    title: "Construction Updates",
    cards: [
      { title: "Under Construction", status: "Know More" },
      { title: "Completed Tower A", status: "Know More" },
      { title: "Completed Tower C", status: "Know More" },
    ],
  },
  faqs: {
    title: "Frequently Asked Questions",
    items: [
      {
        question: "What makes Vighnaharta Infinity unique?",
        answer:
          "A balanced mix of modern planning, open green pockets, and thoughtful amenities.",
      },
      {
        question: "What unit types are available?",
        answer: "Smart 1 BHK and Premium 2 BHK layouts.",
      },
      {
        question: "How can I schedule a site visit?",
        answer: "Use the enquiry button or contact our sales desk.",
      },
      {
        question: "Are loans available?",
        answer: "Yes, home loan assistance is available.",
      },
    ],
  },
  footer: {
    note: "Prices are indicative and subject to change without notice.",
    phone: "+91 90000 12345",
    email: "sales@vighnaharta.example",
    address: "Vikhroli East, Mumbai",
  },
};

export { fallbackContent, imageSet };
