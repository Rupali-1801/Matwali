import React, { useContext, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { IoFastFood } from "react-icons/io5";
import { FaSearch, FaShoppingBag } from "react-icons/fa";
import { dataContext } from '../context/UserContext';
import { food_items } from '../food';

function Nav() {
    const { input, setInput, setCate, showCart, setShowCart } = useContext(dataContext);

    useEffect(() => {
        const searchTerm = input.toLowerCase();
        const filteredList = food_items.filter(item =>
            item.food_name.toLowerCase().includes(searchTerm)
        );
        setCate(filteredList);
    }, [input, setCate]);

    const items = useSelector(state => state.cart);

    return (
        <nav className='w-full h-[100px] flex justify-between items-center px-5 md:px-8 bg-slate-200'>
            {/* Logo */}
            <div className='w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md shadow-md'>
                <IoFastFood className='w-[30px] h-[30px] text-green-500' />
            </div>

            {/* Search Bar */}
            <form
                className='w-[40%] md:w-[70%] h-[50px] bg-white flex items-center px-5 gap-4 rounded-md shadow-md'
                onSubmit={(e) => e.preventDefault()}
            >
                <FaSearch className='text-green-500 w-[20px] h-[20px]' />
                <input
                    type='text'
                    placeholder='Search Items...'
                    className='w-full outline-none text-[16px] md:text-[20px]'
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                />
            </form>

            {/* Cart Icon */}
            <div
                className='w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md shadow-md relative cursor-pointer'
                onClick={() => setShowCart(true)}
            >
                {items.length > 0 && (
                    <span className='absolute top-0 right-2 text-green-500 font-bold text-[14px]'>
                        {items.length}
                    </span>
                )}
                <FaShoppingBag className='w-[30px] h-[30px] text-green-500' />
            </div>
        </nav>
    );
}

export default Nav;
