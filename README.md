# PashuScan - AI-Powered Livestock Identification

This project consists of a React frontend and a Python FastAPI backend for cattle breed identification.

## Project Structure
```
├── pashu-pratiksha-main/   # Frontend React application
├── server.py               # FastAPI backend server
├── requirements.txt        # Python dependencies
├── best.pt                # PyTorch model file
```

## Setup Instructions

### 1. Install Python Dependencies
```bash
pip install -r requirements.txt
```

### 2. Start the Backend Server
```bash
python server.py
```
The backend server will run on http://localhost:8000

### 3. Install Frontend Dependencies
```bash
cd pashu-pratiksha-main
npm install
```

### 4. Start the Frontend Development Server
```bash
npm run dev
```
The frontend will be available at http://localhost:8081

## Usage
1. Open http://localhost:8081 in your browser
2. Upload an image of cattle
3. Click "Analyze Breed" to get predictions
4. The system will display the predicted breed, confidence score, and other details

## Features
- Real-time cattle breed identification
- Confidence scores for predictions
- QR code generation for results
- Fallback to mock data if API is unavailable