
function MenuCard({ item }) {
  const image = item.image || "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900";

  return (
    <article className="menu-card">
      <div className="menu-card-image">
        <img src={image} alt={item.name} loading="lazy" />
        {item.isFeatured && <span className="menu-featured">House favourite</span>}
      </div>

      <div className="menu-card-content">
        <div className="menu-card-meta">
          <span className="category">{item.category}</span>
          <span className="price">Rs. {Number(item.price).toLocaleString("en-NP")}</span>
        </div>

        <h3>{item.name}</h3>

        <p>{item.description}</p>
      </div>
    </article>
  );
}

export default MenuCard;
    