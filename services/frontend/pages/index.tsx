import React from 'react';
import Head from 'next/head';
import axios from 'axios';

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
}

interface HomeProps {
  products: Product[];
}

export default function Home({ products }: HomeProps) {
  const [cart, setCart] = React.useState<number[]>([]);
  const [user, setUser] = React.useState<any>(null);

  React.useEffect(() => {
    // Check if user is logged in
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('token');
        if (token) {
          const response = await axios.get(`${process.env.API_GATEWAY_URL}/users/profile`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          setUser(response.data);
        }
      } catch (error) {
        console.error('Auth check failed:', error);
      }
    };
    checkAuth();
  }, []);

  const addToCart = (productId: number) => {
    setCart([...cart, productId]);
  };

  const checkout = async () => {
    if (!user) {
      alert('Please log in to checkout');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(
        `${process.env.API_GATEWAY_URL}/orders`,
        {
          userId: user.id,
          items: cart.map(id => ({ productId: id, quantity: 1 }))
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      alert(`Order created! Order ID: ${response.data.orderId}`);
      setCart([]);
    } catch (error) {
      console.error('Checkout failed:', error);
      alert('Checkout failed. Please try again.');
    }
  };

  return (
    <>
      <Head>
        <title>E-Commerce Demo</title>
        <meta name="description" content="Multi-service e-commerce demo" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <main style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
        <h1>🛒 E-Commerce Demo Store</h1>
        
        <div style={{ marginBottom: '20px' }}>
          {user ? (
            <p>Welcome, {user.name}! | Cart: {cart.length} items</p>
          ) : (
            <p>Not logged in | Cart: {cart.length} items</p>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
          {products.map((product) => (
            <div key={product.id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px' }}>
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <p style={{ fontWeight: 'bold', color: '#2563eb' }}>${product.price}</p>
              <button 
                onClick={() => addToCart(product.id)}
                style={{ 
                  padding: '8px 16px', 
                  backgroundColor: '#2563eb', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>

        {cart.length > 0 && (
          <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#f3f4f6', borderRadius: '8px' }}>
            <h2>Shopping Cart</h2>
            <p>Items in cart: {cart.length}</p>
            <button 
              onClick={checkout}
              style={{ 
                padding: '10px 20px', 
                backgroundColor: '#16a34a', 
                color: 'white', 
                border: 'none', 
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '16px'
              }}
            >
              Checkout
            </button>
          </div>
        )}
      </main>
    </>
  );
}

export async function getServerSideProps() {
  try {
    const apiUrl = process.env.API_GATEWAY_URL || 'http://localhost:4000';
    const response = await axios.get(`${apiUrl}/products`);
    return {
      props: {
        products: response.data
      }
    };
  } catch (error) {
    console.error('Failed to fetch products:', error);
    return {
      props: {
        products: [
          { id: 1, name: 'Sample Product', price: 29.99, description: 'Demo product (API unavailable)' }
        ]
      }
    };
  }
}
