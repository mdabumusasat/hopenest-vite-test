import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import brand1 from "../../assets/images/icons/brand1-1.png";
import brand1Hover from "../../assets/images/icons/brand1-1-hover.png";
import brand2 from "../../assets/images/icons/brand1-2.png";
import brand2Hover from "../../assets/images/icons/brand1-2-hover.png";
import brand3 from "../../assets/images/icons/brand1-3.png";
import brand3Hover from "../../assets/images/icons/brand1-3-hover.png";
import brand4 from "../../assets/images/icons/brand1-4.png";
import brand4Hover from "../../assets/images/icons/brand1-4-hover.png";
import brand5 from "../../assets/images/icons/brand1-5.png";
import brand5Hover from "../../assets/images/icons/brand1-5-hover.png";
import brand6 from "../../assets/images/icons/brand1-6.png";
import brand6Hover from "../../assets/images/icons/brand1-6-hover.png";

const brands = [
  { img: brand1, hover: brand1Hover },
  { img: brand2, hover: brand2Hover },
  { img: brand3, hover: brand3Hover },
  { img: brand4, hover: brand4Hover },
  { img: brand5, hover: brand5Hover },
  { img: brand6, hover: brand6Hover },
  { img: brand2, hover: brand2Hover },
  { img: brand3, hover: brand3Hover },
];

const BrandSection = () => {
  return (
    <div className="brand-section wow fadeInUp" data-wow-delay=".3s">
      <Swiper
        className="brand-slider"
        loop={true}
        spaceBetween={30}
        slidesPerView={6}
        breakpoints={{
          0: { slidesPerView: 2 },
          576: { slidesPerView: 3 },
          768: { slidesPerView: 4 },
          992: { slidesPerView: 5 },
          1200: { slidesPerView: 6 },
        }}>
        {brands.map((brand, index) => (
          <SwiperSlide key={index}>
            <div className="brand-box-1">
              <span className="brand-img-1">
                <img src={brand.img} alt="brand" />
              </span>

              <span className="brand-img-1">
                <img src={brand.hover} alt="brand hover" />
              </span>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default BrandSection;