const BASE_URL = 'http://localhost/Finalexam/MangaMori/backend/routes/cart.php';

const getCart = async (userId) => {
  const res = await fetch(`${BASE_URL}?action=getCart&user_id=${userId}`);
  const data = await res.json();
  return data.data || [];
};

const addToCart = async (userId, bookId, quantity) => {
  await fetch(`${BASE_URL}?action=addToCart`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ user_id: userId, book_id: bookId, quantity }),
  });
};

const updateQuantity = async (userId, bookId, quantity) => {
  await fetch(`${BASE_URL}?action=updateQuantity`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ user_id: userId, book_id: bookId, quantity }),
  });
};

const removeFromCart = async (userId, bookId) => {
  await fetch(`${BASE_URL}?action=removeFromCart`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ user_id: userId, book_id: bookId }),
  });
};

export default {
  getCart,
  addToCart,
  updateQuantity,
  removeFromCart,
};
