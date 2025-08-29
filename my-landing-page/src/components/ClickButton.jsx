function ClickButton() {
  const handleClick = () => alert('Button clicked!');
  return <button onClick={handleClick} style={{
    marginTop: '20px',
    padding: '10px 20px',
    borderRadius: '5px',
    cursor: 'pointer'
  }}>Click Me</button>;
}

export default ClickButton;
