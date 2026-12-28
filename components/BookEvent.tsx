'use client'

import { useState } from "react";

const BookEvent = () => {
    const [email, setEmail] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Placeholder until the bookings API exists
        setTimeout(() => setSubmitted(true), 300);
    };

    return (
        <div id="book-event">
            <p className="book-subtitle">Join 10 people who have already booked their spot!</p>

            {submitted ? (
                <p className="book-thanks">Thank you for signing up!</p>
            ) : (
                <form onSubmit={handleSubmit}>
                    <label htmlFor="email">Email Address</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        id="email"
                        placeholder="Enter your email address"
                        required
                    />

                    <button type="submit" className="book-submit">Submit</button>
                </form>
            )}
        </div>
    )
}
export default BookEvent