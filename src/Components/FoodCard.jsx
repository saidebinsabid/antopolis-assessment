import React from "react";
import { Link } from "react-router";

const FoodCard = ({ foodItem }) => {
  const { _id, name, price, Categories, photo } = foodItem;
  return (
    <div className="card bg-base-100 shadow-sm">
      <figure>
        <img src={photo} alt="Shoes" />
      </figure>
      <div className="p-6">
        <div className="flex justify-between items-center">
          <h2 className="card-title">{name}</h2>
          <span className="badge bg-[#F03328] text-white">{Categories}</span>
        </div>
        <div className="flex justify-between mt-8">
          <div className="rating rating-sm flex gap-2">
            <input
              type="radio"
              className="mask mask-star-2 bg-orange-400"
              checked
              readOnly
            />
            <input
              type="radio"
              className="mask mask-star-2 bg-orange-400"
              checked
              readOnly
            />
            <input
              type="radio"
              className="mask mask-star-2 bg-orange-400"
              checked
              readOnly
            />
            <input
              type="radio"
              className="mask mask-star-2 bg-orange-400"
              checked
              readOnly
            />
            <input
              type="radio"
              className="mask mask-star-2 bg-orange-400"
              checked
              readOnly
            />
          </div>
          <span className="font-bold text-xl">${price}</span>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
