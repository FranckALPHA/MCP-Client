const { Category } = require('../models');

/**
 * Contrôleur pour la gestion des catégories
 * Fournit les opérations CRUD pour les catégories de produits
 */

// Créer une nouvelle catégorie
exports.createCategory = async (req, res) => {
  try {
    const { name, description } = req.body;
    if (!name) {
      return res.status(400).json({ error: 'Le nom de la catégorie est obligatoire' });
    }
    const newCategory = await Category.create({ name, description });
    res.status(201).json(newCategory);
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      res.status(400).json({ error: 'Une catégorie avec ce nom existe déjà' });
    } else {
      res.status(500).json({ error: 'Une erreur est survenue lors de la création de la catégorie.' });
    }
  }
};

// Récupérer toutes les catégories
exports.getAllCategories = async (req, res) => {
  try {
    const categories = await Category.findAll({
      order: [['name', 'ASC']]
    });
    res.status(200).json(categories);
  } catch (error) {
    res.status(500).json({ error: 'Une erreur est survenue lors de la récupération des catégories.' });
  }
};

// Récupérer une catégorie par son ID
exports.getCategoryById = async (req, res) => {
  try {
    const category = await Category.findByPk(req.params.id);
    if (category) {
      res.status(200).json(category);
    } else {
      res.status(404).json({ error: 'Catégorie non trouvée' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Une erreur est survenue lors de la récupération de la catégorie.' });
  }
};

// Mettre à jour une catégorie par son ID
exports.updateCategory = async (req, res) => {
  try {
    const { name, description } = req.body;
    if (!name) {
      return res.status(400).json({ error: 'Le nom de la catégorie est obligatoire' });
    }
    const [updated] = await Category.update(
      { name, description },
      { where: { id: req.params.id } }
    );
    if (updated) {
      const updatedCategory = await Category.findByPk(req.params.id);
      res.status(200).json(updatedCategory);
    } else {
      res.status(404).json({ error: 'Catégorie non trouvée' });
    }
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      res.status(400).json({ error: 'Une catégorie avec ce nom existe déjà' });
    } else {
      res.status(500).json({ error: 'Une erreur est survenue lors de la mise à jour de la catégorie.' });
    }
  }
};

// Supprimer une catégorie par son ID
exports.deleteCategory = async (req, res) => {
  try {
    const deleted = await Category.destroy({ where: { id: req.params.id } });
    if (deleted) {
      res.status(204).send();
    } else {
      res.status(404).json({ error: 'Catégorie non trouvée' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Une erreur est survenue lors de la suppression de la catégorie.' });
  }
};
