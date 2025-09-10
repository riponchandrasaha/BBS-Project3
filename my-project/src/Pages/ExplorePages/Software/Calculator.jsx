import React from 'react';
import Nav from '../../../Components/Nav';
import Banner from './Banner';
import Footer from '../../../Components/Footer';
import Page from './Page';
import Footerbuttom from '../../../Components/Footerbuttom';

const Calculator = () => {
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

export default Calculator;