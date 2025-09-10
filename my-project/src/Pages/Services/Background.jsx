import React from 'react';
import Nav from '../../Components/Nav';
import Hero from '../Home/Hero';

import Footer from '../../Components/Footer';
import Explorepages from './Explorepages';
import Banner from './Banner';
import Footerbuttom from '../../Components/Footerbuttom';

const Background = () => {
    return (
        <div>
            <Nav></Nav>
             <Banner></Banner>
             <Explorepages></Explorepages>
             <Footer></Footer>
             <Footerbuttom></Footerbuttom>
        </div>
    );
};

export default Background;