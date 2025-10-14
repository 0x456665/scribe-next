"use client";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { EyeClosed, Eye } from "lucide-react";
import { useState } from "react";
import { Button } from "../ui/button";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/store/hooks";
import { setCredentials, setError } from "@/store/slices/authSlice";
import { useLoginMutation, useRegisterMutation } from "@/store/api/authApi";
import type { ApiError } from "@/types/error";

function FormComponent({
  type,
}: {
  type: "login" | "register";
}) {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useRouter();
  const dispatch = useAppDispatch();
  
  const [login, { isLoading: isLoginLoading }] = useLoginMutation();
  const [register, { isLoading: isRegisterLoading }] = useRegisterMutation();
  
  const isLoading = isLoginLoading || isRegisterLoading;

  const formSchema = z.object({
    email: z.email("Please enter a valid email"),
    password: z.string().min(6, "Password must be at least 6 characters"),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function submit(values: z.infer<typeof formSchema>) {
    try {
      const response = type === "login" 
        ? await login({ email: values.email, password: values.password }).unwrap()
        : await register({ email: values.email, password: values.password }).unwrap();

      dispatch(setCredentials({
        user: response.user,
        accessToken: response.access_token,
      }));

      toast.success(
        `Successfully ${type === "login" ? "logged in" : "registered"}`,
      );
      
      setTimeout(() => {
        navigate.push("/dashboard/transcribe");
      }, 1000);
    } catch (error: unknown) {
      console.error("Auth error:", error);
      const apiError = error as ApiError;
      const errorMessage = 
        apiError?.data?.message ||
        apiError?.data?.detail ||
        apiError?.message ||
        `${type === "login" ? "Login" : "Registration"} failed`;
      
      dispatch(setError(errorMessage));
      toast.error(errorMessage);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(submit)} className="space-y-5 lg:w-sm">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-purple-400">Email</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  type="email"
                  placeholder="Enter your email"
                  className="h-10 ring-purple-500 ring"
                  disabled={isLoading}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-purple-400">Password</FormLabel>
              <FormControl>
                <div className="relative">
                  <Input
                    {...field}
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    className="h-10 ring-purple-500 ring pr-10"
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    className="absolute right-2 top-2 hover:text-purple-600"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={isLoading}
                  >
                    {showPassword ? (
                      <Eye className="h-5 w-5" />
                    ) : (
                      <EyeClosed className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          className="px-4 py-3 w-full h-10 bg-purple-500 hover:bg-purple-600 disabled:opacity-50"
          disabled={isLoading}
        >
          {isLoading
            ? `${type === "login" ? "Logging in" : "Registering"}...`
            : type === "login"
              ? "Login"
              : "Register"}
        </Button>
      </form>
    </Form>
  );
}

export default FormComponent;
