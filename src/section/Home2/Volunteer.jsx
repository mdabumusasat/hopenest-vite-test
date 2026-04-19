import React from "react";
import { Link } from "react-router-dom";
import CounterUp from "../../lib/CounterUp";
import Img1 from "../../assets/images/resource/volunter2-1.jpg";
import Img2 from "../../assets/images/resource/volunter2-2.jpg";
import Img3 from "../../assets/images/resource/volunter2-3.jpg";
import Img4 from "../../assets/images/resource/volunter2-4.jpg";

const counters = [
  {
    value: 54200,
  },
];

const VolunteerSection = () => {
  return (
    <section className="volunteer-section-2 fix instagram-area section-padding">
      <div className="container">
        <div className="become-volunteer-wrapper">
          <div className="thumb-1 float-bob-x">
            <img src={Img1} alt="volunteer" />
          </div>
          <div className="thumb-2 float-bob-y">
            <img src={Img2} alt="volunteer" />
          </div>
          <div className="thumb-3 float-bob-x">
            <img src={Img3} alt="volunteer" />
          </div>
          <div className="thumb-4 float-bob-y">
            <img src={Img4} alt="volunteer" />
          </div>
          <div className="content">
            <h5 className="sub-text wow fadeInUp">
              Join the fight to protect the vulnerable! Lend your support to
              rescue injured wildlife and give them a second chance at life in
              the wild.
            </h5>
            <div
              className="counter-content wow fadeInUp"
              data-wow-delay=".3s">
              <h3 className="count-box">
                <span className="count-text">
                  <CounterUp end={counters[0].value} />
                </span>
                +
              </h3>
              <p>Successful rescues & rehabilitations.</p>
            </div>
            <Link
              to="/page-contact"
              className="theme-btn wow fadeInUp"
              data-wow-delay=".5s">
              <i className="fa-solid fa-heart"></i> Become a Volunteer
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VolunteerSection;