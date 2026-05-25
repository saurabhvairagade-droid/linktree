import React from 'react';

interface HeroProps {
  name: string;
  bio: string;
}

export const Hero: React.FC<HeroProps> = ({ name, bio }) => {
  return (
    <div className="flex flex-col items-center text-center py-16 px-4">
      <h1 className="text-name text-5xl md:text-6xl mb-6 text-text-primary">
        {name}
      </h1>
      <p className="font-ui text-sm font-light text-text-secondary max-w-sm tracking-wide leading-relaxed">
        {bio}
      </p>
    </div>
  );
};
