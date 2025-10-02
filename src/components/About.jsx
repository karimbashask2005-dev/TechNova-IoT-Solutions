import React from 'react';
import aboutImage from './about-us.png'; 

function About() {
  return (
    <section style={{ display: 'flex', alignItems: 'center', gap: '40px', padding: '20px' }}>
      <div style={{ flex: 1 }}>
        <img 
          src={aboutImage} 
          alt="About TechNova" 
          style={{ width: '100%', maxWidth: '400px', borderRadius: '12px' }} 
        />
      </div>
      <div style={{ flex: 2 }}>
        <h1>About Us</h1>
        <p>
          TechNova is committed to providing smart, innovative technology solutions that make life 
          simpler, safer, and more connected. With years of expertise in IoT and automation, we help 
          transform your home and business with cutting-edge tech.
        </p>
        <p>
          Our mission is to empower individuals and organizations to embrace technology seamlessly, 
          increasing efficiency and enhancing quality of life. We believe in sustainable innovation 
          and delivering customer-focused, reliable products and services.
        </p>
        <p>
          Our team of passionate engineers and visionaries work tirelessly to bring you the latest in 
          smart home automation, environmental monitoring, and intelligent systems. At TechNova, your 
          satisfaction and future-ready solutions drive everything we do.
        </p>
      </div>
    </section>
  );
}

export default About;
