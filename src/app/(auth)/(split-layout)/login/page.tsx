"use client";

import { useState } from 'react';
import AuthSidebar from '@/components/AuthSidebar';
import { FcGoogle } from 'react-icons/fc';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { IoMdEyeOff } from "react-icons/io";
import { IoEyeSharp } from "react-icons/io5";
import SubmitButton from '@/components/ui/SubmitButton';

const LoginPage = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string; general?: string }>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    // Clear error when user starts typing
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const validateForm = () => {
    return formData.email.trim() !== '' && formData.password.trim() !== '';
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setErrors({});

    try {
      // 👇 Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      console.log('Login successful');
      router.push('/dashboard');
    } catch (err: any) {
      console.error('Login failed:', err);
      setErrors({ general: "Something went wrong. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  const isFormValid = validateForm();

  return (
    <AuthSidebar
      welcomeTitle="Welcome back"
      welcomeSubtitle="Enter your details to access your account"
    >
      <div className="flex flex-col space-y-8 w-full pb-6">
        {/*============= Social Login =============*/}
        <button
          type="button"
          className="inline-flex items-center justify-center z-5 w-full text-sm md:text-base py-3 px-4 border border-primary rounded-full font-inter font-medium text-dark-blue1 gap-3 cursor-pointer relative overflow-hidden transition-all duration-500 ease-in-out before:content-[''] before:absolute before:inset-0 before:bg-primary/10 before:opacity-0 before:scale-x-0 before:transition-all before:duration-500 before:origin-center before:z-[-1] hover:text-primary hover:before:opacity-100 hover:before:scale-x-100 active:scale-90"
        >
          <FcGoogle size={24} />
          Continue with Google
        </button>

        {/*============= Divider =============*/}
        <div className="relative flex items-center justify-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-2" />
          </div>
          <span className="relative z-10 bg-white px-4 text-sm text-dark-blue1 font-inter">Or</span>
        </div>

        {/*============= Login Form =============*/}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="block text-sm md:text-base font-normal leading-relaxed text-grey-1 font-inter">
              Email address
            </label>
            <input
              type="email"
              name="email"
              required
              disabled={loading}
              placeholder="Enter your email address"
              className="w-full px-4 py-3 rounded-xl border border-gray-2 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-inter text-gray-3 font-normal text-sm md:text-base disabled:bg-gray-50 disabled:text-gray-500"
              value={formData.email}
              onChange={handleInputChange}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1 font-inter">{errors.email}</p>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="block text-sm md:text-base font-normal leading-relaxed text-grey-1 font-inter">
                Password
              </label>
              <Link href="/forget-password" className="font-medium text-primary hover:underline transition-colors duration-300 text-sm md:text-base leading-relaxed font-inter">
                Forget password?
              </Link>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                required
                disabled={loading}
                placeholder="Enter your password"
                className="w-full pl-4 pr-12 py-3 rounded-xl border border-gray-2 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-inter text-gray-3 font-normal text-sm md:text-base disabled:bg-gray-50 disabled:text-gray-500"
                value={formData.password}
                onChange={handleInputChange}
              />
              <button
                type="button"
                disabled={loading}
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 transition-colors cursor-pointer duration-300"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <IoMdEyeOff className="text-grey-1" size={22} /> : <IoEyeSharp className="text-grey-1" size={22} />}
              </button>
            </div>
            {errors.password && (
              <p className="text-red-500 text-xs mt-1 font-inter">{errors.password}</p>
            )}
          </div>

          <div className="flex items-center gap-1">
            <input
              id="rememberMe"
              name="rememberMe"
              type="checkbox"
              disabled={loading}
              className="w-4 h-4 border-gray-2 rounded focus:ring-primary accent-dark-blue1 cursor-pointer disabled:cursor-not-allowed"
              checked={formData.rememberMe}
              onChange={handleInputChange}
            />
            <label htmlFor="rememberMe" className=" block text-sm md:text-base text-dark-blue1 font-semibold font-inter cursor-pointer disabled:text-gray-400">
              Remember me
            </label>
          </div>

          {errors.general && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200">
              <p className="text-red-600 text-sm font-inter text-center font-medium">{errors.general}</p>
            </div>
          )}

          <div className="space-y-6">
            <p className="text-sm md:text-base text-grey-1 font-inter leading-relaxed">
              By continuing, you agree to the <a href="#" className="text-primary hover:underline transition-colors duration-300 font-medium">Terms of use</a> and <a href="#" className="text-primary hover:underline transition-colors duration-300 font-medium">Privacy Policy</a>.
            </p>

            <SubmitButton
              text="Log in"
              loadingText="Logging in..."
              loading={loading}
              disabled={!isFormValid}
              loadingTextColor="text-primary"
              spinnerColor="text-primary"
            />

            <p className="text-sm md:text-base font-inter text-grey-1 leading-relaxed">
              Don&apos;t have an account? <Link href="/sign-up" className="text-primary hover:underline transition-colors duration-300 font-medium">Sign up</Link>
            </p>
          </div>
        </form>
      </div>
    </AuthSidebar>
  );
};

export default LoginPage;