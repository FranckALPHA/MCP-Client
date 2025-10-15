const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

/**
 * Modèle Catégorie pour les produits e-commerce
 * Définit les catégories de produits avec nom et description
 */
const Category = sequelize.define('Category', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      notEmpty: true,
      len: [2, 100]
    }
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  // Options du modèle
  timestamps: true,
  paranoid: false,
  indexes: [
    {
      unique: true,
      fields: ['name']
    }
  ]
});

module.exports = Category;
