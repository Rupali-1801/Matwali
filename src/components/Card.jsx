import React from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import { AddItem } from "../redux/CartSlice";

function Card({ name, image, id, price, type }) {
    const dispatch = useDispatch();

    const handleAddToCart = () => {
        dispatch(AddItem({ id, name, price, image, qty: 1 }));
        toast.success("Item added");
    };

    return (
        <div className="w-[250px] h-[330px] bg-white p-3 rounded-lg flex flex-col gap-3 shadow-lg">
            {/* Image */}
            <div className="h-[220px] w-full overflow-hidden rounded-lg">
                <img src={image} alt={name} className="w-full h-full object-cover" />
            </div>

            {/* Food Name */}
            <div className="text-xl font-semibold text-gray-800">{name}</div>

            {/* Price and Type */}
            <div className="w-full flex justify-between items-center">
                <div className="text-lg font-bold text-green-500">₹{price}</div>

                <div className="flex justify-center items-center gap-2 text-green-500 text-lg font-semibold capitalize">
                    {type === "veg" ? <LuLeafyGreen /> : <GiChickenOven />}
                    <span>{type}</span>
                </div>
            </div>

            {/* Add to Cart Button */}
            <button
                className="w-full p-3 rounded-lg bg-green-300 text-gray-700 hover:bg-green-400 transition-all"
                onClick={handleAddToCart}
            >
                Add to dish
            </button>
        </div>
    );
}

export default Card;
/// this is card.js file