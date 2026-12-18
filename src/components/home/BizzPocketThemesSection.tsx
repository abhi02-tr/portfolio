import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BIZZPOCKET_THEMES_BASE_URL, bizzpocketThemes } from '../../data/bizzpocketThemes';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { ThemePreviewShowcase } from '../projects/ThemePreviewShowcase';
import { ScrollReveal } from '../ui/ScrollReveal';

export const BizzPocketThemesSection: React.FC = () => {
  return (
    <section
      id="storefront-themes"
      className="py-16 md:py-24 border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <SectionHeading
            tag="02 / Frontend Design & Theme Engine"
            title="BizzPocket Storefront Themes"
            subtitle={`Live Vercel-hosted previews of ${bizzpocketThemes.length} e-commerce storefront themes I designed—each with distinct typography, color tokens, corner radii, and interactive catalog & bag flows.`}
            action={
              <Button
                href={BIZZPOCKET_THEMES_BASE_URL}
                isExternal
                variant="outline"
                size="sm"
                rightIcon={<ArrowUpRight className="w-3.5 h-3.5" />}
              >
                Open Hosted Gallery
              </Button>
            }
          />
        </ScrollReveal>

        <ScrollReveal direction="up" delayMs={60}>
          <ThemePreviewShowcase hideHeader />
        </ScrollReveal>
      </div>
    </section>
  );
};
