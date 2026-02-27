'use client';

import { useEffect, useState } from 'react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Search } from 'lucide-react';
import Image from 'next/image';

interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  coverImage?: string;
  technologies: string[];
  projectUrl?: string;
  githubUrl?: string;
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch('/api/projects?published=true');
        const data = await response.json();
        setProjects(data ?? []);
        setFilteredProjects(data ?? []);
      } catch (error) {
        console.error('Error fetching projects:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  useEffect(() => {
    if (!search) {
      setFilteredProjects(projects);
      return;
    }

    const filtered = projects?.filter(
      (project) =>
        project?.title?.toLowerCase()?.includes(search?.toLowerCase()) ||
        project?.description?.toLowerCase()?.includes(search?.toLowerCase()) ||
        project?.technologies?.some((tech) => tech?.toLowerCase()?.includes(search?.toLowerCase()))
    );
    setFilteredProjects(filtered ?? []);
  }, [search, projects]);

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
              <span className="text-foreground">My</span>
              <span className="text-primary glow-text"> Projects</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A showcase of my work and the technologies I use to bring ideas to life.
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
                placeholder="Search projects..."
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
          ) : filteredProjects?.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-xl text-muted-foreground">
                {search ? 'No projects found matching your search.' : 'No projects yet. Check back soon!'}
              </p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects?.map((project, index) => (
                <motion.div
                  key={project?.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="group bg-secondary/50 rounded-lg overflow-hidden border border-border hover:border-primary transition-all"
                >
                  {project?.coverImage && (
                    <div className="relative aspect-video bg-muted overflow-hidden">
                      <Image
                        src={project.coverImage}
                        alt={project?.title ?? 'Project'}
                        fill
                        className="object-cover transition-transform group-hover:scale-110"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <h2 className="text-xl font-semibold mb-2">{project?.title}</h2>
                    <p className="text-muted-foreground mb-4 line-clamp-3">{project?.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project?.technologies?.slice(0, 4)?.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs rounded bg-primary/10 text-primary border border-primary/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center space-x-4">
                      {project?.projectUrl && (
                        <a
                          href={project.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline flex items-center space-x-1 text-sm"
                          onClick={(e) => e?.stopPropagation()}
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span>Live Demo</span>
                        </a>
                      )}
                      {project?.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-primary flex items-center space-x-1 text-sm"
                          onClick={(e) => e?.stopPropagation()}
                        >
                          <Github className="w-4 h-4" />
                          <span>Code</span>
                        </a>
                      )}
                    </div>
                  </div>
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
