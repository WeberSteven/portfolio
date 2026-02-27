'use client';

import { useEffect, useState } from 'react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { motion } from 'framer-motion';
import { Calendar, Clock, Search } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage?: string;
  tags: string[];
  createdAt: string;
}

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<BlogPost[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch('/api/blog?published=true');
        const data = await response.json();
        setPosts(data ?? []);
        setFilteredPosts(data ?? []);
      } catch (error) {
        console.error('Error fetching blog posts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  useEffect(() => {
    if (!search) {
      setFilteredPosts(posts);
      return;
    }

    const filtered = posts?.filter(
      (post) =>
        post?.title?.toLowerCase()?.includes(search?.toLowerCase()) ||
        post?.excerpt?.toLowerCase()?.includes(search?.toLowerCase()) ||
        post?.tags?.some((tag) => tag?.toLowerCase()?.includes(search?.toLowerCase()))
    );
    setFilteredPosts(filtered ?? []);
  }, [search, posts]);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-foreground">Blog &</span>
              <span className="text-primary glow-text"> Articles</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Thoughts, tutorials, and insights on web development and technology.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-12"
          >
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <input
                type="text"
                placeholder="Search articles..."
                value={search}
                onChange={(e) => setSearch(e?.target?.value ?? '')}
                className="w-full pl-12 pr-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
              />
            </div>
          </motion.div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-96 bg-secondary/50 rounded-lg animate-pulse" />
              ))}
            </div>
          ) : filteredPosts?.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-xl text-muted-foreground">
                {search ? 'No articles found matching your search.' : 'No blog posts yet. Check back soon!'}
              </p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts?.map((post, index) => (
                <motion.div
                  key={post?.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link href={`/blog/${post?.slug}`}>
                    <motion.div
                      whileHover={{ y: -5 }}
                      className="group bg-secondary/50 rounded-lg overflow-hidden border border-border hover:border-primary transition-all h-full"
                    >
                      {post?.coverImage && (
                        <div className="relative aspect-video bg-muted overflow-hidden">
                          <Image
                            src={post.coverImage}
                            alt={post?.title ?? 'Blog post'}
                            fill
                            className="object-cover transition-transform group-hover:scale-110"
                          />
                        </div>
                      )}
                      <div className="p-6">
                        <div className="flex items-center space-x-4 text-xs text-muted-foreground mb-3">
                          <span className="flex items-center space-x-1">
                            <Calendar className="w-3 h-3" />
                            <span>{new Date(post?.createdAt ?? '')?.toLocaleDateString()}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>5 min read</span>
                          </span>
                        </div>
                        <h2 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                          {post?.title}
                        </h2>
                        <p className="text-muted-foreground mb-4 line-clamp-2">{post?.excerpt}</p>
                        <div className="flex flex-wrap gap-2">
                          {post?.tags?.slice(0, 3)?.map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-1 text-xs rounded bg-primary/10 text-primary border border-primary/20"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
