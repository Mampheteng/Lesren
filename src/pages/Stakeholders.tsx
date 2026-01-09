import Layout from '@/components/layout/Layout';
import { 
  GraduationCap, 
  Building2, 
  FlaskConical, 
  Globe,
  Users,
  Wifi,
  Lightbulb,
  Target,
  HandshakeIcon,
  TrendingUp
} from 'lucide-react';

const Stakeholders = () => {
  const stakeholders = [
    { icon: GraduationCap, title: 'Higher Education Institutions', color: 'bg-blue-100 text-blue-600' },
    { icon: Building2, title: 'Technical and Vocational Institutions', color: 'bg-green-100 text-green-600' },
    { icon: FlaskConical, title: 'Research Institutions', color: 'bg-purple-100 text-purple-600' },
    { icon: Building2, title: 'Relevant Government Agencies', color: 'bg-orange-100 text-orange-600' },
    { icon: Globe, title: 'Civil Society Organizations', color: 'bg-teal-100 text-teal-600' },
    { icon: Users, title: 'Individual Researchers', color: 'bg-pink-100 text-pink-600' },
  ];

  const strategicGoals = [
    { icon: Wifi, title: 'Ensure High-Speed Connectivity', description: 'Provide reliable, affordable internet to all member institutions.' },
    { icon: Lightbulb, title: 'Promote Digital Literacy', description: 'Enhance digital skills among researchers, educators, and students.' },
    { icon: HandshakeIcon, title: 'Foster Collaboration', description: 'Create platforms for national and international research collaboration.' },
    { icon: Target, title: 'Support Research and Innovation Capacity', description: 'Provide tools and resources to advance research capabilities.' },
    { icon: TrendingUp, title: 'Develop Human Capacity', description: 'Build capacity in ICT and research methodologies.' },
  ];

  return (
    <Layout>
      {/* Page Header */}
      <section className="page-header">
        <div className="section-container">
          <h1 className="text-3xl md:text-4xl font-bold">Stakeholders and Strategic Goals</h1>
        </div>
      </section>

      {/* Stakeholders Section */}
      <section className="py-12 md:py-16">
        <div className="section-container">
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Our Stakeholders</h2>
            <p className="text-muted-foreground max-w-3xl mb-8">
              Lesotho Research and Education Network (LesREN) collaborates with a diverse group of stakeholders to achieve its 
              mission of empowering Lesotho's research and education ecosystems. Our key stakeholders include:
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {stakeholders.map((stakeholder, index) => (
                <div key={index} className="text-center p-4 border border-border rounded-lg hover:shadow-md transition-shadow">
                  <div className={`w-12 h-12 mx-auto mb-3 rounded-full flex items-center justify-center ${stakeholder.color}`}>
                    <stakeholder.icon className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-medium">{stakeholder.title}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Strategic Goals */}
          <div>
            <h2 className="text-2xl font-bold mb-4">Strategic Goals</h2>
            <p className="text-muted-foreground max-w-3xl mb-8">
              Our strategic goals are designed to guide our efforts in transforming Lesotho's digital landscape and empowering 
              the growth of research and education. Our primary goals include:
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {strategicGoals.map((goal, index) => (
                <div key={index} className="card-service">
                  <div className="w-12 h-12 mb-4 bg-accent/10 rounded-lg flex items-center justify-center">
                    <goal.icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-semibold mb-2">{goal.title}</h3>
                  <p className="text-sm text-muted-foreground">{goal.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Stakeholders;
