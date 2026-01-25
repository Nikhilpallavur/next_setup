"use client";

import { forwardRef, useState, useId } from "react";
import clsx from "clsx";

export interface TextInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helpText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerClassName?: string;
  labelClassName?: string;
  inputClassName?: string;
  errorClassName?: string;
  variant?: "default" | "filled";
}

// Helper function to get input classes
const getInputClasses = ({
  leftIcon,
  rightIcon,
  isPassword,
  error,
  variant,
  inputClassName,
  className,
}: {
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  isPassword: boolean;
  error?: string;
  variant?: "default" | "filled";
  inputClassName?: string;
  className?: string;
}) => {
  return clsx(
    "block w-full min-h-[44px] px-4 py-3 rounded-lg",
    "border text-(--text-primary)",
    "placeholder:text-(--text-secondary)",
    "transition-all duration-200",
    "focus:outline-none focus:ring-1 focus:ring-(--info) focus:border-transparent",
    "disabled:opacity-50 disabled:cursor-not-allowed",
    {
      "pl-10": leftIcon,
      "pr-10": rightIcon || isPassword,
      "border-(--error)": error,
      "border-(--border)": !error,
      "bg-(--bg-secondary)": variant === "filled",
    },
    inputClassName,
    className
  );
};

// Helper function to get label classes
const getLabelClasses = (error?: string, labelClassName?: string) => {
  return clsx(
    "block text-sm font-medium text-(--text-primary)",
    { "text-(--error)": error },
    labelClassName
  );
};

// Password toggle button component
const PasswordToggle = ({
  showPassword,
  togglePassword,
}: {
  showPassword: boolean;
  togglePassword: () => void;
}) => (
  <button
    type="button"
    onClick={togglePassword}
    className="text-(--text-secondary) hover:text-(--text-primary) transition-colors text-sm font-medium px-2 py-1"
    aria-label={showPassword ? "Hide password" : "Show password"}
    tabIndex={-1}
  >
    {showPassword ? "Hide" : "Show"}
  </button>
);

// Label component
const InputLabel = ({
  label,
  inputId,
  required,
  error,
  labelClassName,
}: {
  label: string;
  inputId: string;
  required?: boolean;
  error?: string;
  labelClassName?: string;
}) => (
  <label htmlFor={inputId} className={getLabelClasses(error, labelClassName)}>
    {label}
    {required && <span className="text-(--error) ml-1">*</span>}
  </label>
);

// Help text component
const HelpText = ({ helpText, inputId }: { helpText: string; inputId: string }) => (
  <p id={`${inputId}-help`} className="text-sm text-(--text-secondary)">
    {helpText}
  </p>
);

// Error message component
const ErrorMessage = ({ 
  error, 
  inputId, 
  errorClassName 
}: { 
  error: string; 
  inputId: string; 
  errorClassName?: string; 
}) => (
  <p
    id={`${inputId}-error`}
    className={clsx("text-xs text-(--error)", errorClassName)}
    role="alert"
  >
    {error}
  </p>
);

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  (
    {
      label,
      error,
      helpText,
      leftIcon,
      rightIcon,
      className,
      containerClassName,
      labelClassName,
      inputClassName,
      errorClassName,
      type = "text",
      required,
      disabled,
      id,
      variant = "default",
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === "password";
    const inputType = isPassword && showPassword ? "text" : type;

    // Use React's useId hook for generating unique IDs
    const generatedId = useId();
    const inputId = id || generatedId;

    const togglePassword = () => setShowPassword(!showPassword);

    return (
      <div className={clsx("space-y-2", containerClassName)}>
        {/* Label */}
        {label && (
          <InputLabel
            label={label}
            inputId={inputId}
            required={required}
            error={error}
            labelClassName={labelClassName}
          />
        )}

        {/* Input Container */}
        <div className="relative">
          {/* Left Icon */}
          {leftIcon && (
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-(--text-secondary)">
              {leftIcon}
            </div>
          )}

          {/* Input Field */}
          <input
            ref={ref}
            id={inputId}
            type={inputType}
            disabled={disabled}
            className={getInputClasses({
              leftIcon,
              rightIcon,
              isPassword,
              error,
              variant,
              inputClassName,
              className,
            })}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={
              error
                ? `${inputId}-error`
                : helpText
                ? `${inputId}-help`
                : undefined
            }
            {...props}
          />

          {/* Right Icon or Password Toggle */}
          {(rightIcon || isPassword) && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              {isPassword ? (
                <PasswordToggle
                  showPassword={showPassword}
                  togglePassword={togglePassword}
                />
              ) : (
                <div className="text-(--text-secondary)">
                  {rightIcon}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Help Text */}
        {helpText && !error && (
          <HelpText helpText={helpText} inputId={inputId} />
        )}

        {/* Error Message */}
        {error && (
          <ErrorMessage
            error={error}
            inputId={inputId}
            errorClassName={errorClassName}
          />
        )}
      </div>
    );
  }
);

TextInput.displayName = "TextInput";