import React from "react";
import Layout from '../layouts/Layout';
import PageTitle from "../section/PageTitle";
import FaqInner from "../section/FaqInner";

function FaqPage() {

    return (
        <>

        <div className="page-wrapper">
            <Layout HeaderStyle="two" FooterStyle="two">
                <PageTitle pageName="FAQ" />
                <FaqInner />
            </Layout>
        </div>
        
        </>
    )
}
export default FaqPage