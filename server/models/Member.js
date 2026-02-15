module.exports = (sequelize, DataTypes) => {
    const Member = sequelize.define('Member', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: true,
            },
        },
        phone: {
            type: DataTypes.STRING,
            allowNull: true,
            validate: {
                // Simple phone validation or consistent formatting
            },
        },
    }, {
        timestamps: true,
    });

    Member.associate = (models) => {
        Member.hasMany(models.Donation, {
            foreignKey: 'memberId',
            as: 'donations',
        });
    };

    return Member;
};
