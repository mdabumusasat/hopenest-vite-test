import React from "react";
import Layout from '../layouts/Layout';
import PageTitle from "../section/PageTitle";
import About from "../section/Home1/About";
import Feature from "../section/Home1/Feature";
import Services from "../section/Home2/Services";
import Faq from "../section/Home1/Faq";

function AboutUs() {
    return (
        <>
        <div className="page-wrapper">
            <Layout HeaderStyle="two" FooterStyle="two">
                <PageTitle pageName="About Us" />
                <About />
                <Feature />
                <Services />
                <Faq />
            </Layout>
        </div>
        </>
    )
}
export default AboutUs