import Layout from '@/components/layout/Layout';
import { User } from 'lucide-react';

const Executive = () => {
  const executiveMembers = [
    { name: 'Mr. Lebohang Letsie', title: 'Chairperson', institution: 'National University of Lesotho' },
    { name: 'Ms. Malehlohonolo Mosala', title: 'Vice Chairperson', institution: 'Lesotho College of Education' },
    { name: 'Mr. Semonkong Thabo', title: 'Secretary', institution: 'Lerotholi Polytechnic' },
    { name: 'Ms. Liketso Mohapi', title: 'Treasurer', institution: 'Limkokwing University' },
    { name: 'Mr. Thabo Ntsasa', title: 'Member', institution: 'National Health Training College' },
    { name: 'Ms. Mpho Koatsa', title: 'Member', institution: 'Mount Moorosi College' },
    { name: 'Mr. Kabelo Moeti', title: 'Member', institution: 'Scott College of Nursing' },
    { name: 'Ms. Sebolongoane Koatsa', title: 'Member', institution: 'Paray School of Nursing' },
    { name: 'Mr. Nteboheng Mokete', title: 'Member', institution: 'LVTMA' },
  ];

  return (
    <Layout>
      {/* Page Header */}
      <section className="page-header">
        <div className="section-container">
          <h1 className="text-3xl md:text-4xl font-bold">Our Interim Executive Committee</h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 md:py-16">
        <div className="section-container">
          <p className="text-muted-foreground mb-8 max-w-3xl">
            The Lesotho Research and Education Network (LesREN) is governed by an Interim Executive Committee, consisting 
            primarily of senior representatives from Lesotho's academic and research sectors. This committee plays the 
            role of providing governance, strategic direction, and oversight for LesREN's activities.
          </p>

          <h2 className="text-xl font-bold mb-8">INTERIM EXECUTIVE COMMITTEE</h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {executiveMembers.map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-image bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center">
                  <User className="w-12 h-12 text-muted-foreground" />
                </div>
                <h3 className="font-semibold text-sm mb-1">{member.name}</h3>
                <p className="text-xs text-accent font-medium mb-1">{member.title}</p>
                <p className="text-xs text-muted-foreground">{member.institution}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Executive;
