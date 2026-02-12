# AI Physics Engine 🚀

![Banner](https://img.shields.io/badge/Physics-AI--Driven-blueviolet?style=for-the-badge)
![Tech Stack](https://img.shields.io/badge/Stack-Full--Stack-green?style=for-the-badge)

An advanced, full-stack AI platform designed to solve, simulate, and visualize complex physics and engineering problems in real-time. Whether it's projectile motion, Newton's laws, or energy analysis, the AI Physics Engine provides deep conceptual insights coupled with high-fidelity 3D visualizations.

---

## 📽️ MVP Demo Video

> https://drive.google.com/drive/folders/1drXUmm7aXkuagIh_pgVJB2fYOdvEK7_k?usp=sharing

## 📷 MVP Screenshots

| Trajectory Analysis | Force & Dynamics | Energy Distribution |
| :---: | :---: | :---: |
| ![Trajectory](https://placehold.co/400x250/0f172a/6366f1?text=Projectile+Simulation) | ![Force](https://placehold.co/400x250/0f172a/22d3ee?text=Newton's+Laws) | ![Energy](https://placehold.co/400x250/0f172a/a855f7?text=Energy+Bar+Sim) |

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Visuals**: [Three.js](https://threejs.org/) via [React Three Fiber](https://r3f.docs.pmnd.rs/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **State/API**: [Axios](https://axios-http.com/) for backend communication.

### Backend
- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js](https://expressjs.com/)
- **Architecture**: Domain-specific solvers (Kinematics, Dynamics, Energy).

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16.x or higher)
- npm or yarn

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/ai-physics-engine.git
cd ai-physics-engine
```

### 2. Setup Backend
```bash
cd backend
npm install
npm start
```
*The server will run on `http://localhost:5000`*

### 3. Setup Frontend
```bash
cd ../frontend
npm install
npm run dev
```
*The application will be available at `http://localhost:5173`*

---

## 🧠 Key Features

- **Natural Language Solving**: Type a problem in plain English (e.g., "A ball launched at 40m/s at 30 degrees") and get a full solution.
- **Dynamic 3D Visualizations**: Real-time 3D environments using `@react-three/fiber` for immersive learning.
- **Trajectory Graphing**: Professional-grade graphs synchronized with simulations.
- **Step-by-Step Reasoning**: Full mathematical derivation of every solution.
- **Interactive Controls**: Adjust mass, gravity, and velocity on the fly with real-time visual feedback.

---

## 📦 Dependencies

### Backend
- `express`: Core server framework.
- `cors`: Handling cross-origin requests.
- `openai`: Integrated for future intelligent problem parsing.

### Frontend
- `three`: 3D Engine.
- `@react-three/fiber`: React reconciler for Three.js.
- `axios`: API client.
- `lucide-react`: For sleek UI icons.

---

## ⚠️ Important Instructions

1. **Backend Connectivity**: Ensure the backend is running before attempting to "Solve & Simulate" in the UI.
2. **Force Port**: If port 5173 is occupied, Vite may try 5174. Check your terminal output during startup.
3. **Browser Support**: For the best 3D performance, use a WebGL-compatible browser (Chrome, Firefox, or Safari).

---

## 🤝 Contributing
Contributions are welcome! Please open an issue or submit a pull request for any improvements.

---

## 📄 License
This project is licensed under the MIT License.
