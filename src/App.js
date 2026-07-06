import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./components/Home";
import Meals from "./components/Meals";
import About from "./components/About";
import MealDetails from "./components/Meals";

import "./App.css";

function App() {
  return (
    <BrowserRouter>

      <Header />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/meals" element={<Meals />} />

        <Route path="/about" element={<About />} />

        <Route path="/meal/:id" element={<MealDetails />} />

      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;