import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Home from "./Pages/Homepage";
import PampersProductPage from "./Pages/Pamper_cat_page";
import ProductDescription from "./Pages/Description_page";
import Cart from "./Pages/Cart_page";
import AboutUs from "./Pages/AboutUs_page";
import ContactUs from "./Pages/Contact_Page";
import Login from "./Pages/Login_page";
import SignUp from "./Pages/Signup_page";
import { CartProvider } from "./context/Cartcontext";
import PaymentPage from "./Pages/Payment_page";
import GirlsProductPage from "./Pages/Girls_cat_page";
import BoysProductPage from "./Pages/Boys_cat_page";
import SoapProductPage from "./Pages/soap_cat_page";
import StrollerProductPage from "./Pages/Stroller_cat_page";
import BottleProductPage from "./Pages/Bottle_Cat_page";
import OfferProductPage from "./Pages/Offers_page";


export default function App() {
  return (
     <div className="min-h-screen flex flex-col">
     
    <Router>
      <Header />
       <main className="flex-grow">
      <Routes>
     <Route path="/" element={<Home/>} />
           <Route path="/pampers" element={<PampersProductPage />} />
             <Route path="/desc" element={<ProductDescription />} />
              <Route path="/cart" element={<Cart/>} />
               <Route path="/about" element={<AboutUs />} />
                <Route path="/contact" element={<ContactUs/>} />
                 <Route path="/login" element={<Login/>} />
                  <Route path="/signup" element={<SignUp/>} />
                  <Route path="/payment" element={<PaymentPage/>} />
                  <Route path="/girls" element={<GirlsProductPage/>} />
                  <Route path="/boys" element={<BoysProductPage />} />
                   <Route path="/soap" element={<SoapProductPage />} />
                    <Route path="/stroll" element={<StrollerProductPage />} />
                          <Route path="/bottle" element={<BottleProductPage />} />
                             <Route path="/offers" element={<OfferProductPage />} />
        
      </Routes>
      </main>
      <Footer/>
    </Router>

    </div>
  );
}
