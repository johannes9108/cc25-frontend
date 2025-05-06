import React from 'react'
import './ProductImageModal.css'

const ProductImageModal = ({ productImage, onClose }: { productImage: string | null; onClose: () => void }) => {
    if (!productImage) return null;
  
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <img src={productImage} alt="Product" />
          <button className="close-button" onClick={onClose}>Close</button>
        </div>
      </div>
    );
  };
  
  export default ProductImageModal;