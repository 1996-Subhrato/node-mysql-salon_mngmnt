var Sequelize = require("sequelize");
var dbName = 'salon_website'; //database name
var dbUser = 'root';
var dbPassword = '';

var sequelize = new Sequelize(dbName, dbUser, dbPassword, {
    host: 'localhost',
    port: 3306,
    dialect: 'mysql',
});


var db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

/* MODELS */

db.admin=require('./models/admin')(sequelize,Sequelize);
db.category=require('./models/category')(sequelize,Sequelize);
db.user=require('./models/user')(sequelize,Sequelize);
// package
db.package=require('./models/packages')(sequelize,Sequelize);
db.category.hasMany(db.package,{foreignKey:'categoryId'});
db.package.belongsTo(db.category);
db.cart = require('./models/cart')(sequelize, Sequelize);

//association with user table
db.user.hasMany(db.cart, {foreignKey: 'userId'});
db.cart.belongsTo(db.user);

//association with product table
db.package.hasMany(db.cart, {foreignKey: 'packageId'});
db.cart.belongsTo(db.package);


//order table
db.order=require('./models/order')(sequelize,Sequelize);
//association with user table
db.user.hasMany(db.order, {foreignKey: 'userId'});
db.order.belongsTo(db.user);

//order details
db.order_details=require('./models/order_details')(sequelize,Sequelize);
//Association with order model
db.order.hasMany(db.order_details, {foreignKey: 'orderId'});
db.order_details.belongsTo(db.order);
//association with product model
db.package.hasMany(db.order_details, {foreignKey: 'packageId'});
db.order_details.belongsTo(db.package);


db.review=require('./models/review')(sequelize,Sequelize);

db.user.hasMany(db.review, {foreignKey: 'userId'});
db.review.belongsTo(db.user);
db.package.hasMany(db.review,{foreignKey:'packageId'});
db.review.belongsTo(db.package);
/*
db.student = require('./models/Student')(sequelize, Sequelize);
db.course = require('./models/Course')(sequelize, Sequelize);
db.student_course = require('./models/StudentCourse')(sequelize, Sequelize);
db.user = require('./models/User')(sequelize, Sequelize);
db.user_contact = require('./models/UserContacts')(sequelize, Sequelize);

// user association
db.user.hasMany(db.user_contact, {foreignKey: 'userId'});
db.user_contact.belongsTo(db.user);

// student association
db.student.hasMany(db.student_course, {foreignKey: 'studentId'});
db.student_course.belongsTo(db.student);

// course association
db.course.hasMany(db.student_course, {foreignKey: 'courseId'});
db.student_course.belongsTo(db.course);
*/
module.exports = db;