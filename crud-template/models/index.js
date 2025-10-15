const Category = require('./category');
const Product = require('./product');

/**
 * Définition des associations entre les modèles
 */

// Un produit appartient à une catégorie
Product.belongsTo(Category, {
  foreignKey: 'categoryId',
  as: 'category',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});

// Une catégorie peut avoir plusieurs produits
Category.hasMany(Product, {
  foreignKey: 'categoryId',
  as: 'products',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});

module.exports = {
  Category,
  Product
};
