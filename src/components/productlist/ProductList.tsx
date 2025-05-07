"use client";
import React, { useState } from "react";
import ProductImageModal from "./ProductImageModal";
import styles from "./styles.module.css";

interface Product {
  id: number;
  name: string;
  description: string;
  image: string;
  discountAmount: string;
  amount: number;
  sku: string;
}

const ProductList = ({ allProducts }: { allProducts: Product[] }) => {
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [productImage, setProductImage] = useState<string | null>(null);

  const handleImageClick = (product: Product) => {
    setShowModal(true);
    setProductImage(product.image);
  };
  const handleCloseModal = () => {
    setShowModal(false);
    setProductImage(null);
  };

  return (
    <>
      {showModal && <ProductImageModal productImage={productImage} onClose={handleCloseModal} />}
      <main className={styles.main}>
        <div className={styles.container}>
          <ul className={styles.productlist}>
            <li className={`${styles.header} ${styles.row}`}>
              <span className={styles.cell}>Image</span>
              <span className={styles.cell}>ID</span>
              <span className={styles.cell}>Title</span>
              <span className={styles.cell}>Description</span>
              <span className={styles.cell}>Amount</span>
              <span className={styles.cell}>Discount</span>
              <span className={styles.cell}>SKU</span>
              <span className={styles.cell}>Add</span>
            </li>
            {allProducts.map((product) => (
              <li key={product.id} className={styles.row}>
                <span className={`${styles.cell} ${styles.image} ${styles.imagecontainer}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    onClick={() => handleImageClick(product)}
                  />
                </span>
                <span className={styles.cell}>{product.id}</span>
                <span className={styles.cell}>{product.name}</span>
                <span className={styles.cell}>{product.description}</span>
                <span className={styles.cell}>{product.amount}</span>
                <span className={styles.cell}>{product.discountAmount}</span>
                <span className={styles.cell}>{product.sku}</span>

                <span className={styles.cell}>
                  <input
                    type="checkbox"
                    value={product.id}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedProducts([...selectedProducts, product]);
                      } else {
                        setSelectedProducts(selectedProducts.filter((p) => p.id !== product.id));
                      }
                    }}
                  />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <button
        className={styles.previewbutton}
        onClick={() => alert(JSON.stringify(selectedProducts))}
      >
        Add to preview
      </button>
    </>
  );
};

export default ProductList;
