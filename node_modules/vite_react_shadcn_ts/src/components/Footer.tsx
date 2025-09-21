import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail } from 'lucide-react';
import pashuScanLogo from '@/assets/pashu-scan-logo.png';
import typeCLogo from '@/assets/type-c-logo.png';
import Shuffle from './Shuffle';

const Footer = () => {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <img src={pashuScanLogo} alt="PashuScan Logo" className="w-8 h-8 object-contain" />
              <span className="font-bold text-foreground">PashuScan</span>
            </div>
            <p className="text-sm text-muted-foreground">
              AI-powered cattle and buffalo breed identification for accurate livestock management in India.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <div className="space-y-2">
              <Link to="/demo" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                Try Demo
              </Link>
              <Link to="/breeds" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                Breed Information
              </Link>
              <Link to="/about" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                About Project
              </Link>
            </div>
          </div>

          {/* Team */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">
              <Shuffle 
                text="Team Type-C"
                shuffleDirection="right"
                duration={0.35}
                animationMode="evenodd"
                shuffleTimes={1}
                ease="power3.out"
                stagger={0.03}
                threshold={0.1}
                triggerOnce={true}
                triggerOnHover={true}
                respectReducedMotion={true}
              />
            </h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div>AI/ML Engineer</div>
              <div>Backend Developer</div>
              <div>Frontend Developer</div>
              <div>Content Lead</div>
              <div>Presentation Lead</div>
            </div>
            <div className="mt-4">
              <img src={typeCLogo} alt="Type-C Team Logo" className="w-32 h-16 object-contain hover:scale-110 transition-transform duration-300" />
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Connect</h3>
            <div className="flex space-x-3">
              <a href="#" className="p-2 bg-background rounded-lg hover:bg-muted transition-colors">
                <Github className="h-4 w-4 text-muted-foreground" />
              </a>
              <a href="#" className="p-2 bg-background rounded-lg hover:bg-muted transition-colors">
                <Linkedin className="h-4 w-4 text-muted-foreground" />
              </a>
              <a href="mailto:contact@pashuscan.gov.in" className="p-2 bg-background rounded-lg hover:bg-muted transition-colors">
                <Mail className="h-4 w-4 text-muted-foreground" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-muted-foreground">
              © 2024 PashuScan by Team Type-C. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;