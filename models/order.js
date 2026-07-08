module.exports = (sequelize, Sequelize) => {
    var order = sequelize.define('order', {
        id: {type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true},
        userId: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
                model: 'users',
                key: 'id'
            }
        },
        first_name: {type:Sequelize.STRING,allowNull: false},
        last_name:{type:Sequelize.STRING,allowNull: false},
        email:{type:Sequelize.STRING,allowNull:false},
        mobile:{type:Sequelize.STRING,allowNull:false},
        payment_mode:{type:Sequelize.STRING,allowNull:false},
        total_amount:{type:Sequelize.INTEGER,allowNull:false},
        transaction_id:{type:Sequelize.STRING,allowNull:false},
        date_time:{type:Sequelize.STRING,allowNull:false},
        status:{type:Sequelize.STRING,defaultValue:'Pending'},
        payment_status:{type:Sequelize.STRING,defaultValue:'Paid'}
    })
    return order;
}