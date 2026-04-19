import React from "react";
import { Link } from "react-router-dom";
import calendarIcon from "../../assets/images/icons/calendar1-1.png";
import event1 from "../../assets/images/resource/event1-1.jpg";
import event2 from "../../assets/images/resource/event1-2.jpg";
import event3 from "../../assets/images/resource/event1-3.jpg";


const EventSection = () => {
  return (
        <section className="event-section tp-project-5-2-area fix section-padding pt-0">
          <div className="container">
            <div className="row g-4 justify-content-between align-items-center">
              <div className="col-lg-8">
                <div className="sec-title mb-0">
                  <div className="sec-sub-title">
                    <h6 className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">Our Event</h6>
                  </div>
                  <h2 className="title tx-title sec_title  tz-itm-title tz-itm-anim">Be Part of Our Upcoming Events</h2>
                </div>
              </div>
              <div className="col-lg-3 text-lg-end">
                <Link to="/page-events" className="theme-btn"><i className="fa-solid fa-heart"></i> View All Event</Link>
              </div>
            </div>
            <div className="des-portfolio-wrap">
              <div className="event-block-items1 des-portfolio-panel">
                <div className="event-date-box">
                  <div className="date-icon">
                    <img src={calendarIcon} alt=""/>
                  </div>
                  <div className="date-info">
                    <span className="day">25</span>
                    <span className="month">Nov</span>
                  </div>
                </div>
                <div className="event-content">
                  <h3 className="event-title">
                    <Link to="/page-event-details">Back-to-School Support Event</Link>
                  </h3>
                  <p className="event-desc">
                    It is a long established fact that a reader will be distracted by the
                    readable content of a page when looking at its layout. The point of
                    using Lorem Ipsum is that it has a more-or-less normal
                  </p>
                  <div className="event-meta">
                    <p><span>Topic:</span> Children’s Education & Learning Resources</p>
                    <p><span>Time:</span> 09.00pm - 10.00pm</p>
                  </div>
                  <Link to="/page-contact" className="theme-btn">
                    <i className="fas fa-heart"></i> Join Now
                  </Link>
                </div>
                <div className="event-thumb">
                  <img src={event1} alt="Image"/>
                  <img src={event1} alt="Image"/>
                </div>
              </div>
              <div className="event-block-items1 des-portfolio-panel">
                <div className="event-date-box">
                  <div className="date-icon">
                    <img src={calendarIcon} alt=""/>
                  </div>
                  <div className="date-info">
                    <span className="day">27</span>
                    <span className="month">Nov</span>
                  </div>
                </div>
                <div className="event-content">
                  <h3 className="event-title">
                    <Link to="/page-event-details">Community Learning Center</Link>
                  </h3>
                  <p className="event-desc">
                    It is a long established fact that a reader will be distracted by the
                    readable content of a page when looking at its layout. The point of
                    using Lorem Ipsum is that it has a more-or-less normal
                  </p>
                  <div className="event-meta">
                    <p><span>Topic:</span> Children’s Education & Learning Resources</p>
                    <p><span>Time:</span> 09.00pm - 10.00pm</p>
                  </div>
                  <Link to="/page-contact" className="theme-btn">
                    <i className="fas fa-heart"></i> Join Now
                  </Link>
                </div>
                <div className="event-thumb">
                  <img src={event2} alt="Image"/>
                  <img src={event2} alt="Image"/>
                </div>
              </div>
              <div className="event-block-items1 des-portfolio-panel">
                <div className="event-date-box">
                  <div className="date-icon">
                    <img src={calendarIcon} alt=""/>
                  </div>
                  <div className="date-info">
                    <span className="day">29</span>
                    <span className="month">Nov</span>
                  </div>
                </div>
                <div className="event-content">
                  <h3 className="event-title">
                    <Link to="/page-event-details">Volunteer & Child Care Session</Link>
                  </h3>
                  <p className="event-desc">
                    It is a long established fact that a reader will be distracted by the
                    readable content of a page when looking at its layout. The point of
                    using Lorem Ipsum is that it has a more-or-less normal
                  </p>
                  <div className="event-meta">
                    <p><span>Topic:</span> Children’s Education & Learning Resources</p>
                    <p><span>Time:</span> 09.00pm - 10.00pm</p>
                  </div>
                  <Link to="/page-contact" className="theme-btn">
                    <i className="fas fa-heart"></i> Join Now
                  </Link>
                </div>
                <div className="event-thumb">
                  <img src={event3} alt="Image"/>
                  <img src={event3} alt="Image"/>
                </div>
              </div>
            </div>
          </div>
        </section>
  );
};

export default EventSection;