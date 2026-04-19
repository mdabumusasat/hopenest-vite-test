import React from "react";
import { Link } from "react-router-dom"; 
import news1 from "../../assets/images/resource/news-1-1.jpg";
import news2 from "../../assets/images/resource/news-1-2.jpg";
import news3 from "../../assets/images/resource/news-1-3.jpg";
import shape1 from "../../assets/images/resource/news-1-shape-1.png";
import shape2 from "../../assets/images/resource/news-1-shape-2.png";
import shape3 from "../../assets/images/resource/news-1-shape-3.png";
import shape4 from "../../assets/images/resource/news-1-shape-4.png";

const newsItems = [
  {
    id: 1,
    image: news1,
    title: "How Nutritious Meals Help Children Stay in School",
    description:
      "It is a long established fact that a reader will be distracted by the readable content of a",
    link: "/news-details",
  },
  {
    id: 2,
    image: news2,
    title: "Why Education and Food Go for Children in Need",
    description:
      "It is a long established fact that a reader will be distracted by the readable content of a",
    link: "/news-details",
  },
  {
    id: 3,
    image: news3,
    title: "How Your Donations Are Making a Real Difference",
    description:
      "It is a long established fact that a reader will be distracted by the readable content of a",
    link: "/news-details",
  },
];

const NewsSection = () => {
  return (
    <section className="news-section section-padding fix section-bg">
      <div className="news-shape-1 d-none d-xl-block">
        <img src={shape1} alt="" />
      </div>
      <div className="news-shape-2 d-none d-xl-block">
        <img src={shape2} alt="" />
      </div>
      <div className="news-shape-3 d-none d-xl-block">
        <img src={shape3} alt="" />
      </div>
      <div className="news-shape-4 d-none d-xl-block">
        <img src={shape4} alt="" />
      </div>
      <div className="container">
        <div className="sec-title text-center">
          <div className="sec-sub-title">
            <h6 className="sub-title">Our Blog</h6>
          </div>
          <h2 className="title">
            Latest Updates from <br /> Our Community
          </h2>
        </div>
        <div className="row">
          {newsItems.map((item) => (
            <div key={item.id} className="col-xl-4 col-lg-6 col-md-6">
              <div className="news-box-items">
                <div className="news-thumb">
                  <img src={item.image} alt={item.title} />
                  <img src={item.image} alt={item.title} />
                </div>

                <div className="news-content">
                  <h4 className="title">
                    <Link to={item.link}>{item.title}</Link>
                  </h4>

                  <p>{item.description}</p>

                  <Link to={item.link} className="link-btn">
                    Read More
                    <svg width="20" height="20" viewBox="0 0 20 20">
                      <path
                        d="M4.6 13.4L13.2 7.3 M15.1 6c-1.9 1.2-4.9 4.4-2.1 8.3 M15.1 6c-1.7 1.4-5.8 3.1-8.6-.8"
                        fill="none"
                        stroke="#0E6539"
                        strokeWidth="1.5"
                        strokeLinecap="round"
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

export default NewsSection;