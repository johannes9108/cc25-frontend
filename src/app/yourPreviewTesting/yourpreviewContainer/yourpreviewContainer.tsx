'use client'
import React, {useState, useEffect, forwardRef, useImperativeHandle } from 'react'
import { Yourpreviewheader as Header } from './yourpreviewHeader'
import './yourpreviewstyling/yourpreviewContainer.css';


type Product = {
  id: string | number;
  title: string;
  price?: string | number;
  image?: string;
};

export interface YourPreviewHandle  {
     showPreview: () => void;
}

export const YourPreviewContainer = forwardRef<YourPreviewHandle, { API: string }>((props, ref) => {
  const [data, setData] = useState<{ id: number; title: string; image?: string; images?: string[]; price?: string }[] | null>(null);

  useImperativeHandle(ref, () => ({
    showPreview: async () => {
      console.log("this is being called");
      const url = `${props.API}`;
  
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`Response status: ${response.status}`);
        }
  
        const json = await response.json();
  
        const normalizeProduct = (item: any, index: number): Product => ({
          id: item.id || item._id || item.product_id || index,
          title: item.title || item.name || item.product_name || "No title",
          price: item.price || item.cost || null,
          image: item.image || (item.images && item.images[0]) || item.thumbnail || item.image_link || null,
        });
  
        let normalizedData = [];
  
        if (Array.isArray(json)) {
          normalizedData = json.map(normalizeProduct);
        } else if (json.products && Array.isArray(json.products)) {
          normalizedData = json.products.map(normalizeProduct);
        } else if (typeof json === "object") {
          normalizedData = Object.keys(json).map((key, i) =>
            normalizeProduct(json[key], i)
          );
        }
  
        setData(normalizedData);
        console.log("Normalized:", normalizedData);
      } catch (error: any) {
        console.error(error.message);
      }
    }
  }));
  

  return (
    <>
      <Header />
      <main>
        <ul className="product-list">
          {data && data.map((item: any) => (
            <li key={item.id}>
              {item.image ? (
                <img src={item.image} alt={item.title} />
              ) : (
                item.images && item.images.length > 0 && (
                  <img src={item.images[0]} alt={item.title} />
                )
              )}
              <h2>{item.title}</h2>
              <h3>{item.price}</h3>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
});

