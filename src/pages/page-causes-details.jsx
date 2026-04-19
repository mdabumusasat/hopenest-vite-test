import React from "react";
import Layout from '../layouts/Layout';
import PageTitle from "../section/PageTitle";
import CausesDetails from "../section/CausesDetails";

function PageCaseDetails() {

    return (
        <>
        <div className="page-wrapper">
            <Layout HeaderStyle="two" FooterStyle="two">
                <PageTitle pageName="Causes Details" />
                <CausesDetails />
            </Layout>
        </div>
        </>
    )
}
export default PageCaseDetails