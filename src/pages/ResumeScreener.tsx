import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ResumeUpload } from '@/components/ResumeUpload';
import { JobDescriptionInput } from '@/components/JobDescriptionInput';
import { AnalysisResults } from '@/components/AnalysisResults';
import { Sparkles, Brain } from 'lucide-react';
import { toast } from 'sonner';

// Mock analysis function - in real app this would call an AI API
const analyzeResume = async (jobDescription: string, resumeFile: File) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 3000));
  
  // Mock analysis data
  return {
    overallScore: Math.floor(Math.random() * 40) + 60, // 60-100
    keywordMatch: Math.floor(Math.random() * 30) + 70,
    experienceMatch: Math.floor(Math.random() * 25) + 65,
    skillsMatch: Math.floor(Math.random() * 35) + 55,
    strengths: [
      "Strong technical background",
      "Relevant industry experience",
      "Leadership skills",
      "Problem-solving abilities"
    ],
    weaknesses: [
      "Limited cloud experience",
      "No mention of specific frameworks"
    ],
    missing: [
      "AWS certification",
      "Agile methodology experience",
      "Team management"
    ],
    recommendation: "This candidate shows strong potential with relevant technical skills and experience. However, they would benefit from gaining cloud computing experience and Agile methodology knowledge before being considered for senior roles. Consider for mid-level positions with mentoring opportunities."
  };
};

const ResumeScreener = () => {
  const [jobDescription, setJobDescription] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [analysis, setAnalysis] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!jobDescription.trim()) {
      toast.error('Please enter a job description');
      return;
    }
    
    if (!selectedFile) {
      toast.error('Please upload a resume');
      return;
    }

    setIsLoading(true);
    toast.success('Starting analysis...');
    
    try {
      const result = await analyzeResume(jobDescription, selectedFile);
      setAnalysis(result);
      toast.success('Analysis complete!');
    } catch (error) {
      toast.error('Analysis failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setJobDescription('');
    setSelectedFile(null);
    setAnalysis(null);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-gradient-card">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-primary rounded-lg shadow-primary">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">AI Resume Screener</h1>
              <p className="text-muted-foreground">Intelligent candidate evaluation powered by AI</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <JobDescriptionInput 
              value={jobDescription}
              onChange={setJobDescription}
            />
            
            <ResumeUpload
              selectedFile={selectedFile}
              onFileSelect={setSelectedFile}
              onRemoveFile={() => setSelectedFile(null)}
            />

            {/* Action Buttons */}
            <div className="flex space-x-4">
              <Button
                onClick={handleAnalyze}
                disabled={isLoading || !jobDescription.trim() || !selectedFile}
                className="flex-1 bg-gradient-primary shadow-primary hover:opacity-90 transition-opacity"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                {isLoading ? 'Analyzing...' : 'Analyze Resume'}
              </Button>
              
              <Button
                variant="outline"
                onClick={handleReset}
                disabled={isLoading}
              >
                Reset
              </Button>
            </div>
          </div>

          {/* Results Section */}
          <div>
            {(analysis || isLoading) && (
              <AnalysisResults 
                analysis={analysis}
                isLoading={isLoading}
              />
            )}
            
            {!analysis && !isLoading && (
              <div className="flex items-center justify-center h-full min-h-[400px]">
                <div className="text-center">
                  <Brain className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <h3 className="text-lg font-medium text-foreground mb-2">
                    Ready to Analyze
                  </h3>
                  <p className="text-muted-foreground">
                    Upload a resume and enter a job description to get started
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ResumeScreener;