
import Mission from './Mission';
import Card from './Card';
import Nav from '../../../Components/Nav';

import Footer from '../../../Components/Footer';
import History from './History';
import Back from './AboutBackground';
import Footerbuttom from '../../../Components/Footerbuttom';
import AboutBackground from './AboutBackground';

const About = () => {
    return (
        <div className=''>
            <Nav />
            <AboutBackground />
            <Mission />
            <Card />
            <History />
            <Footer />
            <Footerbuttom />
        </div>
    );
};

export default About;