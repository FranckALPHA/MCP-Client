const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

/**
 * @swagger
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       required:
 *         - name
 *         - price
 *         - stock
 *         - categoryId
 *       properties:
 *         id:
 *           type: integer
 *           description: The auto-generated id of the product
 *         name:
 *           type: string
 *           description: The name of the product
 *         description:
 *           type: string
 *           description: The description of the product
 *         price:
 *           type: number
 *           format: float
 *           description: The price of the product
 *         stock:
 *           type: integer
 *           description: The stock quantity of the product
 *         categoryId:
 *           type: integer
 *           description: The id of the category the product belongs to
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: The date the product was created
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           description: The date the product was last updated
 *         category:
 *           $ref: '#/components/schemas/Category'
 *       example:
 *         id: 1
 *         name: iPhone 15
 *         description: Latest smartphone from Apple
 *         price: 999.99
 *         stock: 50
 *         categoryId: 1
 *         createdAt: 2025-01-15T10:30:00.000Z
 *         updatedAt: 2025-01-15T10:30:00.000Z
 *         category:
 *           id: 1
 *           name: Electronics
 */

/**
 * @swagger
 * tags:
 *   name: Products
 *   description: The products managing API
 */

/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: Create a new product
 *     tags: [Products]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - price
 *               - stock
 *               - categoryId
 *             properties:
 *               name:
 *                 type: string
 *                 description: The name of the product
 *               description:
 *                 type: string
 *                 description: The description of the product
 *               price:
 *                 type: number
 *                 format: float
 *                 description: The price of the product
 *               stock:
 *                 type: integer
 *                 description: The stock quantity of the product
 *               categoryId:
 *                 type: integer
 *                 description: The id of the category the product belongs to
 *             example:
 *               name: iPhone 15
 *               description: Latest smartphone from Apple
 *               price: 999.99
 *               stock: 50
 *               categoryId: 1
 *     responses:
 *       201:
 *         description: The product was successfully created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         description: Bad request - Missing required fields or invalid data
 *       500:
 *         description: Some server error
 */
router.post('/products', productController.createProduct);

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: Returns the list of all products with their categories
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: The list of products
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 */
router.get('/products', productController.getAllProducts);

/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: Get the product by id with its category
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: The product id
 *     responses:
 *       200:
 *         description: The product description by id
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       404:
 *         description: The product was not found
 */
router.get('/products/:id', productController.getProductById);

/**
 * @swagger
 * /api/products/{id}:
 *   put:
 *     summary: Update the product by id
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: The product id
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: The name of the product
 *               description:
 *                 type: string
 *                 description: The description of the product
 *               price:
 *                 type: number
 *                 format: float
 *                 description: The price of the product
 *               stock:
 *                 type: integer
 *                 description: The stock quantity of the product
 *               categoryId:
 *                 type: integer
 *                 description: The id of the category the product belongs to
 *             example:
 *               name: Updated iPhone 15
 *               description: Updated description
 *               price: 1099.99
 *               stock: 45
 *               categoryId: 1
 *     responses:
 *       200:
 *         description: The product was updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       404:
 *         description: The product was not found
 *       500:
 *         description: Some error happened
 */
router.put('/products/:id', productController.updateProduct);

/**
 * @swagger
 * /api/products/{id}:
 *   delete:
 *     summary: Remove the product by id
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: The product id
 *     responses:
 *       204:
 *         description: The product was deleted
 *       404:
 *         description: The product was not found
 */
router.delete('/products/:id', productController.deleteProduct);

/**
 * @swagger
 * /api/categories/{categoryId}/products:
 *   get:
 *     summary: Get all products from a specific category
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: categoryId
 *         schema:
 *           type: integer
 *         required: true
 *         description: The category id
 *     responses:
 *       200:
 *         description: The list of products in the category
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 *       404:
 *         description: The category was not found
 */
router.get('/categories/:categoryId/products', productController.getProductsByCategory);

module.exports = router;
