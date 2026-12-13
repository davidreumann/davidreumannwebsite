import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import RecentWork from './components/RecentWork';
import RecentDetail from './components/RecentDetail';
import Info from './components/Info';
import Footer from './components/Footer';
import AllProjects from './components/AllProjects';
import ProjectDetail from './components/ProjectDetail';
import Impressum from './components/Impressum';
import Datenschutz from './components/Datenschutz';
import { PROJECTS } from './utils/constants';

type ViewMode = 'home' | 'gallery' | 'impressum' | 'datenschutz';

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('home');
  const [selectedProject, setSelectedProject] = useState<typeof PROJECTS[0] | null>(null);
  const [showRecentDetail, setShowRecentDetail] = useState(false);
  const [activeSection, setActiveSection] = useState<'home' | 'projects' | 'info'>('home');

  useEffect(() => {
    const handleScroll = () => {
      const projectsSection = document.getElementById('projects');
      const infoSection = document.getElementById('info');
      
      // Update background rotation subtly
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = docHeight > 0 ? scrollY / docHeight : 0;
      // Rotate between 0 and 45 degrees based on scroll
      document.documentElement.style.setProperty('--bg-rotation', `${scrollPercent * 45}deg`);

      if (!projectsSection || !infoSection) return;

      const scrollPosition = window.scrollY + window.innerHeight / 3; // Trigger when 1/3 into viewport

      if (scrollPosition >= infoSection.offsetTop) {
        setActiveSection('info');
      } else if (scrollPosition >= projectsSection.offsetTop) {
        setActiveSection('projects');
      } else {
        setActiveSection('home');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenAll = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setViewMode('gallery');
    setSelectedProject(null);
    setShowRecentDetail(false);
    setActiveSection('projects');
  };

  const handleSelectProject = (project: typeof PROJECTS[0]) => {
    setSelectedProject(project);
    setShowRecentDetail(false);
  };

  const handleBackFromDetail = () => {
    setSelectedProject(null);
  };

  const handleBackFromRecentDetail = () => {
    setShowRecentDetail(false);
  };

  const handleBackToHome = () => {
    setViewMode('home');
    setSelectedProject(null);
    setShowRecentDetail(false);
    setActiveSection('home');
  };

  const handleImpressumClick = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setViewMode('impressum');
    setSelectedProject(null);
    setShowRecentDetail(false);
  };

  const handleDatenschutzClick = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setViewMode('datenschutz');
    setSelectedProject(null);
    setShowRecentDetail(false);
  };

  // Navbar Handlers
  const handleHomeClick = () => {
    setViewMode('home');
    setSelectedProject(null);
    setShowRecentDetail(false);
    setActiveSection('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProjectsClick = () => {
    handleOpenAll();
  };

  const handleInfoClick = () => {
    setViewMode('home');
    setSelectedProject(null);
    setShowRecentDetail(false);
    setActiveSection('info');
    setTimeout(() => {
        const infoSection = document.getElementById('info');
        if (infoSection) {
            infoSection.scrollIntoView({ behavior: 'smooth' });
        }
    }, 100);
  };

  // 1. If Recent Detail View is active
  if (showRecentDetail) {
    return (
        <div className="w-full min-h-screen bg-dr-bg flex flex-col selection:bg-dr-red selection:text-white">
            <Navbar 
                onHomeClick={handleHomeClick}
                onProjectsClick={handleProjectsClick}
                onInfoClick={handleInfoClick}
                activeSection={activeSection}
            />
            <RecentDetail 
                onBack={handleBackFromRecentDetail} 
            />
            <Footer onImpressumClick={handleImpressumClick} onDatenschutzClick={handleDatenschutzClick} />
        </div>
    );
  }

  // 2. If a project is selected, show Detail View
  if (selectedProject) {
    return (
        <div className="w-full min-h-screen bg-dr-bg flex flex-col selection:bg-dr-red selection:text-white">
            <Navbar 
                onHomeClick={handleHomeClick}
                onProjectsClick={handleProjectsClick}
                onInfoClick={handleInfoClick}
                activeSection={activeSection}
            />
            <ProjectDetail 
                project={selectedProject} 
                onBack={handleBackFromDetail} 
            />
            <Footer onImpressumClick={handleImpressumClick} onDatenschutzClick={handleDatenschutzClick} />
        </div>
    );
  }

  // 3. If Impressum mode
  if (viewMode === 'impressum') {
      return (
        <div className="w-full min-h-screen bg-transparent flex flex-col selection:bg-dr-red selection:text-white">
            <Impressum onBack={handleBackToHome} />
        </div>
      );
  }

  // 4. If Datenschutz mode
  if (viewMode === 'datenschutz') {
      return (
        <div className="w-full min-h-screen bg-transparent flex flex-col selection:bg-dr-red selection:text-white">
            <Datenschutz onBack={handleBackToHome} />
        </div>
      );
  }

  // 5. Default View (Home or Gallery)
  return (
    <div className="w-full min-h-screen bg-dr-bg flex flex-col selection:bg-dr-red selection:text-white">
      <Navbar 
          onHomeClick={handleHomeClick}
          onProjectsClick={handleProjectsClick}
          onInfoClick={handleInfoClick}
          activeSection={activeSection}
      />
      
      <main className="flex-grow flex flex-col">
        {viewMode === 'home' ? (
          <>
            <Hero onOpenAll={handleOpenAll} />
            <Projects 
                onOpenAll={handleOpenAll} 
                onSelectProject={handleSelectProject} 
            />
            <RecentWork 
                onReadMore={() => {
                    setShowRecentDetail(true);
                    window.scrollTo({ top: 0, behavior: 'instant' });
                }} 
            />
            <Info />
          </>
        ) : (
          <AllProjects 
            onBack={handleBackToHome} 
            onSelectProject={handleSelectProject}
          />
        )}
      </main>
      
      <Footer onImpressumClick={handleImpressumClick} onDatenschutzClick={handleDatenschutzClick} />
    </div>
  );
};

export default App;