import React from 'react';
import Navigation from '@/components/Navigation';
import './globals.css';

interface RootLayoutProps {
  children: React.ReactNode;
}

const RootLayout: React.FC<RootLayoutProps> = ({ children }) => {
  return (
    <html lang="zh-CN">
      <body className="bg-gray-50 min-h-screen">
        <Navigation />
        <main className="flex-grow">
          {children}
        </main>
        <footer className="bg-white shadow-inner py-4">
          <div className="container mx-auto px-4 text-center text-gray-600 text-sm">
            <p>© 2026 番茄钟孵化蛋应用 - 专注时间，孵化未来</p>
          </div>
        </footer>
      </body>
    </html>
  );
};

export default RootLayout;
