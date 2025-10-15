const { Product, Category } = require('../models');

/**
 * Contrôleur pour la gestion des produits
 * Fournit les opérations CRUD pour les produits e-commerce
 */

// Créer un nouveau produit
exports.createProduct = async (req, res) => {
  try {
    const { name, description, price, stock, categoryId } = req.body;

    // Validation des champs obligatoires
    if (!name || !price || stock === undefined || !categoryId) {
      return res.status(400).json({
        error: 'Les champs nom, prix, stock et catégorie sont obligatoires'
      });
    }

    // Validation du prix et du stock
    if (isNaN(price) || price < 0) {
      return res.status(400).json({ error: 'Le prix doit être un nombre positif' });
    }

    if (!Number.isInteger(stock) || stock < 0) {
      return res.status(400).json({ error: 'Le stock doit être un entier positif ou nul' });
    }

    // Vérifier si la catégorie existe
    const category = await Category.findByPk(categoryId);
    if (!category) {
      return res.status(400).json({ error: 'Catégorie non trouvée' });
    }

    const newProduct = await Product.create({
      name,
      description,
      price: parseFloat(price),
      stock,
      categoryId
    });

    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ error: 'Une erreur est survenue lors de la création du produit.' });
  }
};

// Récupérer tous les produits avec leurs catégories
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.findAll({
      include: [{
        model: Category,
        as: 'category',
        attributes: ['id', 'name']
      }],
      order: [['name', 'ASC']]
    });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ error: 'Une erreur est survenue lors de la récupération des produits.' });
  }
};

// Récupérer un produit par son ID avec sa catégorie
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id, {
      include: [{
        model: Category,
        as: 'category',
        attributes: ['id', 'name', 'description']
      }]
    });
    if (product) {
      res.status(200).json(product);
    } else {
      res.status(404).json({ error: 'Produit non trouvé' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Une erreur est survenue lors de la récupération du produit.' });
  }
};

// Mettre à jour un produit par son ID
exports.updateProduct = async (req, res) => {
  try {
    const { name, description, price, stock, categoryId } = req.body;

    // Validation des champs si fournis
    if (price !== undefined && (isNaN(price) || price < 0)) {
      return res.status(400).json({ error: 'Le prix doit être un nombre positif' });
    }

    if (stock !== undefined && (!Number.isInteger(stock) || stock < 0)) {
      return res.status(400).json({ error: 'Le stock doit être un entier positif ou nul' });
    }

    if (categoryId !== undefined) {
      const category = await Category.findByPk(categoryId);
      if (!category) {
        return res.status(400).json({ error: 'Catégorie non trouvée' });
      }
    }

    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (description !== undefined) updateData.description = description;
    if (price !== undefined) updateData.price = parseFloat(price);
    if (stock !== undefined) updateData.stock = stock;
    if (categoryId !== undefined) updateData.categoryId = categoryId;

    const [updated] = await Product.update(updateData, {
      where: { id: req.params.id }
    });

    if (updated) {
      const updatedProduct = await Product.findByPk(req.params.id, {
        include: [{
          model: Category,
          as: 'category',
          attributes: ['id', 'name']
        }]
      });
      res.status(200).json(updatedProduct);
    } else {
      res.status(404).json({ error: 'Produit non trouvé' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Une erreur est survenue lors de la mise à jour du produit.' });
  }
};

// Supprimer un produit par son ID
exports.deleteProduct = async (req, res) => {
  try {
    const deleted = await Product.destroy({ where: { id: req.params.id } });
    if (deleted) {
      res.status(204).send();
    } else {
      res.status(404).json({ error: 'Produit non trouvé' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Une erreur est survenue lors de la suppression du produit.' });
  }
};

// Récupérer les produits d'une catégorie spécifique
exports.getProductsByCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;

    // Vérifier si la catégorie existe
    const category = await Category.findByPk(categoryId);
    if (!category) {
      return res.status(404).json({ error: 'Catégorie non trouvée' });
    }

    const products = await Product.findAll({
      where: { categoryId },
      include: [{
        model: Category,
        as: 'category',
        attributes: ['id', 'name']
      }],
      order: [['name', 'ASC']]
    });

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ error: 'Une erreur est survenue lors de la récupération des produits de la catégorie.' });
  }
};
