const { Sequelize } = require('sequelize');
const sequelize = require('../config/database');
const Category = require('../models/category');
const Product = require('../models/product');

/**
 * Script de seed pour initialiser la base de données avec des données de test
 * Exécuter avec : node seeders/seedDatabase.js
 */
async function seedDatabase() {
  try {
    console.log('🌱 Démarrage du seeding de la base de données...');

    // Synchroniser les modèles avec la base de données
    await sequelize.sync({ force: true });
    console.log('✅ Modèles synchronisés');

    // Création des catégories
    console.log('📂 Création des catégories...');
    const categories = [
      {
        name: 'Électronique',
        description: 'Ordinateurs, smartphones, tablettes et accessoires électroniques'
      },
      {
        name: 'Vêtements',
        description: 'Vêtements pour hommes, femmes et enfants de toutes tailles'
      },
      {
        name: 'Maison & Jardin',
        description: 'Mobilier, décoration, outils de jardinage et articles ménagers'
      },
      {
        name: 'Sports & Loisirs',
        description: 'Équipements sportifs, jeux et articles de loisir'
      },
      {
        name: 'Livres',
        description: 'Romans, manuels scolaires, livres techniques et magazines'
      },
      {
        name: 'Beauté & Santé',
        description: 'Cosmétiques, produits de soins et articles de santé'
      }
    ];

    const createdCategories = [];
    for (const categoryData of categories) {
      const category = await Category.create(categoryData);
      createdCategories.push(category);
      console.log(`  ✓ ${category.name}`);
    }

    // Création des produits pour chaque catégorie
    console.log('🛍️  Création des produits...');

    const products = [
      // Électronique
      {
        name: 'iPhone 15 Pro Max',
        description: 'Smartphone Apple dernière génération avec appareil photo professionnel',
        price: 1299.99,
        stock: 50,
        categoryId: createdCategories.find(c => c.name === 'Électronique').id
      },
      {
        name: 'MacBook Air M3',
        description: 'Ordinateur portable ultra-fin avec puce Apple M3',
        price: 1199.99,
        stock: 25,
        categoryId: createdCategories.find(c => c.name === 'Électronique').id
      },
      {
        name: 'Samsung Galaxy Watch 6',
        description: 'Montre connectée avec suivi de santé avancé',
        price: 399.99,
        stock: 100,
        categoryId: createdCategories.find(c => c.name === 'Électronique').id
      },

      // Vêtements
      {
        name: 'T-shirt coton bio',
        description: 'T-shirt en coton biologique, confortable et écologique',
        price: 29.99,
        stock: 200,
        categoryId: createdCategories.find(c => c.name === 'Vêtements').id
      },
      {
        name: 'Jeans slim fit',
        description: 'Jean coupe slim pour homme, matière stretch confortable',
        price: 79.99,
        stock: 150,
        categoryId: createdCategories.find(c => c.name === 'Vêtements').id
      },
      {
        name: 'Robe d\'été fleurie',
        description: 'Robe légère parfaite pour l\'été, motifs floraux',
        price: 49.99,
        stock: 80,
        categoryId: createdCategories.find(c => c.name === 'Vêtements').id
      },

      // Maison & Jardin
      {
        name: 'Canapé 3 places tissu',
        description: 'Canapé confortable 3 places en tissu gris, pieds en bois',
        price: 599.99,
        stock: 15,
        categoryId: createdCategories.find(c => c.name === 'Maison & Jardin').id
      },
      {
        name: 'Set de couverts 24 pièces',
        description: 'Service complet de couverts en inox pour 6 personnes',
        price: 89.99,
        stock: 60,
        categoryId: createdCategories.find(c => c.name === 'Maison & Jardin').id
      },
      {
        name: 'Tondeuse à gazon électrique',
        description: 'Tondeuse puissante et silencieuse pour pelouse jusqu\'à 500m²',
        price: 199.99,
        stock: 30,
        categoryId: createdCategories.find(c => c.name === 'Maison & Jardin').id
      },

      // Sports & Loisirs
      {
        name: 'Vélo de montagne 27.5"',
        description: 'VTT tout-terrain avec suspension avant, cadre aluminium',
        price: 449.99,
        stock: 20,
        categoryId: createdCategories.find(c => c.name === 'Sports & Loisirs').id
      },
      {
        name: 'Ballon de football officiel',
        description: 'Ballon de football taille 5, approuvé FIFA',
        price: 39.99,
        stock: 100,
        categoryId: createdCategories.find(c => c.name === 'Sports & Loisirs').id
      },
      {
        name: 'Tapis de yoga écologique',
        description: 'Tapis de yoga antidérapant en caoutchouc naturel',
        price: 59.99,
        stock: 75,
        categoryId: createdCategories.find(c => c.name === 'Sports & Loisirs').id
      },

      // Livres
      {
        name: 'Le Petit Prince - Edition collector',
        description: 'Chef-d\'œuvre d\'Antoine de Saint-Exupéry, édition illustrée',
        price: 24.99,
        stock: 40,
        categoryId: createdCategories.find(c => c.name === 'Livres').id
      },
      {
        name: 'JavaScript - Le Guide Complet',
        description: 'Manuel complet pour apprendre JavaScript de zéro à expert',
        price: 49.99,
        stock: 35,
        categoryId: createdCategories.find(c => c.name === 'Livres').id
      },
      {
        name: 'Cuisine Française Traditionnelle',
        description: 'Recueil de recettes traditionnelles françaises expliquées pas à pas',
        price: 34.99,
        stock: 55,
        categoryId: createdCategories.find(c => c.name === 'Livres').id
      },

      // Beauté & Santé
      {
        name: 'Crème hydratante bio',
        description: 'Crème visage hydratante certifiée bio, tous types de peau',
        price: 32.99,
        stock: 120,
        categoryId: createdCategories.find(c => c.name === 'Beauté & Santé').id
      },
      {
        name: 'Huile essentielle lavande',
        description: 'Huile essentielle 100% pure, idéale pour la relaxation',
        price: 18.99,
        stock: 85,
        categoryId: createdCategories.find(c => c.name === 'Beauté & Santé').id
      },
      {
        name: 'Brosse à dents électrique',
        description: 'Brosse à dents électrique avec minuterie et modes de brossage',
        price: 69.99,
        stock: 45,
        categoryId: createdCategories.find(c => c.name === 'Beauté & Santé').id
      }
    ];

    for (const productData of products) {
      const product = await Product.create(productData);
      console.log(`  ✓ ${product.name} - ${product.price}€`);
    }

    console.log('\n🎉 Seeding terminé avec succès !');
    console.log(`📊 Résumé : ${createdCategories.length} catégories, ${products.length} produits créés`);

  } catch (error) {
    console.error('❌ Erreur lors du seeding :', error);
    process.exit(1);
  } finally {
    await sequelize.close();
  }
}

// Exécuter le seeding si le fichier est appelé directement
if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase;
