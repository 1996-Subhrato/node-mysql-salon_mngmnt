module.exports = (sequelize, Sequelize) => {
    var order_detail = sequelize.define('order_detail', {
        id: {type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true},
        orderId: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
                model: 'orders',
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
        price: {
            type: Sequelize.INTEGER,
            allowNull: false
        },
        discount: {
            type: Sequelize.INTEGER,
            allowNull: false
        }
    })
    return order_detail;
}