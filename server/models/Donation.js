module.exports = (sequelize, DataTypes) => {
    const Donation = sequelize.define('Donation', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        amount: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
            validate: {
                min: 0,
            },
        },
        date: {
            type: DataTypes.DATEONLY,
            defaultValue: DataTypes.NOW,
        },
        type: {
            type: DataTypes.STRING, // e.g., 'Juma Collection', 'Donation', 'Zakat'
            defaultValue: 'General',
        },
        notes: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        memberId: {
            type: DataTypes.INTEGER,
            allowNull: true, // Nullable for anonymous donations
        },
    }, {
        timestamps: true,
    });

    Donation.associate = (models) => {
        Donation.belongsTo(models.Member, {
            foreignKey: 'memberId',
            as: 'member',
        });
    };

    return Donation;
};
