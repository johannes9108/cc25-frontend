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
              <span className={styles.cellImage}>Image</span>
              <span className={styles.cellId}>ID</span>
              <span className={styles.cellTitle}>Title</span>
              <span className={styles.cellDesc}>Description</span>
              <span className={styles.cellAmount}>Amount</span>
              <span className={styles.cellDiscount}>Discount</span>
              <span className={styles.cellSku}>SKU</span>
              <span className={styles.cellAdd}>Add</span>
            </li>
            {allProducts.map((product) => (
           <li key={product.id} className={styles.row}>
           <span className={`${styles.cell} ${styles.cellImage} ${styles.imagecontainer}`}>
             <img
               src={product.image}
               alt={product.name}
               onClick={() => handleImageClick(product)}
             />
           </span>
           <span className={`${styles.cell} ${styles.cellId}`}>{product.id}</span>
           <span className={`${styles.cell} ${styles.cellTitle}`}>{product.name}</span>
           <span className={`${styles.cell} ${styles.cellDesc}`}>{product.description}</span>
           <span className={`${styles.cell} ${styles.cellAmount}`}>{product.amount}</span>
           <span className={`${styles.cell} ${styles.cellDiscount}`}>{product.discountAmount}</span>
           <span className={`${styles.cell} ${styles.cellSku}`}>{product.sku}</span>
           <span className={`${styles.cell} ${styles.cellAdd}`}>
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
