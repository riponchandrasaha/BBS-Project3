import React from 'react';
import Nav from '../../../Components/Nav';
import Footer from '../../../Components/Footer';
import Hero from '../../Home/Hero';
import Background from './Background';
import Banner from './Banner';
import Footerbuttom from '../../../Components/Footerbuttom';

const Servants = () => {
    return (
        <div>
        <Nav></Nav>
        <Banner></Banner>
        <Background></Background>
        <Footer></Footer>
        <Footerbuttom></Footerbuttom>
        </div>
    );
};

export default Servants;