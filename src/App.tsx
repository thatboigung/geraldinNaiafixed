import { createBrowserRouter, RouterProvider, ScrollRestoration } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { ThemeProvider } from "./context/ThemeContext";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import ProductDetails from "./pages/ProductDetails";
import CustomOrders from "./pages/CustomOrders";
import LoadingScreen from "./components/LoadingScreen";
import { useState, useEffect } from "react";
import { AnimatePresence } from "motion/react";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <ScrollRestoration />
        <Layout>
          <Home />
        </Layout>
      </>
    ),
  },
  {
    path: "/catalog",
    element: (
      <>
        <ScrollRestoration />
        <Layout>
          <Catalog />
        </Layout>
      </>
    ),
  },
  {
    path: "/product/:id",
    element: (
      <>
        <ScrollRestoration />
        <Layout>
          <ProductDetails />
        </Layout>
      </>
    ),
  },
  {
    path: "/custom",
    element: (
      <>
        <ScrollRestoration />
        <Layout>
          <CustomOrders />
        </Layout>
      </>
    ),
  },
]);

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial app load or wait for resources
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ThemeProvider>
      <CartProvider>
        <AnimatePresence mode="wait">
          {isLoading && <LoadingScreen key="loader" />}
        </AnimatePresence>
        <RouterProvider router={router} />
      </CartProvider>
    </ThemeProvider>
  );
}
