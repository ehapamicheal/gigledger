"use client";

import { ImSpinner2 } from "react-icons/im";

interface SubmitButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text?: string;
  loadingText?: string;
  loading?: boolean;
  textColor?: string;
  spinnerColor?: string;
  loadingTextColor?: string;
}

const SubmitButton: React.FC<SubmitButtonProps> = ({
  text = "Submit",
  loadingText = "Loading...",
  loading = false,
  textColor = "text-white",
  spinnerColor = "text-white",
  loadingTextColor = "text-white",
  className = "",
  disabled,
  type = "submit",
  ...props
}) => {
  const isDisabled = loading || disabled;

  return (
    <button
      type={type}
      disabled={isDisabled}
      className={`w-full text-sm md:text-base py-4 rounded-full font-inter font-semibold transition-all flex items-center justify-center gap-2
        ${
          isDisabled
            ? "opacity-50 cursor-not-allowed bg-gray-3/60"
            : "bg-primary hover:bg-primary/10 hover:text-primary cursor-pointer"
        }
        ${textColor}
        ${className}
      `}
      {...props}
    >
      {loading ? (
        <>
          <ImSpinner2 className={`animate-spin ${spinnerColor}`} size={20} />
          <span className={loadingTextColor}>{loadingText}</span>
        </>
      ) : (
        text
      )}
    </button>
  );
};

export default SubmitButton;