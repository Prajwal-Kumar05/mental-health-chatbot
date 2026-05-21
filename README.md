# 🚦 Smart Traffic AI — Bengaluru

<div align="center">

<img src="https://img.shields.io/badge/Framework-Streamlit-FF4B4B?style=for-the-badge&logo=streamlit&logoColor=white"/>
<img src="https://img.shields.io/badge/AI-PyTorch%20%7C%20GAT%20%2B%20LSTM-EE4C2C?style=for-the-badge&logo=pytorch&logoColor=white"/>
<img src="https://img.shields.io/badge/Vision-YOLOv8-00CFFF?style=for-the-badge&logo=yolo&logoColor=white"/>
<img src="https://img.shields.io/badge/RL-Q--Learning-A259FF?style=for-the-badge&logo=OpenAI&logoColor=white"/>
<img src="https://img.shields.io/badge/Flood%20Model-LSTM%20%7C%20PyTorch-F55036?style=for-the-badge&logo=pytorch&logoColor=white"/>
<img src="https://img.shields.io/badge/Routing-Dijkstra%20%7C%20Flood--Aware-00b4d8?style=for-the-badge&logo=googlemaps&logoColor=white"/>
<img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge"/>

<br/><br/>

</div>

An AI-powered smart traffic management system built for Bengaluru's road network. Combines deep learning, reinforcement learning, computer vision, and flood risk prediction into a single real-time dashboard.

---

## Features

### 🗺️ Live Map
Real-time congestion visualization across 15 key junctions in Bengaluru. Color-coded markers show free-flow to severe congestion with live speed and density data.

### 📈 Congestion Prediction
Forecasts congestion levels 30 minutes ahead for any selected junction using a **Graph Attention Network (GAT) + LSTM fusion model**. Includes a city-wide heatmap for all nodes simultaneously.

### 🚦 Signal Optimization
Adaptive traffic signal timing using a **Q-Learning reinforcement learning** agent. Reduces vehicle wait times dynamically based on real-time congestion on each road axis.

### 🚑 Emergency Green Corridor
Computes the fastest route for emergency vehicles (ambulance, fire truck, police) to any hospital. Pre-clears traffic signals 90 seconds before arrival at each junction to minimize response time.

### 📷 YOLO Vehicle Detection
Upload any traffic camera image to detect and count vehicles in real time using **YOLOv8**. Identifies cars, buses, trucks, motorcycles, and emergency vehicles — then recommends the optimal signal timing based on detected density. Falls back to demo mode if model weights are absent.

### 🌊 Flood Risk System
Enter rain intensity and the **LSTM flood model** predicts waterlogging risk at every junction using elevation data and historical flood incident records. Flooded roads are automatically excluded from routing, and the **nearest safe route** is calculated and drawn directly on the map — no extra screens.

---

## Tech Stack

| Layer | Tools |
|---|---|
| Frontend | Streamlit, Plotly |
| Deep Learning | PyTorch — GAT, LSTM, Fusion Net |
| Reinforcement Learning | Q-Learning (custom) |
| Computer Vision | YOLOv8 (Ultralytics), OpenCV |
| Flood Prediction | LSTM trained on synthetic monsoon sequences |
| Routing | Dijkstra (flood-aware + congestion-weighted) |

---

## Getting Started

```bash
git clone https://github.com/your-username/smart-traffic-ai
cd smart-traffic-ai
pip install -r requirements.txt
streamlit run app.py
```

**Optional — enable live YOLO detection:**  
Download [`yolov8n.pt`](https://github.com/ultralytics/assets/releases/download/v0.0.0/yolov8n.pt) and place it inside a `models/` folder. Without it, the app runs in demo mode automatically.

---

## Project Structure

```
├── app.py               # Main Streamlit app
├── simulator.py         # Road network & traffic data generator
├── models.py            # GAT, LSTM, Fusion, RL models
├── features.py          # Emergency Green Corridor logic
├── flood_predictor.py   # LSTM flood model + safe route finder
├── yolo_detector.py     # YOLOv8 vehicle detector
├── requirements.txt
└── models/
    └── yolov8n.pt       # Place here for live detection (optional)
```

---

## Screenshots

> Add screenshots of the Live Map, Flood Risk dashboard, and YOLO detection tab here.

---

## License

MIT License — free to use, modify, and distribute.
