import React from "react";

import Header from "./components/Header";
import Banner from "./components/Banner";
import Item from "./components/Item";
import Footer from "./components/Footer";

import "./App.css";

export default function App() {
  return (
    <div className="layout">
      <Header />

      <main>
        <Banner />

        <Item />
      </main>

      <Footer />
    </div>
  );
}
