import Layout from '@/components/layout/Layout';

const About = () => {
  return (
    <Layout>
      {/* Page Header */}
      <section className="page-header">
        <div className="section-container">
          <h1 className="text-3xl md:text-4xl font-bold">About Us</h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 md:py-16">
        <div className="section-container">
          <div className="max-w-4xl">
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4 text-accent">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed">
                Lesotho Research and Education Network (LesREN) is a non-profit organization dedicated to empowering 
                education and research institutions in Lesotho through world-class connectivity and digital services. 
                Our mission is to foster innovation, collaboration, and knowledge-sharing among research and 
                educational institutions across the kingdom.
              </p>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4 text-accent">Our Vision</h2>
              <p className="text-muted-foreground leading-relaxed">
                To become the national digital backbone for innovation, research, and education in Lesotho, driving access 
                to global research networks and fostering collaboration among local institutions.
              </p>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Who We Are</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                LesREN was established as the National Research and Education Network (NREN) of Lesotho, dedicated to serve the needs 
                of universities, higher education institutions, and research communities. As a non-profit, member-owned 
                organization, we are committed to providing affordable high-speed connectivity and advanced digital services that 
                empower our members to achieve their research and academic objectives.
              </p>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Why LesREN Matters</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                LesREN plays a crucial role in revolutionizing Lesotho's digital infrastructure for:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Bridging the digital divide for urban and rural institutions</li>
                <li>Enhancing access to global research resources and collaborations</li>
                <li>Developing a learning portal to enhance student engagement</li>
                <li>Providing a platform for data sharing and collaborative research projects</li>
              </ul>
            </div>

            {/* <div className="bg-section-alt p-6 rounded-lg">
              <p className="text-sm text-muted-foreground">
                © 2024 LesREN. All rights reserved.
              </p>
            </div> */}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
