module.exports = (sequelize, Sequelize) => {
    var carts = sequelize.define('cart', {
        id: {type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true},
        userId: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
                model: 'users',
                key: 'id'
            }
        },
        packageId: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
                model: 'packages',
                key: 'id'
            }
        },

    })
    return carts;
}