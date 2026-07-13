const { body, validationResult } = require('express-validator');

// Generic helper to format and send validation errors
const validateResults = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ 
            success: false,
            message: errors.array()[0].msg, // Return first error message for simplicity and compatibility
            errors: errors.array() 
        });
    }
    next();
};

// 1. Auth Validation Rules
const registerValidator = [
    body('username')
        .trim()
        .isLength({ min: 3 }).withMessage('Username must be at least 3 characters long.')
        .isAlphanumeric().withMessage('Username must contain only letters and numbers.'),
    body('email')
        .trim()
        .isEmail().withMessage('Please enter a valid email address.')
        .normalizeEmail(),
    body('password')
        .isLength({ min: 8 }).withMessage('Password must be at least 8 characters long.')
        .matches(/^(?=.*[A-Za-z])(?=.*\d)/).withMessage('Password must contain at least one letter and one number.'),
    validateResults
];

const loginValidator = [
    body('email')
        .trim()
        .isEmail().withMessage('Please enter a valid email address.')
        .normalizeEmail(),
    body('password')
        .notEmpty().withMessage('Password cannot be empty.'),
    validateResults
];

// 2. Novel Validation Rules
const novelValidator = [
    body('title')
        .trim()
        .notEmpty().withMessage('Title is required.')
        .escape(),
    body('description')
        .trim()
        .notEmpty().withMessage('Description is required.')
        .escape(),
    body('genre')
        .trim()
        .notEmpty().withMessage('Genre is required.')
        .escape(),
    body('language')
        .optional()
        .trim()
        .escape(),
    body('status')
        .optional()
        .isIn(['Ongoing', 'Completed', 'Hiatus', 'Draft']).withMessage('Invalid novel status.'),
    body('hashtags')
        .optional()
        .trim()
        .escape(),
    validateResults
];

// 3. Chapter Validation Rules
const chapterValidator = [
    body('novel_id')
        .isInt({ min: 1 }).withMessage('Valid Novel ID is required.'),
    body('chapter_number')
        .isInt({ min: 1 }).withMessage('Chapter number must be a positive integer.'),
    body('title')
        .trim()
        .notEmpty().withMessage('Chapter title is required.')
        .escape(),
    body('content')
        .trim()
        .notEmpty().withMessage('Chapter content is required.'), // Keep content unescaped to preserve writing, but clean XSS on output if necessary or run a light check.
    validateResults
];

module.exports = {
    registerValidator,
    loginValidator,
    novelValidator,
    chapterValidator
};
