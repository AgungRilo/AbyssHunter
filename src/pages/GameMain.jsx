import { useState } from 'react';
import { useSelector } from 'react-redux';
import Battle from '../components/Battle';
import DungeonSelect from '../components/DungeonSelect';
import Inventory from '../components/Inventory';
import Shop from '../components/Shop';
import Blacksmith from '../components/Blacksmith';
import { CLASS_DATA, RARITY_CONFIG } from '../utils/gameCalculations';
import './GameMain.css';

const TABS = [
  { id: 'dungeon',    label: '⚔️ Dungeon',    },
  { id: 'inventory',  label: '🎒 Inventory',  },
  { id: 'shop',       label: '🏪 Shop',       },
  { id: 'blacksmith', label: '⚒️ Forge',      },
];

export default function GameMain() {
  const [activeTab, setActiveTab] = useState('dungeon');
  const player = useSelector(s => s.player);
  const isInBattle = useSelector(s => s.battle.isActive);
  const activeDungeon = useSelector(s => s.dungeon.activeDungeon);

  const classData = CLASS_DATA[player.selectedClass];
  const hpPct = (player.hp / player.maxHp) * 100;
  const expPct = (player.exp / player.expToNext) * 100;

  return (
    <div className="game-main">
      {/* Top HUD */}
      <header className="game-hud">
        <div className="hud-left">
          <div className="hud-class-icon">{classData?.icon || '⚔️'}</div>
          <div className="hud-info">
            <div className="hud-name">
              {player.name}
              <span className="hud-class" style={{ color: classData?.color }}>
                {classData?.name}
              </span>
            </div>
            <div className="hud-level">Lv. {player.level}</div>
          </div>
        </div>

        <div className="hud-bars">
          <div className="hud-bar-row">
            <span className="hud-bar-label">HP</span>
            <div className="hud-bar-track">
              <div
                className="hud-bar-fill hp-fill"
                style={{ width: `${hpPct}%` }}
              />
            </div>
            <span className="hud-bar-val">{player.hp}/{player.maxHp}</span>
          </div>
          <div className="hud-bar-row">
            <span className="hud-bar-label">EXP</span>
            <div className="hud-bar-track">
              <div
                className="hud-bar-fill exp-fill"
                style={{ width: `${expPct}%` }}
              />
            </div>
            <span className="hud-bar-val">{player.exp}/{player.expToNext}</span>
          </div>
        </div>

        <div className="hud-right">
          <div className="hud-resource">💰 {player.gold.toLocaleString()}</div>
          <div className="hud-resource">✨ {player.fragments}</div>
          <div className="hud-resource">💎 {player.refineStones}</div>
        </div>
      </header>

      {/* Main content */}
      <main className="game-content">
        {isInBattle && activeDungeon ? (
          <Battle />
        ) : (
          <>
            <div className="tab-bar">
              {TABS.map(tab => (
                <button
                  key={tab.id}
                  className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="tab-content">
              {activeTab === 'dungeon'    && <DungeonSelect />}
              {activeTab === 'inventory'  && <Inventory onTabChange={setActiveTab} />}
              {activeTab === 'shop'       && <Shop />}
              {activeTab === 'blacksmith' && <Blacksmith />}
            </div>
          </>
        )}
      </main>

      {/* Bottom stats ribbon (shown outside battle) */}
      {!isInBattle && (
        <footer className="game-footer">
          <div className="footer-stat">
            🗡️ Kills: <strong>{player.totalKills}</strong>
          </div>
          <div className="footer-stat">
            🏆 Floors: <strong>{player.totalFloors}</strong>
          </div>
          <div className="footer-stat">
            🌲 F{player.highestFloor.forest || 0}
          </div>
          <div className="footer-stat">
            🔥 F{player.highestFloor.caverns || 0}
          </div>
          <div className="footer-stat">
            🌀 F{player.highestFloor.abyss || 0}
          </div>
        </footer>
      )}
    </div>
  );
}
