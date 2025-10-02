//import { useState } from 'react';
import smartCradle from './icradle.png';
import homeAutomation from './HAt-kit.png';
import environmentalSensors from './sensors.png';

function Products() {
  const productList = [
    {
      id: 1,
      title: 'Smart Cradle - Intelligent baby monitoring system',
      price: 299,
      image: smartCradle,
    },
    {
      id: 2,
      title: 'Home Automation Kit - Control your home from anywhere',
      price: 499,
      image: homeAutomation,
    },
    {
      id: 3,
      title: 'Environmental Sensors - Monitor air, temperature, and humidity',
      price: 199,
      image: environmentalSensors,
    },
  ];

  const handleBuyNow = (product) => {
    // Example action: show alert and log product info
    alert(`You selected to buy: ${product.title} for $${product.price}`);
    console.log('Buy Now clicked', product);
    
    // You can replace this with real purchase flow or navigation
  };

  return (
    <section>
      <h1>Our Products</h1>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '20px',
      }}>
        {productList.map(({ id, title, price, image }) => (
          <div key={id} style={{
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: '12px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            boxShadow: '0 1px 5px rgba(0,0,0,0.1)'
          }}>
            <img src={image} alt={title} style={{ maxWidth: '150px', height: 'auto', marginBottom: '12px' }} />
            <h2 style={{ fontSize: '1rem', textAlign: 'center' }}>{title}</h2>
            <p style={{ fontWeight: 'bold', marginTop: '8px' }}>${price}</p>
            <button 
              onClick={() => handleBuyNow({ id, title, price })}
              style={{
                marginTop: 'auto',
                padding: '10px 16px',
                backgroundColor: '#ff6f61',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}>
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;
