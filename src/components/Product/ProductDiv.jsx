import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useProducts } from "../../context/ProductContext";

const ProductDiv = () => {
  const { id } = useParams();
  const { products } = useProducts();
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    // Find the product by ID from context
    const match = products.find(
      (item) => String(item.id) === String(id)
    );
    setProduct(match || null);

    // Handle selecting the correct image field (array of File objects, or leave blank if none)
    if (match) {
      // Check if "images" exists (File objects from AddPost), otherwise use empty array
      if (match.images && match.images.length > 0) {
        setSelectedImage(URL.createObjectURL(match.images[0]));
      } else if (match.imageUrls && match.imageUrls.length > 0) {
        setSelectedImage(match.imageUrls[0]);
      }
    }
  }, [id, products]);

  if (!product)
    return <div className="text-center mt-12 text-xl font-bold text-red-600">Product not found.</div>;

  return (
    <div className="mt-1">
      <div className="px-36 py-2 text-xl text-gray-600">
        <nav className="flex items-center space-x-2">
          <span onClick={() => navigate('/')} className="hover:underline cursor-pointer text-blue-600">
            Home
          </span>
          <span>/</span>
          <span className="hover:underline cursor-pointer text-blue-600">
            Category
          </span>
          <span>/</span>
          <span className="text-gray-800 font-semibold">{product.productName}</span>
        </nav>
      </div>
      <div className="px-32">
        <div className="p-4">
          <div className="flex">
            <div className="w-[600px]">
              <div className="w-[600px] bg-black">
                <img
                  src={selectedImage}
                  alt={product.productName}
                  className="w-[600px] h-96 object-contain rounded-lg"
                />
              </div>
              <div className="flex gap-2 mt-4">
                {/* handle images array */}
                {product.images &&
                  product.images.map(
                    (img, i) =>
                      img && (
                        <img
                          key={i}
                          src={URL.createObjectURL(img)}
                          alt={`Preview ${i + 1}`}
                          onClick={() => setSelectedImage(URL.createObjectURL(img))}
                          className="w-24 h-24 object-contain rounded cursor-pointer bg-black"
                        />
                      )
                  )}
                {/* fallback for imageUrls (previous Firebase logic) */}
                {product.imageUrls &&
                  product.imageUrls.map(
                    (url, i) =>
                      url && (
                        <img
                          key={i}
                          src={url}
                          alt={`Preview ${i + 1}`}
                          onClick={() => setSelectedImage(url)}
                          className="w-24 h-24 object-contain rounded cursor-pointer bg-black"
                        />
                      )
                  )}
              </div>
            </div>
            <div className="ml-8">
              <h1 className="text-3xl font-bold">{product.productName}</h1>
              <p className="text-lg text-gray-500">
                Location: {product.location}
              </p>
              <p className="text-xl text-gray-700 mt-1 font-semibold">₹{product.price}</p>
              <p className="text-md text-gray-600">user: {product.userName}</p>
              <p className="text-md text-gray-600">Phone: {product.phone}</p>
              <p className="mt-4 text-xl w-[600px]">{product.description}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDiv;
