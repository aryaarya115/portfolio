import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface NavigationCardProps {
  title: string;
  subtitle?: string;
  icon: ReactNode;
  onClick?: () => void;
  href?: string;
  isActive?: boolean;
  className?: string;
  isLarge?: boolean;
  isExternal?: boolean;
  children?: ReactNode;
}

export default function NavigationCard({
  title, subtitle, icon, onClick, href, isActive, className = '', isLarge, isExternal, children
}: NavigationCardProps) {
  const Wrapper = href ? 'a' : 'button';
  const wrapperProps = href
    ? { href, target: '_blank', rel: 'noreferrer' }
    : { onClick, type: 'button' as const };

  return (
    <Wrapper
      {...wrapperProps}
      className={`group relative flex flex-col p-4 md:p-5 rounded-[0.75rem] border transition-all duration-300 text-left outline-none focus-visible:ring-2 focus-visible:ring-terracotta
        ${isActive ? 'bg-beige-alt border-terracotta/30 shadow-sm' : 'bg-cream border-border-beige/50 hover:bg-beige hover:border-border-beige'}
        hover:-translate-y-[2px] ${className}`}
    >
      <div className="flex justify-between items-start w-full mb-3">
        <h3 className={`font-semibold text-ink tracking-tight ${isLarge ? 'text-xl md:text-2xl' : 'text-base font-medium'}`}>
          {title}
        </h3>
        <div className={`text-ink transition-transform duration-300 group-hover:scale-110 ${isActive ? 'text-terracotta' : 'opacity-80'}`}>
          {icon}
        </div>
      </div>
      
      <div className="flex flex-col gap-2 flex-1 justify-end">
        {subtitle && <span className="text-[10px] md:text-[11px] uppercase tracking-widest text-terracotta font-semibold mb-1">{subtitle}</span>}
        {children && <div className="text-xs md:text-sm text-muted leading-relaxed">{children}</div>}
      </div>

      {isExternal && (
        <ArrowUpRight size={16} className="absolute bottom-4 right-4 text-muted opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
      
      {isActive && (
        <div className="absolute top-0 left-0 w-full h-0.5 bg-terracotta rounded-t-[0.75rem] opacity-70" />
      )}
    </Wrapper>
  );
}
