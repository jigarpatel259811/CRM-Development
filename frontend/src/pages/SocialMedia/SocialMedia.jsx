import React, { useState } from 'react';
import { mockSocialAccounts, mockSocialPosts } from '../../mock';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { Label } from '../../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { useToast } from '../../hooks/use-toast';
import { Plus, Facebook, Twitter, Linkedin, Instagram, Music, Calendar, TrendingUp, MessageCircle, Heart, Share2 } from 'lucide-react';

const SocialMedia = () => {
  const { toast } = useToast();
  const [accounts, setAccounts] = useState(mockSocialAccounts);
  const [posts, setPosts] = useState(mockSocialPosts);
  const [isPublishOpen, setIsPublishOpen] = useState(false);
  const [postData, setPostData] = useState({
    platform: 'Facebook',
    content: '',
    scheduledFor: ''
  });

  const platformIcons = {
    Facebook: Facebook,
    Twitter: Twitter,
    LinkedIn: Linkedin,
    Instagram: Instagram,
    TikTok: Music
  };

  const handleConnect = (accountId) => {
    setAccounts(
      accounts.map((acc) =>
        acc.id === accountId ? { ...acc, connected: !acc.connected } : acc
      )
    );
    toast({
      title: 'Account connection updated',
      description: 'Social media account connection status changed (Mock)'
    });
  };

  const handlePublish = (e) => {
    e.preventDefault();
    const newPost = {
      id: Date.now().toString(),
      ...postData,
      scheduled: !!postData.scheduledFor,
      publishedAt: postData.scheduledFor || new Date().toISOString(),
      engagement: null
    };
    setPosts([newPost, ...posts]);
    toast({
      title: postData.scheduledFor ? 'Post scheduled' : 'Post published',
      description: postData.scheduledFor
        ? `Your post will be published on ${postData.scheduledFor}`
        : 'Your post has been published successfully'
    });
    setIsPublishOpen(false);
    setPostData({ platform: 'Facebook', content: '', scheduledFor: '' });
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Social Media</h1>
            <p className="text-gray-600 mt-1">Manage your social media presence</p>
          </div>
          <Dialog open={isPublishOpen} onOpenChange={setIsPublishOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create Post
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create Social Media Post</DialogTitle>
                <DialogDescription>Publish or schedule a post across your social platforms</DialogDescription>
              </DialogHeader>
              <form onSubmit={handlePublish} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="platform">Platform *</Label>
                  <div className="grid grid-cols-3 gap-2">
                    {accounts
                      .filter((acc) => acc.connected)
                      .map((acc) => {
                        const Icon = platformIcons[acc.platform];
                        return (
                          <Button
                            key={acc.id}
                            type="button"
                            variant={postData.platform === acc.platform ? 'default' : 'outline'}
                            onClick={() => setPostData({ ...postData, platform: acc.platform })}
                            className="justify-start"
                          >
                            <Icon className="h-4 w-4 mr-2" />
                            {acc.platform}
                          </Button>
                        );
                      })}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="content">Post Content *</Label>
                  <Textarea
                    id="content"
                    rows={6}
                    placeholder="What's on your mind?"
                    value={postData.content}
                    onChange={(e) => setPostData({ ...postData, content: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="scheduledFor">Schedule For (Optional)</Label>
                  <Input
                    id="scheduledFor"
                    type="datetime-local"
                    value={postData.scheduledFor}
                    onChange={(e) => setPostData({ ...postData, scheduledFor: e.target.value })}
                  />
                </div>
                <div className="flex justify-end gap-2 pt-4">
                  <Button type="button" variant="outline" onClick={() => setIsPublishOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">{postData.scheduledFor ? 'Schedule' : 'Publish'} Post</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="accounts" className="w-full">
          <TabsList>
            <TabsTrigger value="accounts">Connected Accounts</TabsTrigger>
            <TabsTrigger value="posts">Posts</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="inbox">Social Inbox</TabsTrigger>
          </TabsList>

          {/* Connected Accounts */}
          <TabsContent value="accounts" className="space-y-4 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {accounts.map((account) => {
                const Icon = platformIcons[account.platform];
                return (
                  <Card key={account.id}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="bg-blue-50 text-blue-600 p-3 rounded-lg">
                            <Icon className="h-6 w-6" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">{account.platform}</h3>
                            <p className="text-sm text-gray-500">{account.username}</p>
                          </div>
                        </div>
                      </div>
                      <div className="mt-4">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm text-gray-600">Followers</span>
                          <span className="text-sm font-semibold text-gray-900">
                            {account.followers.toLocaleString()}
                          </span>
                        </div>
                        <Button
                          variant={account.connected ? 'outline' : 'default'}
                          className="w-full"
                          onClick={() => handleConnect(account.id)}
                        >
                          {account.connected ? 'Disconnect' : 'Connect'}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          {/* Posts */}
          <TabsContent value="posts" className="space-y-4 mt-6">
            <div className="space-y-4">
              {posts.map((post) => {
                const Icon = platformIcons[post.platform];
                return (
                  <Card key={post.id}>
                    <CardContent className="p-6">
                      <div className="flex gap-4">
                        <div className="flex-shrink-0">
                          <div className="bg-blue-50 text-blue-600 p-3 rounded-lg">
                            <Icon className="h-5 w-5" />
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-semibold text-gray-900">{post.platform}</h3>
                              <p className="text-sm text-gray-500 mt-1">
                                {post.scheduled
                                  ? `Scheduled for ${new Date(post.scheduledFor).toLocaleString()}`
                                  : `Published on ${new Date(post.publishedAt).toLocaleString()}`}
                              </p>
                            </div>
                            {post.scheduled && (
                              <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-700 rounded-full">
                                Scheduled
                              </span>
                            )}
                          </div>
                          <p className="text-gray-700 mt-3">{post.content}</p>
                          {post.engagement && (
                            <div className="flex items-center gap-6 mt-4 pt-4 border-t">
                              <div className="flex items-center gap-2 text-sm text-gray-600">
                                <Heart className="h-4 w-4" />
                                {post.engagement.likes}
                              </div>
                              <div className="flex items-center gap-2 text-sm text-gray-600">
                                <MessageCircle className="h-4 w-4" />
                                {post.engagement.comments}
                              </div>
                              <div className="flex items-center gap-2 text-sm text-gray-600">
                                <Share2 className="h-4 w-4" />
                                {post.engagement.shares}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          {/* Analytics */}
          <TabsContent value="analytics" className="space-y-4 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Total Followers</CardTitle>
                  <CardDescription>Across all platforms</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-gray-900">29,973</p>
                  <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
                    <TrendingUp className="h-4 w-4" />
                    +12.5% this month
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Engagement Rate</CardTitle>
                  <CardDescription>Average engagement</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-gray-900">4.8%</p>
                  <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
                    <TrendingUp className="h-4 w-4" />
                    +2.1% this month
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Posts Published</CardTitle>
                  <CardDescription>This month</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-gray-900">45</p>
                  <p className="text-sm text-gray-600 mt-2">15 posts/week average</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Platform Performance</CardTitle>
                <CardDescription>Engagement by platform</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {accounts
                    .filter((acc) => acc.connected)
                    .map((acc) => {
                      const Icon = platformIcons[acc.platform];
                      return (
                        <div key={acc.id} className="flex items-center gap-4">
                          <Icon className="h-5 w-5 text-gray-600" />
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm font-medium text-gray-900">{acc.platform}</span>
                              <span className="text-sm text-gray-600">{Math.floor(Math.random() * 5 + 2)}%</span>
                            </div>
                            <div className="bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-blue-600 h-2 rounded-full"
                                style={{ width: `${Math.floor(Math.random() * 60 + 30)}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Social Inbox */}
          <TabsContent value="inbox" className="space-y-4 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Unified Social Inbox</CardTitle>
                <CardDescription>Messages and mentions from all platforms</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center py-12">
                    <MessageCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No new messages or mentions</p>
                    <p className="text-sm text-gray-500 mt-1">Messages from connected accounts will appear here</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default SocialMedia;
