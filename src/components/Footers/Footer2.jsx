import React from "react";
import { Link } from "react-router-dom";
import TreeShape from "../../assets/images/icons/tree-2-1.png";
import FlowerShape from "../../assets/images/icons/flower-2-1.png";
import FooterShape from "../../assets/images/icons/footer-shape-2-1.png";
import Logo from "../../assets/images/logo/white-logo-2.png";

const FooterTwo = () => {
  return (
    <footer className="footer-section-2">
      <div className="shape-2">
        <img src={TreeShape} alt="tree shape" />
      </div>
      <div className="flower-shape float-bob-x">
        <img src={FlowerShape} alt="flower shape" />
      </div>
      <div className="container">
        <div
          className="footer-widget-wrapper-2 wow fadeInUp"
          data-wow-delay=".3s">
          <div className="shape-1 float-bob-x">
            <img src={FooterShape} alt="footer shape" />
          </div>
          <div className="row g-4 justify-content-between">
            <div className="col-lg-5">
              <div className="footer-content">
                <Link to="/" className="footer-logo">
                  <img src={Logo} alt="logo" />
                </Link>
                <p>
                  It is a long established fact that a reader will be distracted
                  by the readable content of a page when looking at its layout.
                </p>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="footer-right-items">
                <Link to="/" className="theme-btn">
                  <i className="fa-solid fa-heart"></i> Donate Now
                </Link>
                <ul className="footer-list">
                  <li>
                    <Link to="/">Home</Link>
                  </li>
                  <li>
                    <Link to="/page-about">About</Link>
                  </li>
                  <li>
                    <Link to="/page-event-details">Donate</Link>
                  </li>
                  <li>
                    <Link to="/page-events">Volunteer</Link>
                  </li>
                  <li>
                    <Link to="/page-contact">Contact</Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="footer-info-wrapper">
            <div className="info-content">
              <h4 className="title">Say hello!</h4>
              <p>
                <Link to="#">demo@example.com</Link>
              </p>
            </div>
            <div className="info-content">
              <h4 className="title">Phone Number</h4>
              <p>
                <Link to="#">+017 500-50088</Link>
              </p>
            </div>
            <div className="info-content">
              <h4 className="title">Location</h4>
              <p>410 Sandtown, California 94001, USA</p>
            </div>
            <div className="social-icon">
              <Link to="#">
                <i className="fa-brands fa-x-twitter"></i>
              </Link>
              <Link to="#">
                <i className="fa-brands fa-facebook-f"></i>
              </Link>
              <Link to="#">
                <i className="fa-brands fa-pinterest"></i>
              </Link>
              <Link to="#">
                <i className="fa-brands fa-instagram"></i>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom-2">
        <div className="container">
          <div
            className="footer-bottom-wrapper-2 wow fadeInUp"
            data-wow-delay=".3s">
            <p>© Copyright 2026 by Company.com</p>
            <ul className="footer-menu">
              <li>
                <Link to="#">Privacy Policy</Link>
              </li>
              <li>
                <span> | </span>
              </li>
              <li>
                <Link to="#">Terms & Conditions</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterTwo;