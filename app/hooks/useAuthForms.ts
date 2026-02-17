import { useFormik } from 'formik';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { useAuthStore } from '@store/AuthStore';
import {
    loginSchema,
    registerSchema,
    forgotPasswordSchema,
    LoginFormValues,
    RegisterFormValues,
    ForgotPasswordFormValues,
} from '@utils/formSchemas';

// Login Form Hook
export const useLoginForm = () => {
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();
    const { login } = useAuthStore();

    const formik = useFormik<LoginFormValues>({
        initialValues: {
            email: __DEV__ ? "user@exmp.com" : '',
            password: __DEV__ ? "123456" : '',
        },
        validationSchema: loginSchema,
        onSubmit: async (values) => {
            setIsLoading(true);
            try {
                // Simulate API call
                await new Promise((resolve) => setTimeout(resolve, 1500));

                // Mock successful login
                login(
                    {
                        id: '1',
                        username: values.email.split('@')[0],
                        email: values.email,
                        avatar: undefined,
                    },
                    'mock-token-123'
                );

                router.replace('/(main)/(tabs)');
            } catch (error) {
                console.error('Login error:', error);
            } finally {
                setIsLoading(false);
            }
        },
    });

    return {
        formik,
        isLoading,
    };
};

// Register Form Hook
export const useRegisterForm = () => {
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();
    const { login } = useAuthStore();

    const formik = useFormik<RegisterFormValues>({
        initialValues: {
            fullName: '',
            username: '',
            email: '',
            phone: '',
            password: '',
            confirmPassword: '',
            acceptTerms: false,
        },
        validationSchema: registerSchema,
        onSubmit: async (values) => {
            setIsLoading(true);
            try {
                // Simulate API call
                await new Promise((resolve) => setTimeout(resolve, 2000));

                // Mock successful registration
                login(
                    {
                        id: '1',
                        username: values.username,
                        email: values.email,
                        avatar: undefined,
                    },
                    'mock-token-123'
                );

                router.replace('/(main)/(tabs)');
            } catch (error) {
                console.error('Registration error:', error);
            } finally {
                setIsLoading(false);
            }
        },
    });

    return {
        formik,
        isLoading,
    };
};

// Forgot Password Form Hook
export const useForgotPasswordForm = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [emailSent, setEmailSent] = useState(false);
    const router = useRouter();

    const formik = useFormik<ForgotPasswordFormValues>({
        initialValues: {
            email: '',
        },
        validationSchema: forgotPasswordSchema,
        onSubmit: async (values) => {
            setIsLoading(true);
            try {
                // Simulate API call
                await new Promise((resolve) => setTimeout(resolve, 1500));

                setEmailSent(true);

                // Navigate back to login after 3 seconds
                setTimeout(() => {
                    router.replace('/(auth)/login');
                }, 3000);
            } catch (error) {
                console.error('Forgot password error:', error);
            } finally {
                setIsLoading(false);
            }
        },
    });

    return {
        formik,
        isLoading,
        emailSent,
    };
};
