import { useState } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { useAuth } from "@/App";
import { Heart } from "lucide-react";
import { BLOOD_TYPES } from "@/lib/constants";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const signupSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  bloodType: z.enum(BLOOD_TYPES),
  age: z.number().min(18, "Must be at least 18 years old").max(65, "Must be under 65 years old"),
  location: z.string().min(2, "Location is required"),
});

type LoginForm = z.infer<typeof loginSchema>;
type SignupForm = z.infer<typeof signupSchema>;

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [, setLocation] = useLocation();
  const { login } = useAuth();
  const { toast } = useToast();

  const loginForm = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const signupForm = useForm<SignupForm>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      email: "",
      password: "",
      firstName: "",
      lastName: "",
      phone: "",
      bloodType: "O+",
      age: 25,
      location: "",
    },
  });

  const loginMutation = useMutation({
    mutationFn: async (data: LoginForm) => {
      const response = await apiRequest("POST", "/api/auth/login", data);
      return await response.json();
    },
    onSuccess: (user) => {
      login(user);
      toast({
        title: "Welcome back!",
        description: "You have successfully logged in.",
      });
      setLocation("/dashboard");
    },
    onError: (error) => {
      toast({
        title: "Login failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const signupMutation = useMutation({
    mutationFn: async (data: SignupForm) => {
      const response = await apiRequest("POST", "/api/auth/register", data);
      return await response.json();
    },
    onSuccess: (user) => {
      login(user);
      toast({
        title: "Welcome to LifeBridge!",
        description: "Your account has been created successfully.",
      });
      setLocation("/dashboard");
    },
    onError: (error) => {
      toast({
        title: "Registration failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onLoginSubmit = (data: LoginForm) => {
    loginMutation.mutate(data);
  };

  const onSignupSubmit = (data: SignupForm) => {
    signupMutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-red-50/30 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-primary rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl">
            <Heart className="text-white" size={32} />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            {isLogin ? "Welcome Back" : "Join"} 
            <span className="text-gradient"> LifeBridge</span>
          </h1>
          <p className="text-xl text-gray-600">
            {isLogin 
              ? "Sign in to continue your life-saving journey" 
              : "Create your account and start saving lives today"
            }
          </p>
        </div>

        {/* Auth Card */}
        <div className="card-modern p-8 bg-[#fffcfc]">
          {/* Toggle Buttons */}
          <div className="flex rounded-2xl bg-gray-100 p-2 mb-8">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
                isLogin 
                  ? 'bg-white text-gray-900 shadow-md' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
                !isLogin 
                  ? 'bg-white text-gray-900 shadow-md' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Sign Up
            </button>
          </div>
          {isLogin ? (
            <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="email" className="text-gray-700 font-medium">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    {...loginForm.register("email")}
                    className="mt-2 h-12 rounded-xl border-2 border-gray-200 focus:border-red-500 px-4 text-lg"
                    placeholder="Enter your email"
                  />
                  {loginForm.formState.errors.email && (
                    <p className="text-sm text-red-500 mt-2 flex items-center">
                      {loginForm.formState.errors.email.message}
                    </p>
                  )}
                </div>
                
                <div>
                  <Label htmlFor="password" className="text-gray-700 font-medium">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    {...loginForm.register("password")}
                    className="mt-2 h-12 rounded-xl border-2 border-gray-200 focus:border-red-500 px-4 text-lg"
                    placeholder="Enter your password"
                  />
                  {loginForm.formState.errors.password && (
                    <p className="text-sm text-red-500 mt-2 flex items-center">
                      {loginForm.formState.errors.password.message}
                    </p>
                  )}
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full btn-primary h-14 text-lg font-semibold rounded-xl"
                disabled={loginMutation.isPending}
              >
                {loginMutation.isPending ? "Signing In..." : "Sign In & Save Lives"}
              </Button>
              
              <p className="text-center text-gray-600 text-sm">
                Don't have an account?{" "}
                <button 
                  type="button"
                  onClick={() => setIsLogin(false)}
                  className="text-red-500 font-semibold hover:text-red-600"
                >
                  Sign up here
                </button>
              </p>
            </form>
          ) : (
            <form onSubmit={signupForm.handleSubmit(onSignupSubmit)} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName" className="text-gray-700 font-medium">First Name</Label>
                  <Input
                    id="firstName"
                    {...signupForm.register("firstName")}
                    className="mt-2 h-12 rounded-xl border-2 border-gray-200 focus:border-red-500 px-4 bg-[#e3d8d8]"
                    placeholder="John"
                  />
                  {signupForm.formState.errors.firstName && (
                    <p className="text-sm text-red-500 mt-1">
                      {signupForm.formState.errors.firstName.message}
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="lastName" className="text-gray-700 font-medium">Last Name</Label>
                  <Input
                    id="lastName"
                    {...signupForm.register("lastName")}
                    className="mt-2 h-12 rounded-xl border-2 border-gray-200 focus:border-red-500 px-4"
                    placeholder="Doe"
                  />
                  {signupForm.formState.errors.lastName && (
                    <p className="text-sm text-red-500 mt-1">
                      {signupForm.formState.errors.lastName.message}
                    </p>
                  )}
                </div>
              </div>
              
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  {...signupForm.register("email")}
                  className="mt-1"
                />
                {signupForm.formState.errors.email && (
                  <p className="text-sm text-red-600 mt-1">
                    {signupForm.formState.errors.email.message}
                  </p>
                )}
              </div>
              
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  {...signupForm.register("phone")}
                  className="mt-1"
                />
                {signupForm.formState.errors.phone && (
                  <p className="text-sm text-red-600 mt-1">
                    {signupForm.formState.errors.phone.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  {...signupForm.register("location")}
                  placeholder="City, State"
                  className="mt-1"
                />
                {signupForm.formState.errors.location && (
                  <p className="text-sm text-red-600 mt-1">
                    {signupForm.formState.errors.location.message}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="bloodType">Blood Type</Label>
                  <Select onValueChange={(value) => signupForm.setValue("bloodType", value as any)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      {BLOOD_TYPES.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {signupForm.formState.errors.bloodType && (
                    <p className="text-sm text-red-600 mt-1">
                      {signupForm.formState.errors.bloodType.message}
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="age">Age</Label>
                  <Input
                    id="age"
                    type="number"
                    min="18"
                    max="65"
                    {...signupForm.register("age", { valueAsNumber: true })}
                    className="mt-1"
                  />
                  {signupForm.formState.errors.age && (
                    <p className="text-sm text-red-600 mt-1">
                      {signupForm.formState.errors.age.message}
                    </p>
                  )}
                </div>
              </div>
              
              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  {...signupForm.register("password")}
                  className="mt-1"
                />
                {signupForm.formState.errors.password && (
                  <p className="text-sm text-red-600 mt-1">
                    {signupForm.formState.errors.password.message}
                  </p>
                )}
              </div>

              <Button 
                type="submit" 
                className="w-full btn-primary h-14 text-lg font-semibold rounded-xl"
                disabled={signupMutation.isPending}
              >
                {signupMutation.isPending ? "Creating Account..." : "Join LifeBridge"}
              </Button>
              
              <p className="text-center text-gray-600 text-sm">
                Already have an account?{" "}
                <button 
                  type="button"
                  onClick={() => setIsLogin(true)}
                  className="text-red-500 font-semibold hover:text-red-600"
                >
                  Sign in here
                </button>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
