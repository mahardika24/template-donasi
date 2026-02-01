import { ReactNode } from 'react';
import Navbar from './Navbar';

interface PageLayoutProps {
  children: ReactNode;
  title?: string;
}

const PageLayout = ({ children, title }: PageLayoutProps) => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 pb-24 pt-4 md:pb-8 md:pt-24">
        {title && (
          <h1 className="mb-6 text-2xl font-bold text-foreground animate-fade-in">
            {title}
          </h1>
        )}
        {children}
      </main>
    </div>
  );
};

export default PageLayout;
