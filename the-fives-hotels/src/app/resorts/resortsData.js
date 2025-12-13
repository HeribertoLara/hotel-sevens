const resorts = [
  {
    slug: "the-sevens-beach-hotel-residences",
    name: "The Sevens Beach Hotel & Residences",
    location: "Playa del Carmen, Mexico",
    heroImage: "/assets/tfh-pool.png",
    description:
      "A beachfront hideaway with spacious suites, private terraces, and tailored service to enjoy the Caribbean.",
    gallery: ["/assets/pool.avif", "/assets/carousel-3.avif", "/assets/typeroom-desk.png"],
    amenities: [
      {
        icon: "/assets/cocktail-icon.svg",
        title: "Beachfront bar",
        description: "Signature cocktails with sunset views.",
      },
      {
        icon: "/assets/SERVICE.svg",
        title: "24/7 concierge",
        description: "Itineraries, transport, and reservations in minutes.",
      },
      {
        icon: "/assets/CALENDAR.svg",
        title: "Late checkout",
        description: "Subject to availability so you can stretch your stay.",
      },
    ],
    rooms: [
      {
        name: "Oceanfront Suite",
        description: "Bright living area, terrace facing the Caribbean, and warm finishes.",
        perks: ["King bed + sofa bed", "Private terrace", "Rain shower"],
      },
      {
        name: "Residence Two-Bedroom",
        description: "Family-friendly space with equipped kitchen and dining area.",
        perks: ["Two bedrooms", "Full kitchen", "Dining space"],
      },
      {
        name: "Swim-Up Junior",
        description: "Direct pool access from your private deck.",
        perks: ["Deck with lounger", "King or two queen beds", "Garden views"],
      },
    ],
  },
  {
    slug: "the-sevens-downtown-hotel-residences",
    name: "The Sevens Downtown Hotel & Residences",
    location: "City Center",
    heroImage: "/assets/carousel-down-town.avif",
    description: "Urban hotel with rooftop, signature dining, and suites ready for bleisure.",
    gallery: ["/assets/carousel-down-town.avif", "/assets/epic_white.jpg", "/assets/typeroom-mob.png"],
    amenities: [
      {
        icon: "/assets/icon_special_offers.svg",
        title: "Rooftop & mixology",
        description: "Evening vibe with skyline views.",
      },
      {
        icon: "/assets/contact_phone_icon.svg",
        title: "Digital concierge",
        description: "Quick check-in, upgrades, and room service from your phone.",
      },
      {
        icon: "/assets/airplane-ico.svg",
        title: "Executive transfers",
        description: "Premium rides airport–hotel–airport.",
      },
    ],
    rooms: [
      {
        name: "Loft King",
        description: "Minimalist and comfortable for short stays.",
        perks: ["City view", "Workspace", "King bed"],
      },
      {
        name: "Residence One-Bedroom",
        description: "Social area separated from the bedroom for privacy.",
        perks: ["Living room with sofa bed", "Kitchenette", "Balcony"],
      },
      {
        name: "Skyline Suite",
        description: "Rooftop vibes with balcony and lounge.",
        perks: ["Panoramic balcony", "Shower + tub", "Lounge access"],
      },
    ],
  },
  {
    slug: "the-sevens-oceanfront-puerto-morelos",
    name: "The Sevens Oceanfront Puerto Morelos",
    location: "Puerto Morelos",
    heroImage: "/assets/carousel-puerto-morelos.avif",
    description: "Endless views, beach club, and suites designed to disconnect by the sea.",
    gallery: ["/assets/carousel-puerto-morelos.avif", "/assets/ocean.avif", "/assets/typeroom-desk.png"],
    amenities: [
      {
        icon: "/assets/taste-icon.svg",
        title: "Signature dining",
        description: "Local flavors with Mediterranean and Asian touches.",
      },
      {
        icon: "/assets/ubicacion.svg",
        title: "Beach club",
        description: "Daybeds, soft DJ sets, and beach service.",
      },
      {
        icon: "/assets/hear-icon.svg",
        title: "Oceanfront spa",
        description: "Cabins with views and deep relaxation rituals.",
      },
    ],
    rooms: [
      {
        name: "Ocean View King",
        description: "Bright room with balcony facing the sea.",
        perks: ["Private balcony", "King bed", "Coffee maker and minibar"],
      },
      {
        name: "Swim-Up Suite",
        description: "Deck with shared pool for a quick dip.",
        perks: ["Pool access", "Loungers", "Rain shower"],
      },
      {
        name: "Master Suite",
        description: "Separate living area and large terrace for sunsets.",
        perks: ["Separate living room", "Spacious terrace", "Front ocean view"],
      },
    ],
  },
  {
    slug: "the-beachfront-by-the-sevens-hotels",
    name: "The Beachfront by The Sevens Hotels",
    location: "Caribbean Coast",
    heroImage: "/assets/carousel-beach-front.avif",
    description: "Casual-chic style a few steps from the sand, perfect for short escapes.",
    gallery: ["/assets/carousel-beach-front.avif", "/assets/pool-responsive.avif", "/assets/spacius-design.avif"],
    amenities: [
      {
        icon: "/assets/icon_information_special_offers.svg",
        title: "Express check-in",
        description: "Arrive, scan, and enjoy—no lines.",
      },
      {
        icon: "/assets/cocktail-icon.svg",
        title: "Sunset lounge",
        description: "Soft DJ sets and fresh cocktails by the sea.",
      },
      {
        icon: "/assets/family_icon.svg",
        title: "Family friendly",
        description: "Light activities and a kids-friendly menu.",
      },
    ],
    rooms: [
      {
        name: "Beach Studio",
        description: "Practical and bright, with partial ocean balcony.",
        perks: ["King bed", "Balcony", "Minibar"],
      },
      {
        name: "Garden Suite",
        description: "Surrounded by greenery with space for couples or friends.",
        perks: ["Garden terrace", "Sofa bed", "Rain shower"],
      },
      {
        name: "Oceanfront Deluxe",
        description: "Full Caribbean view and premium details.",
        perks: ["Front balcony", "King bed", "Premium amenities"],
      },
    ],
  },
  {
    slug: "the-beachfront-by-the-sevens-hote",
    name: "The Beachfront by The Sevens Hote",
    location: "Caribbean Coast",
    heroImage: "/assets/carousel-hotel-residences.avif",
    description: "Another beachfront collection with a relaxed vibe and attentive service.",
    gallery: ["/assets/carousel-hotel-residences.avif", "/assets/pool.avif", "/assets/typeroom-mob.png"],
    amenities: [
      {
        icon: "/assets/SERVICE.svg",
        title: "Concierge",
        description: "Bookings, transfers, and experiences in minutes.",
      },
      {
        icon: "/assets/taste-icon.svg",
        title: "Casual dining",
        description: "Beach snacks and weekend brunch.",
      },
      {
        icon: "/assets/ubicacion.svg",
        title: "Direct beach access",
        description: "Step out from the lobby straight onto the sand.",
      },
    ],
    rooms: [
      {
        name: "Studio Garden",
        description: "Simple and fresh with garden view.",
        perks: ["Queen bed", "Terrace", "Rain shower"],
      },
      {
        name: "Sea View Suite",
        description: "Balcony to the ocean and compact living room.",
        perks: ["Balcony", "Sofa bed", "Minibar"],
      },
      {
        name: "Master Beach",
        description: "Extra space and natural light everywhere.",
        perks: ["King bed", "Large terrace", "Premium amenities"],
      },
    ],
  },
  {
    slug: "destinations",
    name: "Destinations by The Sevens",
    location: "Caribbean & beyond",
    heroImage: "/assets/ocean.avif",
    description: "Explore our partner destinations and upcoming openings crafted for sunny getaways.",
    gallery: ["/assets/ocean.avif", "/assets/typeroom-desk.png", "/assets/pool-responsive.avif"],
    amenities: [
      {
        icon: "/assets/airplane-ico.svg",
        title: "Connectivity",
        description: "Easy air routes to arrive stress-free.",
      },
      {
        icon: "/assets/hear-icon.svg",
        title: "Wellness",
        description: "Spa partners and relaxation rituals.",
      },
      {
        icon: "/assets/icon_special_offers.svg",
        title: "Perks",
        description: "Exclusive benefits for members and groups.",
      },
    ],
    rooms: [
      {
        name: "City Escape",
        description: "For quick getaways with everything at hand.",
        perks: ["Queen bed", "Workspace", "Fast Wi-Fi"],
      },
      {
        name: "Beach Bungalow",
        description: "Shade, sand, and privacy.",
        perks: ["Terrace", "Outdoor shower", "Minibar"],
      },
      {
        name: "Signature Suite",
        description: "Premium category for special trips.",
        perks: ["Standout view", "Signature amenities", "Priority check-in"],
      },
    ],
  },
];

export default resorts;
