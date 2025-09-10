import React from 'react';
import ContentBox from './Contents/ContentBox';
import { useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';

const Content = () => {
  const { products } = useProducts();

  const navigate = useNavigate();

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`); 
  } 

  return (
    <div className="relative">
      <div className="px-44">
        <h1 className="text-2xl font-medium my-4">Fresh recommendations</h1>
        <div className="flex flex-wrap gap-4">
          {products.map((product) => (
            <ContentBox key={product.id} data={product}
              onClick={() => handleProductClick(product.id)} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Content;
