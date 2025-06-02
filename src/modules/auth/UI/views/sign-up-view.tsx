"use client";
import {z} from "zod";
import { OctagonAlertIcon } from "lucide-react";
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
    path: ["confirmPassord",]
 });

export const SignUpView = () => {
    const route =useRouter();
    const [pending , setPending] = useState(false);
    const [error , setError] = useState<string | null>(null);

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
                    route.push("/");
                },
                onError: ({ error }: { error: { message?: string } }) => {
                    setPending(false);
                    setError(error.message || "An error occurred during sign in.");
                }
            }
        );
    };

    return (
        <>
            <div className="flex flex-col gap-6">
                <Card>
                    <CardContent>
                            <div className="pt-4 bg-radial to-white relative hidden md:flex flex-col gap-y-4 items-center justify-center">
                            <img src="/logo.svg" alt="Visualmeet Logo" className="h-[92px] w-[92px]" />
                            <p className="text-2xl text-blue-500 font-semibold ">
                                visualmeet
                            </p>
                        </div>
                        <Form {...form}>
                            <form className="p-6 md:p-8" onSubmit={form.handleSubmit(onSubmit)}>
                                <div className="flex flex-col gap-6">
                                    <div className="flex flex-col items-center text-center">
                                        <h1 className="text-2xl font-semibold"> 
                                            Let's Get Started
                                        </h1>
                                        <p className="text-muted-foreground text-sm">
                                            Create your account to get started
                                        </p>
                                    </div>
                                    <div className="grid gap-4">
                                        <FormField
                                            control={form.control}
                                            name="name"
                                            render={({ field }: { field: any }) => (
                                                <FormItem>
                                                    <FormLabel>Name</FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            type="text"
                                                            placeholder="Enter your Name"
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
                                                    <FormLabel>Email</FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            type="email"
                                                            placeholder="Enter your email"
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
                                                    <FormLabel>Password</FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            type="password"
                                                            placeholder="Enter your password"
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
                                                    <FormLabel>Confirm Password</FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            type="password"
                                                            placeholder="Re-enter your password"
                                                            {...field}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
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
                                        className="w-full" 
                                        type="submit">

                                        Sign up
                                    </Button>

                                    <p className="text-sm text-muted-foreground text-center">
                                        Already have an Account?{" "}
                                        <a
                                            href="/sign-in"
                                            className="text-blue-600 hover:underline"
                                        >
                                            Sign In
                                        </a>
                                    </p>
                                    <div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
                                        <span className="bg-card text-muted-foreground relative z-10 px-2">
                                            Or continue with
                                        </span>
                                    </div>
                                    <div className="grid grid-cols-3 gap-4">
                                        <Button
                                            disabled={pending}
                                            variant="outline"
                                            type="button"
                                            className="w-full"
                                        >
                                            Google
                                        </Button>

                                        <Button
                                            disabled={pending}
                                            variant="outline"
                                            type="button"
                                            className="w-full"
                                        >
                                            Apple
                                        </Button>
                                        <Button
                                            disabled={pending}
                                            variant="outline"
                                            type="button"
                                            className="w-full"
                                        >
                                            Github
                                        </Button>
                                    </div>
                                </div>
                            </form>
                        </Form>
                    </CardContent>
                </Card>
                <div className="text-muted-foreground *:[a]:hover:text-primary text-center text-sm text-balance *:[a]:underline *:[a]:underline-offset-4">
                    <p>
                        By signing in, you agree to our{" "}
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