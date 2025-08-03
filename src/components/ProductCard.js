import React from "react";

const ProductCard = ({ product, inCart, toggleCart }) => (
  <div className="col mb-5">
    <div className="card h-100">
      <img className="card-img-top" src={product.image} alt={product.name} />
      <div className="card-body p-4">
        <div className="text-center">
          <h5 className="fw-bolder">{product.name}</h5>
          {product.price}
        </div>
      </div>
      <div className="card-footer p-4 pt-0 border-top-0 bg-transparent">
        <div className="text-center">
          <button
            className="btn btn-outline-dark mt-auto"
            onClick={() => toggleCart(product.id)}
          >
            {inCart ? "Remove from Cart" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  </div>
);

export default ProductCard;

