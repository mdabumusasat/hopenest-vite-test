import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home1 from "./pages/index";
import Home2 from "./pages/index-2";
import NewsDetails from "./pages/news-details";
import NewsGrid from "./pages/news-grid";
import PageError from "./pages/page-404";
import PageAbout from "./pages/page-about";
import PageContact from "./pages/page-contact";
import PageFaq from "./pages/page-faq";
import CausesDetails from "./pages/page-causes-details";
import PageCauses from "./pages/page-causes";
import EventsDetails from "./pages/page-event-details";
import EventGrid from "./pages/page-events";
import PageTeamDetails from "./pages/page-team-details";
import PageTeam from "./pages/page-team";
import PageTestimonial from "./pages/page-testimonial";
import ShopCart from "./pages/shop-cart";
import ShopCheckout from "./pages/shop-checkout";
import ShopProductDetails from "./pages/shop-product-details";
import ShopSidebar from "./pages/shop-products-sidebar";
import ShopProducts from "./pages/shop-products";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home1 />} />
        <Route path="/index-2" element={<Home2 />} />
        <Route path="/news-details" element={<NewsDetails />} />
        <Route path="/news-grid" element={<NewsGrid />} /> 
        <Route path="*" element={<PageError />} /> 
        <Route path="/news-grid" element={<NewsGrid />} />
        <Route path="/page-about" element={<PageAbout />} />
        <Route path="/page-contact" element={<PageContact />} />
        <Route path="/page-faq" element={<PageFaq />} />
        <Route path="/page-causes-details" element={<CausesDetails />} />
        <Route path="/page-causes" element={<PageCauses />} />
        <Route path="/page-event-details" element={<EventsDetails />} />
        <Route path="/page-events" element={<EventGrid />} />
        <Route path="/page-team-details" element={<PageTeamDetails />} />
        <Route path="/page-team" element={<PageTeam />} />
        <Route path="/page-testimonial" element={<PageTestimonial />} />
        <Route path="/shop-cart" element={<ShopCart />} />
        <Route path="/shop-checkout" element={<ShopCheckout />} />
        <Route path="/shop-product-details" element={<ShopProductDetails />} />
        <Route path="/shop-products-sidebar" element={<ShopSidebar />} />
        <Route path="/shop-products" element={<ShopProducts />} />
      </Routes>
    </Router>
  );
}

export default App;