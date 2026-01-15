import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { 
  Wifi, 
  Globe, 
  FlaskConical, 
  Shield, 
  Building2, 
  GraduationCap,
  BookOpen,
  FileText,
  ArrowRight
} from 'lucide-react';

// Hero slideshow images
import heroImage1 from '@/assets/hero/lesotho-students-1.jpg';
import heroImage2 from '@/assets/hero/lesotho-research-2.jpg';
import heroImage3 from '@/assets/hero/lesotho-graduation-3.jpg';
import heroImage4 from '@/assets/hero/lesotho-campus-4.jpg';
import heroImage5 from '@/assets/hero/lesotho-network-5.jpg';

const heroImages = [heroImage1, heroImage2, heroImage3, heroImage4, heroImage5];

// Types for institutions
interface Institution {
  name: string;
  type?: 'University' | 'College' | 'Polytechnic' | 'Health' | 'Nursing';
}

interface ResourceCategory {
  icon: React.ElementType;
  title: string;
}

const Index: React.FC = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Auto-rotate hero images every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(prev => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Key Services
  const keyServices = [
    { icon: Wifi, title: 'High-Speed Internet', description: 'Reliable internet infrastructure' },
    { icon: Wifi, title: 'Affordable Connectivity', description: 'Reliable internet infrastructure' },
    { icon: Globe, title: 'Global Research Collaboration', description: 'Connect with researchers worldwide' },
    { icon: FlaskConical, title: 'Support for E-Learning', description: 'Resources and tools for innovation' },
    { icon: Shield, title: 'Data Security', description: 'Enterprise-grade security solutions' },
  ];

  // Categorized institutions
  const institutions = {
    universitiesAndColleges: [
      { name: 'National University of Lesotho', type: 'University' },
      { name: 'Botho University', type: 'College' },
      { name: 'Lerotholi Polytechnic', type: 'Polytechnic' },
      { name: 'Limkokwing University of Creative Technology', type: 'University' },
      { name: 'Lesotho Agricultural College', type: 'University' },
      { name: 'Centre for Accounting Studies', type: 'University' },
    ],
    healthAndNursing: [
      { name: 'National Health Training College' },
      { name: 'Maluti Adventist College' },
      { name: 'Roma College of Nursing' },
      { name: 'Paray School of Nursing' },
      { name: 'Scott College of Nursing' },
    ],
    tvet: [
      { name: 'Holberton School Lesotho' },
      { name: 'LIPAM' },
      { name: 'IDM' },
    ],
  };

  // News items
  const newsItems = [
    {
      title: 'LesREN Announces New Partnership with Global Tech Firm',
      date: 'January 5, 2024',
      excerpt: 'Strategic partnership aims to enhance digital infrastructure for research institutions.',
    },
  ];

  // Resource categories
  const resourceCategories: ResourceCategory[] = [
    { icon: BookOpen, title: 'Brochures' },
    { icon: FileText, title: 'Membership Forms' },
    { icon: FileText, title: 'Policy Documents' },
    { icon: FileText, title: 'FAQs' },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="hero-section relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentImageIndex ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={image}
                alt={`Lesotho Research and Education - Scene ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-primary/60" />
        </div>

        {/* Slideshow indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex gap-2">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentImageIndex ? 'bg-accent scale-110' : 'bg-white/50 hover:bg-white/80'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <div className="section-container relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              Empowering Education and Research Through Connectivity
            </h1>
            <p className="text-lg md:text-xl text-hero-foreground/80 mb-8">
              Lesotho Research and Education Network (LesREN) provides high-speed internet connectivity and digital services to research and education institutions across Lesotho.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild className="btn-accent">
                <Link to="/about">Read More</Link>
              </Button>
              <Button asChild variant="outline" className=" bg-green-600 border-hero-foreground/30 text-hero-foreground hover:bg-hero-foreground/10">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Key Services */}
      <section className="py-16 bg-section-alt">
        <div className="section-container">
          <h2 className="text-2xl font-bold mb-2">Our Key Services</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
            {keyServices.map((service, index) => (
              <div key={index} className="card-service text-center">
                <div className="w-12 h-12 mx-auto mb-4 bg-accent/10 rounded-full flex items-center justify-center">
                  <service.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-sm mb-2">{service.title}</h3>
                <p className="text-muted-foreground text-xs">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Member Institutions */}
      <section className="py-16">
        <div className="section-container">
          <h2 className="text-2xl font-bold mb-2">Our Member Institutions</h2>

          {/* Universities & Colleges */}
          <p className="text-muted-foreground mb-4">Universities & Colleges</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {institutions.universitiesAndColleges.map((inst, index) => (
              <div key={index} className="institution-card">
                <div className="w-12 h-12 mx-auto mb-3 bg-muted rounded-full flex items-center justify-center">
                  {inst.type === 'University' ? (
                    <GraduationCap className="w-6 h-6 text-muted-foreground" />
                  ) : (
                    <Building2 className="w-6 h-6 text-muted-foreground" />
                  )}
                </div>
                <p className="text-xs font-medium">{inst.name}</p>
              </div>
            ))}
          </div>

          {/* Health & Nursing */}
          <h3 className="text-lg font-semibold mb-4">Health & Nursing</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {institutions.healthAndNursing.map((inst, index) => (
              <div key={index} className="institution-card">
                <div className="w-10 h-10 mx-auto mb-2 bg-muted rounded-full flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-muted-foreground" />
                </div>
                <p className="text-xs font-medium">{inst.name}</p>
              </div>
            ))}
          </div>

          {/* TVET */}
          <h3 className="text-lg font-semibold mb-4">TVET</h3>
          <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
            {institutions.tvet.map((inst, index) => (
              <div key={index} className="institution-card">
                <div className="w-10 h-10 mx-auto mb-2 bg-muted rounded-full flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-muted-foreground" />
                </div>
                <p className="text-xs font-medium">{inst.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News & Updates */}
      <section className="py-16 bg-section-alt">
        <div className="section-container">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold">News and Updates</h2>
            <Link to="/news" className="text-accent hover:text-accent/80 text-sm font-medium flex items-center gap-1">
              View All <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card rounded-lg overflow-hidden border border-border">
              <div className="h-48 bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center">
                <span className="text-primary-foreground text-lg font-semibold">NEWS</span>
              </div>
              <div className="p-6">
                <p className="text-sm text-muted-foreground mb-2">{newsItems[0].date}</p>
                <h3 className="font-semibold mb-2">{newsItems[0].title}</h3>
                <p className="text-sm text-muted-foreground">{newsItems[0].excerpt}</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-card p-4 rounded-lg border border-border">
                <p className="text-sm text-muted-foreground mb-1">December 20, 2023</p>
                <h4 className="font-medium text-sm">Upcoming Workshop on Digital Research Methods</h4>
              </div>
              <div className="bg-card p-4 rounded-lg border border-border">
                <p className="text-sm text-muted-foreground mb-1">December 15, 2023</p>
                <h4 className="font-medium text-sm">New Member Institution Joins LesREN Network</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resource Library */}
      <section className="py-16">
        <div className="section-container">
          <h2 className="text-2xl font-bold mb-8">Resource Library</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {resourceCategories.map((category, index) => (
              <button
                key={index}
                className="flex items-center gap-3 p-4 bg-card border border-border rounded-lg hover:shadow-md transition-shadow text-left"
              >
                <category.icon className="w-5 h-5 text-accent" />
                <span className="font-medium text-sm">{category.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
