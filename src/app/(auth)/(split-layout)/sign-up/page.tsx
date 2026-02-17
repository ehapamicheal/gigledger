"use client";

import AuthSidebar from "@/components/AuthSidebar";
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect} from 'react';
import { ImSpinner2 } from 'react-icons/im';
import { IoCheckmark } from "react-icons/io5";

const SignUp = () => {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [isLimitedCompany, setIsLimitedCompany] = useState<boolean | null>(null);
    const [isFormValid, setIsFormValid] = useState(false);
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [formData, setFormData] = useState({
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      companyName: ""
    });

    useEffect(() => {
  const basicValid =
    formData.firstName.trim() !== "" &&
    formData.lastName.trim() !== "" &&
    formData.email.trim() !== "" &&
    formData.password.trim() !== "" &&
    isLimitedCompany !== null &&
    (!isLimitedCompany || formData.companyName.trim() !== "");

  setIsFormValid(basicValid);
}, [formData, isLimitedCompany]);


    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  // const validateForm = () => {
  //   const basicValid =
  //     formData.firstName.trim() !== "" &&
  //     formData.lastName.trim() !== "" &&
  //     formData.email.trim() !== "" &&
  //     formData.password.trim() !== "";

  //   if (!basicValid) return false;

  //   if (isLimitedCompany === null) return false;

  //   if (isLimitedCompany && formData.companyName.trim() === "") {
  //     return false;
  //   }

  //   return true;
  // };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    setLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      console.log("Account Created", {
        ...formData,
        isLimitedCompany,
      });

      router.push("/dashboard");
    } catch (err: any) {
      console.error("Creating account failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const companyOptions = [
    { label: "Yes", value: true },
    { label: "No", value: false },
  ];



  return (
    <AuthSidebar
      welcomeTitle="Tell us about yourself"
      welcomeSubtitle="Enter your details to create an account"
    >
     <div className="pb-6">
       {/*============= Login Form =============*/}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="block text-sm md:text-base font-normal leading-relaxed text-grey-1 font-inter">
              First name
            </label>
            <input
              type="text"
              name="firstName"
              required
              disabled={loading}
              placeholder="Enter your first name"
              className="w-full px-4 py-3 rounded-xl border border-gray-2 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-inter text-gray-3 font-normal text-sm md:text-base disabled:bg-gray-50 disabled:text-gray-500"
              value={formData.firstName}
              onChange={handleInputChange}
            />

            {errors.firstName && (
              <p className="text-red-500 font-inter text-sm mt-1">{errors.firstName}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="block text-sm md:text-base font-normal leading-relaxed text-grey-1 font-inter">
             Last name
            </label>
            <input
              type="text"
              name="lastName"
              required
              disabled={loading}
              placeholder="Enter your last name"
              className="w-full px-4 py-3 rounded-xl border border-gray-2 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-inter text-gray-3 font-normal text-sm md:text-base disabled:bg-gray-50 disabled:text-gray-500"
              value={formData.lastName}
              onChange={handleInputChange}
            />
          </div>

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
           
             {errors.lastName && (
              <p className="text-red-500 font-inter text-sm mt-1">{errors.lastName}</p>
            )}
          </div>

          <div className="space-y-2">
             <label className="block text-sm md:text-base font-normal leading-relaxed text-grey-1 font-inter">
                Password
              </label>
             
              <input
                type="password"
                name="password"
                required
                disabled={loading}
                placeholder="Enter password"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-inter text-gray-3 font-normal text-sm md:text-base disabled:bg-gray-50 disabled:text-gray-500"
                value={formData.password}
                onChange={handleInputChange}
              />
           
             {errors.password && (
              <p className="text-red-500 font-inter text-sm mt-1">{errors.password}</p>
            )}
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <p className="block text-sm md:text-base font-normal leading-relaxed text-grey-1 font-inter">Do you Trade with a Limited Company?</p>

              {/* <div className="flex gap-4">
                {companyOptions.map((option) => {
                  const isSelected = isLimitedCompany === option.value;

                  return (
                    <button
                      key={option.label}
                      type="button"
                      onClick={() => setIsLimitedCompany(option.value)}
                      className={`px-5 py-2 rounded-xl text-sm md:text-base border border-gray-2 cursor-pointer duration-300 text-grey-1 transition-all flex items-center gap-1
                        ${
                          isSelected
                            ? "border-green-1"
                            : "border-gray-300"
                        }
                      `}
                    >
                      {option.label}

                      {option.value === true && isSelected && (
                        <IoCheckmark className="text-green-1" size={18} />
                      )}
                    </button>
                  );
                })}
              </div> */}

              <div className="flex gap-4">
                {companyOptions.map((option) => {
                  const isSelected = isLimitedCompany === option.value;

                  return (
                    <button
                      key={option.label}
                      type="button"
                      onClick={() => setIsLimitedCompany(option.value)}
                      className={`px-5 py-2 rounded-xl text-sm md:text-base border cursor-pointer duration-300 text-grey-1 transition-all flex items-center justify-center gap-1
                        ${
                          isSelected
                            ? "border-green-1"
                            : "border-gray-2"
                        }
                      `}
                    >
                      {option.label}

                      {isSelected && (
                        <IoCheckmark className="text-green-1" size={18} />
                      )}
                    </button>
                  );
                })}
              </div>

            </div>

            {isLimitedCompany && (
              <div className="space-y-2">
                <label className="block text-sm md:text-base font-normal leading-relaxed text-grey-1 font-inter">
                  Company name
                </label>

                <input
                  type="text"
                  name="companyName"
                  required={isLimitedCompany}
                  disabled={loading}
                  placeholder="Ltd. Company registered name"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-inter text-gray-3 font-normal text-sm md:text-base disabled:bg-gray-50 disabled:text-gray-500"
                  value={formData.companyName}
                  onChange={handleInputChange}
                />
              </div>
            )}

            {errors.isLimitedCompany && (
              <p className="text-red-500 text-sm mt-1">{errors.isLimitedCompany}</p>
            )}

          </div>

         
          <div className="space-y-6">
            <p className="text-sm md:text-base text-grey-1 font-inter leading-relaxed">
              By continuing, you agree to the <a href="#" className="text-primary hover:underline transition-colors duration-300 font-medium">Terms of use</a> and <a href="#" className="text-primary hover:underline transition-colors duration-300 font-medium">Privacy Policy</a>.
            </p>

            <button
              type="submit"
              disabled={loading || !isFormValid}
              className={`w-full text-white text-sm md:text-base py-4 rounded-full font-inter font-semibold transition-all flex items-center justify-center gap-2 
                  ${(loading || !isFormValid) ? "opacity-50 cursor-not-allowed bg-gray-3/60" : "bg-primary hover:bg-primary/10 hover:text-primary cursor-pointer"}
                `}
            >
              {loading ? (
                <>
                  <ImSpinner2 className="animate-spin text-primary" size={20} />
                  <p className="text-primary">Signing...</p>
                </>
              ) : (
                'Sign up'
              )}
            </button>

            <p className="text-sm md:text-base font-inter text-grey-1 leading-relaxed">
              Already have an account? <Link href="/login" className="text-primary hover:underline transition-colors duration-300 font-medium">Sign In</Link>
            </p>
          </div>
        </form>
     </div>
    </AuthSidebar>
  )
}

export default SignUp;