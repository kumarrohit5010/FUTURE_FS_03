
import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import MenuCard from "../components/MenuCard";
import API from "../services/api";

const categories = ["All", "Coffee", "Tea", "Cold Drinks", "Breakfast", "Desserts", "Snacks"];

function Menu() {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const { data } = await API.get("/menu");
        setMenuItems((data.menu || []).filter((item) => item.isAvailable !== false));
      } catch (error) {
        console.error("Failed to load menu:", error);
        setError("Unable to load menu. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, []);

  const visibleItems = menuItems.filter((item) => {
    const matchesCategory = category === "All" || item.category === category;
    const query = search.trim().toLowerCase();
    return matchesCategory && (!query || `${item.name} ${item.description} ${item.category}`.toLowerCase().includes(query));
  });

  return (
    <main className="page-container">
      <section className="page-heading">
        <span className="eyebrow">A LITTLE SOMETHING FOR EVERY MOOD</span>
        <h1>Made to make you <em>smile.</em></h1>
        <p>
          Thoughtfully sourced, freshly made, and always served with a little extra warmth.
        </p>
      </section>

      <section className="menu-tools" aria-label="Menu filters">
        <div className="menu-categories">
          {categories.map((item) => (
            <button
              className={`category-filter${category === item ? " active" : ""}`}
              key={item}
              onClick={() => setCategory(item)}
              type="button"
            >
              {item}
            </button>
          ))}
        </div>
        <label className="menu-search">
          <Search size={18} />
          <input
            type="search"
            placeholder="Find your favourite..."
            aria-label="Search menu"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
      </section>

      {loading && <p className="empty-state">Brewing up the menu…</p>}

      {error && <p className="error">{error}</p>}

      {!loading && !error && visibleItems.length === 0 && (
        <p className="empty-state">{menuItems.length ? "Nothing matches that search. Try another favourite." : "Our menu is being freshly prepared. Please check back soon."}</p>
      )}

      {!loading && !error && visibleItems.length > 0 && (
        <section className="menu-grid">
          {visibleItems.map((item) => (
            <MenuCard key={item._id} item={item} />
          ))}
        </section>
      )}
    </main>
  );
}

export default Menu;
