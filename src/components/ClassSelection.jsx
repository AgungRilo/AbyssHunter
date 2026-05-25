import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { selectClass } from '../store/slices/playerSlice';
import { clearInventory } from '../store/slices/inventorySlice';
import { resetShop } from '../store/slices/shopSlice';
import { CLASS_DATA } from '../utils/gameCalculations';
import './ClassSelection.css';

export default function ClassSelection() {
  const dispatch = useDispatch();
  const [hovered, setHovered] = useState(null);

  const handleSelect = (classId) => {
    dispatch(clearInventory());
    dispatch(resetShop());
    dispatch(selectClass(classId));
  };

  const classes = Object.entries(CLASS_DATA);

  return (
    <div className="class-selection">
      <div className="cs-header">
        <h1 className="cs-title">⚔️ ABYSS HUNTER</h1>
        <p className="cs-subtitle">Choose your class to begin your journey</p>
      </div>

      <div className="cs-grid">
        {classes.map(([id, data]) => (
          <div
            key={id}
            className={`cs-card ${hovered === id ? 'hovered' : ''}`}
            style={{ '--class-color': data.color }}
            onMouseEnter={() => setHovered(id)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => handleSelect(id)}
          >
            <div className="cs-card-glow" />
            <div className="cs-icon">{data.icon}</div>
            <div className="cs-name">{data.name}</div>
            <div className="cs-desc">{data.desc}</div>
            <div className="cs-stats">
              {Object.entries(data.baseStats).map(([stat, val]) => (
                <div key={stat} className="cs-stat-row">
                  <span className="cs-stat-label">{stat.toUpperCase()}</span>
                  <div className="cs-stat-bar">
                    <div className="cs-stat-fill" style={{ width: `${(val / 12) * 100}%` }} />
                  </div>
                  <span className="cs-stat-val">{val}</span>
                </div>
              ))}
            </div>
            <button className="cs-select-btn">SELECT</button>
          </div>
        ))}
      </div>
    </div>
  );
}
