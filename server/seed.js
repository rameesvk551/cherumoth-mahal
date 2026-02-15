const { sequelize, User } = require('./models');
const bcrypt = require('bcryptjs');

const seedMetadata = async () => {
    try {
        await sequelize.authenticate();
        console.log('Database connected.');

        // Sync to ensure table exists
        await sequelize.sync();

        const adminExists = await User.findOne({ where: { username: 'admin' } });

        if (!adminExists) {
            const hashedPassword = await bcrypt.hash('admin123', 12);
            await User.create({
                username: 'admin',
                password: hashedPassword,
                role: 'ADMIN'
            });
            console.log('Admin user created successfully.');
            console.log('Username: admin');
            console.log('Password: admin123');
        } else {
            console.log('Admin user already exists.');
        } // End of if-else

        process.exit(0);
    } catch (error) {
        console.error('Seeding failed:', error);
        process.exit(1);
    }
};

seedMetadata();
