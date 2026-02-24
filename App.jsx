
import "./styles.css";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HeroUIProvider } from "@heroui/react";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import Currentmealplan from "./pages/Currentmealplan";
import Generateplan from "./pages/Generateplan";
import Recipes from "./pages/Recipes";
import Explorerecipes from "./pages/Explorerecipes";
import Savedrecipes from "./pages/Savedrecipes";
import Recipedetail from "./pages/Recipedetail";
import Shoppinglist from "./pages/Shoppinglist";
import Profile from "./pages/Profile";
import Account from "./pages/Account";
import Settings from "./pages/Settings";

function App() {
  return (
    <HeroUIProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Layout>
          <Routes>
                  <Route path="/" element={<Landing />} />
      <Route path="/home/dashboard" element={<Dashboard />} />
      <Route path="/home/current-meal-plan" element={<Currentmealplan />} />
      <Route path="/home/generate-plan" element={<Generateplan />} />
      <Route path="/recipes" element={<Recipes />} />
      <Route path="/recipes/explore" element={<Explorerecipes />} />
      <Route path="/recipes/saved" element={<Savedrecipes />} />
      <Route path="/recipes/detail/:id" element={<Recipedetail />} />
      <Route path="/shopping-list" element={<Shoppinglist />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/profile/account" element={<Account />} />
      <Route path="/profile/settings" element={<Settings />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </HeroUIProvider>
  );
}

export default App;
