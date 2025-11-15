import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import Home from './Home';
import About from './Components/AboutUs';
import Course from './Components/AvailableCourse';
import Contact from './Components/ContactUs';
import Footer from './Components/Footer';
import Navbar from './Components/Navbar';
import Header from './Components/Header';
import Forgotpass from './Components/ForgotPass';
import Login from './Components/Login';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />
  },

  {
    path: "/about-us",
    element: <><Header /><Navbar /><About /><Footer /></>
  },

  {
    path: "/available-courses",
    element: <><Header /><Navbar /><Course /><Footer /></>
  },

  {
    path: "/contact-us",
    element: <><Header /><Navbar /><Contact /><Footer /></>
  },

  {
    path: "/login",
    element: <><Header /><Login/></>
  },

  {
    path: "/login/forgot-password",
    element: <><Header /><Forgotpass /></>
  },
  {
    path: "*",
    element: <h1>404 - Page Not Found</h1>
  }
])


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
