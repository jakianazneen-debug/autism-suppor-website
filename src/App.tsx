import { useState } from 'react';
import { Menu, X, Home, Info, Users, BookOpen, Heart, Phone, LogIn, Sun, Moon } from 'lucide-react';

// Add global styles
const styles = `
  p {
    font-size: 1.125rem !important;
    line-height: 1.75;
  }
  
  li {
    font-size: 1.125rem !important;
  }
`;
import HomePage from './pages/HomePage';
import AboutAutism from './pages/AboutAutism';
import ForParents from './pages/ForParents';
import ForTeachers from './pages/ForTeachers';
import LearningActivities from './pages/LearningActivities';
import TherapySupport from './pages/TherapySupport';
import ResourceLibrary from './pages/ResourceLibrary';
import ProgressTracker from './pages/ProgressTracker';
import AutismFriendlyTools from './pages/AutismFriendlyTools';
import CommunitySupport from './pages/CommunitySupport';
import AutismCenters from './pages/AutismCenters';
import SuccessStories from './pages/SuccessStories';
import Blog from './pages/Blog';
import Contact from './pages/Contact';

export function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [autismFriendlyMode, setAutismFriendlyMode] = useState(false);

  const toggleAutismFriendlyMode = () => {
    setAutismFriendlyMode(!autismFriendlyMode);
  };

  const navigationItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'about', label: 'About Autism', icon: Info },
    { id: 'parents', label: 'For Parents', icon: Users },
    { id: 'teachers', label: 'For Teachers', icon: BookOpen },
    { id: 'activities', label: 'Activities', icon: Heart },
    { id: 'therapy', label: 'Therapy', icon: Heart },
    { id: 'resources', label: 'Resources', icon: BookOpen },
    { id: 'tools', label: 'Tools', icon: BookOpen },
    { id: 'community', label: 'Community', icon: Users },
    { id: 'centers', label: 'Centers', icon: Phone },
    { id: 'stories', label: 'Stories', icon: Heart },
    { id: 'blog', label: 'Blog', icon: BookOpen },
    { id: 'contact', label: 'Contact', icon: Phone },
  ];

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage setCurrentPage={setCurrentPage} />;
      case 'about':
        return <AboutAutism />;
      case 'parents':
        return <ForParents />;
      case 'teachers':
        return <ForTeachers />;
      case 'activities':
        return <LearningActivities />;
      case 'therapy':
        return <TherapySupport />;
      case 'resources':
        return <ResourceLibrary />;
      case 'tracker':
        return <ProgressTracker />;
      case 'tools':
        return <AutismFriendlyTools />;
      case 'community':
        return <CommunitySupport />;
      case 'centers':
        return <AutismCenters />;
      case 'stories':
        return <SuccessStories />;
      case 'blog':
        return <Blog />;
      case 'contact':
        return <Contact />;
      default:
        return <HomePage setCurrentPage={setCurrentPage} />;
    }
  };

  const bgColor = autismFriendlyMode ? 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50' : 'bg-gradient-to-br from-slate-50 via-white to-zinc-100';

  return (
    <div className={`min-h-screen ${bgColor} transition-colors duration-300`}>
      <style>{styles}</style>
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <button
              onClick={() => setCurrentPage('home')}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-lg hidden sm:inline text-slate-900">Autism Care Hub</span>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navigationItems.slice(0, 6).map((item) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    currentPage === item.id
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="relative group">
                <button className="px-4 py-2 rounded-lg font-medium text-slate-700 hover:bg-slate-100 transition-all">
                  More ▼
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg hidden group-hover:block">
                  {navigationItems.slice(6).map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setCurrentPage(item.id)}
                      className="w-full text-left px-4 py-2 hover:bg-slate-100 first:rounded-t-lg last:rounded-b-lg"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={toggleAutismFriendlyMode}
                className={`p-2 rounded-lg transition-all ${
                  autismFriendlyMode
                    ? 'bg-purple-100 text-purple-700'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
                title="Toggle Autism-Friendly Mode"
              >
                {autismFriendlyMode ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </button>

              <button
                onClick={() => setCurrentPage('tracker')}
                className="hidden sm:flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-medium"
              >
                <LogIn className="w-4 h-4" />
                Progress Tracker
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-slate-100"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="lg:hidden pb-4 space-y-2">
              {navigationItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 rounded-lg font-medium transition-all ${
                    currentPage === item.id
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {renderPage()}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white mt-16">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4">Autism Care Hub</h3>
              <p className="text-slate-400">Supporting autistic children with learning, therapy & community.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-slate-400">
                <li><button onClick={() => setCurrentPage('about')} className="hover:text-white">About Autism</button></li>
                <li><button onClick={() => setCurrentPage('resources')} className="hover:text-white">Resources</button></li>
                <li><button onClick={() => setCurrentPage('community')} className="hover:text-white">Community</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-slate-400">
                <li><button onClick={() => setCurrentPage('contact')} className="hover:text-white">Contact Us</button></li>
                <li><button onClick={() => setCurrentPage('centers')} className="hover:text-white">Find Centers</button></li>
                <li><button onClick={() => setCurrentPage('blog')} className="hover:text-white">Blog</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Get Involved</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#donate" className="hover:text-white">Donate</a></li>
                <li><a href="#volunteer" className="hover:text-white">Volunteer</a></li>
                <li><a href="#subscribe" className="hover:text-white">Subscribe</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
            <p>&copy; 2024 Autism Care Hub. Supporting every child on the spectrum.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}