import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, Filter, MapPin, Milk, Weight, Palette } from 'lucide-react';
import girImage from '@/assets/gir-cattle.png';
import sahiwalImage from '@/assets/Sahiwal-Cow_600x600.jpg';
import redSindhiImage from '@/assets/red_sindhi.jpeg';
import murrahImage from '@/assets/murrah.jpeg';
import niliRaviImage from '@/assets/nili-ravi-buffalo.jpg';
import jaffarabadiImage from '@/assets/jaffrabadi.jpeg';

interface Breed {
  id: string;
  name: string;
  species: 'cattle' | 'buffalo';
  region: string;
  image: string;
  milkYield: string;
  bodyWeight: string;
  coatColor: string;
  traits: string[];
  description: string;
}

const mockBreeds: Breed[] = [
  {
    id: '1',
    name: 'Gir',
    species: 'cattle',
    region: 'Gujarat, Rajasthan',
    image: girImage,
    milkYield: '12-15 L/day',
    bodyWeight: '385-400 kg',
    coatColor: 'White with red patches',
    traits: ['Heat resistant', 'High milk yield', 'Distinctive hump', 'Disease resistant'],
    description: 'One of the best indigenous milch breeds of India, known for high milk production and heat tolerance.'
  },
  {
    id: '2',
    name: 'Sahiwal',
    species: 'cattle',
    region: 'Punjab, Haryana',
    image: sahiwalImage,
    milkYield: '8-12 L/day',
    bodyWeight: '300-400 kg',
    coatColor: 'Reddish brown',
    traits: ['Drought resistant', 'Good milker', 'Calm temperament', 'Medium size'],
    description: 'Known for good milk production and adaptability to various climatic conditions.'
  },
  {
    id: '3',
    name: 'Red Sindhi',
    species: 'cattle',
    region: 'Sindh, Rajasthan',
    image: redSindhiImage,
    milkYield: '6-10 L/day',
    bodyWeight: '270-340 kg',
    coatColor: 'Red to dark red',
    traits: ['Heat tolerant', 'Hardy breed', 'Good mothering ability', 'Small to medium'],
    description: 'A hardy breed well-adapted to hot and dry climatic conditions with moderate milk yield.'
  },
  {
    id: '4',
    name: 'Murrah',
    species: 'buffalo',
    region: 'Haryana, Punjab',
    image: murrahImage,
    milkYield: '15-20 L/day',
    bodyWeight: '500-800 kg',
    coatColor: 'Jet black',
    traits: ['High milk yield', 'Rich milk fat', 'Large size', 'Curved horns'],
    description: 'The most productive buffalo breed in India, known for highest milk production.'
  },
  {
    id: '5',
    name: 'Nili-Ravi',
    species: 'buffalo',
    region: 'Punjab, Pakistan border',
    image: niliRaviImage,
    milkYield: '12-18 L/day',
    bodyWeight: '450-650 kg',
    coatColor: 'Black with white markings',
    traits: ['Good milk yield', 'Wall eyes', 'White markings', 'Medium to large'],
    description: 'Known for distinctive white markings and good milk production capacity.'
  },
  {
    id: '6',
    name: 'Jaffarabadi',
    species: 'buffalo',
    region: 'Gujarat',
    image: jaffarabadiImage,
    milkYield: '10-15 L/day',
    bodyWeight: '600-800 kg',
    coatColor: 'Black',
    traits: ['Heavy build', 'Large size', 'Curved horns', 'Draught purpose'],
    description: 'Heaviest of all buffalo breeds, primarily used for draught and milk production.'
  }
];

const Breeds = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecies, setSelectedSpecies] = useState<'all' | 'cattle' | 'buffalo'>('all');
  const [selectedRegion, setSelectedRegion] = useState<string>('all');

  const regions = Array.from(new Set(mockBreeds.map(breed => breed.region)));

  const filteredBreeds = mockBreeds.filter(breed => {
    const matchesSearch = breed.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         breed.region.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecies = selectedSpecies === 'all' || breed.species === selectedSpecies;
    const matchesRegion = selectedRegion === 'all' || breed.region.includes(selectedRegion);
    
    return matchesSearch && matchesSpecies && matchesRegion;
  });

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Indian Cattle &amp; Buffalo Breeds
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive information about indigenous livestock breeds of India
          </p>
        </div>

        {/* Filters */}
        <Card className="shadow-card mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Filter className="h-5 w-5" />
              <span>Search & Filter</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search breeds or regions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>

              {/* Species Filter */}
              <div className="flex space-x-2">
                <Button
                  variant={selectedSpecies === 'all' ? 'default' : 'outline'}
                  onClick={() => setSelectedSpecies('all')}
                  size="sm"
                >
                  All
                </Button>
                <Button
                  variant={selectedSpecies === 'cattle' ? 'default' : 'outline'}
                  onClick={() => setSelectedSpecies('cattle')}
                  size="sm"
                >
                  Cattle
                </Button>
                <Button
                  variant={selectedSpecies === 'buffalo' ? 'default' : 'outline'}
                  onClick={() => setSelectedSpecies('buffalo')}
                  size="sm"
                >
                  Buffalo
                </Button>
              </div>

              {/* Region Filter */}
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="px-3 py-2 border border-input rounded-md bg-background text-foreground"
              >
                <option value="all">All Regions</option>
                {regions.map(region => (
                  <option key={region} value={region.split(',')[0]}>{region.split(',')[0]}</option>
                ))}
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            Showing {filteredBreeds.length} breed{filteredBreeds.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Breeds Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBreeds.map((breed) => (
            <Card key={breed.id} className="shadow-card hover:shadow-government transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    {typeof breed.image === 'string' && breed.image.startsWith('/') ? (
                      <img 
                        src={breed.image} 
                        alt={breed.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                    ) : typeof breed.image === 'string' ? (
                      <span className="text-4xl">{breed.image}</span>
                    ) : (
                      <img 
                        src={breed.image} 
                        alt={breed.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                    )}
                    <div>
                      <CardTitle className="text-xl">{breed.name}</CardTitle>
                      <Badge variant={breed.species === 'cattle' ? 'default' : 'secondary'}>
                        {breed.species.charAt(0).toUpperCase() + breed.species.slice(1)}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <CardDescription className="text-base">
                  {breed.description}
                </CardDescription>

                {/* Key Stats */}
                <div className="grid grid-cols-2 gap-4 py-4 border-y border-border">
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1 text-primary mb-1">
                      <Milk className="h-4 w-4" />
                      <span className="text-sm font-medium">Milk Yield</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{breed.milkYield}</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1 text-primary mb-1">
                      <Weight className="h-4 w-4" />
                      <span className="text-sm font-medium">Weight</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{breed.bodyWeight}</p>
                  </div>
                </div>

                {/* Location & Color */}
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span className="text-sm">{breed.region}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <Palette className="h-4 w-4" />
                    <span className="text-sm">{breed.coatColor}</span>
                  </div>
                </div>

                {/* Traits */}
                <div>
                  <h4 className="font-medium text-foreground mb-2">Key Traits:</h4>
                  <div className="flex flex-wrap gap-1">
                    {breed.traits.map((trait, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {trait}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredBreeds.length === 0 && (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground mb-4">
              No breeds found matching your criteria
            </p>
            <Button 
              onClick={() => {
                setSearchTerm('');
                setSelectedSpecies('all');
                setSelectedRegion('all');
              }}
              variant="outline"
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Breeds;