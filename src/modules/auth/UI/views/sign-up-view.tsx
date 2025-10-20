"use client";
import {z} from "zod";
import { OctagonAlertIcon, CheckCircleIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";

import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertTitle } from "@/components/ui/alert";
import {
    Form,
    FormField,
    FormControl, 
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";

const formSchema = z.object({
    name : z.string().min(1, "Name is required"),
    email: z.string().email(),
    password: z.string().min(1,{ message: "Password is required" }),
    confirmPassword: z.string().min(1,{ message: "Password is required" }),
})
 .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"]
 });

export const SignUpView = () => {
    const router = useRouter();
    const [pending, setPending] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
            password: "",
            confirmPassword: "",
        },
    });
    const onSubmit = (data: z.infer<typeof formSchema>) => {
        setError(null);
        setSuccess(false);
        setPending(true);

        authClient.signUp.email(
            {
                name: data.name,
                email: data.email,
                password: data.password,
            },
            {
                onSuccess: () => {
                    setPending(false);
                    setSuccess(true);
                    // Reset form after successful signup
                    form.reset();
                },
                onError: ({ error }: { error: { message?: string } }) => {
                    setPending(false);
                    setError(error.message || "An error occurred during sign up.");
                }
            }
        );
    };

    const onSocial = (provider: "github" | "google" | "apple") => {
        setError(null);
        setSuccess(false);
        setPending(true);

        authClient.signIn.social(
            {
                provider: provider,
            },
            {
                onSuccess: () => {
                    setPending(false);
                    setSuccess(true);
                },
                onError: ({ error }: { error: { message?: string } }) => {
                    setPending(false);
                    setError(error.message || "An error occurred during sign up.");
                }
            }
        );
    };

    return (
        <>
            <div className="flex flex-col gap-4 max-w-md mx-auto">
                <Card className="w-full">
                    <CardContent className="p-0">
                        <div className="pt-3 bg-radial to-white relative hidden md:flex flex-col gap-y-2 items-center justify-center">
                            <img src="/logo.svg" alt="Visualmeet Logo" className="h-12 w-12" />
                            <p className="text-lg text-blue-500 font-semibold">
                                visualmeet
                            </p>
                        </div>
                        <Form {...form}>
                            <form className="p-4 md:p-6" onSubmit={form.handleSubmit(onSubmit)}>
                                <div className="flex flex-col gap-4">
                                    <div className="flex flex-col items-center text-center">
                                        <h1 className="text-xl font-semibold"> 
                                            Let's Get Started
                                        </h1>
                                        <p className="text-muted-foreground text-xs">
                                            Create your account to get started
                                        </p>
                                    </div>
                                    <div className="grid gap-3">
                                        <FormField
                                            control={form.control}
                                            name="name"
                                            render={({ field }: { field: any }) => (
                                                <FormItem>
                                                    <FormLabel className="text-sm">Name</FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            type="text"
                                                            placeholder="Enter your Name"
                                                            className="h-9"
                                                            {...field}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="email"
                                            render={({ field }: { field: any }) => (
                                                <FormItem>
                                                    <FormLabel className="text-sm">Email</FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            type="email"
                                                            placeholder="Enter your email"
                                                            className="h-9"
                                                            {...field}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="password"
                                            render={({ field }: { field: any }) => (
                                                <FormItem>
                                                    <FormLabel className="text-sm">Password</FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            type="password"
                                                            placeholder="Enter your password"
                                                            className="h-9"
                                                            {...field}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="confirmPassword"
                                            render={({ field }: { field: any }) => (
                                                <FormItem>
                                                    <FormLabel className="text-sm">Confirm Password</FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            type="password"
                                                            placeholder="Re-enter your password"
                                                            className="h-9"
                                                            {...field}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                    {success && (
                                        <Alert className="bg-green-50 border-green-200" variant="default">
                                            <CheckCircleIcon className="h-4 w-4 text-green-600" />
                                            <AlertTitle className="text-sm text-green-800">
                                                Account created successfully! You can now sign in.
                                            </AlertTitle>
                                        </Alert>
                                    )}
                                    {error && (
                                        <Alert className="bg-destructive/10 border-none" variant="destructive">
                                            <OctagonAlertIcon className="h-4 w-4 !text-destructive" />
                                            <AlertTitle className="text-sm">
                                                {error}
                                            </AlertTitle>
                                        </Alert>
                                    )}
                                    <Button 
                                        disabled={pending}
                                        className="w-full h-9" 
                                        type="submit">
                                        Sign up
                                    </Button>

                                    <p className="text-xs text-muted-foreground text-center">
                                        Already have an Account?{" "}
                                        <a
                                            href="/sign-in"
                                            className="text-blue-600 hover:underline"
                                        >
                                            Sign In
                                        </a>
                                    </p>
                                    <div className="after:border-border relative text-center text-xs after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
                                        <span className="bg-card text-muted-foreground relative z-10 px-2">
                                            Or continue with
                                        </span>
                                    </div>
                                    <div className="grid grid-cols-3 gap-2">
                                        <Button
                                            disabled={pending}
                                            onClick={() => onSocial("google")}
                                            variant="outline"
                                            type="button"
                                            className="w-full h-8 text-xs"
                                        >
                                            Google
                                        </Button>

                                        <Button
                                            disabled={pending}
                                            onClick={() => onSocial("apple")}
                                            variant="outline"
                                            type="button"
                                            className="w-full h-8 text-xs"
                                        >
                                            Apple
                                        </Button>
                                        <Button
                                            disabled={pending}
                                            onClick={() => onSocial("github")}
                                            variant="outline"
                                            type="button"
                                            className="w-full h-8 text-xs"
                                        >
                                            Github
                                        </Button>
                                    </div>
                                </div>
                            </form>
                        </Form>
                    </CardContent>
                </Card>
                <div className="text-muted-foreground *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4">
                    <p>
                        By signing up, you agree to our{" "}
                        <a href="/terms" className="text-blue-600 hover:underline">
                            Terms of Service
                        </a>{" "}
                        and{" "}
                        <a href="/privacy" className="text-blue-600 hover:underline">
                            Privacy Policy
                        </a>.
                    </p>
                </div>
            </div>
        </>
    );
};