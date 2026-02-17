"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { TbLockPassword } from "react-icons/tb";
import AuthCard from '@/components/ui/AuthCard';
import SubmitButton from '@/components/ui/SubmitButton';
import { IoMdEyeOff } from "react-icons/io";
import { IoEyeSharp, IoCheckmarkCircleOutline } from "react-icons/io5";

const NewPasswordPage = () => {
    const router = useRouter();
    const [formData, setFormData] = useState({
        password: '',
        confirmPassword: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const validation = {
        atLeast8Chars: formData.password.length >= 8,
        hasNumber: /\d/.test(formData.password),
        hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/.test(formData.password),
    };

    const isFormValid =
        validation.atLeast8Chars &&
        validation.hasNumber &&
        validation.hasSpecialChar &&
        formData.password === formData.confirmPassword &&
        formData.confirmPassword !== '';

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!isFormValid) return;

        setLoading(true);
        setError(null);

        try {
            // 👇 Simulate API call
            await new Promise((resolve) => setTimeout(resolve, 1500));
            console.log("Password reset successful");

            // Redirect to success page
            router.push("/reset-success");
        } catch (err: any) {
            console.error("Password reset failed:", err);
            setError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const ValidationItem = ({ label, isValid }: { label: string; isValid: boolean }) => (
        <div className={`flex items-center gap-2 text-sm md:text-base transition-colors ${isValid ? 'text-green-500' : 'text-grey-1'}`}>
            <IoCheckmarkCircleOutline size={20} className={isValid ? 'text-green-500' : 'text-gray-300'} />
            <span className="font-inter">{label}</span>
        </div>
    );

    return (
        <AuthCard
            icon={<TbLockPassword size={32} />}
            title="Set a new password"
            subtitle="Your new password must be different from previously used passwords"
            backToLink="/login"
        >
            <form onSubmit={handleSubmit} className="space-y-6">
                {/*============= Password field =============*/}
                <div className="space-y-2">
                    <label className="block text-sm md:text-base font-normal text-grey-1 font-inter">
                        Password
                    </label>
                    <div className="relative">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            required
                            disabled={loading}
                            placeholder="Enter new password"
                            className="w-full px-4 py-3 rounded-xl border border-gray-2 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-inter text-gray-3 text-sm md:text-base pr-12"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 cursor-pointer duration-300 -translate-y-1/2 transition-colors"
                        >
                            {showPassword ? <IoMdEyeOff className="text-grey-1" size={22} /> : <IoEyeSharp className="text-grey-1" size={22} />}
                        </button>
                    </div>
                </div>

                {/*============= Confirm Password field =============*/}
                <div className="space-y-2">
                    <label className="block text-sm md:text-base font-normal text-grey-1 font-inter">
                        Confirm password
                    </label>
                    <div className="relative">
                        <input
                            type={showConfirmPassword ? 'text' : 'password'}
                            required
                            disabled={loading}
                            placeholder="Confirm new password"
                            className="w-full px-4 py-3 rounded-xl border border-gray-2 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-inter text-gray-3 text-sm md:text-base pr-12"
                            value={formData.confirmPassword}
                            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute cursor-pointer right-4 top-1/2 -translate-y-1/2 duration-300 transition-colors"
                        >
                            {showConfirmPassword ? <IoMdEyeOff className="text-grey-1" size={22} /> : <IoEyeSharp className="text-grey-1" size={22} />}
                        </button>
                    </div>
                    {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                        <p className="text-red-500 text-xs mt-1 font-inter">Passwords do not match</p>
                    )}
                </div>

                {/*============= Validation List =============*/}
                <div className="space-y-3 py-2">
                    <ValidationItem label="Must be at least 8 characters" isValid={validation.atLeast8Chars} />
                    <ValidationItem label="Must contain at least one number" isValid={validation.hasNumber} />
                    <ValidationItem label="Must contain at least one special character" isValid={validation.hasSpecialChar} />
                </div>

                {error && (
                    <p className="text-red-500 text-sm text-center font-inter">{error}</p>
                )}

                {/*============= SUBMIT BUTTON =============*/}
                <SubmitButton
                    text="Reset password"
                    loadingText="Resetting..."
                    loading={loading}
                    disabled={!isFormValid}
                    loadingTextColor="text-primary"
                    spinnerColor="text-primary"
                />
            </form>
        </AuthCard>
    );
};

export default NewPasswordPage;