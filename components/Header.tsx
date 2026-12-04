'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useUser, useClerk } from '@clerk/nextjs';

export default function Header() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const pathname = usePathname();
  const { isLoaded, isSignedIn, user } = useUser();
  const { signOut } = useClerk();

  const links = [
    { name: 'Dashboard', href: '/' },
    { name: 'My Tasks', href: '/tasks' },
    { name: 'My Subjects', href: '/subjects' }
  ];

  const userName = user?.fullName || 'Student';
  const userEmail = user?.primaryEmailAddress?.emailAddress || '';

  const initials = user
    ? `${user.firstName?.[0] || ''}${user.lastName?.[0] || ''}`.toUpperCase() ||
      userEmail.substring(0, 2).toUpperCase()
    : 'ST';

  return (
    <header className="bg-primary text-white p-4 shadow-md flex justify-between items-center z-30 relative">
      
      {/* Left side: Hamburger (Mobile) + Logo */}
      <div className="flex items-center gap-4 relative">
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-2xl focus:outline-none"
        >
          ☰
        </button>
        <Link href="/">
          <h1 className="font-sans font-bold text-2xl tracking-wide">
          StudyPlanner
        </h1>
        </Link>
        

        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 mt-4 w-48 bg-white text-gray-800 rounded-lg shadow-xl border border-gray-200 py-2 md:hidden flex flex-col z-40">
            {links.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-3 font-medium transition-colors ${
                    isActive
                      ? 'bg-primary text-white' 
                      : 'text-gray-800 hover:bg-background hover:text-secondary-darkened dark:hover:text-foreground' 
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
        )}
      </div>

      <div className="relative">
        {!isLoaded ? (
          <span className="text-sm">Loading...</span>
        ) : isSignedIn && user ? (
          <>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 hover:bg-primary-darkened p-2 rounded-lg transition-colors focus:outline-none"
            >
              <span className="text-sm font-medium hidden sm:inline">
                {userName}
              </span>

              <div className="w-8 h-8 bg-accent-darkened rounded-full border-2 border-white flex items-center justify-center text-sm font-bold text-background dark:text-foreground">
                {initials}
              </div>
            </button>

            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 py-2 text-gray-800 z-40">
                <div className="px-4 py-2 border-b border-gray-100 mb-1">
                  <p className="text-sm font-semibold truncate">
                    {userName}
                  </p>
                  <p className="text-xs text-gray-500 truncate">
                    {userEmail}
                  </p>
                </div>

                <button
                  className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm text-danger-darkened font-medium"
                  onClick={() => signOut({ redirectUrl: '/sign-in' })}
                >
                  Sign Out
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="flex items-center gap-3">
            <Link
              href="/sign-in"
              className="bg-secondary-darkened border-4 border-background dark:border-foreground text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-secondary transition-colors"
            >
              Sign In
            </Link>

            <Link
              href="/sign-up"
              className="bg-accent-darkened border-4 border-background dark:border-foreground text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-accent transition-colors"
            >
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
