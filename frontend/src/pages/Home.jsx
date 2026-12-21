import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, Coffee, Clock3, Heart, MapPin } from "lucide-react";
import API from "../services/api";
import MenuCard from "../components/MenuCard";

function Home() {
  const [featured, setFeatured] = useState([]);
  const [menuError, setMenuError] = useState("");

  useEffect(() => {
    API.get("/menu/featured")
      .then(({ data }) => setFeatured(data.menu || []))
      .catch(() => setMenuError("Our favourites are taking a little break. Please explore the full menu."));
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow"><span className="eyebrow-dot" /> YOUR NEIGHBOURHOOD COFFEE HOUSE</span>

          <h1>
            Slow down.
            <br />
            Stay for <em>the good stuff.</em>
          </h1>

          <p>
            Beautifully brewed coffee, something lovely to eat, and a little
            room in the day to just be. Your seat is waiting.
          </p>

          <div className="hero-actions">
            <Link to="/menu" className="btn">
              Explore the menu <ArrowRight size={17} />
            </Link>

            <Link to="/reservation" className="btn btn-outline">
              Save me a seat
            </Link>
          </div>
          <div className="hero-note">
            <MapPin size={15} />
            <span>Made with love in Dharan, Nepal</span>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1400&q=85"
            alt="A freshly brewed cup of coffee in a warm café"
          />
          <div className="hero-image-caption"><span>GOOD COFFEE. GOOD COMPANY.</span><ArrowDown size={16} /></div>
        </div>
      </section>

      <section className="features section" aria-label="What makes Cozy Cup special">
        <div className="feature-item">
          <Coffee size={35} />
          <h3>Fresh Coffee</h3>
          <p>Good beans, a careful hand, and no shortcuts.</p>
        </div>

        <div className="feature-item">
          <Heart size={35} />
          <h3>Made with Love</h3>
          <p>Little details that make you feel right at home.</p>
        </div>

        <div className="feature-item">
          <Clock3 size={35} />
          <h3>Stay Awhile</h3>
          <p>A comfy corner for catching up or doing nothing.</p>
        </div>
      </section>

      <section className="about-preview section">
        <img
          src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1100&q=85"
          alt="Sunlit tables inside the Cozy Cup café"
        />

        <div>
          <span className="eyebrow">A PLACE TO FEEL GOOD</span>
          <h2>Not just a coffee stop. <em>Your little pause.</em></h2>
          <p>
            We made Cozy Cup for slow mornings, long conversations, and the
            simple joy of finding your new favourite. Come as you are; stay as
            long as you like.
          </p>
          <Link to="/about" className="btn">
            Get to know us <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <section className="featured-section section">
        <div className="section-title-row">
          <div>
            <span className="eyebrow">A FEW CROWD PLEASERS</span>
            <h2>Made for your <em>next visit.</em></h2>
          </div>
          <Link to="/menu" className="text-link">See the full menu <ArrowRight size={16} /></Link>
        </div>
        {menuError && <p className="muted-text">{menuError}</p>}
        {!menuError && featured.length > 0 && (
          <div className="menu-grid">
            {featured.slice(0, 3).map((item) => <MenuCard key={item._id} item={item} />)}
          </div>
        )}
      </section>

      <section className="home-cta">
        <span className="eyebrow">YOUR TABLE IS WAITING</span>
        <h2>Make a little time <em>for yourself.</em></h2>
        <p>Bring your favourite people. We’ll take care of the coffee.</p>
        <Link to="/reservation" className="btn btn-light">Book your table <ArrowRight size={17} /></Link>
      </section>
    </>
  );
}

export default Home;