export const CLASS_DATA = {
  knight: {
    name: 'Knight', icon: '🛡️', desc: 'Tank/Sustain — High HP & Defense',
    color: '#4fc3f7',
    baseStats: { str: 8, agi: 5, int: 3, vit: 10, luck: 4 },
    baseHp: 140,
  },
  assassin: {
    name: 'Assassin', icon: '🗡️', desc: 'Crit/Dodge — Fast & Deadly',
    color: '#ce93d8',
    baseStats: { str: 6, agi: 10, int: 4, vit: 5, luck: 5 },
    baseHp: 90,
  },
  mage: {
    name: 'Mage', icon: '🔮', desc: 'Burst/AoE — Huge Magic Damage',
    color: '#80cbc4',
    baseStats: { str: 3, agi: 6, int: 10, vit: 5, luck: 6 },
    baseHp: 85,
  },
  archer: {
    name: 'Archer', icon: '🏹', desc: 'Rapid Attack — Consistent DPS',
    color: '#a5d6a7',
    baseStats: { str: 5, agi: 9, int: 5, vit: 5, luck: 6 },
    baseHp: 90,
  },
  berserker: {
    name: 'Berserker', icon: '⚡', desc: 'High Damage/Risk — All-in Offense',
    color: '#ef9a9a',
    baseStats: { str: 12, agi: 7, int: 2, vit: 4, luck: 5 },
    baseHp: 80,
  },
};

export const RARITY_CONFIG = {
  common:    { label: 'Common',    color: '#9e9e9e', chance: 0.60, multiplier: 1.0 },
  rare:      { label: 'Rare',      color: '#42a5f5', chance: 0.25, multiplier: 1.5 },
  epic:      { label: 'Epic',      color: '#ab47bc', chance: 0.10, multiplier: 2.2 },
  legendary: { label: 'Legendary', color: '#ffa726', chance: 0.04, multiplier: 3.5 },
  mythic:    { label: 'Mythic',    color: '#ef5350', chance: 0.01, multiplier: 5.5 },
};

export const DUNGEON_DATA = {
  forest: {
    id: 'forest', name: 'Forest of Shadows', icon: '🌲',
    difficulty: 'Easy', diffColor: '#66bb6a',
    maxFloors: 50,
    enemyMult: 1,
    enemies: ['Forest Sprite','Shadow Wolf','Thorned Vine','Mud Golem','Dark Fairy','Twisted Oak'],
    bossNames: ['Ancient Tree Guardian','Forest Wraith','Shadow Monarch'],
    unlockLevel: 1,
    bgColor: '#0d2a14',
  },
  caverns: {
    id: 'caverns', name: 'Crimson Caverns', icon: '🔥',
    difficulty: 'Medium', diffColor: '#ffa726',
    maxFloors: 75,
    enemyMult: 2.2,
    enemies: ['Lava Imp','Stone Troll','Fire Salamander','Magma Drake','Obsidian Knight'],
    bossNames: ['Volcano Titan','Ember Dragon','Core Devourer'],
    unlockLevel: 10,
    bgColor: '#2a0d0d',
  },
  abyss: {
    id: 'abyss', name: 'Abyss Core', icon: '🌀',
    difficulty: 'Hard', diffColor: '#ef5350',
    maxFloors: 100,
    enemyMult: 5,
    enemies: ['Void Crawler','Soul Reaper','Abyssal Shade','Chaos Elemental','Void Titan'],
    bossNames: ['Abyss Lord','Eternal Void','The Devourer'],
    unlockLevel: 25,
    bgColor: '#0d0d2a',
  },
};

export const EQUIPMENT_SLOTS = [
  'weapon','helmet','chest','gloves','boots','belt','ring','necklace','offhand'
];

export const SLOT_ICONS = {
  weapon: '⚔️', helmet: '⛑️', chest: '🦺', gloves: '🧤',
  boots: '👢', belt: '🔗', ring: '💍', necklace: '📿', offhand: '🛡️',
};

export const ITEM_NAMES = {
  weapon:   ['Sword','Blade','Dagger','Staff','Bow','Axe','Spear','Wand','Scythe'],
  helmet:   ['Helm','Crown','Hood','Mask','Circlet','Cap','Coif'],
  chest:    ['Armor','Robe','Tunic','Plate','Chainmail','Vest','Coat'],
  gloves:   ['Gloves','Gauntlets','Wraps','Mitts','Bracers'],
  boots:    ['Boots','Greaves','Sandals','Treads','Shoes'],
  belt:     ['Belt','Sash','Girdle','Cord','Strap'],
  ring:     ['Ring','Band','Signet','Loop','Seal'],
  necklace: ['Necklace','Amulet','Pendant','Chain','Choker'],
  offhand:  ['Shield','Buckler','Tome','Orb','Quiver'],
};

export const ITEM_PREFIXES = ['Ancient','Dark','Shadow','Crimson','Void','Blazing','Frozen','Storm','Golden','Cursed','Divine','Abyssal'];

const SLOT_STAT_WEIGHTS = {
  weapon:   { attack: 0.7, critChance: 0.15, speed: 0.15 },
  helmet:   { defense: 0.5, maxHp: 0.35, str: 0.15 },
  chest:    { defense: 0.6, maxHp: 0.4 },
  gloves:   { attack: 0.4, critChance: 0.3, agi: 0.3 },
  boots:    { agi: 0.5, defense: 0.3, dodge: 0.2 },
  belt:     { maxHp: 0.4, defense: 0.3, str: 0.3 },
  ring:     { luck: 0.4, critChance: 0.3, attack: 0.3 },
  necklace: { int: 0.4, attack: 0.3, maxHp: 0.3 },
  offhand:  { defense: 0.6, maxHp: 0.2, str: 0.2 },
};

let _idCounter = Date.now();
export const genId = () => `item_${_idCounter++}_${Math.random().toString(36).slice(2,7)}`;

export function rollRarity(luckBonus = 0) {
  const roll = Math.random();
  const adj = luckBonus * 0.002;
  if (roll < 0.01 + adj * 3) return 'mythic';
  if (roll < 0.05 + adj * 2) return 'legendary';
  if (roll < 0.15 + adj) return 'epic';
  if (roll < 0.40 + adj * 0.5) return 'rare';
  return 'common';
}

export function generateItem(slot, floor = 1, dungeonMult = 1, forcedRarity = null) {
  const rarity = forcedRarity || rollRarity();
  const rarMult = RARITY_CONFIG[rarity].multiplier;
  const basePower = (5 + floor * 2) * dungeonMult * rarMult;

  const prefix = ITEM_PREFIXES[Math.floor(Math.random() * ITEM_PREFIXES.length)];
  const baseName = ITEM_NAMES[slot][Math.floor(Math.random() * ITEM_NAMES[slot].length)];

  const weights = SLOT_STAT_WEIGHTS[slot];
  const stats = {};
  for (const [stat, weight] of Object.entries(weights)) {
    const val = Math.round(basePower * weight * (0.8 + Math.random() * 0.4));
    if (val > 0) stats[stat] = val;
  }

  return {
    id: genId(),
    name: `${prefix} ${baseName}`,
    slot,
    rarity,
    stats,
    refineLevel: 0,
    acquiredAt: Date.now(),
  };
}

export function generateEnemy(floor, dungeonId) {
  const dungeon = DUNGEON_DATA[dungeonId];
  const mult = dungeon.enemyMult;
  const isBoss = floor % 10 === 0;
  const names = isBoss ? dungeon.bossNames : dungeon.enemies;
  const name = names[Math.floor(Math.random() * names.length)];
  const bossM = isBoss ? 3 : 1;

  return {
    name: isBoss ? `👑 ${name}` : name,
    isBoss,
    hp: Math.round((20 + floor * 5) * mult * bossM),
    maxHp: Math.round((20 + floor * 5) * mult * bossM),
    attack: Math.round((3 + floor * 1.5) * mult * (isBoss ? 1.5 : 1)),
    defense: Math.round((1 + floor * 0.5) * mult * (isBoss ? 2 : 1)),
    exp: Math.round((10 + floor * 3) * mult * bossM),
    gold: Math.round((5 + floor * 2) * mult * bossM),
  };
}

export function calcPlayerDamage(stats, equippedStats) {
  const totalStr = stats.str + (equippedStats.str || 0);
  const totalInt = stats.int + (equippedStats.int || 0);
  const totalAtk = equippedStats.attack || 0;
  const base = Math.max(totalStr, totalInt) * 2 + totalAtk;
  return Math.round(base * (0.9 + Math.random() * 0.2));
}

export function calcCritChance(luck, equippedStats) {
  return Math.min(0.75, 0.05 + (luck + (equippedStats.luck || 0)) * 0.005 + (equippedStats.critChance || 0) * 0.01);
}

export function calcDodgeChance(agi, equippedStats) {
  return Math.min(0.60, (agi + (equippedStats.agi || 0)) * 0.003 + (equippedStats.dodge || 0) * 0.01);
}

export function calcAttackInterval(agi, equippedStats, speed) {
  const totalAgi = agi + (equippedStats.agi || 0) + (equippedStats.speed || 0);
  const base = Math.max(400, 1200 - totalAgi * 15);
  return Math.round(base / speed);
}

export function calcPlayerHp(vit, level, equippedStats, classHp) {
  return classHp + (vit + (equippedStats.vit || 0)) * 10 + level * 5 + (equippedStats.maxHp || 0);
}

export function calcExpToNext(level) {
  return Math.round(100 * Math.pow(1.1, level - 1));
}

export function getEquippedStats(equipped, items) {
  const stats = {};
  for (const slot of EQUIPMENT_SLOTS) {
    const itemId = equipped[slot];
    if (!itemId) continue;
    const item = items.find(i => i.id === itemId);
    if (!item) continue;
    const refineMult = 1 + item.refineLevel * 0.08;
    for (const [stat, val] of Object.entries(item.stats)) {
      stats[stat] = (stats[stat] || 0) + Math.round(val * refineMult);
    }
  }
  return stats;
}

export const REFINE_TABLE = [
  { cost: 100,   stones: 1,  success: 0.95, canDowngrade: false },
  { cost: 200,   stones: 2,  success: 0.90, canDowngrade: false },
  { cost: 400,   stones: 3,  success: 0.85, canDowngrade: false },
  { cost: 600,   stones: 5,  success: 0.80, canDowngrade: false },
  { cost: 1000,  stones: 7,  success: 0.75, canDowngrade: false },
  { cost: 1500,  stones: 10, success: 0.65, canDowngrade: false },
  { cost: 2000,  stones: 12, success: 0.60, canDowngrade: false },
  { cost: 3000,  stones: 15, success: 0.55, canDowngrade: false },
  { cost: 4000,  stones: 20, success: 0.50, canDowngrade: false },
  { cost: 5000,  stones: 25, success: 0.45, canDowngrade: false },
  { cost: 7000,  stones: 30, success: 0.40, canDowngrade: true  },
  { cost: 10000, stones: 40, success: 0.35, canDowngrade: true  },
  { cost: 15000, stones: 50, success: 0.30, canDowngrade: true  },
  { cost: 20000, stones: 65, success: 0.25, canDowngrade: true  },
  { cost: 30000, stones: 80, success: 0.20, canDowngrade: true  },
];

export const SHOP_ITEM_POOL = [
  { name: 'Health Potion', type: 'consumable', icon: '🧪', effect: 'restore_hp', value: 50, basePrice: 80 },
  { name: 'Refine Stone', type: 'material', icon: '💎', effect: 'refine_stone', value: 1, basePrice: 150 },
  { name: 'Mega Stone', type: 'material', icon: '💠', effect: 'refine_stone', value: 5, basePrice: 600 },
  { name: 'Exp Scroll', type: 'consumable', icon: '📜', effect: 'give_exp', value: 500, basePrice: 200 },
  { name: 'Gold Pouch', type: 'consumable', icon: '👝', effect: 'give_gold', value: 300, basePrice: 180 },
];

export function generateShopSlots(floor = 1, dungeonId = 'forest', playerLuck = 5) {
  const slots = [];
  const numEquip = 4;
  const numConsumable = 2;
  const dungeonMult = DUNGEON_DATA[dungeonId]?.enemyMult || 1;

  for (let i = 0; i < numEquip; i++) {
    const slotTypes = EQUIPMENT_SLOTS;
    const slot = slotTypes[Math.floor(Math.random() * slotTypes.length)];
    const rarity = rollRarity(playerLuck);
    const item = generateItem(slot, floor, dungeonMult, rarity);
    const rarMult = RARITY_CONFIG[rarity].multiplier;
    const price = Math.round((50 + floor * 10) * rarMult * dungeonMult);
    slots.push({ ...item, price, shopId: genId() });
  }

  for (let i = 0; i < numConsumable; i++) {
    const pool = SHOP_ITEM_POOL;
    const template = pool[Math.floor(Math.random() * pool.length)];
    const price = Math.round(template.basePrice * (1 + floor * 0.05));
    slots.push({ ...template, id: genId(), shopId: genId(), price });
  }

  return slots;
}
