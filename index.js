'use strict';

// Vereiste modules
const prompt = require("prompt-sync")();
const cakeRecipes = require("./cake-recipes.json");

// Array om opgeslagen recepten bij te houden
let savedRecipes = [];

// Functie om alle chefs te krijgen
const getAllAuthors = (recipes) => {
  const authors = [];
  recipes.forEach((recipe) => {
    const author = recipe.Author;
    if (author && !authors.includes(author)) {
      authors.push(author);
    }
  });
  return authors;
};


// Functie om alle recepten van een chef te loggen
const logRecipeNames = (recipes) => {
  if (!recipes || recipes.length === 0) {
    console.log("No recipes found.");
    return;
  }
  recipes.forEach(({ Name }) => console.log(Name));
};

// Functie om recepten op auteur te vinden
const getRecipesByAuthor = (recipes, author) => {
  if (!recipes || recipes.length === 0) {
    console.log("No recipes available.");
    return [];
  }

  const authorRecipes = recipes.filter(recipe => recipe.Author === author);

  if (authorRecipes.length === 0) {
    console.log(`No recipes found for author: ${author}`);
  }

  return authorRecipes;
};

// Functie om recepten op ingrediënt te vinden, geen optie om op te slaan
const getRecipesByIngredient = (recipes, ingredient) => {
  if (!recipes || recipes.length === 0) {
    console.log("No recipes available.");
    return [];
  }

  const recipesWithIngredient = recipes.filter(recipe =>
    recipe.Ingredients.some(item => item.includes(ingredient))
  );

  if (recipesWithIngredient.length === 0) {
    console.log(`No recipes found containing "${ingredient}".`);
  } else {
    console.log(`Recipes containing "${ingredient}":`);
    logRecipeNames(recipesWithIngredient);
  }

  return recipesWithIngredient;
};

//Functie om recepten op naam te vinden en op te slaan

const getRecipeByName = (recipes, name) => {
  if (!recipes || recipes.length === 0) {
    console.log("No recipes available.");
    return null;
  }

  // Vind recepten per naam
  const foundRecipe = recipes.find(recipe =>
    recipe.Name.toLowerCase().includes(name.toLowerCase())
  );

  if (!foundRecipe) {
    console.log(`No recipe found with name including "${name}".`);
    return null;
  }

  console.log(`\nRecipe found for "${name}":`);
  console.log(foundRecipe);

  // Hoe we de gebruiker vragen of ze het recept willen opslaan
  const save = prompt("Would you like to save this recipe? (y/n): ").toLowerCase();

  if (save === "y") {
    savedRecipes.push(foundRecipe);
    console.log(`"${foundRecipe.Name}" has been saved!`);
  } else {
    console.log("Recipe not saved.");
  }

  return foundRecipe;
};

// Functie om alle opgeslagen recepten te tonen
const getAllIngredientsOfSavedRecipes = () => {
  if (savedRecipes.length === 0) {
    console.log("No saved recipes found. Please save some recipes first.");
    return [];
  }

  // Overzichtelijk lijst van ingerediënten
  const allIngredients = savedRecipes.reduce((acc, recipe) => {
    return acc.concat(recipe.Ingredients);
  }, []);

  console.log("\nIngredients from all saved recipes:");
  allIngredients.forEach((ingredient, i) => console.log(`${i + 1}. ${ingredient}`));

  return allIngredients;
};

// Menu
const displayMenu = () => {
  console.log("\nRecipe Management System Menu:");
  console.log("1. Show All Authors");
  console.log("2. Show Recipe Names by Author");
  console.log("3. Show Recipe Names by Ingredient");
  console.log("4. Get Recipe by Name (with save option)");
  console.log("5. Get All Ingredients of Saved Recipes");
  console.log("0. Exit");
  const choice = prompt("Enter a number (1-5) or 0 to exit: ");
  return parseInt(choice);
};

// Deel 2

let choice;

do {
  choice = displayMenu();

  switch (choice) {
    case 1:
      console.log("\nAuthors:");
      console.log(getAllAuthors(cakeRecipes));
      break;

    case 2:
      const authorName = prompt("Enter author name: ");
      const authorRecipes = getRecipesByAuthor(cakeRecipes, authorName);
      logRecipeNames(authorRecipes);
      break;

    case 3:
      const ingredient = prompt("Enter an ingredient: ");
      getRecipesByIngredient(cakeRecipes, ingredient);
      break;

    case 4:
      const recipeName = prompt("Enter recipe name (or part of it): ");
      getRecipeByName(cakeRecipes, recipeName);
      break;

    case 5:
      getAllIngredientsOfSavedRecipes();
      break;

    case 0:
      console.log("Exiting...");
      break;

    default:
      console.log("Invalid input. Please enter a number between 0 and 5.");
  }
} while (choice !== 0);
