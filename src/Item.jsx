import { useState } from 'react';

function Item({ id, title, body }) {
  // Each item manages its own state
  const [expanded, setExpanded] = useState(false);

  return (
    <div style={styles.card}>
      <h3 style={styles.title}>{id}. {title}</h3>
      {/* Conditionally render the body based on expanded state */}
      {expanded && <p style={styles.body}>{body}</p>}
      
      <button 
        style={styles.button} 
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? 'Hide Details' : 'Show Details'}
      </button>
    </div>
  );
}

const styles = {
  card: {
    border: '1px solid #ccc',
    borderRadius: '5px',
    padding: '15px',
    marginBottom: '10px',
    backgroundColor: '#fff',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  title: {
    margin: '0 0 10px 0',
    fontSize: '18px',
    color: '#333',
    textTransform: 'capitalize'
  },
  body: {
    margin: '0 0 10px 0',
    color: '#555',
    lineHeight: '1.5'
  },
  button: {
    padding: '8px 12px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  }
};

export default Item;
