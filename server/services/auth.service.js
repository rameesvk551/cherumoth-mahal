const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userRepository = require('../repositories/user.repository');
const AppError = require('../utils/appError');

class AuthService {
    async register(username, password, role) {
        const existingUser = await userRepository.findByUsername(username);
        if (existingUser) {
            throw new AppError('Username already exists', 400);
        }

        const hashedPassword = await bcrypt.hash(password, 12);
        const user = await userRepository.create({
            username,
            password: hashedPassword,
            role,
        });

        return this.generateToken(user);
    }

    async login(username, password) {
        const user = await userRepository.findByUsername(username);
        if (!user || !(await bcrypt.compare(password, user.password))) {
            throw new AppError('Incorrect username or password', 401);
        }

        return this.generateToken(user);
    }

    generateToken(user) {
        const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRES_IN,
        });
        return { user, token };
    }
}

module.exports = new AuthService();
