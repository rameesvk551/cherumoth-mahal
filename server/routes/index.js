const express = require('express');
const authRouter = require('./auth.routes');
const memberRouter = require('./member.routes');
const donationRouter = require('./donation.routes');
const expenseRouter = require('./expense.routes');
const dashboardRouter = require('./dashboard.routes');

const router = express.Router();

router.use('/auth', authRouter);
router.use('/members', memberRouter);
router.use('/donations', donationRouter);
router.use('/expenses', expenseRouter);
router.use('/dashboard', dashboardRouter);

module.exports = router;
