import Layout from '@/components/layout/Layout';
import { 
  Wifi, 
  GraduationCap, 
  Server,
  Shield,
  Accessibility,
  Building2
} from 'lucide-react';

const Challenges = () => {
  const challenges = [
    {
      icon: Wifi,
      title: 'Limited or Unreliable Connectivity',
      description: 'Many institutions face challenges with inconsistent internet access, which hampers research and online learning capabilities.',
      image: 'connectivity',
    },
    {
      icon: Building2,
      title: 'Inadequate Institutional ICT Infrastructure',
      description: 'Limited resources for maintaining and upgrading IT systems affect institutional capacity for digital transformation.',
      image: 'infrastructure',
    },
    {
      icon: GraduationCap,
      title: 'Limited Access and Digital Skills',
      description: 'Digital literacy gaps among staff and students limit the effective use of available technology resources.',
      image: 'skills',
    },
    {
      icon: Server,
      title: 'Lack of Shared Platforms and Services',
      description: 'Absence of centralized platforms for collaboration reduces efficiency and increases costs for individual institutions.',
      image: 'platforms',
    },
    {
      icon: Shield,
      title: 'Cybersecurity and Data Privacy Gaps',
      description: 'Institutions face increasing cybersecurity threats with limited resources to address them effectively.',
      image: 'security',
    },
    {
      icon: Building2,
      title: 'No Central Coordination Mechanism',
      description: 'Lack of a unified approach to ICT development leads to duplicated efforts and inconsistent standards across institutions.',
      image: 'coordination',
    },
  ];

  return (
    <Layout>
      {/* Page Header */}
      <section className="page-header">
        <div className="section-container">
          <h1 className="text-3xl md:text-4xl font-bold">Key Challenges in Lesotho's Digital Infrastructure</h1>
        </div>
      </section>

      {/* Challenges Grid */}
      <section className="py-12 md:py-16">
        <div className="section-container">
          <div className="grid md:grid-cols-2 gap-8">
            {challenges.map((challenge, index) => (
              <div key={index} className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-32 h-24 bg-gradient-to-br from-accent/20 to-accent/5 rounded-lg flex items-center justify-center">
                    <challenge.icon className="w-10 h-10 text-accent" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">{challenge.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {challenge.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accessibility Section */}
      <section className="py-12 bg-section-alt">
        <div className="section-container">
          <div className="flex gap-6 items-start">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                <Accessibility className="w-6 h-6 text-accent" />
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-3">Accessibility</h3>
              <p className="text-muted-foreground leading-relaxed">
                Accessibility is crucial for ensuring that all users can access and use these systems for their needs, 
                especially those with disabilities. Without accessible policies and services designed to bridge the digital divide, 
                significant portions of the population may be unable to fully participate in the digital transformation, limiting the 
                inclusiveness of platforms, limiting innovation in assistive technologies, and broadening the digital divide across 
                population in general and between urban and rural communities in particular.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Challenges;
