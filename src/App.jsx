import { useSelector } from 'react-redux';
import ClassSelection from './components/ClassSelection';
import GameMain from './pages/GameMain';
import './App.css';

export default function App() {
  const selectedClass = useSelector(s => s.player.selectedClass);

  if (!selectedClass) {
    return (
      <div className="app">
        <ClassSelection />
      </div>
    );
  }

  return (
    <div className="app">
      <GameMain />
    </div>
  );
}
