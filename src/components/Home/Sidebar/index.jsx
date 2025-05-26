import "./index.css";

function Sidebar({ categories, activeCategory, onCategoryClick }) {
  return (
    <aside className="sidebar">
      <h2>Categories</h2>
      <ul>
        {categories.map((cat) => (
          <li
            key={cat.name}
            className={cat.name === activeCategory ? "active" : ""}
            onClick={() => onCategoryClick(cat.name)}
          >
            {cat.name}
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default Sidebar;
