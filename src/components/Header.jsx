import React, { useState } from "react";
import DialogComponent from "./DialogComponent";
import Auth from "./Auth";

const Header = ({ showModal, setShowModal, isSignUp, setIsSignUp, handleClose }) => {
    return (
        <div className="p-4 bg-gray-700 flex justify-center items-center w-full gap-8 sticky top-0 z-50 shadow-sm">
            <h3 className=" text-md md:text-2xl font-bold text-orange-600 cursor-pointer">KaufHaus24</h3>
            <div className="hidden sm:flex items-center gap-1 border-2 rounded-sm bg-white border-gray-200 md:w-5/12 px-3">
                <input
                    type="text"
                    placeholder="Search for Products, Brands and more"
                    className="border-0 p-2 focus:outline-none w-full placeholder:font-medium placeholder:text-gray-400"
                />
                <i className="fas fa-search cursor-pointer text-orange-500"></i>
            </div>
            <span className="sm:hidden">
                <i className="fas fa-search cursor-pointer text-orange-500"></i>
            </span>
            <button
                onClick={() => setShowModal(true)}
                className="bg-white hover:bg-orange-500 hover:text-white transition-all duration-200 ease-in-out text-orange-500 text-sm md:text-md font-semibold border border-gray-200 px-5 py-2 rounded-sm"
            >
                Login
            </button>
            <button className="border-0 text-sm md:text-md font-semibold text-orange-300 flex items-center gap-2 hover:text-orange-600 transition-all duration-200 ease-in-out">
                <i class="fa-solid fa-cart-shopping"></i>Cart
            </button>
            <Auth
                showModal={showModal}
                setShowModal={setShowModal}
                isSignUp={isSignUp}
                setIsSignUp={setIsSignUp}
                handleClose={handleClose}
            />
            {/* {showModal && <DialogComponent showModal={showModal} setShowModal={setShowModal} isSignUp={isSignUp} setIsSignUp={setIsSignUp} handleClose={handleClose} auth/>} */}
        </div>
    );
};

export default Header;
