'use client';

import { useSession, signOut } from 'next-auth/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  FileText,
  Briefcase,
  Mail,
  LogOut,
  Home,
  Menu,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const navItems = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/blog', label: 'Blog Posts', icon: FileText },
  { href: '/admin/projects', label: 'Projects', icon: Briefcase },
  { href: '/admin/contacts', label: 'Contact Messages', icon: Mail },
];

export function AdminLayoutClient({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession() || {};
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex md:flex-col w-64 bg-secondary/50 border-r border-border">
        <div className="p-6 border-b border-border">
          <Link href="/">
            <div className="text-xl font-bold glow-text cursor-pointer">
              <span className="text-primary">DEV</span>
              <span className="text-foreground">PORTFOLIO</span>
            </div>
          </Link>
          <p className="text-sm text-muted-foreground mt-2">Admin Panel</p>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {navItems?.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || pathname?.startsWith(item.href + '/');

            return (
              <Link key={item.href} href={item.href}>
                <motion.div
                  whileHover={{ x: 4 }}
                  className={cn(
                    'flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors',
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'hover:bg-secondary text-muted-foreground hover:text-foreground'
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </motion.div>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border space-y-2">
          <Link href="/">
            <motion.div
              whileHover={{ x: 4 }}
              className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
            >
              <Home className="w-5 h-5" />
              <span>View Site</span>
            </motion.div>
          </Link>
          <motion.button
            whileHover={{ x: 4 }}
            onClick={() => signOut({ callbackUrl: '/' })}
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </motion.button>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <>
          <div
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            className="fixed left-0 top-0 bottom-0 w-64 bg-secondary/50 border-r border-border z-50 md:hidden flex flex-col"
          >
            <div className="p-6 border-b border-border flex items-center justify-between">
              <div>
                <Link href="/" onClick={() => setSidebarOpen(false)}>
                  <div className="text-xl font-bold glow-text cursor-pointer">
                    <span className="text-primary">DEV</span>
                    <span className="text-foreground">PORTFOLIO</span>
                  </div>
                </Link>
                <p className="text-sm text-muted-foreground mt-2">Admin Panel</p>
              </div>
              <button
                onClick={() => setSidebarOpen(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex-1 p-4 space-y-2">
              {navItems?.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href || pathname?.startsWith(item.href + '/');

                return (
                  <Link key={item.href} href={item.href} onClick={() => setSidebarOpen(false)}>
                    <div
                      className={cn(
                        'flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors',
                        isActive
                          ? 'bg-primary text-primary-foreground'
                          : 'hover:bg-secondary text-muted-foreground hover:text-foreground'
                      )}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </div>
                  </Link>
                );
              })}
            </nav>

            <div className="p-4 border-t border-border space-y-2">
              <Link href="/" onClick={() => setSidebarOpen(false)}>
                <div className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors">
                  <Home className="w-5 h-5" />
                  <span>View Site</span>
                </div>
              </Link>
              <button
                onClick={() => {
                  setSidebarOpen(false);
                  signOut({ callbackUrl: '/' });
                }}
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
          </motion.aside>
        </>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top Bar */}
        <header className="bg-secondary/50 border-b border-border px-4 py-4 md:px-8">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden text-foreground hover:text-primary"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="hidden md:block" />
            <div className="flex items-center space-x-4">
              <div className="text-sm">
                <p className="text-foreground font-medium">{session?.user?.name ?? 'Admin'}</p>
                <p className="text-muted-foreground text-xs">{session?.user?.email}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
