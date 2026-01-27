import Layout from '@/components/layout/Layout';
import { Calendar, ExternalLink } from 'lucide-react';

const News = () => {
  const pressReleases = [
    {
      title: 'Launch of LesREN in Maseru',
      date: 'February 5, 2026',
      excerpt: 'Official launch ceremony marks the beginning of a new era for research and education connectivity in Lesotho.',
    },
    {
      title: 'Partnership with UbuntuNet Alliance',
      date: 'December 15, 2023',
      excerpt: 'Strategic partnership brings global connectivity and resources to Lesotho\'s research community.',
    },
  ];

  const events = [
    {
      title: 'Upcoming events or webinars',
      date: 'Coming Soon',
      description: 'Check back for updates on upcoming events and webinars organized by LesREN for member institutions.',
    },
  ];

  return (
    <Layout>
      {/* Page Header */}
      <section className="page-header">
        <div className="section-container">
          <h1 className="text-3xl md:text-4xl font-bold">News</h1>
        </div>
      </section>

      {/* Press Releases */}
      <section className="py-12 md:py-16">
        <div className="section-container">
          <h2 className="text-2xl font-bold mb-6">Press Releases</h2>
          <div className="space-y-6 mb-12">
            {pressReleases.map((release, index) => (
              <div key={index} className="border border-border rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <Calendar className="w-4 h-4" />
                  <span>{release.date}</span>
                </div>
                <h3 className="font-semibold text-lg mb-2">{release.title}</h3>
                <p className="text-muted-foreground">{release.excerpt}</p>
                {/* <a href="#" className="inline-flex items-center gap-1 text-accent hover:text-accent/80 text-sm font-medium mt-4">
                  Read More <ExternalLink className="w-4 h-4" />
                </a> */}
              </div>
            ))}
          </div>

          {/* Events & Webinars */}
          <h2 className="text-2xl font-bold mb-6">Events & Webinars</h2>
          <div className="space-y-6">
            {events.map((event, index) => (
              <div key={index} className="border border-border rounded-lg overflow-hidden">
                <div className="md:flex">
                  <div className="md:w-1/3 bg-gradient-to-br from-primary to-primary/70 p-6 flex items-center justify-center min-h-[150px]">
                    <span className="text-primary-foreground font-semibold">EVENT</span>
                  </div>
                  <div className="md:w-2/3 p-6">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <Calendar className="w-4 h-4" />
                      <span>{event.date}</span>
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{event.title}</h3>
                    <p className="text-muted-foreground">{event.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default News;
