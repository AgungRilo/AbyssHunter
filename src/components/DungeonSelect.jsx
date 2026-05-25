import { useDispatch, useSelector } from 'react-redux';
import { enterDungeon } from '../store/slices/dungeonSlice';
import { startBattle } from '../store/slices/battleSlice';
import { healFull } from '../store/slices/playerSlice';
import { generateEnemy, DUNGEON_DATA } from '../utils/gameCalculations';
import './DungeonSelect.css';

export default function DungeonSelect() {
  const dispatch = useDispatch();
  const dungeons = useSelector(s => s.dungeon.dungeons);
  const playerLevel = useSelector(s => s.player.level);

  const handleEnter = (id) => {
    const dungeon = dungeons[id];
    if (!dungeon.unlocked) return;
    dispatch(enterDungeon(id));
    dispatch(healFull());
    const enemy = generateEnemy(1, id);
    dispatch(startBattle(enemy));
  };

  return (
    <div className="dungeon-select">
      <h2 className="ds-title">🗺️ Choose Dungeon</h2>
      <div className="ds-list">
        {Object.entries(DUNGEON_DATA).map(([id, data]) => {
          const state = dungeons[id];
          const locked = !state.unlocked;
          const pct = state.maxReachedFloor > 0
            ? Math.round((state.maxReachedFloor / data.maxFloors) * 100)
            : 0;
          return (
            <div
              key={id}
              className={`ds-card ${locked ? 'locked' : ''}`}
              style={{ '--dungeon-bg': data.bgColor }}
              onClick={() => !locked && handleEnter(id)}
            >
              <div className="ds-bg" />
              <div className="ds-icon">{data.icon}</div>
              <div className="ds-info">
                <div className="ds-name">{data.name}</div>
                <div className="ds-meta">
                  <span className="ds-diff" style={{ color: data.diffColor }}>{data.difficulty}</span>
                  <span className="ds-floors">{data.maxFloors} Floors</span>
                </div>
                {state.maxReachedFloor > 0 && (
                  <div className="ds-progress">
                    <div className="ds-prog-bar">
                      <div className="ds-prog-fill" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="ds-prog-label">Best: F{state.maxReachedFloor} ({pct}%)</span>
                  </div>
                )}
              </div>
              {locked ? (
                <div className="ds-lock">
                  🔒 Req. Lv.{data.unlockLevel}
                </div>
              ) : (
                <button className="ds-enter-btn">ENTER ▶</button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
