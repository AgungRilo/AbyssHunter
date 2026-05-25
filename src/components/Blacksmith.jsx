import { useDispatch, useSelector } from 'react-redux';
import { selectItemForRefine, setRefineResult, clearSelected } from '../store/slices/blacksmithSlice';
import { spendGold, spendRefineStones } from '../store/slices/playerSlice';
import { updateItemRefine } from '../store/slices/inventorySlice';
import { REFINE_TABLE, RARITY_CONFIG, SLOT_ICONS } from '../utils/gameCalculations';
import './Blacksmith.css';

export default function Blacksmith() {
  const dispatch = useDispatch();
  const { selectedItemId, lastResult } = useSelector(s => s.blacksmith);
  const player = useSelector(s => s.player);
  const inventory = useSelector(s => s.inventory);

  const equippableItems = inventory.items.filter(i => i.slot);
  const selectedItem = equippableItems.find(i => i.id === selectedItemId);

  const currentLevel = selectedItem?.refineLevel ?? 0;
  const nextRefine = REFINE_TABLE[currentLevel];
  const maxReached = currentLevel >= 15;

  const canAfford = nextRefine
    ? player.gold >= nextRefine.cost && player.refineStones >= nextRefine.stones
    : false;

  const handleRefine = () => {
    if (!selectedItem || !nextRefine || !canAfford) return;

    dispatch(spendGold(nextRefine.cost));
    dispatch(spendRefineStones(nextRefine.stones));

    const roll = Math.random();
    if (roll < nextRefine.success) {
      dispatch(updateItemRefine({ id: selectedItem.id, newLevel: currentLevel + 1 }));
      dispatch(setRefineResult('success'));
    } else if (nextRefine.canDowngrade && currentLevel > 0) {
      dispatch(updateItemRefine({ id: selectedItem.id, newLevel: currentLevel - 1 }));
      dispatch(setRefineResult('downgrade'));
    } else {
      dispatch(setRefineResult('fail'));
    }
  };

  const rarColor = selectedItem ? RARITY_CONFIG[selectedItem.rarity]?.color : '#fff';

  return (
    <div className="blacksmith">
      <div className="bs-header">
        <h2 className="bs-title">⚒️ Blacksmith</h2>
        <div className="bs-resources">
          <span>💰 {player.gold.toLocaleString()}</span>
          <span>💎 {player.refineStones}</span>
        </div>
      </div>

      {/* Item selector */}
      <div className="bs-selector">
        <div className="bs-selector-label">Select item to refine:</div>
        <div className="bs-item-list">
          {equippableItems.length === 0 && (
            <div className="bs-no-items">No equipment in inventory</div>
          )}
          {equippableItems.map(item => {
            const rarCfg = RARITY_CONFIG[item.rarity];
            return (
              <div
                key={item.id}
                className={`bs-item-row ${selectedItemId === item.id ? 'selected' : ''}`}
                onClick={() => dispatch(selectItemForRefine(item.id))}
              >
                <span className="bs-item-icon">{SLOT_ICONS[item.slot]}</span>
                <span className="bs-item-name" style={{ color: rarCfg.color }}>{item.name}</span>
                <span className="bs-item-refine">
                  {item.refineLevel > 0 ? `+${item.refineLevel}` : '+0'}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Refine Panel */}
      {selectedItem && (
        <div className="bs-panel">
          <div className="bs-selected-item">
            <span className="bs-sel-icon">{SLOT_ICONS[selectedItem.slot]}</span>
            <div className="bs-sel-info">
              <div className="bs-sel-name" style={{ color: rarColor }}>{selectedItem.name}</div>
              <div className="bs-sel-rarity">{RARITY_CONFIG[selectedItem.rarity].label}</div>
              <div className="bs-sel-stats">
                {Object.entries(selectedItem.stats).map(([k, v]) => {
                  const curMult = 1 + selectedItem.refineLevel * 0.08;
                  const nxtMult = 1 + (selectedItem.refineLevel + 1) * 0.08;
                  return (
                    <span key={k} className="bs-stat">
                      {k.toUpperCase()} {Math.round(v * curMult)} → {Math.round(v * nxtMult)}
                    </span>
                  );
                })}
              </div>
            </div>
            <div className="bs-refine-level" style={{ color: currentLevel >= 11 ? '#ef5350' : '#ffd60a' }}>
              +{currentLevel}
            </div>
          </div>

          {!maxReached && nextRefine && (
            <div className="bs-refine-info">
              <div className="bs-info-row">
                <span>Success Rate</span>
                <span className={nextRefine.success < 0.5 ? 'danger' : ''}>
                  {Math.round(nextRefine.success * 100)}%
                </span>
              </div>
              <div className="bs-info-row">
                <span>Gold Cost</span>
                <span className={player.gold < nextRefine.cost ? 'danger' : 'ok'}>
                  💰 {nextRefine.cost.toLocaleString()}
                </span>
              </div>
              <div className="bs-info-row">
                <span>Stone Cost</span>
                <span className={player.refineStones < nextRefine.stones ? 'danger' : 'ok'}>
                  💎 {nextRefine.stones}
                </span>
              </div>
              {nextRefine.canDowngrade && (
                <div className="bs-warning">⚠️ Failure may downgrade item!</div>
              )}
            </div>
          )}

          {maxReached && (
            <div className="bs-max">🏆 Maximum refine level reached! (+15)</div>
          )}

          {lastResult && (
            <div className={`bs-result ${lastResult}`}>
              {lastResult === 'success' && `✅ Refined to +${selectedItem.refineLevel}!`}
              {lastResult === 'fail' && '❌ Refinement failed. Level unchanged.'}
              {lastResult === 'downgrade' && `⬇️ Failed! Downgraded to +${selectedItem.refineLevel}`}
            </div>
          )}

          {!maxReached && (
            <button
              className={`btn-refine ${canAfford ? '' : 'disabled'}`}
              onClick={handleRefine}
              disabled={!canAfford}
            >
              🔨 Refine (+{currentLevel} → +{currentLevel + 1})
            </button>
          )}
        </div>
      )}

      {/* Refine Table Reference */}
      <div className="bs-table">
        <div className="bs-table-title">📋 Refine Table</div>
        <div className="bs-table-grid">
          <div className="bs-th">Lv</div>
          <div className="bs-th">Gold</div>
          <div className="bs-th">Stone</div>
          <div className="bs-th">Chance</div>
          {REFINE_TABLE.map((row, i) => (
            <>
              <div key={`l${i}`} className={`bs-td ${currentLevel === i ? 'current-row' : ''} ${i >= 10 ? 'high-risk' : ''}`}>
                +{i + 1}
              </div>
              <div key={`g${i}`} className={`bs-td ${currentLevel === i ? 'current-row' : ''}`}>{row.cost.toLocaleString()}</div>
              <div key={`s${i}`} className={`bs-td ${currentLevel === i ? 'current-row' : ''}`}>{row.stones}</div>
              <div key={`c${i}`} className={`bs-td ${currentLevel === i ? 'current-row' : ''} ${row.success < 0.5 ? 'danger' : ''}`}>
                {Math.round(row.success * 100)}%
              </div>
            </>
          ))}
        </div>
      </div>
    </div>
  );
}
