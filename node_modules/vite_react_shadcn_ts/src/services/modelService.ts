import * as tf from '@tensorflow/tfjs';

class ModelService {
  private model: tf.LayersModel | null = null;
  private isLoaded = false;

  // Breed mapping based on model output indices
  private breedLabels = [
    'Gir', 'Sahiwal', 'Red Sindhi', 'Murrah', 'Jaffrabadi', 'Nili-Ravi'
  ];

  // Region mapping for each breed
  private breedRegions = {
    'Gir': 'Gujarat, Rajasthan',
    'Sahiwal': 'Punjab, Haryana',
    'Red Sindhi': 'Sindh, Rajasthan',
    'Murrah': 'Haryana, Punjab',
    'Jaffrabadi': 'Gujarat',
    'Nili-Ravi': 'Punjab, Haryana'
  };

  // Traits for each breed
  private breedTraits = {
    'Gir': ['High milk yield (12-15L/day)', 'Heat resistant', 'Distinctive hump', 'White/red coat'],
    'Sahiwal': ['Good milk production (8-12L/day)', 'Drought resistant', 'Red/brown color', 'Medium size'],
    'Red Sindhi': ['Moderate milk yield (6-10L/day)', 'Heat tolerant', 'Red coat color', 'Small to medium size'],
    'Murrah': ['High milk yield (8-12L/day)', 'Black color', 'Short horns', 'Heavy body'],
    'Jaffrabadi': ['High milk yield (10-14L/day)', 'Large size', 'Black color', 'Long horns'],
    'Nili-Ravi': ['High milk yield (8-12L/day)', 'Black color', 'White markings', 'Medium size']
  };

  async loadModel() {
    if (this.isLoaded) return;

    try {
      // Load the Keras model
      this.model = await tf.loadLayersModel('/best_breed_model.keras');
      this.isLoaded = true;
      console.log('Model loaded successfully');
    } catch (error) {
      console.error('Error loading model:', error);
      throw new Error('Failed to load AI model');
    }
  }

  async predict(imageFile: File): Promise<Array<{breed: string, confidence: number, region: string, traits: string[]}>> {
    if (!this.model) {
      await this.loadModel();
    }

    if (!this.model) {
      throw new Error('Model not loaded');
    }

    try {
      // Preprocess the image
      const imageTensor = await this.preprocessImage(imageFile);
      
      // Make prediction
      const predictions = this.model.predict(imageTensor) as tf.Tensor;
      const predictionArray = await predictions.array() as number[][];
      
      // Clean up tensors
      imageTensor.dispose();
      predictions.dispose();

      // Process predictions
      const results = predictionArray[0]
        .map((confidence, index) => ({
          breed: this.breedLabels[index],
          confidence: Math.round(confidence * 100 * 100) / 100, // Convert to percentage
          region: this.breedRegions[this.breedLabels[index] as keyof typeof this.breedRegions],
          traits: this.breedTraits[this.breedLabels[index] as keyof typeof this.breedTraits]
        }))
        .sort((a, b) => b.confidence - a.confidence) // Sort by confidence
        .slice(0, 3); // Top 3 predictions

      return results;
    } catch (error) {
      console.error('Error making prediction:', error);
      throw new Error('Failed to analyze image');
    }
  }

  private async preprocessImage(file: File): Promise<tf.Tensor4D> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        try {
          // Create canvas to resize image
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          
          // Set canvas size to 224x224 (common input size for models)
          canvas.width = 224;
          canvas.height = 224;
          
          if (!ctx) {
            reject(new Error('Could not get canvas context'));
            return;
          }
          
          // Draw and resize image
          ctx.drawImage(img, 0, 0, 224, 224);
          
          // Get image data
          const imageData = ctx.getImageData(0, 0, 224, 224);
          const { data } = imageData;
          
          // Convert to tensor and normalize
          const tensor = tf.browser.fromPixels(imageData)
            .resizeBilinear([224, 224])
            .expandDims(0)
            .div(255.0); // Normalize to 0-1
          
          resolve(tensor as tf.Tensor4D);
        } catch (error) {
          reject(error);
        }
      };
      
      img.onerror = () => reject(new Error('Could not load image'));
      img.src = URL.createObjectURL(file);
    });
  }
}

export const modelService = new ModelService();
