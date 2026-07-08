var express = require('express');
var adminRouter = express.Router();

var jwt=require('jsonwebtoken');
var secret_key='abcd#$%@12345678';

//json get krne ke liye
adminRouter.use(express.urlencoded({extended:true}));
adminRouter.use(express.json());

var cookieParser=require('cookie-parser');
adminRouter.use(cookieParser());

var connection=require("../connection");
var adminController = require("../controllers/adminController");
const indexcontroller = require("../controllers/indexController");

function AuthorizeAdmin(req,res,next)
{

    //console.log(req.cookies);
    var token=req.cookies.AdminToken;
    if(!token) //agar token nahi hai toh seedha login page pe lae jao
    {
        res.redirect('/login');
    }
    else {
        try //token manually change hua hai yaa nahi verify krna hai
        {
            req.admin=jwt.verify(token,secret_key); //data nikalo payload wala
            next();
        }
        catch(e)
        {
            res.redirect('/login');
        }
    }
}
//json value k liye middleware
function AuthorizeAdmin_HTTP(req,res,next)
{
        //console.log(req.cookies);
    var token=req.cookies.AdminToken;
    if(!token) //agar token nahi hai toh seedha login page pe lae jao
    {
        res.json({error:true,message:'Unautherized Access'});
    }
    else {
        try //token manually change hua hai yaa nahi verify krna hai
        {
            req.admin=jwt.verify(token,secret_key); //data nikalo payload wala
            next();
        }
        catch(e)
        {
            res.json({error:true,message:'Unautherized Access'});
        }
    }
}
//create new Admin
// adminRouter.get('/signup',adminController.renderAdminPage);
// adminRouter.post('/signup',adminController.createNewAdmin);

//login admin
adminRouter.get('/login',adminController.loginPage);
adminRouter.post('/login',adminController.loginAdmin);

//render dashboard
adminRouter.get('/dashboard',AuthorizeAdmin,adminController.renderDashboard);

//category
adminRouter.get('/manageCategory',AuthorizeAdmin_HTTP,adminController.renderManageCategory);
adminRouter.post('/add_category',AuthorizeAdmin_HTTP,adminController.addCategory);
adminRouter.get('/viewcategory',AuthorizeAdmin_HTTP,adminController.viewCategory);
adminRouter.delete('/delete_category/:id',AuthorizeAdmin_HTTP,adminController.deleteCategory);
adminRouter.put('/update_category/:id',adminController.updateCategory);
//change password
adminRouter.get('/changePassword',AuthorizeAdmin_HTTP,adminController.changePassword);
//fetch passsword
adminRouter.put('/changePassword',AuthorizeAdmin_HTTP,adminController.updatePassword);
adminRouter.get('/logout',AuthorizeAdmin_HTTP,adminController.logout);

//package

adminRouter.get('/package',AuthorizeAdmin,adminController.renderpackagespage);
adminRouter.post('/package',AuthorizeAdmin_HTTP,adminController.addPackage);
adminRouter.get('/viewpackages',AuthorizeAdmin_HTTP,adminController.fetchPackages);
adminRouter.delete('/deletepackage/:id',AuthorizeAdmin_HTTP,adminController.deletePackage);

//viewpending Appointment
adminRouter.get('/viewpendingapp',AuthorizeAdmin_HTTP,adminController.renderViewPendingAppointment);
adminRouter.get('/viewPendingOrders',AuthorizeAdmin_HTTP,adminController.fetchPendingOrders);
adminRouter.get('/fetchOrderDetail/:id',AuthorizeAdmin_HTTP,adminController.fetchPendingOrderDetail);

//update pending status
adminRouter.post('/updatePendingStatus/:id',AuthorizeAdmin_HTTP,adminController.updatePendingAppDetail);
//send email
adminRouter.post('/send-email',AuthorizeAdmin_HTTP, adminController.sendEmail);
//view approved
adminRouter.get('/viewapprovedapp',AuthorizeAdmin_HTTP,adminController.renderViewApprovedAppointment);
adminRouter.get('/viewapprovedOrders',AuthorizeAdmin_HTTP,adminController.fetchApprovedOrders);
adminRouter.post('/updateApprovedStatus/:id',AuthorizeAdmin_HTTP,adminController.updateApprovedAppDetail);

//view cancelled orders
adminRouter.get('/viewCancelledOrders',AuthorizeAdmin_HTTP,adminController.renderViewCancelledAppointment);
adminRouter.get('/viewcancelOrders',AuthorizeAdmin_HTTP,adminController.fetchCancelledOrders);
//view completed orders
adminRouter.get('/viewCompletedOrders',AuthorizeAdmin_HTTP,adminController.renderViewCompletedAppointment);
adminRouter.get('/viewcompleteOrders',AuthorizeAdmin_HTTP,adminController.fetchCompletedOrders);
module.exports = adminRouter;