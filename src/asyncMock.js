

const products = [
  {
    id: "1",
    name: "Campera Adidas",
    price: 60000,
    category: "camperas",
    img: "/img/campera-adidas.jpg",
    stock: 15,
    description: "Campera deportiva Adidas cómoda y liviana."
  },
  {
    id: "2",
    name: "Campera Nike",
    price: 65000,
    category: "camperas",
    img: "/img/campera-nike.jpg",
    stock: 20,
    description: "Campera Nike ideal para entrenamiento."
  },
  {
    id: "3",
    name: "Campera Under Armour",
    price: 58000,
    category: "camperas",
    img: "/img/campera-under.jpg",
    stock: 12,
    description: "Campera térmica para clima frío."
  },
  {
    id: "4",
    name: "Pantalón Puma",
    price: 40000,
    category: "pantalones",
    img: "/img/pantalon-puma.jpg",
    stock: 25,
    description: "Pantalón deportivo cómodo y flexible."
  },
  {
    id: "5",
    name: "Pantalón Reebok",
    price: 42000,
    category: "pantalones",
    img: "/img/pantalon-reebok.jpg",
    stock: 18,
    description: "Pantalón liviano con excelente ajuste."
  },
  {
    id: "6",
    name: "Pantalón Nike",
    price: 45000,
    category: "pantalones",
    img: "/img/pantalon-nike.jpg",
    stock: 22,
    description: "Pantalón con tecnología Dry Fit."
  },
  {
    id: "7",
    name: "Zapatillas Adidas",
    price: 90000,
    category: "zapatillas",
    img: "/img/zapatillas-adidas.jpg",
    stock: 10,
    description: "Zapatillas con gran amortiguación."
  },
  {
    id: "8",
    name: "Zapatillas Nike",
    price: 95000,
    category: "zapatillas",
    img: "/img/zapatillas-nike.jpg",
    stock: 8,
    description: "Zapatillas cómodas para running."
  },
  {
    id: "9",
    name: "Zapatillas Puma",
    price: 85000,
    category: "zapatillas",
    img: "/img/zapatillas-puma.jpg",
    stock: 14,
    description: "Zapatillas versátiles para uso diario."
  }
];


const delay = (ms) => new Promise(res => setTimeout(res, ms));


export const getProducts = async () => {
  await delay(500);
  return products;
};


export const getProductsByCategory = async (categoryId) => {
  await delay(500);
  return products.filter(prod => prod.category === categoryId);
};


export const getProductById = async (productId) => {
  await delay(500);
  return products.find(prod => prod.id === productId);
};


export const decreaseStock = (productId, quantity = 1) => {
  const product = products.find(p => p.id === productId);

  if (product && product.stock >= quantity) {
    product.stock -= quantity;
  }
};