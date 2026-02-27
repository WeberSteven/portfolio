'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Save } from 'lucide-react';
import Link from 'next/link';

export default function NewBlogPostPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    coverImage: '',
    published: false,
    tags: '',
  });

  const generateSlug = (title: string) => {
    return title
      ?.toLowerCase()
      ?.replace(/[^a-z0-9]+/g, '-')
      ?.replace(/^-|-$/g, '') ?? '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e?.preventDefault();
    setLoading(true);

    try {
      const tagsArray = formData?.tags
        ?.split(',')
        ?.map((t) => t?.trim())
        ?.filter(Boolean) ?? [];

      const response = await fetch('/api/blog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          slug: formData?.slug || generateSlug(formData?.title),
          tags: tagsArray,
        }),
      });

      if (response?.ok) {
        router.push('/admin/blog');
      } else {
        alert('Failed to create post');
      }
    } catch (error) {
      console.error('Error creating post:', error);
      alert('An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Link href="/admin/blog" className="inline-flex items-center space-x-2 text-primary hover:underline mb-6">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Blog Posts</span>
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Create New Blog Post</h1>
        <p className="text-muted-foreground">Write and publish a new article</p>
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
                onBlur={() => {
                  if (!formData?.slug) {
                    setFormData({ ...formData, slug: generateSlug(formData?.title) });
                  }
                }}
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
              placeholder="https://i.ytimg.com/vi/JwcEMNpvN98/maxresdefault.jpg"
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
              Publish immediately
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
            <span>{loading ? 'Saving...' : 'Save Post'}</span>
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
