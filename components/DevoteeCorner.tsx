import React, { useState } from 'react';

const DevoteeCorner: React.FC = () => {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [birthDate, setBirthDate] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission logic
        alert(`Thank you, ${fullName}! Your registration is complete.`);
    };

    return (
        <section className="py-20 bg-custom-pink-bg">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-lg border border-custom-pink-border">
                    <div className="text-center mb-8">
                        <h2 className="text-4xl font-bold text-custom-purple-dark">Devotee Corner</h2>
                        <div className="w-24 h-1 bg-custom-pink-accent mx-auto mt-4 rounded"></div>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="fullName" className="block text-md font-medium text-custom-purple-dark mb-2">Full Name *</label>
                            <input
                                type="text"
                                id="fullName"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                required
                                placeholder="Enter your full name"
                                className="w-full bg-white px-4 py-3 border border-custom-pink-border rounded-lg focus:ring-custom-pink-accent focus:border-custom-pink-accent transition duration-300"
                            />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-md font-medium text-custom-purple-dark mb-2">Email ID *</label>
                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                placeholder="Enter your email address"
                                className="w-full bg-white px-4 py-3 border border-custom-pink-border rounded-lg focus:ring-custom-pink-accent focus:border-custom-pink-accent transition duration-300"
                            />
                        </div>
                        <div>
                            <label htmlFor="phone" className="block text-md font-medium text-custom-purple-dark mb-2">Phone Number *</label>
                            <input
                                type="tel"
                                id="phone"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                required
                                placeholder="Enter your phone number"
                                className="w-full bg-white px-4 py-3 border border-custom-pink-border rounded-lg focus:ring-custom-pink-accent focus:border-custom-pink-accent transition duration-300"
                            />
                        </div>
                        <div>
                            <label htmlFor="birthDate" className="block text-md font-medium text-custom-purple-dark mb-2">Birth Date *</label>
                            <input
                                type="text"
                                onFocus={(e) => e.target.type = 'date'}
                                onBlur={(e) => { if (!e.target.value) e.target.type = 'text' }}
                                id="birthDate"
                                placeholder="dd-mm-yyyy"
                                value={birthDate}
                                onChange={(e) => setBirthDate(e.target.value)}
                                required
                                className="w-full bg-white px-4 py-3 border border-custom-pink-border rounded-lg focus:ring-custom-pink-accent focus:border-custom-pink-accent transition duration-300"
                            />
                        </div>
                        <div className="text-center pt-4">
                            <button type="submit" className="w-full bg-custom-purple-medium text-white font-bold py-3 px-8 rounded-lg hover:bg-custom-purple-dark transition-colors duration-300">
                                Register as Devotee
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default DevoteeCorner;