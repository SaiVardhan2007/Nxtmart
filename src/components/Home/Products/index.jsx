import "./index.css";
import { useEffect, useState } from "react";
import Sidebar from "../Sidebar";
import { BeatLoader } from "react-spinners";

const API_URL = "https://apis2.ccbp.in/nxt-mart/category-list-details";

function ProductPage() {
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [quantities, setQuantities] = useState(() => {
    const saved = localStorage.getItem("cartQuantities");
    return saved ? JSON.parse(saved) : {};
  });

  const fetchData = () => {
    setLoading(true);
    setError(false);
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        const processProduct = (product) => ({
          ...product,
          price: Number(product.price.replace(/[^\d.]/g, "")),
        });

        const processedCategories = data.categories.map((cat) => ({
          ...cat,
          products: cat.products.map(processProduct),
        }));

        const allCategory = {
          name: "All",
          products: processedCategories.flatMap((cat) => cat.products),
        };

        setCategories([allCategory, ...processedCategories]);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    localStorage.setItem("cartQuantities", JSON.stringify(quantities));
  }, [quantities]);

  const getActiveProducts = () => {
    const category = categories.find((cat) => cat.name === activeCategory);
    return category ? category.products : [];
  };

  const increase = (id) =>
    setQuantities((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));

  const decrease = (id) =>
    setQuantities((prev) => {
      const count = (prev[id] || 0) - 1;
      const updated = { ...prev };
      if (count <= 0) delete updated[id];
      else updated[id] = count;
      return updated;
    });

  if (loading)
    return (
      <>
        {/* <p className="loader">Loading...</p> */}
        <BeatLoader className="loader" color="#6fa26e" />
      </>
    );

  if (error)
    return (
      <div className="error-view">
        <p>Failed to load products. Please try again.</p>
        <button onClick={fetchData}>Retry</button>
      </div>
    );

  return (
    <div className="app-container">
      <Sidebar
        categories={categories}
        activeCategory={activeCategory}
        onCategoryClick={setActiveCategory}
      />

      <main className="products-container">
        <h2>{activeCategory} Products</h2>
        <div className="products-grid">
          {getActiveProducts().map((product) => {
            const count = quantities[product.id] || 0;
            return (
              <div key={product.id} className="product-card">
                <img src={product.image} alt={product.name} />
                <h4>{product.name}</h4>
                <p>{product.weight}</p>
                <p>₹{product.price}</p>
                {count === 0 ? (
                  <button onClick={() => increase(product.id)}>Add</button>
                ) : (
                  <div className="quantity-control">
                    <button onClick={() => decrease(product.id)}>-</button>
                    <span>{count}</span>
                    <button onClick={() => increase(product.id)}>+</button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}

export default ProductPage;
