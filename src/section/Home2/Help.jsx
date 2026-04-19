import React, { useState } from "react";
import DonationImg from "../../assets/images/resource/help-donation-image-2-1.jpg";

const donationAmounts = [50, 60, 70, 80, 90, 100];

const HelpDonationSection = () => {
  return (
    <section className="help-donation-section-2 fix">
        <div className="container">
            <div className="help-donation-wrapper">
                <div className="row g-0">
                    <div className="col-xl-5 col-lg-6 order-2 order-lg-1">
                        <div className="help-donation-image fix">
                            <img
                            className="wow img-custom-anim-left"
                            src={DonationImg}
                            alt="donation"
                            />
                        </div>
                    </div>
                    <div className="col-xl-7 col-lg-6 order-1 order-lg-2">
                        <div className="donation-form-box-items2">
                            <div className="sec-title mb-0">
                            <div className="sec-sub-title color-2">
                                <h6 className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
                                Help & Donate
                                </h6>
                            </div>
                            <h2 className="title tx-title sec_title tz-itm-title tz-itm-anim">
                                Your Small Contribution <br /> Can Save a Life
                            </h2>
                            </div>
                            <form className="wow fadeInUp" data-wow-delay=".3s">
                                <div className="input-group-row">
                                    <input type="text" placeholder="Enter Your name"/>
                                    <input type="email" placeholder="Your Email"/>
                                </div>
                                <div className="amount-selection">
                                    <button type="submit" className="amount-item" data-amount="$50">$50</button>
                                    <button type="submit" className="amount-item" data-amount="$60">$60</button>
                                    <button type="submit" className="amount-item" data-amount="$70">$70</button>
                                    <button type="submit" className="amount-item" data-amount="$80">$80</button>
                                    <button type="submit" className="amount-item" data-amount="$90">$90</button>
                                    <button type="submit" className="amount-item active" data-amount="$100">$100</button>
                                    <button type="submit" className="amount-item" data-amount="">Custom</button>
                                </div>
                                <button type="submit" className="theme-btn">Submit Donation</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
};

export default HelpDonationSection;