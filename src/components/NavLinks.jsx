import React from "react";
import { Link } from 'react-router-dom';

function Navigation() {
    return (
        <ul className="navigation">
          <li className="dropdown"><Link to="#">Home</Link>
            <div className="dropdown-btn"><i className="fa fa-angle-down"></i></div>
            <ul>
              <li><Link to="/">Charity</Link></li>
              <li><Link to="/index-2">Animal wildlife</Link></li>
            </ul>
          </li>
          <li><Link to="/page-about">About</Link></li>
          <li className="dropdown">
          <Link to="#">Pages</Link>
          <ul>
              <li className="dropdown"><Link to="#">Team</Link>
              <ul>
                  <li><Link to="/page-team">Team List</Link></li>
                  <li><Link to="/page-team-details">Team Details</Link></li>
              </ul>
              </li>
              <li className="dropdown"><Link to="#">Shop</Link>
              <ul>
                  <li><Link to="/shop-products">Products</Link></li>
                  <li><Link to="/shop-products-sidebar">Products with Sidebar</Link></li>
                  <li><Link to="/shop-product-details">Product Details</Link></li>
                  <li><Link to="/shop-cart">Cart</Link></li>
                  <li><Link to="/shop-checkout">Checkout</Link></li>
              </ul>
              </li>
              <li><Link to="/page-testimonial">Testimonials</Link></li>
              <li><Link to="/page-faq">Faq</Link></li>
              <li><Link to="/page-404">Error 404</Link></li>
          </ul>
          </li>
          <li className="dropdown"><Link to="#">Donation</Link>
          <ul>
              <li><Link to="/page-causes">Donation Page</Link></li>
              <li><Link to="/page-causes-details">Donation Details</Link></li>
          </ul>
          </li>
          <li className="dropdown"><Link to="#">Events</Link>
          <ul>
              <li><Link to="/page-events">Event Page</Link></li>
              <li><Link to="/page-event-details">Event Details</Link></li>
          </ul>
          </li>
          <li className="dropdown">
          <Link to="#">News</Link>
          <ul>
              <li><Link to="/news-grid">News Grid</Link></li>
              <li><Link to="/news-details">News Details</Link></li>
          </ul>
          </li>
          <li><Link to="/page-contact">Contact</Link></li>
        </ul>
    );
}

export default Navigation;
