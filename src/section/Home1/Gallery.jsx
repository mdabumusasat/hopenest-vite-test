import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Link } from "react-router-dom";
import Img1 from "../../assets/images/resource/gallery-1-1.jpg";
import Img2 from "../../assets/images/resource/gallery-1-2.jpg";
import Img3 from "../../assets/images/resource/gallery-1-3.jpg";
import Img4 from "../../assets/images/resource/gallery-1-4.jpg";
import Img5 from "../../assets/images/resource/gallery-1-5.jpg";

const galleryImages = [
  { id: 1, img: Img1, height: false },
  { id: 2, img: Img2, height: true },
  { id: 3, img: Img3, height: true },
  { id: 4, img: Img4, height: true },
  { id: 5, img: Img5, height: true },
  { id: 6, img: Img1, height: false },
  { id: 7, img: Img2, height: true },
];

const GallerySection = () => {
  return (
    <section className="gallery-section section-padding pb-0 fix">
      <div className="container">
        <div className="gallery-slide wow fadeInUp">
          <Swiper
            spaceBetween={20}
            slidesPerView={6}
            loop={true}
            breakpoints={{
              0: { slidesPerView: 1 },
              576: { slidesPerView: 2 },
              768: { slidesPerView: 3 },
              992: { slidesPerView: 4 },
              1200: { slidesPerView: 5 },
            }}>
            {galleryImages.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="gallery-card-item">
                  <div
                    className={`gallery-image ${
                      item.height ? "style-height" : ""
                    }`}>
                    <img src={item.img} alt="gallery" />
                    <Link to="#" className="icon">
                      <i className="fa-brands fa-instagram"></i>
                    </Link>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;