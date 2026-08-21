import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import ProfileSetup from '../pages/ProfileSetup';

const AppRoutes: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profile-setup" element={<ProfileSetup />} />
      </Routes>
      <Login />
      <Register />
    </BrowserRouter>
  );
};

export default AppRoutes;
