import { Card, CardContent } from "../components/ui/card";
import { FileCheck, Sprout, Package, Truck, CheckCircle2 } from "lucide-react";

export function OrderTracking() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Tracking</h1>
        <p className="text-gray-600">
          Monitor the status of your smart agreements and deliveries
        </p>
      </div>

      {/* Empty State */}
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
          <Package className="w-10 h-10 text-primary" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">No orders to track yet</h3>
        <p className="text-muted-foreground text-sm max-w-sm">
          Once you create a smart agreement, your orders will appear here with real-time status updates.
        </p>
      </div>

      {/* Stage Legend */}
      <Card className="bg-green-50 border-primary/20">
        <CardContent className="p-4">
          <h4 className="font-semibold text-gray-900 mb-3">Order Stages</h4>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <FileCheck className="w-4 h-4 text-primary" />
              <span>Order Confirmed</span>
            </div>
            <div className="flex items-center gap-2">
              <Sprout className="w-4 h-4 text-primary" />
              <span>Production</span>
            </div>
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4 text-primary" />
              <span>Harvest</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-primary" />
              <span>Delivery</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              <span>Completed</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}