import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import AppLayout from './Layout/AppLayout';
import ErrorPage from './Components/ErrorPage';
import Home from './Pages/Home';
import PackageDetail from './Pages/PackageDetails';
import IndiaPackages from './Pages/India';
import InternationalPackages from './Pages/InternationalPackage';
import TransportSection from './Components/TransportSection';
import Transportation from './Pages/Transportation';
import About from './Pages/About';
import Contact from './Pages/Contact';
import TermsOfService from './Pages/TermsOfServices';
import PrivacyPolicy from './Pages/PrivacyPolicy';

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <AppLayout />,
      errorElement: <ErrorPage />,
      children: [
        {
          path: "/",
          element: <Home />
        },
        {
          path: "/package/:id",
          element: <PackageDetail />
        },
        {
          path: "/india",
          element: <IndiaPackages />
        },
        {
          path: "/international",
          element: <InternationalPackages />
        },
        {
          path: "/transportation",
          element: <Transportation />
        },
        {
          path: "/about",
          element: <About />
        },
        // Ye route missing tha! Isliye "Enquire Now" toot raha tha
        {
          path: "/contact",
          element: <Contact />
        },
        {
          path: "/terms",
          element: <TermsOfService />
        },
        {
          path: "/privacy",
          element: <PrivacyPolicy />
        }
      ]
    }
  ]);

  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App;