'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button, Text, TextInput } from '@/components/ui';
import { validationSchemas } from '@/lib';

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors = validationSchemas.register(formData);
    setErrors(newErrors);
    
    if (Object.keys(newErrors).length > 0) return;
    
    setIsLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      router.push('/login');
    } catch {
      setErrors({ form: 'Registration failed. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-block">
            <Text variant="heading" className="text-3xl font-bold text-(--text-primary)">
               Create your account
            </Text>
          </Link>
        </div>

        {/* Registration Card */}
        <div className="bg-(--card-bg) rounded-xl shadow-lg border border-(--border-color) p-8 ">
          {errors.form && (
            <div className="mb-6 p-4 bg-(--error)/10 border border-(--error)/30 rounded-lg">
              <Text variant="body" className="text-(--error) text-center">
                {errors.form}
              </Text>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <TextInput
              label="Full Name"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              error={errors.name}
              required
            />
            
            <TextInput
              label="Email Address"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              error={errors.email}
              required
            />
            
            <TextInput
              label="Password"
              type="password"
              value={formData.password}
              onChange={(e) => handleInputChange('password', e.target.value)}
              error={errors.password}
              required
              helpText="Must be at least 6 characters"
            />
            
            <TextInput
              label="Confirm Password"
              type="password"
              value={formData.confirmPassword}
              onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
              error={errors.confirmPassword}
              required
            />
            
            {/* Terms Agreement */}
            <div className="flex items-start">
              <input
                type="checkbox"
                id="terms"
                className="h-4 w-4 mt-1 mr-3 text-(--button-bg-primary) focus:ring-(--button-bg-primary) border-(--border-color) rounded"
                required
              />
              <label htmlFor="terms" className="text-sm text-(--text-secondary)">
                I agree to the{' '}
                <Link href="/terms" className="text-(--button-bg-primary) hover:underline">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link href="/privacy" className="text-(--button-bg-primary) hover:underline">
                  Privacy Policy
                </Link>
              </label>
            </div>
            
            <Button
              variant="primary"
              className="w-full py-3"
              disabled={isLoading}
            >
              {isLoading ? 'Creating Account...' : 'Sign Up'}
            </Button>
          </form>
          
          {/* Divider */}
          <div className="my-8 flex items-center">
            <div className="flex-grow border-t border-(--border-color)"></div>
            <span className="mx-4 text-sm text-(--text-secondary)">Or</span>
            <div className="flex-grow border-t border-(--border-color)"></div>
          </div>
          
          {/* Sign In Link */}
          <div className="text-center">
            <Text variant="body" className="text-(--text-secondary)">
              Already have an account?{' '}
              <Link 
                href="/login" 
                className="font-semibold text-(--button-bg-primary) hover:text-(--button-bg-primary)/80 transition-colors"
              >
                Sign in
              </Link>
            </Text>
          </div>
        </div>
      </div>
    </div>
  );
}