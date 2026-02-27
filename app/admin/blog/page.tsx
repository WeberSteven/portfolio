'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Eye, EyeOff } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  published: boolean;
  tags: string[];
  createdAt: string;
}

export default function AdminBlogPage() {
  const router = useRouter();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await fetch('/api/blog');
      const data = await response.json();
      setPosts(data ?? []);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this post?')) return;

    try {
      const response = await fetch(`/api/blog/${id}`, { method: 'DELETE' });
      if (response?.ok) {
        setPosts(posts?.filter((p) => p?.id !== id) ?? []);
      }
    } catch (error) {
      console.error('Error deleting post:', error);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Blog Posts</h1>
          <p className="text-muted-foreground">Manage your blog content</p>
        </div>
        <Link href="/admin/blog/new">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>New Post</span>
          </motion.button>
        </Link>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 bg-secondary/50 rounded-lg animate-pulse" />
          ))}
        </div>
      ) : posts?.length === 0 ? (
        <div className="text-center py-20 bg-secondary/50 rounded-lg border border-border">
          <p className="text-muted-foreground mb-4">No blog posts yet</p>
          <Link href="/admin/blog/new">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold"
            >
              Create Your First Post
            </motion.button>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {posts?.map((post, index) => (
            <motion.div
              key={post?.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-secondary/50 border border-border rounded-lg p-6 hover:border-primary transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-xl font-semibold">{post?.title}</h3>
                    {post?.published ? (
                      <span className="flex items-center space-x-1 px-2 py-1 bg-green-500/10 text-green-500 border border-green-500/20 rounded text-xs">
                        <Eye className="w-3 h-3" />
                        <span>Published</span>
                      </span>
                    ) : (
                      <span className="flex items-center space-x-1 px-2 py-1 bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 rounded text-xs">
                        <EyeOff className="w-3 h-3" />
                        <span>Draft</span>
                      </span>
                    )}
                  </div>
                  <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{post?.excerpt}</p>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {post?.tags?.slice(0, 3)?.map((tag) => (
                      <span key={tag} className="px-2 py-1 bg-primary/10 text-primary rounded text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Created: {new Date(post?.createdAt ?? '')?.toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <Link href={`/admin/blog/${post?.id}/edit`}>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 hover:bg-primary/10 rounded-lg transition-colors"
                    >
                      <Edit className="w-5 h-5 text-primary" />
                    </motion.button>
                  </Link>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleDelete(post?.id ?? '')}
                    className="p-2 hover:bg-destructive/10 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-5 h-5 text-destructive" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
