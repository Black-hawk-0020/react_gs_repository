class Products {
  constructor(products) {
    this.products = products;
  }
  add(obj) {
    this.products.push(obj);
  }
  plus(id) {
    const obg = this.products.find((item) => item.id == id);
    if (obg) return (obg.number += 1);
  }
  minus(id) {
    const obg = this.products.find((item) => item.id == id);
    if (obg.number>0) return (obg.number -= 1);
  }
  delete(id) {
    return (this.products = this.products.filter((item) => item.id !== id));
  }
}

const productsObj = new Products([
  {
    id: 1,
    name: "Ноутбук",
    category: "Техніка",
    price: 23000,
    number: 10,
    completed: true,
  },
  {
    id: 2,
    name: "Навушники",
    category: "Аксесуари",
    price: 2450,
    number: 20,
    completed: true,
  },
  {
    id: 3,
    name: "Клавіатура",
    category: "Аксесуари",
    price: 400,
    number: 10,
    completed: true,
  },
  {
    id: 4,
    name: "Мишка",
    category: "Аксесуари",
    price: 200,
    number: 4,
    completed: true,
  },
  {
    id: 5,
    name: "Колонки",
    category: "Аксесуари",
    price: 2000,
    number: 8,
    completed: true,
  },
  {
    id: 6,
    name: "Планшет",
    category: "Техніка",
    price: 5000,
    number: 3,
    completed: true,
  },
]);
let productsArr = productsObj.products;
export { productsObj, Products, productsArr };
