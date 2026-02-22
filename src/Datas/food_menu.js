let allFoodMenus = [
  {
    name: "MOMO",
    id: 1001,
    price: 140,
    quantity: 100,
    unit: "plate",
    subMenus: [
      { name: "Buff Momo", id: 2001, price: 150, quantity: 30 },
      {
        name: "Veg Momo",
        id: 2002,
        price: 140,
        quantity: 30,
      },
      {
        name: "Chicken Momo",
        id: 2003,
        price: 190,
        quantity: 40,
      },
    ],
  },
  {
    name: "Chowmein",
    id: 1002,
    price: 120,
    quantity: 100,
    unit: "plate",
    subMenus: [
      { name: "Buff Chowmein", id: 2004, price: 130, quantity: 30 },
      { name: "Veg Chowmein", id: 2005, price: 120, quantity: 30 },
      { name: "Chicken Chowmein", id: 2006, price: 140, quantity: 40 },
    ],
  },
  {
    name: "Burger",
    id: 1003,
    price: 120,
    quantity: 100,
    unit: "piece",
    subMenus: [
      { name: "Ham Burger", id: 2007, price: 130, quantity: 30 },
      { name: "Veg Burger", id: 2008, price: 120, quantity: 30 },
      { name: "Chicken Burger", id: 2009, price: 140, quantity: 40 },
    ],
  },
  {
    name: "Kima Noodles",
    id: 1004,
    price: 150,
    quantity: 100,
    unit: "plate",
    subMenus: [
      { name: "Buff Kima Noodles", id: 2010, price: 160, quantity: 30 },
      { name: "Veg Kima Noodles", id: 2011, price: 140, quantity: 30 },
      { name: "Chicken Kima Noodles", id: 2012, price: 170, quantity: 40 },
    ],
  },
  {
    name: "Pizza",
    id: 1005,
    price: 300,
    quantity: 50,
    unit: "piece",
    subMenus: [
      { name: "Cheese Pizza", id: 2013, price: 320, quantity: 15 },
      { name: "Veg Pizza", id: 2014, price: 300, quantity: 15 },
      { name: "Chicken Pizza", id: 2015, price: 350, quantity: 20 },
    ],
  },
  {
    name: "Sandwich",
    id: 1006,
    price: 100,
    quantity: 80,
    unit: "piece",
    subMenus: [
      { name: "Veg Sandwich", id: 2016, price: 100, quantity: 25 },
      { name: "Egg Sandwich", id: 2017, price: 120, quantity: 25 },
      { name: "Chicken Sandwich", id: 2018, price: 150, quantity: 30 },
    ],
  },
  {
    name: "Fried Rice",
    id: 1007,
    price: 180,
    quantity: 100,
    unit: "plate",
    subMenus: [
      { name: "Veg Fried Rice", id: 2019, price: 180, quantity: 30 },
      { name: "Egg Fried Rice", id: 2020, price: 200, quantity: 30 },
      { name: "Chicken Fried Rice", id: 2021, price: 230, quantity: 40 },
    ],
  },
  {
    name: "Thukpa",
    id: 1008,
    price: 160,
    quantity: 90,
    unit: "bowl",
    subMenus: [
      { name: "Veg Thukpa", id: 2022, price: 160, quantity: 30 },
      { name: "Buff Thukpa", id: 2023, price: 180, quantity: 30 },
      { name: "Chicken Thukpa", id: 2024, price: 200, quantity: 30 },
    ],
  },

  // 9–25 NEW ITEMS

  {
    name: "Sekuwa",
    id: 1009,
    price: 250,
    quantity: 60,
    unit: "plate",
    subMenus: [
      { name: "Buff Sekuwa", id: 2025, price: 260, quantity: 20 },
      { name: "Pork Sekuwa", id: 2026, price: 270, quantity: 20 },
      { name: "Chicken Sekuwa", id: 2027, price: 280, quantity: 20 },
    ],
  },

  {
    name: "Samosa",
    id: 1010,
    price: 40,
    quantity: 200,
    unit: "piece",
    subMenus: [
      { name: "Veg Samosa", id: 2028, price: 40, quantity: 70 },
      { name: "Paneer Samosa", id: 2029, price: 50, quantity: 60 },
      { name: "Chicken Samosa", id: 2030, price: 60, quantity: 70 },
    ],
  },

  {
    name: "Roll",
    id: 1011,
    price: 120,
    quantity: 100,
    unit: "piece",
    subMenus: [
      { name: "Veg Roll", id: 2031, price: 120, quantity: 30 },
      { name: "Egg Roll", id: 2032, price: 140, quantity: 30 },
      { name: "Chicken Roll", id: 2033, price: 160, quantity: 40 },
    ],
  },

  {
    name: "Pasta",
    id: 1012,
    price: 220,
    quantity: 80,
    unit: "plate",
    subMenus: [
      { name: "White Sauce Pasta", id: 2034, price: 230, quantity: 30 },
      { name: "Red Sauce Pasta", id: 2035, price: 220, quantity: 25 },
      { name: "Chicken Pasta", id: 2036, price: 260, quantity: 25 },
    ],
  },

  {
    name: "Hot Dog",
    id: 1013,
    price: 150,
    quantity: 70,
    unit: "piece",
    subMenus: [
      { name: "Classic Hot Dog", id: 2037, price: 150, quantity: 25 },
      { name: "Cheese Hot Dog", id: 2038, price: 170, quantity: 20 },
      { name: "Chicken Hot Dog", id: 2039, price: 190, quantity: 25 },
    ],
  },

  {
    name: "Chatpate",
    id: 1014,
    price: 80,
    quantity: 150,
    unit: "plate",
    subMenus: [
      { name: "Classic Chatpate", id: 2040, price: 80, quantity: 50 },
      { name: "Aloo Chatpate", id: 2041, price: 90, quantity: 50 },
      { name: "Spicy Chatpate", id: 2042, price: 100, quantity: 50 },
    ],
  },

  {
    name: "Lassi",
    id: 1015,
    price: 90,
    quantity: 120,
    unit: "glass",
    subMenus: [
      { name: "Sweet Lassi", id: 2043, price: 90, quantity: 40 },
      { name: "Salt Lassi", id: 2044, price: 90, quantity: 40 },
      { name: "Mango Lassi", id: 2045, price: 110, quantity: 40 },
    ],
  },

  {
    name: "Tea",
    id: 1016,
    price: 30,
    quantity: 300,
    unit: "cup",
    subMenus: [
      { name: "Milk Tea", id: 2046, price: 30, quantity: 100 },
      { name: "Black Tea", id: 2047, price: 25, quantity: 100 },
      { name: "Masala Tea", id: 2048, price: 40, quantity: 100 },
    ],
  },

  {
    name: "Coffee",
    id: 1017,
    price: 80,
    quantity: 150,
    unit: "cup",
    subMenus: [
      { name: "Black Coffee", id: 2049, price: 80, quantity: 50 },
      { name: "Milk Coffee", id: 2050, price: 90, quantity: 50 },
      { name: "Cold Coffee", id: 2051, price: 120, quantity: 50 },
    ],
  },

  {
    name: "Ice Cream",
    id: 1018,
    price: 100,
    quantity: 100,
    unit: "cup",
    subMenus: [
      { name: "Vanilla", id: 2052, price: 100, quantity: 35 },
      { name: "Chocolate", id: 2053, price: 120, quantity: 35 },
      { name: "Strawberry", id: 2054, price: 110, quantity: 30 },
    ],
  },

  {
    name: "Paneer Chilli",
    id: 1019,
    price: 240,
    quantity: 60,
    unit: "plate",
    subMenus: [
      { name: "Dry Paneer Chilli", id: 2055, price: 240, quantity: 20 },
      { name: "Gravy Paneer Chilli", id: 2056, price: 260, quantity: 20 },
      { name: "Spicy Paneer Chilli", id: 2057, price: 270, quantity: 20 },
    ],
  },

  {
    name: "Chicken Chilli",
    id: 1020,
    price: 260,
    quantity: 60,
    unit: "plate",
    subMenus: [
      { name: "Dry Chicken Chilli", id: 2058, price: 260, quantity: 20 },
      { name: "Gravy Chicken Chilli", id: 2059, price: 280, quantity: 20 },
      {
        name: "Extra Spicy Chicken Chilli",
        id: 2060,
        price: 300,
        quantity: 20,
      },
    ],
  },

  {
    name: "Dal Bhat Set",
    id: 1021,
    price: 300,
    quantity: 80,
    unit: "set",
    subMenus: [
      { name: "Veg Dal Bhat", id: 2061, price: 300, quantity: 30 },
      { name: "Chicken Dal Bhat", id: 2062, price: 350, quantity: 30 },
      { name: "Mutton Dal Bhat", id: 2063, price: 400, quantity: 20 },
    ],
  },
];

export default allFoodMenus;
