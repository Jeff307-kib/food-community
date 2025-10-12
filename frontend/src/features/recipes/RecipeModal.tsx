import React, { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogOverlay,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  useGetTagsQuery,
  useGetCuisinesQuery,
  useAddRecipeMutation,
  useEditRecipeMutation,
} from "@/api/apiSlice";
import type { Recipe } from "@/types/recipes.d";

interface RecipeModalProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  recipe?: Recipe;
}

export default function RecipeModal({
  open,
  setOpen,
  recipe,
}: RecipeModalProps) {
  const { data: tagsData } = useGetTagsQuery();
  const { data: cuisinesData } = useGetCuisinesQuery();

  const isEdit = !!recipe;

  // Form states
  const [title, setTitle] = useState("");
  const [cookTime, setCookTime] = useState("");
  const [servings, setServings] = useState<number | "">("");
  const [cuisine, setCuisine] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [vegan, setVegan] = useState("");
  const [difficulty, setDifficulty] = useState("Easy");
  const [description, setDescription] = useState("");
  const [notes, setNotes] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [formError, setFormError] = useState("");

  // Ingredients & Steps
  const [ingredients, setIngredients] = useState<
    { name: string; quantity: string }[]
  >([{ name: "", quantity: "" }]);
  const [steps, setSteps] = useState<string[]>([""]);

  // Ingredients handlers
  const addIngredient = () =>
    setIngredients([...ingredients, { name: "", quantity: "" }]);
  const updateIngredient = (
    index: number,
    field: "name" | "quantity",
    value: string
  ) => {
    const newIngredients = [...ingredients];
    newIngredients[index][field] = value;
    setIngredients(newIngredients);
  };
  const removeIngredient = (index: number) =>
    setIngredients(ingredients.filter((_, i) => i !== index));

  // Steps handlers
  const addStep = () => setSteps([...steps, ""]);
  const updateStep = (index: number, value: string) => {
    const newSteps = [...steps];
    newSteps[index] = value;
    setSteps(newSteps);
  };
  const removeStep = (index: number) =>
    setSteps(steps.filter((_, i) => i !== index));

  // Styles
  const inputClasses =
    "rounded-lg border border-input focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-colors";
  const labelClasses = "font-medium text-sm text-foreground";

  // Mutations
  const [addRecipe, { isLoading: addLoading }] = useAddRecipeMutation();
  const [editRecipe, { isLoading: editLoading }] = useEditRecipeMutation();

  // Prefill form if editing
  useEffect(() => {
    if (recipe) {
      setTitle(recipe.title || "");
      setCookTime(recipe.cook_time?.toString() || "");
      setServings(recipe.servings || "");
      setCuisine(String(recipe.cuisine_id) || "");

      // Tags
      setTags(recipe.tags ? recipe.tags.map((tag) => tag.id) : []);

      // Vegan
      setVegan(
        recipe.vegan === true ? "yes" : recipe.vegan === false ? "no" : ""
      );

      setDifficulty(recipe.difficulty || "Easy");
      setDescription(recipe.description || "");
      setNotes(recipe.notes || "");

      // Parse ingredients and steps safely
      try {
        setIngredients(
          recipe.ingredients
            ? Array.isArray(recipe.ingredients)
              ? recipe.ingredients
              : JSON.parse(recipe.ingredients)
            : [{ name: "", quantity: "" }]
        );
      } catch {
        setIngredients([{ name: "", quantity: "" }]);
      }

      try {
        setSteps(
          recipe.steps
            ? Array.isArray(recipe.steps)
              ? recipe.steps
              : JSON.parse(recipe.steps)
            : [""]
        );
      } catch {
        setSteps([""]);
      }

      setImage(null);
      setFormError("");
    } else {
      // Reset for add
      setTitle("");
      setCookTime("");
      setServings("");
      setCuisine("");
      setTags([]);
      setVegan("");
      setDifficulty("Easy");
      setDescription("");
      setNotes("");
      setIngredients([{ name: "", quantity: "" }]);
      setSteps([""]);
      setImage(null);
      setFormError("");
    }
  }, [recipe, open]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title || !cookTime || !servings || !cuisine || !description || !image) {
      setFormError("Please fill in all required fields");
      return;
    }

    const formData = new FormData();
    formData.append("cuisine_id", cuisine);
    formData.append("title", title);
    formData.append("cookTime", cookTime);
    formData.append("tags", JSON.stringify(tags));
    formData.append("vegan", vegan);
    formData.append("difficulty", difficulty);
    formData.append("description", description);
    formData.append("servings", servings.toString());
    formData.append("ingredients", JSON.stringify(ingredients));
    formData.append("steps", JSON.stringify(steps));
    formData.append("notes", notes);
    if (image) formData.append("image", image);

    try {
      if (isEdit && recipe?.id) {
        formData.append("recipeId", recipe.id)
        await editRecipe(formData).unwrap();
        console.log("Recipe updated!");
      } else {
        await addRecipe(formData).unwrap();
        console.log("Recipe added!");
      }
      setOpen(false);
    } catch (err) {
      console.error(err);
      if (err && typeof err === "object" && "data" in err) {
        const typedErr = err as { data?: { error?: string } };
        setFormError(typedErr.data?.error || "Something went wrong!");
      } else {
        setFormError("Something went wrong!");
      }
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogOverlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40" />
      <DialogContent className="fixed z-50 top-1/2 left-1/2 w-[95%] max-w-3xl -translate-x-1/2 -translate-y-1/2 rounded-xl bg-card p-8 shadow-2xl animate-in fade-in-90 zoom-in-95 overflow-y-auto max-h-[90vh]">
        <DialogHeader className="text-center space-y-2">
          <DialogTitle className="text-food text-3xl font-extrabold">
            {isEdit ? "Edit Recipe" : "Add New Recipe"}
          </DialogTitle>
          <DialogDescription className="text-base text-muted-foreground">
            Fill in the details below to{" "}
            {isEdit ? "update your recipe" : "create your recipe"}.
          </DialogDescription>
        </DialogHeader>

        {formError && (
          <p className="text-destructive text-sm mb-4">{formError}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label htmlFor="title" className={labelClasses}>
                Recipe Title
              </Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Thai Green Curry"
                className={inputClasses}
                required
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor="cookTime" className={labelClasses}>
                Cook Time (minutes)
              </Label>
              <Input
                id="cookTime"
                value={cookTime}
                onChange={(e) => setCookTime(e.target.value)}
                placeholder="e.g. 30"
                type="number"
                className={inputClasses}
                required
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor="servings" className={labelClasses}>
                Servings
              </Label>
              <Input
                id="servings"
                value={servings}
                onChange={(e) => setServings(Number(e.target.value))}
                type="number"
                placeholder="e.g. 4"
                className={inputClasses}
                required
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor="cuisine" className={labelClasses}>
                Cuisine
              </Label>
              <Select value={cuisine} onValueChange={(val) => setCuisine(val)}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select cuisine" />
                </SelectTrigger>
                <SelectContent>
                  {cuisinesData?.data.map((cuisine) => (
                    <SelectItem key={cuisine.id} value={String(cuisine.id)}>
                      {cuisine.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Tags */}
          <div className="space-y-1">
            <Label className={labelClasses}>Tags</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="flex items-center justify-between w-full"
                >
                  <span>
                    {tags.length > 0
                      ? `${tags.length} tag(s) selected`
                      : "Select Tags"}
                  </span>
                  <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </PopoverTrigger>

              <PopoverContent
                align="start"
                className="w-[var(--radix-popover-trigger-width)]"
                style={
                  {
                    "--radix-popover-trigger-width": "100%",
                  } as React.CSSProperties
                }
              >
                <div className="flex flex-col p-2 space-y-1 max-h-48 overflow-y-auto">
                  {tagsData?.data.map((tag) => (
                    <div
                      key={tag.id}
                      className="flex items-center justify-between px-2 py-1 rounded-md cursor-pointer hover:bg-gray-100"
                    >
                      <Checkbox
                        id={tag.id}
                        checked={tags.includes(tag.id)}
                        onCheckedChange={(checked) => {
                          if (checked) setTags([...tags, tag.id]);
                          else setTags(tags.filter((t) => t !== tag.id));
                        }}
                      />
                      <Label
                        htmlFor={tag.id}
                        className="text-sm font-medium w-full px-2 cursor-pointer"
                      >
                        {tag.name}
                      </Label>
                    </div>
                  ))}
                </div>
              </PopoverContent>
            </Popover>
          </div>

          {/* Vegan */}
          <div className="space-y-1">
            <Label className={labelClasses}>Vegan</Label>
            <RadioGroup
              value={vegan}
              onValueChange={setVegan}
              className="flex space-x-4"
              required
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="yes" id="vegan-yes" />
                <Label htmlFor="vegan-yes">Yes</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="no" id="vegan-no" />
                <Label htmlFor="vegan-no">No</Label>
              </div>
            </RadioGroup>
          </div>

          {/* Difficulty */}
          <div className="space-y-1">
            <Label className={labelClasses}>Difficulty</Label>
            <RadioGroup
              value={difficulty}
              onValueChange={setDifficulty}
              className="flex space-x-6"
              required
            >
              {["Easy", "Medium", "Hard"].map((level) => (
                <div key={level} className="flex items-center space-x-2">
                  <RadioGroupItem value={level} id={`difficulty-${level}`} />
                  <Label htmlFor={`difficulty-${level}`}>{level}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          {/* Description */}
          <div className="space-y-1">
            <Label htmlFor="description" className={labelClasses}>
              Description
            </Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short teaser about your recipe..."
              className={inputClasses}
              rows={2}
              required
            />
          </div>

          {/* Ingredients */}
          <div className="space-y-2">
            <Label className={labelClasses}>Ingredients</Label>
            {ingredients.map((ing, idx) => (
              <div key={idx} className="flex gap-2">
                <Input
                  placeholder="Ingredient"
                  value={ing.name}
                  onChange={(e) =>
                    updateIngredient(idx, "name", e.target.value)
                  }
                  className={inputClasses}
                  required
                />
                <Input
                  placeholder="Quantity"
                  value={ing.quantity}
                  onChange={(e) =>
                    updateIngredient(idx, "quantity", e.target.value)
                  }
                  className={inputClasses}
                  required
                />
                {idx > 0 && (
                  <Button
                    variant="destructive"
                    onClick={() => removeIngredient(idx)}
                  >
                    Remove
                  </Button>
                )}
              </div>
            ))}
            <Button variant="outline" onClick={addIngredient}>
              + Add Ingredient
            </Button>
          </div>

          {/* Steps */}
          <div className="space-y-2">
            <Label className={labelClasses}>Steps</Label>
            {steps.map((step, idx) => (
              <div key={idx} className="flex gap-2">
                <Input
                  placeholder={`Step ${idx + 1}`}
                  value={step}
                  onChange={(e) => updateStep(idx, e.target.value)}
                  className={inputClasses}
                  required
                />
                {idx > 0 && (
                  <Button variant="destructive" onClick={() => removeStep(idx)}>
                    Remove
                  </Button>
                )}
              </div>
            ))}
            <Button variant="outline" onClick={addStep}>
              + Add Step
            </Button>
          </div>

          {/* Notes */}
          <div className="space-y-1">
            <Label htmlFor="notes" className={labelClasses}>
              Notes
            </Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any additional notes..."
              className={inputClasses}
              rows={2}
            />
          </div>

          {/* Image */}
          <div className="space-y-1">
            <Label htmlFor="image" className={labelClasses}>
              Upload Image
            </Label>
            <Input
              id="image"
              type="file"
              accept="image/*"
              onChange={(e) => e.target.files && setImage(e.target.files[0])}
              className={inputClasses}
              required
            />
          </div>

          <Button className="w-full h-12 text-lg font-bold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors mt-6">
            {isEdit
              ? editLoading
                ? "Updating..."
                : "Update Recipe"
              : addLoading
              ? "Adding..."
              : "Add Recipe"}
          </Button>
        </form>

        <DialogFooter className="mt-4 flex flex-col items-center gap-3 w-full">
          <p className="text-sm text-muted-foreground text-center w-full">
            All fields marked are required.
          </p>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
