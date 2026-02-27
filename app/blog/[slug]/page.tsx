import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { BlogPostContent } from '@/components/blog-post-content';
import prisma from '@/lib/db';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: { slug: string };
}

export default async function BlogPostPage({ params }: PageProps) {
  const post = await prisma.blogPost.findUnique({
    where: { slug: params.slug, published: true },
    include: {
      author: {
        select: {
          name: true,
          email: true,
        },
      },
    },
  });

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <BlogPostContent post={post} />
      </main>
      <Footer />
    </div>
  );
}
