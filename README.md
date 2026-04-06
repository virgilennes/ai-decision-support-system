# AI Decision Support System Demo

A demonstration solution for Command and Control decision-making using AWS Bedrock and SageMaker to analyze regional operational data and suggest command options for joint operations across Central and South Asia.
This is for DEMO purposes only. Check the recorded demo.

## Architecture

- **Frontend**: React with interactive map visualization
- **Backend**: Flask API simulating AWS Bedrock (LLM) and SageMaker (ML predictions)
- **Features**: Real-time operational data analysis, AI-powered decision recommendations, multi-nation coordination

## Quick Start

1. Install dependencies:
   ```bash
   pip install -r requirements.txt
   cd frontend && npm install
   ```

2. Start backend:
   ```bash
   python backend/app.py
   ```

3. Start frontend (in another terminal):
   ```bash
   cd frontend && npm start
   ```

4. Open http://localhost:3000

## Demo Features

- Interactive regional map with operational zones
- Real-time threat assessment using simulated SageMaker models
- AI-generated command recommendations via simulated Bedrock
- Multi-nation coordination dashboard
- Mission planning interface
