var express = require('express');
var router = express.Router();
router.use(express.json());
//post method wala object get krne ke liye
router.use(express.urlencoded({extended: true}));


var indexcontroller = require('../controllers/indexController');
const userController = require("../controllers/userController");

router.get('/',indexcontroller.renderIndexPage);
router.get('/plans',indexcontroller.renderPlansPage);
router.get('/fetchpackage/:categoryId',indexcontroller.fetchPackage);
router.get('/detail/:id', indexcontroller.renderSingleProductPage);
router.post('/viewProduct', indexcontroller.viewProduct);
router.get('/viewreview/:id',indexcontroller.viewReview);
//fetch categories
router.get('/fetchCategories',indexcontroller.fetchCategories);

//about
router.get('/about',indexcontroller.renderAboutPage);
router.get('/contact',indexcontroller.renderContactPage);
module.exports = router;