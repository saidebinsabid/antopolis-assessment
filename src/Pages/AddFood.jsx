import React from "react";
import Swal from "sweetalert2";
import { RiArrowLeftDoubleLine } from "react-icons/ri";
import { Link } from "react-router";
const AddFood = () => {
  const handleAddFood = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const newFoodData = Object.fromEntries(formData.entries());
    // console.log(newFoodData);

    // Send Food data in DataBase
    fetch("https://antopolis-assessment-server.vercel.app/foods", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newFoodData),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          Swal.fire({
            title: "Coffee Added Successfully!",
            icon: "success",
            draggable: true,
          });
        }
      });
  };
  return (
    <div>
      <div className="w-11/12 mx-auto my-24">
        <div className="mt-8 text-xl text-blue-500 flex items-center">
          <RiArrowLeftDoubleLine />
          <Link to="/">Back Home</Link>
        </div>
        <div className="p-12 text-center">
          <h1 className="text-6xl">Add Food</h1>
          <p>
            Our restaurant management system allows you to easily add new food
            items to the menu at any time. Whether you're introducing a seasonal
            special, a new chef’s recipe, or updating your regular offerings,
            the system makes it simple to manage and display these items. You
            can include names, prices, descriptions, and images to ensure your
            customers always see the latest and most delicious options
            available.
          </p>
        </div>
        <form onSubmit={handleAddFood}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
              <label className="label">Name</label>
              <input
                type="text"
                name="name"
                className="input w-full"
                placeholder="Enter Food Name"
              />
            </fieldset>

            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
              <label className="label">Price</label>
              <input
                type="text"
                name="price"
                className="input w-full"
                placeholder="Enter Food Price"
              />
            </fieldset>

            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
              <label className="label">Categories</label>
              <input
                type="text"
                name="Categories"
                className="input w-full"
                placeholder="Enter Food Categories"
              />
            </fieldset>

            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
              <label className="label">Photo</label>
              <input
                type="text"
                name="photo"
                className="input w-full"
                placeholder="Enter Photo URL"
              />
            </fieldset>
          </div>

          <input className="btn w-full" type="submit" value="Add Food" />
        </form>
      </div>
    </div>
  );
};

export default AddFood;
