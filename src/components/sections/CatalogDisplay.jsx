import ProductCard from "../products/ProductCard";
import { products } from "../../assets/data/data";

const CatalogDisplay = ({ selectProduct }) => {
  return (
    <div className="w-full flex flex-col justify-center items-center gap-4">
      <h1 className="zen-old-mincho-black text-3xl md:text-5xl text-center">
        Todos los productos
      </h1>
      <div className="w-full max-w-8xl px-6 mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 mt-3 gap-4 md:gap-6 lg:gap-10 xl:gap-12">
        {products.map((product, index) => (
          <div key={index} onClick={() => selectProduct(product)}>
            <ProductCard product={product} />
          </div>
        ))}
        {/* <ProductCard product={products[0]} />
        <ProductCard product={products[1]} />
        <ProductCard product={products[2]} />
        <ProductCard product={products[3]} />
        <ProductCard product={products[4]} /> */}
      </div>
    </div>
  );
};

export default CatalogDisplay;
