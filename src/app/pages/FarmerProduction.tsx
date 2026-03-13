import { useState } from "react";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Wheat, Plus } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog";

export function FarmerProduction() {
  const [productions, setProductions] = useState<{ id: number; cropName: string; farmSize: string; estimatedYield: string; harvestDate: string; status: string }[]>([]);

  const [newProduction, setNewProduction] = useState({
    cropName: "",
    farmSize: "",
    estimatedYield: "",
    harvestDate: "",
    cropType: "vegetables",
  });

  const [dialogOpen, setDialogOpen] = useState(false);

  const handleAddProduction = (e: React.FormEvent) => {
    e.preventDefault();
    setProductions([
      ...productions,
      {
        id: productions.length + 1,
        cropName: newProduction.cropName,
        farmSize: newProduction.farmSize + " hectares",
        estimatedYield: newProduction.estimatedYield + " kg",
        harvestDate: newProduction.harvestDate,
        status: "Planning",
      },
    ]);
    setNewProduction({ cropName: "", farmSize: "", estimatedYield: "", harvestDate: "", cropType: "vegetables" });
    setDialogOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Production Planning</h1>
          <p className="text-gray-600">Manage your crop production and harvest schedules</p>
        </div>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Plus className="w-4 h-4 mr-2" />
              Add Crop Plan
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Crop Production</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddProduction} className="space-y-4 pt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="cropName">Crop Name</Label>
                  <Input id="cropName" placeholder="e.g., Organic Tomatoes" value={newProduction.cropName}
                    onChange={(e) => setNewProduction({ ...newProduction, cropName: e.target.value })} required className="bg-input-background" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cropType">Crop Type</Label>
                  <Select value={newProduction.cropType} onValueChange={(value) => setNewProduction({ ...newProduction, cropType: value })}>
                    <SelectTrigger className="bg-input-background"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="vegetables">Vegetables</SelectItem>
                      <SelectItem value="fruits">Fruits</SelectItem>
                      <SelectItem value="grains">Grains</SelectItem>
                      <SelectItem value="herbs">Herbs</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="farmSize">Farm Size (hectares)</Label>
                  <Input id="farmSize" type="number" step="0.1" placeholder="2.5" value={newProduction.farmSize}
                    onChange={(e) => setNewProduction({ ...newProduction, farmSize: e.target.value })} required className="bg-input-background" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="estimatedYield">Estimated Yield (kg)</Label>
                  <Input id="estimatedYield" type="number" placeholder="5000" value={newProduction.estimatedYield}
                    onChange={(e) => setNewProduction({ ...newProduction, estimatedYield: e.target.value })} required className="bg-input-background" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="harvestDate">Expected Harvest Date</Label>
                <Input id="harvestDate" type="date" value={newProduction.harvestDate}
                  onChange={(e) => setNewProduction({ ...newProduction, harvestDate: e.target.value })} required className="bg-input-background" />
              </div>
              <div className="flex gap-3 pt-4">
                <Button type="button" variant="outline" className="flex-1" onClick={() => setDialogOpen(false)}>Cancel</Button>
                <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90">Add Production</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Empty State */}
      {productions.length === 0 && (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <Wheat className="w-10 h-10 text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No crop plans yet</h3>
          <p className="text-muted-foreground text-sm max-w-sm mb-6">
            Start by adding your first crop production plan to track your harvests and manage your farm schedule.
          </p>
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90" onClick={() => setDialogOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Your First Crop Plan
          </Button>
        </div>
      )}

      {/* Production List */}
      {productions.length > 0 && (
        <div className="space-y-4">
          {productions.map((production) => (
            <Card key={production.id} className="bg-white shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <Wheat className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{production.cropName}</h4>
                      <p className="text-sm text-muted-foreground">{production.farmSize}</p>
                    </div>
                  </div>
                  <span className="text-xs bg-accent text-accent-foreground px-2 py-1 rounded-full font-medium">{production.status}</span>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div><p className="text-muted-foreground">Est. Yield</p><p className="font-semibold">{production.estimatedYield}</p></div>
                  <div><p className="text-muted-foreground">Harvest Date</p><p className="font-semibold">{production.harvestDate}</p></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}