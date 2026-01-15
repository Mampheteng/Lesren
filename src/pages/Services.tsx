import Layout from '@/components/layout/Layout';
import { 
  Wifi, 
  Globe, 
  Cloud, 
  FlaskConical, 
  Shield, 
  Users,
  BookOpen,
  HeadphonesIcon
} from 'lucide-react';

const Services = () => {
  const mainServices = [
    {
      icon: Wifi,
      title: 'High-Speed Internet',
      description: 'Reliable, high-bandwidth connectivity for research and education institutions.',
    },
    {
      icon: Globe,
      title: 'eduroam Integration',
      description: 'Global WiFi roaming service for researchers and students worldwide.',
    },
    {
      icon: Cloud,
      title: 'Cloud & Hosting Services',
      description: 'Secure cloud infrastructure and hosting solutions for institutional needs.',
    },
    {
      icon: FlaskConical,
      title: 'Research Collaboration Tools',
      description: 'Platforms and tools to facilitate research collaboration.',
    },
    {
      icon: Shield,
      title: 'Cybersecurity & Identity Management',
      description: 'Enterprise-grade security solutions and network management.',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Tools and platforms for institutional collaboration.',
    },
  ];

  const additionalServices = [
    {
      icon: HeadphonesIcon,
      title: 'Virtual Learning Support',
      description: 'Assistance with online learning platforms and tools.',
    },
    {
      icon: BookOpen,
      title: 'Technical Support & Capacity Building',
      description: 'Training and resources to enhance research capabilities.',
    },
  ];

  return (
    <Layout>
      {/* Page Header */}
      <section className="page-header">
        <div className="section-container">
          <h1 className="text-3xl md:text-4xl font-bold">Our Services</h1>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-12 md:py-16">
        <div className="section-container">
          <p className="text-muted-foreground mb-8 max-w-3xl">
            LesREN provides a comprehensive suite of digital services designed to support research and education 
            institutions across Lesotho. Our services are tailored to meet the unique needs of academic and 
            research communities.
          </p>

          <h2 className="text-xl font-bold mb-6">Our Services</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {mainServices.map((service, index) => (
              <div key={index} className="card-service">
                <div className="w-12 h-12 mb-4 bg-accent/10 rounded-lg flex items-center justify-center">
                  <service.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {additionalServices.map((service, index) => (
              <div key={index} className="card-service">
                <div className="w-12 h-12 mb-4 bg-accent/10 rounded-lg flex items-center justify-center">
                  <service.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Links
      <section className="py-8 bg-section-alt">
        <div className="section-container">
          <div className="flex flex-wrap justify-center gap-8 text-sm text-muted-foreground">
            <a href="#" className="hover:text-accent">Overview</a>
            <a href="#" className="hover:text-accent">Institutions</a>
            <a href="#" className="hover:text-accent">News & Events</a>
            <a href="#" className="hover:text-accent">Contact</a>
          </div>
          <p className="text-center text-xs text-muted-foreground mt-4">
            © 2024 LesREN. All rights reserved.
          </p>
        </div>
      </section> */}
    </Layout>
  );
};

export default Services;
