import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Meals.css";

function Meals() {

  const [meals, setMeals] = useState([]);
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState([]);
  const [areas, setAreas] = useState([]);

  useEffect(() => {
    fetchMeals();
    fetchCategories();
    fetchAreas();
  }, []);

  // Default Meals
  const fetchMeals = async () => {
    const response = await fetch(
      "https://www.themealdb.com/api/json/v1/1/search.php?s=chicken"
    );

    const data = await response.json();
    setMeals(data.meals);
  };

  // Search Meals
  const searchMeals = async () => {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`
    );

    const data = await response.json();
    setMeals(data.meals);
  };

  // First Letter Search
  const searchByLetter = async (letter) => {

    if(letter === "") return;

    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`
    );

    const data = await response.json();
    setMeals(data.meals);
  };

  // Categories
  const fetchCategories = async () => {
    const response = await fetch(
      "https://www.themealdb.com/api/json/v1/1/categories.php"
    );

    const data = await response.json();
    setCategories(data.categories);
  };

  // Filter Category
  const filterCategory = async (category) => {

    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
    );

    const data = await response.json();
    setMeals(data.meals);
  };

  // Areas
  const fetchAreas = async () => {
    const response = await fetch(
      "https://www.themealdb.com/api/json/v1/1/list.php?a=list"
    );

    const data = await response.json();
    setAreas(data.meals);
  };

  // Filter Area
  const filterArea = async (area) => {

    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`
    );

    const data = await response.json();
    setMeals(data.meals);
  };

  return (

    <div className="meals-page">

      <h1>🍽 Explore Meals</h1>

      {/* Search Section */}

      <div className="search-section">

        <input
          type="text"
          placeholder="Search meals..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button onClick={searchMeals}>
          Search
        </button>

        <input
          type="text"
          placeholder="Search by first letter"
          maxLength="1"
          onChange={(e) => searchByLetter(e.target.value)}
        />

        {/* Categories */}

        <select onChange={(e) => filterCategory(e.target.value)}>

          <option>Choose Category</option>

          {categories.map((category) => (
            <option
              key={category.idCategory}
              value={category.strCategory}
            >
              {category.strCategory}
            </option>
          ))}

        </select>

        {/* Areas */}

        <select onChange={(e) => filterArea(e.target.value)}>

          <option>Choose Area</option>

          {areas.map((area, index) => (
            <option
              key={index}
              value={area.strArea}
            >
              {area.strArea}
            </option>
          ))}

        </select>

      </div>

      {/* Meals Grid */}

      <div className="meals-grid">

        {meals &&
          meals.map((meal) => (

            <div className="meal-card" key={meal.idMeal}>

              <Link to={`/meal/${meal.idMeal}`}>

                <img
                  src={meal.strMealThumb}
                  alt={meal.strMeal}
                />

                <h3>{meal.strMeal}</h3>

              </Link>

            </div>

          ))}

      </div>

    </div>
  );
}

export default Meals;