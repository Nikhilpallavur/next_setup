// Email validation regex
export const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Password validation regex
export const passwordRegex = {
  minLength: (min: number = 6) => new RegExp(`^.{${min},}$`),
  hasUpperCase: /[A-Z]/,
  hasLowerCase: /[a-z]/,
  hasNumber: /\d/,
  hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/,
};

// Validation functions
export const validations = {
  email: (email: string): string | null => {
    if (!email.trim()) return 'Email is required';
    if (!emailRegex.test(email)) return 'Please enter a valid email';
    return null;
  },

  password: (password: string, minLength: number = 6): string | null => {
    if (!password) return 'Password is required';
    if (password.length < minLength) return `Password must be at least ${minLength} characters`;
    return null;
  },

  required: (value: string, fieldName: string): string | null => {
    if (!value.trim()) return `${fieldName} is required`;
    return null;
  },

  minLength: (value: string, min: number, fieldName: string): string | null => {
    if (value.length < min) return `${fieldName} must be at least ${min} characters`;
    return null;
  },

  maxLength: (value: string, max: number, fieldName: string): string | null => {
    if (value.length > max) return `${fieldName} must be less than ${max} characters`;
    return null;
  },

  match: (value1: string, value2: string, fieldName: string): string | null => {
    if (value1 !== value2) return `${fieldName} do not match`;
    return null;
  },
};

// Form validation schemas
export const validationSchemas = {
  login: (data: { email: string; password: string }) => {
    const errors: Record<string, string> = {};
    
    const emailError = validations.email(data.email);
    if (emailError) errors.email = emailError;
    
    const passwordError = validations.password(data.password);
    if (passwordError) errors.password = passwordError;
    
    return errors;
  },

  register: (data: { 
    email: string; 
    password: string; 
    confirmPassword: string;
    name?: string;
  }) => {
    const errors: Record<string, string> = {};
    
    const emailError = validations.email(data.email);
    if (emailError) errors.email = emailError;
    
    const passwordError = validations.password(data.password);
    if (passwordError) errors.password = passwordError;
    
    if (data.password !== data.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }
    
    if (data.name) {
      const nameError = validations.required(data.name, 'Name');
      if (nameError) errors.name = nameError;
    }
    
    return errors;
  },
};