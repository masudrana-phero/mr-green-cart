import React from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import { Route, Routes, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Footer from "./components/Footer";
import { useAppContext } from "./context/AppContext";
import Login from "./components/Login";
import AllProducts from "./pages/AllProducts";
import ProductCategory from "./pages/ProductCategory";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import AddAddress from "./pages/AddAddress";
import MyOrders from "./pages/MyOrders";
import SellerLogin from "./components/seller/SellerLogin";
import SellerLayout from "./pages/seller/SellerLayout";
import AddProduct from "./pages/seller/AddProduct";
import ProductList from "./pages/seller/ProductList";
import Orders from "./pages/seller/Orders";
import Loading from "./components/Loading";

const App = () => {
  const isSellerPath = useLocation().pathname.includes("seller");
  const { showUserLogin, setShowUserLogin,isSeller } = useAppContext(); // ✅ context থেকে set function

  return (
    <div className="text-default min-h-screen text-gray-700 bg-white">
      {/* Navbar */}
      {!isSellerPath && <Navbar />}

      {/* Login Modal */}
      {showUserLogin && <Login onClose={() => setShowUserLogin(false)} />}

      <Toaster />

      {/* Main Content */}
      <div className={`${isSellerPath ? "" : "px-6 md:px-16 lg:px-24 xl:px-32"}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<AllProducts></AllProducts>} />
          <Route path="/products/:category" element={<ProductCategory></ProductCategory>} />
          <Route path="/products/:category/:id" element={<ProductDetails></ProductDetails>} />
          <Route path="/cart" element={<Cart></Cart>} />
          <Route path="/add-address" element={<AddAddress></AddAddress>} />
          <Route path="/my-orders" element={<MyOrders></MyOrders>} />
          <Route path="/loader" element={<Loading></Loading>} />
          <Route path="/seller" element={isSeller ? <SellerLayout></SellerLayout> : <SellerLogin></SellerLogin>}>
            <Route index element={isSeller ? <AddProduct></AddProduct> : null}/>
            <Route path="product-list" element={<ProductList></ProductList>}/>
            <Route path="orders" element={<Orders></Orders>}/>
          </Route>
        </Routes>
      </div>

      {/* Footer */}
      {!isSellerPath && <Footer />}
    </div>
  );
};

export default App;