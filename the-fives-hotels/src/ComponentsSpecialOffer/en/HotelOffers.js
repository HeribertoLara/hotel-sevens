const hotelOffers = [
  {
    hotelName: "Downtown",
    offers: [
      {
        offerName: "Last Minute",
        description: "Take advantage of our last-minute deal with an incredible discount.",
        validity: "Valid until April 30",
        discount: "40%",
        imageUrl: "/images/downtown-last-minute.jpg",
        urlReserv: "https://reservaciones.downtown.example.com",
      },
      {
        offerName: "Summer Offer",
        description: "This summer, enjoy more for less in the heart of the city.",
        validity: "Valid from June 1 to August 31",
        discount: "25%",
        imageUrl: "/images/downtown-verano.jpg",
        urlReserv: "https://reservaciones.downtown.example.com",
      },
    ],
  },
  {
    hotelName: "Oceanfront",
    offers: [
      {
        offerName: "Last Minute",
        description: "Book last minute and enjoy the ocean with a special discount.",
        validity: "Book within the next 24 hours",
        discount: "30%",
        imageUrl: "/images/oceanfront-last-minute.jpg",
        urlReserv: "https://reservaciones.oceanfront.example.com",
      },
      {
        offerName: "Summer Offer",
        description: "Live an unforgettable summer by the sea with our seasonal promotion.",
        validity: "Valid from June 1 to August 31",
        discount: "20%",
        imageUrl: "/images/oceanfront-verano.jpg",
        urlReserv: "https://reservaciones.oceanfront.example.com",
      },
    ],
  },
];

export default hotelOffers;
