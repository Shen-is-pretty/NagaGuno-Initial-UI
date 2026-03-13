import { Link } from "react-router";
import { Sprout, Users, ShieldCheck, TrendingUp } from "lucide-react";
import { Button } from "../components/ui/button";

export function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Header */}
      <header className="container mx-auto px-4 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sprout className="w-8 h-8 text-primary" />
          <span className="text-2xl font-bold text-primary">NagaGuno</span>
        </div>
        <div className="flex gap-3">
          <Link to="/login">
            <Button variant="outline" className="border-primary text-primary hover:bg-green-50">
              Login
            </Button>
          </Link>
          <Link to="/register">
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
              Register
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Farm-to-Table Digital Marketplace
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Connect farmers and buyers through smart agreements. Pre-order crops, track production, and support sustainable agriculture.
        </p>
        <div className="flex gap-4 justify-center">
          <Link to="/register">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              Get Started
            </Button>
          </Link>
          <Link to="/marketplace">
            <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-green-50">
              Browse Marketplace
            </Button>
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 bg-white/20 backdrop-blur-xl rounded-2xl p-6 border border-white/60 relative overflow-hidden"
          style={{ boxShadow: "0 8px 32px rgba(134,197,134,0.2), inset 0 1px 0 rgba(255,255,255,0.6)" }}>
          {/* Shine overlay */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent" />
          <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-br from-white/15 to-transparent pointer-events-none rounded-2xl" />
          <div className="p-6 rounded-xl border border-green-100 bg-white/40 backdrop-blur-md shadow-sm hover:bg-white/60 transition-all">
            <div className="w-12 h-12 bg-green-100/70 rounded-lg flex items-center justify-center mb-4">
              <Sprout className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Direct from Farmers</h3>
            <p className="text-gray-600 text-sm">
              Connect directly with local farmers and get fresh produce straight from the source.
            </p>
          </div>

          <div className="p-6 rounded-xl border border-green-100 bg-white/40 backdrop-blur-md shadow-sm hover:bg-white/60 transition-all">
            <div className="w-12 h-12 bg-yellow-100/70 rounded-lg flex items-center justify-center mb-4">
              <ShieldCheck className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-semibold mb-2">Smart Agreements</h3>
            <p className="text-gray-600 text-sm">
              Secure pre-orders with transparent smart agreements that protect both parties.
            </p>
          </div>

          <div className="p-6 rounded-xl border border-green-100 bg-white/40 backdrop-blur-md shadow-sm hover:bg-white/60 transition-all">
            <div className="w-12 h-12 bg-lime-100/70 rounded-lg flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-secondary" />
            </div>
            <h3 className="font-semibold mb-2">Track Production</h3>
            <p className="text-gray-600 text-sm">
              Monitor your orders from planting to harvest with real-time updates.
            </p>
          </div>

          <div className="p-6 rounded-xl border border-green-100 bg-white/40 backdrop-blur-md shadow-sm hover:bg-white/60 transition-all">
            <div className="w-12 h-12 bg-green-100/70 rounded-lg flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Community Driven</h3>
            <p className="text-gray-600 text-sm">
              Join a community supporting sustainable farming and local agriculture.
            </p>
          </div>
        </div>
      </section>



      {/* Footer */}
      <footer className="bg-gray-50 py-8 mt-16">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p>GUNO GIKAN SA KOMUNIDAD,
PARA SA KOMUNIDAD. <br />&copy; 2026 NagaGuno</p>
        </div>
      </footer>
    </div>
  );
}