import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useParams,
} from "react-router-dom";
import { Card, Button } from "flowbite-react";

const products = [
  {
    id: 1,
    title: "iPhone 15 Pro",
    desc: "Eng kuchli Apple smartfoni",
    price: "1200$",
  },
  {
    id: 2,
    title: "Samsung S24 Ultra",
    desc: "AI imkoniyatlariga ega flagman",
    price: "1100$",
  },
  {
    id: 3,
    title: "MacBook Air M3",
    desc: "Yengil va juda tezkor noutbuk",
    price: "1300$",
  },
  {
    id: 4,
    title: "Sony WH-1000XM5",
    desc: "Shovqinni eng yaxshi bo'g'uvchi quloqchin",
    price: "350$",
  },
  {
    id: 5,
    title: "Apple Watch Series 9",
    desc: "Sog'liqni kuzatish uchun aqlli soat",
    price: "400$",
  },
  {
    id: 6,
    title: "PlayStation 5 Slim",
    desc: "Geymerlar uchun eng yaxshi tanlov",
    price: "500$",
  },
  {
    id: 7,
    title: "iPad Pro M2",
    desc: "Professional darajadagi planshet",
    price: "900$",
  },
  {
    id: 8,
    title: "AirPods Pro 2",
    desc: "Magik ovoz sifatiga ega quloqchin",
    price: "250$",
  },
];

const ProductList = () => {
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-10 text-gray-800">
        Bizning Mahsulotlar
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((product) => (
          <Card
            key={product.id}
            className="max-w-sm hover:shadow-lg transition-shadow"
          >
            <h5 className="text-xl font-bold tracking-tight text-gray-900">
              {product.title}
            </h5>
            <p className="font-normal text-gray-700">
              {product.desc.slice(0, 30)}...
            </p>
            <Link to={`/product/${product.id}`}>
              <Button color="blue" className="w-full text-white">
                Batafsil ko'rish
              </Button>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
};

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product)
    return (
      <div className="text-center mt-20 text-red-500">Mahsulot topilmadi!</div>
    );

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <Card className="max-w-xl w-full">
        <h2 className="text-4xl font-extrabold text-blue-600 mb-4">
          {product.title}
        </h2>
        <div className="border-t border-b py-4 my-2">
          <p className="text-lg text-gray-600 mb-4">{product.desc}</p>
          <span className="text-2xl font-bold text-green-500">
            Narxi: {product.price}
          </span>
        </div>
        <Link to="/">
          <Button color="gray" outline={true}>
            Orqaga qaytish
          </Button>
        </Link>
      </Card>
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductDetail />} />
      </Routes>
    </Router>
  );
}
