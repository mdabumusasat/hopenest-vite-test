import React from "react";
import TestiImg from "../assets/images/resource/testi1-1.jpg";
import QuoteIcon from "../assets/images/icons/quote1-1.png";

const testimonials = [
  {
    id: 1,
    name: "Cameron Williamson",
    role: "Senior Project",
    image: TestiImg,
    text: "Before joining this program, my child often missed school due to hunger. Now, she eats well, attends class regularly, and dreams of becoming a teacher",
  },
  {
    id: 2,
    name: "Cameron Williamson",
    role: "Senior Project",
    image: TestiImg,
    text: "Before joining this program, my child often missed school due to hunger. Now, she eats well, attends class regularly, and dreams of becoming a teacher",
  },
  {
    id: 3,
    name: "Cameron Williamson",
    role: "Senior Project",
    image: TestiImg,
    text: "Before joining this program, my child often missed school due to hunger. Now, she eats well, attends class regularly, and dreams of becoming a teacher",
  },
  {
    id: 4,
    name: "Cameron Williamson",
    role: "Senior Project",
    image: TestiImg,
    text: "Before joining this program, my child often missed school due to hunger. Now, she eats well, attends class regularly, and dreams of becoming a teacher",
  },
  {
    id: 5,
    name: "Cameron Williamson",
    role: "Senior Project",
    image: TestiImg,
    text: "Before joining this program, my child often missed school due to hunger. Now, she eats well, attends class regularly, and dreams of becoming a teacher",
  },
  {
    id: 6,
    name: "Cameron Williamson",
    role: "Senior Project",
    image: TestiImg,
    text: "Before joining this program, my child often missed school due to hunger. Now, she eats well, attends class regularly, and dreams of becoming a teacher",
  },
];

const TestimonialGrid = () => {
  return (
    <section className="testimonial-section-two pt-90 pb-120">
      <div className="auto-container">
        <div className="row">
          {testimonials.map((item) => (
            <div key={item.id} className="col-lg-4 col-md-6">
              <div className="testimonial-block-1">
                
                {/* Stars */}
                <div className="star">
                  {[...Array(5)].map((_, i) => (
                    <i key={i} className="fa-solid fa-star"></i>
                  ))}
                </div>

                {/* Text */}
                <p>{item.text}</p>

                {/* Client Info */}
                <div className="client-info">
                  <div className="client-img">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="info-content">
                    <h5 className="name">{item.name}</h5>
                    <span>{item.role}</span>
                  </div>
                </div>

                {/* Quote Icon */}
                <div className="quote-icon">
                  <img src={QuoteIcon} alt="quote" />
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialGrid;