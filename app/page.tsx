import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { HeroSection } from '@/components/hero-section';
import { FeaturedProjects } from '@/components/featured-projects';
import { RecentBlogPosts } from '@/components/recent-blog-posts';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturedProjects />
        <RecentBlogPosts />
      </main>
      <Footer />
    </div>
  );
}
