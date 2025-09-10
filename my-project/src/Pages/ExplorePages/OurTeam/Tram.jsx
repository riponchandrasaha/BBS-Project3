import React from 'react';
import Nav from '../../../Components/Nav';
import Banner from './Banner';
import Page from './Page';
import Footer from '../../../Components/Footer';
import Footerbuttom from '../../../Components/Footerbuttom';

const Tram = () => {
    return (
        <div>
            <Nav></Nav>
            <Banner></Banner>
            <Page></Page>
            <Footer></Footer>
            <Footerbuttom></Footerbuttom>
        </div>
    );
};

export default Tram;