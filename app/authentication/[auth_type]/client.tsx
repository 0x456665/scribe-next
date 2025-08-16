"use client";
import { authAPI } from "@/axios/api";
import FormComponent from "@/components/auth/Form";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function AuthenticationClient({
  auth_type,
}: {
  auth_type: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center h-full">
      <Tabs defaultValue={auth_type as string}>
        <TabsList className="flex w-full items-center justify-center h-10 ">
          <TabsTrigger
            value="login"
            className="data-[state=active]:bg-purple-500 data-[state=active]:text-white"
          >
            Login
          </TabsTrigger>
          <TabsTrigger
            value="register"
            className="data-[state=active]:bg-purple-500 data-[state=active]:text-white"
          >
            Register
          </TabsTrigger>
        </TabsList>
        <TabsContent value="login">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl bg-gradient-to-r from-purple-600 via-purple-500 to-blue-500 bg-clip-text text-transparent group-hover:from-purple-500 group-hover:to-blue-400 transition-all duration-200">
                Login
              </CardTitle>
              <CardDescription>
                Sign in to your account to access the app
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FormComponent type="login" onSubmit={authAPI.login} />
            </CardContent>
            <CardFooter></CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="register">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl bg-gradient-to-r from-purple-600 via-purple-500 to-blue-500 bg-clip-text text-transparent group-hover:from-purple-500 group-hover:to-blue-400 transition-all duration-200">
                Register
              </CardTitle>
              <CardDescription>
                Create an account to get started
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FormComponent type="register" onSubmit={authAPI.register} />
            </CardContent>
            <CardFooter></CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
