'use client'
import React, {useState} from 'react'
import ProductImageModal from './Modals/ProductImageModal';

interface Product {
  id: number;
  name: string;
  description: string;
  image: string;
}

const ProductList = ({allProducts}: { allProducts: Product[] }) => {

const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);
const [showModal, setShowModal] = useState(false);
const [productImage, setProductImage] = useState<string | null>(null);

const handleImageClick = (product: Product) => {
  setShowModal(true); 
  setProductImage(product.image);
}
const handleCloseModal = () => {
    setShowModal(false);
    setProductImage(null);
  };
  
  return (
    <>
      {showModal && (
        <ProductImageModal productImage={productImage} onClose={handleCloseModal} />
      )}
      <main className='list-main-container'>
        <div className='list-container'>
          <ul className="product-list">
            <li className="product-list-row header">
              <span className="cell id">ID</span>
              <span className="cell title">Title</span>
              <span className="cell description">Description</span>
              <span className="cell image">Image</span>
              <span className='cell add'>Add</span>
            </li>
            {allProducts.map(product => (
              <li key={product.id} className="product-list-row">
                <span className="cell id">{product.id}</span>
                <span className="cell title">{product.name}</span>
                <span className="cell description">{product.description}</span>
                <span className="cell image image_container">
                  <img src={product.image} alt={product.name} onClick={() => handleImageClick(product)} />
                </span>
                <span className="cell add">
                  <input
                    type='checkbox'
                    className="add-checkbox"
                    value={product.id}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedProducts([...selectedProducts, product]);
                      } else {
                        setSelectedProducts(selectedProducts.filter(p => p.id !== product.id));
                      }
                    }}
                  />
                </span>
              </li>
            ))}
          </ul>
          <button className='add-to-preview' onClick={() => alert(JSON.stringify(selectedProducts))}>Add to preview</button>
        </div>
      </main>
    </>
  );
}

export default ProductList