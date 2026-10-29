const ProductInfo = () => {
  // JavaScript Object
  const product = {
    name: "Kipatalishi",
    price: 1200,
    availability: "In stock"
  };

  return (
    <h1>
      <p>Name: {product?.name}</p>
      <p>Price: ${product?.price}</p>
      <p>Availability: {product?.availability}</p>
    </h1>
  );
};

export default ProductInfo;
