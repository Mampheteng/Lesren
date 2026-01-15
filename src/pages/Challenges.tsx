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
      description: 'Many institutions lack dedicated high-speed internet, especially in rural areas. Existing bandwidth is often expensive and congested, making digital teaching, research, or collaboration difficult.',
      image: 'connectivity',
    },
    {
      icon: Building2,
      title: 'Inadequate Institutional ICT Infrastructure',
      description: 'Outdated computers, servers, and networking equipment. Poor internal campus networks (e.g., no Wi-Fi, weak LANs) that can’t support online learning or data-intensive research.',
      image: 'infrastructure',
    },
    {
      icon: GraduationCap,
      title: 'Limited Access and Digital Skills',
      description: 'Shortage of trained IT staff to maintain systems or support digital transformation. Lack of national capacity-building programs tailored to education and research sectors.',
      image: 'skills',
    },
    {
      icon: Server,
      title: 'Lack of Shared Platforms and Services',
      description: 'No national access to services like e-learning, cloud storage, or academic content platforms. Institutions operate in silos, duplicating efforts and missing opportunities for resource sharing.',
      image: 'platforms',
    },
    {
      icon: Shield,
      title: 'Cybersecurity and Data Privacy Gaps',
      description: 'Weak or absent policies for data protection, identity management, and network security increase risks as more systems move online.',
      image: 'security',
    },
    {
      icon: Building2,
      title: 'No Central Coordination Mechanism',
      description: 'Without an NREN, institutions negotiate individually with ISPs. There’s no unified platform for research collaboration or strategic national initiatives in e-learning and innovation.',
      image: 'coordination',
    },
    {
      icon: GraduationCap,
      title: 'Unequal Access and Digital Divide',
      description: 'TVETs, smaller colleges, and rural institutions often fall behind urban universities. Students lack personal devices, stable electricity, or internet at home.',
      image: 'skills',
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
              Accessibility is crucial for ensuring that all learners and researchers, especially those in rural areas, people with disabilities, and those with limited devices can fully participate in and benefit from digital education and research opportunities. Without inclusive infrastructure and services designed to bridge the digital divide, significant portions of the population risk being excluded, which undermines national development goals. LesREN aims to prioritize accessible, affordable, and adaptable digital solutions to promote equity, social inclusion, and broad-based knowledge sharing across Lesotho.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Challenges;
