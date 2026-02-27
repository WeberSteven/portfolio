'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Save } from 'lucide-react';
import Link from 'next/link';

interface PageProps {
  params: { id: string };
}

export default function EditProjectPage({ params }: PageProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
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

  useEffect(() => {
    fetchProject();
  }, []);

  const fetchProject = async () => {
    try {
      const response = await fetch(`/api/projects/${params?.id}`);
      const data = await response.json();
      setFormData({
        title: data?.title ?? '',
        slug: data?.slug ?? '',
        description: data?.description ?? '',
        content: data?.content ?? '',
        coverImage: data?.coverImage ?? '',
        projectUrl: data?.projectUrl ?? '',
        githubUrl: data?.githubUrl ?? '',
        featured: data?.featured ?? false,
        published: data?.published ?? true,
        technologies: data?.technologies?.join(', ') ?? '',
      });
    } catch (error) {
      console.error('Error fetching project:', error);
    } finally {
      setFetchLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e?.preventDefault();
    setLoading(true);

    try {
      const techArray = formData?.technologies
        ?.split(',')
        ?.map((t) => t?.trim())
        ?.filter(Boolean) ?? [];

      const response = await fetch(`/api/projects/${params?.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          technologies: techArray,
          images: [],
        }),
      });

      if (response?.ok) {
        router.push('/admin/projects');
      } else {
        alert('Failed to update project');
      }
    } catch (error) {
      console.error('Error updating project:', error);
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
          <p className="text-muted-foreground">Loading project...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Link href="/admin/projects" className="inline-flex items-center space-x-2 text-primary hover:underline mb-6">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Projects</span>
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Edit Project</h1>
        <p className="text-muted-foreground">Update your project information</p>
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
            <span>{loading ? 'Saving...' : 'Update Project'}</span>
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
