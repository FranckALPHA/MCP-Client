const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

/**
 * Modèle Produit pour les produits e-commerce
 * Définit les produits avec nom, description, prix, stock et relation vers catégorie
 */
const Product = sequelize.define('Product', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: true,
      len: [2, 200]
    }
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    validate: {
      min: 0
    }
  },
  stock: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
    validate: {
      min: 0
    }
  },
  categoryId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Categories',
      key: 'id'
    }
  }
}, {
  // Options du modèle
  timestamps: true,
  paranoid: false,
  indexes: [
    {
      fields: ['categoryId']
    },
    {
      fields: ['name']
    }
  ]
});

module.exports = Product;
