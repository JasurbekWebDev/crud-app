const { body, validationResult } = require('express-validator');

// Validatsiya xatolarini tekshirish
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map((e) => ({
        field: e.path,
        message: e.msg,
      })),
    });
  }
  next();
};

// Ro'yhatdan o'tish validatsiyasi
const registerRules = [
  body('name')
    .trim()
    .notEmpty().withMessage('Ism bo\'sh bo\'lmasligi kerak')
    .isLength({ min: 2, max: 50 }).withMessage('Ism 2-50 belgi orasida bo\'lishi kerak'),

  body('email')
    .trim()
    .notEmpty().withMessage('Email bo\'sh bo\'lmasligi kerak')
    .isEmail().withMessage('Email formati noto\'g\'ri')
    .normalizeEmail(),

  body('password')
    .notEmpty().withMessage('Parol bo\'sh bo\'lmasligi kerak')
    .isLength({ min: 6 }).withMessage('Parol kamida 6 ta belgi bo\'lishi kerak')
    .matches(/\d/).withMessage('Parolda kamida bitta raqam bo\'lishi kerak'),
];

// Yangilash validatsiyasi (barcha maydonlar ixtiyoriy)
const updateRules = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 }).withMessage('Ism 2-50 belgi orasida bo\'lishi kerak'),

  body('email')
    .optional()
    .trim()
    .isEmail().withMessage('Email formati noto\'g\'ri')
    .normalizeEmail(),

  body('password')
    .optional()
    .isLength({ min: 6 }).withMessage('Parol kamida 6 ta belgi bo\'lishi kerak')
    .matches(/\d/).withMessage('Parolda kamida bitta raqam bo\'lishi kerak'),
];

module.exports = { validate, registerRules, updateRules };
