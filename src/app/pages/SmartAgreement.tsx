import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { FileText, CheckCircle2 } from "lucide-react";

export function SmartAgreement() {
  const location = useLocation();
  const navigate = useNavigate();
  const selectedCrop = location.state?.crop;

  const [formData, setFormData] = useState({
    cropType: selectedCrop?.name || "",
    quantity: "",
    deliveryDate: "",
    priceProposal: selectedCrop?.price?.replace("$", "").split("/")[0] || "",
    notes: "",
    paymentTerms: "50-50",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock submission - in real app, this would call an API
    setSubmitted(true);
    setTimeout(() => {
      navigate("/orders");
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="bg-white shadow-lg border-0">
          <CardContent className="p-12 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-12 h-12 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Agreement Created!</h2>
            <p className="text-gray-600 mb-6">
              Your smart agreement has been sent to the farmer for review.
            </p>
            <p className="text-sm text-muted-foreground">
              Redirecting to your orders...
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Smart Agreement</h1>
        <p className="text-gray-600">
          Define the terms of your crop pre-order agreement
        </p>
      </div>

      {/* Form */}
      <Card className="bg-white shadow-sm">
        <CardHeader className="border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-primary" />
            </div>
            <div>
              <CardTitle>Agreement Details</CardTitle>
              <CardDescription>
                Fill in the details for your smart agreement
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="cropType">Crop Type</Label>
                <Input
                  id="cropType"
                  placeholder="e.g., Organic Tomatoes"
                  value={formData.cropType}
                  onChange={(e) => setFormData({ ...formData, cropType: e.target.value })}
                  required
                  className="bg-input-background"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity (kg)</Label>
                <Input
                  id="quantity"
                  type="number"
                  placeholder="500"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  required
                  className="bg-input-background"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="deliveryDate">Expected Delivery Date</Label>
                <Input
                  id="deliveryDate"
                  type="date"
                  value={formData.deliveryDate}
                  onChange={(e) => setFormData({ ...formData, deliveryDate: e.target.value })}
                  required
                  className="bg-input-background"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="priceProposal">Price Proposal ($/kg)</Label>
                <Input
                  id="priceProposal"
                  type="number"
                  step="0.01"
                  placeholder="3.20"
                  value={formData.priceProposal}
                  onChange={(e) => setFormData({ ...formData, priceProposal: e.target.value })}
                  required
                  className="bg-input-background"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="paymentTerms">Payment Terms</Label>
              <Select
                value={formData.paymentTerms}
                onValueChange={(value) => setFormData({ ...formData, paymentTerms: value })}
              >
                <SelectTrigger className="bg-input-background">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="50-50">50% Upfront, 50% on Delivery</SelectItem>
                  <SelectItem value="30-70">30% Upfront, 70% on Delivery</SelectItem>
                  <SelectItem value="100-0">100% Upfront</SelectItem>
                  <SelectItem value="0-100">100% on Delivery</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Additional Notes (Optional)</Label>
              <Textarea
                id="notes"
                placeholder="Enter any special requirements or notes..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={4}
                className="bg-input-background"
              />
            </div>

            {/* Summary */}
            <div className="bg-green-50 border border-primary/20 rounded-lg p-4 space-y-2">
              <h4 className="font-semibold text-gray-900">Agreement Summary</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="text-muted-foreground">Total Amount:</div>
                <div className="font-semibold text-primary">
                  ${formData.quantity && formData.priceProposal
                    ? (parseFloat(formData.quantity) * parseFloat(formData.priceProposal)).toFixed(2)
                    : "0.00"}
                </div>
                <div className="text-muted-foreground">Upfront Payment:</div>
                <div className="font-semibold">
                  ${formData.quantity && formData.priceProposal
                    ? ((parseFloat(formData.quantity) * parseFloat(formData.priceProposal)) *
                        (parseInt(formData.paymentTerms.split("-")[0]) / 100)).toFixed(2)
                    : "0.00"}
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => navigate(-1)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90"
              >
                Create Agreement
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Info Card */}
      <Card className="bg-yellow-50 border-accent/30">
        <CardContent className="p-4">
          <p className="text-sm text-gray-700">
            <strong>Note:</strong> Once created, the farmer will review your agreement proposal. You'll be notified when they accept or propose changes.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
