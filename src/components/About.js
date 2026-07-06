import "./About.css";

function About() {
  return (
    <div className="about">

      <div className="about-container">

        <h1>About Meal Explorer</h1>

        <p>
          Meal Explorer is a React Web Application that helps users
          discover tasty meals from different countries and categories.
        </p>

        <p>
          This project uses the MealDB API to fetch and display meal data.
        </p>

        <div className="features">

          <div className="feature-box">
            <h3>🍜 Meal Search</h3>
            <p>Search meals instantly.</p>
          </div>

          <div className="feature-box">
            <h3>🌎 Area Filter</h3>
            <p>Explore meals by country.</p>
          </div>

          <div className="feature-box">
            <h3>🍔 Categories</h3>
            <p>Browse different food categories.</p>
          </div>

          <div className="feature-box">
            <h3>📱 Responsive</h3>
            <p>Works on mobile and desktop.</p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default About;