# ⚡ CRUD Ro'yhatdan O'tish Tizimi

ReactJS · Express.js · MongoDB — To'liq full-stack loyiha

---

## 📁 Loyiha Strukturasi

```
crud-app/
├── server/                     ← Backend (Node.js + Express)
│   ├── controllers/
│   │   └── userController.js   ← CRUD logika (create, getAll, getById, update, delete)
│   ├── middleware/
│   │   ├── validator.js        ← express-validator qoidalari
│   │   └── errorHandler.js     ← Global xato ushlash
│   ├── models/
│   │   └── User.js             ← Mongoose schema (bcrypt hash bilan)
│   ├── routes/
│   │   └── users.js            ← RESTful route-lar
│   ├── .env                    ← Muhit o'zgaruvchilari
│   └── index.js                ← Express server + MongoDB ulanish
│
└── client/                     ← Frontend (ReactJS)
    └── src/
        ├── api/
        │   └── users.js        ← Axios HTTP so'rovlar
        ├── components/
        │   ├── UserForm.jsx     ← Yaratish/tahrirlash formasi
        │   └── UserTable.jsx    ← Foydalanuvchilar jadvali
        └── App.jsx             ← Asosiy komponent (state, modal, toast)
```

---

## 🚀 Ishga Tushirish

### Talablar
- Node.js v18+
- MongoDB (local yoki Atlas)

### 1. MongoDB-ni ishga tushiring
```bash
# Local MongoDB
mongod --dbpath /data/db

# Yoki MongoDB Atlas URL-ni .env ga kiriting
```

### 2. Backend
```bash
cd server
npm install
npm run dev    # nodemon bilan (http://localhost:5000)
```

### 3. Frontend (yangi terminal)
```bash
cd client
npm install
npm start      # http://localhost:3000
```

---

## 🌐 API Endpointlar

| Method | URL              | Vazifasi                        |
|--------|------------------|---------------------------------|
| POST   | /api/users       | Yangi foydalanuvchi yaratish    |
| GET    | /api/users       | Barchasini olish (search/page)  |
| GET    | /api/users/:id   | Bittasini ID bo'yicha olish     |
| PUT    | /api/users/:id   | Yangilash                       |
| DELETE | /api/users/:id   | O'chirish                       |
| GET    | /api/health      | Server holati                   |

### Query parametrlar (GET /api/users)
```
?page=1&limit=8&search=jasur&role=admin
```

### So'rov namunasi
```bash
# Yaratish
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Jasur","email":"jasur@gmail.com","password":"secret123"}'

# Barchasini olish
curl http://localhost:5000/api/users

# Yangilash
curl -X PUT http://localhost:5000/api/users/ID \
  -H "Content-Type: application/json" \
  -d '{"name":"Jasur Karimov"}'

# O'chirish
curl -X DELETE http://localhost:5000/api/users/ID
```

---

## ✅ Asosiy Xususiyatlar

- **CRUD** — Yaratish, O'qish, Yangilash, O'chirish
- **Parol xavfsizligi** — bcrypt bilan hash (10 salt rounds)
- **Validatsiya** — Frontend (JS) + Backend (express-validator)
- **Xato boshqaruvi** — Global error handler middleware
- **Qidirish** — Ism yoki email bo'yicha regex qidirish
- **Pagination** — Sahifali ko'rsatish
- **Toast xabarlari** — Muvaffaqiyat/xato bildirishi
- **Tasdiqlash modali** — O'chirishdan oldin tasdiq

---

## 🔧 .env fayli (server/)

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/crud_users
NODE_ENV=development
```

---

## 📚 Texnologiyalar

| Qatlam    | Texnologiya       | Maqsad                        |
|-----------|-------------------|-------------------------------|
| Frontend  | React 18          | UI komponentlar               |
| Frontend  | Axios             | HTTP so'rovlar                |
| Backend   | Express 4         | RESTful API server            |
| Backend   | express-validator | Input validatsiya             |
| Backend   | bcryptjs          | Parol hash qilish             |
| Database  | MongoDB           | NoSQL hujjat bazasi           |
| Database  | Mongoose          | ODM (schema, validation)      |
