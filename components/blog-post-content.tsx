'use client';

import { motion } from 'framer-motion';
import { Calendar, Clock, User, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

interface BlogPost {
  title: string;
  content: string;
  coverImage?: string | null;
  tags: string[];
  createdAt: string | Date;
  author: {
    name?: string | null;
  };
}

interface BlogPostContentProps {
  post: BlogPost;
}

export function BlogPostContent({ post }: BlogPostContentProps) {
  return (
    <article className="pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Link
            href="/blog"
            className="inline-flex items-center space-x-2 text-primary hover:underline mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Blog</span>
          </Link>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">{post?.title}</h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-8">
            <span className="flex items-center space-x-2">
              <User className="w-4 h-4" />
              <span>{post?.author?.name ?? 'Anonymous'}</span>
            </span>
            <span className="flex items-center space-x-2">
              <Calendar className="w-4 h-4" />
              <span>{new Date(post?.createdAt ?? '')?.toLocaleDateString()}</span>
            </span>
            <span className="flex items-center space-x-2">
              <Clock className="w-4 h-4" />
              <span>5 min read</span>
            </span>
          </div>

          {post?.coverImage && (
            <div className="relative aspect-video bg-muted rounded-lg overflow-hidden mb-8">
              <Image
                src={post.coverImage}
                alt={post?.title ?? 'Blog post cover'}
                fill
                className="object-cover"
              />
            </div>
          )}

          <div className="flex flex-wrap gap-2 mb-8">
            {post?.tags?.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-sm rounded bg-primary/10 text-primary border border-primary/20"
              >
                {tag}
              </span>
            ))}
          </div>

          <div
            className="prose prose-invert prose-lg max-w-none
              prose-headings:text-foreground prose-headings:font-bold
              prose-p:text-muted-foreground prose-p:leading-relaxed
              prose-a:text-primary prose-a:no-underline hover:prose-a:underline
              prose-strong:text-foreground prose-strong:font-semibold
              prose-code:text-primary prose-code:bg-secondary prose-code:px-2 prose-code:py-1 prose-code:rounded
              prose-pre:bg-secondary prose-pre:border prose-pre:border-border
              prose-blockquote:border-l-primary prose-blockquote:text-muted-foreground
              prose-img:rounded-lg"
            dangerouslySetInnerHTML={{ __html: post?.content ?? '' }}
          />
        </motion.div>
      </div>
    </article>
  );
}
