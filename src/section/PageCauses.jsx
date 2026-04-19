import React from "react";
import { Link } from "react-router-dom";
import Img1 from "../assets/images/resource/donate2-1.jpg";
import Img2 from "../assets/images/resource/donate2-2.jpg";
import Img3 from "../assets/images/resource/donate2-3.jpg";
import Icon1 from "../assets/images/icons/donation2-1.png";
import Icon2 from "../assets/images/icons/donation2-2.png";

const causes = [
  {
    id: 1,
    category: "Animals",
    title: "Emergency Wildlife Rescue & Medical Care",
    image: Img1,
    raised: "$4,599",
    goal: "$6,599",
    progress: 70,
  },
  {
    id: 2,
    category: "Animals",
    title: "Save Endangered Species from Extinction",
    image: Img2,
    raised: "$4,599",
    goal: "$6,599",
    progress: 70,
  },
  {
    id: 3,
    category: "Animals",
    title: "Protect Habitats for Future Generations",
    image: Img3,
    raised: "$4,599",
    goal: "$6,599",
    progress: 70,
  },
];

const CausesSection = () => {
  return (
    <section className="section-bg pt-90 pb-120">
      <div className="auto-container">
        <div className="row">
          {causes.map((item, index) => (
            <div
              key={item.id}
              className="col-xl-4 col-md-6 wow fadeInUp"
              data-wow-delay={`${0.2 * (index + 1)}s`}>
              <div className="donation-single-block2">
                <div className="thumb">
                  <img src={item.image} alt={item.title} />
                  <img src={item.image} alt={item.title} />
                </div>
                <div className="content">
                  <Link to="/page-causes-details" className="post-box">
                    {item.category}
                  </Link>
                  <h4 className="title">
                    <Link to="/page-causes-details">{item.title}</Link>
                  </h4>
                  <p>
                    It is a long established fact that a reader will be
                    distracted by the readable content of a page when looking at
                    its layout.
                  </p>
                  <div className="fundraiser-card">
                    <div className="progress-wrapper">
                      <div className="progress-track">
                        <div
                          className="progress-fill"
                          style={{ width: `${item.progress}%` }}>
                          <div className="progress-knob"></div>
                        </div>
                      </div>
                    </div>
                    <div className="stats-row">
                      <div className="stat-item">
                        <img src={Icon1} alt="raised" />
                        <span className="label">Raised:</span>
                        <span className="value">{item.raised}</span>
                      </div>
                      <div className="stat-item">
                        <img src={Icon2} alt="goal" />
                        <span className="label">Goal:</span>
                        <span className="value">{item.goal}</span>
                      </div>
                    </div>
                  </div>
                  <Link to="/page-causes-details" className="theme-btn">
                    Donate Now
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

export default CausesSection;