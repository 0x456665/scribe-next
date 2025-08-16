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
import { AxiosError, type AxiosResponse } from "axios";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/store/userStore";

function FormComponent({
  onSubmit,
  type,
}: {
  onSubmit: (
    email: string,
    password: string,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ) => Promise<AxiosResponse<any, any>>;
  type: "login" | "register";
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useRouter();
  const { setEmail, setAccessToken } = useUserStore();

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
    setIsLoading(true);

    try {
      const response = await onSubmit(values.email, values.password);

      if (response.status === 200) {
        setEmail(response.data.user.email || values.email);
        setAccessToken(response.data.access_token);
        setTimeout(() => {
          navigate.push("/transcribe");
        }, 3000);
        toast.success(
          `Successfully ${type === "login" ? "logged in" : "registered"}`,
        );
      }
    } catch (error: unknown) {
      if (error instanceof AxiosError) {
        console.error("Auth error:", error.response?.data);
        const errorMessage =
          error.response?.data?.message ||
          error.response?.data?.detail ||
          error.response?.data ||
          `${type === "login" ? "Login" : "Registration"} failed`;
        toast.error(errorMessage);
      } else {
        toast.error("Something went wrong");
      }
    } finally {
      setIsLoading(false);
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
