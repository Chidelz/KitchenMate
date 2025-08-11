import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Filter, Percent } from "lucide-react";
import RecipeCard from "./RecipeCard";

interface Recipe {
  id: string;
  title: string;
  image: string;
  prepTime: number;
  matchPercentage: number;
  cuisine: string;
  dietaryTags: string[];
  instructions: string[];
  ingredients: {
    name: string;
    quantity: string;
  }[];
  nutritionalInfo: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
}

interface RecipeResultsProps {
  recipes?: Recipe[];
  almostThereRecipes?: Recipe[];
}

const RecipeResults = ({
  recipes = mockRecipes,
  almostThereRecipes = mockAlmostThereRecipes,
}: RecipeResultsProps) => {
  const [activeTab, setActiveTab] = useState("perfect-match");
  const [searchQuery, setSearchQuery] = useState("");
  const [cuisineFilter, setCuisineFilter] = useState("");
  const [maxPrepTime, setMaxPrepTime] = useState(60);
  const [dietaryFilter, setDietaryFilter] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  // Filter recipes based on search and filters
  const filterRecipes = (recipeList: Recipe[]) => {
    return recipeList.filter((recipe) => {
      // Search query filter
      if (
        searchQuery &&
        !recipe.title.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false;
      }

      // Cuisine filter
      if (cuisineFilter && recipe.cuisine !== cuisineFilter) {
        return false;
      }

      // Prep time filter
      if (recipe.prepTime > maxPrepTime) {
        return false;
      }

      // Dietary filter
      if (dietaryFilter && !recipe.dietaryTags.includes(dietaryFilter)) {
        return false;
      }

      return true;
    });
  };

  const filteredPerfectMatches = filterRecipes(recipes);
  const filteredAlmostThere = filterRecipes(almostThereRecipes);

  return (
    <div className="w-full bg-background p-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold">Recipe Results</h2>

        <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
          <div className="relative w-full md:w-64">
            <Input
              placeholder="Search recipes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pr-10"
            />
          </div>

          <Button
            variant="outline"
            size="icon"
            onClick={() => setShowFilters(!showFilters)}
            className="h-9 w-9"
          >
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {showFilters && (
        <div className="mb-6 p-4 border rounded-lg bg-muted/20 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Cuisine Type</label>
              <Select value={cuisineFilter} onValueChange={setCuisineFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Cuisines" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Cuisines</SelectItem>
                  <SelectItem value="Italian">Italian</SelectItem>
                  <SelectItem value="Mexican">Mexican</SelectItem>
                  <SelectItem value="Asian">Asian</SelectItem>
                  <SelectItem value="Mediterranean">Mediterranean</SelectItem>
                  <SelectItem value="American">American</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Max Preparation Time: {maxPrepTime} min
              </label>
              <Slider
                value={[maxPrepTime]}
                min={10}
                max={120}
                step={5}
                onValueChange={(value) => setMaxPrepTime(value[0])}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Dietary Restrictions
              </label>
              <Select value={dietaryFilter} onValueChange={setDietaryFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="None" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">None</SelectItem>
                  <SelectItem value="Vegetarian">Vegetarian</SelectItem>
                  <SelectItem value="Vegan">Vegan</SelectItem>
                  <SelectItem value="Gluten-Free">Gluten-Free</SelectItem>
                  <SelectItem value="Dairy-Free">Dairy-Free</SelectItem>
                  <SelectItem value="Keto">Keto</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex justify-end">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearchQuery("");
                setCuisineFilter("");
                setMaxPrepTime(60);
                setDietaryFilter("");
              }}
            >
              Reset Filters
            </Button>
          </div>
        </div>
      )}

      <Tabs
        defaultValue="perfect-match"
        value={activeTab}
        onValueChange={setActiveTab}
        className="w-full"
      >
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="perfect-match" className="relative">
            Perfect Match
            <Badge
              variant="secondary"
              className="ml-2 absolute right-2 top-1/2 transform -translate-y-1/2 md:static md:transform-none"
            >
              {filteredPerfectMatches.length}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="almost-there" className="relative">
            Almost There
            <Badge
              variant="secondary"
              className="ml-2 absolute right-2 top-1/2 transform -translate-y-1/2 md:static md:transform-none"
            >
              {filteredAlmostThere.length}
            </Badge>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="perfect-match" className="mt-0">
          {filteredPerfectMatches.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPerfectMatches.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                No perfect match recipes found with your current filters.
              </p>
              <Button
                variant="link"
                onClick={() => {
                  setSearchQuery("");
                  setCuisineFilter("");
                  setMaxPrepTime(60);
                  setDietaryFilter("");
                }}
              >
                Clear filters
              </Button>
            </div>
          )}
        </TabsContent>

        <TabsContent value="almost-there" className="mt-0">
          {filteredAlmostThere.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAlmostThere.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                No "almost there" recipes found with your current filters.
              </p>
              <Button
                variant="link"
                onClick={() => {
                  setSearchQuery("");
                  setCuisineFilter("");
                  setMaxPrepTime(60);
                  setDietaryFilter("");
                }}
              >
                Clear filters
              </Button>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

// Mock data for development
const mockRecipes: Recipe[] = [
  {
    id: "1",
    title: "Spaghetti Aglio e Olio",
    image:
      "https://images.unsplash.com/photo-1589227365533-cee630bd59bd?w=600&q=80",
    prepTime: 20,
    matchPercentage: 100,
    cuisine: "Italian",
    dietaryTags: ["Vegetarian"],
    instructions: [
      "Boil pasta according to package instructions.",
      "In a pan, heat olive oil and add sliced garlic.",
      "Add red pepper flakes and cook until garlic is golden.",
      "Toss with cooked pasta and garnish with parsley.",
    ],
    ingredients: [
      { name: "Spaghetti", quantity: "200g" },
      { name: "Garlic", quantity: "4 cloves" },
      { name: "Olive oil", quantity: "1/4 cup" },
      { name: "Red pepper flakes", quantity: "1 tsp" },
      { name: "Parsley", quantity: "2 tbsp" },
    ],
    nutritionalInfo: {
      calories: 450,
      protein: 10,
      carbs: 65,
      fat: 15,
    },
  },
  {
    id: "2",
    title: "Avocado Toast",
    image:
      "https://images.unsplash.com/photo-1588137378633-dea1336ce1e2?w=600&q=80",
    prepTime: 10,
    matchPercentage: 100,
    cuisine: "American",
    dietaryTags: ["Vegetarian", "Vegan"],
    instructions: [
      "Toast bread until golden and crisp.",
      "Mash avocado in a bowl and season with salt and pepper.",
      "Spread avocado on toast and top with red pepper flakes.",
    ],
    ingredients: [
      { name: "Bread", quantity: "2 slices" },
      { name: "Avocado", quantity: "1 medium" },
      { name: "Salt", quantity: "to taste" },
      { name: "Pepper", quantity: "to taste" },
      { name: "Red pepper flakes", quantity: "pinch" },
    ],
    nutritionalInfo: {
      calories: 320,
      protein: 8,
      carbs: 30,
      fat: 22,
    },
  },
  {
    id: "3",
    title: "Vegetable Stir Fry",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80",
    prepTime: 25,
    matchPercentage: 100,
    cuisine: "Asian",
    dietaryTags: ["Vegetarian", "Vegan", "Gluten-Free"],
    instructions: [
      "Heat oil in a wok or large pan.",
      "Add garlic and ginger, stir for 30 seconds.",
      "Add vegetables and stir fry for 5-7 minutes.",
      "Add soy sauce and sesame oil, toss to combine.",
    ],
    ingredients: [
      { name: "Mixed vegetables", quantity: "4 cups" },
      { name: "Garlic", quantity: "2 cloves" },
      { name: "Ginger", quantity: "1 tbsp" },
      { name: "Soy sauce", quantity: "2 tbsp" },
      { name: "Sesame oil", quantity: "1 tsp" },
    ],
    nutritionalInfo: {
      calories: 220,
      protein: 6,
      carbs: 25,
      fat: 12,
    },
  },
];

const mockAlmostThereRecipes: Recipe[] = [
  {
    id: "4",
    title: "Mushroom Risotto",
    image:
      "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&q=80",
    prepTime: 40,
    matchPercentage: 85,
    cuisine: "Italian",
    dietaryTags: ["Vegetarian"],
    instructions: [
      "Sauté onions and garlic in butter until translucent.",
      "Add mushrooms and cook until soft.",
      "Add rice and toast for 2 minutes.",
      "Gradually add warm broth, stirring constantly until rice is cooked.",
      "Stir in parmesan cheese and season with salt and pepper.",
    ],
    ingredients: [
      { name: "Arborio rice", quantity: "1 cup" },
      { name: "Mushrooms", quantity: "200g" },
      { name: "Onion", quantity: "1 medium" },
      { name: "Garlic", quantity: "2 cloves" },
      { name: "Vegetable broth", quantity: "4 cups" },
      { name: "Parmesan cheese", quantity: "1/2 cup" },
    ],
    nutritionalInfo: {
      calories: 380,
      protein: 12,
      carbs: 60,
      fat: 10,
    },
  },
  {
    id: "5",
    title: "Greek Salad",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&q=80",
    prepTime: 15,
    matchPercentage: 90,
    cuisine: "Mediterranean",
    dietaryTags: ["Vegetarian", "Gluten-Free"],
    instructions: [
      "Combine cucumber, tomatoes, red onion, and olives in a bowl.",
      "Whisk together olive oil, lemon juice, oregano, salt, and pepper.",
      "Pour dressing over salad and toss.",
      "Top with feta cheese and serve.",
    ],
    ingredients: [
      { name: "Cucumber", quantity: "1 large" },
      { name: "Tomatoes", quantity: "2 medium" },
      { name: "Red onion", quantity: "1/2 medium" },
      { name: "Kalamata olives", quantity: "1/2 cup" },
      { name: "Feta cheese", quantity: "100g" },
      { name: "Olive oil", quantity: "3 tbsp" },
      { name: "Lemon juice", quantity: "2 tbsp" },
      { name: "Oregano", quantity: "1 tsp" },
    ],
    nutritionalInfo: {
      calories: 280,
      protein: 8,
      carbs: 12,
      fat: 22,
    },
  },
  {
    id: "6",
    title: "Black Bean Tacos",
    image:
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&q=80",
    prepTime: 25,
    matchPercentage: 80,
    cuisine: "Mexican",
    dietaryTags: ["Vegetarian", "Vegan"],
    instructions: [
      "Heat oil in a pan and sauté onions and garlic.",
      "Add black beans, cumin, and chili powder. Cook for 5 minutes.",
      "Warm tortillas in a separate pan.",
      "Fill tortillas with bean mixture and top with avocado, salsa, and cilantro.",
    ],
    ingredients: [
      { name: "Black beans", quantity: "1 can" },
      { name: "Corn tortillas", quantity: "6" },
      { name: "Onion", quantity: "1 small" },
      { name: "Garlic", quantity: "2 cloves" },
      { name: "Avocado", quantity: "1" },
      { name: "Salsa", quantity: "1/2 cup" },
      { name: "Cilantro", quantity: "1/4 cup" },
      { name: "Cumin", quantity: "1 tsp" },
      { name: "Chili powder", quantity: "1 tsp" },
    ],
    nutritionalInfo: {
      calories: 350,
      protein: 12,
      carbs: 45,
      fat: 14,
    },
  },
];

export default RecipeResults;
