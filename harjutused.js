//harjutus 1
const iceland = {
    name: "Island",
    capital: "Reykjavik",
    population: "367,415",
    area: "103,000 square kilometers",
    language: "Icelandic",
    currency: "Icelandic Krona (ISK)",
    timezone: "GMT (Greenwich Mean Time) +0",
    callingCode: "+354",
    landmarks: [
      "Gullfoss Waterfall",
      "Geysir Geothermal Area",
      "Thingvellir National Park",
      "Blue Lagoon",
      "Vatnajokull Glacier National Park"
    ]
  };

//harjutus 2

const lasagnaRecipe = {
    name: "Lasagna",
    servings: 4,
    ingredients: [
      { name: "Lasagna noodles", quantity: "8 sheets" },
      { name: "Ground beef", quantity: "1 pound" },
      { name: "Onion", quantity: "1, chopped" },
      { name: "Garlic cloves", quantity: "2, minced" },
      { name: "Tomato sauce", quantity: "2 cups" },
      { name: "Ricotta cheese", quantity: "15 ounces" },
      { name: "Mozzarella cheese", quantity: "2 cups, shredded" },
      { name: "Parmesan cheese", quantity: "1/2 cup, grated" },
      { name: "Egg", quantity: "1" },
      { name: "Salt", quantity: "1/2 teaspoon" },
      { name: "Black pepper", quantity: "1/4 teaspoon" },
      { name: "Dried basil", quantity: "1 teaspoon" },
    ],
    instructions: [
      "Cook the lasagna noodles according to package instructions, then drain and set aside.",
      "In a large skillet, cook the ground beef, chopped onion, and minced garlic until the meat is browned. Drain any excess fat.",
      "Stir in the tomato sauce and season with salt, black pepper, and dried basil. Simmer for 10 minutes.",
      "In a mixing bowl, combine the ricotta cheese, shredded mozzarella cheese, grated Parmesan cheese, and one beaten egg.",
      "Preheat your oven to 375°F (190°C).",
      "In a baking dish, layer the lasagna as follows: a layer of meat sauce, a layer of noodles, a layer of cheese mixture. Repeat until all ingredients are used, ending with a layer of cheese on top.",
      "Cover the baking dish with aluminum foil and bake for 25 minutes.",
      "Remove the foil and bake for an additional 25 minutes, or until the lasagna is hot and bubbly and the cheese is golden brown.",
      "Let it cool for a few minutes before serving. Enjoy your delicious lasagna!"
    ]
  };


//console.log(lasagnaRecipe.ingredients[2].quantity);

let lasangaIngredients = lasagnaRecipe.ingredients.filter(ingredient => {
    if(ingredient.name === "Onion") {
        return ingredient
    }
});

//console.log(lasangaIngredients);




//harjutus 3

const tallinnWeather = {
    city: "Tallinn",
    country: "Estonia",
    weatherInfo: {
      temperature: "18°C",
      conditions: "Pilves",
      wind: "Lõunakaare tuul 10 km/h",
      humidity: "Niiskus: 72%",
      sunrise: "Päikesetõus: 06:45",
      sunset: "Päikeseloojang: 19:30"
    }
  };

  //console.log(tallinnWeather.weatherInfo.wind);

  let starWarsFilm = {    
    pealkiri: "Star Wars: The Empire Strikes Back",   
    lavastaja: "Irvin Kershner",   
    ilmumisaasta: 1980,   
    peamisedTegelased: ["Luke Skywalker", "Princess Leia", "Han Solo", "Darth Vader", "Yoda"],      
    kirjeldus: "See on teine Star Warsi film, mis järgneb sündmustele pärast esimest filmi. Galaktikaimpeerium lööb tagasi pärast mässu algust.",
  };

//console.log(`Filmi pealkiri: ${starWarsFilm.pealkiri}`);
//console.log(`Filmi ilmumusaasta: ${starWarsFilm.ilmumisaasta}`);

let myBookList = {  
  booksForSeptember: [  
    {  
        author:'Mark Manson',
        title: 'The Subtle Art of Not Giving a F*ck: A Counterintuitive Approach to Living a Good Life',
        alreadyRead: true
    },
    {
        author: 'Ben Goldacre',
        title: 'Bad Science',
        alreadyRead: false
    },
    {
      theTwilightSaga: {
        author: 'Stephenie Meyer',
        novels: [
          { 
            title: 'Twilight',
            alreadyRead: false
          }, 
          {
            title: 'New Moon',
            alreadyRead: false
          },
          {
            title: 'Eclipse',  
            alreadyRead: false
          }
        ] 
      }   
    }     
  ]    
} 

myBookList.booksForSeptember[2].theTwilightSaga.novels[0].alreadyRead = true;

//console.log(myBookList.booksForSeptember[2].theTwilightSaga.novels[0].alreadyRead);


let weatherData = { 
  location: "New York City",  
  temperature: 72,
  conditions: ["Partly Cloudy", "Windy"],
  forecasts: [
    {
      day: "Monday",
      highTemp: 75,
      lowTemp: 62
    },  
    {
      day: "Tuesday",
      highTemp: 78,
      lowTemp: 65
    }    
  ]    
};

//console.log(weatherData.conditions);
//console.log(`The highest temperature on ${weatherData.forecasts[0].day} :  ${weatherData.forecasts[0].highTemp}.`);


const car = {    
  make: "Toyota",
  model: "Camry",
  year: 2022,
  features: {
    airConditioning: true,
    powerWindows: true,
    sunroof: false
  }
};

car.features.sunroof = true;
//console.log(car.features);

let recipeBook = {
  title: "Family Recipes",
  recipes: [
    {
      name: "Spaghetti Bolognese",
      ingredients: [
        "500g ground beef",
        "1 can of tomato sauce",
        "1 onion, diced"
      ]
    },
    {
      name: "Chocolate Chip Cookies",
      ingredients: [
        "2 cups all-purpose flour",
        "1 cup chocolate chips",
        "1/2 cup butter, softened"
      ]
    }
  ],
  author: "Jane Smith"
};

recipeBook.recipes[1].ingredients.forEach(ingredient => {   
  console.log(ingredient);    
});

