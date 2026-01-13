'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
    const [email, setEmail] = useState('');
    const [isRegistered, setIsRegistered] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleRegister = async () => {
        if (!email) return;

        setIsLoading(true);
        try {
            const response = await fetch('/api/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email })
            });

            const data = await response.json();

            if (data.success) {
                setIsRegistered(true);
            } else {
                alert(data.message || 'Registration failed. Please try again.');
            }
        } catch (error) {
            console.error('Registration error:', error);
            alert('Registration failed. Please try again.');
        }
        setIsLoading(false);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleRegister();
        }
    };

    return (
        <div className="min-h-screen flex flex-col">
            {/* Navigation Bar */}
            <nav className="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2 tracking-wide">
                    <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
                        L
                    </div>
                    <span className="font-extrabold">LEAP</span>
                </h1>
                <button
                    onClick={() => router.push('/dashboard')}
                    className="text-gray-600 hover:text-gray-800 text-sm font-medium"
                >
                    Admin
                </button>
            </nav>

            {/* Main Content */}
            <div className="flex-1 flex flex-col md:flex-row">
                {/* Left Side - White */}
                <div className="md:w-1/3 bg-white flex flex-col items-center justify-center p-8 min-h-[300px] md:min-h-0">
                    <div>
                        {isRegistered ? (
                            <div className="text-center">
                                <div className="text-8xl mb-4 animate-bounce">🎉</div>
                                <div className="text-6xl">😺</div>
                                <p className="mt-4 text-xl font-semibold text-green-600">Welcome aboard!</p>
                            </div>
                        ) : (
                            <div className="text-center">
                                <div className="text-8xl">🐱</div>
                                <p className="mt-4 text-gray-600 font-medium">Ready to leap forward?</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Side - Orange */}
                <div className="flex-1 bg-orange-500 flex flex-col items-center justify-center p-8 md:p-12">
                    <div className="max-w-4xl w-full">
                        {/* Welcome Card */}
                        <div className="bg-white rounded-lg shadow-xl p-6 md:p-8 mb-8">
                            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800 mb-2">
                                WELCOME TO LEAP
                            </h2>
                            <p className="text-gray-600 mb-6 font-medium">
                                Join our free class and explore our platform
                            </p>

                            {!isRegistered ? (
                                <div className="space-y-4">
                                    <div>
                                        <input
                                            type="email"
                                            placeholder="Email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            onKeyPress={handleKeyPress}
                                            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-orange-500 text-gray-800"
                                        />
                                    </div>
                                    <button
                                        onClick={handleRegister}
                                        disabled={isLoading || !email}
                                        className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isLoading ? 'Registering...' : 'Register'}
                                    </button>
                                </div>
                            ) : (
                                <div className="text-center py-4">
                                    <div className="text-green-600 text-xl font-semibold mb-2">
                                        ✓ Successfully Registered!
                                    </div>
                                    <p className="text-gray-600 text-sm">
                                        Check your email for next steps
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Course Modules */}
                        <div>
                            <p className="text-white text-center mb-6 font-semibold text-lg">
                                Our course modules:
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="bg-white rounded-lg p-5 shadow-lg">
                                    <h3 className="text-orange-600 font-bold text-lg mb-3 text-center">DevOps</h3>
                                    <ul className="text-gray-700 text-sm space-y-2">
                                        <li className="flex items-start gap-2">
                                            <span className="text-orange-500 font-bold mt-0.5">•</span>
                                            <span>CI/CD Pipeline Setup</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-orange-500 font-bold mt-0.5">•</span>
                                            <span>Container Orchestration</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-orange-500 font-bold mt-0.5">•</span>
                                            <span>Infrastructure as Code</span>
                                        </li>
                                    </ul>
                                </div>
                                <div className="bg-white rounded-lg p-5 shadow-lg">
                                    <h3 className="text-orange-600 font-bold text-lg mb-3 text-center">Projects</h3>
                                    <ul className="text-gray-700 text-sm space-y-2">
                                        <li className="flex items-start gap-2">
                                            <span className="text-orange-500 font-bold mt-0.5">•</span>
                                            <span>Real-world Applications</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-orange-500 font-bold mt-0.5">•</span>
                                            <span>Portfolio Development</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-orange-500 font-bold mt-0.5">•</span>
                                            <span>Team Collaboration</span>
                                        </li>
                                    </ul>
                                </div>
                                <div className="bg-white rounded-lg p-5 shadow-lg">
                                    <h3 className="text-orange-600 font-bold text-lg mb-3 text-center">Kafka</h3>
                                    <ul className="text-gray-700 text-sm space-y-2">
                                        <li className="flex items-start gap-2">
                                            <span className="text-orange-500 font-bold mt-0.5">•</span>
                                            <span>Event Streaming Basics</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-orange-500 font-bold mt-0.5">•</span>
                                            <span>Producer & Consumer APIs</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-orange-500 font-bold mt-0.5">•</span>
                                            <span>Stream Processing</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}