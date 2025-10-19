// src/services/cartService.js

const BASE_URL = 'http://localhost/Finalexam/MangaMori/backend/routes/cart.php';

const getCart = async (userId) => {
  try {
    const res = await fetch(`${BASE_URL}?action=getCart&user_id=${userId}`);
    const data = await res.json();
    return data;
  } catch (err) {
    console.error('getCart error:', err);
    return { success: false, data: [] };
  }
};

const addToCart = async (userId, bookId, quantity = 1) => {
  try {
    const res = await fetch(`${BASE_URL}?action=addToCart`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_id: userId, book_id: bookId, quantity }),
    });
    return await res.json();
  } catch (err) {
    console.error('addToCart error:', err);
    return { success: false, message: 'Failed to add item' };
  }
};

const updateQuantity = async (userId, bookId, quantity) => {
  try {
    const res = await fetch(`${BASE_URL}?action=updateQuantity`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_id: userId, book_id: bookId, quantity }),
    });
    return await res.json();
  } catch (err) {
    console.error('updateQuantity error:', err);
    return { success: false, message: 'Failed to update quantity' };
  }
};

const removeFromCart = async (userId, bookId) => {
  try {
    const res = await fetch(`${BASE_URL}?action=removeFromCart`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_id: userId, book_id: bookId }),
    });
    return await res.json();
  } catch (err) {
    console.error('removeFromCart error:', err);
    return { success: false, message: 'Failed to remove item' };
  }
};

export default {
  getCart,
  addToCart,
  updateQuantity,
  removeFromCart,
};
