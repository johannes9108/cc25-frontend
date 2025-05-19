"use client";
import { forwardRef, useImperativeHandle } from "react";
import styles from "./style.module.css";
import { useSelectedProductsStore } from "@/lib/store";
import { Product } from "@/components/productlist/ProductList";

export interface HandleSubmit {
  showPreview: () => void;
}

export const PreviewContainer = forwardRef<HandleSubmit, { API: string }>(
  (props, ref) => {
    const { selectedProducts } = useSelectedProductsStore();

    // const [data, setData] = useState<
    //   | {
    //       id: number;
    //       title: string;
    //       image?: string;
    //       images?: string[];
    //       price?: string;
    //     }[]
    //   | null
    // >(null);

    // useImperativeHandle(ref, () => ({
    //   showPreview: async () => {
    //     const url = "https://dummyjson.com/products";

    //     try {
    //       const response = await fetch(url);
    //       if (!response.ok) {
    //         throw new Error(`Response status: ${response.status}`);
    //       }

    //       const json = await response.json();

    //       const normalizeProduct = (item: any, index: number): Product => ({
    //         id: item.id || item._id || item.product_id || index,
    //         title: item.title || item.name || item.product_name || "No title",
    //         price: item.price || item.cost || null,
    //         image:
    //           item.image ||
    //           (item.images && item.images[0]) ||
    //           item.thumbnail ||
    //           item.image_link ||
    //           null,
    //       });

    //       let normalizedData = [];

    //       if (Array.isArray(json)) {
    //         normalizedData = json.map(normalizeProduct);
    //       } else if (json.products && Array.isArray(json.products)) {
    //         normalizedData = json.products.map(normalizeProduct);
    //       } else if (typeof json === "object") {
    //         normalizedData = Object.keys(json).map((key, i) =>
    //           normalizeProduct(json[key], i)
    //         );
    //       }

    //       setData(normalizedData);
    //     } catch (error: any) {
    //       console.error(error.message);
    //     }
    //   },
    // }));

    return (
      <div className={styles.previewcontainer}>
        <ul className={styles.productlist}>
          {selectedProducts &&
            selectedProducts.map((item: any, index: number) => (
              <li key={index}>
                {item.image ? (
                  <img src={item.image} alt={item.title} />
                ) : (
                  item.images &&
                  item.images.length > 0 && (
                    <img src={item.images[0]} alt={item.title} />
                  )
                )}
                {Object.entries(item)
                  .filter(([key]) => key !== "image" && key !== "images")
                  .map(([key, value]) => (
                    <p key={key}>
                      <span className="font-bold">{key}:</span>{" "}
                      {value as string}
                    </p>
                  ))}
              </li>
            ))}
        </ul>
      </div>
    );
  }
);
