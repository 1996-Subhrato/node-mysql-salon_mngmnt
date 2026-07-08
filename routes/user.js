var express = require('express');
var userrouter = express.Router();
var cookieParser = require('cookie-parser');
userrouter.use(cookieParser());
//json get krne ke liye
userrouter.use(express.urlencoded({extended: true}));
userrouter.use(express.json());
var jwt = require('jsonwebtoken');
var secret_key = 'abcd#$%@12345678';
var userController = require('../controllers/userController');
const indexcontroller = require("../controllers/indexController");
const adminController = require("../controllers/adminController");

function AuthorizeUser(req, res, next) {
    // console.log(req.cookies.UserToken);
    var token = req.cookies.UserToken;
    if (!token) //agar token nahi hai toh seedha login page pe lae jao
    {
        //console.log("NO TOKEN");
        res.redirect('/user/login');
    } else {
        try //token manually change hua hai yaa nahi verify krna hai
        {
            req.user = jwt.verify(token, secret_key); //data nikalo payload wala
            next();
        } catch (e) {
            res.redirect('/user/login');
        }
    }
}

//json value k liye middleware
function AuthorizeUser_HTTP(req, res, next) {
    // console.log(req.cookies.UserToken);
    var token = req.cookies.UserToken;

    if (!token) //agar token nahi hai toh seedha login page pe lae jao
    {
        res.json({error: true, message: 'Login Required'});
    } else {
        try //token manually change hua hai yaa nahi verify krna hai
        {
            req.user = jwt.verify(token, secret_key); //data nikalo payload wala
            next();
        } catch (e) {
            res.json({error: true, message: 'Unautherized Access'});
        }
    }
}

userrouter.get('/signup',userController.renderSignUpPage);
userrouter.get('/login',userController.renderLoginPage);
userrouter.post('/register', userController.registerUser);
userrouter.post('/login', userController.loginUser);

//render dashboard
userrouter.get('/dashboard', AuthorizeUser, userController.renderDashBoard);
//logout
userrouter.get('/logout', AuthorizeUser_HTTP, userController.logoutUser);
//render profile page
userrouter.get('/profile', AuthorizeUser_HTTP, userController.renderProfile);
//show profile
userrouter.get('/showProfile', AuthorizeUser_HTTP, userController.showProfile);
//update profile
userrouter.put('/updateProfile/:id', AuthorizeUser_HTTP, userController.updateProfile);
userrouter.put('/update_profile/:id', AuthorizeUser_HTTP, userController.updateProfile2);
//render change password
userrouter.get('/changePassword', AuthorizeUser_HTTP, userController.changePassword);
//fetch passsword
userrouter.put('/changePassword', AuthorizeUser_HTTP, userController.updatePassword);
//token
userrouter.get('/token',userController.checkToken);

//cart
userrouter.post('/addtocart',AuthorizeUser_HTTP, userController.AddToCart);
userrouter.get('/viewcart',AuthorizeUser, userController.renderViewCart);
userrouter.get('/readcartdata', AuthorizeUser_HTTP, userController.readCartData);
userrouter.delete('/delete_cart_item/:packageId', AuthorizeUser_HTTP, userController.deleteCartItem);

//checkout
userrouter.get('/checkout',AuthorizeUser_HTTP,userController.renderCheckout);
userrouter.post('/order',AuthorizeUser_HTTP,userController.placeOrder);
//view order
userrouter.get('/vieworder',AuthorizeUser_HTTP,userController.renderViewOrder);
userrouter.get('/viewOrders',AuthorizeUser_HTTP,userController.fetchOrders);
userrouter.post('/order_details',AuthorizeUser_HTTP,userController.addOrderDetails)
userrouter.delete('/emptycart',AuthorizeUser_HTTP,userController.emptyCart);
userrouter.get('/thankyou',AuthorizeUser_HTTP,userController.thankyou);
userrouter.get('/viewAppointment',AuthorizeUser_HTTP,userController.RenderViewAppointmentPage);
userrouter.get('/fetchOrderDetail/:id',AuthorizeUser_HTTP,userController.fetchOrderDetail);
//render reviewPage
userrouter.get('/review/:id',AuthorizeUser_HTTP,userController.renderReviewPage);
//add review
userrouter.post('/addreview',AuthorizeUser_HTTP,userController.addReview);

//view single product

module.exports = userrouter;