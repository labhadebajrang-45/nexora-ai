import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-mono text-hologram/55">
      {items.map((item, idx) => (
        <span key={idx} className="inline-flex items-center gap-1.5">
          {idx > 0 && <ChevronRight className="w-3 h-3 text-hologram/35" />}
          {item.to ? (
            <Link to={item.to} className="hover:text-cyan-glow transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="text-cyan-glow/90">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
