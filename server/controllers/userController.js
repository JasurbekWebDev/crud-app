const User = require('../models/User');

// CREATE — POST /api/users
const createUser = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    // Email mavjudligini tekshirish
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: 'Bu email allaqachon ro\'yhatdan o\'tgan',
      });
    }

    const user = await User.create({ name, email, password, role });

    res.status(201).json({
      success: true,
      message: 'Foydalanuvchi muvaffaqiyatli yaratildi',
      data: user,
    });
  } catch (err) {
    next(err);
  }
};

// READ ALL — GET /api/users
const getUsers = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search = '', role } = req.query;

    const filter = {};
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }
    if (role) filter.role = role;

    const total = await User.countDocuments(filter);
    const users = await User.find(filter)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({
      success: true,
      data: users,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    next(err);
  }
};

// READ ONE — GET /api/users/:id
const getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Foydalanuvchi topilmadi',
      });
    }
    res.json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
};

// UPDATE — PUT /api/users/:id
const updateUser = async (req, res, next) => {
  try {
    const { name, email, password, role, isActive } = req.body;

    // Email o'zgarsa, boshqa foydalanuvchida yo'qligini tekshir
    if (email) {
      const existing = await User.findOne({
        email,
        _id: { $ne: req.params.id },
      });
      if (existing) {
        return res.status(400).json({
          success: false,
          message: 'Bu email boshqa foydalanuvchida mavjud',
        });
      }
    }

    const user = await User.findById(req.params.id).select('+password');
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Foydalanuvchi topilmadi',
      });
    }

    // Faqat kelgan maydonlarni yangilash
    if (name !== undefined) user.name = name;
    if (email !== undefined) user.email = email;
    if (password !== undefined) user.password = password; // pre-save hook hash qiladi
    if (role !== undefined) user.role = role;
    if (isActive !== undefined) user.isActive = isActive;

    await user.save();

    res.json({
      success: true,
      message: 'Foydalanuvchi muvaffaqiyatli yangilandi',
      data: user,
    });
  } catch (err) {
    next(err);
  }
};

// DELETE — DELETE /api/users/:id
const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Foydalanuvchi topilmadi',
      });
    }
    res.json({
      success: true,
      message: 'Foydalanuvchi muvaffaqiyatli o\'chirildi',
      data: { id: req.params.id },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { createUser, getUsers, getUserById, updateUser, deleteUser };
