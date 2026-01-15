import { Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { 
  Wifi, 
  Globe, 
  Users, 
  Lightbulb,
  GraduationCap,
  Building2,
  FlaskConical,
  CheckCircle,
  HelpCircle
} from 'lucide-react';

const Membership = () => {
  const benefits = [
    { icon: Wifi, title: 'Affordable Internet Access', description: 'Access high-speed internet at significantly reduced costs, enabling seamless online learning, research, and administrative operations.' },
    { icon: Globe, title: 'Global Academic Collaboration', description: 'Connect with researchers and educators worldwide, participate in international projects, and access a wealth of global academic resources.' },
    { icon: Lightbulb, title: 'Digital Transformation', description: 'Embrace digital technologies to enhance teaching, learning, research, and institutional management, driving innovation and efficiency.' },
  ];

  const whoCanJoin = [
    { icon: GraduationCap, title: 'Higher Education Institutions', description: 'Universities and colleges offering degree programs and conducting research.' },
    { icon: Building2, title: 'Technical and Vocational Institutions', description: 'Institutions providing vocational training and skills development programs.' },
    { icon: FlaskConical, title: 'Research Organizations', description: 'Organizations engaged in research and development activities.' },
  ];

  const howToJoin = [
    { step: 'Apply', description: 'Submit your membership application with required documentation.' },
    { step: 'Review', description: 'LesREN reviews your application to ensure eligibility and alignment with our mission.' },
    { step: 'Approval', description: 'Upon approval, LesREN assists with onboarding, including technical setup and training.' },
  ];

  const faqs = [
    { question: 'What is the membership cost?', answer: 'Membership costs vary depending on the institution’s size, bandwidth requirements, and service level. Contact us for a customized quote.' },
    { question: 'What are the requirements for joining LesREN?', answer: 'Eligible institutions must demonstrate a commitment to research and education, have a need for high-speed internet access, and agree to abide by LesREN’s terms and conditions.' },
    { question: 'How long does the application process take?', answer: 'Typically 1-3 weeks for review and approval.' },
  ];

  return (
    <Layout>
      {/* Page Header */}
      <section className="page-header">
        <div className="section-container">
          <h1 className="text-3xl md:text-4xl font-bold">Membership</h1>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-16">
        <div className="section-container">
          <p className="text-muted-foreground mb-8 max-w-3xl">
            Join the Lesotho Research and Education Network (LesREN) and become part of a transformative initiative driving 
            digital advancement and research excellence across Lesotho's educational institutions, delivering affordable, high-speed connectivity, 
            access to global academic networks and innovative digital services to meet your institution's needs.
          </p>

          {/* Why Join */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-6">Why Join LesREN?</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="card-service">
                  <div className="w-12 h-12 mb-4 bg-accent/10 rounded-lg flex items-center justify-center">
                    <benefit.icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Who Can Join */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-6">Who Can Join?</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {whoCanJoin.map((item, index) => (
                <div key={index} className="card-service">
                  <div className="w-12 h-12 mb-4 bg-accent/10 rounded-lg flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* How to Join */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-6">How to Join</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {howToJoin.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-accent text-accent-foreground rounded-full flex items-center justify-center font-bold">
                      {index + 1}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{item.step}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Button className="btn-accent">
                Download Membership Form
              </Button>
            </div>
          </div>

          {/* Partner With Us */}
          <div className="mb-16 bg-section-alt p-8 rounded-lg">
            <h2 className="text-2xl font-bold mb-4">Partner With Us</h2>
            <p className="text-muted-foreground mb-6">
            LesREN welcomes partnerships with organizations that share our vision for advancing research and education in Lesotho. We collaborate with NGOs, private sector companies, and funders to expand our reach and impact.
            </p>
            <Button asChild variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
              <Link to="/contact">Contact Us to Discuss Partnership</Link>
            </Button>
          </div>

          {/* FAQs */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-border rounded-lg p-4">
                  <div className="flex gap-3">
                    <HelpCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold mb-2">{faq.question}</h3>
                      <p className="text-sm text-muted-foreground">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Membership;
