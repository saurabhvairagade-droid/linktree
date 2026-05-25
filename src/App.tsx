import { CONFIG } from './data/config';
import { Hero } from './components/Hero';
import { LinkCard } from './components/LinkCard';
import { QRCodeGenerator } from './components/QRCodeGenerator';
import { motion } from 'framer-motion';

function App() {
  const categories = ['website', 'ai voice agent', 'work'] as const;

  return (
    <div className="min-h-screen bg-bg">
      <main className="max-w-[600px] mx-auto px-6 py-12 md:py-24 flex flex-col items-center">
        {/* Hero Section */}
        <Hero name={CONFIG.name} bio={CONFIG.bio} />

        {/* Links Section */}
        <div className="w-full space-y-16 mt-4">
          {categories.map((category) => {
            const categoryLinks = CONFIG.links.filter(l => l.category === category);
            if (categoryLinks.length === 0) return null;

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-6 px-2">
                  <h2 className="tag-label text-text-secondary">
                    {category}
                  </h2>
                  <div className="h-[0.5px] flex-grow bg-border" />
                </div>

                <div className="grid gap-6">
                  {categoryLinks.map((link) => (
                    <LinkCard key={link.id} link={link} />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footer */}
        <footer className="mt-32 text-center pb-12">
          <p className="tag-label text-[9px] text-text-secondary">
            Copyright· {new Date().getFullYear()} {CONFIG.name}
          </p>
        </footer>
      </main>

      {/* Floating QR Code Button */}
      <QRCodeGenerator />
    </div>
  );
}

export default App;
