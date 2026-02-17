"use client";

import { useRouter } from 'next/navigation';
import AuthCard from '@/components/ui/AuthCard';
import SubmitButton from '@/components/ui/SubmitButton';
import { AiOutlineCheckCircle } from "react-icons/ai";

const ResetSuccessPage = () => {
    const router = useRouter();

    return (
        <AuthCard
            icon={<AiOutlineCheckCircle size={32} />}
            title="Password reset"
            subtitle="You’ve successfully created a new password, click below to sign in"
        >
            <div className="">
                <SubmitButton
                    text="Back to Login"
                    onClick={() => router.push('/login')}
                />
            </div>
        </AuthCard>
    );
};

export default ResetSuccessPage;
