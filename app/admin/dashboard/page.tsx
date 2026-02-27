'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Briefcase, Mail, Eye, Plus } from 'lucide-react';
import Link from 'next/link';

interface Stats {
  totalBlogPosts: number;
  publishedBlogPosts: number;
  totalProjects: number;
  featuredProjects: number;
  totalContacts: number;
  newContacts: number;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats>({
    totalBlogPosts: 0,
    publishedBlogPosts: 0,
    totalProjects: 0,
    featuredProjects: 0,
    totalContacts: 0,
    newContacts: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [blogRes, projectsRes, contactsRes] = await Promise.all([
          fetch('/api/blog'),
          fetch('/api/projects'),
          fetch('/api/contact'),
        ]);

        const blogPosts = await blogRes.json();
        const projects = await projectsRes.json();
        const contacts = await contactsRes.json();

        setStats({
          totalBlogPosts: blogPosts?.length ?? 0,
          publishedBlogPosts: blogPosts?.filter((p: any) => p?.published)?.length ?? 0,
          totalProjects: projects?.length ?? 0,
          featuredProjects: projects?.filter((p: any) => p?.featured)?.length ?? 0,
          totalContacts: contacts?.length ?? 0,
          newContacts: contacts?.filter((c: any) => c?.status === 'new')?.length ?? 0,
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const cards = [
    {
      title: 'Blog Posts',
      value: stats?.totalBlogPosts,
      subtitle: `${stats?.publishedBlogPosts} published`,
      icon: FileText,
      color: 'primary',
      link: '/admin/blog',
      action: 'New Post',
      actionLink: '/admin/blog/new',
    },
    {
      title: 'Projects',
      value: stats?.totalProjects,
      subtitle: `${stats?.featuredProjects} featured`,
      icon: Briefcase,
      color: 'purple-500',
      link: '/admin/projects',
      action: 'New Project',
      actionLink: '/admin/projects/new',
    },
    {
      title: 'Contact Messages',
      value: stats?.totalContacts,
      subtitle: `${stats?.newContacts} new`,
      icon: Mail,
      color: 'cyan-500',
      link: '/admin/contacts',
      action: 'View All',
      actionLink: '/admin/contacts',
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's an overview of your portfolio.</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-48 bg-secondary/50 rounded-lg animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards?.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-secondary/50 border border-border rounded-lg p-6 hover:border-primary transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <Link href={card.link}>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 hover:bg-primary/10 rounded-lg transition-colors"
                    >
                      <Eye className="w-5 h-5 text-muted-foreground hover:text-primary" />
                    </motion.button>
                  </Link>
                </div>
                <h3 className="text-2xl font-bold mb-1">{card.value}</h3>
                <p className="text-muted-foreground text-sm mb-4">{card.title}</p>
                <p className="text-xs text-muted-foreground mb-4">{card.subtitle}</p>
                <Link href={card.actionLink}>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-semibold flex items-center justify-center space-x-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{card.action}</span>
                  </motion.button>
                </Link>
              </motion.div>
            );
          })}
        </div>
      )}

      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link href="/">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-secondary/50 border border-border rounded-lg p-6 hover:border-primary transition-all cursor-pointer"
            >
              <h3 className="text-lg font-semibold mb-2">View Live Site</h3>
              <p className="text-muted-foreground text-sm">See how your portfolio looks to visitors</p>
            </motion.div>
          </Link>
          <Link href="/admin/blog/new">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-secondary/50 border border-border rounded-lg p-6 hover:border-primary transition-all cursor-pointer"
            >
              <h3 className="text-lg font-semibold mb-2">Write New Blog Post</h3>
              <p className="text-muted-foreground text-sm">Share your thoughts and knowledge</p>
            </motion.div>
          </Link>
        </div>
      </div>
    </div>
  );
}
