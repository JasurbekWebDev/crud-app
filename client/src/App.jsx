import { useState, useEffect, useCallback } from 'react';
import { userAPI } from './api/users';
import UserForm from './components/UserForm';
import UserTable from './components/UserTable';

export default function App() {
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, page: 1, pages: 1 });
  const [search, setSearch] = useState('');
  const [editUser, setEditUser] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const fetchUsers = useCallback(async (page = 1) => {
    setLoading(true);
    try {
      const res = await userAPI.getAll({ page, limit: 8, search });
      setUsers(res.data.data);
      setPagination(res.data.pagination);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    const timer = setTimeout(() => fetchUsers(1), 300);
    return () => clearTimeout(timer);
  }, [fetchUsers]);

  const handleSubmit = async (data) => {
    setFormLoading(true);
    try {
      if (editUser) {
        await userAPI.update(editUser._id, data);
        showToast('Foydalanuvchi yangilandi ✅');
      } else {
        await userAPI.create(data);
        showToast('Yangi foydalanuvchi yaratildi 🎉');
      }
      setShowForm(false);
      setEditUser(null);
      fetchUsers(1);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setFormLoading(false);
    }
  };

  const handleEdit = (user) => {
    setEditUser(user);
    setShowForm(true);
  };

  const handleDeleteConfirm = (id, name) => {
    setConfirmDelete({ id, name });
  };

  const handleDelete = async () => {
    if (!confirmDelete) return;
    try {
      await userAPI.delete(confirmDelete.id);
      showToast(`${confirmDelete.name} o'chirildi 🗑️`);
      setConfirmDelete(null);
      fetchUsers(pagination.page);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditUser(null);
  };

  return (
    <div style={styles.root}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <div>
            <h1 style={styles.logo}>⚡ UserCRUD</h1>
            <p style={styles.subtitle}>ReactJS · Express · MongoDB</p>
          </div>
          <button onClick={() => { setEditUser(null); setShowForm(true); }} style={styles.addBtn}>
            + Yangi foydalanuvchi
          </button>
        </div>
      </header>

      <main style={styles.main}>
        {/* Stats */}
        <div style={styles.stats}>
          <div style={styles.stat}>
            <span style={styles.statNum}>{pagination.total}</span>
            <span style={styles.statLabel}>Jami</span>
          </div>
          <div style={styles.stat}>
            <span style={styles.statNum}>{users.filter(u => u.isActive).length}</span>
            <span style={styles.statLabel}>Faol</span>
          </div>
          <div style={styles.stat}>
            <span style={styles.statNum}>{users.filter(u => u.role === 'admin').length}</span>
            <span style={styles.statLabel}>Admin</span>
          </div>
          <div style={styles.stat}>
            <span style={styles.statNum}>{pagination.pages}</span>
            <span style={styles.statLabel}>Sahifalar</span>
          </div>
        </div>

        {/* Search */}
        <div style={styles.searchBar}>
          <span style={styles.searchIcon}>🔍</span>
          <input
            type="text"
            placeholder="Ism yoki email bo'yicha qidiring..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={styles.searchInput}
          />
          {search && (
            <button onClick={() => setSearch('')} style={styles.clearBtn}>✕</button>
          )}
        </div>

        {/* Table */}
        <UserTable
          users={users}
          onEdit={handleEdit}
          onDelete={handleDeleteConfirm}
          loading={loading}
        />

        {/* Pagination */}
        {pagination.pages > 1 && (
          <div style={styles.pagination}>
            {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => fetchUsers(p)}
                style={{ ...styles.pageBtn, ...(p === pagination.page ? styles.pageBtnActive : {}) }}
              >
                {p}
              </button>
            ))}
          </div>
        )}
      </main>

      {/* Modal — Form */}
      {showForm && (
        <div style={styles.overlay} onClick={(e) => e.target === e.currentTarget && handleCancel()}>
          <div style={styles.modal}>
            <UserForm
              editUser={editUser}
              onSubmit={handleSubmit}
              onCancel={handleCancel}
              loading={formLoading}
            />
          </div>
        </div>
      )}

      {/* Modal — Delete confirm */}
      {confirmDelete && (
        <div style={styles.overlay} onClick={(e) => e.target === e.currentTarget && setConfirmDelete(null)}>
          <div style={{ ...styles.modal, maxWidth: 400, textAlign: 'center' }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>⚠️</div>
            <h3 style={{ margin: '0 0 8px', color: '#1a1a2e' }}>O'chirishni tasdiqlang</h3>
            <p style={{ color: '#666', marginBottom: 24 }}>
              <strong>{confirmDelete.name}</strong> ni o'chirmoqchimisiz? Bu amalni qaytarib bo'lmaydi.
            </p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
              <button onClick={() => setConfirmDelete(null)} style={styles.cancelBtn}>Bekor qilish</button>
              <button onClick={handleDelete} style={styles.deleteBtn}>Ha, o'chirish</button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div style={{ ...styles.toast, ...(toast.type === 'error' ? styles.toastError : styles.toastSuccess) }}>
          {toast.message}
        </div>
      )}
    </div>
  );
}

const styles = {
  root: { minHeight: '100vh', background: '#f0f2f8', fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif' },
  header: { background: 'linear-gradient(135deg,#667eea 0%,#764ba2 100%)', padding: '20px 0', boxShadow: '0 4px 20px rgba(102,126,234,.4)' },
  headerInner: { maxWidth: 1100, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  logo: { margin: 0, color: '#fff', fontSize: 24, fontWeight: 700 },
  subtitle: { margin: '4px 0 0', color: 'rgba(255,255,255,.7)', fontSize: 13 },
  addBtn: { padding: '10px 22px', borderRadius: 10, border: 'none', background: '#fff', color: '#667eea', fontWeight: 700, cursor: 'pointer', fontSize: 14, boxShadow: '0 2px 8px rgba(0,0,0,.15)' },
  main: { maxWidth: 1100, margin: '0 auto', padding: '28px 24px' },
  stats: { display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 24 },
  stat: { background: '#fff', borderRadius: 12, padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 4, boxShadow: '0 2px 8px rgba(0,0,0,.06)' },
  statNum: { fontSize: 28, fontWeight: 700, color: '#667eea' },
  statLabel: { fontSize: 12, color: '#888', textTransform: 'uppercase', letterSpacing: '.5px' },
  searchBar: { display: 'flex', alignItems: 'center', background: '#fff', borderRadius: 12, border: '1.5px solid #e2e8f0', padding: '4px 16px', marginBottom: 20, boxShadow: '0 2px 8px rgba(0,0,0,.05)' },
  searchIcon: { fontSize: 16, marginRight: 10 },
  searchInput: { flex: 1, border: 'none', outline: 'none', fontSize: 15, padding: '10px 0', background: 'transparent', color: '#333' },
  clearBtn: { background: 'none', border: 'none', cursor: 'pointer', fontSize: 16, color: '#aaa', padding: '4px 8px' },
  pagination: { display: 'flex', gap: 8, justifyContent: 'center', marginTop: 24 },
  pageBtn: { width: 36, height: 36, borderRadius: 8, border: '1.5px solid #e2e8f0', background: '#fff', cursor: 'pointer', fontSize: 14, color: '#555' },
  pageBtnActive: { background: 'linear-gradient(135deg,#667eea,#764ba2)', color: '#fff', border: 'none', fontWeight: 600 },
  overlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 20 },
  modal: { background: '#fff', borderRadius: 16, padding: 32, width: '100%', maxWidth: 480, boxShadow: '0 20px 60px rgba(0,0,0,.3)', animation: 'none' },
  cancelBtn: { padding: '10px 20px', borderRadius: 8, border: '1.5px solid #e2e8f0', background: '#fff', cursor: 'pointer', fontSize: 14 },
  deleteBtn: { padding: '10px 24px', borderRadius: 8, border: 'none', background: 'linear-gradient(135deg,#fc8181,#e53e3e)', color: '#fff', cursor: 'pointer', fontSize: 14, fontWeight: 600 },
  toast: { position: 'fixed', bottom: 24, right: 24, padding: '14px 22px', borderRadius: 12, fontSize: 14, fontWeight: 500, boxShadow: '0 8px 24px rgba(0,0,0,.2)', zIndex: 2000, animation: 'slideIn .3s ease' },
  toastSuccess: { background: '#f0fff4', color: '#276749', border: '1px solid #9ae6b4' },
  toastError: { background: '#fff5f5', color: '#c53030', border: '1px solid #fc8181' },
};
