'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Github, Globe } from 'lucide-react';
import type { Project } from '@/lib/types';
import { SuggestionDialog } from './suggestion-dialog';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [description, setDescription] = React.useState(project.description);

  return (
    <Card className="flex h-full flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader>
        <div className="aspect-video relative overflow-hidden rounded-t-lg">
          <Image
            src={project.imageUrl}
            alt={project.title}
            data-ai-hint={project.imageHint}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col">
        <CardTitle className="mb-2 text-xl">{project.title}</CardTitle>
        <div className="mb-4 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <Badge key={tech} variant="secondary">{tech}</Badge>
          ))}
        </div>
        <p className="flex-1 text-muted-foreground text-sm">{description}</p>
        <div className="mt-4">
          <SuggestionDialog
            originalText={description}
            suggestionType="project"
            onSuggestionSelect={setDescription}
          />
        </div>
      </CardContent>
      <CardFooter className="flex justify-between bg-secondary/50 p-4">
        <Button asChild variant="ghost" size="sm">
          <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
            <Globe className="mr-2 h-4 w-4" /> Live Demo
          </Link>
        </Button>
        <Button asChild variant="ghost" size="sm">
          <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
            <Github className="mr-2 h-4 w-4" /> Source
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
