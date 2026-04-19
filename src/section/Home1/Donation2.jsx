import React, { useState } from "react";
import donationImg from "../../assets/images/resource/donation-image.jpg";
import shape1 from "../../assets/images/icons/shape1-1.png";
import shape2 from "../../assets/images/icons/shape1-2.png";
import shape3 from "../../assets/images/icons/shape1-3.png";
import handShape from "../../assets/images/icons/hand-shape.png";
import client1 from "../../assets/images/resource/client-1-1.jpg";
import client2 from "../../assets/images/resource/client-1-2.jpg";
import client3 from "../../assets/images/resource/client-1-3.jpg";
import client4 from "../../assets/images/resource/client-1-4.jpg";

const donationAmounts = ["$50", "$60", "$70", "$80", "$90", "$100"];

const DonationSection = () => {
  const [selectedAmount, setSelectedAmount] = useState("$100");
  const [customAmount, setCustomAmount] = useState("");

  const handleAmountClick = (amount) => {
    if (amount === "") {
      setSelectedAmount("");
      setCustomAmount("");
    } else {
      setSelectedAmount(amount);
      setCustomAmount("");
    }
  };

  const handleCustomChange = (e) => {
    setCustomAmount(e.target.value);
    setSelectedAmount(e.target.value);
  };

  return (
    <section className="donation-section section-bg fix section-padding">
      <div className="donation-image fix">
        <img data-speed=".8" src={donationImg} alt="Donation" />
      </div>
      <div className="shape-1 d-none d-xl-block">
        <img src={shape1} alt="Shape" />
      </div>
      <div className="shape-2 d-none d-xl-block">
        <img src={shape2} alt="Shape" />
      </div>
      <div className="shape-3 d-none d-xl-block">
        <img src={shape3} alt="Shape" />
      </div>
      <div className="container">
        <div className="row g-0">
          <div className="col-xl-5 col-lg-6">
            <div className="donation-content-items">
              <div className="hand-shape">
                <img src={handShape} alt="Hand" />
              </div>
              <div className="sec-title mb-0">
                <div className="sec-sub-title">
                  <h6 className="sub-title color-2">Help & Donate</h6>
                </div>
                <h2 className="title text-white">
                  Your Small Contribution Can Change a Life
                </h2>
              </div>
              <p className="text">
                Your generous donations help us maintain our masjid, provide
                community services, and educate future generations. Every
                contribution counts and is greatly appreciated.
              </p>
              <div className="client-info-items">
                <div className="client-image">
                  <img src={client1} alt="" />
                  <img src={client2} alt="" />
                  <img src={client3} alt="" />
                  <img src={client4} alt="" />
                  <div className="plus-icon">
                    <i className="fa-regular fa-plus"></i>
                  </div>
                </div>
                <h3 className="price">$4,599</h3>
                <h6 className="supporter-text">
                  $3,250 raised by supporters
                </h6>
              </div>
            </div>
          </div>
          <div className="col-xl-7 col-lg-6">
            <div className="donation-form-box-items">
              <h3 className="donation-title">Make Donation</h3>
              <form>
                <div className="input-group-row">
                  <input type="text" placeholder="Enter Your Name" />
                  <input type="email" placeholder="Your Email" />
                </div>
                <input
                  type="text"
                  placeholder="Company Name (Optional)"
                  className="full-width"
                />
                <input
                  type="text"
                  value={selectedAmount || customAmount}
                  className="full-width amount-input"
                  onChange={handleCustomChange}
                  placeholder="$100"/>
                <div className="amount-selection">
                  {donationAmounts.map((amount) => (
                    <div
                      key={amount}
                      className={`amount-item ${
                        selectedAmount === amount ? "active" : ""
                      }`}
                      onClick={() => handleAmountClick(amount)}>
                      {amount}
                    </div>
                  ))}
                  <div
                    className={`amount-item ${
                      selectedAmount === "" ? "active" : ""
                    }`}
                    onClick={() => handleAmountClick("")}>
                    Custom
                  </div>
                </div>
                <button type="submit" className="theme-btn">
                  Submit Donation
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DonationSection;