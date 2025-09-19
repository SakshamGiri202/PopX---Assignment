import React, { useState } from 'react';

const Signin = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [focusedField, setFocusedField] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleInputChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleSubmit = () => {
        console.log('Login attempted with:', formData);
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col max-w-sm mx-auto shadow-xl">
            {/* Status Bar Space */}
            <div className="h-12 bg-gray-50"></div>

            {/* Main Content */}
            <div className="flex-1 bg-white px-6 py-8">
                {/* Header */}
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-3">
                        Signin to your <br /> PopX account
                    </h2>
                    <p className="text-gray-600 text-sm font-medium leading-relaxed">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.
                    </p>
                </div>

                {/* Login Fields */}
                <div className="space-y-6">
                    {/* Email Field */}
                    <div className="space-y-2">
                        <label
                            className={`text-sm font-medium transition-colors ${focusedField === 'email' || formData.email ? 'text-purple-600' : 'text-gray-700'
                                }`}
                        >
                            Email Address
                        </label>
                        <div className="relative">
                            <input
                                type="email"
                                value={formData.email}
                                onChange={(e) => handleInputChange('email', e.target.value)}
                                onFocus={() => setFocusedField('email')}
                                onBlur={() => setFocusedField('')}
                                placeholder="Enter email address"
                                className={`w-full px-2 py-2 bg-gray-50 border-2 rounded-sm text-gray-900 placeholder-gray-400 transition-all duration-200 focus:outline-none ${focusedField === 'email'
                                    ? 'border-purple-500 bg-white shadow-sm'
                                    : 'border-transparent hover:bg-gray-100'
                                    }`}
                            />
                            {formData.email && (
                                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                                    <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Password Field */}
                    <div className="space-y-2">
                        <label
                            className={`text-sm font-medium transition-colors ${focusedField === 'password' || formData.password ? 'text-purple-600' : 'text-gray-700'
                                }`}
                        >
                            Password
                        </label>
                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={formData.password}
                                onChange={(e) => handleInputChange('password', e.target.value)}
                                onFocus={() => setFocusedField('password')}
                                onBlur={() => setFocusedField('')}
                                placeholder="Enter password"
                                className={`w-full px-2 py-2 bg-gray-50 border-2 rounded-sm text-gray-900 placeholder-gray-400 transition-all duration-200 focus:outline-none pr-12 ${focusedField === 'password'
                                    ? 'border-purple-500 bg-white shadow-sm'
                                    : 'border-transparent hover:bg-gray-100'
                                    }`}
                            />
                        </div>
                    </div>

                    {/* Login Button */}
                    <button
                        onClick={handleSubmit}
                        disabled={!formData.email || !formData.password}
                        className={`w-full py-2 px-3 rounded-sm font-semibold text-white transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-purple-500 focus:ring-opacity-30 ${formData.email && formData.password
                            ? 'bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 active:scale-98 shadow-lg'
                            : 'bg-gray-300 cursor-not-allowed'
                            }`}
                    >
                        Login
                    </button>
                </div>

            </div>

        </div>
    );
};

export default Signin;