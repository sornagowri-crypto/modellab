import React, { useState, useEffect } from 'react';

const API = 'http://localhost:3000';

export default function App() {
  const [page, setPage] = useState('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [books, setBooks] = useState([]);
  const [id, setId] = useState('');
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [year, setYear] = useState('');

  const getBooks = async () => {
    const res = await fetch(API + '/books/get');
    const data = await res.json();
    setBooks(data);
  };

  useEffect(() => {
    if (page === 'dashboard') getBooks();
  }, [page]);

  const register = async () => {
    if (!username || !password) return alert('Fill all fields');
    const res = await fetch(API + '/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    alert(data.message);
    setPage('login');
  };

  const login = async () => {
    if (!username || !password) return alert('Fill all fields');
    const res = await fetch(API + '/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    data.success ? setPage('dashboard') : alert('Login failed');
  };

  const addBook = async () => {
    if (!title || !author || !year) return alert('Fill all fields');
    const res = await fetch(API + '/books/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, author, year: Number(year) })
    });
    const data = await res.json();
    alert(data.message); setTitle(''); setAuthor(''); setYear(''); getBooks();
  };

  const updateBook = async () => {
    if (!id || !title || !author || !year) return alert('Fill all fields');
    const res = await fetch(API + '/books/update/' + id, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, author, year: Number(year) })
    });
    const data = await res.json();
    alert(data.message); getBooks();
  };

  const deleteBook = async () => {
    if (!id) return alert('Enter ID');
    const res = await fetch(API + '/books/delete/' + id, { method: 'DELETE' });
    const data = await res.json();
    alert(data.message); setId(''); getBooks();
  };

  const box = { maxWidth: 700, margin: '20px auto', padding: 15, border: '1px solid #aaa' };
  const input = { display: 'block', width: '100%', margin: '6px 0', padding: 7 };

  if (page === 'login') return <div style={box}><h2>Login</h2><input style={input} placeholder='Username' value={username} onChange={(e)=>setUsername(e.target.value)} /><input style={input} type='password' placeholder='Password' value={password} onChange={(e)=>setPassword(e.target.value)} /><button onClick={login}>Login</button> <button onClick={()=>setPage('register')}>Register Page</button></div>;
  if (page === 'register') return <div style={box}><h2>Register</h2><input style={input} placeholder='Username' value={username} onChange={(e)=>setUsername(e.target.value)} /><input style={input} type='password' placeholder='Password' value={password} onChange={(e)=>setPassword(e.target.value)} /><button onClick={register}>Register</button> <button onClick={()=>setPage('login')}>Login Page</button></div>;

  return (
    <div style={box}>
      <h2>Dashboard</h2>
      <button onClick={() => setPage('login')}>Logout</button> <button onClick={getBooks}>Refresh</button>
      <h3>Book Form</h3>
      <input style={input} placeholder='Book ID (for update/delete)' value={id} onChange={(e)=>setId(e.target.value)} />
      <input style={input} placeholder='Title' value={title} onChange={(e)=>setTitle(e.target.value)} />
      <input style={input} placeholder='Author' value={author} onChange={(e)=>setAuthor(e.target.value)} />
      <input style={input} type='number' placeholder='Year' value={year} onChange={(e)=>setYear(e.target.value)} />
      <button onClick={addBook}>Add</button> <button onClick={updateBook}>Update</button> <button onClick={deleteBook}>Delete</button>
      <h3>Books List</h3>
      <ul>{books.map((b) => <li key={b._id}>{b._id} | {b.title} | {b.author} | {b.year}</li>)}</ul>
    </div>
  );
}
