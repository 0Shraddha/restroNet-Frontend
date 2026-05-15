"use client";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Button } from "../components/ui/button";
import {
  showErrorToast,
} from "../components/common/ToastNotification";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import {
  Form,
  useActionData,
  useNavigation,
  useSearchParams,
  Link,
  useSubmit,
  useLocation
} from "react-router-dom";
import { Eye, EyeOff, Utensils, Mail, User, Phone, Lock } from "lucide-react";
import {
  useSignupMutation,
  useLoginMutation,
} from "../state/restaurants/consumerApi";
import { toast } from "react-toastify";

export default function SignUpPage() {
  const navigation = useNavigation();
  const location = useLocation();
  const isConsumerRoute = location.pathname.toLowerCase().includes("consumer");
  const submit = useSubmit();
  const isSubmitting = navigation.state === "submitting";
  const actionData = useActionData();
  const [searchParams] = useSearchParams();
  const mode = searchParams.get("mode") || "login";
  const isLoginMode = mode === "login";
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm();

  const [isView, setIsView] = useState(false);
  const [isView2, setIsView2] = useState(false);

  useEffect(() => {
    if (actionData) {
      console.log(actionData.errors);
    }
  });
  const [signup] = useSignupMutation();
  const [login] = useLoginMutation();

  const handleClientSideValidation = async (data) => {
    const formData = new FormData();
    for (const key in data) {
      formData.append(key, data[key]);
    }
    let response = {};
    if (isLoginMode) {
      response = await login(formData).unwrap();
    } else {
      response = await signup(formData).unwrap();
    }
    console.log(response, response.user)
    if (isLoginMode) {
      if (response.success) {
        toast.success("User login successfully!");
        localStorage.setItem("user", JSON.stringify(response.user))
        navigate("/users");
      } else {
        toast.error("Enter valid credential!");
      }
    } else {
      if (response.success) {
        toast.success("User created successfully!");
        navigate("/consumer?mode=login");
      } else {
        toast.error("Could not create user check the data again");
      }
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-orange-600 via-orange-500 to-amber-500 p-12 flex-col justify-between relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <Utensils className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">RestroNet</span>
          </div>
        </div>
        
        <div className="relative z-10">
          <h2 className="text-4xl font-bold text-white mb-4 leading-tight">
            Discover the best restaurants in your area
          </h2>
          <p className="text-white/80 text-lg">
            Join thousands of food lovers who find their perfect dining experience with RestroNet.
          </p>
        </div>
        
        <div className="relative z-10 flex gap-2">
          <div className="w-12 h-1 bg-white/40 rounded-full" />
          <div className="w-12 h-1 bg-white rounded-full" />
          <div className="w-12 h-1 bg-white/40 rounded-full" />
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12">
        <div className="max-w-md w-full">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-orange-600 rounded-xl flex items-center justify-center">
              <Utensils className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">RestroNet</span>
          </div>

          {actionData && actionData.message && !actionData.errors && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
              <p className="text-red-600 text-sm text-center">{actionData.message}</p>
            </div>
          )}

          <Form
            action={isLoginMode ? "?mode=login" : "?mode=signup"}
            method="POST"
            onSubmit={handleSubmit(handleClientSideValidation)}
          >
            <div className="space-y-6">
              {/* Header */}
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {isLoginMode ? "Welcome back" : "Create account"}
                </h1>
                <p className="text-gray-500">
                  {isLoginMode
                    ? "Sign in to continue to RestroNet"
                    : "Sign up to discover amazing restaurants"}
                </p>
              </div>

              {/* Email Field */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-gray-700 font-medium">
                  Email address
                </Label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="w-5 h-5 text-gray-400" />
                  </div>
                  <Input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="name@example.com"
                    className="pl-12"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                        message: "Invalid email address",
                      },
                    })}
                  />
                </div>
                {errors.email && (
                  <p className="text-red-500 text-sm">{errors.email.message}</p>
                )}
              </div>

              {/* Fullname Field (Signup only) */}
              {!isLoginMode && (
                <div className="space-y-2">
                  <Label htmlFor="username" className="text-gray-700 font-medium">
                    Full name
                  </Label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <User className="w-5 h-5 text-gray-400" />
                    </div>
                    <Input
                      id="username"
                      type="text"
                      placeholder="John Doe"
                      className="pl-12"
                      {...register("username", {
                        required: "Full name is required",
                      })}
                    />
                  </div>
                  {errors.username && (
                    <p className="text-red-500 text-sm">{errors.username.message}</p>
                  )}
                </div>
              )}

              {/* Phone Field (Signup only) */}
              {!isLoginMode && (
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-gray-700 font-medium">
                    Phone number
                  </Label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Phone className="w-5 h-5 text-gray-400" />
                    </div>
                    <Input
                      id="phone"
                      type="number"
                      name="phone"
                      placeholder="Enter phone number"
                      className="pl-12"
                      {...register('phone', {
                        required: 'Phone number is required',
                        pattern: {
                          value: /^[0-9]{10}$/,
                          message: 'Phone number must be exactly 10 digits'
                        }
                      })}
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-red-500 text-sm">{errors.phone.message}</p>
                  )}
                </div>
              )}

              {/* Password Field */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-gray-700 font-medium">
                  Password
                </Label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="w-5 h-5 text-gray-400" />
                  </div>
                  <Input
                    id="password"
                    type={isView ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    className="pl-12 pr-12"
                    {...register("password", {
                      required: "Password is required",
                      minLength: {
                        value: 8,
                        message: "Password should be at least 8 characters long",
                      },
                      pattern: {
                        value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                        message: "Password must contain uppercase, lowercase, number, and special character",
                      },
                    })}
                  />
                  <button
                    type="button"
                    onClick={() => setIsView(!isView)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {isView ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-red-500 text-sm">{errors.password.message}</p>
                )}
              </div>

              {/* Confirm Password Field (Signup only) */}
              {!isLoginMode && (
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-gray-700 font-medium">
                    Confirm password
                  </Label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Lock className="w-5 h-5 text-gray-400" />
                    </div>
                    <Input
                      id="confirmPassword"
                      type={isView2 ? "text" : "password"}
                      placeholder="Confirm your password"
                      className="pl-12 pr-12"
                      {...register("confirmPassword", {
                        required: "Confirm Password is required",
                        validate: (value) =>
                          value === getValues("password") || "Passwords do not match",
                      })}
                    />
                    <button
                      type="button"
                      onClick={() => setIsView2(!isView2)}
                      className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      {isView2 ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="text-red-500 text-sm">{errors.confirmPassword.message}</p>
                  )}
                </div>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full"
                size="lg"
                disabled={isSubmitting}
              >
                {isSubmitting
                  ? "Please wait..."
                  : isLoginMode
                    ? "Sign in"
                    : "Create account"}
              </Button>

              {/* Links */}
              <div className="text-center space-y-3">
                {isLoginMode && (
                  <Link
                    to="/forget-password"
                    className="text-sm text-orange-600 hover:text-orange-700 font-medium hover:underline"
                  >
                    Forgot your password?
                  </Link>
                )}

                <p className="text-gray-500 text-sm">
                  {isLoginMode ? (
                    <>
                      Don&apos;t have an account?{" "}
                      <Link
                        to="/consumer?mode=signup"
                        className="text-orange-600 hover:text-orange-700 font-semibold hover:underline"
                      >
                        Sign up
                      </Link>
                    </>
                  ) : (
                    <>
                      Already have an account?{" "}
                      <Link
                        to="/consumer?mode=login"
                        className="text-orange-600 hover:text-orange-700 font-semibold hover:underline"
                      >
                        Sign in
                      </Link>
                    </>
                  )}
                </p>
              </div>
            </div>
          </Form>
        </div>
      </div>
    </div>
  );
}
