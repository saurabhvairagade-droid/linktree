import React from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import type { LinkItem } from '../types';

interface LinkCardProps {
  link: LinkItem;
}

export const LinkCard: React.FC<LinkCardProps> = ({ link }) => {
  const Icon = (LucideIcons as any)[link.iconName] || LucideIcons.Link;

  return (
    <motion.a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`
        neu-card
        w-full p-6 flex items-center justify-between
        ${link.featured ? 'bg-accent-lilac/10' : ''}
      `}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-center gap-6">
        <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-2xl bg-surface neu-inset">
          <Icon size={20} className="text-text-label" />
        </div>

        <div>
          <h3 className="font-ui text-base font-medium text-text-primary mb-1">
            {link.title}
          </h3>
          {link.description && (
            <p className="font-ui text-[13px] text-text-secondary font-light">
              {link.description}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-4">
        {link.featured && (
          <span className="tag-label bg-accent-lilac/30 px-3 py-1 rounded-full text-text-label text-[9px] font-semibold">
            Primary
          </span>
        )}
        <div className="w-8 h-8 flex items-center justify-center rounded-full bg-surface neu-inset">
          <LucideIcons.ArrowRight size={14} className="text-text-secondary" />
        </div>
      </div>
    </motion.a>
  );
};
