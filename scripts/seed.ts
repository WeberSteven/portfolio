import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting database seed...');

  // Create admin user
  const hashedPassword = await bcrypt.hash('johndoe123', 10);
  
  const admin = await prisma.user.upsert({
    where: { email: 'john@doe.com' },
    update: {},
    create: {
      email: 'john@doe.com',
      name: 'Admin User',
      password: hashedPassword,
      role: 'admin',
    },
  });

  console.log('✓ Admin user created:', admin.email);

  // Create sample blog post
  const blogPost = await prisma.blogPost.upsert({
    where: { slug: 'welcome-to-my-portfolio' },
    update: {},
    create: {
      title: 'Welcome to My Portfolio',
      slug: 'welcome-to-my-portfolio',
      excerpt: 'An introduction to my developer portfolio and what you can expect to find here.',
      content: `
        <h2>Welcome!</h2>
        <p>Thank you for visiting my portfolio. This is a space where I showcase my work, share my thoughts on web development, and document my journey as a developer.</p>
        
        <h3>What You'll Find Here</h3>
        <ul>
          <li><strong>Projects:</strong> A collection of my best work and side projects</li>
          <li><strong>Blog:</strong> Articles and tutorials on web development</li>
          <li><strong>About:</strong> Learn more about my background and skills</li>
        </ul>
        
        <p>Feel free to explore and don't hesitate to reach out if you'd like to collaborate!</p>
      `,
      coverImage: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&h=600&fit=crop',
      published: true,
      tags: ['introduction', 'portfolio', 'web-development'],
      authorId: admin.id,
    },
  });

  console.log('✓ Sample blog post created:', blogPost.title);

  // Create sample project
  const project = await prisma.project.upsert({
    where: { slug: 'portfolio-website' },
    update: {},
    create: {
      title: 'Portfolio Website',
      slug: 'portfolio-website',
      description: 'A modern, full-stack portfolio website built with Next.js, featuring a CMS for managing content.',
      content: `
        <h2>Project Overview</h2>
        <p>This portfolio website showcases a modern approach to personal branding with built-in content management capabilities.</p>
        
        <h3>Key Features</h3>
        <ul>
          <li>Admin dashboard for content management</li>
          <li>Blog with rich text editing</li>
          <li>Dynamic project showcase</li>
          <li>Contact form with email notifications</li>
          <li>Responsive design with dark theme</li>
        </ul>
        
        <h3>Technologies Used</h3>
        <p>Built with Next.js 14, React, TypeScript, Tailwind CSS, Prisma, and PostgreSQL.</p>
      `,
      coverImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=600&fit=crop',
      images: [],
      technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Prisma', 'PostgreSQL'],
      projectUrl: '',
      githubUrl: '',
      featured: true,
      published: true,
      order: 1,
      authorId: admin.id,
    },
  });

  console.log('✓ Sample project created:', project.title);

  console.log('\n✅ Database seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
