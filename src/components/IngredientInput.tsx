import React, { useState } from "react";
import { Search, Plus, X, ChevronDown } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import { ScrollArea } from "./ui/scroll-area";
import { Card, CardContent } from "./ui/card";
import { Separator } from "./ui/separator";

interface IngredientInputProps {
  onSearch?: (ingredients: string[]) => void;
}

const IngredientInput = ({ onSearch = () => {} }: IngredientInputProps) => {
  const [inputValue, setInputValue] = useState("");
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  // Mock data for categories and common ingredients
  const categories = [
    {
      name: "Vegetables",
      ingredients: [
        "Tomato",
        "Onion",
        "Carrot",
        "Bell Pepper",
        "Spinach",
        "Broccoli",
      ],
    },
    {
      name: "Proteins",
      ingredients: ["Chicken", "Beef", "Tofu", "Eggs", "Salmon", "Shrimp"],
    },
    {
      name: "Grains",
      ingredients: ["Rice", "Pasta", "Quinoa", "Bread", "Oats"],
    },
    {
      name: "Dairy",
      ingredients: ["Milk", "Cheese", "Yogurt", "Butter", "Cream"],
    },
    {
      name: "Fruits",
      ingredients: ["Apple", "Banana", "Orange", "Strawberry", "Blueberry"],
    },
    {
      name: "Herbs & Spices",
      ingredients: [
        "Basil",
        "Oregano",
        "Cinnamon",
        "Cumin",
        "Garlic",
        "Ginger",
      ],
    },
  ];

  const commonIngredients = [
    "Salt",
    "Pepper",
    "Olive Oil",
    "Flour",
    "Sugar",
    "Butter",
    "Eggs",
    "Milk",
    "Garlic",
    "Onion",
    "Rice",
    "Pasta",
    "Chicken",
    "Beef",
    "Tomato",
    "Potato",
    "Carrot",
    "Cheese",
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);

    // Simple mock autocomplete
    if (value.trim() !== "") {
      const allIngredients = categories
        .flatMap((cat) => cat.ingredients)
        .concat(commonIngredients);
      const filtered = [...new Set(allIngredients)].filter((ing) =>
        ing.toLowerCase().includes(value.toLowerCase()),
      );
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  };

  const addIngredient = (ingredient: string) => {
    if (ingredient.trim() !== "" && !selectedIngredients.includes(ingredient)) {
      setSelectedIngredients([...selectedIngredients, ingredient]);
      setInputValue("");
      setSuggestions([]);
    }
  };

  const removeIngredient = (ingredient: string) => {
    setSelectedIngredients(
      selectedIngredients.filter((item) => item !== ingredient),
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && inputValue.trim() !== "") {
      addIngredient(inputValue);
    }
  };

  const toggleCommonIngredient = (ingredient: string, checked: boolean) => {
    if (checked) {
      addIngredient(ingredient);
    } else {
      removeIngredient(ingredient);
    }
  };

  const handleSearch = () => {
    onSearch(selectedIngredients);
  };

  return (
    <div className="w-full bg-background p-4 border-b">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">What's in your kitchen?</h2>

        <Tabs defaultValue="text" className="w-full">
          <TabsList className="mb-4">
            <TabsTrigger value="text">Text Input</TabsTrigger>
            <TabsTrigger value="categories">Browse Categories</TabsTrigger>
            <TabsTrigger value="common">Common Ingredients</TabsTrigger>
          </TabsList>

          <TabsContent value="text" className="space-y-4">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Input
                  placeholder="Type an ingredient and press Enter"
                  value={inputValue}
                  onChange={handleInputChange}
                  onKeyDown={handleKeyDown}
                  className="w-full"
                />
                {suggestions.length > 0 && (
                  <div className="absolute z-10 w-full mt-1 bg-background border rounded-md shadow-lg max-h-60 overflow-auto">
                    {suggestions.map((suggestion, index) => (
                      <div
                        key={index}
                        className="px-4 py-2 hover:bg-accent cursor-pointer"
                        onClick={() => addIngredient(suggestion)}
                      >
                        {suggestion}
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <Button onClick={() => addIngredient(inputValue)}>
                <Plus className="h-4 w-4 mr-2" /> Add
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="categories">
            <ScrollArea className="h-48">
              <div className="space-y-4">
                {categories.map((category, index) => (
                  <Card key={index}>
                    <CardContent className="p-4">
                      <div className="font-medium mb-2 flex items-center">
                        <ChevronDown className="h-4 w-4 mr-1" />
                        {category.name}
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                        {category.ingredients.map((ingredient, idx) => (
                          <div key={idx} className="flex items-center">
                            <Checkbox
                              id={`${category.name}-${idx}`}
                              checked={selectedIngredients.includes(ingredient)}
                              onCheckedChange={(checked) => {
                                if (checked) addIngredient(ingredient);
                                else removeIngredient(ingredient);
                              }}
                              className="mr-2"
                            />
                            <Label htmlFor={`${category.name}-${idx}`}>
                              {ingredient}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="common">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {commonIngredients.map((ingredient, index) => (
                <div key={index} className="flex items-center">
                  <Checkbox
                    id={`common-${index}`}
                    checked={selectedIngredients.includes(ingredient)}
                    onCheckedChange={(checked) =>
                      toggleCommonIngredient(ingredient, checked === true)
                    }
                    className="mr-2"
                  />
                  <Label htmlFor={`common-${index}`}>{ingredient}</Label>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <Separator className="my-4" />

        <div className="mt-4">
          <h3 className="text-sm font-medium mb-2">Selected Ingredients:</h3>
          <div className="flex flex-wrap gap-2 mb-4 min-h-10">
            {selectedIngredients.length > 0 ? (
              selectedIngredients.map((ingredient, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="flex items-center gap-1"
                >
                  {ingredient}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => removeIngredient(ingredient)}
                  />
                </Badge>
              ))
            ) : (
              <p className="text-muted-foreground text-sm">
                No ingredients selected yet
              </p>
            )}
          </div>
          <Button
            onClick={handleSearch}
            disabled={selectedIngredients.length === 0}
            className="w-full md:w-auto"
          >
            <Search className="h-4 w-4 mr-2" />
            Find Recipes
          </Button>
        </div>
      </div>
    </div>
  );
};

export default IngredientInput;
