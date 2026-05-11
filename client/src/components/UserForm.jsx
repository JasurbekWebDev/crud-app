import { useState, useEffect } from 'react';

const initialState = { name: '', email: '', password: '', role: 'user' };

export default function UserForm({ editUser, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const isEdit = Boolean(editUser);

  useEffect(() => {
    if (editUser) {
      setForm({
        name: editUser.name || '',
        email: editUser.email || '',
        password: '',
        role: editUser.role || 'user',
      });
    } else {
      setForm(initialState);
    }
    setErrors({});
  }, [editUser]);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Ism kiritish majburiy';
    else if (form.name.length < 2) e.name = 'Ism kamida 2 ta belgi';
    if (!form.email.trim()) e.email = 'Email kiritish majburiy';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Email formati noto\'g\'ri';
    if (!isEdit && !form.password) e.password = 'Parol kiritish majburiy';
    if (form.password && form.password.length < 6) e.password = 'Parol kamida 6 ta belgi';
    if (form.password && !/\d/.test(form.password)) e.password = 'Parolda kamida 1 ta raqam bo\'lishi kerak';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    const data = { ...form };
    if (isEdit && !data.password) delete data.password;
    onSubmit(data);
  };

  const inp = (name, label, type = 'text', placeholder = '') => (
    <div style={styles.field}>
      <label style={styles.label}>{label}</label>
      <input
        name={name}
        type={type}
        value={form[name]}
        onChange={handleChange}
        placeholder={placeholder}
        style={{ ...styles.input, ...(errors[name] ? styles.inputError : {}) }}
        autoComplete={type === 'password' ? 'new-password' : 'off'}
      />
      {errors[name] && <span style={styles.errMsg}>{errors[name]}</span>}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} style={styles.form} noValidate>
      <h2 style={styles.title}>{isEdit ? '✏️ Foydalanuvchini tahrirlash' : '➕ Yangi foydalanuvchi'}</h2>
      {inp('name', 'Ism', 'text', 'Jasur Karimov')}
      {inp('email', 'Email', 'email', 'jasur@gmail.com')}
      <div style={styles.field}>
        <label style={styles.label}>{isEdit ? 'Yangi parol (ixtiyoriy)' : 'Parol'}</label>
        <input
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          placeholder={isEdit ? 'O\'zgartirmasangiz bo\'sh qoldiring' : 'Kamida 6 ta belgi va 1 raqam'}
          style={{ ...styles.input, ...(errors.password ? styles.inputError : {}) }}
          autoComplete="new-password"
        />
        {errors.password && <span style={styles.errMsg}>{errors.password}</span>}
      </div>
      <div style={styles.field}>
        <label style={styles.label}>Rol</label>
        <select name="role" value={form.role} onChange={handleChange} style={styles.select}>
          <option value="user">Foydalanuvchi</option>
          <option value="admin">Admin</option>
        </select>
      </div>
      <div style={styles.actions}>
        <button type="button" onClick={onCancel} style={styles.cancelBtn} disabled={loading}>Bekor qilish</button>
        <button type="submit" style={styles.submitBtn} disabled={loading}>
          {loading ? '⏳ Saqlanmoqda...' : isEdit ? '💾 Saqlash' : '✅ Yaratish'}
        </button>
      </div>
    </form>
  );
}

const styles = {
  form: { display: 'flex', flexDirection: 'column', gap: 0 },
  title: { margin: '0 0 24px', fontSize: 18, fontWeight: 600, color: '#1a1a2e' },
  field: { marginBottom: 16, display: 'flex', flexDirection: 'column', gap: 6 },
  label: { fontSize: 13, fontWeight: 500, color: '#555' },
  input: {
    padding: '10px 14px', borderRadius: 8, border: '1.5px solid #e2e8f0',
    fontSize: 14, outline: 'none', transition: 'border-color .2s',
    background: '#fafafa',
  },
  inputError: { borderColor: '#e53e3e', background: '#fff5f5' },
  select: {
    padding: '10px 14px', borderRadius: 8, border: '1.5px solid #e2e8f0',
    fontSize: 14, background: '#fafafa', cursor: 'pointer',
  },
  errMsg: { fontSize: 12, color: '#e53e3e' },
  actions: { display: 'flex', gap: 10, marginTop: 8, justifyContent: 'flex-end' },
  cancelBtn: {
    padding: '10px 20px', borderRadius: 8, border: '1.5px solid #e2e8f0',
    background: '#fff', cursor: 'pointer', fontSize: 14, color: '#666',
  },
  submitBtn: {
    padding: '10px 24px', borderRadius: 8, border: 'none',
    background: 'linear-gradient(135deg,#667eea,#764ba2)',
    color: '#fff', cursor: 'pointer', fontSize: 14, fontWeight: 600,
  },
};
