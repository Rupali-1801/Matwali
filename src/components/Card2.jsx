import React from 'react';
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from 'react-redux';
import { DecreamentQty, IncreamentQty, RemoveItem } from '../redux/CartSlice';

function Card2({ name, id, price, image, qty }) {
    const dispatch = useDispatch();

    return (
        <div className='w-full h-[120px] p-2 shadow-lg flex justify-between bg-white rounded-md'>
            {/* Left section with image and name/qty */}
            <div className='w-[60%] h-full flex gap-5'>
                <div className='w-[50%] h-full overflow-hidden rounded-lg'>
                    <img src={image} alt={name} className='object-cover w-full h-full' />
                </div>

                <div className='w-[50%] h-full flex flex-col justify-between'>
                    <div className='text-lg text-gray-700 font-semibold'>{name}</div>

                    <div className='w-[110px] h-[40px] bg-slate-200 flex rounded-lg overflow-hidden shadow-lg font-semibold border border-green-400 text-xl'>
                        {/* Decrease qty */}
                        <button
                            className='w-[30%] h-full bg-white flex justify-center items-center text-green-500 hover:bg-gray-100'
                            onClick={() => qty > 1 && dispatch(DecreamentQty(id))}
                        >-</button>

                        {/* Quantity */}
                        <span className='w-[40%] h-full flex justify-center items-center text-green-600'>
                            {qty}
                        </span>

                        {/* Increase qty */}
                        <button
                            className='w-[30%] h-full bg-white flex justify-center items-center text-green-500 hover:bg-gray-100'
                            onClick={() => dispatch(IncreamentQty(id))}
                        >+</button>
                    </div>
                </div>
            </div>

            {/* Right section with price and delete icon */}
            <div className='flex flex-col justify-between items-end'>
                <span className='text-lg text-green-500 font-semibold'>Rs {price}/-</span>
                <RiDeleteBin6Line
                    className='w-[26px] h-[26px] text-red-500 cursor-pointer hover:text-red-600 transition'
                    onClick={() => dispatch(RemoveItem(id))}
                />
            </div>
        </div>
    );
}

export default Card2;
