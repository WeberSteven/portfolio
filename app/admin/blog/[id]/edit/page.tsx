'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Save } from 'lucide-react';
import Link from 'next/link';

interface PageProps {
  params: { id: string };
}

export default function EditBlogPostPage({ params }: PageProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    coverImage: '',
    published: false,
    tags: '',
  });

  useEffect(() => {
    fetchPost();
  }, []);

  const fetchPost = async () => {
    try {
      const response = await fetch(`/api/blog/${params?.id}`);
      const data = await response.json();
      setFormData({
        title: data?.title ?? '',
        slug: data?.slug ?? '',
        excerpt: data?.excerpt ?? '',
        content: data?.content ?? '',
        coverImage: data?.coverImage ?? '',
        published: data?.published ?? false,
        tags: data?.tags?.join(', ') ?? '',
      });
    } catch (error) {
      console.error('Error fetching post:', error);
    } finally {
      setFetchLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e?.preventDefault();
    setLoading(true);

    try {
      const tagsArray = formData?.tags
        ?.split(',')
        ?.map((t) => t?.trim())
        ?.filter(Boolean) ?? [];

      const response = await fetch(`/api/blog/${params?.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          tags: tagsArray,
        }),
      });

      if (response?.ok) {
        router.push('/admin/blog');
      } else {
        alert('Failed to update post');
      }
    } catch (error) {
      console.error('Error updating post:', error);
      alert('An error occurred');
    } finally {
      setLoading(false);
    }
  };

  if (fetchLoading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading post...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Link href="/admin/blog" className="inline-flex items-center space-x-2 text-primary hover:underline mb-6">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Blog Posts</span>
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Edit Blog Post</h1>
        <p className="text-muted-foreground">Update your article content</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-secondary/50 border border-border rounded-lg p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Title *</label>
              <input
                type="text"
                required
                value={formData?.title}
                onChange={(e) => setFormData({ ...formData, title: e?.target?.value ?? '' })}
                className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                placeholder="Enter post title"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Slug *</label>
              <input
                type="text"
                required
                value={formData?.slug}
                onChange={(e) => setFormData({ ...formData, slug: e?.target?.value ?? '' })}
                className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                placeholder="post-url-slug"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Excerpt *</label>
            <textarea
              required
              rows={3}
              value={formData?.excerpt}
              onChange={(e) => setFormData({ ...formData, excerpt: e?.target?.value ?? '' })}
              className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-primary transition-colors resize-none"
              placeholder="Brief description of the post"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Content * (HTML supported)</label>
            <textarea
              required
              rows={15}
              value={formData?.content}
              onChange={(e) => setFormData({ ...formData, content: e?.target?.value ?? '' })}
              className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-primary transition-colors resize-none font-mono text-sm"
              placeholder="Write your blog post content here (HTML supported)"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Cover Image URL</label>
            <input
              type="url"
              value={formData?.coverImage}
              onChange={(e) => setFormData({ ...formData, coverImage: e?.target?.value ?? '' })}
              className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
              placeholder="https://lh5.googleusercontent.com/Yf9i9O2r6slSTdppICp8vIB5t00jw7HkUSfnW4I4gVtTMHtvkUknLY8pWsuSU49e9GBiNsB873mT-Nwv_xg2CoDJ6-CAAPOD7OrraZcyVdX0WT81plxJvuCIX4NVpGAelXZmvCyPYvnGE4qQz2ekxpTYrrYO8rlhrKsrPw5psmp7gYZudQGrDSaZ8A"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Tags (comma-separated)</label>
            <input
              type="text"
              value={formData?.tags}
              onChange={(e) => setFormData({ ...formData, tags: e?.target?.value ?? '' })}
              className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
              placeholder="react, nextjs, typescript"
            />
          </div>

          <div className="flex items-center space-x-3">
            <input
              type="checkbox"
              id="published"
              checked={formData?.published}
              onChange={(e) => setFormData({ ...formData, published: e?.target?.checked })}
              className="w-4 h-4 rounded border-border"
            />
            <label htmlFor="published" className="text-sm font-medium">
              Published
            </label>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold flex items-center space-x-2 disabled:opacity-50"
          >
            <Save className="w-5 h-5" />
            <span>{loading ? 'Saving...' : 'Update Post'}</span>
          </motion.button>
          <Link href="/admin/blog">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-6 py-3 bg-secondary text-foreground rounded-lg font-semibold border border-border"
            >
              Cancel
            </motion.button>
          </Link>
        </div>
      </form>
    </div>
  );
}
