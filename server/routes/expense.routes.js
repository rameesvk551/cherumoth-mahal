const express = require('express');
const expenseController = require('../controllers/expense.controller');
const authMiddleware = require('../middlewares/auth.middleware');

const router = express.Router();

router.use(authMiddleware.protect);

router
    .route('/')
    .get(expenseController.getAllExpenses)
    .post(authMiddleware.restrictTo('ADMIN'), expenseController.createExpense);

router
    .route('/:id')
    .get(expenseController.getExpense)
    .patch(authMiddleware.restrictTo('ADMIN'), expenseController.updateExpense)
    .delete(authMiddleware.restrictTo('ADMIN'), expenseController.deleteExpense);

module.exports = router;
