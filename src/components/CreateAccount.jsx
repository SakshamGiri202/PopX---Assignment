import React, { useState } from 'react';

const CreateAccount = () => {
    const [formData, setFormData] = useState({
        fullName: 'Marry Doe',
        phoneNumber: 'Marry Doe',
        email: 'Marry Doe',
        password: 'Marry Doe',
        companyName: 'Marry Doe',
        isAgency: false
    });

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' || type === 'radio' ? checked : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
    };

    return (
        <div className="h-full bg-gray-50 py-3 px-2">
            <div className="max-w-md mx-auto bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-8">
                    Create your<br />PopX account
                </h2>

                <form onSubmit={handleSubmit} className="space-y-1">
                    {/* Full Name */}
                    <div>
                        <label htmlFor="fullName" className="block text-sm font-medium text-purple-600 mb-1">
                            Full Name*
                        </label>
                        <input
                            type="text"
                            id="fullName"
                            name="fullName"
                            PopXSignupForm value={formData.fullName}
                            onChange={handleInputChange}
                            placeholder="Enter your full name"
                            className="w-full px-1 py-1 border border-gray-300 rounded-md text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            required
                        />
                    </div>

                    {/* Phone Number */}
                    <div>
                        <label htmlFor="phoneNumber" className="block text-sm font-medium text-purple-600 mb-1">
                            Phone number*
                        </label>
                        <input
                            type="tel"
                            id="phoneNumber"
                            name="phoneNumber"
                            value={formData.phoneNumber}
                            onChange={handleInputChange}
                            placeholder="Enter your phone number"
                            className="w-full px-1 py-1 border border-gray-300 rounded-md text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            required
                        />
                    </div>

                    {/* Email Address */}
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-purple-600 mb-1">
                            Email address*
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="Enter your email"
                            className="w-full px-1 py-1 border border-gray-300 rounded-md text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            required
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-purple-600 mb-1">
                            Password*
                        </label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleInputChange}
                            placeholder="Enter your password"
                            className="w-full px-1 py-1 border border-gray-300 rounded-md text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            required
                        />
                    </div>

                    {/* Company Name */}
                    <div>
                        <label htmlFor="companyName" className="block text-sm font-medium text-purple-600 mb-1">
                            Company name
                        </label>
                        <input
                            type="text"
                            id="companyName"
                            name="companyName"
                            value={formData.companyName}
                            onChange={handleInputChange}
                            placeholder="Enter your company name"
                            className="w-full px-1 py-1 border border-gray-300 rounded-md text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                    </div>

                    {/* Agency Question */}
                    <div>
                        <label className="block text-sm font-medium text-purple-600 mb-3">
                            Are you an Agency?*
                        </label>
                        <div className="flex space-x-6">
                            <label className="flex items-center">
                                <input
                                    type="radio"
                                    name="isAgency"
                                    value={true}
                                    checked={formData.isAgency === true}
                                    onChange={(e) => setFormData(prev => ({ ...prev, isAgency: true }))}
                                    className="w-4 h-4 text-purple-600 border-purple-300 focus:ring-purple-500"
                                />
                                <span className="ml-2 text-sm text-gray-700">Yes</span>
                            </label>
                            <label className="flex items-center">
                                <input
                                    type="radio"
                                    name="isAgency"
                                    value={false}
                                    checked={formData.isAgency === false}
                                    onChange={(e) => setFormData(prev => ({ ...prev, isAgency: false }))}
                                    className="w-4 h-4 text-purple-600 border-purple-300 focus:ring-purple-500"
                                />
                                <span className="ml-2 text-sm text-gray-700">No</span>
                            </label>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full bg-purple-600 text-white py-2 px-2 rounded-md font-semibold text-base hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-colors duration-200 mt-16"
                    >
                        Create Account
                    </button>
                </form>
            </div>
        </div>
    );
}

export default CreateAccount;