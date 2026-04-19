import React from "react";
import Layout from '../layouts/Layout';
import PageTitle from "../section/PageTitle";
import EventsDetails from "../section/EventsDetails";

function ServiceDetailPage() {

    return (
        <>
        <div className="page-wrapper">
            <Layout HeaderStyle="two" FooterStyle="two">
                <PageTitle pageName="Events" />
                <EventsDetails />
            </Layout>
        </div>
        </>
    )
}
export default ServiceDetailPage