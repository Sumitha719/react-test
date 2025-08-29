import { useState } from 'react';

function ContactForm() {
  const [name, setName] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    alert(`Hello, ${name}`);
    setName('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ textAlign: 'center', margin: '30px 0' }}>
      <input
        type="text"
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Your Name"
        style={{ padding: '10px', marginRight: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
      />
      <button type="submit" style={{ padding: '10px 20px', borderRadius: '5px', cursor: 'pointer' }}>Submit</button>
    </form>
  );
}

export default ContactForm;
