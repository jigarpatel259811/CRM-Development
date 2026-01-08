import React, { useState, useEffect } from 'react';
import { activitiesAPI } from '../../services/api';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { useToast } from '../../hooks/use-toast';
import { Plus, Mail, Phone, Users, FileText, Search, Loader2 } from 'lucide-react';

const Activities = () => {
  const { toast } = useToast();
  const [activities, setActivities] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    type: 'email',
    title: '',
    contact: '',
    description: '',
    duration: ''
  });

  useEffect(() => {
    fetchActivities();
  }, []);

  const fetchActivities = async () => {
    try {
      setLoading(true);
      const response = await activitiesAPI.getAll();
      setActivities(response.data.activities);
    } catch (error) {
      toast({ 
        title: 'Error', 
        description: 'Failed to fetch activities', 
        variant: 'destructive' 
      });
    } finally {
      setLoading(false);
    }
  };

  const activityTypes = [
    { value: 'email', label: 'Email', icon: Mail },
    { value: 'call', label: 'Call', icon: Phone },
    { value: 'meeting', label: 'Meeting', icon: Users },
    { value: 'note', label: 'Note', icon: FileText }
  ];

  const filteredActivities = activities.filter(
    (activity) =>
      activity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      activity.contact.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getActivitiesByType = (type) => {
    return filteredActivities.filter((activity) => activity.type === type);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await activitiesAPI.create(formData);
      toast({ title: 'Activity logged successfully' });
      setIsDialogOpen(false);
      resetForm();
      fetchActivities();
    } catch (error) {
      toast({ 
        title: 'Error', 
        description: error.response?.data?.detail || 'Failed to log activity',
        variant: 'destructive' 
      });
    }
  };

  const resetForm = () => {
    setFormData({
      type: 'email',
      title: '',
      contact: '',
      description: '',
      duration: ''
    });
  };

  const ActivityCard = ({ activity }) => {
    const Icon = activityTypes.find((t) => t.value === activity.type)?.icon || FileText;
    const colors = {
      email: 'bg-blue-50 text-blue-600',
      call: 'bg-green-50 text-green-600',
      meeting: 'bg-purple-50 text-purple-600',
      note: 'bg-orange-50 text-orange-600'
    };

    return (
      <Card className="hover:shadow-md transition-shadow">
        <CardContent className="p-4">
          <div className="flex gap-4">
            <div className={`flex-shrink-0 ${colors[activity.type]} p-3 rounded-lg h-fit`}>
              <Icon className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">{activity.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">{activity.contact}</p>
                </div>
                <span className="text-xs text-gray-500">
                  {new Date(activity.date).toLocaleDateString()}
                </span>
              </div>
              <p className="text-sm text-gray-700 mt-2">{activity.description}</p>
              <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
                <span>By {activity.user}</span>
                {activity.duration && <span>Duration: {activity.duration}</span>}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Activities</h1>
            <p className="text-gray-600 mt-1">Track all interactions with your contacts</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Log Activity
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Log New Activity</DialogTitle>
                <DialogDescription>Record an interaction with a contact</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="type">Activity Type</Label>
                  <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {activityTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="title">Title *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact">Contact *</Label>
                  <Input
                    id="contact"
                    value={formData.contact}
                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    rows={4}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>
                {(formData.type === 'call' || formData.type === 'meeting') && (
                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration</Label>
                    <Input
                      id="duration"
                      placeholder="e.g., 30 min"
                      value={formData.duration}
                      onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    />
                  </div>
                )}
                <div className="flex justify-end gap-2 pt-4">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">Log Activity</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search activities..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Tabs */}
        <Tabs defaultValue="all" className="w-full">
          <TabsList>
            <TabsTrigger value="all">All ({filteredActivities.length})</TabsTrigger>
            <TabsTrigger value="email">Emails ({getActivitiesByType('email').length})</TabsTrigger>
            <TabsTrigger value="call">Calls ({getActivitiesByType('call').length})</TabsTrigger>
            <TabsTrigger value="meeting">Meetings ({getActivitiesByType('meeting').length})</TabsTrigger>
            <TabsTrigger value="note">Notes ({getActivitiesByType('note').length})</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4 mt-6">
            {filteredActivities.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} />
            ))}
          </TabsContent>

          {activityTypes.map((type) => (
            <TabsContent key={type.value} value={type.value} className="space-y-4 mt-6">
              {getActivitiesByType(type.value).map((activity) => (
                <ActivityCard key={activity.id} activity={activity} />
              ))}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
};

export default Activities;
