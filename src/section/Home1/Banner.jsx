import React from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import heroBg1 from "../../assets/images/banner/hero-bg-1-1.jpg";
import heroBg2 from "../../assets/images/banner/hero-bg-1-2.jpg";
import heroBg3 from "../../assets/images/banner/hero-bg-1-3.jpg";
import circleLeft from "../../assets/images/banner/circle-left.png";
import objectShape from "../../assets/images/banner/object-1-1.png";
import heroImg1 from "../../assets/images/banner/hero-image-1-1.jpg";
import heroImg2 from "../../assets/images/banner/hero-image-1-2.jpg";

const slides = [
  { bg: heroBg1 },
  { bg: heroBg2 },
  { bg: heroBg3 },
];

const HeroSection = () => {
  return (
    <section className="hero-section">
      <Swiper className="banner-active">
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="hero-1">
              <div
                className="hero-bg bg-cover"
                style={{ backgroundImage: `url(${slide.bg})` }}/>
              <div className="circle-left">
                <img src={circleLeft} alt="shape" />
              </div>
              <div className="object-shape">
                <img src={objectShape} alt="shape" />
              </div>
              <div className="container">
                <div className="row g-4">
                  <div className="col-lg-8">
                    <div className="hero-content">
                      <h4 className="hero-sub wow fadeInUp">
                        Give a Helping Hand
                      </h4>
                      <h1 className="hero-title char-animation">
                        Help Children In Need Find Hope
                      </h1>
                      <p className="wow fadeInUp" data-wow-delay=".3s">
                        There are many variations of passages of lorem ipsum
                        avalab but the majority have suffered alteration in
                        some form, by injected humour, or randomised words
                        which don't.
                      </p>
                      <div
                        className="hero-button wow fadeInUp"
                        data-wow-delay=".5s">
                        <Link to="/page-causes" className="theme-btn">
                          <i className="fa-solid fa-heart"></i> Donate Now
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="hero-image-items wow fadeInUp"
                data-wow-delay=".3s">
                <div className="thumb-1">
                  <img src={heroImg1} alt="hero" />
                </div>
                <div className="thumb-2">
                  <img src={heroImg2} alt="hero" />
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default HeroSection;