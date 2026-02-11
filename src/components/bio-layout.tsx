"use client";

import React, { useState, useRef, useTransition } from 'react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarTrigger,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { updateResume } from '@/ai/flows/resume-updater';
import { useToast } from '@/hooks/use-toast';
import { Loader2, User, Briefcase, GanttChartSquare, Wrench, Award, Bot, ArrowLeft, RotateCcw, Star } from 'lucide-react';
import type { ResumeData } from '@/lib/resume-data';
import ResumeUpdater from './resume-updater';
import Image from 'next/image';

const navItems = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: GanttChartSquare },
  { id: 'skills', label: 'Skills', icon: Wrench },
  { id: 'achievements', label: 'Achievements', icon: Award },
];

export default function BioLayout({ resumeData }: { resumeData: ResumeData }) {
  const { toast } = useToast();
  const [updatedHtml, setUpdatedHtml] = useState<string | null>(null);
  const [isUpdating, startUpdateTransition] = useTransition();
  const contentRef = useRef<HTMLDivElement>(null);

  const handleUpdate = async (resumeText: string) => {
    if (!contentRef.current) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not read current content.',
      });
      return;
    }

    const currentBioBlogContent = contentRef.current.innerHTML;

    startUpdateTransition(async () => {
      try {
        const result = await updateResume({
          resumeText,
          currentBioBlogContent,
        });
        setUpdatedHtml(result.updatedBioBlogContent);
        toast({
          title: 'Success!',
          description: 'Your bio has been updated by AI. You can reset to view the original.',
        });
      } catch (error) {
        console.error('AI update failed:', error);
        toast({
          variant: 'destructive',
          title: 'Update Failed',
          description: 'The AI update process failed. Please try again.',
        });
      }
    });
  };
  
  const handleReset = () => {
    setUpdatedHtml(null);
  }

  const renderContent = () => {
    if (updatedHtml) {
      return (
        <div className="relative">
          <Button onClick={handleReset} variant="outline" className="absolute top-4 right-4 z-10">
            <RotateCcw className="mr-2 h-4 w-4" /> Reset to Original
          </Button>
          <div dangerouslySetInnerHTML={{ __html: updatedHtml }} />
        </div>
      );
    }

    return (
      <div ref={contentRef} className="space-y-8">
        <ProfileSection data={resumeData.profile} />
        <ExperienceSection data={resumeData.experience} />
        <ProjectsSection data={resumeData.projects} />
        <SkillsSection data={resumeData.skills} />
        <AchievementsSection data={resumeData.achievements} />
      </div>
    );
  };

  return (
    <SidebarProvider defaultOpen={false}>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-3">
             <Avatar className="h-8 w-8">
                <AvatarImage src={resumeData.profile.avatar.imageUrl} alt={resumeData.profile.name} data-ai-hint={resumeData.profile.avatar.imageHint} />
                <AvatarFallback>{resumeData.profile.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span className="text-lg font-semibold">{resumeData.profile.name}</span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.id}>
                <a href={`#${item.id}`}>
                  <SidebarMenuButton>
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </a>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter className="p-0">
          <ResumeUpdater onUpdate={handleUpdate} isUpdating={isUpdating} />
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
            <SidebarTrigger className="md:hidden" />
            <h1 className="text-xl font-semibold md:text-2xl">Praveen's Bio Blog</h1>
        </header>
        <main className="flex-1 p-4 sm:p-6 md:p-8">
          {isUpdating && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
              <div className="flex flex-col items-center gap-4">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="text-lg text-muted-foreground">AI is updating your bio...</p>
              </div>
            </div>
          )}
          {renderContent()}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

const SectionWrapper = ({ id, title, icon: Icon, children }: { id: string; title: string; icon: React.ElementType; children: React.ReactNode }) => (
  <section id={id} className="scroll-mt-20">
    <div className="mb-6 flex items-center gap-3">
      <Icon className="h-6 w-6 text-primary" />
      <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{title}</h2>
    </div>
    {children}
  </section>
);


const ProfileSection = ({ data }: { data: ResumeData['profile'] }) => (
    <section id="profile" className="scroll-mt-20">
        <Card>
            <CardContent className="p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 md:gap-8">
                <Avatar className="h-24 w-24 md:h-32 md:w-32 border-4 border-primary/20 shadow-lg">
                    <AvatarImage src={data.avatar.imageUrl} alt={data.name} data-ai-hint={data.avatar.imageHint} />
                    <AvatarFallback>{data.name.substring(0, 2)}</AvatarFallback>
                </Avatar>
                <div className="text-center md:text-left">
                    <h1 className="text-3xl font-bold text-primary tracking-tight">{data.name}</h1>
                    <p className="text-xl font-medium text-muted-foreground">{data.title}</p>
                    <p className="mt-4 max-w-2xl text-foreground/80">{data.summary}</p>
                </div>
            </CardContent>
        </Card>
    </section>
);

const ExperienceSection = ({ data }: { data: ResumeData['experience'] }) => (
  <SectionWrapper id="experience" title="Work Experience" icon={Briefcase}>
    <div className="relative pl-6 before:absolute before:left-0 before:top-2 before:h-full before:w-0.5 before:bg-border">
      {data.map((job, index) => (
        <div key={index} className="relative mb-8 pl-8">
          <div className="absolute -left-[3px] top-2.5 h-3 w-3 rounded-full bg-primary" />
          <p className="font-semibold text-primary">{job.period}</p>
          <h3 className="text-xl font-semibold">{job.role}</h3>
          <p className="text-muted-foreground">{job.company}</p>
          <p className="mt-2 text-foreground/80">{job.description}</p>
        </div>
      ))}
    </div>
  </SectionWrapper>
);

const ProjectsSection = ({ data }: { data: ResumeData['projects'] }) => (
  <SectionWrapper id="projects" title="Projects Portfolio" icon={GanttChartSquare}>
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {data.map((project, index) => (
        <Card key={index} className="flex flex-col overflow-hidden transition-shadow hover:shadow-lg">
          <Image
            src={project.image.imageUrl}
            alt={project.title}
            width={600}
            height={400}
            className="h-48 w-full object-cover"
            data-ai-hint={project.image.imageHint}
          />
          <CardContent className="flex flex-1 flex-col p-4">
            <h3 className="text-lg font-semibold">{project.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground flex-1">{project.description}</p>
            <p className="mt-2 text-sm text-foreground/90"><span className="font-semibold">Contribution:</span> {project.contribution}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map(tech => (
                <Badge key={tech} variant="secondary">{tech}</Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  </SectionWrapper>
);

const SkillsSection = ({ data }: { data: ResumeData['skills'] }) => (
  <SectionWrapper id="skills" title="Technical Skills" icon={Wrench}>
    <Card>
      <CardContent className="p-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(data).map(([category, skills]) => (
            <div key={category}>
              <h3 className="font-semibold mb-3 text-primary">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map(skill => (
                  <Badge key={skill} variant="outline">{skill}</Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  </SectionWrapper>
);

const AchievementsSection = ({ data }: { data: ResumeData['achievements'] }) => (
  <SectionWrapper id="achievements" title="Achievements & Awards" icon={Award}>
    <div className="space-y-4">
      {data.map((achievement, index) => (
        <Card key={index}>
            <CardContent className="p-4 flex items-start gap-4">
                <Star className="h-5 w-5 text-accent mt-1 shrink-0" />
                <div>
                    <h3 className="font-semibold">{achievement.title}</h3>
                    <p className="text-sm text-muted-foreground">{achievement.description}</p>
                </div>
            </CardContent>
        </Card>
      ))}
    </div>
  </SectionWrapper>
);