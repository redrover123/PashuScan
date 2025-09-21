import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Upload, Image as ImageIcon, Brain, QrCode, MapPin, Clock, ThumbsUp, ThumbsDown } from 'lucide-react';
import QRCode from 'qrcode';
import girImage from '@/assets/gir-cattle.png';
import sahiwalImage from '@/assets/Sahiwal-Cow_600x600.jpg';
import redSindhiImage from '@/assets/red_sindhi.jpeg';
import murrahImage from '@/assets/murrah.jpeg';
import jaffrabadiImage from '@/assets/jaffrabadi.jpeg';
import niliRaviImage from '@/assets/nili-ravi-buffalo.jpg';
import { modelService } from '@/services/modelService';

interface Prediction {
  breed: string;
  confidence: number;
  region: string;
  image: string;
  traits: string[];
}

const Demo = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Image mapping for breeds
  const getBreedImage = (breed: string) => {
    switch (breed) {
      case 'Gir': return girImage;
      case 'Sahiwal': return sahiwalImage;
      case 'Red Sindhi': return redSindhiImage;
      case 'Murrah': return murrahImage;
      case 'Jaffrabadi': return jaffrabadiImage;
      case 'Nili-Ravi': return niliRaviImage;
      default: return girImage;
    }
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setImageUrl(url);
      setPredictions([]);
      setQrCodeUrl('');
      setFeedback(null);
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragOver(false);
    
    const files = event.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      if (file.type.startsWith('image/')) {
        setSelectedFile(file);
        const url = URL.createObjectURL(file);
        setImageUrl(url);
        setPredictions([]);
        setQrCodeUrl('');
        setFeedback(null);
      }
    }
  };

  const simulateAnalysis = async () => {
    if (!selectedFile) return;

    setIsAnalyzing(true);
    setProgress(0);

    try {
      // Start progress animation
      const progressInterval = setInterval(() => {
        setProgress(prev => (prev < 90 ? prev + 10 : prev));
      }, 200);

      // Use the AI model for prediction
      const modelPredictions = await modelService.predict(selectedFile);
      setProgress(100);

      // Map the predictions to match our interface
      const mappedPredictions = modelPredictions.map(pred => ({
        breed: pred.breed,
        confidence: pred.confidence,
        region: pred.region,
        image: getBreedImage(pred.breed),
        traits: pred.traits
      }));

      setPredictions(mappedPredictions);

      // Generate QR Code
      const qrData = JSON.stringify({
        timestamp: new Date().toISOString(),
        location: 'AI Analysis',
        topPrediction: mappedPredictions[0],
        modelVersion: 'best_breed_model.keras'
      });
      
      const qrUrl = await QRCode.toDataURL(qrData);
      setQrCodeUrl(qrUrl);

      clearInterval(progressInterval);
    } catch (error) {
      console.error('Error analyzing image:', error);
      // Fallback to mock data if model fails
      const fallbackPredictions = [
        {
          breed: 'Gir',
          confidence: 92.5,
          region: 'Gujarat, Rajasthan',
          image: getBreedImage('Gir'),
          traits: ['High milk yield (12-15L/day)', 'Heat resistant', 'Distinctive hump', 'White/red coat']
        },
        {
          breed: 'Sahiwal',
          confidence: 78.3,
          region: 'Punjab, Haryana',
          image: getBreedImage('Sahiwal'),
          traits: ['Good milk production (8-12L/day)', 'Drought resistant', 'Red/brown color', 'Medium size']
        },
        {
          breed: 'Red Sindhi',
          confidence: 65.1,
          region: 'Sindh, Rajasthan',
          image: getBreedImage('Red Sindhi'),
          traits: ['Moderate milk yield (6-10L/day)', 'Heat tolerant', 'Red coat color', 'Small to medium size']
        }
      ];
      setPredictions(fallbackPredictions);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFeedback = (type: 'correct' | 'incorrect') => {
    setFeedback(type);
    // In real app, send feedback to backend
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-heading font-bold text-foreground mb-4">
            AI Breed Recognition Demo
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-sans">
            Upload an image of cattle or buffalo to get instant breed predictions using our trained AI model
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Upload Section */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Upload className="h-5 w-5" />
                  <span>Upload Image</span>
                </CardTitle>
                <CardDescription>
                  Drag and drop or click to select a clear image of cattle or buffalo for analysis
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                
                <div 
                  className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-all duration-300 ${
                    isDragOver 
                      ? 'border-primary bg-primary/5 scale-105' 
                      : imageUrl 
                        ? 'border-primary/50 hover:border-primary/70' 
                        : 'border-muted-foreground/25 hover:border-primary/50'
                  }`}
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                >
                  {imageUrl ? (
                    <div className="space-y-4">
                      <img 
                        src={imageUrl} 
                        alt="Selected animal" 
                        className="max-h-80 mx-auto rounded-lg shadow-card"
                      />
                      <p className="text-sm text-muted-foreground">
                        Click to select a different image or drag & drop another file
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      <div className={`mx-auto w-20 h-20 rounded-full flex items-center justify-center transition-colors duration-300 ${
                        isDragOver ? 'bg-primary/10' : 'bg-muted/50'
                      }`}>
                        <ImageIcon className={`h-10 w-10 transition-colors duration-300 ${
                          isDragOver ? 'text-primary' : 'text-muted-foreground'
                        }`} />
                      </div>
                      <div>
                        <p className="text-xl font-medium mb-2">
                          {isDragOver ? 'Drop your image here' : 'Drag & drop your image here'}
                        </p>
                        <p className="text-sm text-muted-foreground mb-4">
                          or click to browse files
                        </p>
                        <p className="text-xs text-muted-foreground">
                          JPG, PNG, or WEBP (max 10MB)
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <Button 
                  onClick={simulateAnalysis}
                  disabled={!selectedFile || isAnalyzing}
                  className="w-full"
                  size="lg"
                >
                  {isAnalyzing ? (
                    <>
                      <Brain className="mr-2 h-5 w-5 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Brain className="mr-2 h-5 w-5" />
                      Analyze Breed
                    </>
                  )}
                </Button>

                {isAnalyzing && (
                  <div className="space-y-2">
                    <Progress value={progress} className="w-full" />
                    <p className="text-sm text-center text-muted-foreground">
                      AI is analyzing the image... {progress}%
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Results Section */}
            <div className="space-y-6">
              {predictions.length > 0 && (
                <>
                  {/* Top Prediction Details */}
                  <Card className="shadow-card border-success/20">
                    <CardHeader>
                      <CardTitle className="text-success">Top Prediction</CardTitle>
                      <CardDescription>Most likely breed based on AI analysis</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between space-x-4">
                        <div className="flex items-center space-x-4">
                          <img 
                            src={predictions[0].image} 
                            alt={predictions[0].breed}
                            className="w-24 h-24 object-cover rounded-lg shadow-card"
                          />
                          <h3 className="text-2xl font-bold text-foreground">
                            {predictions[0].breed}
                          </h3>
                        </div>
                        <Badge variant="secondary" className="text-lg px-3 py-1">
                          {predictions[0].confidence}% confident
                        </Badge>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex items-center space-x-2 text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          <span>{predictions[0].region}</span>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold text-foreground mb-2">Key Traits:</h4>
                          <div className="grid gap-2">
                            {predictions[0].traits.map((trait, index) => (
                              <div key={index} className="flex items-start space-x-2">
                                <div className="w-2 h-2 bg-success rounded-full mt-2"></div>
                                <span className="text-sm text-muted-foreground">{trait}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* All Predictions */}
                  <Card className="shadow-card">
                    <CardHeader>
                      <CardTitle>All Predictions</CardTitle>
                      <CardDescription>Top 3 breed possibilities with confidence scores</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {predictions.map((prediction, index) => (
                          <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                            <div className="flex items-center space-x-3">
                              <img 
                                src={prediction.image} 
                                alt={prediction.breed}
                                className="w-16 h-16 object-cover rounded-lg"
                              />
                              <div>
                                <p className="font-medium text-foreground">{prediction.breed}</p>
                                <p className="text-sm text-muted-foreground">{prediction.region}</p>
                              </div>
                            </div>
                            <Badge variant={index === 0 ? "default" : "secondary"}>
                              {prediction.confidence}%
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* QR Code & Metadata */}
                  <Card className="shadow-card">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <QrCode className="h-5 w-5" />
                        <span>Result Record</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
                        {qrCodeUrl && (
                          <div className="text-center">
                            <img src={qrCodeUrl} alt="QR Code" className="w-32 h-32 mx-auto" />
                            <p className="text-xs text-muted-foreground mt-2">Scan for details</p>
                          </div>
                        )}
                        
                        <div className="flex-1 space-y-2 text-sm">
                          <div className="flex items-center space-x-2 text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            <span>{new Date().toLocaleString()}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-muted-foreground">
                            <MapPin className="h-4 w-4" />
                            <span>Demo Location (Simulated)</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Feedback */}
                  <Card className="shadow-card">
                    <CardHeader>
                      <CardTitle>Feedback</CardTitle>
                      <CardDescription>Help us improve our AI model</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex space-x-4">
                        <Button
                          variant={feedback === 'correct' ? 'default' : 'outline'}
                          onClick={() => handleFeedback('correct')}
                          className="flex-1"
                        >
                          <ThumbsUp className="mr-2 h-4 w-4" />
                          Correct
                        </Button>
                        <Button
                          variant={feedback === 'incorrect' ? 'destructive' : 'outline'}
                          onClick={() => handleFeedback('incorrect')}
                          className="flex-1"
                        >
                          <ThumbsDown className="mr-2 h-4 w-4" />
                          Incorrect
                        </Button>
                      </div>
                      {feedback && (
                        <p className="text-sm text-center text-muted-foreground mt-3">
                          Thank you for your feedback! This helps improve our AI model.
                        </p>
                      )}
                    </CardContent>
                  </Card>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Demo;