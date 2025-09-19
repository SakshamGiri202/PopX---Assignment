import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {

    return (
        <div className="h-screen w-full bg-white flex flex-col max-w-sm mx-auto shadow-xl">

            < div className="h-screen bg-white" ></div >

            {/* Bottom Content Section */}
            < div className="bg-white px-6 pt-8 pb-6 rounded-t-3xl shadow-xl" >
                {/* Welcome Text */}
                < div className="text-center mb-8" >
                    <h1 className="text-2xl font-bold text-gray-900 mb-3">
                        Welcome to PopX
                    </h1>
                    <p className="text-gray-600 text-sm leading-relaxed px-2">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.
                    </p>
                </div >

                {/* Action Buttons */}
                < div className="space-y-3" >
                    <button className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 active:scale-98 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg focus:outline-none focus:ring-4 focus:ring-purple-500 focus:ring-opacity-30">
                        <Link to="/createAccount">Create Account</Link>
                    </button>

                    <button className="w-full bg-purple-50 hover:bg-purple-100 active:bg-purple-150 active:scale-98 text-purple-700 font-medium py-4 px-6 rounded-xl transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-purple-500 focus:ring-opacity-20 border border-purple-100">
                        <Link to="/signin">Already Registered? Login</Link>
                    </button>
                </div >
            </div >

            {/* Home Indicator Space */}
            < div className="h-6 bg-white" ></div >
        </div >
    );
};

export default HomePage;