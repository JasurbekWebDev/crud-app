const express = require('express');
const router = express.Router();
const { createUser, getUsers, getUserById, updateUser, deleteUser } = require('../controllers/userController');
const { validate, registerRules, updateRules } = require('../middleware/validator');

// POST   /api/users        — Yangi foydalanuvchi yaratish
router.post('/', registerRules, validate, createUser);

// GET    /api/users        — Barcha foydalanuvchilar (pagination + search)
router.get('/', getUsers);

// GET    /api/users/:id    — Bitta foydalanuvchi
router.get('/:id', getUserById);

// PUT    /api/users/:id    — Foydalanuvchini yangilash
router.put('/:id', updateRules, validate, updateUser);

// DELETE /api/users/:id    — Foydalanuvchini o'chirish
router.delete('/:id', deleteUser);

module.exports = router;
