import React from 'react';

function Services() {
  const services = [
    {
      title: 'Consultation',
      description: 'Expert advice to tailor IoT solutions for your needs.',
      icon: '💡',
    },
    {
      title: 'Installation',
      description: 'Professional setup and integration of smart devices.',
      icon: '🔧',
    },
    {
      title: 'Support',
      description: '24/7 technical support and maintenance services.',
      icon: '📞',
    },
  ];

  return (
    <section>
      <h1>Our Services</h1>
      <div style={{
        display: 'flex',
        gap: '20px',
        justifyContent: 'space-around',
        flexWrap: 'wrap',
      }}>
        {services.map(({ title, description, icon }) => (
          <div key={title} style={{
            flex: '1 1 250px',
            border: '1px solid #ddd',
            borderRadius: '12px',
            padding: '16px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '40px', marginBottom: '12px' }}>{icon}</div>
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
