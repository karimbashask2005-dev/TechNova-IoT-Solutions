import { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({name: '', email: '', message: ''});
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setFormData({name: '', email: '', message: ''});
    setErrors({});
    setSubmitted(false);
  };

  if (submitted)
    return (
      <section style={{ maxWidth: '500px', margin: '40px auto', textAlign: 'center' }}>
        <h1>Thank You!</h1>
        <p>Thank you for contacting us, {formData.name}. We will get back to you shortly.</p>
        <button onClick={handleReset} style={{ padding: '10px 20px', cursor: 'pointer' }}>Send Another Message</button>
      </section>
    );

  return (
    <section style={{ maxWidth: '500px', margin: '40px auto' }}>
      <h1>Contact Us</h1>
      <form onSubmit={handleSubmit} noValidate>
        <div style={{ marginBottom: '12px' }}>
          <label>
            Name:
            <input 
              type="text" 
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
              style={{ display: 'block', width: '100%', padding: '8px' }}
            />
          </label>
          {errors.name && <small style={{color: 'red'}}>{errors.name}</small>}
        </div>

        <div style={{ marginBottom: '12px' }}>
          <label>
            Email:
            <input 
              type="email" 
              name="email" 
              value={formData.email} 
              onChange={handleChange} 
              style={{ display: 'block', width: '100%', padding: '8px' }}
            />
          </label>
          {errors.email && <small style={{color: 'red'}}>{errors.email}</small>}
        </div>

        <div style={{ marginBottom: '12px' }}>
          <label>
            Message:
            <textarea 
              name="message" 
              value={formData.message} 
              onChange={handleChange} 
              style={{ display: 'block', width: '100%', padding: '8px', minHeight: '100px' }}
            />
          </label>
          {errors.message && <small style={{color: 'red'}}>{errors.message}</small>}
        </div>

        <button type="submit" style={{ padding: '10px 20px', marginRight: '10px', cursor: 'pointer' }}>Send</button>
        <button type="button" onClick={handleReset} style={{ padding: '10px 20px', cursor: 'pointer' }}>
          Reset
        </button>
      </form>
    </section>
  );
}

export default Contact;
