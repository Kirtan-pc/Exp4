import { useState, useEffect } from 'react';
import Item from './Item';
import './App.css'; // Optional: Use default styles or your own

function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch data from an API using the Fetch API
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
      .then(response => response.json())
      .then(data => {
        setItems(data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching data:", error);
        setLoading(false);
      });
  }, []); // Empty dependency array ensures this runs only once on mount

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>React Fetch API Example</h1>
      <p style={styles.description}>
        This app fetches a list of items from an API. Each item is a separate component that manages its own state!
      </p>
      
      {loading ? (
        <p style={styles.loading}>Loading items...</p>
      ) : (
        <div>
          {items.map(item => (
            <Item 
              key={item.id} 
              id={item.id} 
              title={item.title} 
              body={item.body} 
            />
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px',
    fontFamily: 'Arial, sans-serif'
  },
  header: {
    textAlign: 'center',
    color: '#333'
  },
  description: {
    textAlign: 'center',
    color: '#666',
    marginBottom: '20px'
  },
  loading: {
    textAlign: 'center',
    fontSize: '18px',
    color: '#007bff'
  }
};

export default App;
