import React from "react";
import { Link } from "react-router-dom";
import BgShape from "../../assets/images/resource/service-bg-shape-2-1.png";
import ServiceImg1 from "../../assets/images/resource/service2-1.jpg";
import ServiceImg2 from "../../assets/images/resource/service2-2.jpg";
import ServiceImg3 from "../../assets/images/resource/service2-3.jpg";
import ServiceImg4 from "../../assets/images/resource/service2-4.jpg";
import Icon1 from "../../assets/images/icons/service-icon2-1.png";
import Icon2 from "../../assets/images/icons/service-icon2-2.png";
import Icon3 from "../../assets/images/icons/service-icon2-3.png";
import Icon4 from "../../assets/images/icons/service-icon2-4.png";

const services = [
  {
    thumb: ServiceImg1,
    icon: Icon1,
    title: "Emergency <br /> Animal Rescue",
    link: "/page-causes-details",
    text: "It is a long established fact that a reader will be distracted by the readable content",
    delay: ".2s",
  },
  {
    thumb: ServiceImg2,
    icon: Icon2,
    title: "Habitat <br /> Protection",
    link: "/page-causes-details",
    text: "It is a long established fact that a reader will be distracted by the readable content",
    delay: ".4s",
  },
  {
    thumb: ServiceImg3,
    icon: Icon3,
    title: "Education & <br /> Awareness",
    link: "/page-causes-details",
    text: "It is a long established fact that a reader will be distracted by the readable content",
    delay: ".6s",
  },
  {
    thumb: ServiceImg4,
    icon: Icon4,
    title: "Wildlife <br /> Rehabilitation",
    link: "/page-causes-details",
    text: "It is a long established fact that a reader will be distracted by the readable content",
    delay: ".8s",
  },
];

const ServiceSection = () => {
  return (
    <section
      className="service-section-2 fix section-padding bg-cover"
      style={{ backgroundImage: `url(${BgShape})` }}>
      <div className="container">
        <div className="sec-title text-center">
          <div className="sec-sub-title color-2">
            <h6 className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
              What We Do
            </h6>
          </div>
          <h2 className="title tx-title sec_title tz-itm-title tz-itm-anim">
            Our Rescue & <br /> Conservation Programs
          </h2>
        </div>
      </div>
      <div className="container-fluid">
        <div className="row">
          {services.map((service) => (
            <div
              key={service.title}
              className="col-xxl-3 col-xl-4 col-lg-4 col-md-6 wow fadeInUp"
              data-wow-delay={service.delay}>
              <div className="service-block-items-2">
                <div className="thumb">
                  <img src={service.thumb} alt="service" />
                  <img src={service.thumb} alt="service" />
                </div>
                <div className="content">
                  <div className="icon-area">
                    <div className="icon">
                      <img src={service.icon} alt="icon" />
                    </div>
                    <h4
                      className="title"
                      dangerouslySetInnerHTML={{ __html: service.title }}
                    />
                  </div>
                  <p>{service.text}</p>
                  <Link to={service.link} className="link-btn">
                    Read More
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M4.6 13.4L13.2 7.3 M15.1 6c-1.9 1.2-4.9 4.4-2.1 8.3 M15.1 6c-1.7 1.4-5.8 3.1-8.6-.8"
                        fill="none"
                        stroke="#FF7E1D"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;