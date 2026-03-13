import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { FileText, TrendingUp, Package, Calendar, Wheat, Store, ShieldCheck } from "lucide-react";
import { Button } from "../components/ui/button";
import { Link } from "react-router";

export function Dashboard() {
  const userRole = localStorage.getItem("userRole") || "buyer";
  const isFarmer = userRole === "farmer";

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome to Your Dashboard
        </h1>
        <p className="text-gray-600">
          {isFarmer
            ? "Manage your crops, agreements, and connect with buyers"
            : "Browse fresh crops, create agreements, and track your orders"}
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-white shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Agreements</p>
                <p className="text-2xl font-bold text-gray-900">0</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Orders</p>
                <p className="text-2xl font-bold text-gray-900">0</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Package className="w-6 h-6 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">This Month</p>
                <p className="text-2xl font-bold text-gray-900">₱0</p>
              </div>
              <div className="w-12 h-12 bg-lime-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-secondary" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 4th card differs by role */}
        {isFarmer ? (
          <Card className="bg-white shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Next Harvest</p>
                  <p className="text-2xl font-bold text-gray-900">—</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="bg-white shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Saved Farmers</p>
                  <p className="text-2xl font-bold text-gray-900">0</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Store className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Agreements - same for both */}
        <Card className="bg-white shadow-sm">
          <CardHeader>
            <CardTitle>Active Agreements</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <FileText className="w-12 h-12 text-gray-300 mb-3" />
              <p className="text-muted-foreground text-sm">No active agreements yet</p>
              <p className="text-muted-foreground text-xs mt-1">
                {isFarmer
                  ? "Agreements from buyers will appear here"
                  : "Visit the marketplace to create your first agreement"}
              </p>
            </div>
            <Link to="/marketplace">
              <Button variant="outline" className="w-full border-primary text-primary hover:bg-green-50">
                Browse Marketplace
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Second card differs by role */}
        {isFarmer ? (
          <Card className="bg-white shadow-sm">
            <CardHeader>
              <CardTitle>My Production</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Wheat className="w-12 h-12 text-gray-300 mb-3" />
                <p className="text-muted-foreground text-sm">No crop plans yet</p>
                <p className="text-muted-foreground text-xs mt-1">
                  Add your first crop to start planning your harvest
                </p>
              </div>
              <Link to="/farmer/production">
                <Button variant="outline" className="w-full border-primary text-primary hover:bg-green-50">
                  Go to Production Planning
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <Card className="bg-white shadow-sm">
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Package className="w-12 h-12 text-gray-300 mb-3" />
                <p className="text-muted-foreground text-sm">No orders yet</p>
                <p className="text-muted-foreground text-xs mt-1">
                  Your recent orders will appear here
                </p>
              </div>
              <Link to="/orders">
                <Button variant="outline" className="w-full border-primary text-primary hover:bg-green-50">
                  View All Orders
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Quick Actions - role specific */}
      <Card className="bg-white shadow-sm">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {isFarmer ? (
              <>
                <Link to="/farmer/production">
                  <Button variant="outline" className="w-full border-primary text-primary hover:bg-green-50">
                    <Wheat className="w-4 h-4 mr-2" /> Add Crop Plan
                  </Button>
                </Link>
                <Link to="/agreement/new">
                  <Button variant="outline" className="w-full border-primary text-primary hover:bg-green-50">
                    <ShieldCheck className="w-4 h-4 mr-2" /> Create Agreement
                  </Button>
                </Link>
                <Link to="/orders">
                  <Button variant="outline" className="w-full border-primary text-primary hover:bg-green-50">
                    <Package className="w-4 h-4 mr-2" /> View Orders
                  </Button>
                </Link>
              </>
            ) : (
              <>
                <Link to="/marketplace">
                  <Button variant="outline" className="w-full border-primary text-primary hover:bg-green-50">
                    <Store className="w-4 h-4 mr-2" /> Browse Marketplace
                  </Button>
                </Link>
                <Link to="/agreement/new">
                  <Button variant="outline" className="w-full border-primary text-primary hover:bg-green-50">
                    <ShieldCheck className="w-4 h-4 mr-2" /> Create Agreement
                  </Button>
                </Link>
                <Link to="/orders">
                  <Button variant="outline" className="w-full border-primary text-primary hover:bg-green-50">
                    <Package className="w-4 h-4 mr-2" /> Track Orders
                  </Button>
                </Link>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}