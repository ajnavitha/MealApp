import "./Home.css";
import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  const handleExplore = () => {
    navigate("/meals");
  };

  return (
    <div className="home">

      <div className="home-content">

        <div className="left">

          <h1>Welcome to Meal Explorer 🍕</h1>

          <p>
            Search delicious meals from around the world using the MealDB API.
          </p>

          <button onClick={handleExplore}>
            Explore Meals
          </button>

        </div>

      </div>

    </div>
  );
}

export default Home;