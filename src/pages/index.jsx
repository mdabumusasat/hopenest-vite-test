import React from "react";
import Layout from '../layouts/Layout';
import Banner from '../section/Home1/Banner';
import Brand from "../section/Home1/Brand";
import Feature from "../section/Home1/Feature";
import About from "../section/Home1/About";
import Donation from "../section/Home1/Donation";
import Volunteer from "../section/Home1/Volunteer";
import Counter from "../section/Home1/Counter";
import Testimonial from "../section/Home1/Testimonial";
import Event from "../section/Home1/Event";
import Donation2 from "../section/Home1/Donation2";
import Faq from "../section/Home1/Faq";
import News from "../section/Home1/News";
import Gallery from "../section/Home1/Gallery";

function Home1() {
    return (
        <>
        <div className="page-wrapper">
            <Layout>
                <Banner />
                <Brand />
                <Feature />
                <About />
                <Donation />
                <Volunteer />
                <Counter />
                <Testimonial />
                <Event />
                <Donation2 />
                <Faq />
                <News />
                <Gallery />
            </Layout>
        </div>
        </>
    );
}
export default Home1;