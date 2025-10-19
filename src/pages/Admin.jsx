import {
  useState,
  useEffect,
  useContext,
  useRef,
  useMemo,
  useCallback,
  useId,
} from 'react';
import { AuthContext } from '../context/AuthContext';
import useFetchData from '../hooks/useFetchData';
import bookService from '../services/bookService';

const Admin = ({ setNotification }) => {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('books');
  const formRef = useRef(null);
  const formId = useId();

  const [formData, setFormData] = useState({
    title: '',
    author: '',
    genre: '',
    price: '',
    stock: '',
    description: '',
    image_url: null,
    category_id: '',
  });

  const { data: books, loading: booksLoading, error: booksError, refetch } =
    useFetchData(bookService.getAll);
  const {
    data: categories,
    loading: categoriesLoading,
    error: categoriesError,
  } = useFetchData(bookService.getCategories);

  const sortedBooks = useMemo(() => {
    return books ? [...books].sort((a, b) => a.title.localeCompare(b.title)) : [];
  }, [books]);

  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleFileChange = useCallback((e) => {
    const file = e.target.files[0];
    setFormData((prev) => ({ ...prev, image_url: file }));
  }, []);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      try {
        const payload = new FormData();
        Object.entries(formData).forEach(([key, value]) => {
          if (value !== null && value !== undefined) {
            payload.append(key, value);
          }
        });

        await bookService.create(payload);
        setNotification({
          message: `Book "${formData.title}" added!`,
          type: 'success',
        });

        setFormData({
          title: '',
          author: '',
          genre: '',
          price: '',
          stock: '',
          description: '',
          image_url: null,
          category_id: '',
        });

        await refetch();
      } catch (error) {
        setNotification({
          message: `Error adding book: ${error.message}`,
          type: 'error',
        });
      }
    },
    [formData, setNotification, refetch]
  );

  const handleDelete = useCallback(
    async (bookId) => {
      if (!window.confirm('Are you sure you want to delete this book?')) return;
      try {
        await bookService.remove(bookId);
        setNotification({ message: 'Book deleted successfully', type: 'success' });
        await refetch();
      } catch (error) {
        setNotification({
          message: `Error deleting book: ${error.message}`,
          type: 'error',
        });
      }
    },
    [setNotification, refetch]
  );

  useEffect(() => {
    if (formRef.current) {
      formRef.current.querySelector('input[name="title"]').focus();
    }
  }, []);

  useEffect(() => {
    if (booksError) setNotification({ message: booksError, type: 'error' });
    if (categoriesError)
      setNotification({
        message: `Error fetching categories: ${categoriesError}`,
        type: 'error',
      });
  }, [booksError, categoriesError, setNotification]);

  // ---------- STYLES ----------
  const styles = {
    page: {
      backgroundColor: '#000',
      color: '#fff',
      fontFamily: 'Poppins, sans-serif',
      minHeight: '100vh',
      padding: '50px',
    },
    title: {
      textAlign: 'center',
      color: '#ff4fa3',
      fontSize: '40px',
      fontWeight: 'bold',
      marginBottom: '40px',
    },
    tabButton: (active) => ({
      padding: '10px 25px',
      marginRight: '10px',
      borderRadius: '8px',
      fontWeight: '600',
      border: 'none',
      cursor: 'pointer',
      backgroundColor: active ? '#ff4fa3' : '#222',
      color: active ? '#fff' : '#ccc',
      transition: '0.3s',
    }),
    section: {
      backgroundColor: '#111',
      borderRadius: '12px',
      padding: '25px',
      marginBottom: '40px',
      boxShadow: '0 0 15px rgba(255, 79, 163, 0.3)',
    },
    label: {
      color: '#ffaad1',
      fontWeight: '500',
      marginBottom: '5px',
    },
    input: {
      backgroundColor: '#222',
      border: '1px solid #ff4fa3',
      borderRadius: '6px',
      color: '#fff',
      padding: '8px 10px',
      marginBottom: '15px',
      outline: 'none',
    },
    select: {
      backgroundColor: '#222',
      border: '1px solid #ff4fa3',
      borderRadius: '6px',
      color: '#fff',
      padding: '8px 10px',
      marginBottom: '15px',
      outline: 'none',
    },
    submitButton: {
      width: '100%',
      backgroundColor: '#ff4fa3',
      border: 'none',
      color: '#fff',
      fontWeight: 'bold',
      borderRadius: '8px',
      padding: '10px',
      cursor: 'pointer',
      marginTop: '10px',
      transition: '0.3s',
    },
    bookCard: {
      backgroundColor: '#222',
      borderRadius: '10px',
      padding: '15px',
      textAlign: 'center',
      boxShadow: '0 0 10px rgba(255, 79, 163, 0.3)',
    },
    deleteButton: {
      marginTop: '10px',
      border: '1px solid #ff3b3b',
      background: 'transparent',
      color: '#ff3b3b',
      borderRadius: '5px',
      padding: '5px 10px',
      cursor: 'pointer',
      transition: '0.3s',
    },
  };

  if (!user || user.role !== 'admin') {
    return (
      <div
        style={{
          ...styles.page,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
        }}
      >
        <h2 style={{ color: '#ff4fa3', fontSize: '28px' }}>Access Denied</h2>
        <p>You must be an admin to view this page.</p>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <h2 style={styles.title}>Admin Dashboard</h2>

      <div style={{ marginBottom: '30px' }}>
        <button
          style={styles.tabButton(activeTab === 'books')}
          onClick={() => setActiveTab('books')}
        >
          Manage Books
        </button>
      </div>

      {activeTab === 'books' && (
        <div style={styles.section}>
          <h3 style={{ color: '#ffaad1', fontSize: '24px', marginBottom: '15px' }}>
            Add New Book
          </h3>
          <form ref={formRef} onSubmit={handleSubmit} encType="multipart/form-data">
            {['title', 'author', 'genre', 'price', 'stock', 'description'].map(
              (field) => (
                <div key={field} style={{ display: 'flex', flexDirection: 'column' }}>
                  <label style={styles.label}>
                    {field.charAt(0).toUpperCase() + field.slice(1)}
                  </label>
                  <input
                    type={field === 'price' || field === 'stock' ? 'number' : 'text'}
                    name={field}
                    value={formData[field]}
                    onChange={handleInputChange}
                    placeholder={`Enter ${field}`}
                    required
                    min={field === 'price' || field === 'stock' ? 0 : undefined}
                    step={field === 'price' ? '0.01' : undefined}
                    style={styles.input}
                  />
                </div>
              )
            )}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <label style={styles.label}>Category</label>
              {categoriesLoading ? (
                <p>Loading categories...</p>
              ) : categories && categories.length > 0 ? (
                <select
                  name="category_id"
                  value={formData.category_id}
                  onChange={handleInputChange}
                  required
                  style={styles.select}
                >
                  <option value="" disabled>
                    Select a category
                  </option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              ) : (
                <p style={{ color: 'red' }}>No categories available</p>
              )}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <label style={styles.label}>Image</label>
              <input
                type="file"
                name="image_url"
                accept="image/*"
                onChange={handleFileChange}
                required
                style={styles.input}
              />
            </div>
            <button type="submit" style={styles.submitButton}>
              Add Book
            </button>
          </form>
        </div>
      )}

      <div style={styles.section}>
        <h3 style={{ color: '#ffaad1', fontSize: '24px', marginBottom: '20px' }}>
          Books List
        </h3>
        {booksLoading ? (
          <p>Loading books...</p>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
              gap: '20px',
            }}
          >
            {sortedBooks.map((book) => (
              <div key={book.id} style={styles.bookCard}>
                <img
                  src={
                    book.image_url
                      ? `http://localhost/Finalexam/MangaMori/backend/${book.image_url}`
                      : '/assets/images/placeholder.png'
                  }
                  alt={book.title}
                  style={{
                    width: '120px',
                    height: '180px',
                    objectFit: 'cover',
                    borderRadius: '8px',
                    marginBottom: '10px',
                  }}
                />
                <h4 style={{ color: '#ffaad1', fontSize: '18px' }}>{book.title}</h4>
                <p style={{ color: '#bbb', fontSize: '14px' }}>{book.author}</p>
                <button
                  onClick={() => handleDelete(book.id)}
                  style={styles.deleteButton}
                  onMouseOver={(e) =>
                    (e.target.style.backgroundColor = '#ff3b3b') &&
                    (e.target.style.color = '#fff')
                  }
                  onMouseOut={(e) =>
                    (e.target.style.background = 'transparent') &&
                    (e.target.style.color = '#ff3b3b')
                  }
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
