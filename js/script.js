
var recipeName = document.getElementById("recipeName");
var recipeDescription = document.getElementById("recipeDescription");
var recipeImage = document.getElementById("recipeImage");
var recipeCategory = document.getElementById("recipeCategory");
var recipeDifficulty = document.getElementById("recipeDifficulty");
var rating = document.getElementById("rating");
var reviews = document.getElementById("reviews");
var prepTime = document.getElementById("prepTime");
var cookTime = document.getElementById("cookTime");
var servings = document.getElementById("servings");
var ingredientsList = document.getElementById("ingredientsList");
var instructionsList = document.getElementById("instructionsList");
var calories = document.getElementById("calories");
var protein = document.getElementById("protein");
var carbs = document.getElementById("carbs");
var fat = document.getElementById("fat");
var fiber = document.getElementById("fiber");
var sodium = document.getElementById("sodium");
var tipsList = document.getElementById("tipsList");
var anotherRecipe = document.getElementById("anotherRecipe");



var meals = [];
function addMeals() {

  var crispyChickenBurger = {
    name: "Crispy Chicken Burger",
    description: "Crispy fried chicken with fresh lettuce, cheese and creamy sauce",
    image: "imgs/Crispy-Chicken-Burger4-1024x1024.jpg",
    rating: 4.8,
    reviews: "(320 reviews)",
    category: "American",
    difficulty: "Easy",
    prepTime: 20,
    cookTime: 15,
    servings: 4,
    ingredients: [
      "500g chicken breast",
      "4 burger buns",
      "4 lettuce leaves",
      "4 slices cheddar cheese",
      "1 cup breadcrumbs",
      "2 eggs",
      "1/2 cup flour",
      "Burger sauce"
    ],
    instructions: [
      "Cut the chicken breasts into burger-sized pieces.",
      "Season the chicken with salt, pepper and paprika.",
      "Dip the chicken in flour, eggs and breadcrumbs.",
      "Fry until golden and fully cooked.",
      "Toast the burger buns lightly.",
      "Assemble with lettuce, cheese and sauce."
    ],
    nutrition: {
      Calories: "580 kcal",
      Protein: "35g",
      Carbohydrates: "52g",
      Fat: "24g",
      Fiber: "3g",
      Sodium: "850mg"
    },
    tip: [
      "Marinate the chicken before frying for better flavor.",
      "Use breadcrumbs for an extra crispy coating.",
      "Make sure the chicken is fully cooked.",
      "Let the fried chicken rest before assembling.",
      "Toast the burger buns for a better texture."
    ]
  };


  var chickenAlfredo = {
    name: "Chicken Alfredo Pasta",
    description: "Creamy pasta with grilled chicken, parmesan cheese and garlic sauce",
    image: "imgs/Chicken-Alfredo-Pasta-1x1-1.jpg",
    rating: 4.9,
    reviews: "(420 reviews)",
    category: "Italian",
    difficulty: "Easy",
    prepTime: 15,
    cookTime: 25,
    servings: 4,
    ingredients: [
      "400g fettuccine pasta",
      "300g chicken breast",
      "200ml heavy cream",
      "50g butter",
      "3 garlic cloves",
      "80g Parmesan cheese",
      "Black pepper",
      "Fresh parsley"
    ],
    instructions: [
      "Boil the pasta until al dente.",
      "Cut the chicken into small pieces.",
      "Cook the chicken in butter until golden.",
      "Add minced garlic and cook for one minute.",
      "Pour in the cream and add Parmesan cheese.",
      "Add the cooked pasta and mix well.",
      "Garnish with parsley and serve."
    ],
    nutrition: {
      Calories: "620 kcal",
      Protein: "38g",
      Carbohydrates: "58g",
      Fat: "26g",
      Fiber: "3g",
      Sodium: "720mg"
    },
    tip: [
      "Use freshly grated Parmesan cheese.",
      "Don't boil the cream sauce for too long.",
      "Save pasta water to adjust the sauce consistency.",
      "Season the chicken before cooking.",
      "Serve immediately while the sauce is creamy."
    ]
  };


  var grilledSalmon = {
    name: "Grilled Salmon",
    description: "Fresh salmon fillet grilled with lemon, garlic and herbs",
    image: "imgs/balpm9vh8qcncederc2q.webp",
    rating: 4.7,
    reviews: "(215 reviews)",
    category: "Seafood",
    difficulty: "Medium",
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    ingredients: [
      "2 salmon fillets",
      "2 tablespoons olive oil",
      "2 garlic cloves",
      "1 lemon",
      "1 teaspoon paprika",
      "Fresh parsley",
      "Salt",
      "Black pepper"
    ],
    instructions: [
      "Preheat the grill to medium-high heat.",
      "Mix olive oil, garlic, lemon juice and spices.",
      "Brush the salmon with the prepared mixture.",
      "Place salmon on the grill.",
      "Cook until the salmon is opaque and flakes easily.",
      "Garnish with fresh parsley and lemon slices."
    ],
    nutrition: {
      Calories: "420 kcal",
      Protein: "40g",
      Carbohydrates: "5g",
      Fat: "27g",
      Fiber: "1g",
      Sodium: "480mg"
    },
    tip: [
      "Pat the salmon dry before grilling.",
      "Use fresh lemon juice for better flavor.",
      "Avoid flipping the salmon too often.",
      "Don't overcook the salmon to keep it moist.",
      "Let the salmon rest for a few minutes before serving."
    ]
  };


  var margheritaPizza = {
    name: "Margherita Pizza",
    description: "Classic Italian pizza topped with tomato sauce, mozzarella and fresh basil",
    image: "imgs/Margherita-Pizza-with-Fresh-Basil-and-Mozzarella.jpg",
    rating: 4.8,
    reviews: "(390 reviews)",
    category: "Italian",
    difficulty: "Medium",
    prepTime: 20,
    cookTime: 15,
    servings: 4,
    ingredients: [
      "300g pizza dough",
      "150g tomato sauce",
      "200g mozzarella cheese",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "1 teaspoon oregano",
      "Salt"
    ],
    instructions: [
      "Preheat the oven to its highest temperature.",
      "Roll out the pizza dough into a round shape.",
      "Spread tomato sauce evenly over the dough.",
      "Add mozzarella cheese and oregano.",
      "Bake until the crust is golden and the cheese melts.",
      "Add fresh basil leaves and olive oil before serving."
    ],
    nutrition: {
      Calories: "480 kcal",
      Protein: "21g",
      Carbohydrates: "58g",
      Fat: "18g",
      Fiber: "3g",
      Sodium: "780mg"
    },
    tip: [
      "Preheat the oven before baking the pizza.",
      "Use fresh mozzarella for better taste.",
      "Don't add too much tomato sauce.",
      "Use a hot baking surface for a crispy crust.",
      "Add fresh basil after baking."
    ]
  };


  var garlicButterSteak = {
    name: "Garlic Butter Steak",
    description: "Juicy beef steak cooked with garlic butter and fresh herbs",
    image: "imgs/Garlic-Butter-Steak-with-Parmesan-Cream-Sauce-3.webp",
    rating: 4.9,
    reviews: "(510 reviews)",
    category: "American",
    difficulty: "Medium",
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    ingredients: [
      "2 beef steak cuts",
      "2 tablespoons butter",
      "3 garlic cloves",
      "1 tablespoon olive oil",
      "Fresh rosemary",
      "Fresh thyme",
      "Salt",
      "Black pepper"
    ],
    instructions: [
      "Remove the steak from the refrigerator before cooking.",
      "Season both sides with salt and black pepper.",
      "Heat olive oil in a pan over high heat.",
      "Sear the steak on both sides.",
      "Add butter, garlic and fresh herbs.",
      "Baste the steak with melted garlic butter.",
      "Let the steak rest before slicing."
    ],
    nutrition: {
      Calories: "560 kcal",
      Protein: "46g",
      Carbohydrates: "2g",
      Fat: "40g",
      Fiber: "0g",
      Sodium: "620mg"
    },
    tip: [
      "Let the steak reach room temperature before cooking.",
      "Pat the steak dry for a better sear.",
      "Use fresh garlic and rosemary for better flavor.",
      "Baste the steak with melted garlic butter.",
      "Let the steak rest before slicing."
    ]
  };


  var chickenFajitas = {
    name: "Chicken Fajitas",
    description: "Mexican-style chicken strips with colorful bell peppers and onions",
    image: "imgs/rsw1280-bdf553ad-8fc6-44d4-ad29-ca8d18f8d121.jpg",
    rating: 4.6,
    reviews: "(275 reviews)",
    category: "Mexican",
    difficulty: "Easy",
    prepTime: 15,
    cookTime: 15,
    servings: 4,
    ingredients: [
      "500g chicken breast",
      "2 bell peppers",
      "1 large onion",
      "2 tablespoons olive oil",
      "1 teaspoon paprika",
      "1 teaspoon cumin",
      "1 teaspoon garlic powder",
      "4 flour tortillas"
    ],
    instructions: [
      "Slice the chicken into thin strips.",
      "Slice the bell peppers and onion.",
      "Season the chicken with paprika, cumin and garlic powder.",
      "Heat olive oil in a large pan.",
      "Cook the chicken until fully cooked.",
      "Add the peppers and onions.",
      "Cook until the vegetables are tender.",
      "Serve inside warm tortillas."
    ],
    nutrition: {
      Calories: "390 kcal",
      Protein: "36g",
      Carbohydrates: "32g",
      Fat: "13g",
      Fiber: "4g",
      Sodium: "650mg"
    },
    tip: [
      "Slice the chicken into equal-sized strips.",
      "Use colorful bell peppers for better presentation.",
      "Season the chicken before cooking.",
      "Cook vegetables over high heat to keep them crunchy.",
      "Warm the tortillas before serving."
    ]
  };

  meals.push(chickenFajitas, garlicButterSteak, margheritaPizza, grilledSalmon, chickenAlfredo, crispyChickenBurger);

  
}



function displayMeal(index) {

  var cartona = ''

  for (var i = index; i < index + 1; i++) {
    cartona += `
    <div class="inner-section row g-0 max-w-7xl ">

                    <div class="col-12 lg:col-5">
                        <div class="img-area h-100 position-relative">
                            <div
                                class="top-img shadow-lg d-flex gap-3 align-items-center position-absolute rounded-pill px-5 py-3">
                                <i class="fa-solid fa-star" style="color: rgb(255, 212, 59);"></i>
                                <span id="rating" class="fg-ink ">${meals[i].rating}</span>
                                <span id="reviews" class="fg-3 fw-normal fs-sm">${meals[i].reviews}</span>
                            </div>
                            <div
                                class="under-img rounded-8 p-7 shadow-lg position-absolute grid text-center grid-cols-3 ">
                                <div>
                                    <i class="fa-solid fs-xl fa-clock" style="color: rgb(255, 105, 0);"></i>
                                    <p  class="mb-0 fs-sm fg-3">Prep Time</p>
                                    <p id="prepTime" class="mb-0 fg-ink fw-bold">${meals[i].prepTime}</p>
                                </div>
                                <div>
                                    <i class="fa-solid fs-xl fa-fire-burner" style="color: rgb(251, 44, 53);"></i>
                                    <p class="mb-0 fs-sm fg-3">Cook Time</p>
                                    <p id="cookTime" class="mb-0 fg-ink fw-bold">${meals[i].cookTime}</p>
                                </div>
                                <div>
                                    <i class="fa-solid fs-xl fa-users" style="color: rgb(43, 127, 255);"></i>
                                    <p class="mb-0 fs-sm fg-3">Servings</p>
                                    <p id="servings" class="mb-0 fg-ink fw-bold">${meals[i].servings}</p>
                                </div>
                            </div>
                            <img src="${meals[i].image}" id="recipeImage"
                                class="w-100 recipe-image d-block object-fit-cover position-absolute h-100" alt="">
                        </div>
                    </div>
                    <div class="col-12 lg:col-7 content-col overflow-y-auto">
                        <div class="content-area">
                            <div class="top-content d-flex align-items-center justify-content-between mb-7">
                                <div>
                                    <div class="d-flex align-items-center gap-4 mb-4">
                                        <span id="recipeDifficulty" class="fs-xs px-4 py-1 lightgreen rounded-pill fw-semibold">${meals[i].difficulty}</span>
                                        <span id="recipeCategory" class="fs-xs px-4 py-2 blue rounded-pill fw-semibold ">${meals[i].category}</span>
                                    </div>
                                    <h3 id="recipeName" class=" mb-3 fg-ink fs-2xl fw-bolder">${meals[i].name}</h3>
                                    <p id="recipeDescription" class="fg-3">${meals[i].description}</p>
                                </div>
                                <div class="icons">
                                    <span class="pointer p-4 me-3 rounded-5">
                                        <i class="fa-solid fa-bookmark" style="color: rgb(245, 73, 0);"></i>
                                    </span>
                                    <span class="pointer p-4 rounded-5">
                                        <i class="fa-solid fa-share-nodes" style="color: rgb(245, 73, 0);"></i>
                                    </span>
                                </div>
                            </div>
                            <div class="midel-content">
                                <ul class="nav d-flex justify-content-between p-5  mb-7" id="myTab" role="tablist">
                                    <li class="nav-item" role="presentation">
                                        <button class="nav-link fw-semibold fg-secondary rounded-0 active pb-3"
                                            id="home-tab" data-bs-toggle="tab" data-bs-target="#home-tab-pane"
                                            type="button" role="tab" aria-controls="home-tab-pane"
                                            aria-selected="true"><i class="fa-solid fa-list-check" "></i>Ingredients</button>
                                    </li>
                                    <li class=" nav-item" role="presentation">
                                                <button class="nav-link fw-semibold fg-secondary rounded-0 pb-3"
                                                    id="profile-tab" data-bs-toggle="tab"
                                                    data-bs-target="#profile-tab-pane" type="button" role="tab"
                                                    aria-controls="profile-tab-pane" aria-selected="false"> <i
                                                        class="fa-solid fa-book-open" "></i>Instructions</button>
                                    </li>
                                    <li class=" nav-item" role="presentation">
                                                        <button class="nav-link fw-semibold fg-secondary rounded-0 pb-3"
                                                            id="contact-tab" data-bs-toggle="tab"
                                                            data-bs-target="#contact-tab-pane" type="button" role="tab"
                                                            aria-controls="contact-tab-pane" aria-selected="false"><i
                                                                class="fa-solid fa-chart-pie"></i> Nutrition</button>
                                    </li>
                                    <li class="nav-item" role="presentation" >
                                        <button class="nav-link fw-semibold fg-secondary rounded-0 pb-3"
                                            id="contact-tab" data-bs-toggle="tab" data-bs-target="#nav-contact2"
                                            type="button" role="tab" aria-controls="nav-contact2"
                                            aria-selected="false"><i class="fa-solid fa-lightbulb"></i> Chef's
                                            Tips</button>
                                    </li>
                                </ul>
                                <div class="tab-content" id="myTabContent">
                                    <div class="tab-pane show  rounded-7 p-7 active" id="home-tab-pane" role="tabpanel"
                                        aria-labelledby="home-tab" tabindex="0">
                                        <ul class="mb-0 p-0 over-ul overflow-y-auto" id="ingredientsList">
                                            <li class="d-flex align-items-center mb-4">
                                                <div
                                                    class="num rounded-circle d-flex justify-content-center align-items-center me-5 fw-semibold">
                                                    1</div>
                                                <span class="fg-2">${meals[i].ingredients[1]}</span>
                                            </li>
                                            <li class="d-flex align-items-center mb-4">
                                                <div
                                                    class="num rounded-circle d-flex justify-content-center align-items-center me-4 fw-semibold">
                                                    2</div>
                                                <span class="fg-2">${meals[i].ingredients[2]}</span>
                                            </li>
                                            <li class="d-flex align-items-center mb-4">
                                                <div
                                                    class="num rounded-circle d-flex justify-content-center align-items-center me-4 fw-semibold">
                                                    3</div>
                                                <span class="fg-2">${meals[i].ingredients[3]}</span>
                                            </li>
                                            <li class="d-flex align-items-center mb-4">
                                                <div
                                                    class="num rounded-circle d-flex justify-content-center align-items-center me-4 fw-semibold">
                                                    4</div>
                                                <span class="fg-2">${meals[i].ingredients[4]}</span>
                                            </li>
                                            <li class="d-flex align-items-center mb-4">
                                                <div
                                                    class="num rounded-circle d-flex justify-content-center align-items-center me-4 fw-semibold">
                                                    5</div>
                                                <span class="fg-2">${meals[i].ingredients[5]}</span>
                                            </li>
                                            <li class="d-flex align-items-center mb-4">
                                                <div
                                                    class="num rounded-circle d-flex justify-content-center align-items-center me-4 fw-semibold">
                                                    6</div>
                                                <span class="fg-2">${meals[i].ingredients[6]}</span>
                                            </li>
                                            <li class="d-flex align-items-center mb-4">
                                                <div
                                                    class="num rounded-circle d-flex justify-content-center align-items-center me-4 fw-semibold">
                                                    7</div>
                                                <span class="fg-2">${meals[i].ingredients[7]}</span>
                                            </li>
                                            <li class="d-flex align-items-center">
                                                <div
                                                    class="num rounded-circle d-flex justify-content-center align-items-center me-4 fw-semibold">
                                                    8</div>
                                                <span class="fg-2">${meals[i].ingredients[8]}</span>
                                            </li>


                                        </ul>
                                    </div>
                                    <div class="tab-pane overflow-y-auto content-col" id="profile-tab-pane"
                                        role="tabpanel" aria-labelledby="profile-tab" tabindex="0">
                                        <ul class="mb-0 p-0 over-ul overflow-y-auto" id="instructionsList">
                                            <li class="d-flex align-items-center mb-7">
                                                <div
                                                    class="num-ins rounded-8 d-flex justify-content-center align-items-center fs-lg me-5 fw-bolder">
                                                    1</div>
                                                <span class="fg-2">${meals[i].instructions[1]}</span>
                                            </li>
                                            <li class="d-flex align-items-center mb-7">
                                                <div
                                                    class="num-ins rounded-8 d-flex justify-content-center align-items-center me-5 fw-semibold">
                                                    2</div>
                                                <span class="fg-2">${meals[i].instructions[2]}</span>
                                            </li>
                                            <li class="d-flex align-items-center mb-7">
                                                <div
                                                    class="num-ins rounded-8 d-flex justify-content-center align-items-center me-5 fw-semibold">
                                                    3</div>
                                                <span class="fg-2">${meals[i].instructions[3]}</span>
                                            </li>
                                            <li class="d-flex align-items-center mb-7">
                                                <div
                                                    class="num-ins rounded-8 d-flex justify-content-center align-items-center me-5 fw-semibold">
                                                    4</div>
                                                <span class="fg-2">${meals[i].instructions[4]}</span>
                                            </li>
                                            <li class="d-flex align-items-center mb-7">
                                                <div
                                                    class="num-ins rounded-8 d-flex justify-content-center align-items-center me-5 fw-semibold">
                                                    5</div>
                                                <span class="fg-2">${meals[i].instructions[5]}</span>
                                            </li>
                                            <li class="d-flex align-items-center mb-7">
                                                <div
                                                    class="num-ins rounded-8 d-flex justify-content-center align-items-center me-5 fw-semibold">
                                                    6</div>
                                                <span class="fg-2">${meals[i].instructions[6]}</span>
                                            </li>
                                            <li class="d-flex align-items-center mb-7">
                                                <div
                                                    class="num-ins rounded-8 d-flex justify-content-center align-items-center me-5 fw-semibold">
                                                    7</div>
                                                <span class="fg-2">${meals[i].instructions[7]}</span>
                                            </li>
                                            <li class="d-flex align-items-center">
                                                <div
                                                    class="num-ins rounded-8 d-flex justify-content-center align-items-center me-5 fw-semibold">
                                                    8</div>
                                                <span class="fg-2">${meals[i].instructions[8]}</span>
                                            </li>


                                        </ul>
                                    </div>
                                    <div class="tab-pane" id="contact-tab-pane" role="tabpanel"
                                        aria-labelledby="contact-tab" tabindex="0">
                                        <div class="h-20">
                                            <div class="grid grid-cols-1 md:grid-cols-2 ">
                                                <div
                                                    class="bg-card d-flex align-items-center justify-content-between p-5 rounded-7">
                                                    <div class="d-flex gap-5 align-items-center">
                                                        <div
                                                            class="fire-icon w-40 h-40 align-items-center justify-content-center d-flex rounded-7">
                                                            <i class="fa-solid fa-fire"
                                                                style="color: rgb(245, 73, 0);"></i>
                                                        </div>
                                                        <span class="fw-medium fg-secondary" >Calories</span>
                                                    </div>
                                                    <span class="fw-bold fg-ink fs-lg" id="calories">${meals[i].nutrition.Calories}</span>
                                                </div>
                                                <div
                                                    class="bg-card d-flex align-items-center justify-content-between p-5 rounded-7">
                                                    <div class="d-flex gap-5 align-items-center">
                                                        <div
                                                            class="dumbbell-icon w-40 h-40 align-items-center justify-content-center d-flex rounded-7">
                                                            <i class="fa-solid fa-dumbbell"
                                                                style="color: rgb(19, 93, 251);"></i>
                                                        </div>
                                                        <span class="fw-medium fg-secondary">Protein</span>
                                                    </div>
                                                    <span class="fw-bold fg-ink fs-lg" id="protein">${meals[i].nutrition.Protein}</span>
                                                </div>
                                                <div
                                                    class="bg-card d-flex align-items-center justify-content-between p-5 rounded-7">
                                                    <div class="d-flex gap-5 align-items-center">
                                                        <div
                                                            class="wheat-icon w-40 h-40 align-items-center justify-content-center d-flex rounded-7">
                                                            <i class="fa-solid fa-wheat-awn"
                                                                style="color: rgb(209, 135, 0);"></i>
                                                        </div>
                                                        <span class="fw-medium fg-secondary">Carbohydrates</span>
                                                    </div>
                                                    <span class="fw-bold fg-ink fs-lg" id="carbs">${meals[i].nutrition.Carbohydrates}</span>
                                                </div>
                                                <div
                                                    class="bg-card d-flex align-items-center justify-content-between p-5 rounded-7">
                                                    <div class="d-flex gap-5 align-items-center">
                                                        <div
                                                            class="droplet-icon w-40 h-40 align-items-center justify-content-center d-flex rounded-7">
                                                            <i class="fa-solid fa-droplet"
                                                                style="color: rgb(231, 0, 11);"></i>
                                                        </div>
                                                        <span class="fw-medium fg-secondary" >Fat</span>
                                                    </div>
                                                    <span class="fw-bold fg-ink fs-lg" id="fat">${meals[i].nutrition.Fat}</span>
                                                </div>
                                                <div
                                                    class="bg-card d-flex align-items-center justify-content-between p-5 rounded-7">
                                                    <div class="d-flex gap-5 align-items-center">
                                                        <div
                                                            class="seedling-icon w-40 h-40 align-items-center justify-content-center d-flex rounded-7">
                                                            <i class="fa-solid fa-seedling"
                                                                style="color: rgb(0, 166, 62);"></i>
                                                        </div>
                                                        <span class="fw-medium fg-secondary">Fiber</span>
                                                    </div>
                                                    <span class="fw-bold fg-ink fs-lg" id="fiber">${meals[i].nutrition.Fiber}</span>
                                                </div>
                                                <div
                                                    class="bg-card d-flex align-items-center justify-content-between p-5 rounded-7">
                                                    <div class="d-flex gap-5 align-items-center">
                                                        <div
                                                            class="cube-icon w-40 h-40 align-items-center justify-content-center d-flex rounded-7">
                                                            <i class="fa-solid fa-cube"
                                                                style="color: rgb(229, 0, 118);"></i>
                                                        </div>
                                                        <span class="fw-medium fg-secondary" >Sodium</span>
                                                    </div>
                                                    <span class="fw-bold fg-ink fs-lg" id="sodium">${meals[i].nutrition.Sodium}</span>
                                                </div>

                                            </div>
                                        </div>

                                    </div>
                                    <div class="tab-pane" id="nav-contact2" role="tabpanel"
                                        aria-labelledby="nav-contact-tab2" tabindex="0">
                                        <div class="h-20" id="tipsList">
                                            <div class="card-checked d-flex align-items-center gap-3 p-5 mb-5 fg-2">
                                                <i class="fa-solid fa-circle-check"
                                                    style="color: rgb(225, 113, 0);"></i>
                                                <p class="mb-0">${meals[i].tip[1]}</p>
                                            </div>
                                            <div class="card-checked d-flex align-items-center gap-3 p-5 mb-5 fg-2">
                                                <i class="fa-solid fa-circle-check"
                                                    style="color: rgb(225, 113, 0);"></i>
                                                <p class="mb-0">${meals[i].tip[2]}</p>
                                            </div>
                                            <div class="card-checked d-flex align-items-center gap-3 p-5 mb-5 fg-2">
                                                <i class="fa-solid fa-circle-check"
                                                    style="color: rgb(225, 113, 0);"></i>
                                                <p class="mb-0">${meals[i].tip[3]}</p>
                                            </div>
                                            <div class="card-checked d-flex align-items-center gap-3 p-5 fg-2">
                                                <i class="fa-solid fa-circle-check"
                                                    style="color: rgb(225, 113, 0);"></i>
                                                <p class="mb-0">${meals[i].tip[4]}</p>
                                            </div>
                                        </div>

                                    </div>
                                </div>
                            </div>
                            <div class="bottom-content pt-7 mt-9">
                                <button id="anotherRecipe"
                                onclick="randomMeal()"
                                    class="fg-white d-flex gap-3 align-items-center py-4 px-7 fw-semibold shadow-lg"><i
                                        class="fa-solid fa-rotate"></i> <span>Try Another Recipe</span></button>
                            </div>

                        </div>
                    </div>

                </div>
    `
  }

  document.getElementById("meal").innerHTML = cartona

}
addMeals();
randomMeal();

function randomMeal() {
  displayMeal(Math.floor(Math.random() * meals.length));
}