export const restaurantConfig = {
  name: "Jinu's Corner",
  shortName: "JC",
  address: "Shilp Chowk, Kharghar",
  city: "Kharghar, Navi Mumbai",
  whatsappNumber: "", // Replace with country code + number, digits only.
  phoneNumber: "", // Replace with the confirmed phone number.
  timings: "Timings to be confirmed",
  instagramHandle: "@jinus_corner_",
  instagramUrl: "https://www.instagram.com/jinus_corner_/",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Shilp%20Chowk%2C%20Kharghar%2C%20Navi%20Mumbai",
  menu: {
    maggi: [
      { name: "Classic Masala Maggi", price: "Price on request", description: "Hot, saucy and made for late-night cravings.", tags: ["Sample item", "Veg"] },
      { name: "Loaded Maggi", price: "Price on request", description: "A bigger, messier bowl for serious hunger.", tags: ["Sample item", "Popular"] },
      { name: "Spicy Maggi", price: "Price on request", description: "Extra heat, extra slurp. Ask about spice level.", tags: ["Sample item", "Spicy"] },
    ],
    momos: [
      { name: "Steamed Momos", price: "Price on request", description: "Soft parcels served hot with a punchy chutney.", tags: ["Sample item", "Veg"] },
      { name: "Pan-Seared Momos", price: "Price on request", description: "Crisp edges, juicy middle, proper snack energy.", tags: ["Sample item", "Shareable"] },
      { name: "Spicy Tossed Momos", price: "Price on request", description: "Saucy, fiery and best passed around the table.", tags: ["Sample item", "Spicy"] },
    ],
    bhel: [
      { name: "Chinese Bhel", price: "Price on request", description: "Crunchy noodles, fresh veg and a sweet-spicy toss.", tags: ["Sample item", "Popular"] },
      { name: "Extra Spicy Bhel", price: "Price on request", description: "The crunchy classic with the heat turned up.", tags: ["Sample item", "Spicy"] },
      { name: "Share Plate Bhel", price: "Price on request", description: "A table-sized tangle for the whole gang.", tags: ["Sample item", "Shareable"] },
    ],
    drinks: [
      { name: "Soft Drinks", price: "Price on request", description: "Ask what is chilled and available tonight.", tags: ["Sample item"] },
      { name: "Water", price: "Price on request", description: "Packaged drinking water, subject to availability.", tags: ["Sample item"] },
      { name: "BYOB Add-ons", price: "Ask us", description: "Check the current BYOB setup with the team on WhatsApp.", tags: ["Sample item"] },
    ],
  },
} as const;

export type MenuCategory = keyof typeof restaurantConfig.menu;
