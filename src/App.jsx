import { Routes, Route } from "react-router-dom";

import PatientSelection from "./pages/PatientSelection";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import RecipeDetails from "./pages/RecipeDetails";
import Search from "./pages/Search";
import Cookbook from "./pages/Cookbook";
import Settings from "./pages/Settings";

function App() {
  return (
    <Routes>
      <Route path="/" element={<PatientSelection />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/home" element={<Home />} />
      <Route path="/recipe" element={<RecipeDetails />} />
      <Route path="/search" element={<Search />} />
      <Route path="/cookbook" element={<Cookbook />} />
      <Route path="/settings" element={<Settings />} />
    </Routes>
  );
}

export default App;