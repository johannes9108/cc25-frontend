"use client";
import React, { useState } from "react";
import ProductImageModal from "./ProductImageModal";
import styles from "./styles.module.css";

const ProductList = ({ allProducts }: any) => {
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [productImage, setProductImage] = useState<string | null>(null);

  const handleImageClick = (product: any) => {
    setShowModal(true);
    setProductImage(product.image);
  };
  const handleCloseModal = () => {
    setShowModal(false);
    setProductImage(null);
  };

  const uniqueKeys = Array.from(
    new Set(allProducts.flatMap((product: any) => Object.keys(product)))
  ).sort((a, b) => {
    if (/(img|image|images|thumbnail)/i.test(a as string)) return -1;
    if (/(img|image|images|thumbnail)/i.test(b as string)) return 1;
    return 0;
  });

  return (
    <>
      {showModal && (
        <ProductImageModal
          productImage={productImage}
          onClose={handleCloseModal}
        />
      )}
      <main className={styles.main}>
        <div className={styles.container}>
          <ul className={styles.productlist}>
            <li className={`${styles.header} ${styles.row}`}>
              {uniqueKeys.map((item, index) => (
                <span key={index} className={styles.cell}>
                  {(item as string).charAt(0).toUpperCase() +
                    (item as string).slice(1)}
                </span>
              ))}
              <span className={styles.cell}>Add to preview</span>
            </li>

            {allProducts.map((product: any, index: any) => (
              <li key={index} className={styles.row}>
                {uniqueKeys.map((key, index) => (
                  <span key={index + 1000} className={styles.cell}>
                    {typeof product[key as keyof typeof product] === "string" &&
                    (product[key as keyof typeof product] as string).startsWith(
                      "http"
                    ) ? (
                      <img
                        src={product[key as keyof typeof product] as string}
                        alt="Product Image"
                        className={styles.image}
                        onClick={() => handleImageClick(product)}
                      />
                    ) : (
                      product[key as keyof typeof product]
                    )}
                  </span>
                ))}
                <span className={styles.cell}>
                  <input type="checkbox" />{" "}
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
