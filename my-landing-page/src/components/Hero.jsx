import HeroImage from './HeroImage';
import ClickButton from './ClickButton';

function Hero() {
  return (
    <section style={{
      textAlign: 'center',
      padding: '60px 20px',
      backgroundColor: '#61dafb',
      color: '#000'
    }}>
      <h2>Welcome!</h2>
      <p>This page is built with React essentials.</p>
      <HeroImage />
      <ClickButton />
    </section>
  );
}

export default Hero;
