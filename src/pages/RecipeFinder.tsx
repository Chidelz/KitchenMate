import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Search, Clock, Percent, Filter } from "lucide-react";
import IngredientInput from "@/components/IngredientInput";
import RecipeResults from "@/components/RecipeResults";

const RecipeFinder = () => {
  const [activeTab, setActiveTab] = useState("perfect-match");
  const [filters, setFilters] = useState({
    cuisine: "",
    prepTime: "",
    dietary: "",
  });

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-primary mb-2">
          Reverse Recipe Finder
        </h1>
        <p className="text-muted-foreground">
          Enter ingredients you have on hand and discover recipes you can make
          without a trip to the grocery store.
        </p>
      </header>

      {/* Ingredient Input Section */}
      <section className="mb-8">
        <IngredientInput />
      </section>

      <Separator className="my-8" />

      {/* Filters Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <h2 className="text-2xl font-semibold">Recipe Results</h2>

        <div className="flex flex-wrap gap-3 items-center">
          <div className="flex items-center gap-2">
            <Select
              value={filters.cuisine}
              onValueChange={(value) => handleFilterChange("cuisine", value)}
            >
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Cuisine" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="italian">Italian</SelectItem>
                <SelectItem value="mexican">Mexican</SelectItem>
                <SelectItem value="asian">Asian</SelectItem>
                <SelectItem value="american">American</SelectItem>
                <SelectItem value="mediterranean">Mediterranean</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <Select
              value={filters.prepTime}
              onValueChange={(value) => handleFilterChange("prepTime", value)}
            >
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Prep Time" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="quick">Under 15 min</SelectItem>
                <SelectItem value="medium">15-30 min</SelectItem>
                <SelectItem value="long">Over 30 min</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <Select
              value={filters.dietary}
              onValueChange={(value) => handleFilterChange("dietary", value)}
            >
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Dietary" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="vegetarian">Vegetarian</SelectItem>
                <SelectItem value="vegan">Vegan</SelectItem>
                <SelectItem value="gluten-free">Gluten Free</SelectItem>
                <SelectItem value="dairy-free">Dairy Free</SelectItem>
                <SelectItem value="keto">Keto</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Tabs for Perfect Match and Almost There */}
      <Tabs
        defaultValue="perfect-match"
        className="w-full"
        onValueChange={setActiveTab}
      >
        <TabsList className="mb-6">
          <TabsTrigger
            value="perfect-match"
            className="flex items-center gap-2"
          >
            <Percent className="h-4 w-4" /> Perfect Match
          </TabsTrigger>
          <TabsTrigger value="almost-there" className="flex items-center gap-2">
            <Clock className="h-4 w-4" /> Almost There
          </TabsTrigger>
        </TabsList>

        <TabsContent value="perfect-match">
          <RecipeResults type="perfect-match" filters={filters} />
        </TabsContent>

        <TabsContent value="almost-there">
          <RecipeResults type="almost-there" filters={filters} />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default RecipeFinder;
