import { Routes, Route, Navigate } from 'react-router-dom';
import { BottomNav } from './components/BottomNav';
import { HomePage } from './pages/HomePage';
import { LevelPage } from './pages/LevelPage';
import { WorksheetPage } from './pages/WorksheetPage';
import { StickerBookPage } from './pages/StickerBookPage';
import { ParentPage } from './pages/ParentPage';

export default function App() {
  return (
    <div className="app-shell">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/level/:levelId" element={<LevelPage />} />
        <Route
          path="/level/:levelId/worksheet/:worksheetNumber"
          element={<WorksheetPage />}
        />
        <Route path="/stickers" element={<StickerBookPage />} />
        <Route path="/parent" element={<ParentPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <BottomNav />
    </div>
  );
}
