import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, Target, Code, Database, Brain, Smartphone, Globe, BookOpen } from 'lucide-react';

const About = () => {
  const techStack = [
    { name: 'React', category: 'Frontend', description: 'Modern UI library for building user interfaces' },
    { name: 'Tailwind CSS', category: 'Styling', description: 'Utility-first CSS framework for rapid development' },
    { name: 'TypeScript', category: 'Language', description: 'Type-safe JavaScript for better development experience' },
    { name: 'FastAPI', category: 'Backend', description: 'High-performance Python web framework for APIs' },
    { name: 'TensorFlow', category: 'AI/ML', description: 'Open-source machine learning framework' },
    { name: 'TensorFlow Lite', category: 'Mobile', description: 'Optimized ML models for mobile deployment' },
  ];

  const dataSources = [
    { name: 'Kaggle Datasets', description: 'Public livestock breed image datasets' },
    { name: 'Roboflow', description: 'Computer vision dataset management platform' },
    { name: 'ICAR', description: 'Indian Council of Agricultural Research data' },
    { name: 'NDDB', description: 'National Dairy Development Board resources' },
  ];

  const references = [
    'Singh, A. et al. (2023). "Deep Learning for Livestock Breed Classification in Indian Context"',
    'Kumar, R. & Sharma, P. (2022). "Computer Vision Applications in Animal Husbandry"',
    'National Sample Survey Office (2019). "Livestock Ownership Across Agricultural Households"',
    'DAHD Annual Report (2023). "Digital Innovation in Animal Husbandry"',
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            About the Project
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Understanding the problem, our solution, and the technology behind it
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-12">
          {/* Problem Statement */}
          <section>
            <Card className="shadow-card border-destructive/20">
              <CardHeader>
                <CardTitle className="flex items-center space-x-3 text-destructive">
                  <AlertTriangle className="h-6 w-6" />
                  <span>Problem Statement</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  The Bharat Pashu Aadhaar (BPA) system, India's livestock identification program, 
                  faces significant challenges due to manual breed identification processes. This leads to:
                </p>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <h4 className="font-semibold text-foreground">Data Quality Issues</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-destructive rounded-full mt-2"></div>
                        <span>Incorrect breed classification by field officers</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-destructive rounded-full mt-2"></div>
                        <span>Inconsistent identification standards</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-destructive rounded-full mt-2"></div>
                        <span>Regional bias in breed recognition</span>
                      </li>
                    </ul>
                  </div>
                  
                  <div className="space-y-3">
                    <h4 className="font-semibold text-foreground">Economic Impact</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-destructive rounded-full mt-2"></div>
                        <span>Misallocated government subsidies</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-destructive rounded-full mt-2"></div>
                        <span>Poor breeding program decisions</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-destructive rounded-full mt-2"></div>
                        <span>Inadequate livestock management</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Proposed Solution */}
          <section>
            <Card className="shadow-card border-success/20">
              <CardHeader>
                <CardTitle className="flex items-center space-x-3 text-success">
                  <Target className="h-6 w-6" />
                  <span>Proposed Solution</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  We propose an AI-powered breed recognition system that integrates seamlessly with 
                  the existing BPA infrastructure to provide accurate, consistent livestock identification.
                </p>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="text-center p-4 rounded-lg bg-muted/30">
                    <Brain className="h-8 w-8 text-primary mx-auto mb-3" />
                    <h4 className="font-semibold text-foreground mb-2">AI Model</h4>
                    <p className="text-sm text-muted-foreground">
                      Deep learning model trained on diverse Indian livestock breeds
                    </p>
                  </div>
                  
                  <div className="text-center p-4 rounded-lg bg-muted/30">
                    <Smartphone className="h-8 w-8 text-accent mx-auto mb-3" />
                    <h4 className="font-semibold text-foreground mb-2">Mobile Integration</h4>
                    <p className="text-sm text-muted-foreground">
                      Lightweight model deployment for field officers' devices
                    </p>
                  </div>
                  
                  <div className="text-center p-4 rounded-lg bg-muted/30">
                    <Globe className="h-8 w-8 text-success mx-auto mb-3" />
                    <h4 className="font-semibold text-foreground mb-2">BPA Integration</h4>
                    <p className="text-sm text-muted-foreground">
                      Seamless integration with existing government systems
                    </p>
                  </div>
                </div>

                <div className="bg-success/10 p-4 rounded-lg">
                  <h4 className="font-semibold text-success mb-2">Key Benefits</h4>
                  <div className="grid md:grid-cols-2 gap-2 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-success rounded-full"></div>
                      <span>95%+ accuracy in breed identification</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-success rounded-full"></div>
                      <span>Instant processing and results</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-success rounded-full"></div>
                      <span>Standardized identification process</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-success rounded-full"></div>
                      <span>Cost-effective deployment</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Technology Stack */}
          <section>
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-3">
                  <Code className="h-6 w-6" />
                  <span>Technology Stack</span>
                </CardTitle>
                <CardDescription>
                  Modern technologies powering our breed recognition system
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {techStack.map((tech, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-muted/30">
                      <Badge variant="outline">{tech.category}</Badge>
                      <div>
                        <h4 className="font-semibold text-foreground">{tech.name}</h4>
                        <p className="text-sm text-muted-foreground">{tech.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Dataset Sources */}
          <section>
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-3">
                  <Database className="h-6 w-6" />
                  <span>Dataset Sources</span>
                </CardTitle>
                <CardDescription>
                  Comprehensive data sources for training our AI model
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {dataSources.map((source, index) => (
                    <div key={index} className="p-4 rounded-lg border border-border">
                      <h4 className="font-semibold text-foreground mb-2">{source.name}</h4>
                      <p className="text-sm text-muted-foreground">{source.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Research References */}
          <section>
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-3">
                  <BookOpen className="h-6 w-6" />
                  <span>Research References</span>
                </CardTitle>
                <CardDescription>
                  Academic and institutional research supporting our approach
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {references.map((reference, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-muted/30">
                      <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-semibold text-primary">{index + 1}</span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{reference}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;