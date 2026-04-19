import React, {useEffect} from 'react';
import Layout from '../layouts/Layout';
import Banner from "../section/Home2/Banner";
import HeroSection from "../section/Home2/HeroSection";
import About from "../section/Home2/About";
import Services from "../section/Home2/Services";
import ChooseUs from "../section/Home2/ChooseUs";
import Donation from "../section/Home2/Donation";
import Volunteer from "../section/Home2/Volunteer";
import Testimonial from "../section/Home2/Testimonial";
import Brand from "../section/Home2/Brand";
import Project from "../section/Home2/Project";
import Help from "../section/Home2/Help";
import Faq from "../section/Home2/Faq";
import News from "../section/Home2/News";


function Home2() {
    useEffect(() => {
        document.body.classList.add('style-2');
        return () => {
            document.body.classList.remove('style-2');
        };
    });
    return (
        <>
        <div className="page-wrapper style-2">
            <Layout HeaderStyle="two" FooterStyle="two">
                <Banner />
                <HeroSection />
                <About />
                <Services />
                <ChooseUs />
                <Donation />
                <Volunteer />
                <Testimonial />
                <Brand />
                <Project />
                <Help />
                <Faq />
                <News />
            </Layout>
        </div>

        </>
    );
}
export default Home2