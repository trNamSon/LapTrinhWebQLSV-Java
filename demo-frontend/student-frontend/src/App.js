import React, { useEffect, useState } from 'react';
import axios from 'axios';
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({ id: null, name: '', email: '' });
  const [message, setMessage] = useState({ type: '', text: '' });
  const API_URL = "http://localhost:8080/api/students";

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const result = await axios.get(API_URL);
      setStudents(result.data);
    } catch (error) {
      showMessage('error', 'Lỗi khi tải danh sách sinh viên');
    }
  };

  const showMessage = (type, text, duration = 3000) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: '', text: '' }), duration);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (formData.id) {
        // Update
        await axios.post(API_URL, formData);
        showMessage('success', 'Cập nhật sinh viên thành công!');
      } else {
        // Add
        await axios.post(API_URL, formData);
        showMessage('success', 'Thêm sinh viên thành công!');
      }
      setFormData({ id: null, name: '', email: '' });
      fetchStudents();
    } catch (error) {
      showMessage('error', 'Có lỗi xảy ra khi lưu sinh viên');
    }
  };

  const editStudent = (student) => {
    setFormData(student);
    showMessage('warning', `Đang chỉnh sửa sinh viên: ${student.name}`);
  };

  const deleteStudent = async (id) => {
    const studentName = students.find(s => s.id === id)?.name;
    if (window.confirm(`Xác nhận xóa sinh viên "${studentName}"?`)) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        showMessage('success', 'Xóa sinh viên thành công!');
        fetchStudents();
      } catch (error) {
        showMessage('error', 'Có lỗi xảy ra khi xóa sinh viên');
      }
    }
  };

  return (
    <div className="container mt-5">
      {/* Header */}
      <div className="main-header">
        <h2><i className="bi bi-people-fill"></i> QUẢN LÝ SINH VIÊN</h2>
      </div>

      {/* Thông báo */}
      {message.text && (
        <div className={`status-message status-${message.type}`}>
          <i className={`bi bi-${message.type === 'success' ? 'check-circle' : message.type === 'warning' ? 'exclamation-triangle' : 'x-circle'}`}></i>
          {message.text}
        </div>
      )}

      {/* Form thêm/sửa */}
      <div className="student-form">
        <div className="form-title">
          <i className={`bi bi-${formData.id ? 'pencil-square' : 'person-plus'}`}></i>
          {formData.id ? 'CẬP NHẬT SINH VIÊN' : 'THÊM SINH VIÊN MỚI'}
        </div>
        <form onSubmit={handleSubmit} className="row g-3">
          <div className="col-md-5">
            <input 
              type="text" 
              name="name" 
              className="form-control" 
              placeholder="Họ và tên sinh viên" 
              value={formData.name} 
              onChange={handleInputChange} 
              required 
            />
          </div>
          <div className="col-md-5">
            <input 
              type="email" 
              name="email" 
              className="form-control" 
              placeholder="Địa chỉ email" 
              value={formData.email} 
              onChange={handleInputChange} 
              required 
            />
          </div>
          <div className="col-md-2">
            <button 
              type="submit" 
              className={`btn w-100 btn-custom ${formData.id ? 'btn-warning' : 'btn-primary'}`}
            >
              <i className={`bi bi-${formData.id ? 'check-lg' : 'plus-lg'}`}></i>
              {formData.id ? 'Cập nhật' : 'Thêm mới'}
            </button>
          </div>
        </form>
      </div>

      {/* Bảng danh sách */}
      <div className="table-container">
        <div className="table-title">
          <i className="bi bi-list-ul"></i> DANH SÁCH SINH VIÊN
          <span className="ms-2 badge bg-primary rounded-pill">{students.length}</span>
        </div>
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>TÊN SINH VIÊN</th>
                <th>EMAIL</th>
                <th className="text-center">THAO TÁC</th>
              </tr>
            </thead>
            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center py-5 text-muted">
                    <i className="bi bi-people display-4 d-block mb-3"></i>
                    Chưa có sinh viên nào. Hãy thêm sinh viên mới!
                  </td>
                </tr>
              ) : (
                students.map((s) => (
                  <tr key={s.id}>
                    <td className="id-cell" data-label="ID">{s.id}</td>
                    <td className="fw-bold" data-label="Tên">{s.name}</td>
                    <td data-label="Email">{s.email}</td>
                    <td className="text-center actions-cell" data-label="Thao tác">
                      <button 
                        className="btn btn-outline-info btn-sm me-2 btn-custom" 
                        onClick={() => editStudent(s)}
                      >
                        <i className="bi bi-pencil"></i> Sửa
                      </button>
                      <button 
                        className="btn btn-outline-danger btn-sm btn-custom" 
                        onClick={() => deleteStudent(s.id)}
                      >
                        <i className="bi bi-trash"></i> Xóa
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer */}
      <div className="footer">
        <p>Hệ thống Quản lý Sinh viên © {new Date().getFullYear()}</p>
        <p className="text-muted small">Tổng số sinh viên: {students.length}</p>
      </div>
    </div>
  );
}

export default App;