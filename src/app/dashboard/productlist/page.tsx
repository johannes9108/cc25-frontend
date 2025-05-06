import React from "react";
import ProductList from "@/components/ProductList";
import "./productlist.css";

const allProducts = [
  {
    id: 1,
    name: "Product 1",
    description: "Description 1",
    price: "$10",
    image: "https://picsum.photos/id/101/200/300",
  },
  {
    id: 2,
    name: "Product 2",
    description: "Description 2",
    price: "$20",
    image: "https://picsum.photos/id/102/200/300",
  },
  {
    id: 3,
    name: "Product 3",
    description: "Description 3",
    price: "$30",
    image: "https://picsum.photos/id/103/200/300",
  },
  {
    id: 4,
    name: "Product 4",
    description: "Description 4",
    price: "$40",
    image: "https://picsum.photos/id/104/200/300",
  },
  {
    id: 5,
    name: "Product 5",
    description: "Description 5",
    price: "$50",
    image: "https://picsum.photos/id/109/200/300",
  },
  {
    id: 6,
    name: "Product 6",
    description: "Description 6",
    price: "$60",
    image: "https://picsum.photos/id/106/200/300",
  },
  {
    id: 7,
    name: "Product 7",
    description: "Description 7",
    price: "$70",
    image: "https://picsum.photos/id/107/200/300",
  },
  {
    id: 8,
    name: "Product 8",
    description: "Description 8",
    price: "$80",
    image: "https://picsum.photos/id/108/200/300",
  },
];

const page = () => {
  return <ProductList allProducts={allProducts} />;
};

export default page;
