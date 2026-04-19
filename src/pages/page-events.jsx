import React from "react";
import Layout from '../layouts/Layout';
import PageTitle from "../section/PageTitle";
import EventGrid from "../section/EventGrid";

function ServicesPage() {

    return (
        <>
        <div className="page-wrapper">
            <Layout HeaderStyle="two" FooterStyle="two">
                <PageTitle pageName="Events" />
                <EventGrid />
            </Layout>
        </div>
        </>
    )
}
export default ServicesPage