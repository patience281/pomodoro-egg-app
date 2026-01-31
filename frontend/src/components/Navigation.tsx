'use client';
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Navigation: React.FC = () => {
  const pathname = usePathname();

  const navItems = [
    { path: '/', label: '主页', icon: '🏠' },
    { path: '/nest', label: '我的窝', icon: '🐣' },
    { path: '/achievements', label: '成就墙', icon: '🏆' }
  ];

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* 品牌标识 */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🥚</span>
            <span className="font-bold text-xl text-[#FF6B35]">番茄钟孵化蛋</span>
          </Link>

          {/* 导航链接 */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={`flex items-center gap-1 px-3 py-2 rounded-md font-medium transition-colors ${pathname === item.path ? 'bg-[#FF6B35] text-white' : 'text-gray-700 hover:bg-gray-100'}`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </div>

          {/* 移动端菜单按钮 */}
          <div className="md:hidden">
            {/* 这里可以添加移动端菜单按钮 */}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
