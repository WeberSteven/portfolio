'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Save } from 'lucide-react';
import Link from 'next/link';

export default function NewProjectPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    description: '',
    content: '',
    coverImage: '',
    projectUrl: '',
    githubUrl: '',
    featured: false,
    published: true,
    technologies: '',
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
      const techArray = formData?.technologies
        ?.split(',')
        ?.map((t) => t?.trim())
        ?.filter(Boolean) ?? [];

      const response = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          slug: formData?.slug || generateSlug(formData?.title),
          technologies: techArray,
          images: [],
        }),
      });

      if (response?.ok) {
        router.push('/admin/projects');
      } else {
        alert('Failed to create project');
      }
    } catch (error) {
      console.error('Error creating project:', error);
      alert('An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Link href="/admin/projects" className="inline-flex items-center space-x-2 text-primary hover:underline mb-6">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Projects</span>
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Create New Project</h1>
        <p className="text-muted-foreground">Add a new project to your portfolio</p>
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
                placeholder="Enter project title"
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
                placeholder="project-url-slug"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Description *</label>
            <textarea
              required
              rows={3}
              value={formData?.description}
              onChange={(e) => setFormData({ ...formData, description: e?.target?.value ?? '' })}
              className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-primary transition-colors resize-none"
              placeholder="Brief description of the project"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Content * (HTML supported)</label>
            <textarea
              required
              rows={10}
              value={formData?.content}
              onChange={(e) => setFormData({ ...formData, content: e?.target?.value ?? '' })}
              className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-primary transition-colors resize-none font-mono text-sm"
              placeholder="Detailed project information (HTML supported)"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Cover Image URL</label>
            <input
              type="url"
              value={formData?.coverImage}
              onChange={(e) => setFormData({ ...formData, coverImage: e?.target?.value ?? '' })}
              className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Project URL</label>
              <input
                type="url"
                value={formData?.projectUrl}
                onChange={(e) => setFormData({ ...formData, projectUrl: e?.target?.value ?? '' })}
                className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                placeholder="https://project-demo.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">GitHub URL</label>
              <input
                type="url"
                value={formData?.githubUrl}
                onChange={(e) => setFormData({ ...formData, githubUrl: e?.target?.value ?? '' })}
                className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                placeholder="https://github.com/username/repo"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Technologies (comma-separated)</label>
            <input
              type="text"
              value={formData?.technologies}
              onChange={(e) => setFormData({ ...formData, technologies: e?.target?.value ?? '' })}
              className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
              placeholder="React, Next.js, TypeScript, Tailwind CSS"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="featured"
                checked={formData?.featured}
                onChange={(e) => setFormData({ ...formData, featured: e?.target?.checked })}
                className="w-4 h-4 rounded border-border"
              />
              <label htmlFor="featured" className="text-sm font-medium">
                Featured project (show on homepage)
              </label>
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
            <span>{loading ? 'Saving...' : 'Save Project'}</span>
          </motion.button>
          <Link href="/admin/projects">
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
