var indexController = {};
var db = require("../db.config");
const jwt = require("jsonwebtoken");

var nodemailer = require('nodemailer');
var packageModel=db.package;
var reviewModel=db.review;
var userModel=db.user;
var categoryModel=db.category;

indexController.renderIndexPage=(req,res)=>
{
    res.render('index');
}
indexController.renderPlansPage =  (req, res) => {
    res.render('plans');
}
indexController.fetchPackage=async (req,res)=>
{
    try
    {
        var {categoryId}=req.params;
        var records=await packageModel.findAll({where:{categoryId:categoryId}});
        res.json({error:false,records:records});
    }
    catch (e)
    {
        res.json({error:true,records:[]});
    }
}
indexController.renderSingleProductPage = async (req, res) => {
    var id = req.params.id;
    //var records = await productModel.findAll({where: {id: id}});
    res.render('singlePackagePage', {id: id});

}

//single product
indexController.viewProduct = async (req, res) => {
    try {
        var {id} = req.body;
        var records = await packageModel.findAll({where: {id: id}});
        res.json({error: false, records: records});
    } catch (e) {
        res.json({error: true, records: []});
    }
}
indexController.viewReview = async (req, res) => {
    try
    {
        var {id} = req.params;
        var records = await reviewModel.findAll({where: {packageId: id},
            include:[
                {
                    model:userModel,
                    attributes:['first_name','last_name','photo']
                }
            ]
        });
        res.json({error: false, records: records});
    }
    catch (e)
    {
        res.json({error: true, records: []});
    }
}
indexController.fetchCategories = async (req, res) => {
    try
    {
        var records = await categoryModel.findAll();
        res.json({error: false, records: records});
    }
    catch (e)
    {
        res.json({error: true, records: []});
    }
}
indexController.renderAboutPage=(req,res)=>
{
    res.render('about');
}
indexController.renderContactPage=(req,res)=>
{
    res.render('contact');
}
module.exports = indexController;