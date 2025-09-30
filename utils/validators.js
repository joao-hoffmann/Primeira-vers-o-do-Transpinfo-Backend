const { body, validationResult } = require('express-validator');

const registerValidator = [
  body('name').isLength({ min: 2 }),
  body('email').isEmail(),
  body('password').isLength({ min: 6 })
];

const loginValidator = [
  body('email').isEmail(),
  body('password').exists()
];

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

module.exports = { registerValidator, loginValidator, validate };
