export default function UserTable({ users, onEdit, onDelete, loading }) {
  if (loading) return <div style={styles.center}>⏳ Yuklanmoqda...</div>;
  if (!users.length) return (
    <div style={styles.empty}>
      <div style={{ fontSize: 48, marginBottom: 12 }}>👤</div>
      <p style={{ color: '#888', margin: 0 }}>Foydalanuvchilar topilmadi</p>
    </div>
  );

  return (
    <div style={styles.wrapper}>
      <table style={styles.table}>
        <thead>
          <tr style={styles.thead}>
            <th style={styles.th}>#</th>
            <th style={styles.th}>Ism</th>
            <th style={styles.th}>Email</th>
            <th style={styles.th}>Rol</th>
            <th style={styles.th}>Holat</th>
            <th style={styles.th}>Sana</th>
            <th style={styles.th}>Amallar</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, idx) => (
            <tr key={user._id} style={{ ...styles.tr, ...(idx % 2 === 0 ? styles.trEven : {}) }}>
              <td style={styles.td}>
                <span style={styles.num}>{idx + 1}</span>
              </td>
              <td style={styles.td}>
                <div style={styles.avatar}>
                  <div style={{ ...styles.avatarCircle, background: avatarColor(user.name) }}>
                    {user.name[0].toUpperCase()}
                  </div>
                  <span style={{ fontWeight: 500, color: '#1a1a2e' }}>{user.name}</span>
                </div>
              </td>
              <td style={styles.td}>
                <span style={styles.email}>{user.email}</span>
              </td>
              <td style={styles.td}>
                <span style={{ ...styles.badge, ...(user.role === 'admin' ? styles.badgeAdmin : styles.badgeUser) }}>
                  {user.role === 'admin' ? '👑 Admin' : '👤 User'}
                </span>
              </td>
              <td style={styles.td}>
                <span style={{ ...styles.dot, background: user.isActive ? '#48bb78' : '#fc8181' }} />
                <span style={{ fontSize: 13, color: user.isActive ? '#276749' : '#c53030' }}>
                  {user.isActive ? 'Faol' : 'Nofaol'}
                </span>
              </td>
              <td style={styles.td}>
                <span style={styles.date}>{new Date(user.createdAt).toLocaleDateString('uz-UZ')}</span>
              </td>
              <td style={styles.td}>
                <div style={styles.btns}>
                  <button onClick={() => onEdit(user)} style={styles.editBtn} title="Tahrirlash">✏️</button>
                  <button onClick={() => onDelete(user._id, user.name)} style={styles.delBtn} title="O'chirish">🗑️</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const avatarColor = (name) => {
  const colors = ['#667eea','#f6ad55','#68d391','#fc8181','#76e4f7','#d6bcfa'];
  return colors[name.charCodeAt(0) % colors.length];
};

const styles = {
  wrapper: { overflowX: 'auto', borderRadius: 12, border: '1px solid #e2e8f0' },
  table: { width: '100%', borderCollapse: 'collapse', fontSize: 14 },
  thead: { background: '#f7f8fc' },
  th: { padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#555', fontSize: 12, textTransform: 'uppercase', letterSpacing: '.5px' },
  tr: { borderBottom: '1px solid #f0f0f5', transition: 'background .15s' },
  trEven: { background: '#fafbff' },
  td: { padding: '12px 16px', verticalAlign: 'middle' },
  num: { fontSize: 12, color: '#aaa', fontWeight: 500 },
  avatar: { display: 'flex', alignItems: 'center', gap: 10 },
  avatarCircle: { width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 14, flexShrink: 0 },
  email: { color: '#5a67d8', fontSize: 13 },
  badge: { padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600 },
  badgeAdmin: { background: '#ebf4ff', color: '#3182ce' },
  badgeUser: { background: '#f0fff4', color: '#276749' },
  dot: { width: 8, height: 8, borderRadius: '50%', display: 'inline-block', marginRight: 6 },
  date: { color: '#888', fontSize: 12 },
  btns: { display: 'flex', gap: 6 },
  editBtn: { padding: '5px 10px', borderRadius: 6, border: '1px solid #bee3f8', background: '#ebf8ff', cursor: 'pointer', fontSize: 14 },
  delBtn: { padding: '5px 10px', borderRadius: 6, border: '1px solid #fed7d7', background: '#fff5f5', cursor: 'pointer', fontSize: 14 },
  center: { padding: 40, textAlign: 'center', color: '#888' },
  empty: { padding: 60, textAlign: 'center' },
};
