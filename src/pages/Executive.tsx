import Layout from '@/components/layout/Layout';

// Import team member images
import lekhooaletsatsi from '@/assets/team/Sunshine.jpg';
import malehloholonoMosala from '@/assets/team/malehlohonolo-mosala.jpg';
import semonkongThabo from '@/assets/team/semonkong-thabo.jpg';
import liketsoMohapi from '@/assets/team/liketso-mohapi.jpg';
import thaboNtsasa from '@/assets/team/thabo-ntsasa.jpg';
import mamonahengkoenane from '@/assets/team/MamonahengKoenane.jpg';
import sebabatsokhonthu from '@/assets/team/Sebabatso.jpg';
import sebolongoaneKoatsa from '@/assets/team/sebolongoane-koatsa.jpg';
import ntebohengMokete from '@/assets/team/nteboheng-mokete.jpg';

const Executive = () => {
  const executiveMembers = [
    {
      name: 'Mr. Lekhooa Letsatsi',
      title: 'Chairperson',
      institution: 'National University of Lesotho',
      location: 'Roma',
      image: lekhooaletsatsi,
    },
    {
      name: 'Ms. Sabonoang Mohlaba',
      title: 'Treasurer',
      institution: 'Maluti Adventist College',
      location: 'Mapoteng',
      // image: malehloholonoMosala,
    },
    {
      name: 'Ms. Lieketseng Tjokotsi',
      title: 'Secretary General',
      institution: 'Department of Science, Technology and Innovation',
      location: 'Maseru',
      // image: semonkongThabo,
    },
    {
      name: 'Mr. Simon Sebolao',
      title: 'Deputy Secretary',
      institution: 'Roma College of Nursing',
      location: 'Roma',
      // image: liketsoMohapi,
    },
    {
      name: 'Mr. Tlhokomelo Tampoki',
      title: 'Ordinary Member',
      institution: 'Roma College of Nursing',
      location: 'Roma',
      // image: thaboNtsasa,
    },
    {
      name: 'Mrs. Mamonaheng Koenane',
      title: 'Ordinary Member',
      institution: 'Impact School Lesotho',
      location: 'Maseru',
      image: mamonahengkoenane,
    },
    {
      name: 'Ms. Sebabatso Khonthu',
      title: 'Ordinary Member',
      institution: 'Lesotho Agricultural College',
      location: 'Maseru',
      image:sebabatsokhonthu
                   
    },
    {
      name: 'Mr. Seshopme Mabaleha',
      title: 'Ordinary Member',
      institution: 'Maluti Adventist College',
      location: 'Mapoteng',
      // image: sebolongoaneKoatsa,
    },
    {
      name: 'Mr. Thabeng Rapitso',
      title: 'Ordinary Member',
      institution: 'Ministry of Educatuion and Training',
      location: 'Maseru',
      // image: ntebohengMokete,
    },
    {
      name: 'Mrs. Mats’epo Mosoka',
      title: 'Ex-Officio',
      institution: 'Department of Science, Technology and Innovation',
      location: 'Maseru',
      // image: thaboNtsasa,
    },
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
          The Lesotho Research and Education Network (LesREN) is guided by a dedicated Executive Committee, comprising leaders from Lesotho's academic and research sectors. Their expertise ensures LesREN effectively supports the nation's digital infrastructure for research and education.
          </p>

          <h2 className="text-xl font-bold mb-8">INTERIM EXECUTIVE COMMITTEE</h2>

          {/* First row - 5 members */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 mb-8">
            {firstRow.map((member, index) => (
              <div key={index} className="team-card">
                <img 
                  src={member.image} 
                  // alt={member.name}
                  className="team-image"
                />
                <h3 className="font-semibold text-sm mb-1">{member.name}</h3>
                <p className="text-xs text-accent font-medium mb-1">{member.title}</p>
                <p className="text-xs text-muted-foreground">{member.institution}</p>
                <p className="text-xs text-muted-foreground">{member.location}</p>
              </div>
            ))}
          </div>

          {/* Second row - 4 members centered */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-6 max-w-4xl mx-auto">
            {secondRow.map((member, index) => (
              <div key={index} className="team-card">
                <img 
                  src={member.image} 
                  // alt={member.name}
                  className="team-image"
                />
                <h3 className="font-semibold text-sm mb-1">{member.name}</h3>
                <p className="text-xs text-accent font-medium mb-1">{member.title}</p>
                <p className="text-xs text-muted-foreground">{member.institution}</p>
                <p className="text-xs text-muted-foreground">{member.location}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Executive;
