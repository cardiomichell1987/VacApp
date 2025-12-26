import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLocation } from "wouter";

export default function Auth() {
  const [location, setLocation] = useLocation();
  const isLogin = location === "/login";

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <div className="flex-grow flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-2xl">
          <CardHeader className="text-center">
            <CardTitle className="font-serif text-2xl">
              {isLogin ? "Welcome Back" : "Create an Account"}
            </CardTitle>
            <CardDescription>
              {isLogin 
                ? "Enter your credentials to access your account." 
                : "Join TravelLink to book faster and earn rewards."}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {!isLogin && (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" placeholder="Doe" />
                </div>
              </div>
            )}
            
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="john@example.com" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" />
            </div>

            <Button className="w-full h-11 text-lg" onClick={() => setLocation(isLogin ? "/partner" : "/partner")}>
              {isLogin ? "Log In" : "Sign Up"}
            </Button>
            
            <div className="text-center text-sm text-muted-foreground mt-4">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <span 
                className="text-primary hover:underline cursor-pointer font-medium"
                onClick={() => setLocation(isLogin ? "/signup" : "/login")}
              >
                {isLogin ? "Sign Up" : "Log In"}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
