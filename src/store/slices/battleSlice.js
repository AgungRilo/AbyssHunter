import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isActive: false,
  isAuto: false,
  speed: 1.0,
  enemy: null,
  log: [],
  pendingRewards: null,
  playerDied: false,
  floorCleared: false,
};

const battleSlice = createSlice({
  name: 'battle',
  initialState,
  reducers: {
    startBattle(state, { payload: enemy }) {
      state.isActive = true;
      state.enemy = enemy;
      state.log = [`⚔️ A wild ${enemy.name} appears!`];
      state.pendingRewards = null;
      state.playerDied = false;
      state.floorCleared = false;
    },
    endBattle(state) {
      state.isActive = false;
      state.isAuto = false;
      state.enemy = null;
      state.pendingRewards = null;
      state.playerDied = false;
      state.floorCleared = false;
    },
    toggleAuto(state) {
      state.isAuto = !state.isAuto;
    },
    setAuto(state, { payload }) {
      state.isAuto = payload;
    },
    setSpeed(state, { payload }) {
      state.speed = payload;
    },
    damageEnemy(state, { payload: { damage, isCrit } }) {
      if (!state.enemy) return;
      state.enemy.hp = Math.max(0, state.enemy.hp - damage);
      const msg = isCrit
        ? `💥 CRIT! You deal ${damage} damage!`
        : `⚔️ You deal ${damage} damage.`;
      state.log = [msg, ...state.log].slice(0, 25);
    },
    damagePlayer(state, { payload: { damage, dodged } }) {
      if (dodged) {
        state.log = [`💨 You dodge the attack!`, ...state.log].slice(0, 25);
      } else {
        state.log = [`💢 Enemy deals ${damage} damage to you!`, ...state.log].slice(0, 25);
      }
    },
    enemyDied(state, { payload: rewards }) {
      state.floorCleared = true;
      state.pendingRewards = rewards;
      state.isAuto = false;
      const line = `✨ ${state.enemy?.name || 'Enemy'} defeated! +${rewards.gold}g +${rewards.exp}exp`;
      state.log = [line, ...state.log].slice(0, 25);
    },
    playerDied(state) {
      state.playerDied = true;
      state.isAuto = false;
      state.log = ['💀 You have fallen...', ...state.log].slice(0, 25);
    },
    addLog(state, { payload: msg }) {
      state.log = [msg, ...state.log].slice(0, 25);
    },
    clearRewards(state) {
      state.pendingRewards = null;
      state.floorCleared = false;
    },
  },
});

export const {
  startBattle, endBattle, toggleAuto, setAuto, setSpeed,
  damageEnemy, damagePlayer, enemyDied, playerDied, addLog, clearRewards,
} = battleSlice.actions;

export default battleSlice.reducer;
