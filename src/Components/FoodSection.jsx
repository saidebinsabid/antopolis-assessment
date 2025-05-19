import React, { useEffect, useState } from "react";
import FoodCard from "./FoodCard";

const FoodSection = () => {
  const [foods, setFoods] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  const categories = ["All", "Breakfast", "Lunch", "Dinner"];

  useEffect(() => {
    setLoading(true);
    const fetchData = async () => {
      try {
        const res = await fetch(
          selectedCategory === "All"
            ? "https://antopolis-assessment-server.vercel.app/foods"
            : `https://antopolis-assessment-server.vercel.app/foods?category=${selectedCategory}`
        );
        const data = await res.json();
        setFoods(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching foods:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, [selectedCategory]);

  return (
    <div className="w-11/12 mx-auto my-24 bg-white">
      <div className="text-center">
        <h2 className="text-4xl font-bold">Our Best Seller Dishes</h2>
        <p className="text-gray-500 mt-2">
          Our fresh garden salad is a light and refreshing option. It features a{" "}
          <br />
          mix of crisp lettuce, juicy tomatoes all tossed in your choice of{" "}
          <br />
          dressing.
        </p>
      </div>

      {/* Category Buttons */}
      <div className="flex justify-between mt-8 flex-wrap gap-4">
        <div className="flex flex-wrap gap-4">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`btn rounded-full px-6 transition-colors duration-200 ${
                selectedCategory === cat
                  ? "bg-black text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-300"
              }`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-4">
          <a
            href="/addFood"
            className="btn rounded-full px-6 bg-black text-white"
          >
            Add Food
          </a>
          <button className="btn rounded-full px-6">Add Category</button>
        </div>
      </div>

      {/* Food Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
        {loading ? (
          <div className="col-span-3 flex justify-center items-center py-10">
            <span className="loading loading-spinner loading-lg text-red-500"></span>
          </div>
        ) : foods.length === 0 ? (
          <p className="text-center col-span-3">
            No food found in this category.
          </p>
        ) : (
          foods.map((foodItem) => (
            <FoodCard key={foodItem._id} foodItem={foodItem} />
          ))
        )}
      </div>
    </div>
  );
};

export default FoodSection;
