import React, { useState, useEffect } from 'react';
import { opportunitiesAPI } from '../../services/api';
import { pipelineStages } from '../../mock';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { useToast } from '../../hooks/use-toast';
import { Plus, DollarSign, Calendar, User, Building2, Loader2 } from 'lucide-react';

const Opportunities = () => {
  const { toast } = useToast();
  const [opportunities, setOpportunities] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    amount: '',
    stage: 'Qualified',
    probability: 50,
    closeDate: '',
    owner: 'John Doe',
    contact: ''
  });

  useEffect(() => {
    fetchOpportunities();
  }, []);

  const fetchOpportunities = async () => {
    try {
      setLoading(true);
      const response = await opportunitiesAPI.getAll();
      setOpportunities(response.data.opportunities);
    } catch (error) {
      toast({ 
        title: 'Error', 
        description: 'Failed to fetch opportunities', 
        variant: 'destructive' 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await opportunitiesAPI.create({
        ...formData,
        amount: parseFloat(formData.amount),
        probability: parseInt(formData.probability)
      });
      toast({ title: 'Opportunity created successfully' });
      setIsDialogOpen(false);
      resetForm();
      fetchOpportunities();
    } catch (error) {
      toast({ 
        title: 'Error', 
        description: error.response?.data?.detail || 'Failed to create opportunity',
        variant: 'destructive' 
      });
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      company: '',
      amount: '',
      stage: 'Qualified',
      probability: 50,
      closeDate: '',
      owner: 'John Doe',
      contact: ''
    });
  };

  const handleDragStart = (e, opportunityId) => {
    e.dataTransfer.setData('opportunityId', opportunityId);
  };

  const handleDrop = async (e, newStage) => {
    e.preventDefault();
    const opportunityId = e.dataTransfer.getData('opportunityId');
    
    try {
      await opportunitiesAPI.updateStage(opportunityId, newStage);
      toast({ title: 'Opportunity moved', description: `Moved to ${newStage}` });
      fetchOpportunities();
    } catch (error) {
      toast({ 
        title: 'Error', 
        description: 'Failed to update stage',
        variant: 'destructive' 
      });
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const getOpportunitiesByStage = (stage) => {
    return opportunities.filter((opp) => opp.stage.toLowerCase() === stage.toLowerCase().replace('-', ' '));
  };

  const calculateStageValue = (stage) => {
    const stageOpps = getOpportunitiesByStage(stage);
    return stageOpps.reduce((sum, opp) => sum + opp.amount, 0);
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Sales Pipeline</h1>
            <p className="text-gray-600 mt-1">Manage your deals with drag-and-drop</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Opportunity
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add New Opportunity</DialogTitle>
                <DialogDescription>Create a new deal in your sales pipeline</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2 col-span-2">
                    <Label htmlFor="title">Deal Title *</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company">Company *</Label>
                    <Input
                      id="company"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact">Contact</Label>
                    <Input
                      id="contact"
                      value={formData.contact}
                      onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="amount">Amount ($) *</Label>
                    <Input
                      id="amount"
                      type="number"
                      value={formData.amount}
                      onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="stage">Stage</Label>
                    <Select value={formData.stage} onValueChange={(value) => setFormData({ ...formData, stage: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Lead">Lead</SelectItem>
                        <SelectItem value="Qualified">Qualified</SelectItem>
                        <SelectItem value="Discovery">Discovery</SelectItem>
                        <SelectItem value="Proposal">Proposal</SelectItem>
                        <SelectItem value="Negotiation">Negotiation</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="probability">Probability (%)</Label>
                    <Input
                      id="probability"
                      type="number"
                      min="0"
                      max="100"
                      value={formData.probability}
                      onChange={(e) => setFormData({ ...formData, probability: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="closeDate">Expected Close Date *</Label>
                    <Input
                      id="closeDate"
                      type="date"
                      value={formData.closeDate}
                      onChange={(e) => setFormData({ ...formData, closeDate: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2 pt-4">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">Create Opportunity</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Pipeline Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <p className="text-sm text-gray-600">Total Opportunities</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{opportunities.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-sm text-gray-600">Total Value</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                ${opportunities.reduce((sum, opp) => sum + opp.amount, 0).toLocaleString()}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-sm text-gray-600">Average Deal Size</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                ${Math.round(opportunities.reduce((sum, opp) => sum + opp.amount, 0) / opportunities.length).toLocaleString()}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-sm text-gray-600">Win Rate</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">65%</p>
            </CardContent>
          </Card>
        </div>

        {/* Kanban Board */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          </div>
        ) : (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {pipelineStages.slice(0, 5).map((stage) => {
            const stageOpps = getOpportunitiesByStage(stage.id);
            const stageValue = calculateStageValue(stage.id);

            return (
              <div
                key={stage.id}
                className="flex-shrink-0 w-80"
                onDrop={(e) => handleDrop(e, stage.name)}
                onDragOver={handleDragOver}
              >
                <Card className="h-full">
                  <div className="p-4 border-b" style={{ backgroundColor: stage.color + '20' }}>
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-gray-900">{stage.name}</h3>
                      <span className="text-xs font-medium text-gray-600 bg-white px-2 py-1 rounded-full">
                        {stageOpps.length}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">${stageValue.toLocaleString()}</p>
                  </div>
                  <div className="p-4 space-y-3 max-h-[600px] overflow-y-auto">
                    {stageOpps.map((opp) => (
                      <Card
                        key={opp.id}
                        className="cursor-move hover:shadow-md transition-shadow"
                        draggable
                        onDragStart={(e) => handleDragStart(e, opp.id)}
                      >
                        <CardContent className="p-4">
                          <h4 className="font-medium text-gray-900 mb-2">{opp.title}</h4>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <Building2 className="h-3 w-3" />
                              {opp.company}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <DollarSign className="h-3 w-3" />
                              ${opp.amount.toLocaleString()}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <Calendar className="h-3 w-3" />
                              {opp.closeDate}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <User className="h-3 w-3" />
                              {opp.owner}
                            </div>
                            <div className="pt-2 border-t">
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-gray-500">Probability</span>
                                <span className="font-semibold text-green-600">{opp.probability}%</span>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </Card>
              </div>
            );
          })}
        </div>
        )}
      </div>
    </div>
  );
};

export default Opportunities;
