const mongoose = require('mongoose')
const Recipe = require('./recipe')

async function connectToMongoos (){
    try{
        await mongoose.connect(process.env.MONGOOSURI)
        console.log('connected to DB')
    }
    catch(err){
        console.log('ran into error: '+ err)
    }
}

// ===============================================================

async function createRecipe(recipe){
    try{
        const createdRecipe = await Recipe.create(recipe)
        console.log(createdRecipe)
    }
    catch(err){
        console.log('ran into error: '+ err)
    }
}

// ===============================================================

async function getAllRecipes(){
    try{
        const allRecipes = await  Recipe.find()
        // console.log(allRecipes)
        for (let i=0; i<allRecipes.length; i++){
            console.log(`${allRecipes[i].name} is an ${allRecipes[i].difficulty} recipe and takes ${allRecipes[i].prepTime} minutes to prepare`)
        }
    }
    catch(err){
        console.log('ran into error: '+ err)
    }
}

// ===============================================================

async function updateRecipe(id, newRecipeData){
    try{
        const updatedRecipe = await Recipe.findByIdAndUpdate(id, newRecipeData,{new: true})
        console.log(updatedRecipe)
    }
    catch(err){
        console.log('ran into error: '+ err)
    }
}

// ===============================================================

async function getRecipeById(id){
    try{
        const recipe = await Recipe.findById(id)
        console.log(recipe)
    }
    catch(err){
        console.log('ran into error: '+ err)
    }
}

// ===============================================================

async function deleteRecipe(id){
    try{
        await Recipe.findByIdAndDelete(id)
    }
    catch(err){
        console.log('ran into error: '+ err)
    }
}

// ===============================================================

module.exports = {
    connectToMongoos,
    createRecipe,
    getAllRecipes,
    updateRecipe,
    getRecipeById,
    deleteRecipe
}