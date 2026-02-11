"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Bot, ChevronDown, Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

interface ResumeUpdaterProps {
  onUpdate: (resumeText: string) => void;
  isUpdating: boolean;
}

export default function ResumeUpdater({ onUpdate, isUpdating }: ResumeUpdaterProps) {
  const [resumeText, setResumeText] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (resumeText.trim()) {
      onUpdate(resumeText);
    }
  };

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="w-full">
      <div className="flex items-center justify-between border-t p-2">
         <div className="flex items-center gap-2">
            <Bot className="h-5 w-5"/>
            <span className="text-sm font-medium">AI Updater</span>
         </div>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="icon" className="h-7 w-7">
            <ChevronDown className={`h-5 w-5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            <span className="sr-only">Toggle AI Updater</span>
          </Button>
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent>
        <div className="p-2 pt-0">
          <Card className="bg-sidebar-accent border-sidebar-border">
            <CardHeader className="p-3">
              <CardTitle className="text-sm font-medium">Update from Resume</CardTitle>
              <CardDescription className="text-xs">
                Paste your new resume text below to have AI update your bio.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-3 pt-0">
              <form onSubmit={handleSubmit} className="space-y-3">
                <Textarea
                  id="resume-text"
                  placeholder="Paste your resume content here..."
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                  className="min-h-[150px] bg-background text-sm"
                  disabled={isUpdating}
                />
                <Button type="submit" className="w-full" disabled={isUpdating || !resumeText.trim()}>
                  {isUpdating ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Updating...
                    </>
                  ) : (
                    'Update with AI'
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
