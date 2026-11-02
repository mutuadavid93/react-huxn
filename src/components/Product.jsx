const Product = ({ name, price }) => {
  name = name ?? "Pishori";
  price = price ?? 200;

  return (
    <>
      <h2>Product: {name}</h2>
      <p>Product's price: {price}</p>

      <Card>
        <h3>Additional Info</h3>
        <p>This is a great product.</p>
      </Card>
    </>
  );
};

// Receive children props. Passed from the parent component
const Card = ({ children }) => {
  return <div className="card">{children}</div>;
};

export default Product;
