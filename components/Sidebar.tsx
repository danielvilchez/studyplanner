'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar() {
  const pathname = usePathname();

  const links = [
    { name: 'Dashboard', href: '/' },
    { name: 'My Tasks', href: '/tasks' },
    { name: 'My Subjects', href: '/subjects' }
  ];

  return (
    <aside className="hidden md:flex w-64 bg-aside border-r border-gray-200 dark:border-gray-800 flex-col shrink-0">
      <nav className="flex flex-col p-4 space-y-2">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.name}
              href={link.href}
              className={`px-4 py-3 rounded-lg transition-colors font-medium ${
                isActive
                  ? 'bg-primary text-white'
                  : 'text-gray-800 dark:text-gray-300 hover:bg-background hover:text-secondary-darkened dark:hover:text-foreground'
              }`}
            >
              {link.name}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}