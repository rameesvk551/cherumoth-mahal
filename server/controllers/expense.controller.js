const expenseService = require('../services/expense.service');

exports.createExpense = async (req, res, next) => {
    try {
        const expense = await expenseService.createExpense(req.body);
        res.status(201).json({
            status: 'success',
            data: { expense },
        });
    } catch (err) {
        next(err);
    }
};

exports.getAllExpenses = async (req, res, next) => {
    try {
        const expenses = await expenseService.getAllExpenses();
        res.status(200).json({
            status: 'success',
            results: expenses.length,
            data: { expenses },
        });
    } catch (err) {
        next(err);
    }
};

exports.getExpense = async (req, res, next) => {
    try {
        const expense = await expenseService.getExpenseById(req.params.id);
        res.status(200).json({
            status: 'success',
            data: { expense },
        });
    } catch (err) {
        next(err);
    }
};

exports.updateExpense = async (req, res, next) => {
    try {
        const expense = await expenseService.updateExpense(req.params.id, req.body);
        res.status(200).json({
            status: 'success',
            data: { expense },
        });
    } catch (err) {
        next(err);
    }
};

exports.deleteExpense = async (req, res, next) => {
    try {
        await expenseService.deleteExpense(req.params.id);
        res.status(204).json({
            status: 'success',
            data: null,
        });
    } catch (err) {
        next(err);
    }
};
