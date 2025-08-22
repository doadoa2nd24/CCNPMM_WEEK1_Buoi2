import React, { useState } from 'react';

function AddUserForm({ onUserAdded }) {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:3000/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const result = await response.json();

      if (response.ok) {
        setMessage(`Người dùng đã được thêm: ${result.name}`);
        setFormData({ name: '', email: '', password: '' });
        onUserAdded();
      } else {
        setMessage(`Lỗi: ${result.message || 'Không thêm được'}`);
      }
    } catch (error) {
      setMessage(`Lỗi kết nối: ${error.message}`);
    }
  };

  return (
    <div style={{ marginBottom: '20px' }}>
      <h2>Thêm Người Dùng</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Tên:</label><br />
          <input type="text" name="name" value={formData.name} onChange={handleChange} required />
        </div>
        <div>
          <label>Email:</label><br />
          <input type="email" name="email" value={formData.email} onChange={handleChange} required />
        </div>
        <div>
          <label>Mật khẩu:</label><br />
          <input type="password" name="password" value={formData.password} onChange={handleChange} required />
        </div>
        <button type="submit">Thêm</button>
      </form>
      {message && <p style={{ color: message.includes('Lỗi') ? 'red' : 'green' }}>{message}</p>}
    </div>
  );
}

export default AddUserForm;
