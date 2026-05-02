import React from "react";
import "./App.css";
import { HashRouter, Route, Routes } from "react-router-dom";
import SignUpPage from "./Pages/SignUpPage";
import LoginPage from "./Pages/LoginPage";
import MainPage from "./Pages/MainPage";
import FeedPage from "./Pages/FeedPage";
const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<SignUpPage />} />
        <Route path="/loginpage" element={<LoginPage />} />
        <Route path="/mainpage" element={<MainPage />} />
        <Route path="/feedpage" element={<FeedPage />} />
      </Routes>
    </>
  );
};

export default App;
