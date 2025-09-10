import React from 'react';
import PublicServe from './PublicServe';
import Nav from '../../Components/Nav';
import Hero from '../Home/Hero';
import Footer from '../../Components/Footer';
import Banner from './Banner';
import Footerbuttom from '../../Components/Footerbuttom';

const BackGround = () => {
    return (
        <div>
            <Nav></Nav>
            <Banner></Banner>
            <PublicServe></PublicServe>
            <Footer></Footer>
            <Footerbuttom></Footerbuttom>
        </div>
    );
};

export default BackGround;
