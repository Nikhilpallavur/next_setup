'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button, Text, TextInput } from '@/components/ui';
import { validationSchemas } from '@/lib/validations';

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    const newErrors = validationSchemas.login(formData);
    setErrors(newErrors);
    
    if (Object.keys(newErrors).length > 0) return;
    
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // TODO: Replace with actual API call
      // const response = await fetch('/api/auth/login', {
      //   method: 'POST',
      //   body: JSON.stringify({ ...formData, rememberMe }),
      // });
      
      // On successful login
      router.push('/dashboard');
    } catch {
      setErrors({ form: 'Invalid email or password' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
    if (errors.form) setErrors(prev => ({ ...prev, form: '' }));
  };



  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
            <Text variant="heading" className="text-3xl font-bold text-(--text-primary)">
            Sign in 
            </Text>
        </div>

        {/* Login Card */}
        <div className="bg-(--card-bg) rounded-xl shadow-lg border border-(--border-color) p-8">
          {errors.form && (
            <div className="mb-6 p-4 bg-(--error)/10 border border-(--error)/30 rounded-lg">
              <Text variant="body" className="text-(--error) text-center">
                {errors.form}
              </Text>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Input */}
            <TextInput
              label="Email Address"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              error={errors.email}
              required
              autoComplete="email"
            />

            {/* Password Input */}
            <TextInput
              label="Password"
              type="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={(e) => handleInputChange('password', e.target.value)}
              error={errors.password}
              required
              autoComplete="current-password"
            />

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 text-(--button-bg-primary) focus:ring-(--button-bg-primary) border-(--border-color) rounded"
                />
                <label htmlFor="remember-me" className="ml-2 text-sm text-(--text-secondary)">
                  Remember me for 30 days
                </label>
              </div>

              <Link
                href="/forgot-password"
                className="text-sm text-(--button-bg-primary) hover:text-(--button-bg-primary)/80 transition-colors"
              >
                Forgot password?
              </Link>
            </div>

            {/* Submit Button */}
            <Button
              variant="primary"
              className="w-full py-3"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <span className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                  Signing in...
                </span>
              ) : (
                'Sign In'
              )}
            </Button>
          </form>

          {/* Divider */}
          <div className="my-8 flex items-center">
            <div className="flex-grow border-t border-(--border-color)"></div>
            <span className="mx-4 text-sm text-(--text-secondary)">Don&apos;t have an account?</span>
            <div className="flex-grow border-t border-(--border-color)"></div>
          </div>

          {/* Sign Up Link */}
          <div className="text-center">
            <Text variant="body" className="text-(--text-secondary)">
              Create a new account{' '}
              <Link
                href="/register"
                className="font-semibold text-(--button-bg-primary) hover:text-(--button-bg-primary)/80 transition-colors"
              >
                Sign up now
              </Link>
            </Text>
          </div>
        </div>
      </div>
    </div>
  );
}