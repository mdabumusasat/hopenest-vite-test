import React from "react";
import Layout from '../layouts/Layout';
import PageCauses from "../section/PageCauses";
import PageTitle from "../section/PageTitle";

 function PageCase() {

    return (
        <>
        <div className="page-wrapper">
            <Layout HeaderStyle="two" FooterStyle="two">
                <PageTitle pageName="Causes" />
                <PageCauses />
            </Layout>
        </div>
        </>
    )
}
export default PageCase