'use client'

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Star } from '@phosphor-icons/react';

import SectionHeader from '@/components/SectionHeader';
import { fadeUp, revealOnScroll, stagger } from '@/lib/motion';
import { supabase } from '@/integrations/supabase/client';
import { useLanguage } from '@/contexts/LanguageContext';

interface Testimonial {
  id: string;
  client_name: string;
  client_role: string;
  content: string;
  rating: number;
  client_avatar: string | null;
}

const avatarFallback = (name: string) =>
  `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}&backgroundColor=f7f6f3&textColor=787774`;

/**
 * Stored avatar URLs (e.g. signed LinkedIn links) expire. An image can fail
 * before hydration, when `onError` is not attached yet, so the state is also
 * checked once on mount.
 */
const Avatar = ({ src, name }: { src: string | null; name: string }) => {
  const fallback = avatarFallback(name);
  const [current, setCurrent] = useState(src || fallback);
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setCurrent(fallback);
  }, [fallback]);

  return (
    <img
      ref={ref}
      src={current}
      alt={name}
      loading="lazy"
      onError={() => setCurrent(fallback)}
      className="img-muted h-10 w-10 rounded-full border border-border object-cover"
    />
  );
};

const TestimonialCard = ({ testimonial }: { testimonial: Testimonial }) => (
  <motion.figure
    variants={fadeUp}
    className="flex flex-col border-t border-border pt-8"
  >
    <div className="mb-5 flex gap-0.5" aria-label={`${testimonial.rating} / 5`}>
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={14}
          weight="fill"
          className={i < testimonial.rating ? 'text-foreground' : 'text-border'}
        />
      ))}
    </div>
    <blockquote className="mb-8 font-heading text-lg leading-relaxed tracking-tight text-foreground md:text-xl">
      &ldquo;{testimonial.content}&rdquo;
    </blockquote>
    <figcaption className="mt-auto flex items-center gap-3">
      <Avatar src={testimonial.client_avatar} name={testimonial.client_name} />
      <div>
        <p className="text-sm font-medium text-foreground">{testimonial.client_name}</p>
        <p className="text-sm text-muted-foreground">{testimonial.client_role}</p>
      </div>
    </figcaption>
  </motion.figure>
);

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const { t } = useLanguage();

  useEffect(() => {
    const fetchTestimonials = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching testimonials:', error);
      } else {
        setTestimonials(data || []);
      }
      setLoading(false);
    };

    fetchTestimonials();
  }, []);
  
  return (
    <section id="testimonials" className="border-t border-border bg-card py-24 md:py-32">
      <div className="container mx-auto max-w-5xl px-4">
        <SectionHeader
          eyebrow={t('nav.testimonials')}
          title={
            <>
              {t('testimonials.title')}{' '}
              <span className="italic">{t('testimonials.titleHighlight')}</span>
            </>
          }
          description={t('testimonials.description')}
        />

        {loading ? (
          <div className="grid grid-cols-1 gap-x-12 gap-y-16 md:grid-cols-2">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="h-56 animate-pulse rounded-lg bg-muted" />
            ))}
          </div>
        ) : (
          <motion.div
            {...revealOnScroll}
            variants={stagger}
            className="grid grid-cols-1 gap-x-12 gap-y-16 md:grid-cols-2"
          >
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Testimonials;
