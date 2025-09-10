import React from 'react';
import Nav from '../../Components/Nav';
import Footer from '../../Components/Footer';

import Background2 from './EducationBackground';
import Footerbuttom from '../../Components/Footerbuttom';
import EducationBackground from './Page';

const Education = () => {
    return (
        <div>
            <Nav></Nav>
            <Background2></Background2>
            <EducationBackground />
            <Footer></Footer>
            <Footerbuttom></Footerbuttom>

        </div>
    );
};

export default Education;