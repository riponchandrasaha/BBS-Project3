
import Nav from '../../Components/Nav';
import Hero from './Hero';
import Mission from './Mission';
import Specialization from './Specialization';
import Card from './Card';
import ValueProposition from './ValueProposition';
import Testimonial from './Testimonial';
import About from './About';
import Benefits from './Benefits';
import Footer from '../../Components/Footer';
import Footerbuttom from '../../Components/Footerbuttom';

const Home = () => {
    return (
        <div className=''>
            <Nav />
            <Hero />
            <Mission />
            <Specialization />
            <ValueProposition />
            <Testimonial />
            <About />
            <Benefits />
            <Footer />
            <Footerbuttom />

        </div>
    );
};

export default Home;