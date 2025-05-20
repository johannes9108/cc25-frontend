/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import ProductImageModal from "./ProductImageModal";
import { useSelectedProductsStore } from "@/lib/store";
import styles from "./styles.module.css";

export interface Product {
  [key: string]: string | string[] | any;
}

const ProductList = ({ allProducts }: { allProducts: Product[] }) => {
  const { selectedProducts, setSelectedProducts } = useSelectedProductsStore();
  const [showModal, setShowModal] = useState(false);
  const [productImage, setProductImage] = useState<string | null>(null);

  const isProductSelected = (product: Product): boolean => {
    return selectedProducts.some((p) => p === product);
  };

  const toggleProductSelection = (product: Product) => {
    setSelectedProducts((prev: Product[]) =>
      isProductSelected(product)
        ? prev.filter((p) => p !== product)
        : [...prev, product]
    );
  };

  const handleImageClick = (product: Product) => {
    setShowModal(true);
    if (product.images && product.images.length > 0) {
      setProductImage(product.images[0]);
    }else{
      setProductImage(product.image)
    }

  };

  const handleCloseModal = () => {
    setShowModal(false);
    setProductImage(null);
  };

  const getProductValue = (product: Product, key: string): string | any => {
    const value = product[key];
    if (Array.isArray(value)) return value[0];
    return value;
  };

  const isImageUrl = (value: any): boolean => {
    if (typeof value === "string")
      return (
        value.endsWith("jpg") ||
        value.endsWith("png") ||
        value.endsWith("jpeg") ||
        value.endsWith("gif") ||
        value.endsWith("svg") ||
        value.endsWith("webp")
      );
    if (Array.isArray(value) && value.length > 0)
      return typeof value[0] === "string" && isImageUrl(value[0]);
    return false;
  };

  const renderCell = (product: Product, key: string) => {
    const value = getProductValue(product, key);
    if (isImageUrl(product[key])) {
      return (
        <Image
        src={value}
        alt="Product Image"
        className={styles.image}
        width={50}
        height={50}
        onClick={() => handleImageClick(product)}
      />
      );
    }

    return value;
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
                    {isImageUrl(product[key])
                      ? renderCell(product, key)
                      : typeof product[key] === "object"
                      ? JSON.stringify(product[key])
                      : renderCell(product, key)}
                  </span>
                ))}
                <span className={styles.cell}>
                  <input
                    type="checkbox"
                    checked={isProductSelected(product)}
                    onChange={() => toggleProductSelection(product)}
                  />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Link href="/dashboard/preview">
        <button className={styles.previewbutton}>Preview</button>
      </Link>
    </>
  );
};

export default ProductList;
