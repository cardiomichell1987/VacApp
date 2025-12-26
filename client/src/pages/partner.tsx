import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DealCard } from "@/components/shared/DealCard";
import { featuredDeals } from "@/lib/mock-data";
import { DollarSign, Users, TrendingUp, Copy, Share2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Partner() {
  const { toast } = useToast();

  const copyLink = () => {
    navigator.clipboard.writeText("https://travellink.com/ref/johndoe");
    toast({
      title: "Link Copied!",
      description: "Your unique referral link is ready to share.",
    });
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />
      
      {/* Dashboard Header */}
      <div className="bg-foreground text-white pt-10 pb-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-serif font-bold mb-2">Partner Dashboard</h1>
              <p className="text-gray-400">Welcome back, John. Here's how your business is doing.</p>
            </div>
            <div className="flex gap-3">
               <Button onClick={copyLink} variant="outline" className="border-white/20 text-white hover:bg-white/10 gap-2">
                 <Copy className="w-4 h-4" />
                 Copy Link
               </Button>
               <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90 gap-2">
                 <Share2 className="w-4 h-4" />
                 Share Campaign
               </Button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-white/5 border-white/10 text-white backdrop-blur-sm">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="p-4 rounded-full bg-secondary/20 text-secondary">
                  <DollarSign className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Total Earnings</p>
                  <p className="text-3xl font-bold">$12,450.00</p>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/5 border-white/10 text-white backdrop-blur-sm">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="p-4 rounded-full bg-blue-500/20 text-blue-400">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Pending Payouts</p>
                  <p className="text-3xl font-bold">$1,280.00</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10 text-white backdrop-blur-sm">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="p-4 rounded-full bg-green-500/20 text-green-400">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Active Bookings</p>
                  <p className="text-3xl font-bold">8</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="container mx-auto px-4 -mt-10">
        <Card className="shadow-xl border-0">
          <CardHeader>
            <Tabs defaultValue="promote" className="w-full">
              <div className="flex justify-between items-center border-b pb-4 mb-6">
                <CardTitle>Marketplace</CardTitle>
                <TabsList>
                  <TabsTrigger value="promote">Promote Deals</TabsTrigger>
                  <TabsTrigger value="sales">Sales History</TabsTrigger>
                  <TabsTrigger value="settings">Profile Settings</TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="promote" className="mt-0">
                <div className="mb-6">
                  <h3 className="text-lg font-medium mb-2">High Commission Opportunities</h3>
                  <p className="text-muted-foreground">Promote these packages to earn the highest returns this week.</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {featuredDeals.map((deal) => (
                    <DealCard key={deal.id} deal={deal} isAffiliateView={true} />
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="sales">
                <div className="h-[300px] flex items-center justify-center text-muted-foreground border-2 border-dashed rounded-xl">
                  Sales history table mock
                </div>
              </TabsContent>

              <TabsContent value="settings">
                 <div className="h-[300px] flex items-center justify-center text-muted-foreground border-2 border-dashed rounded-xl">
                  Settings form mock
                </div>
              </TabsContent>
            </Tabs>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}
