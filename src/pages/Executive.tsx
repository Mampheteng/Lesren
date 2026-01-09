import Layout from '@/components/layout/Layout';

// Import team member images
import lebohangLetsie from '@/assets/team/lebohang-letsie.jpg';
import malehloholonoMosala from '@/assets/team/malehlohonolo-mosala.jpg';
import semonkongThabo from '@/assets/team/semonkong-thabo.jpg';
import liketsoMohapi from '@/assets/team/liketso-mohapi.jpg';
import thaboNtsasa from '@/assets/team/thabo-ntsasa.jpg';
import mphoKoatsa from '@/assets/team/mpho-koatsa.jpg';
import kabeloMoeti from '@/assets/team/kabelo-moeti.jpg';
import sebolongoaneKoatsa from '@/assets/team/sebolongoane-koatsa.jpg';
import ntebohengMokete from '@/assets/team/nteboheng-mokete.jpg';

const Executive = () => {
  const executiveMembers = [
    { name: 'Mr. Lebohang Letsie', title: 'Chairperson', institution: 'National University of Lesotho', image: lebohangLetsie },
    { name: 'Ms. Malehlohonolo Mosala', title: 'Vice Chairperson', institution: 'Lesotho College of Education', image: malehloholonoMosala },
    { name: 'Mr. Semonkong Thabo', title: 'Secretary', institution: 'Lerotholi Polytechnic', image: semonkongThabo },
    { name: 'Ms. Liketso Mohapi', title: 'Treasurer', institution: 'Limkokwing University', image: liketsoMohapi },
    { name: 'Mr. Thabo Ntsasa', title: 'Member', institution: 'National Health Training College', image: thaboNtsasa },
    { name: 'Ms. Mpho Koatsa', title: 'Member', institution: 'Mount Moorosi College', image: mphoKoatsa },
    { name: 'Mr. Kabelo Moeti', title: 'Member', institution: 'Scott College of Nursing', image: kabeloMoeti },
    { name: 'Ms. Sebolongoane Koatsa', title: 'Member', institution: 'Paray School of Nursing', image: sebolongoaneKoatsa },
    { name: 'Mr. Nteboheng Mokete', title: 'Member', institution: 'LVTMA', image: ntebohengMokete },
  ];

  // Split into two rows: first 5, then 4
  const firstRow = executiveMembers.slice(0, 5);
  const secondRow = executiveMembers.slice(5);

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

          {/* First row - 5 members */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 mb-8">
            {firstRow.map((member, index) => (
              <div key={index} className="team-card">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="team-image"
                />
                <h3 className="font-semibold text-sm mb-1">{member.name}</h3>
                <p className="text-xs text-accent font-medium mb-1">{member.title}</p>
                <p className="text-xs text-muted-foreground">{member.institution}</p>
              </div>
            ))}
          </div>

          {/* Second row - 4 members centered */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {secondRow.map((member, index) => (
              <div key={index} className="team-card">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="team-image"
                />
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
