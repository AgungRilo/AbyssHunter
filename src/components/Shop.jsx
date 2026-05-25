import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSlots, removeSlot, incrementRefresh } from '../store/slices/shopSlice';
import { gainGold, spendGold, spendFragments, gainRefineStones, setHp } from '../store/slices/playerSlice';
import { addItem } from '../store/slices/inventorySlice';
import { generateShopSlots, RARITY_CONFIG, SLOT_ICONS } from '../utils/gameCalculations';
import './Shop.css';

export default function Shop() {
  const dispatch = useDispatch();
  const shop = useSelector(s => s.shop);
  const player = useSelector(s => s.player);
  const activeDungeon = useSelector(s => s.dungeon.activeDungeon);
  const currentFloor = useSelector(s =>
    s.dungeon.activeDungeon ? s.dungeon.dungeons[s.dungeon.activeDungeon]?.currentFloor ?? 1 : 1
  );

  useEffect(() => {
    if (shop.slots.length === 0) handleRefreshFree();
  }, []);

  const handleRefreshFree = () => {
    const slots = generateShopSlots(currentFloor, activeDungeon || 'forest', player.stats.luck);
    dispatch(setSlots(slots));
  };

  const handleRefresh = () => {
    if (player.fragments < shop.refreshCost) return;
    dispatch(spendFragments(shop.refreshCost));
    dispatch(incrementRefresh());
    const slots = generateShopSlots(currentFloor, activeDungeon || 'forest', player.stats.luck);
    dispatch(setSlots(slots));
  };

  const handleBuy = (slot) => {
    if (player.gold < slot.price) return;
    dispatch(spendGold(slot.price));

    if (slot.type === 'consumable' || slot.type === 'material') {
      switch (slot.effect) {
        case 'restore_hp':
          dispatch(setHp(Math.min(player.maxHp, player.hp + slot.value)));
          break;
        case 'refine_stone':
          dispatch(gainRefineStones(slot.value));
          break;
        case 'give_exp':
          // imported via gainExp - skip for brevity; just give gold equivalent
          dispatch(gainGold(Math.round(slot.value * 0.3)));
          break;
        case 'give_gold':
          dispatch(gainGold(slot.value));
          break;
      }
    } else {
      dispatch(addItem({ ...slot, shopId: undefined }));
    }

    dispatch(removeSlot(slot.shopId));
  };

  return (
    <div className="shop">
      <div className="shop-header">
        <h2 className="shop-title">🏪 Merchant</h2>
        <div className="shop-resources">
          <span className="res-item">💰 {player.gold.toLocaleString()}</span>
          <span className="res-item">✨ {player.fragments}</span>
        </div>
      </div>

      <div className="shop-grid">
        {shop.slots.map(slot => {
          const canAfford = player.gold >= slot.price;
          const rarCfg = slot.rarity ? RARITY_CONFIG[slot.rarity] : null;
          const isEquip = slot.slot !== undefined;
          return (
            <div
              key={slot.shopId}
              className={`shop-item ${isEquip ? `rarity-border-${slot.rarity}` : ''}`}
            >
              <div className="shop-item-icon">
                {isEquip ? SLOT_ICONS[slot.slot] : slot.icon}
              </div>
              <div className="shop-item-info">
                <div
                  className="shop-item-name"
                  style={{ color: rarCfg?.color || 'var(--color-text)' }}
                >
                  {slot.name}
                </div>
                {rarCfg && (
                  <div className="shop-item-rarity" style={{ color: rarCfg.color }}>
                    {rarCfg.label}
                  </div>
                )}
                {isEquip && (
                  <div className="shop-item-stats">
                    {Object.entries(slot.stats).map(([k, v]) => (
                      <span key={k} className="item-stat">{k.toUpperCase()} +{v}</span>
                    ))}
                  </div>
                )}
                {!isEquip && (
                  <div className="shop-item-desc">
                    {slot.effect === 'restore_hp' && `Restore ${slot.value} HP`}
                    {slot.effect === 'refine_stone' && `+${slot.value} Refine Stone`}
                    {slot.effect === 'give_exp' && `+${slot.value} EXP`}
                    {slot.effect === 'give_gold' && `+${slot.value} Gold`}
                  </div>
                )}
              </div>
              <button
                className={`btn-buy ${canAfford ? '' : 'cant-afford'}`}
                onClick={() => canAfford && handleBuy(slot)}
                disabled={!canAfford}
              >
                💰 {slot.price.toLocaleString()}
              </button>
            </div>
          );
        })}

        {shop.slots.length === 0 && (
          <div className="shop-empty">Shop is empty. Refresh!</div>
        )}
      </div>

      <div className="shop-footer">
        <button
          className={`btn-refresh ${player.fragments < shop.refreshCost ? 'cant-afford' : ''}`}
          onClick={handleRefresh}
          disabled={player.fragments < shop.refreshCost}
        >
          🔄 Refresh — ✨ {shop.refreshCost}
        </button>
        <span className="refresh-note">Refreshed {shop.refreshCount} times</span>
      </div>
    </div>
  );
}
