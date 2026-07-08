// var {sequelize,Sequelize} = require("../db.config");
module.exports=(sequelize,Sequelize)=>
{
    //customer table name
    var packages=sequelize.define('package',{
        id:{type:Sequelize.INTEGER,autoIncrement:true,primaryKey:true},
        categoryId:{
            type:Sequelize.INTEGER,
            allowNull:false,
            references:{
                model:'categories',
                key: 'id'
            }
        },
        name:{type:Sequelize.STRING,allowNull:false}, //name email age column name
        kit:{type:Sequelize.STRING,allowNull:false},
        price:{type:Sequelize.INTEGER,allowNull:false},
        discount:{type:Sequelize.INTEGER,allowNull:false},
        photo:{type:Sequelize.STRING,allowNull:false},
    })
    return packages;
}