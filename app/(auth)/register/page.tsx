"use client";

import React from "react";
import Link from "next/link";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export default function RegisterPage() {
  return (
    <div
      className="flex min-h-screen w-full items-center justify-center p-4 bg-white"
      style={{
        backgroundImage: `
          linear-gradient(to right, rgba(255, 220, 0, 0.2) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255, 220, 0, 0.2) 1px, transparent 1px)
        `,
        backgroundSize: "40px 40px",
      }}
    >
      <Card className="w-full max-w-lg shadow-2xl border-yellow-200 bg-white/90 backdrop-blur-sm">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl font-bold tracking-tight">Create an account</CardTitle>
          <CardDescription>
            Enter your information below to get started
          </CardDescription>
        </CardHeader>
        
        <CardContent className="grid gap-4">
          {/* Google Sign Up */}
          <Button variant="outline" className="w-full flex items-center gap-2 border-gray-300">
            <svg className="h-4 w-4" viewBox="0 0 488 512" xmlns="http://www.w3.org/2000/svg">
              <path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"></path>
            </svg>
            Sign up with Google
          </Button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-muted-foreground">Or sign up with email</span>
            </div>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="grid gap-4">
            {/* Full Name */}
            <div className="grid gap-2">
              <Label htmlFor="full-name">Full Name</Label>
              <Input id="full-name" placeholder="John Doe" required />
            </div>

            {/* Email */}
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="name@example.com" required />
            </div>

            {/* Passwords Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" required placeholder="Enter your Password" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="confirm-password">Confirm</Label>
                <Input id="confirm-password" type="password" required placeholder="Confirm your Password" />
              </div>
            </div>

            <Button className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold transition-colors mt-2">
              Create Account
            </Button>
          </form>
        </CardContent>
        
        <CardFooter className="flex flex-col gap-4">
          <div className="text-sm text-center text-muted-foreground">
            Already have an account?{" "}
            <Link href="/" className="text-blue-600 hover:underline font-medium">
              Login
            </Link>
          </div>
          <p className="text-[10px] text-center text-muted-foreground px-8 leading-tight">
            By creating an account, you agree to our Terms of Service and Privacy Policy.
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}