import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowDown } from 'lucide-react';
import { about } from '@/lib/data';

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full items-center justify-center"
    >
      <Image
        src="https://placehold.co/1920x1080.png"
        alt="Abstract background"
        data-ai-hint="abstract background"
        fill
        className="object-cover object-center"
        priority
      />
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
      <div className="relative z-10 mx-auto max-w-3xl text-center animate-in fade-in slide-in-from-bottom-12 duration-1000">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl">
          <span className="block text-primary">{about.name}</span>
          <span>{about.role}</span>
        </h1>
        <p className="mt-6 text-lg leading-8 text-foreground/80 md:text-xl">
          Crafting elegant solutions and intuitive user experiences with modern web technologies.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Button asChild size="lg">
            <Link href="#projects">
              View My Work <ArrowDown className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="#contact">Get in Touch</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
