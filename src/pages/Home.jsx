import Hero from '../components/Hero';
import About from '../components/About';
import Projects from '../components/Projects';
import Contact from '../components/Contact';

const Home = ({ lang }) => {
    return (
        <>
            <Hero lang={lang} />
            <About lang={lang} />
            <Projects lang={lang} />
            <Contact lang={lang} />
        </>
    );
};

export default Home;
