const mongoose = require('mongoose')
const RecipeUtils = require('./models/recipeUtils')

require('dotenv').config()

RecipeUtils.connectToMongoos()

const newRecipe = {
    name: "Um Ali",
    instructions: "bake at 180C",
    prepTime: 120,
    difficulty: "Medium"
}

// RecipeUtils.createRecipe(newRecipe)

// RecipeUtils.getAllRecipes()

// RecipeUtils.updateRecipe('692ee60d7ca4dbf21e63f0fd', {name: 'Shawarma'})

// RecipeUtils.getRecipeById('692ee60d7ca4dbf21e63f0fd')

// RecipeUtils.deleteRecipe('692ee60d7ca4dbf21e63f0fd')

