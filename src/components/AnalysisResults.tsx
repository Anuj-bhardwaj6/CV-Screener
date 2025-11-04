import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, XCircle, AlertCircle, TrendingUp } from 'lucide-react';

interface AnalysisData {
  overallScore: number;
  strengths: string[];
  weaknesses: string[];
  missing: string[];
  recommendation: string;
  keywordMatch: number;
  experienceMatch: number;
  skillsMatch: number;
}

interface AnalysisResultsProps {
  analysis: AnalysisData;
  isLoading: boolean;
}

export const AnalysisResults = ({ analysis, isLoading }: AnalysisResultsProps) => {
  if (isLoading) {
    return (
      <Card className="p-6 bg-gradient-card shadow-card border-border/50">
        <div className="flex items-center space-x-2 mb-6">
          <TrendingUp className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Analysis Results</h3>
        </div>
        
        <div className="space-y-4">
          <div className="animate-pulse">
            <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
            <div className="h-2 bg-muted rounded mb-4"></div>
            <div className="h-4 bg-muted rounded w-1/2 mb-2"></div>
            <div className="h-4 bg-muted rounded w-2/3"></div>
          </div>
        </div>
      </Card>
    );
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-400';
    if (score >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getScoreGradient = (score: number) => {
    if (score >= 80) return 'bg-gradient-success';
    if (score >= 60) return 'bg-gradient-warning';
    return 'bg-destructive';
  };

  return (
    <Card className="p-6 bg-gradient-card shadow-card border-border/50">
      <div className="flex items-center space-x-2 mb-6">
        <TrendingUp className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-semibold text-foreground">Analysis Results</h3>
      </div>

      {/* Overall Score */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-foreground font-medium">Overall Match Score</span>
          <span className={`text-2xl font-bold ${getScoreColor(analysis.overallScore)}`}>
            {analysis.overallScore}%
          </span>
        </div>
        <div className="relative">
          <Progress value={analysis.overallScore} className="h-3" />
          <div 
            className={`absolute top-0 left-0 h-3 rounded-full ${getScoreGradient(analysis.overallScore)} transition-all duration-500`}
            style={{ width: `${analysis.overallScore}%` }}
          />
        </div>
      </div>

      {/* Detailed Metrics */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center">
          <div className={`text-xl font-semibold ${getScoreColor(analysis.keywordMatch)}`}>
            {analysis.keywordMatch}%
          </div>
          <div className="text-muted-foreground text-sm">Keywords</div>
        </div>
        <div className="text-center">
          <div className={`text-xl font-semibold ${getScoreColor(analysis.experienceMatch)}`}>
            {analysis.experienceMatch}%
          </div>
          <div className="text-muted-foreground text-sm">Experience</div>
        </div>
        <div className="text-center">
          <div className={`text-xl font-semibold ${getScoreColor(analysis.skillsMatch)}`}>
            {analysis.skillsMatch}%
          </div>
          <div className="text-muted-foreground text-sm">Skills</div>
        </div>
      </div>

      {/* Strengths */}
      {analysis.strengths.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center space-x-2 mb-3">
            <CheckCircle className="w-4 h-4 text-green-400" />
            <h4 className="font-medium text-foreground">Key Strengths</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {analysis.strengths.map((strength, index) => (
              <Badge key={index} variant="secondary" className="bg-green-500/20 text-green-400 border-green-500/30">
                {strength}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Areas for Improvement */}
      {analysis.weaknesses.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center space-x-2 mb-3">
            <AlertCircle className="w-4 h-4 text-yellow-400" />
            <h4 className="font-medium text-foreground">Areas for Improvement</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {analysis.weaknesses.map((weakness, index) => (
              <Badge key={index} variant="secondary" className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">
                {weakness}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Missing Requirements */}
      {analysis.missing.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center space-x-2 mb-3">
            <XCircle className="w-4 h-4 text-red-400" />
            <h4 className="font-medium text-foreground">Missing Requirements</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {analysis.missing.map((item, index) => (
              <Badge key={index} variant="secondary" className="bg-red-500/20 text-red-400 border-red-500/30">
                {item}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Recommendation */}
      <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
        <h4 className="font-medium text-foreground mb-2">Recommendation</h4>
        <p className="text-muted-foreground text-sm leading-relaxed">
          {analysis.recommendation}
        </p>
      </div>
    </Card>
  );
};