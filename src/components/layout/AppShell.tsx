import React from 'react';
import { useAppStore } from '@/store';
import { motion } from 'framer-motion';
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';

interface AppShellProps {
  sidebar: React.ReactNode;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({ sidebar, children }) => {
  const { isSidebarOpen, toggleSidebar } = useAppStore();

  return (
    <div className="flex h-screen w-full bg-ink-bg dark:bg-ink-dark-bg text-ink-black dark:text-ink-dark-text font-sans overflow-hidden transition-colors duration-300">
      {/* Sidebar Area */}
      <motion.aside
        initial={false}
        animate={{ width: isSidebarOpen ? 288 : 0, opacity: isSidebarOpen ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="h-full border-r border-ink-gray dark:border-ink-dark-border bg-white dark:bg-ink-dark-surface relative z-20 hidden md:block shadow-sm overflow-hidden"
        style={{ width: 288 }} // default width to avoid layout shift before hydration if possible, though initial={false} helps
      >
        <div className="w-72 h-full">
          {sidebar}
        </div>
      </motion.aside>

      {/* Main Content Area */}
      <main className="flex-1 h-full overflow-y-auto relative z-10 p-4 md:p-6 scroll-smooth">
        {/* Toggle Button */}
        <button
          onClick={toggleSidebar}
          className="absolute top-4 left-4 z-30 p-2 bg-white/80 dark:bg-ink-dark-surface/80 backdrop-blur-sm border border-ink-gray dark:border-ink-dark-border rounded-md shadow-sm text-ink-black/60 dark:text-white/60 hover:text-ink-black dark:hover:text-white transition-colors"
          title={isSidebarOpen ? "Close Sidebar" : "Open Sidebar"}
        >
          {isSidebarOpen ? <PanelLeftClose size={20} /> : <PanelLeftOpen size={20} />}
        </button>

        <div className="w-full h-full pb-20 pt-8">
          {children}
        </div>
      </main>
    </div>
  );
};
