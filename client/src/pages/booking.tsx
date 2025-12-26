import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { featuredDeals } from "@/lib/mock-data";
import { useRoute } from "wouter";
import { Check, Star, Lock } from "lucide-react";

export default function Booking() {
  const [match, params] = useRoute("/book/:id");
  const deal = featuredDeals.find(d => d.id === params?.id) || featuredDeals[0];

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Booking Form */}
          <div className="lg:col-span-2">
             <h1 className="text-3xl font-serif font-bold mb-6">Secure Checkout</h1>
             
             <Tabs defaultValue="guest" className="w-full">
               <TabsList className="grid w-full grid-cols-2 mb-8">
                 <TabsTrigger value="guest">Guest Checkout</TabsTrigger>
                 <TabsTrigger value="login">Log In & Earn Points</TabsTrigger>
               </TabsList>

               <TabsContent value="guest">
                 <Card>
                   <CardHeader>
                     <CardTitle>Traveler Details</CardTitle>
                     <CardDescription>Enter your information to complete the booking without creating an account.</CardDescription>
                   </CardHeader>
                   <CardContent className="space-y-4">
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
                     <div className="space-y-2">
                       <Label htmlFor="email">Email Address</Label>
                       <Input id="email" type="email" placeholder="john@example.com" />
                     </div>
                     <div className="space-y-2">
                       <Label htmlFor="phone">Phone Number</Label>
                       <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" />
                     </div>
                   </CardContent>
                   <CardFooter className="flex flex-col gap-4">
                     <Button className="w-full h-12 text-lg">Continue to Payment</Button>
                     <p className="text-xs text-muted-foreground text-center">
                       By clicking continue, you agree to our Terms of Service and Privacy Policy.
                     </p>
                   </CardFooter>
                 </Card>
               </TabsContent>

               <TabsContent value="login">
                 <Card>
                   <CardHeader>
                     <CardTitle>Welcome Back</CardTitle>
                     <CardDescription>Sign in to access your saved details and earn loyalty points.</CardDescription>
                   </CardHeader>
                   <CardContent className="space-y-4">
                     <div className="space-y-2">
                       <Label htmlFor="login-email">Email</Label>
                       <Input id="login-email" type="email" />
                     </div>
                     <div className="space-y-2">
                       <Label htmlFor="password">Password</Label>
                       <Input id="password" type="password" />
                     </div>
                     <Button className="w-full">Sign In</Button>
                   </CardContent>
                 </Card>
               </TabsContent>
             </Tabs>
          </div>

          {/* Order Summary Side */}
          <div>
            <Card className="sticky top-24 shadow-lg border-primary/10">
              <div className="relative h-48 w-full overflow-hidden rounded-t-xl">
                 <img src={deal.image} alt={deal.title} className="w-full h-full object-cover" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                    <h3 className="text-white font-bold text-lg leading-tight">{deal.title}</h3>
                 </div>
              </div>
              
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-2 text-sm">
                   <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                   <span className="font-bold">{deal.rating}</span>
                   <span className="text-muted-foreground">(124 reviews)</span>
                </div>
                
                <Separator />
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Price per person</span>
                    <span className="font-medium">${deal.price}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Taxes & Fees</span>
                    <span className="font-medium">$145</span>
                  </div>
                   <div className="flex justify-between">
                    <span className="text-muted-foreground">Travelers</span>
                    <span className="font-medium">x 1</span>
                  </div>
                </div>
                
                <Separator />
                
                <div className="flex justify-between items-center">
                  <span className="font-bold text-lg">Total</span>
                  <span className="font-bold text-2xl text-primary">${deal.price + 145}</span>
                </div>
              </CardContent>
              <CardFooter className="bg-muted/30 p-4 rounded-b-xl border-t">
                <div className="flex items-center gap-2 text-xs text-muted-foreground mx-auto">
                  <Lock className="w-3 h-3" />
                  Secure SSL Encryption
                </div>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
