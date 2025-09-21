import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Upload, Brain, FileCheck, Users, Building, BookOpen, CheckCircle, AlertTriangle } from 'lucide-react';
import heroImage from '@/assets/hero-livestock.jpg';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Indian cattle and buffalo in rural farm setting" 
            className="w-full h-full object-cover object-center scale-105 transition-transform duration-1000 hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/85 via-primary/65 to-accent/75"></div>
          <div className="absolute inset-0 bg-black/25"></div>
          {/* Floating particles effect */}
          <div className="absolute inset-0">
            <div className="absolute top-20 left-10 w-2 h-2 bg-white/30 rounded-full floating-animation"></div>
            <div className="absolute top-40 right-20 w-3 h-3 bg-accent/40 rounded-full floating-animation" style={{animationDelay: '2s'}}></div>
            <div className="absolute bottom-32 left-1/4 w-1 h-1 bg-white/50 rounded-full floating-animation" style={{animationDelay: '4s'}}></div>
            <div className="absolute top-60 right-1/3 w-2 h-2 bg-primary/30 rounded-full floating-animation" style={{animationDelay: '1s'}}></div>
          </div>
        </div>
        
        <div className="relative container mx-auto px-4 text-center text-white z-10">
          <div className="max-w-5xl mx-auto">
            <div className="fade-in-up">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-8 leading-tight">
                AI-Powered<br />
                <span 
                  className="bg-gradient-to-r from-sky-300 via-blue-300 to-purple-300 bg-clip-text text-transparent" 
                  style={{
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundSize: '200% 200%',
                    animation: 'gradientShift 3s ease-in-out infinite',
                    filter: 'drop-shadow(1px 1px 2px rgba(0,0,0,0.5)) drop-shadow(-1px -1px 2px rgba(0,0,0,0.5)) drop-shadow(1px -1px 2px rgba(0,0,0,0.5)) drop-shadow(-1px 1px 2px rgba(0,0,0,0.5))'
                  }}
                >
                  Breed Recognition
                </span>
              </h1>
            </div>
            <div className="fade-in-up" style={{animationDelay: '0.2s'}}>
              <p className="text-xl md:text-2xl lg:text-3xl mb-12 max-w-4xl mx-auto opacity-95 font-sans font-light leading-relaxed">
                Revolutionary AI technology for accurate cattle and buffalo identification across India
              </p>
            </div>
            <div className="fade-in-up flex flex-col sm:flex-row gap-6 justify-center items-center" style={{animationDelay: '0.4s'}}>
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-4 h-auto font-semibold shadow-2xl hover:shadow-accent/25 transition-all duration-300 hover:scale-105 group">
                <Link to="/demo">
                  Try the Demo <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-white/20 backdrop-blur-sm border-white/40 text-white hover:bg-white/30 text-lg px-8 py-4 h-auto font-semibold shadow-2xl transition-all duration-300 hover:scale-105 group">
                <Link to="/breeds">
                  Explore Breeds
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Solution */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
              Solving Livestock Identification Challenges
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-sans leading-relaxed">
              Addressing misidentification issues in the Bharat Pashu Aadhaar (BPA) system
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Problem Card */}
            <Card className="border-destructive/20 shadow-card card-hover group">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-destructive/10 rounded-lg group-hover:bg-destructive/20 transition-colors duration-200">
                    <AlertTriangle className="h-6 w-6 text-destructive" />
                  </div>
                  <CardTitle className="text-destructive font-heading text-xl">Current Problem</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start space-x-3 group-hover:translate-x-1 transition-transform duration-200">
                  <div className="w-2 h-2 bg-destructive rounded-full mt-2 group-hover:scale-125 transition-transform duration-200"></div>
                  <p className="text-muted-foreground">Wrong breed data in BPA system</p>
                </div>
                <div className="flex items-start space-x-3 group-hover:translate-x-1 transition-transform duration-200" style={{transitionDelay: '0.1s'}}>
                  <div className="w-2 h-2 bg-destructive rounded-full mt-2 group-hover:scale-125 transition-transform duration-200"></div>
                  <p className="text-muted-foreground">Incorrect subsidies and benefits</p>
                </div>
                <div className="flex items-start space-x-3 group-hover:translate-x-1 transition-transform duration-200" style={{transitionDelay: '0.2s'}}>
                  <div className="w-2 h-2 bg-destructive rounded-full mt-2 group-hover:scale-125 transition-transform duration-200"></div>
                  <p className="text-muted-foreground">Poor livestock management decisions</p>
                </div>
              </CardContent>
            </Card>

            {/* Solution Card */}
            <Card className="border-success/20 shadow-card card-hover group">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-success/10 rounded-lg group-hover:bg-success/20 transition-colors duration-200">
                    <CheckCircle className="h-6 w-6 text-success" />
                  </div>
                  <CardTitle className="text-success font-heading text-xl">AI Solution</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start space-x-3 group-hover:translate-x-1 transition-transform duration-200">
                  <div className="w-2 h-2 bg-success rounded-full mt-2 group-hover:scale-125 transition-transform duration-200"></div>
                  <p className="text-muted-foreground">AI model with high accuracy</p>
                </div>
                <div className="flex items-start space-x-3 group-hover:translate-x-1 transition-transform duration-200" style={{transitionDelay: '0.1s'}}>
                  <div className="w-2 h-2 bg-success rounded-full mt-2 group-hover:scale-125 transition-transform duration-200"></div>
                  <p className="text-muted-foreground">Top-3 breed predictions with confidence</p>
                </div>
                <div className="flex items-start space-x-3 group-hover:translate-x-1 transition-transform duration-200" style={{transitionDelay: '0.2s'}}>
                  <div className="w-2 h-2 bg-success rounded-full mt-2 group-hover:scale-125 transition-transform duration-200"></div>
                  <p className="text-muted-foreground">Seamless BPA system integration</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Demo Preview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
              How It Works
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground font-sans leading-relaxed">
              Simple 3-step process to identify livestock breeds
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              {/* Step 1 */}
              <div className="text-center">
                <div className="w-16 h-16 gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                  <Upload className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-foreground mb-3">Upload Image</h3>
                <p className="text-muted-foreground font-sans leading-relaxed">
                  Upload a clear photo of your cattle or buffalo
                </p>
              </div>

              {/* Step 2 */}
              <div className="text-center">
                <div className="w-16 h-16 gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Brain className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-foreground mb-3">AI Analysis</h3>
                <p className="text-muted-foreground font-sans leading-relaxed">
                  Our AI model analyzes the image and predicts breeds
                </p>
              </div>

              {/* Step 3 */}
              <div className="text-center">
                <div className="w-16 h-16 gradient-success rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileCheck className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-foreground mb-3">Get Results</h3>
                <p className="text-muted-foreground font-sans leading-relaxed">
                  Receive breed predictions with detailed information
                </p>
              </div>
            </div>

            <div className="text-center mt-12">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                <Link to="/demo">
                  Try Demo Now <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Highlights */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
              Impact Across Stakeholders
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* For Farmers */}
            <Card className="shadow-card card-hover group border-success/20">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-success/10 rounded-xl group-hover:bg-success/20 transition-colors duration-200">
                    <Users className="h-6 w-6 text-success" />
                  </div>
                  <CardTitle className="font-heading text-xl">For Farmers</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed group-hover:text-foreground transition-colors duration-200">
                  Accurate breed identification ensures farmers receive correct subsidies, 
                  better breeding decisions, and improved livestock management practices.
                </CardDescription>
              </CardContent>
            </Card>

            {/* For Government (BPA) */}
            <Card className="shadow-card card-hover group border-primary/20">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors duration-200">
                    <Building className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="font-heading text-xl">For Government (BPA)</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed group-hover:text-foreground transition-colors duration-200">
                  Reliable data for policy making, efficient subsidy distribution, 
                  and better livestock population tracking across India.
                </CardDescription>
              </CardContent>
            </Card>

            {/* For Researchers */}
            <Card className="shadow-card card-hover group border-accent/20">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-accent/10 rounded-xl group-hover:bg-accent/20 transition-colors duration-200">
                    <BookOpen className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle className="font-heading text-xl">For Researchers</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed group-hover:text-foreground transition-colors duration-200">
                  Accurate breed data enables better research on genetic diversity, 
                  breeding programs, and livestock improvement initiatives.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;