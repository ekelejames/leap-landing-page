'use client';

import { useState } from 'react';

// Simulated JWT functions (in real app, use proper JWT library)
const generateToken = (password: string) => {
    if (password === 'admin123') { // Change this password!
        return btoa(JSON.stringify({ role: 'admin', exp: Date.now() + 3600000 }));
    }
    return null;
};

const verifyToken = (token: string) => {
    try {
        const decoded = JSON.parse(atob(token));
        return decoded.exp > Date.now() && decoded.role === 'admin';
    } catch {
        return false;
    }
};

interface EmailRecord {
    email: string;
    registeredAt: string;
}

export default function Dashboard() {
    const [adminPassword, setAdminPassword] = useState('');
    const [authToken, setAuthToken] = useState('');
    const [emails, setEmails] = useState<EmailRecord[]>([]);
    const [adminError, setAdminError] = useState('');
    const [loadingEmails, setLoadingEmails] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const handleAdminLogin = () => {
        const token = generateToken(adminPassword);
        console.log('Generated token:', token);
        if (token) {
            setAuthToken(token);
            setIsAuthenticated(true);
            setAdminError('');
            setAdminPassword('');
            fetchEmails(token);
        } else {
            setAdminError('Invalid password');
        }
    };

    const fetchEmails = async (token: string) => {
        console.log('Verifying token:', verifyToken(token));
        if (!verifyToken(token)) {
            setAdminError('Unauthorized. Please login.');
            setAuthToken('');
            setIsAuthenticated(false);
            return;
        }

        setLoadingEmails(true);
        setAdminError('');

        try {
            // Use the current origin to build the full API URL
            const apiUrl = `${window.location.origin}/api/emails`;
            console.log('Fetching from:', apiUrl);

            const response = await fetch(apiUrl, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });

            console.log('Response status:', response.status);

            if (!response.ok) {
                const errorText = await response.text();
                console.log('Error response:', errorText);
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            console.log('Response data:', data);

            if (data.success && Array.isArray(data.emails)) {
                setEmails(data.emails);
            } else {
                setAdminError(data.message || 'Failed to fetch emails');
            }
        } catch (error) {
            console.error('Fetch error:', error);
            setAdminError(`Failed to fetch emails: ${error instanceof Error ? error.message : 'Unknown error'}`);
        } finally {
            setLoadingEmails(false);
        }
    };

    const handleLogout = () => {
        setAuthToken('');
        setIsAuthenticated(false);
        setEmails([]);
    };

    const handleBackToHome = () => {
        // In a real Next.js app, this would use router.push('/')
        window.location.href = '/';
    };

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Admin Navigation */}
            <nav className="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2 tracking-wide">
                    <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
                        L
                    </div>
                    <span className="font-extrabold">LEAP</span>
                    <span className="text-lg text-gray-500 ml-2">Admin Panel</span>
                </h1>
                <div className="flex gap-4 items-center">
                    <button
                        onClick={handleBackToHome}
                        className="text-gray-600 hover:text-gray-800 font-medium"
                    >
                        Back to Home
                    </button>
                    {isAuthenticated && (
                        <button
                            onClick={handleLogout}
                            className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-600"
                        >
                            Logout
                        </button>
                    )}
                </div>
            </nav>

            <div className="max-w-6xl mx-auto p-8">
                {!isAuthenticated ? (
                    <div className="bg-white rounded-lg shadow-xl p-8 max-w-md mx-auto">
                        <h2 className="text-2xl font-extrabold text-gray-800 mb-6">Admin Login</h2>
                        {adminError && (
                            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                                {adminError}
                            </div>
                        )}
                        <div className="space-y-4">
                            <input
                                type="password"
                                placeholder="Admin Password"
                                value={adminPassword}
                                onChange={(e) => setAdminPassword(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleAdminLogin()}
                                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-orange-500 text-gray-800"
                            />
                            <button
                                onClick={handleAdminLogin}
                                className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600"
                            >
                                Login
                            </button>
                        </div>
                        <p className="mt-4 text-sm text-gray-500 text-center">
                            Leap Admin Dashboard
                        </p>
                    </div>
                ) : (
                    <div className="bg-white rounded-lg shadow-xl p-8">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-extrabold text-gray-800">
                                Registered Emails ({emails.length})
                            </h2>
                            <button
                                onClick={() => fetchEmails(authToken)}
                                disabled={loadingEmails}
                                className="bg-orange-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-orange-600 disabled:opacity-50"
                            >
                                {loadingEmails ? 'Refreshing...' : 'Refresh'}
                            </button>
                        </div>

                        {adminError && (
                            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                                {adminError}
                            </div>
                        )}

                        {loadingEmails ? (
                            <div className="text-center py-12">
                                <div className="text-4xl mb-4">⏳</div>
                                <p className="text-gray-600">Loading emails...</p>
                            </div>
                        ) : emails.length === 0 ? (
                            <div className="text-center py-12">
                                <div className="text-4xl mb-4">📭</div>
                                <p className="text-gray-600">No emails registered yet</p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                    <tr className="border-b-2 border-gray-200">
                                        <th className="text-left py-3 px-4 font-bold text-gray-700">#</th>
                                        <th className="text-left py-3 px-4 font-bold text-gray-700">Email</th>
                                        <th className="text-left py-3 px-4 font-bold text-gray-700">Registered At</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    {emails.map((item, index) => (
                                        <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                                            <td className="py-3 px-4 text-gray-600">{index + 1}</td>
                                            <td className="py-3 px-4 font-medium text-gray-800">{item.email}</td>
                                            <td className="py-3 px-4 text-gray-600">
                                                {new Date(item.registeredAt).toLocaleString()}
                                            </td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}