var jwt = require('jsonwebtoken');
var secret_key = 'abcd#$%@12345678';
var db = require('../db.config');

var {Op}=require("sequelize");

var usermodel=db.user;
var cartModel=db.cart;
var packageModel=db.package;
var orderModel=db.order;
var orderDetailModel=db.order_details;
var reviewModel=db.review;
var userController = {};

//for rendering the page
// userController.renderUserPage=(req,res)=>{
//     res.render('user/manage_user');
// }
//
// //for adding the data to database
// userController.AddUser=async (req,res)=>
// {
//     try
//     {
//         var r=await user.findOne({email:req.body.email}); //where bhi lga skte hai saathme
//         //console.log(r.dataValues.email); //it will give email of already present data
//         if(r.dataValues.email==req.body.email)
//         {
//             res.json({error:true,message:"Email Already Present"});
//         }
//         var result=await user.create(req.body);
//         res.json({error:false,message:"New User Added",data:result});
//     }
//     catch(e)
//     {
//         res.json({error:true,message:e.message});
//     }
// };
//
// //view All User data
// userController.readAllUser=async (req,res)=>
// {
//     try
//     {
//         var records=await user.findAll();
//         res.json({message:"Data Fetched",records:records});
//     }
//     catch (e)
//     {
//         res.json({message:e.message});
//     }
// }
//
// //delete admin
// userController.deleteUser=async (req,res)=>
// {
//     try
//     {
//         var {id}=req.params; //dynamic parameter hai usko get krne ke liye req.params
//         var record=await user.destroy({where:{id:id}});
//         res.json({error:false,message:"Data Deleted SuccessFully"});
//         // res.redirect('/admin/manage_admin');
//     }
//     catch (e)
//     {
//         res.json({error:true,message:e.message});
//     }
// }
//
// //update user data
// userController.updateUser=async (req,res)=>
// {
//     try
//     {
//         var {id}=req.params;
//         //var {name,email,age}=req.body;
//         var result=await user.update(req.body,{where:{id:id}});
//         //result ka array ke 0 index pe yaato 0 value ayegi yaa 1
//         //agar update hogya to 1 otherwise 0
//         if(result[0]==1)
//         {
//             res.json({error: false, message: "data updated SuccessFully"});
//         }
//         else
//         {
//             res.json({error:true,message:"Invalid Id"});
//         }
//     }
//     catch (e)
//     {
//         res.json({error:true,message:e.message});
//     }
// }
// //login user
// userController.loginUser=async (req,res)=>
// {
//     try
//     {
//         var {email,password}=req.body;
//         var result=await user.findAll({
//             where:
//                 {
//                     email:email,
//                     password:password
//                 }
//         })
//         //console.log(result.length);
//         if(result.length==1)
//         {
//             // console.log(result[0].email);
//             var payload={
//                     id:result[0].id,
//                     email:result[0].email,
//                     name:result[0].first_name
//                 }
//             var token=jwt.sign(payload,secret_key,{expiresIn:'1D'});
//             res.cookie('UserToken',token);
//             res.json({error:false,message:"Login Successfull"});
//         }
//         else
//         {
//             res.json({error:true,message:"Invalid Cridentails"});
//         }
//         // res.json({error:true,message:""});
//     }
//     catch (e)
//     {
//         res.json({error:true,message:e.message});
//     }
// }
// //render login page
// userController.renderLoginPage=(req,res)=>
// {
//     res.render('user/login')
// }
// //render dashboard
// userController.renderDashboard=async (req,res)=>
// {
//     //console.log(req.user);
//     try
//     {
//         //jis user ne login kia uske hi contact show honge so req.user mese id lelo fr find kro
//         var {id}=req.user;
//         var records=await user_contact.findAll({
//             where:{userId:id}
//         });
//         res.render('user/userDashboard',{name:req.user.name,records:records});
//     }
//     catch (e)
//     {
//         res.render('user/userDashboard',{name:req.user.name,records:[]});
//     }
//
// }
// //add contact
// userController.addContact=async (req,res)=>
// {
//     try
//     {
//         req.body.userId=req.user.id; //id email name req.user me dali thi verify krte time
//         //middleware http me
//         await user_contact.create(req.body);
//         res.json({error:false,message:"Data Added Sucessfully"});
//     }
//     catch (e)
//     {
//        res.json({error:true,message:e.message});
//     }
// }
// //delete user contact
// userController.deleteUserContact=async (req,res)=>
// {
//     try
//     {
//             var {id}=req.params;
//             await user_contact.destroy({
//                 where:{
//                     id:id
//                 }
//             });
//         res.redirect('/user/dashboard');
//     }
//     catch (e)
//     {
//         res.redirect('/user/dashboard');
//     }
// }
//
// //project
// userController.updateUserContact=async (req,res)=>
// {
//     try
//     {
//         var {id}=req.params;
//         //var {name,email,age}=req.body;
//         var result=await user_contact.update(req.body,{where:{id:id}});
//         //result ka array ke 0 index pe yaato 0 value ayegi yaa 1
//         //agar update hogya to 1 otherwise 0
//         if(result[0]==1)
//         {
//             res.json({error: false, message: "data updated SuccessFully"});
//         }
//         else
//         {
//             res.json({error:true,message:"Invalid Id"});
//         }
//     }
//     catch (e)
//     {
//         res.json({error:true,message:e.message});
//     }
// }
// userController.viewAllProduct=async (req,res)=>
// {
//     try
//     {
//         var results=await productModel.findAll();
//         res.json({error:false,records:results});
//     }
//     catch(e)
//     {
//         res.json({error:true,records:[]})
//     }
// }
// userController.renderProductPage=async (req,res)=>
// {
//     res.render('user/viewproducts');
// }
// userController.AddToCart=async (req,res)=>
// {
//     var userId=req.user.id;
//     var productId=req.body.productId;
//     try
//     {
//         var result=await cartModel.findAll({where:{userId:userId,
//             productId:productId}});
//         req.body.userId=userId;
//         if(result.length==0)
//         {
//
//             req.body.quantity=1;
//             await cartModel.create(req.body);
//             res.json({error:false,message:"Item added Successfully"})
//         }
//         else
//         {
//             var quantity=result[0].quantity+1;
//             req.body.quantity=quantity;
//             var id=result[0].id;
//             await cartModel.update(req.body,{where:{id:id}});
//             res.json({error:false,message:"Item added Successfully"})
//         }
//     }
//     catch (e)
//     {
//         res.json({error:true,message:e.message});
//     }
// }

userController.renderSignUpPage=(req,res)=>
{
    res.render('user/signup');
}
userController.renderLoginPage=(req,res)=>
{
    res.render('user/login');
}
//register usersPic and login usersPic
userController.registerUser = async (req, res) => {
    var {email} = req.body;
    var result = await usermodel.findAll({where: {email: email}});
    if (result.length == 0) {
        var {photo} = req.files;
        var server_path = `public/usersPic/${photo.name}`;
        var db_path = `/usersPic/${photo.name}`;
        photo.mv(server_path, async (error) => {
            if (error) {
                res.json({error: true, message: error.message});
            } else {
                try {
                    req.body.photo = db_path;
                    await usermodel.create(req.body);
                    res.json({error: false, message: "User added Successfully"});
                } catch (e) {
                    res.json({error: true, message: e.message});
                }
            }
        });
    } else {
        res.json({error: true, message: "User Already Exists"});
    }
}
userController.loginUser = async (req, res) => {
    try {
        var {email, password} = req.body;
        var result = await usermodel.findAll({
            where:
                {
                    email: email,
                    password: password
                }
        });
        //console.log(result.length);
        if (result.length == 1) {
            //agar status active hai toh hi usersPic login  kr skta hai
            var result2 = await usermodel.findAll({where: {email: email, status: 'Active'}});
            //seedha result se status bhi nikal skte hai result[0].status krke
            if (result2.length > 0) {
                //console.log(result[0].email);
                var payload = {
                    id: result[0].id,
                    email: result[0].email,
                    name: result[0].first_name
                }
                var token = jwt.sign(payload, secret_key, {expiresIn: '1D'});
                res.cookie('UserToken', token);
                res.json({error: false, message: "Login Successfull"});
            } else {
                res.json({error: true, message: "User Blocked By Admin , Please Contact Admin To Unblock"});
            }
        } else {
            res.json({error: true, message: "Invalid Cridentails"});
        }
        // res.json({error:true,message:""});
    } catch (e) {
        res.json({error: true, message: e.message});
    }
}
userController.renderDashBoard = (req, res) => {
    res.render('user/dashboard');
}
userController.logoutUser = (req, res) => {
    res.clearCookie('UserToken');
    res.redirect('/user/login');
}
userController.renderProfile = (req, res) => {
    res.render('user/profile');
}
userController.showProfile = async (req, res) => {
    var {id} = req.user;
    var records = await usermodel.findAll({where: {id: id}});
    if (records.length > 0) {
        res.json({error: false, records: records});
    } else {
        res.json({error: true, records: []});
    }
}
userController.updateProfile = async (req, res) => {
    try {
        var {id} = req.params;

        var {photo} = req.files;
        var server_path = `public/usersPic/${photo.name}`;
        var db_path = `/usersPic/${photo.name}`;
        photo.mv(server_path, async (error) => {
            if (error) {
                res.json({error: true, message: error.message});
            } else {
                try {
                    req.body.photo = db_path;
                    await usermodel.update(req.body, {where: {id: id}});
                    res.json({error: false, message: "Details Updated Successfully"});
                } catch (e) {
                    res.json({error: true, message: e.message});
                }
            }
        });
    } catch (e) {
        res.json({error: true, message: e.message});
    }
}
userController.updateProfile2 = async (req, res) => {
    try {
        var {id} = req.params;
        await usermodel.update(req.body, {where: {id: id}});
        res.json({error: false, message: "Details Updated SuccessFully"});
    } catch (e) {
        res.json({error: true, message: e.message});
    }
}
userController.changePassword = async (req, res) => {
    res.render('user/changePassword');
}

userController.updatePassword = async (req, res) => {
    try {
        var {id} = req.user;
        var {password, new_password} = req.body;
        var records = await usermodel.findAll({where: {id: id, password: password}});
        if (records.length > 0) {
            await usermodel.update({password: new_password}, {where: {id: id}});
            //console.log(records);
            res.json({error: false, message: "Password Updated SuccessFully"});
        } else {
            res.json({error: true, message: "Invalid Password"});
        }
    } catch (e) {
        res.json({error: true, message: e.message});
    }
}
userController.checkToken= (req,res)=>
{
    if(req.cookies.UserToken)
    {
        res.json({error:false});
    }
    else
    {
        res.json({error:true});
    }
}
userController.AddToCart = async (req, res) => {

    var userId = req.user.id;
    var packageId = req.body.packageId;
    try {
        var result = await cartModel.findAll({
            where: {
                userId: userId,
                packageId: packageId
            }
        });
        req.body.userId = userId;

        if (result.length == 0)
        {
            req.body.quantity = 1;
            await cartModel.create(req.body);
            res.json({error: false, message: "Item Added Successfully"})
        }
        else
        {
            res.json({error: true, message: "Item Already Present"})
        }
    }
    catch (e)
    {
        res.json({error: true, message: e.message});
    }

}
userController.renderViewCart = (req, res) => {
    res.render('user/viewCart');
}
userController.readCartData = async (req, res) => {
    try {
        var result = await cartModel.findAll({
            where: {userId: req.user.id},
            include: [
                {
                    model: packageModel,
                    attributes: ['name', 'photo', 'price', 'discount'] //konse course ke column chahiye
                }
            ]
        });
        res.json({error: false, result: result});
    } catch (e) {
        res.json({error: true, message: e.message,result:[]});
    }
}
userController.deleteCartItem = async (req, res) => {
    try {
        var {packageId} = req.params; //dynamic parameter hai usko get krne ke liye req.params
        var userId = req.user.id;
        var record = await cartModel.destroy({where: {packageId: packageId, userId: userId}});
        res.json({error: false, message: "Data Deleted SuccessFully"});
    } catch (e) {
        res.json({error: true, message: e.message});
    }
}

userController.renderCheckout=(req,res)=>
{
    res.render("user/checkout");
}

userController.placeOrder=async (req,res)=>
{
    try {
        var id = req.user.id;
        req.body.userId = id;
        await orderModel.create(req.body);
        res.json({error:false,message:"Order Placed"});
    }
    catch (e) {
        res.json({error:true,message:e.message});
    }
}
userController.renderViewOrder=(req,res)=>
{
    res.render('user/vieworder');
}
userController.fetchOrders=async (req,res)=>
{
    try
    {
        var {id}=req.user;
        var records=await orderModel.findAll({where:{userId:id}});
        res.json({error:false,records:records});
    }
    catch(e)
    {
        res.json({error:true,message:e.message,records:[]});
    }
}
userController.addOrderDetails=async (req,res)=>
{
    try {
        await orderDetailModel.create(req.body);
        res.json({error:false,message:"Order Placed"});
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
userController.emptyCart=async (req,res)=>
{
    try
    {
        var {id}=req.user;
        await cartModel.destroy({where:{userId:id}});
        res.json({error:false,message:"success"});
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
userController.thankyou= (req,res)=>
{
    res.render('user/thankyou');
}
userController.RenderViewAppointmentPage= (req,res)=>
{
    res.render('user/view_appointment');
}

userController.fetchOrderDetail=async (req,res)=>
{
    try
    {
        var {id}=req.params;

        var records=await orderDetailModel.findAll({where:{orderId:id},
            include:[
                {
                    model:packageModel,
                    attributes:['id','name','photo','price','discount','kit']
                }
            ]
        });
        res.json({error:false,records:records});
    }
    catch (e)
    {
        res.json({error:true,message:e.message,records:[]})
    }
}
userController.renderReviewPage= (req,res)=>
{
    res.render('user/review',{PackageId:req.params.id});
}
userController.addReview=async (req,res)=>
{
    try
    {
        // var {packageId,feedback,rating}=req.body;
        // console.log(packageId,feedback,rating);
        console.log(req.user.id);
        req.body.userId=req.user.id;
        await reviewModel.create(req.body);
        res.json({error:false,message:"Review Added SuccessFully"});
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}

module.exports = userController;