import React, { useState } from 'react';

const Donate: React.FC = () => {
    // Donation and Donor Details
    const [donationAmount, setDonationAmount] = useState('');
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [mobile, setMobile] = useState('');

    // Billing Details
    const [country, setCountry] = useState('');
    const [address1, setAddress1] = useState('');
    const [address2, setAddress2] = useState('');
    const [city, setCity] = useState('');
    const [state, setState] = useState('');
    const [zip, setZip] = useState('');


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!donationAmount) {
            alert('Please enter a donation amount.');
            return;
        }

        const formData = {
            donationAmount,
            fullName,
            email,
            mobile,
            country,
            address1,
            address2,
            city,
            state,
            zip,
        };

        console.log('Donation Form Data:', formData);
        alert(`Thank you for your generous donation of ₹${donationAmount}, ${fullName}!`);
    }

    return (
        <section id="donate" className="py-20 bg-custom-pink-bg">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-lg border border-custom-pink-border">
                    <div className="text-center mb-8">
                        <h2 className="text-4xl font-bold text-custom-purple-dark">Donate Us</h2>
                        <div className="w-24 h-1 bg-custom-pink-accent mx-auto mt-4 rounded"></div>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Donation Amount */}
                        <div>
                            <label htmlFor="customAmount" className="block text-md font-medium text-custom-purple-dark mb-2">Custom Amount (₹)</label>
                            <input
                                type="number"
                                id="customAmount"
                                value={donationAmount}
                                onChange={(e) => setDonationAmount(e.target.value)}
                                placeholder="Enter amount"
                                min="1"
                                required
                                className="w-full bg-white px-4 py-3 border border-custom-pink-border rounded-lg focus:ring-custom-pink-accent focus:border-custom-pink-accent transition duration-300"
                            />
                        </div>

                        {/* Donor Details */}
                         <div>
                            <label htmlFor="donorName" className="block text-md font-medium text-custom-purple-dark mb-2">Full Name *</label>
                            <input
                                type="text"
                                id="donorName"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                required
                                placeholder="Enter your full name"
                                className="w-full bg-white px-4 py-3 border border-custom-pink-border rounded-lg focus:ring-custom-pink-accent focus:border-custom-pink-accent transition duration-300"
                            />
                        </div>
                        <div>
                            <label htmlFor="donorEmail" className="block text-md font-medium text-custom-purple-dark mb-2">Email ID *</label>
                            <input
                                type="email"
                                id="donorEmail"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                placeholder="Enter your email address"
                                className="w-full bg-white px-4 py-3 border border-custom-pink-border rounded-lg focus:ring-custom-pink-accent focus:border-custom-pink-accent transition duration-300"
                            />
                        </div>
                        <div>
                            <label htmlFor="donorMobile" className="block text-md font-medium text-custom-purple-dark mb-2">Mobile Number *</label>
                            <input
                                type="tel"
                                id="donorMobile"
                                value={mobile}
                                onChange={(e) => setMobile(e.target.value)}
                                required
                                placeholder="Enter your mobile number"
                                className="w-full bg-white px-4 py-3 border border-custom-pink-border rounded-lg focus:ring-custom-pink-accent focus:border-custom-pink-accent transition duration-300"
                            />
                        </div>

                        {/* Billing Details */}
                        <div className="pt-6">
                             <h3 className="text-2xl font-semibold text-custom-purple-dark mb-6">Billing Details</h3>
                             <div className="space-y-6">
                                <div>
                                    <label htmlFor="country" className="block text-md font-medium text-custom-purple-dark mb-2">Country *</label>
                                    <input
                                        type="text"
                                        id="country"
                                        value={country}
                                        onChange={(e) => setCountry(e.target.value)}
                                        required
                                        placeholder="Enter your country"
                                        className="w-full bg-white px-4 py-3 border border-custom-pink-border rounded-lg focus:ring-custom-pink-accent focus:border-custom-pink-accent transition duration-300"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="address1" className="block text-md font-medium text-custom-purple-dark mb-2">Address Line 1 *</label>
                                    <input
                                        type="text"
                                        id="address1"
                                        value={address1}
                                        onChange={(e) => setAddress1(e.target.value)}
                                        required
                                        placeholder="Street address, P.O. box, etc."
                                        className="w-full bg-white px-4 py-3 border border-custom-pink-border rounded-lg focus:ring-custom-pink-accent focus:border-custom-pink-accent transition duration-300"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="address2" className="block text-md font-medium text-custom-purple-dark mb-2">Address Line 2</label>
                                    <input
                                        type="text"
                                        id="address2"
                                        value={address2}
                                        onChange={(e) => setAddress2(e.target.value)}
                                        placeholder="Apartment, suite, unit, building, floor, etc."
                                        className="w-full bg-white px-4 py-3 border border-custom-pink-border rounded-lg focus:ring-custom-pink-accent focus:border-custom-pink-accent transition duration-300"
                                    />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label htmlFor="city" className="block text-md font-medium text-custom-purple-dark mb-2">City *</label>
                                        <input
                                            type="text"
                                            id="city"
                                            value={city}
                                            onChange={(e) => setCity(e.target.value)}
                                            required
                                            placeholder="Enter your city"
                                            className="w-full bg-white px-4 py-3 border border-custom-pink-border rounded-lg focus:ring-custom-pink-accent focus:border-custom-pink-accent transition duration-300"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="state" className="block text-md font-medium text-custom-purple-dark mb-2">State *</label>
                                        <input
                                            type="text"
                                            id="state"
                                            value={state}
                                            onChange={(e) => setState(e.target.value)}
                                            required
                                            placeholder="Enter your state"
                                            className="w-full bg-white px-4 py-3 border border-custom-pink-border rounded-lg focus:ring-custom-pink-accent focus:border-custom-pink-accent transition duration-300"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="zip" className="block text-md font-medium text-custom-purple-dark mb-2">Zip/Postal Code *</label>
                                    <input
                                        type="text"
                                        id="zip"
                                        value={zip}
                                        onChange={(e) => setZip(e.target.value)}
                                        required
                                        placeholder="Enter your zip code"
                                        className="w-full bg-white px-4 py-3 border border-custom-pink-border rounded-lg focus:ring-custom-pink-accent focus:border-custom-pink-accent transition duration-300"
                                    />
                                </div>
                             </div>
                        </div>

                        <div className="text-center pt-4">
                            <button type="submit" className="w-full bg-custom-purple-medium text-white font-bold py-3 px-8 rounded-lg hover:bg-custom-purple-dark transition-colors duration-300">
                                Complete Donation
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Donate;