import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Briefcase } from 'lucide-react';

interface JobDescriptionInputProps {
  value: string;
  onChange: (value: string) => void;
}

export const JobDescriptionInput = ({ value, onChange }: JobDescriptionInputProps) => {
  return (
    <Card className="p-6 bg-gradient-card shadow-card border-border/50">
      <div className="flex items-center space-x-2 mb-4">
        <Briefcase className="w-5 h-5 text-primary" />
        <Label htmlFor="job-description" className="text-lg font-semibold text-foreground">
          Job Description
        </Label>
      </div>
      
      <Textarea
        id="job-description"
        placeholder="Paste the job description here. Include required skills, experience, qualifications, and any specific requirements..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="min-h-[200px] resize-none bg-background/50 border-border/50 focus:border-primary transition-colors"
      />
      
      <p className="text-muted-foreground text-sm mt-2">
        The more detailed the job description, the more accurate the analysis will be.
      </p>
    </Card>
  );
};