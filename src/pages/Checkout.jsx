import { useEffect, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Checkout = ({ setNotification }) => {
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleFakeCheckout = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost/Finalexam/MangaMori/backend/routes/checkout.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: user.id }),
      });
      const data = await res.json();

      if (data.success) {
        setNotification({ message: 'Purchase successful! 🎉', type: 'success' });
        navigate('/orders');
      } else {
        setNotification({ message: data.message || 'Checkout failed', type: 'error' });
      }
    } catch (err) {
      console.error(err);
      setNotification({ message: 'Server error', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      backgroundColor: '#0d0d0d',
      color: '#fff',
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'column',
      fontFamily: "'Poppins', sans-serif"
    }}>
      <h2 style={{ color: '#ff69b4', fontSize: '2rem', marginBottom: '20px' }}>Confirm Purchase</h2>
      <p style={{ color: '#bbb', marginBottom: '30px' }}>Click below to simulate payment and complete your order.</p>
      <button
        onClick={handleFakeCheckout}
        disabled={loading}
        style={{
          backgroundColor: loading ? '#888' : '#ff1493',
          border: 'none',
          color: '#fff',
          fontWeight: '600',
          padding: '12px 25px',
          borderRadius: '8px',
          cursor: 'pointer',
          transition: '0.3s',
        }}
      >
        {loading ? 'Processing...' : 'Complete Purchase'}
      </button>
    </div>
  );
};

export default Checkout;
