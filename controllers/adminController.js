var connection=require("../connection");
//getting the model for inserting the data
var db=require("../db.config");
const e = require("express");

var adminController={};
//to use in operator
var {Op}=require("sequelize");
var jwt=require('jsonwebtoken');
//for email sending
var nodemailer = require('nodemailer');


var AdminModel=db.admin;
var categoryModel=db.category;
var packageModel=db.package;
var orderModel=db.order;
var orderdetailModel=db.order_details;
var category

var secret_key='abcd#$%@12345678';
//making function to call in admin.js route directly
//adding data too the table
// adminController.createNewAdmin=async (req,res)=>
// {
//     try
//     {
//         var {email}=req.body;
//         var record=await AdminModel.findAll({where :{email:email}});
//
//         if(record.length>0)
//         {
//             res.json({error:true,message:"Email Already Exists"});
//         }
//         else {
//             await AdminModel.create(req.body);
//             res.json({error: false, message: "New Admin Added"});
//         }
//     }
//     catch(e)
//     {
//         res.json({error:true,message:e.message});
//     }
// }
// adminController.renderAdminPage=(req,res)=>{
//     res.render('admin/signup');
// }
adminController.loginPage=(req,res)=>
{
    res.render('admin/login');
}
adminController.loginAdmin=async (req,res)=>
{
    try
    {
        var {email, password} = req.body;
        var result=await AdminModel.findAll({
            where:
                {
                    email:email,
                    password:password
                }
        });
        //console.log(result.length);
        if(result.length>0)
        {
            var payload={
                id:result[0].id,
                email:result[0].email,
                name:result[0].name
            }
            var token=jwt.sign(payload,secret_key,{expiresIn:'1D'});
            res.cookie('AdminToken',token);
            res.json({error:false,message:"Login Successful"});
        }
        else
        {
            res.json({error: true, message: "Wrong Email or Password"});
        }
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
adminController.renderDashboard=(req,res)=>
{
    res.render('admin/dashboard');
}
//manage category
adminController.renderManageCategory=(req,res)=>
{
    res.render('admin/manage_category');
}
adminController.addCategory=async (req,res)=>
{
    var {name} = req.body;
    var result = await categoryModel.findAll({where: {name: name}});
    if (result.length == 0) {
        var {photo} = req.files;
        var server_path = `public/categoryPic/${photo.name}`;
        var db_path = `/categoryPic/${photo.name}`;
        photo.mv(server_path, async (error) => {
            if (error) {
                res.json({error: true, message: error.message});
            } else {
                try {
                    req.body.photo = db_path;
                    await categoryModel.create(req.body);
                    res.json({error: false, message: "Category Created Successfully"});
                } catch (e) {
                    res.json({error: true, message: e.message});
                }
            }
        });
    } else {
        res.json({error: true, message: "Category Already Exists"});
    }
}
adminController.viewCategory=async (req,res)=>
{
    try
    {
        var records = await categoryModel.findAll();
        //console.log(records);
        res.json({error:false,records:records});
    }
    catch (e)
    {
        res.json({error:true,records:[]});
    }
}
adminController.deleteCategory=async (req,res)=>
{
    try
    {
        var {id}=req.params;
        var record=await categoryModel.destroy({where:{id:id}});
        res.json({error:false,message:"Data Deleted SuccessFully"});
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
adminController.updateCategory=async (req,res)=>
{
    try
    {
        var {id}=req.params;
        //var {name,email,age}=req.body;
        var result=await categoryModel.update(req.body,{where:{id:id}});
        //result ka array ke 0 index pe yaato 0 value ayegi yaa 1
        //agar update hogya to 1 otherwise 0
        if(result[0]==1)
        {
            res.json({error: false, message: "data updated SuccessFully"});
        }
        else
        {
            res.json({error:true,message:"Invalid Id"});
        }
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
//change password
adminController.changePassword=async (req,res)=>
{
    res.render('admin/changePassword');
}
adminController.updatePassword=async (req,res)=>
{
    try
    {
        var {id}=req.admin;
        var {password,new_password}=req.body;
        var records=await AdminModel.findAll({where:{id:id,password:password}});
        if(records.length>0)
        {
            await AdminModel.update({password:new_password}, {where: {id: id}});
            //console.log(records);
            res.json({error: false, message: "Password Updated SuccessFully"});
        }
        else
        {
            res.json({error:true,message:"Invalid Password"});
        }
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
adminController.logout=(req,res)=>
{
    res.clearCookie('AdminToken');
    res.redirect('/admin/login');
}

adminController.renderpackagespage=(req,res)=>
{
    res.render('admin/manage_package');
}
adminController.addPackage=async (req,res)=>
{
    try
    {
        var {name}=req.body;

        var records=await packageModel.findAll({where:{name:name}});
        if(records.length>0)
        {
            res.json({error:true,message:"Package Already Exists"});
        }
        else
        {
            var {photo}=req.files;
            var server_path=`public/packagePic/${photo.name}`;
            var db_path=`/packagePic/${photo.name}`;
            photo.mv(server_path, async (error) => {
                if (error)
                {
                    res.json({error: true, message: error.message});
                }
                else
                {
                    req.body.photo=db_path;
                    await packageModel.create(req.body);
                    res.json({error:false,message:"Package Created SuccessFully"});
                }
            })
        }
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
adminController.fetchPackages=async (req,res)=>
{
    try
    {
        var records=await packageModel.findAll({
            include:[{model:categoryModel,
                    attributes:['name','id']}]
            }
        );
        res.json({error:false,records:records});
    }
    catch (e)
    {
        res.json({error:true,message:e.message,records:[]});
    }
}
adminController.deletePackage=async (req,res)=>
{
    try
    {
        await packageModel.destroy({where:{id:req.params.id}});
        res.json({error:false,message:"Package Deleted Successfully"});
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
adminController.renderViewPendingAppointment=(req,res)=>
{
    res.render('admin/viewpending_appointment');
}
adminController.fetchPendingOrders=async (req,res)=>
{
    try
    {
        var records=await orderModel.findAll({where:{status:'Pending'}});
        res.json({error:false,records:records});
    }
    catch(e)
    {
        res.json({error:true,message:e.message,records:[]});
    }
}
adminController.fetchPendingOrderDetail=async (req,res)=>
{
    try
    {
        var id=req.params.id;
        var records=await orderdetailModel.findAll({
            where:{orderId:id},
            include:[
                {
                    model:packageModel,
                    attributes:['name','photo','price','discount']
                }
            ]
        });
        res.json({error:false,records:records});
    }
    catch (e)
    {
        res.json({error:true,records:[]});
    }
}
adminController.updatePendingAppDetail=async (req,res)=>
{
    try
    {
        var id=req.params.id;
        await orderModel.update(req.body,{where:{id:id}});
        res.json({error:false,records:records});
    }
    catch (e)
    {
        res.json({error:true,records:[]});
    }
}
//send email
adminController.sendEmail = async (req, res) => {
    try {
        var {email,status,orderId,name} = req.body;
        var transporter = nodemailer.createTransport({
            service: 'gmail', // You can use other services like Outlook, Yahoo, etc.
            auth: {
                user: 'dummymail2003s@gmail.com', // Your email address
                pass: 'uevludqlpergxtje', // uevludqlpergxtje
            },
        });
        // Email options
        const mailOptions = {
            from: 'dummymail2003s@gmail.com', // Sender's email
            to: email, // Receiver's email
            subject: 'Subject: Your Order Has Been '+status+'🚚',
            // text: 'This is a test email sent using Nodemailer.',
            html: `<h1>Dear ${name}</h1>
We are delighted to inform you that your Appointment with AppointmentId:${orderId} has been successfully ${status} If you have any questions or need further assistance, feel free to contact our support team. Thank you for shopping with us—we appreciate your trust and look forward to serving you again!
<h4>
Best regards,</h4>
<h4>
Oxelar
</h4>`, // HTML body

        };

        // Send the email
        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                //console.log('Error occurred:', error);
                res.json({error: true, message: error.message});
            } else {
                //console.log('Email sent:', info.response);
                res.json({error:false, message: "E-Mail Sent Successfully"});
            }
        });
    } catch (e) {
        res.json({error: true, message: e.message});
    }
}

adminController.renderViewApprovedAppointment=(req,res)=>
{
    res.render('admin/view_approved_app');
}
adminController.fetchApprovedOrders=async (req,res)=>
{
    try
    {
        var records=await orderModel.findAll({where:{status:'APPROVED'}});
        res.json({error:false,records:records});
    }
    catch(e)
    {
        res.json({error:true,message:e.message,records:[]});
    }
}
adminController.updateApprovedAppDetail=async (req,res)=>
{
    try
    {
        var id=req.params.id;
        await orderModel.update(req.body,{where:{id:id}});
        res.json({error:false,records:records});
    }
    catch (e)
    {
        res.json({error:true,records:[]});
    }
}
adminController.renderViewCancelledAppointment=(req,res)=>
{
    res.render('admin/cancelled_app');
}
adminController.renderViewCompletedAppointment=(req,res)=>
{
    res.render('admin/completed_app');
}
adminController.fetchCancelledOrders=async (req,res)=>
{
    try
    {
        var records=await orderModel.findAll({where:{status:'CANCELLED'}});
        res.json({error:false,records:records});
    }
    catch(e)
    {
        res.json({error:true,message:e.message,records:[]});
    }
}
adminController.fetchCompletedOrders=async (req,res)=>
{
    try
    {
        var records=await orderModel.findAll({where:{status:'COMPLETED'}});
        res.json({error:false,records:records});
    }
    catch(e)
    {
        res.json({error:true,message:e.message,records:[]});
    }
}
module.exports = adminController;
