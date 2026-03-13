import { useState } from "react";
import { Input } from "../components/ui/input";
import { Search, Sprout } from "lucide-react";

export function Marketplace() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Marketplace</h1>
        <p className="text-gray-600">
          Browse available crops and create smart agreements with farmers
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Search crops or farmers..."
          className="pl-10 bg-white"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Empty State */}
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
          <Sprout className="w-10 h-10 text-primary" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">No crops listed yet</h3>
        <p className="text-muted-foreground text-sm max-w-sm">
          Farmers haven't listed any crops yet. Check back soon or register as a farmer to list your produce.
        </p>
      </div>
    </div>
  );
}