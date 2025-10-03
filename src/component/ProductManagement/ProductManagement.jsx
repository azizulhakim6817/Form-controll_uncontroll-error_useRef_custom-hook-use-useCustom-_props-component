import { useState } from "react";
import ProductForm from "./ProductForm";
import ProductTable from "./ProductTable";

const ProductManagement = () => {
  const [products, setProduct] = useState([]);

  const handleProduct = (newProducts) => {
    const newProduct = [...products, newProducts];
    setProduct(newProduct);
  };

  return (
    <div>
      <h3>This is product management page</h3>
      <ProductForm handleProduct={handleProduct}></ProductForm>
      <ProductTable products={products}></ProductTable>
    </div>
  );
};

export default ProductManagement;
