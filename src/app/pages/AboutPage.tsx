import { Building2, Users, Award, TrendingUp, Shield, Headphones } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const stats = [
    { label: 'Years in Business', value: '15+' },
    { label: 'Corporate Clients', value: '500+' },
    { label: 'Products Deployed', value: '50K+' },
    { label: 'Countries Served', value: '25+' }
  ];

  const values = [
    {
      icon: Shield,
      title: 'Reliability',
      description: 'We partner with the world\'s most trusted brands to deliver enterprise-grade solutions you can depend on.'
    },
    {
      icon: Users,
      title: 'Customer First',
      description: 'Your success is our success. We provide personalized support and solutions tailored to your business needs.'
    },
    {
      icon: TrendingUp,
      title: 'Innovation',
      description: 'Stay ahead with the latest technology solutions designed to boost productivity and efficiency.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Committed to delivering the highest quality products and services to our corporate partners.'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-primary text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl mb-6">
              Empowering Businesses with Premium IT Solutions
            </h1>
            <p className="text-xl text-gray-200">
              For over 15 years, TechCorp Solutions has been the trusted partner for Fortune 500 companies and growing businesses seeking reliable, enterprise-grade IT hardware.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-16 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl md:text-5xl text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Our Story */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded in 2011, TechCorp Solutions emerged from a simple vision: to provide businesses with access to premium IT hardware without the complexity and overhead of traditional procurement processes.
                </p>
                <p>
                  What started as a small team serving local businesses has grown into a leading B2B IT hardware provider, serving over 500 corporate clients across 25 countries. Our success is built on strong partnerships with industry-leading manufacturers and an unwavering commitment to customer service.
                </p>
                <p>
                  Today, we offer a comprehensive catalog of laptops, desktops, components, and accessories, all backed by enterprise-grade support and flexible business terms. Our team of IT specialists works closely with each client to understand their unique needs and deliver tailored solutions.
                </p>
              </div>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1716703432455-3045789de738?w=800"
                alt="Business team"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="py-16 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl mb-4">Our Values</h2>
            <p className="text-muted-foreground text-lg">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <Card key={value.title} className="border-0 shadow-lg">
                  <CardContent className="p-6 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-white mb-4">
                      <Icon className="h-8 w-8" />
                    </div>
                    <h3 className="mb-3">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1718220216044-006f43e3a9b1?w=800"
                alt="Modern office"
                className="rounded-lg shadow-2xl"
              />
            </div>
            <div>
              <h2 className="text-3xl mb-6">Why Corporate Clients Choose Us</h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mr-4">
                    <Building2 className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="mb-2">Enterprise Focus</h4>
                    <p className="text-muted-foreground">
                      We understand the unique needs of corporate IT procurement, from volume pricing to compliance requirements.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mr-4">
                    <Headphones className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="mb-2">Dedicated Support</h4>
                    <p className="text-muted-foreground">
                      Every corporate client gets a dedicated account manager and access to priority technical support.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mr-4">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="mb-2">Trusted Partnerships</h4>
                    <p className="text-muted-foreground">
                      We work exclusively with authorized distributors and manufacturers to ensure authenticity and warranty coverage.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl mb-4">Ready to Partner With Us?</h2>
          <p className="text-xl text-gray-200 mb-8">
            Join hundreds of businesses that trust TechCorp Solutions for their IT hardware needs
          </p>
          <Button
            onClick={() => onNavigate('contact')}
            size="lg"
            variant="secondary"
          >
            Get Started Today
          </Button>
        </div>
      </div>
    </div>
  );
}
