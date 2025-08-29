import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: 'center', margin: '30px 0' }}>
      <p>Counter: {count}</p>
      <button onClick={() => setCount(count + 1)} style={{ marginRight: '10px', padding: '5px 15px' }}>+</button>
      <button onClick={() => setCount(count - 1)} style={{ padding: '5px 15px' }}>-</button>
    </div>
  );
}

export default Counter;
