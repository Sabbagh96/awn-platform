const CATEGORY_IMAGES = {
  Meals: "/photos/meal.jpg",
  Bakery: "/photos/bread.jpg",
  "Grocery Boxes": "/photos/vegetables.jpg",
};

const DEFAULT_FOOD_IMAGE = "/photos/vegetables.jpg";

export function getMealImageSrc(item) {
  const raw = (item?.image_url || "").trim();
  if (raw && raw !== "/style1.png") {
    return raw;
  }
  return CATEGORY_IMAGES[item?.food_category] || DEFAULT_FOOD_IMAGE;
}

export function handleMealImageError(e, category) {
  const img = e.currentTarget;
  if (img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = "1";
  img.src = CATEGORY_IMAGES[category] || DEFAULT_FOOD_IMAGE;
}
