import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import DocumentationPage from './pages/DocumentationPage';
import GuidePage from './pages/GuidePage';
import InstallPage from './pages/InstallPage';
import CustomFunctionsPage from './pages/CustomFunctionsPage';
import FaceRecognitionPage from './pages/FaceRecognitionPage';
import DeviceAPIsPage from './pages/DeviceAPIsPage';
import APIReferencePage from './pages/APIReferencePage';
import './index.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/docs" element={<GuidePage />} />
        <Route path="/docs/install" element={<InstallPage />} />
        <Route path="/docs/custom-functions" element={<CustomFunctionsPage />} />
        <Route path="/docs/face-recognition" element={<FaceRecognitionPage />} />
        <Route path="/docs/device-apis" element={<DeviceAPIsPage />} />
        <Route path="/docs/api-reference" element={<APIReferencePage />} />
      </Routes>
    </Router>
  );
}

export default App;
