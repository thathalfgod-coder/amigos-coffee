// Replace these values with the café's verified details before publishing.
export const cafe = {
  name: 'AMIGOS',
  descriptor: 'COFFEE & COMPANY',
  phoneDisplay: '',
  phoneLink: '', // Example: +216XXXXXXXX
  whatsapp: '', // International format, digits only, e.g. 216XXXXXXXX
  instagram: 'https://instagram.com/amigos.coffeehouse?hvrq=MXhlNGFndXo0aTZ1Mg==',
  address: 'AMIGOS Café',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=AMIGOS%20caf%C3%A9&query_place_id=0x12fdc55cbfc7fb31:0x5fd039fe07a85458',
  hours: [],
};

// AMIGOS menu transcribed from the café's printed menu. Prices are in DT.
export const menu = {
  "CAFÉS": [
    { name: "Espresso", description: "A short, rich shot of coffee.", price: "3 DT", tag: "THE CLASSIC" },
    { name: "Café Turc", description: "Traditional Turkish coffee, rich and aromatic.", price: "3.5 DT" },
    { name: "Capucin", description: "Espresso topped with creamy milk foam.", price: "3.7 DT", tag: "FAVOURITE" },
    { name: "Capucin Nestlé", description: "A creamy coffee with a sweet Nestlé touch.", price: "4.2 DT" },
    { name: "Café au Lait", description: "Coffee blended with smooth milk.", price: "3.7 DT" },
    { name: "Macchiato", description: "Espresso with a touch of milk.", price: "3.7 DT" },
    { name: "Café Américain", description: "A smooth, full-bodied American coffee.", price: "4 DT" },
    { name: "Café Crème", description: "Rich coffee with a creamy finish.", price: "4.5 DT" },
    { name: "Cappuccino", description: "Espresso, steamed milk and soft foam.", price: "5 DT" },
    { name: "Double Espresso", description: "A double shot for a stronger coffee experience.", price: "6 DT" }
  ],
  "ICE COFFEE": [
    { name: "Américain", description: "Refreshing American-style iced coffee.", price: "5.5 DT" },
    { name: "Vanille", description: "Cold coffee with a smooth vanilla flavour.", price: "6.5 DT", tag: "COLD FAVOURITE" },
    { name: "Noisette", description: "A chilled coffee with hazelnut flavour.", price: "6.5 DT" },
    { name: "Caramel", description: "Iced coffee with a delicious caramel touch.", price: "6.5 DT" },
    { name: "Latte", description: "Chilled milk blended with espresso.", price: "6.5 DT" }
  ],
  "SMOOTHIES": [
    { name: "Fruits Rouges", description: "A refreshing blend of red fruits.", price: "8 DT" },
    { name: "Banane", description: "A smooth and fruity banana blend.", price: "8.5 DT" },
    { name: "Mango", description: "A tropical mango smoothie.", price: "8.5 DT" }
  ],
  "THÉS": [
    { name: "Thé", description: "A comforting cup of traditional tea.", price: "2.7 DT" },
    { name: "Thé à la Menthe", description: "Traditional tea infused with fresh mint.", price: "3.5 DT" },
    { name: "Thé aux Amandes", description: "Tea served with almonds.", price: "5 DT" },
    { name: "Thé aux Pignons", description: "Traditional tea with pine nuts.", price: "6.5 DT" },
    { name: "Thé Spécial", description: "AMIGOS special tea selection.", price: "8.5 DT", tag: "SPECIAL" }
  ],
  "CHOCOLATS": [
    { name: "Chocolat Chaud", description: "A warm and comforting hot chocolate.", price: "5 DT" },
    { name: "Chocolat Chaud Gourmand", description: "An indulgent hot chocolate treat.", price: "6 DT", tag: "INDULGENCE" }
  ],
  "BOISSONS & VIENNOISERIES": [
    { name: "Eau ½ Litre", description: "Bottled water, 500 ml.", price: "1.5 DT" },
    { name: "Croissant", description: "A classic golden French croissant.", price: "2 DT" },
    { name: "Eau 1 Litre", description: "Bottled water, 1 litre.", price: "2.2 DT" },
    { name: "Coca / Fanta / Boga", description: "Your choice of classic soft drink.", price: "3.5 DT" },
    { name: "Orangina", description: "A refreshing sparkling orange drink.", price: "4 DT" }
  ],
  "MOJITOS": [
    { name: "Virgin", description: "A refreshing classic virgin mojito.", price: "6 DT" },
    { name: "Blue", description: "A vibrant blue mojito.", price: "7 DT" },
    { name: "Red", description: "A fruity red mojito.", price: "7 DT" },
    { name: "Galaxy", description: "The colourful AMIGOS Galaxy mojito.", price: "8.5 DT", tag: "SIGNATURE" }
  ],
  "MILKSHAKES": [
    { name: "Vanille", description: "A creamy vanilla milkshake.", price: "7.5 DT" },
    { name: "Chocolat", description: "A rich chocolate milkshake.", price: "7.5 DT" },
    { name: "Caramel", description: "A smooth caramel milkshake.", price: "7.5 DT" },
    { name: "Cherry", description: "A sweet cherry milkshake.", price: "7.5 DT" },
    { name: "Lemon", description: "A refreshing lemon milkshake.", price: "7.5 DT" }
  ],
  "FRAPPUCCINO": [
    { name: "Caramel", description: "A chilled caramel coffee frappuccino.", price: "7.5 DT" },
    { name: "Noisette", description: "A creamy hazelnut frappuccino.", price: "7.5 DT" },
    { name: "Cookies", description: "A blended frappuccino with cookies.", price: "7.5 DT" },
    { name: "Spécial", description: "The special AMIGOS frappuccino.", price: "12 DT", tag: "SIGNATURE" }
  ],
  "JUS & COCKTAILS": [
    { name: "Orange", description: "Fresh orange juice.", price: "4 DT" },
    { name: "Citron", description: "Refreshing lemon juice.", price: "4.5 DT" },
    { name: "Citron Amande", description: "A lemon and almond combination.", price: "6.5 DT" },
    { name: "Pêche", description: "A refreshing peach juice.", price: "6.5 DT" },
    { name: "Fraise", description: "Sweet strawberry juice.", price: "7 DT" },
    { name: "Cocktail", description: "A refreshing mixed fruit cocktail.", price: "7.5 DT" },
    { name: "Pêche Fruits Secs", description: "Peach blended with dried fruits.", price: "7.5 DT" },
    { name: "Banane", description: "A smooth banana juice.", price: "8 DT" },
    { name: "Fraise Fruits Secs", description: "Strawberry combined with dried fruits.", price: "8 DT" },
    { name: "Cocktail Fruits Secs", description: "A fruit cocktail with dried fruits.", price: "8.5 DT" },
    { name: "Banane Fruits Secs", description: "Banana blended with dried fruits.", price: "9 DT" },
    { name: "Spécial", description: "The special AMIGOS juice creation.", price: "10 DT", tag: "SIGNATURE" }
  ],
  "CRÊPES": [
    { name: "Crêpe Sucrée", description: "A classic sweet French crêpe.", price: "6.5 DT" },
    { name: "Crêpe Salée", description: "A savoury French-style crêpe.", price: "6.5 DT" },
    { name: "Crêpe Sucrée Nutella", description: "A sweet crêpe filled with Nutella.", price: "8.5 DT", tag: "FAVOURITE" }
  ],
  "CHICHA": [
    { name: "Chicha", description: "Enjoy a relaxed moment at AMIGOS.", price: "7 DT" }
  ]
};
