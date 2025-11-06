import React, { useState } from 'react';

const Contact: React.FC = () => {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        setFullName('');
        setEmail('');
        setMessage('');
    };

    return (
        <section id="contact" className="py-20 bg-custom-pink-bg">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-lg border border-custom-pink-border">
                    <div className="text-center mb-8">
                        <h2 className="text-4xl font-bold text-custom-purple-dark">Contact Us</h2>
                        <div className="w-24 h-1 bg-custom-pink-accent mx-auto mt-4 rounded"></div>
                    </div>
                    
                    <div className="text-center space-y-4 text-lg text-gray-700 mb-10">
                        <p><strong className="text-custom-purple-dark">Email:</strong> temple@example.com</p>
                        <p><strong className="text-custom-purple-dark">Mobile:</strong> +91 1234567890</p>
                        <p><strong className="text-custom-purple-dark">Location:</strong> Temple Address, City, State</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="contactFullName" className="block text-md font-medium text-custom-purple-dark mb-2">Full Name *</label>
                            <input
                                type="text"
                                id="contactFullName"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                required
                                placeholder="Enter your full name"
                                className="w-full bg-white px-4 py-3 border border-custom-pink-border rounded-lg focus:ring-custom-pink-accent focus:border-custom-pink-accent transition duration-300"
                            />
                        </div>
                        <div>
                            <label htmlFor="contactEmail" className="block text-md font-medium text-custom-purple-dark mb-2">Email ID *</label>
                            <input
                                type="email"
                                id="contactEmail"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                placeholder="Enter your email address"
                                className="w-full bg-white px-4 py-3 border border-custom-pink-border rounded-lg focus:ring-custom-pink-accent focus:border-custom-pink-accent transition duration-300"
                            />
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-md font-medium text-custom-purple-dark mb-2">Message *</label>
                            <textarea
                                id="message"
                                rows={4}
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                required
                                placeholder="Write your message here..."
                                className="w-full bg-white px-4 py-3 border border-custom-pink-border rounded-lg focus:ring-custom-pink-accent focus:border-custom-pink-accent transition duration-300"
                            ></textarea>
                        </div>
                        <div className="text-center pt-4">
                            <button type="submit" className="bg-custom-purple-medium text-white font-bold py-3 px-8 rounded-lg hover:bg-custom-purple-dark transition-colors duration-300">
                                Send Message
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;