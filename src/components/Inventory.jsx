import { useDispatch, useSelector } from 'react-redux';
import { equipItem, unequipSlot, removeItem, setSortMode, selectSortedItems } from '../store/slices/inventorySlice';
import { recalcMaxHp } from '../store/slices/playerSlice';
import { EQUIPMENT_SLOTS, SLOT_ICONS, RARITY_CONFIG, getEquippedStats } from '../utils/gameCalculations';
import { selectItemForRefine } from '../store/slices/blacksmithSlice';
import './Inventory.css';

export default function Inventory({ onTabChange }) {
  const dispatch = useDispatch();
  const inventory = useSelector(s => s.inventory);
  const player = useSelector(s => s.player);
  const sortedItems = useSelector(selectSortedItems);
  const equippedStats = getEquippedStats(inventory.equipped, inventory.items);

  const handleEquip = (id) => {
    dispatch(equipItem(id));
    dispatch(recalcMaxHp(equippedStats));
  };

  const handleUnequip = (slot) => {
    dispatch(unequipSlot(slot));
    dispatch(recalcMaxHp(equippedStats));
  };

  const handleRefine = (id) => {
    dispatch(selectItemForRefine(id));
    if (onTabChange) onTabChange('blacksmith');
  };

  return (
    <div className="inventory">
      {/* Equipment Slots */}
      <div className="equip-section">
        <h3 className="section-title">⚔️ Equipment</h3>
        <div className="equip-grid">
          {EQUIPMENT_SLOTS.map(slot => {
            const equippedId = inventory.equipped[slot];
            const item = equippedId ? inventory.items.find(i => i.id === equippedId) : null;
            return (
              <div
                key={slot}
                className={`equip-slot ${item ? `rarity-border-${item.rarity}` : ''}`}
                onClick={() => item && handleUnequip(slot)}
                title={slot}
              >
                {item ? (
                  <>
                    <div className="equip-icon">{SLOT_ICONS[slot]}</div>
                    <div className={`equip-name rarity-${item.rarity}`}>{item.name}</div>
                    {item.refineLevel > 0 && (
                      <div className="equip-refine">+{item.refineLevel}</div>
                    )}
                  </>
                ) : (
                  <div className="equip-empty">
                    <span className="equip-slot-icon">{SLOT_ICONS[slot]}</span>
                    <span className="equip-slot-name">{slot}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Stats Summary */}
        <div className="stats-summary">
          <div className="stats-title">📊 Stats (Base + Gear)</div>
          <div className="stats-grid">
            {Object.entries(player.stats).map(([stat, val]) => {
              const bonus = equippedStats[stat] || 0;
              return (
                <div key={stat} className="stat-item">
                  <span className="stat-name">{stat.toUpperCase()}</span>
                  <span className="stat-value">
                    {val}
                    {bonus > 0 && <span className="stat-bonus">+{bonus}</span>}
                  </span>
                </div>
              );
            })}
            <div className="stat-item">
              <span className="stat-name">ATK</span>
              <span className="stat-value">{equippedStats.attack || 0}</span>
            </div>
            <div className="stat-item">
              <span className="stat-name">DEF</span>
              <span className="stat-value">{equippedStats.defense || 0}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Inventory Items */}
      <div className="inv-section">
        <div className="inv-header">
          <h3 className="section-title">🎒 Items ({inventory.items.length}/{inventory.capacity})</h3>
          <div className="sort-buttons">
            {['recent','rarity','name'].map(mode => (
              <button
                key={mode}
                className={`sort-btn ${inventory.sortMode === mode ? 'active' : ''}`}
                onClick={() => dispatch(setSortMode(mode))}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>
        <div className="inv-grid">
          {sortedItems.map(item => {
            const isEquipped = Object.values(inventory.equipped).includes(item.id);
            const rarCfg = RARITY_CONFIG[item.rarity];
            return (
              <div
                key={item.id}
                className={`inv-item rarity-${item.rarity} ${isEquipped ? 'equipped' : ''}`}
              >
                <div className="item-slot-icon">{SLOT_ICONS[item.slot] || '📦'}</div>
                <div className="item-info">
                  <div className="item-name" style={{ color: rarCfg.color }}>{item.name}</div>
                  <div className="item-meta">
                    <span className="item-rarity" style={{ color: rarCfg.color }}>{rarCfg.label}</span>
                    {item.refineLevel > 0 && (
                      <span className="item-refine-lvl">+{item.refineLevel}</span>
                    )}
                  </div>
                  <div className="item-stats">
                    {Object.entries(item.stats).map(([k, v]) => (
                      <span key={k} className="item-stat">{k.toUpperCase()} +{v}</span>
                    ))}
                  </div>
                </div>
                <div className="item-actions">
                  <button
                    className={`btn-equip-small ${isEquipped ? 'unequip' : ''}`}
                    onClick={() => isEquipped ? handleUnequip(item.slot) : handleEquip(item.id)}
                  >
                    {isEquipped ? '▼' : '▲'}
                  </button>
                  <button className="btn-refine-small" onClick={() => handleRefine(item.id)}>
                    🔨
                  </button>
                  {!isEquipped && (
                    <button className="btn-trash" onClick={() => dispatch(removeItem(item.id))}>
                      🗑
                    </button>
                  )}
                </div>
              </div>
            );
          })}
          {sortedItems.length === 0 && (
            <div className="inv-empty">No items yet. Go hunt!</div>
          )}
        </div>
      </div>
    </div>
  );
}
