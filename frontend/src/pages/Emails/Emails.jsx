import React, { useState } from 'react';
import { mockEmails } from '../../mock';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { Label } from '../../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { useToast } from '../../hooks/use-toast';
import { Plus, Mail, Send, Search, Star, Inbox, Sent, Archive, RefreshCw } from 'lucide-react';

const Emails = () => {
  const { toast } = useToast();
  const [emails, setEmails] = useState(mockEmails);
  const [searchTerm, setSearchTerm] = useState('');
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [isConnectOpen, setIsConnectOpen] = useState(false);
  const [selectedEmail, setSelectedEmail] = useState(null);
  const [formData, setFormData] = useState({
    to: '',
    subject: '',
    body: ''
  });

  const filteredEmails = emails.filter(
    (email) =>
      email.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      email.from.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCompose = (e) => {
    e.preventDefault();
    toast({ title: 'Email sent successfully', description: 'Your email has been sent' });
    setIsComposeOpen(false);
    setFormData({ to: '', subject: '', body: '' });
  };

  const handleSync = () => {
    toast({ title: 'Syncing emails...', description: 'Fetching latest emails from your inbox' });
  };

  const handleConnect = (provider) => {
    toast({
      title: 'Email integration',
      description: `Connecting to ${provider}... (Mock integration)`
    });
    setIsConnectOpen(false);
  };

  const toggleStar = (emailId) => {
    setEmails(emails.map((email) => (email.id === emailId ? { ...email, starred: !email.starred } : email)));
  };

  const markAsRead = (emailId) => {
    setEmails(emails.map((email) => (email.id === emailId ? { ...email, read: true } : email)));
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Emails</h1>
            <p className="text-gray-600 mt-1">Manage your email communications</p>
          </div>
          <div className="flex gap-2">
            <Dialog open={isConnectOpen} onOpenChange={setIsConnectOpen}>
              <DialogTrigger asChild>
                <Button variant="outline">
                  <Mail className="h-4 w-4 mr-2" />
                  Connect Account
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Connect Email Account</DialogTitle>
                  <DialogDescription>Choose your email provider to integrate</DialogDescription>
                </DialogHeader>
                <div className="space-y-3 py-4">
                  <Button
                    onClick={() => handleConnect('Gmail')}
                    variant="outline"
                    className="w-full justify-start h-14"
                  >
                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-red-600" />
                      <div className="text-left">
                        <p className="font-medium">Gmail</p>
                        <p className="text-xs text-gray-500">Connect your Google account</p>
                      </div>
                    </div>
                  </Button>
                  <Button
                    onClick={() => handleConnect('Outlook')}
                    variant="outline"
                    className="w-full justify-start h-14"
                  >
                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-blue-600" />
                      <div className="text-left">
                        <p className="font-medium">Outlook</p>
                        <p className="text-xs text-gray-500">Connect your Microsoft account</p>
                      </div>
                    </div>
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
            <Button onClick={handleSync} variant="outline">
              <RefreshCw className="h-4 w-4 mr-2" />
              Sync
            </Button>
            <Dialog open={isComposeOpen} onOpenChange={setIsComposeOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Compose
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Compose Email</DialogTitle>
                  <DialogDescription>Send a new email to your contacts</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleCompose} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="to">To *</Label>
                    <Input
                      id="to"
                      type="email"
                      placeholder="recipient@example.com"
                      value={formData.to}
                      onChange={(e) => setFormData({ ...formData, to: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject *</Label>
                    <Input
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="body">Message *</Label>
                    <Textarea
                      id="body"
                      rows={8}
                      value={formData.body}
                      onChange={(e) => setFormData({ ...formData, body: e.target.value })}
                      required
                    />
                  </div>
                  <div className="flex justify-end gap-2 pt-4">
                    <Button type="button" variant="outline" onClick={() => setIsComposeOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit">
                      <Send className="h-4 w-4 mr-2" />
                      Send Email
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search emails..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Email List */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-4">
                <div className="space-y-2">
                  <Button variant="ghost" className="w-full justify-start">
                    <Inbox className="h-4 w-4 mr-2" />
                    Inbox
                    <span className="ml-auto bg-blue-100 text-blue-700 px-2 py-0.5 text-xs rounded-full">
                      {emails.filter((e) => !e.read).length}
                    </span>
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    <Star className="h-4 w-4 mr-2" />
                    Starred
                    <span className="ml-auto text-xs text-gray-500">
                      {emails.filter((e) => e.starred).length}
                    </span>
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    <Sent className="h-4 w-4 mr-2" />
                    Sent
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    <Archive className="h-4 w-4 mr-2" />
                    Archive
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Email List */}
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-0">
                <div className="divide-y">
                  {filteredEmails.map((email) => (
                    <div
                      key={email.id}
                      className={`p-4 cursor-pointer hover:bg-gray-50 transition-colors ${
                        !email.read ? 'bg-blue-50' : ''
                      }`}
                      onClick={() => {
                        setSelectedEmail(email);
                        markAsRead(email.id);
                      }}
                    >
                      <div className="flex items-start gap-3">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleStar(email.id);
                          }}
                          className="flex-shrink-0 mt-1"
                        >
                          <Star
                            className={`h-4 w-4 ${
                              email.starred ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400'
                            }`}
                          />
                        </button>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <p className={`text-sm ${!email.read ? 'font-semibold' : 'font-medium'} text-gray-900`}>
                              {email.from}
                            </p>
                            <span className="text-xs text-gray-500 flex-shrink-0">
                              {new Date(email.date).toLocaleDateString()}
                            </span>
                          </div>
                          <p className={`text-sm ${!email.read ? 'font-semibold' : ''} text-gray-900 mt-1`}>
                            {email.subject}
                          </p>
                          <p className="text-sm text-gray-600 mt-1 truncate">{email.preview}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Email Detail Modal */}
        {selectedEmail && (
          <Dialog open={!!selectedEmail} onOpenChange={() => setSelectedEmail(null)}>
            <DialogContent className="max-w-3xl">
              <DialogHeader>
                <DialogTitle>{selectedEmail.subject}</DialogTitle>
                <DialogDescription>
                  From: {selectedEmail.from} • {new Date(selectedEmail.date).toLocaleString()}
                </DialogDescription>
              </DialogHeader>
              <div className="py-4">
                <p className="text-gray-700">{selectedEmail.preview}</p>
                <p className="text-gray-700 mt-4">
                  This is a mock email preview. In the full application, the complete email content would be displayed
                  here with proper formatting, attachments, and reply/forward options.
                </p>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline">
                  <Archive className="h-4 w-4 mr-2" />
                  Archive
                </Button>
                <Button>
                  <Send className="h-4 w-4 mr-2" />
                  Reply
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  );
};

export default Emails;
