import { useState } from "react";

const ProductForm = ({ handleProduct }) => {
  const [error, setError] = useState("");

  const handleProductSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const price = e.target.price.value;
    const quantity = e.target.quantity.value;

    const newProduct = {
      name,
      price,
      quantity,
    };

    if (name.length === 0) {
      setError("Please provite a product name");
      return;
    } else if (price.length === 0) {
      setError("Please provite a price");
      return;
    } else if (price < 0) {
      setError("Price can not be negative ");
      return;
    } else if (quantity.length === 0) {
      setError("Plese quantity add! ");
      return;
    }
    //console.log(newProduct);
    handleProduct(newProduct);
    setError("");
    e.target.reset();
  };

  return (
    <div>
      <h3>Product Form Page</h3>
      <form onSubmit={handleProductSubmit}>
        <input type="text" name="name" placeholder="Product name..." />
        <br />
        <input type="text" name="price" placeholder="Product Price..." />
        <br />
        <input type="text" name="quantity" placeholder=" queantity..." />
        <br />
        <input type="submit" value="Submit" />
      </form>
      <p style={{ color: "res" }}>{error}</p>
    </div>
  );
};

export default ProductForm;
