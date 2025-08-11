import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, ChevronDown, ChevronUp, Percent } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

interface RecipeCardProps {
  id?: string;
  title?: string;
  image?: string;
  prepTime?: number;
  matchPercentage?: number;
  instructions?: string[];
  ingredients?: {
    name: string;
    quantity: string;
    unit: string;
  }[];
  nutritionalInfo?: {
    calories?: number;
    protein?: number;
    carbs?: number;
    fat?: number;
  };
}

const RecipeCard = ({
  id = "recipe-1",
  title = "Pasta Primavera",
  image = "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=500&q=80",
  prepTime = 30,
  matchPercentage = 100,
  instructions = [
    "Boil pasta according to package instructions.",
    "Sauté vegetables in olive oil until tender.",
    "Combine pasta and vegetables, add sauce.",
    "Garnish with fresh herbs and serve.",
  ],
  ingredients = [
    { name: "Pasta", quantity: "8", unit: "oz" },
    { name: "Bell Peppers", quantity: "2", unit: "" },
    { name: "Zucchini", quantity: "1", unit: "medium" },
    { name: "Olive Oil", quantity: "2", unit: "tbsp" },
    { name: "Garlic", quantity: "3", unit: "cloves" },
    { name: "Parmesan", quantity: "1/4", unit: "cup" },
  ],
  nutritionalInfo = {
    calories: 380,
    protein: 12,
    carbs: 58,
    fat: 14,
  },
}: RecipeCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <Card className="w-full max-w-sm bg-white overflow-hidden h-full flex flex-col">
      <div className="relative">
        <div className="absolute top-2 right-2">
          <Badge
            variant="secondary"
            className="flex items-center gap-1 bg-white/90"
          >
            <Percent className="h-3 w-3" />
            <span>{matchPercentage}% Match</span>
          </Badge>
        </div>
        <img src={image} alt={title} className="w-full h-48 object-cover" />
      </div>

      <CardHeader className="pb-2">
        <CardTitle className="text-xl">{title}</CardTitle>
        <CardDescription className="flex items-center gap-1">
          <Clock className="h-4 w-4" /> {prepTime} minutes
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-grow">
        <Collapsible
          open={isExpanded}
          onOpenChange={setIsExpanded}
          className="w-full"
        >
          <CollapsibleTrigger asChild>
            <Button
              variant="ghost"
              className="w-full flex items-center justify-center gap-2 mt-2"
            >
              {isExpanded ? "Hide Details" : "Show Details"}
              {isExpanded ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </Button>
          </CollapsibleTrigger>

          <CollapsibleContent className="mt-4 space-y-4">
            <div>
              <h4 className="font-medium mb-2">Ingredients:</h4>
              <ul className="list-disc pl-5 space-y-1">
                {ingredients.map((ingredient, index) => (
                  <li key={`${id}-ingredient-${index}`}>
                    {ingredient.quantity} {ingredient.unit} {ingredient.name}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-medium mb-2">Instructions:</h4>
              <ol className="list-decimal pl-5 space-y-2">
                {instructions.map((step, index) => (
                  <li key={`${id}-step-${index}`}>{step}</li>
                ))}
              </ol>
            </div>

            <div>
              <h4 className="font-medium mb-2">Nutritional Information:</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>Calories: {nutritionalInfo.calories}</div>
                <div>Protein: {nutritionalInfo.protein}g</div>
                <div>Carbs: {nutritionalInfo.carbs}g</div>
                <div>Fat: {nutritionalInfo.fat}g</div>
              </div>
            </div>
          </CollapsibleContent>
        </Collapsible>
      </CardContent>

      <CardFooter className="pt-0">
        <Button className="w-full">Save Recipe</Button>
      </CardFooter>
    </Card>
  );
};

export default RecipeCard;
