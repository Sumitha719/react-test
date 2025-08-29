import Card from './Card';

function CardList() {
  return (
    <section style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '20px',
      padding: '30px',
      maxWidth: '1000px',
      margin: '0 auto'
    }}>
      <Card title="Fast" description="Lightning fast!" />
      <Card title="Reliable" description="Always dependable." />
      <Card title="Secure" description="Your data is safe." />
    </section>
  );
}

export default CardList;
