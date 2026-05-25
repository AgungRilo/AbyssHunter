import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  toggleAuto, setSpeed, damageEnemy, damagePlayer,
  enemyDied, playerDied as playerDiedAction, endBattle, clearRewards, setAuto,
} from '../store/slices/battleSlice';
import { gainExp, gainGold, setHp, addKill, updateHighestFloor, gainFragments, gainRefineStones } from '../store/slices/playerSlice';
import { addItem } from '../store/slices/inventorySlice';
import { nextFloor, exitDungeon, checkUnlocks } from '../store/slices/dungeonSlice';
import { startBattle } from '../store/slices/battleSlice';
import {
  calcPlayerDamage, calcCritChance, calcDodgeChance, calcAttackInterval,
  getEquippedStats, generateEnemy, generateItem, DUNGEON_DATA, EQUIPMENT_SLOTS,
} from '../utils/gameCalculations';
import './Battle.css';

export default function Battle() {
  const dispatch = useDispatch();
  const battle = useSelector(s => s.battle);
  const player = useSelector(s => s.player);
  const inventory = useSelector(s => s.inventory);
  const activeDungeon = useSelector(s => s.dungeon.activeDungeon);
  const currentFloor = useSelector(s => s.dungeon.dungeons[activeDungeon]?.currentFloor ?? 1);

  const equippedStats = getEquippedStats(inventory.equipped, inventory.items);
  const intervalRef = useRef(null);
  const playerHpRef = useRef(player.hp);
  const enemyRef = useRef(battle.enemy);
  const [lootAnim, setLootAnim] = useState(null);

  playerHpRef.current = player.hp;
  enemyRef.current = battle.enemy;

  const stopAutoInterval = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const doAttack = () => {
    if (!enemyRef.current || battle.floorCleared || battle.playerDied) return;
    const dmg = calcPlayerDamage(player.stats, equippedStats);
    const critChance = calcCritChance(player.stats.luck, equippedStats);
    const isCrit = Math.random() < critChance;
    const finalDmg = isCrit ? Math.round(dmg * 1.5) : dmg;

    dispatch(damageEnemy({ damage: finalDmg, isCrit }));

    const newEnemyHp = Math.max(0, enemyRef.current.hp - finalDmg);
    if (newEnemyHp <= 0) {
      stopAutoInterval();
      const rewards = {
        exp: enemyRef.current.exp,
        gold: enemyRef.current.gold,
        items: rollLoot(currentFloor, activeDungeon, player.stats.luck),
      };
      dispatch(enemyDied(rewards));
      dispatch(gainExp({ amount: rewards.exp, equippedStats }));
      dispatch(gainGold(rewards.gold));
      dispatch(addKill());
      dispatch(updateHighestFloor({ dungeonId: activeDungeon, floor: currentFloor }));
      dispatch(checkUnlocks(player.level));
      if (Math.random() < 0.05) dispatch(gainFragments(1));
      if (Math.random() < 0.02) dispatch(gainRefineStones(1));
      for (const item of rewards.items) dispatch(addItem(item));
      if (rewards.items.length > 0) {
        setLootAnim(rewards.items[0].rarity);
        setTimeout(() => setLootAnim(null), 1500);
      }
      return;
    }

    // Enemy counter-attack
    const dodgeChance = calcDodgeChance(player.stats.agi, equippedStats);
    const dodged = Math.random() < dodgeChance;
    const enemyDmg = Math.max(1, enemyRef.current.attack - (equippedStats.defense || 0));
    dispatch(damagePlayer({ damage: enemyDmg, dodged }));

    if (!dodged) {
      const newHp = playerHpRef.current - enemyDmg;
      dispatch(setHp(newHp));
      if (newHp <= 0) {
        stopAutoInterval();
        dispatch(playerDiedAction());
      }
    }
  };

  useEffect(() => {
    if (battle.isAuto && battle.isActive && !battle.floorCleared && !battle.playerDied) {
      stopAutoInterval();
      const interval = calcAttackInterval(player.stats.agi, equippedStats, battle.speed);
      intervalRef.current = setInterval(doAttack, interval);
    } else {
      stopAutoInterval();
    }
    return stopAutoInterval;
  }, [battle.isAuto, battle.isActive, battle.speed, battle.floorCleared, battle.playerDied]);

  const handleManualAttack = () => {
    if (!battle.isAuto && !battle.floorCleared && !battle.playerDied) doAttack();
  };

  const handleNextFloor = () => {
    dispatch(clearRewards());
    dispatch(nextFloor());
    const newFloor = currentFloor + 1;
    const enemy = generateEnemy(newFloor, activeDungeon);
    dispatch(startBattle(enemy));
  };

  const handleExit = () => {
    stopAutoInterval();
    dispatch(exitDungeon());
    dispatch(endBattle());
  };

  if (!battle.isActive || !battle.enemy) return null;

  const enemy = battle.enemy;
  const enemyHpPct = Math.max(0, (enemy.hp / enemy.maxHp) * 100);
  const playerHpPct = Math.max(0, (player.hp / player.maxHp) * 100);
  const dungeonData = DUNGEON_DATA[activeDungeon];

  return (
    <div className="battle-screen" style={{ '--dungeon-bg': dungeonData?.bgColor }}>
      {lootAnim && <div className={`loot-splash rarity-${lootAnim}`}>✨ LOOT!</div>}

      <div className="battle-header">
        <span className="battle-dungeon">{dungeonData?.icon} {dungeonData?.name}</span>
        <span className="battle-floor">Floor {currentFloor}</span>
      </div>

      <div className="battle-arena">
        {/* Enemy */}
        <div className="combatant enemy-side">
          <div className={`enemy-sprite ${enemy.isBoss ? 'boss' : ''}`}>
            {enemy.isBoss ? '👑' : '👾'}
          </div>
          <div className="combatant-name">{enemy.name}</div>
          <div className="hp-bar-wrap">
            <div className="hp-bar enemy-hp" style={{ width: `${enemyHpPct}%` }} />
          </div>
          <div className="hp-label">{enemy.hp} / {enemy.maxHp}</div>
        </div>

        <div className="vs-text">VS</div>

        {/* Player */}
        <div className="combatant player-side">
          <div className="player-sprite">{dungeonData?.icon || '⚔️'}</div>
          <div className="combatant-name">{player.name} Lv.{player.level}</div>
          <div className="hp-bar-wrap">
            <div className="hp-bar player-hp" style={{ width: `${playerHpPct}%` }} />
          </div>
          <div className="hp-label">{player.hp} / {player.maxHp}</div>
        </div>
      </div>

      {/* Controls */}
      <div className="battle-controls">
        {!battle.floorCleared && !battle.playerDied && (
          <>
            <button
              className={`btn-auto ${battle.isAuto ? 'active' : ''}`}
              onClick={() => dispatch(toggleAuto())}
            >
              {battle.isAuto ? '⏸ STOP' : '▶ AUTO'}
            </button>
            <button
              className="btn-attack"
              onClick={handleManualAttack}
              disabled={battle.isAuto}
            >
              ⚔️ ATTACK
            </button>
          </>
        )}

        {battle.floorCleared && (
          <div className="floor-cleared">
            <div className="cleared-text">✨ Floor Cleared!</div>
            <div className="rewards-preview">
              +{battle.pendingRewards?.exp} EXP &nbsp; +{battle.pendingRewards?.gold} Gold
            </div>
            {currentFloor < (DUNGEON_DATA[activeDungeon]?.maxFloors || 50) ? (
              <button className="btn-next" onClick={handleNextFloor}>Next Floor ▶</button>
            ) : (
              <div className="dungeon-complete">🏆 Dungeon Complete!</div>
            )}
          </div>
        )}

        {battle.playerDied && (
          <div className="player-died">
            <div className="died-text">💀 You Died</div>
            <div className="died-sub">But your loot remains...</div>
          </div>
        )}

        <button className="btn-exit" onClick={handleExit}>🚪 Exit</button>
      </div>

      {/* Speed Slider */}
      <div className="speed-control">
        <span className="speed-label">⚡ Speed: {battle.speed.toFixed(1)}x</span>
        <input
          type="range" min="0.5" max="2.5" step="0.5"
          value={battle.speed}
          onChange={e => dispatch(setSpeed(parseFloat(e.target.value)))}
          className="speed-slider"
        />
      </div>

      {/* Battle Log */}
      <div className="battle-log">
        {battle.log.map((line, i) => (
          <div key={i} className={`log-line ${i === 0 ? 'latest' : ''}`}>{line}</div>
        ))}
      </div>
    </div>
  );
}

function rollLoot(floor, dungeonId, luck) {
  const items = [];
  const dungeonMult = DUNGEON_DATA[dungeonId]?.enemyMult || 1;
  const luckBonus = luck * 0.003;
  const isBossFloor = floor % 10 === 0;
  const dropCount = isBossFloor ? 2 : (Math.random() < 0.4 + luckBonus ? 1 : 0);

  for (let i = 0; i < dropCount; i++) {
    const slots = EQUIPMENT_SLOTS;
    const slot = slots[Math.floor(Math.random() * slots.length)];
    items.push(generateItem(slot, floor, dungeonMult));
  }
  return items;
}
