import React from 'react';
import novatech from './novatech.png';  // Correct relative path

function Home() {
  return (
    <section style={{ display: 'flex', alignItems: 'top',  margin: '40px auto', gap: '40px' }}>
      <div style={{ flex: 1 }}>
        <img 
          src={novatech} 
          alt="TechNova Building" 
          style={{ width: '60%',height:'90%', maxWidth: '900px', borderRadius: '8px' }} 
        />
      </div>
      <div style={{ flex: 1, paddingLeft: '50px', textAlign: 'top' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem',marginRight:'10rem' }}>Welcome to TechNova</h1>
         <p style={{ fontSize: '1.2rem', lineHeight: '1.6', marginBottom: '1rem' }}>
          TechNova is your partner for innovative IoT solutions that make life smarter and safer.
          We specialize in cutting-edge technology designed to simplify your daily living, enhance
          security, and increase connectivity.
        </p>
         <p style={{ fontSize: '1.2rem', lineHeight: '1.6', marginBottom: '1rem' }}>
          Our products integrate seamlessly with your lifestyle, offering smart automation, real-time monitoring, 
          and intelligent feedback. From smart home devices to environmental sensors, TechNova is your trusted guide 
          to the future of technology.
        </p>
      </div>
    </section>
  );
}

export default Home;
