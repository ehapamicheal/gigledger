"use client";

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { MdOutlineMailOutline } from 'react-icons/md';
import AuthCard from '@/components/ui/AuthCard';
import SubmitButton from '@/components/ui/SubmitButton';

const VerifyOTPPage = () => {
    const [otp, setOtp] = useState(['', '', '', '']);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();
    const inputRefs = [
        useRef<HTMLInputElement>(null),
        useRef<HTMLInputElement>(null),
        useRef<HTMLInputElement>(null),
        useRef<HTMLInputElement>(null),
    ];

    const handleChange = (index: number, value: string) => {
        if (!/^\d*$/.test(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value.slice(-1);
        setOtp(newOtp);

        if (value && index < 3) {
            inputRefs[index + 1].current?.focus();
        }
    };

    const handleKeyDown = (index: number, e: any) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs[index - 1].current?.focus();
        }
    };

    const handlePaste = (e: React.ClipboardEvent) => {
        e.preventDefault();
        const paste = e.clipboardData.getData('text');
        const digits = paste.match(/\d/g);

        if (digits) {
            const newOtp = [...otp];
            digits.slice(0, 4).forEach((digit, i) => {
                newOtp[i] = digit;
            });
            setOtp(newOtp);

            const lastFilledIndex = Math.min(digits.length - 1, 3);
            inputRefs[lastFilledIndex].current?.focus();
        }
    };

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        const otpValue = otp.join('');
        if (otpValue.length !== 4) return;

        setLoading(true);
        setError(null);

        try {
            // 👇 Simulate small delay
            await new Promise((resolve) => setTimeout(resolve, 1000));
            console.log("Mock OTP verified:", otpValue);

            // Redirect after success
            router.push("/new-password");
        } catch (err: any) {
            console.error("OTP verification failed:", err);
            setError("Invalid code. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const isFormValid = otp.join('').length === 4;

    return (
        <AuthCard
            icon={<MdOutlineMailOutline size={32} />}
            title="Check your email"
            subtitle="Input the code that was sent to John***@gmail.com"
            backToLink="/login"
        >
            <form onSubmit={handleSubmit} className="space-y-8">
                <div className="flex justify-center md:justify-between gap-3 md:gap-4">
                    {otp.map((digit, index) => (
                        <input
                            key={index}
                            ref={inputRefs[index]}
                            type="text"
                            inputMode="numeric"
                            maxLength={1}
                            value={digit}
                            onChange={(e) => handleChange(index, e.target.value)}
                            onKeyDown={(e) => handleKeyDown(index, e)}
                            onPaste={handlePaste}
                            className={`w-14 h-14 md:w-16 md:h-16 text-center text-black text-2xl font-semibold rounded-[15px] border transition-all duration-300 outline-none
                                ${digit
                                    ? 'bg-gray-2 border-gray-5'
                                    : 'bg-white border-primary focus:border-primary ring-0'
                                }
                            `}
                        />
                    ))}
                </div>

                {error && (
                    <p className="text-red-500 text-sm text-center font-inter">{error}</p>
                )}

                <SubmitButton
                    text="Next"
                    loadingText="Verifying..."
                    loading={loading}
                    disabled={!isFormValid}
                    loadingTextColor="text-primary"
                    spinnerColor="text-primary"
                />

                <p className="text-center text-sm md:text-base font-inter text-grey-1">
                    Didn&apos;t get any code?{' '}
                    <button
                        type="button"
                        className="text-primary cursor-pointer transition-colors duration-300 font-medium hover:underline"
                        onClick={() => console.log('Resend OTP')}
                    >
                        Click to resend
                    </button>
                </p>
            </form>
        </AuthCard>
    );
};

export default VerifyOTPPage;
