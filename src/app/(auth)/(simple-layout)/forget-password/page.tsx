"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import AuthCard from '@/components/ui/AuthCard';
import SubmitButton from '@/components/ui/SubmitButton';
import { TbLockPassword } from "react-icons/tb";

const ForgetPasswordPage = () => {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (!email.trim()) return;

    setLoading(true);
    setError(null);

    try {
        // const response = await axios.post(
        //     "/api/auth", // replace with real API
        //     {
        //         email: email,
        //     }
        // );

        // console.log("Reset link sent:", response.data);

        // Simulate small delay (optional but feels real)
        await new Promise((resolve) => setTimeout(resolve, 1000));

        console.log("Mock reset link sent to:", email);

        // Redirect after success
        setEmail("");
        router.push("/verify-otp");

    } catch (err: any) {
        console.error("Password reset failed:", err);
        setError("Something went wrong");
        // if (err.response) {
        //     setError(err.response.data?.message || "Request failed");
        // } else if (err.request) {
        //     setError("No response from server");
        // } else {
        //     setError("Something went wrong");
        // }
    } finally {
        setLoading(false);
    }
    };


    const isFormValid = email.trim() !== '' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    return (
        <AuthCard
            icon={<TbLockPassword size={32} />}
            title="Forgot your password?"
            subtitle="Enter your email below to reset your password"
            backToLink="/login"
        >
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                    <label className="block text-sm md:text-base font-normal leading-relaxed text-grey-1 font-inter">
                        Email address
                    </label>
                    <input
                        type="email"
                        required
                        disabled={loading}
                        placeholder="Enter your email address"
                        className={`w-full px-4 py-3 truncate rounded-xl border border-gray-2 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-inter text-gray-3 font-normal text-sm md:text-base`}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    {error && (
                        <p className="text-red-500 text-xs mt-1 font-inter">{error}</p>
                    )}
                </div>

                <SubmitButton
                    text="Reset password"
                    loadingText="Sending..."
                    loading={loading}
                    disabled={!isFormValid}
                    loadingTextColor="text-primary"
                    spinnerColor="text-primary"
                />
            </form>
        </AuthCard>
    );
};

export default ForgetPasswordPage;