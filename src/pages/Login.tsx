import { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const Login = () => {
  const [institutionName, setInstitutionName] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle login logic here
    console.log('Login attempt:', { institutionName, password });
  };

  return (
    <Layout>
      {/* Page Header */}
      <section className="page-header">
        <div className="section-container">
          <h1 className="text-3xl md:text-4xl font-bold">Member Institution Login</h1>
        </div>
      </section>

      {/* Login Form */}
      <section className="py-12 md:py-16">
        <div className="section-container">
          <div className="max-w-md mx-auto">
            <div className="bg-card border border-border rounded-lg p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="institution" className="text-sm font-medium">
                    Institution Name
                  </Label>
                  <Input
                    id="institution"
                    type="text"
                    placeholder="Enter your institution name"
                    value={institutionName}
                    onChange={(e) => setInstitutionName(e.target.value)}
                    className="mt-2"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="password" className="text-sm font-medium">
                    Password
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="mt-2"
                    required
                  />
                </div>

                <Button type="submit" className="w-full btn-accent">
                  Login
                </Button>

                <div className="text-center">
                  <Link to="#" className="text-sm text-accent hover:text-accent/80">
                    Forgot Password?
                  </Link>
                </div>
              </form>

              <p className="text-sm text-muted-foreground text-center mt-6">
                This login is for member institutions only. If you are not a member, please visit our{' '}
                <Link to="/membership" className="text-accent hover:text-accent/80">
                  membership page
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Login;
