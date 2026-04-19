import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import Brand1 from "../../assets/images/icons/brand2-1.png";
import Brand2 from "../../assets/images/icons/brand2-2.png";
import Brand3 from "../../assets/images/icons/brand2-3.png";
import Brand4 from "../../assets/images/icons/brand2-4.png";
import Brand5 from "../../assets/images/icons/brand2-5.png";
import Brand6 from "../../assets/images/icons/brand2-6.png";

const brands = [
  Brand1,
  Brand2,
  Brand3,
  Brand4,
  Brand5,
  Brand6,
  Brand2,
  Brand3,
];

const BrandSection = () => {
  return (
    <section className="brand-section-2">
      <div className="container">
        <Swiper
          modules={[Autoplay]}
          slidesPerView={5}
          spaceBetween={30}
          loop={true}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            320: { slidesPerView: 2 },
            576: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            992: { slidesPerView: 5 },
            1200: { slidesPerView: 6 },
          }}
          className="brand-slider wow fadeInUp">
          {brands.map((brand, index) => (
            <SwiperSlide key={index}>
              <div className="brand-box-2">
                <span className="brand-img-1">
                  <img src={brand} alt="brand" />
                </span>
                <span className="brand-img-1">
                  <img src={brand} alt="brand" />
                </span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default BrandSection;