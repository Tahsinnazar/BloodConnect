import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/App";
import { Heart, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-medical-red rounded-lg flex items-center justify-center">
              <Heart className="text-white" size={20} />
            </div>
            <span className="text-xl font-bold neutral-dark">LifeBridge</span>
          </Link>
          
          {isAuthenticated && (
            <>
              <div className="hidden md:flex items-center space-x-8">
                <Link href="/dashboard" className="neutral-medium hover:text-red-500 transition-colors">
                  Dashboard
                </Link>
                <Link href="/requests" className="neutral-medium hover:text-red-500 transition-colors">
                  Blood Requests
                </Link>
                <Link href="/create-request" className="neutral-medium hover:text-red-500 transition-colors">
                  Create Request
                </Link>
              </div>

              <div className="flex items-center space-x-3">
                <span className="text-sm neutral-medium">
                  Welcome, {user?.firstName}
                </span>
                <Button
                  variant="outline"
                  onClick={logout}
                  className="text-red-500 border-red-300 hover:bg-red-50"
                >
                  Logout
                </Button>
                <Button
                  className="md:hidden"
                  variant="ghost"
                  size="sm"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                  {mobileMenuOpen ? <X /> : <Menu />}
                </Button>
              </div>
            </>
          )}
        </div>

        {/* Mobile menu */}
        {isAuthenticated && mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-2">
              <Link href="/dashboard" className="px-4 py-2 neutral-medium hover:text-red-500 transition-colors">
                Dashboard
              </Link>
              <Link href="/requests" className="px-4 py-2 neutral-medium hover:text-red-500 transition-colors">
                Blood Requests
              </Link>
              <Link href="/create-request" className="px-4 py-2 neutral-medium hover:text-red-500 transition-colors">
                Create Request
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
