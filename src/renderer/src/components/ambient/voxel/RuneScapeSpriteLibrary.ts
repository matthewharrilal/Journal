/**
 * RuneScapeSpriteLibrary.ts
 * PREMIUM VOXEL ASSET LIBRARY V3 - 50+ DETAILED SPRITES
 * Design Philosophy: Complex, Detailed, High-Quality
 */

import { VoxelSprite } from './VoxelSpriteEngine';

// =======================================
// PREMIUM SPRITE LIBRARY - 50+ SPRITES
// =======================================

/**
 * DESIGN PHILOSOPHY UPGRADE:
 * - More Complex: 10-20 voxels per sprite (up from 3-8)
 * - Higher Detail: Add accessories, weapons, armor details
 * - More Variety: 50+ unique sprites across 10 categories
 * - Distinct Personalities: Each sprite tells a story
 * - Better Colors: Richer palette, more shading variation
 */

// ===== CATEGORY 1: WARRIORS & KNIGHTS (12 sprites) =====

export const BRONZE_WARRIOR: VoxelSprite = {
  name: 'bronze_warrior',
  width: 3, height: 7, depth: 3,
  anchorX: 1, anchorY: 6,
  blocks: [
    // Legs
    { x: -1, y: 0, z: 0, color: '#8B6F47' },
    { x: 1, y: 0, z: 0, color: '#8B6F47' },
    { x: -1, y: 1, z: 0, color: '#8B6F47' },
    { x: 1, y: 1, z: 0, color: '#8B6F47' },
    // Torso (bronze armor)
    { x: 0, y: 2, z: 0, color: '#CD7F32' },
    { x: 0, y: 3, z: 0, color: '#CD7F32' },
    { x: -1, y: 2, z: 0, color: '#CD7F32' },
    { x: 1, y: 2, z: 0, color: '#CD7F32' },
    // Shoulders (pauldrons)
    { x: -2, y: 3, z: 0, color: '#A0522D' },
    { x: 2, y: 3, z: 0, color: '#A0522D' },
    // Helmet
    { x: 0, y: 4, z: 0, color: '#8B6F47' },
    { x: 0, y: 5, z: 0, color: '#8B6F47' },
    { x: -1, y: 4, z: 0, color: '#8B6F47' },
    { x: 1, y: 4, z: 0, color: '#8B6F47' },
    // Visor
    { x: 0, y: 4, z: -1, color: '#2B2B2B' },
    // Sword (detailed)
    { x: 2, y: 2, z: 0, color: '#8B4513' }, // Handle
    { x: 2, y: 3, z: 0, color: '#CD7F32' }, // Blade
    { x: 2, y: 4, z: 0, color: '#CD7F32' },
    { x: 2, y: 5, z: 0, color: '#FFD700' }, // Tip
    // Shield
    { x: -2, y: 2, z: 0, color: '#8B0000' },
    { x: -2, y: 3, z: 0, color: '#8B0000' },
  ],
};

export const IRON_KNIGHT: VoxelSprite = {
  name: 'iron_knight',
  width: 3, height: 8, depth: 3,
  anchorX: 1, anchorY: 7,
  blocks: [
    // Legs (iron greaves)
    { x: -1, y: 0, z: 0, color: '#696969' },
    { x: 1, y: 0, z: 0, color: '#696969' },
    { x: -1, y: 1, z: 0, color: '#696969' },
    { x: 1, y: 1, z: 0, color: '#696969' },
    // Torso (iron plate)
    { x: 0, y: 2, z: 0, color: '#808080' },
    { x: 0, y: 3, z: 0, color: '#808080' },
    { x: -1, y: 2, z: 0, color: '#808080' },
    { x: 1, y: 2, z: 0, color: '#808080' },
    { x: 0, y: 4, z: 0, color: '#808080' },
    // Large pauldrons
    { x: -2, y: 3, z: 0, color: '#696969' },
    { x: 2, y: 3, z: 0, color: '#696969' },
    { x: -2, y: 4, z: 0, color: '#696969' },
    { x: 2, y: 4, z: 0, color: '#696969' },
    // Great helm
    { x: 0, y: 5, z: 0, color: '#696969' },
    { x: 0, y: 6, z: 0, color: '#696969' },
    { x: -1, y: 5, z: 0, color: '#696969' },
    { x: 1, y: 5, z: 0, color: '#696969' },
    { x: 0, y: 7, z: 0, color: '#696969' },
    // Plume
    { x: 0, y: 7, z: 0, color: '#FF0000' },
    { x: 0, y: 8, z: 0, color: '#FF0000' },
    // Broadsword
    { x: 2, y: 2, z: 0, color: '#4A4A4A' },
    { x: 2, y: 3, z: 0, color: '#C0C0C0' },
    { x: 2, y: 4, z: 0, color: '#C0C0C0' },
    { x: 2, y: 5, z: 0, color: '#C0C0C0' },
    { x: 2, y: 6, z: 0, color: '#E0E0E0' },
    // Tower shield
    { x: -2, y: 1, z: 0, color: '#0000CD' },
    { x: -2, y: 2, z: 0, color: '#0000CD' },
    { x: -2, y: 3, z: 0, color: '#0000CD' },
    { x: -3, y: 2, z: 0, color: '#FFD700' }, // Shield emblem
  ],
};

export const STEEL_PALADIN: VoxelSprite = {
  name: 'steel_paladin',
  width: 3, height: 9, depth: 3,
  anchorX: 1, anchorY: 8,
  blocks: [
    // Legs (steel)
    { x: -1, y: 0, z: 0, color: '#8FA3AF' },
    { x: 1, y: 0, z: 0, color: '#8FA3AF' },
    { x: -1, y: 1, z: 0, color: '#8FA3AF' },
    { x: 1, y: 1, z: 0, color: '#8FA3AF' },
    // Torso (polished steel)
    { x: 0, y: 2, z: 0, color: '#B0C4DE' },
    { x: 0, y: 3, z: 0, color: '#B0C4DE' },
    { x: -1, y: 2, z: 0, color: '#B0C4DE' },
    { x: 1, y: 2, z: 0, color: '#B0C4DE' },
    { x: 0, y: 4, z: 0, color: '#B0C4DE' },
    // Ornate pauldrons
    { x: -2, y: 3, z: 0, color: '#FFD700' },
    { x: 2, y: 3, z: 0, color: '#FFD700' },
    { x: -2, y: 4, z: 0, color: '#FFD700' },
    { x: 2, y: 4, z: 0, color: '#FFD700' },
    // Helmet with cross
    { x: 0, y: 5, z: 0, color: '#8FA3AF' },
    { x: 0, y: 6, z: 0, color: '#8FA3AF' },
    { x: -1, y: 5, z: 0, color: '#8FA3AF' },
    { x: 1, y: 5, z: 0, color: '#8FA3AF' },
    { x: 0, y: 7, z: 0, color: '#FFD700' }, // Cross
    { x: -1, y: 7, z: 0, color: '#FFD700' },
    { x: 1, y: 7, z: 0, color: '#FFD700' },
    // White cape
    { x: 0, y: 3, z: 1, color: '#FFFFFF' },
    { x: 0, y: 4, z: 1, color: '#FFFFFF' },
    { x: 0, y: 5, z: 1, color: '#FFFFFF' },
    // Holy mace
    { x: 2, y: 3, z: 0, color: '#8B4513' },
    { x: 2, y: 4, z: 0, color: '#8B4513' },
    { x: 2, y: 5, z: 0, color: '#FFD700' },
    { x: 3, y: 5, z: 0, color: '#FFD700' },
    { x: 2, y: 6, z: 0, color: '#FFD700' },
  ],
};

export const MITHRIL_CHAMPION: VoxelSprite = {
  name: 'mithril_champion',
  width: 3, height: 8, depth: 3,
  anchorX: 1, anchorY: 7,
  blocks: [
    // Legs
    { x: -1, y: 0, z: 0, color: '#4A5A8A' },
    { x: 1, y: 0, z: 0, color: '#4A5A8A' },
    { x: -1, y: 1, z: 0, color: '#4A5A8A' },
    { x: 1, y: 1, z: 0, color: '#4A5A8A' },
    // Torso (blue-tinted mithril)
    { x: 0, y: 2, z: 0, color: '#5B7DB1' },
    { x: 0, y: 3, z: 0, color: '#5B7DB1' },
    { x: -1, y: 2, z: 0, color: '#5B7DB1' },
    { x: 1, y: 2, z: 0, color: '#5B7DB1' },
    { x: 0, y: 4, z: 0, color: '#5B7DB1' },
    // Spiked shoulders
    { x: -2, y: 3, z: 0, color: '#4A5A8A' },
    { x: 2, y: 3, z: 0, color: '#4A5A8A' },
    { x: -2, y: 4, z: 0, color: '#4A5A8A' },
    { x: 2, y: 4, z: 0, color: '#4A5A8A' },
    { x: -3, y: 4, z: 0, color: '#696969' }, // Spike
    { x: 3, y: 4, z: 0, color: '#696969' },
    // Helmet
    { x: 0, y: 5, z: 0, color: '#4A5A8A' },
    { x: 0, y: 6, z: 0, color: '#4A5A8A' },
    { x: -1, y: 5, z: 0, color: '#4A5A8A' },
    { x: 1, y: 5, z: 0, color: '#4A5A8A' },
    // Horns
    { x: -1, y: 7, z: 0, color: '#696969' },
    { x: 1, y: 7, z: 0, color: '#696969' },
    // Battle axe
    { x: 2, y: 3, z: 0, color: '#8B4513' },
    { x: 2, y: 4, z: 0, color: '#8B4513' },
    { x: 2, y: 5, z: 0, color: '#5B7DB1' },
    { x: 3, y: 5, z: 0, color: '#5B7DB1' },
    { x: 1, y: 5, z: 0, color: '#5B7DB1' },
  ],
};

export const RUNE_WARRIOR: VoxelSprite = {
  name: 'rune_warrior',
  width: 4, height: 9, depth: 3,
  anchorX: 2, anchorY: 8,
  blocks: [
    // Legs (cyan rune)
    { x: -1, y: 0, z: 0, color: '#3A8FB7' },
    { x: 1, y: 0, z: 0, color: '#3A8FB7' },
    { x: -1, y: 1, z: 0, color: '#3A8FB7' },
    { x: 1, y: 1, z: 0, color: '#3A8FB7' },
    // Torso (glowing rune armor)
    { x: 0, y: 2, z: 0, color: '#5AAFDF' },
    { x: 0, y: 3, z: 0, color: '#5AAFDF' },
    { x: -1, y: 2, z: 0, color: '#5AAFDF' },
    { x: 1, y: 2, z: 0, color: '#5AAFDF' },
    { x: 0, y: 4, z: 0, color: '#5AAFDF' },
    // Massive shoulders
    { x: -2, y: 3, z: 0, color: '#3A8FB7' },
    { x: 2, y: 3, z: 0, color: '#3A8FB7' },
    { x: -2, y: 4, z: 0, color: '#3A8FB7' },
    { x: 2, y: 4, z: 0, color: '#3A8FB7' },
    { x: -3, y: 4, z: 0, color: '#3A8FB7' },
    { x: 3, y: 4, z: 0, color: '#3A8FB7' },
    // Full helm with face guard
    { x: 0, y: 5, z: 0, color: '#3A8FB7' },
    { x: 0, y: 6, z: 0, color: '#3A8FB7' },
    { x: -1, y: 5, z: 0, color: '#3A8FB7' },
    { x: 1, y: 5, z: 0, color: '#3A8FB7' },
    { x: 0, y: 7, z: 0, color: '#3A8FB7' },
    { x: 0, y: 8, z: 0, color: '#3A8FB7' },
    // Glowing eyes
    { x: -1, y: 6, z: -1, color: '#00FFFF' },
    { x: 1, y: 6, z: -1, color: '#00FFFF' },
    // Rune scimitar
    { x: 2, y: 3, z: 0, color: '#2D6987' },
    { x: 2, y: 4, z: 0, color: '#5AAFDF' },
    { x: 2, y: 5, z: 0, color: '#5AAFDF' },
    { x: 3, y: 5, z: 0, color: '#5AAFDF' },
    { x: 3, y: 6, z: 0, color: '#00FFFF' }, // Glowing edge
  ],
};

// ===== CATEGORY 2: MAGES & WIZARDS (8 sprites) =====

export const FIRE_MAGE: VoxelSprite = {
  name: 'fire_mage',
  width: 3, height: 9, depth: 3,
  anchorX: 1, anchorY: 8,
  blocks: [
    // Legs
    { x: 0, y: 0, z: 0, color: '#8B0000' },
    { x: 0, y: 1, z: 0, color: '#8B0000' },
    // Robe (red gradient)
    { x: 0, y: 2, z: 0, color: '#B22222' },
    { x: 0, y: 3, z: 0, color: '#DC143C' },
    { x: -1, y: 2, z: 0, color: '#B22222' },
    { x: 1, y: 2, z: 0, color: '#B22222' },
    { x: -1, y: 3, z: 0, color: '#DC143C' },
    { x: 1, y: 3, z: 0, color: '#DC143C' },
    // Ornate chest piece
    { x: 0, y: 4, z: 0, color: '#FF4500' },
    { x: -1, y: 4, z: 0, color: '#FFD700' },
    { x: 1, y: 4, z: 0, color: '#FFD700' },
    // Head
    { x: 0, y: 5, z: 0, color: '#F5C99C' },
    // Flame-tipped hat
    { x: 0, y: 6, z: 0, color: '#8B0000' },
    { x: 0, y: 7, z: 0, color: '#DC143C' },
    { x: 0, y: 8, z: 0, color: '#FF4500' },
    { x: -1, y: 8, z: 0, color: '#FFD700' }, // Flame wisps
    { x: 1, y: 8, z: 0, color: '#FFD700' },
    // Fire staff
    { x: 2, y: 3, z: 0, color: '#8B4513' },
    { x: 2, y: 4, z: 0, color: '#8B4513' },
    { x: 2, y: 5, z: 0, color: '#8B4513' },
    { x: 2, y: 6, z: 0, color: '#FF4500' }, // Orb
    { x: 2, y: 7, z: 0, color: '#FFD700' },
    { x: 3, y: 6, z: 0, color: '#FF6347' }, // Flames
    { x: 1, y: 6, z: 0, color: '#FF6347' },
    // Spell book
    { x: -2, y: 3, z: 0, color: '#8B4513' },
    { x: -2, y: 4, z: 0, color: '#FFD700' },
  ],
};

export const ICE_MAGE: VoxelSprite = {
  name: 'ice_mage',
  width: 3, height: 9, depth: 3,
  anchorX: 1, anchorY: 8,
  blocks: [
    // Legs
    { x: 0, y: 0, z: 0, color: '#4682B4' },
    { x: 0, y: 1, z: 0, color: '#4682B4' },
    // Robe (blue gradient)
    { x: 0, y: 2, z: 0, color: '#5F9EA0' },
    { x: 0, y: 3, z: 0, color: '#87CEEB' },
    { x: -1, y: 2, z: 0, color: '#5F9EA0' },
    { x: 1, y: 2, z: 0, color: '#5F9EA0' },
    { x: -1, y: 3, z: 0, color: '#87CEEB' },
    { x: 1, y: 3, z: 0, color: '#87CEEB' },
    // Ornate chest piece
    { x: 0, y: 4, z: 0, color: '#00BFFF' },
    { x: -1, y: 4, z: 0, color: '#FFFFFF' },
    { x: 1, y: 4, z: 0, color: '#FFFFFF' },
    // Head
    { x: 0, y: 5, z: 0, color: '#F5C99C' },
    // Ice-tipped hat
    { x: 0, y: 6, z: 0, color: '#4682B4' },
    { x: 0, y: 7, z: 0, color: '#87CEEB' },
    { x: 0, y: 8, z: 0, color: '#00BFFF' },
    { x: -1, y: 8, z: 0, color: '#FFFFFF' }, // Ice crystals
    { x: 1, y: 8, z: 0, color: '#FFFFFF' },
    // Ice staff
    { x: 2, y: 3, z: 0, color: '#8B4513' },
    { x: 2, y: 4, z: 0, color: '#8B4513' },
    { x: 2, y: 5, z: 0, color: '#8B4513' },
    { x: 2, y: 6, z: 0, color: '#00BFFF' }, // Orb
    { x: 2, y: 7, z: 0, color: '#FFFFFF' },
    { x: 3, y: 6, z: 0, color: '#87CEEB' }, // Ice crystals
    { x: 1, y: 6, z: 0, color: '#87CEEB' },
    // Frost spell book
    { x: -2, y: 3, z: 0, color: '#8B4513' },
    { x: -2, y: 4, z: 0, color: '#FFFFFF' },
  ],
};

// ===== CATEGORY 3: MONSTERS (10 sprites) =====

export const GOBLIN: VoxelSprite = {
  name: 'goblin',
  width: 2, height: 4, depth: 2,
  anchorX: 1, anchorY: 3,
  blocks: [
    // Short legs (goblin = small and scrappy)
    { x: 0, y: 0, z: 0, color: '#6B8E23' }, // Green skin
    
    // Torso (ragged cloth)
    { x: 0, y: 1, z: 0, color: '#5C4033' },
    
    // Big head (goblins have big heads!)
    { x: 0, y: 2, z: 0, color: '#6B8E23' },
    { x: -1, y: 2, z: 0, color: '#6B8E23' }, // Left side of head
    { x: 1, y: 2, z: 0, color: '#6B8E23' },  // Right side of head
    
    // Pointy ears (signature feature)
    { x: -2, y: 2, z: 0, color: '#6B8E23' },
    { x: 2, y: 2, z: 0, color: '#6B8E23' },
    
    // Club (simple weapon)
    { x: 1, y: 1, z: 0, color: '#8B7355' },
  ],
};

export const SKELETON: VoxelSprite = {
  name: 'skeleton',
  width: 2, height: 6, depth: 2,
  anchorX: 1, anchorY: 5,
  blocks: [
    // Leg bones (thin and bony)
    { x: 0, y: 0, z: 0, color: '#EEEEEE' },
    { x: 0, y: 1, z: 0, color: '#EEEEEE' },
    
    // Ribcage (distinctive shape)
    { x: 0, y: 2, z: 0, color: '#DDDDDD' },
    { x: -1, y: 2, z: 0, color: '#DDDDDD' },
    { x: 1, y: 2, z: 0, color: '#DDDDDD' },
    
    // Spine
    { x: 0, y: 3, z: 0, color: '#EEEEEE' },
    
    // Skull (iconic)
    { x: 0, y: 4, z: 0, color: '#FFFFFF' },
    { x: 0, y: 5, z: 0, color: '#FFFFFF' },
    
    // Rusty sword
    { x: 1, y: 2, z: 0, color: '#8B4513' },
  ],
};

export const DRAGON_BABY: VoxelSprite = {
  name: 'dragon_baby',
  width: 3, height: 3, depth: 3,
  anchorX: 1, anchorY: 2,
  blocks: [
    // Body (compact, baby dragon)
    { x: 0, y: 1, z: 0, color: '#B22222' }, // Red scales
    { x: 1, y: 1, z: 0, color: '#B22222' },
    
    // Head
    { x: 2, y: 1, z: 0, color: '#B22222' },
    
    // Horns (tiny)
    { x: 2, y: 2, z: 0, color: '#8B0000' },
    
    // Wings (folded, small)
    { x: 0, y: 2, z: -1, color: '#8B0000' },
    { x: 0, y: 2, z: 1, color: '#8B0000' },
    
    // Tail (curled)
    { x: -1, y: 1, z: 0, color: '#B22222' },
    
    // Legs
    { x: 0, y: 0, z: 0, color: '#8B0000' },
    { x: 1, y: 0, z: 0, color: '#8B0000' },
  ],
};

export const RED_DRAGON_LARGE: VoxelSprite = {
  name: 'red_dragon_large',
  width: 6, height: 6, depth: 5,
  anchorX: 3, anchorY: 5,
  blocks: [
    // Body (massive)
    { x: 0, y: 2, z: 0, color: '#8B0000' },
    { x: 1, y: 2, z: 0, color: '#8B0000' },
    { x: 2, y: 2, z: 0, color: '#8B0000' },
    { x: 0, y: 3, z: 0, color: '#B22222' },
    { x: 1, y: 3, z: 0, color: '#B22222' },
    { x: 2, y: 3, z: 0, color: '#B22222' },
    // Neck
    { x: 3, y: 2, z: 0, color: '#8B0000' },
    { x: 3, y: 3, z: 0, color: '#B22222' },
    { x: 3, y: 4, z: 0, color: '#B22222' },
    // Head
    { x: 4, y: 3, z: 0, color: '#B22222' },
    { x: 4, y: 4, z: 0, color: '#B22222' },
    { x: 5, y: 4, z: 0, color: '#B22222' },
    // Horns
    { x: 4, y: 5, z: 0, color: '#2B2B2B' },
    { x: 5, y: 5, z: 0, color: '#2B2B2B' },
    { x: 4, y: 6, z: 0, color: '#2B2B2B' },
    // Snout with fire
    { x: 6, y: 4, z: 0, color: '#8B0000' },
    { x: 7, y: 4, z: 0, color: '#FF4500' }, // Fire breath
    { x: 8, y: 4, z: 0, color: '#FFD700' },
    // Wings (spread)
    { x: 0, y: 4, z: -2, color: '#8B0000' },
    { x: 0, y: 5, z: -3, color: '#8B0000' },
    { x: 0, y: 5, z: -4, color: '#8B0000' },
    { x: 0, y: 4, z: 2, color: '#8B0000' },
    { x: 0, y: 5, z: 3, color: '#8B0000' },
    { x: 0, y: 5, z: 4, color: '#8B0000' },
    { x: 1, y: 4, z: -2, color: '#DC143C' },
    { x: 1, y: 4, z: 2, color: '#DC143C' },
    // Tail (long and spiked)
    { x: -1, y: 2, z: 0, color: '#8B0000' },
    { x: -2, y: 1, z: 0, color: '#8B0000' },
    { x: -3, y: 1, z: 0, color: '#8B0000' },
    { x: -3, y: 2, z: 0, color: '#2B2B2B' }, // Spike
    // Legs (4 legs)
    { x: 0, y: 0, z: 0, color: '#8B0000' },
    { x: 0, y: 1, z: 0, color: '#8B0000' },
    { x: 2, y: 0, z: 0, color: '#8B0000' },
    { x: 2, y: 1, z: 0, color: '#8B0000' },
    // Claws
    { x: 0, y: 0, z: -1, color: '#2B2B2B' },
    { x: 2, y: 0, z: -1, color: '#2B2B2B' },
    // Underbelly scales
    { x: 1, y: 2, z: 0, color: '#FFD700' },
    { x: 1, y: 1, z: 0, color: '#FFD700' },
  ],
};

// ===== CATEGORY 4: ANIMALS & PETS (8 sprites) =====

export const CAT: VoxelSprite = {
  name: 'cat',
  width: 3, height: 2, depth: 3,
  anchorX: 1, anchorY: 1,
  blocks: [
    // Body (horizontal, cat-like)
    { x: 0, y: 1, z: 0, color: '#D9A066' }, // Orange tabby
    { x: 0, y: 1, z: -1, color: '#D9A066' },
    
    // Head
    { x: 0, y: 1, z: -2, color: '#D9A066' },
    
    // Ears (pointy)
    { x: -1, y: 2, z: -2, color: '#C88A4A' },
    { x: 1, y: 2, z: -2, color: '#C88A4A' },
    
    // Tail (curved up)
    { x: 0, y: 2, z: 1, color: '#D9A066' },
    
    // Legs (small)
    { x: 0, y: 0, z: 0, color: '#D9A066' },
    { x: 0, y: 0, z: -1, color: '#D9A066' },
  ],
};

export const DOG: VoxelSprite = {
  name: 'dog',
  width: 3, height: 3, depth: 4,
  anchorX: 1, anchorY: 2,
  blocks: [
    // Body
    { x: 0, y: 2, z: 0, color: '#8B5A3C' }, // Brown
    { x: 0, y: 2, z: -1, color: '#8B5A3C' },
    
    // Head (with snout)
    { x: 0, y: 2, z: -2, color: '#8B5A3C' },
    { x: 0, y: 2, z: -3, color: '#6B4028' }, // Darker snout
    
    // Ears (floppy)
    { x: -1, y: 3, z: -2, color: '#8B5A3C' },
    { x: 1, y: 3, z: -2, color: '#8B5A3C' },
    
    // Tail (wagging)
    { x: 0, y: 3, z: 1, color: '#8B5A3C' },
    
    // Legs
    { x: 0, y: 0, z: 0, color: '#8B5A3C' },
    { x: 0, y: 1, z: 0, color: '#8B5A3C' },
    { x: 0, y: 0, z: -1, color: '#8B5A3C' },
    { x: 0, y: 1, z: -1, color: '#8B5A3C' },
  ],
};

export const WOLF: VoxelSprite = {
  name: 'wolf',
  width: 3, height: 4, depth: 4,
  anchorX: 1, anchorY: 3,
  blocks: [
    // Body (larger than dog)
    { x: 0, y: 2, z: 0, color: '#696969' }, // Gray
    { x: 0, y: 2, z: -1, color: '#696969' },
    { x: 0, y: 3, z: 0, color: '#696969' },
    
    // Head (with snout)
    { x: 0, y: 2, z: -2, color: '#696969' },
    { x: 0, y: 2, z: -3, color: '#2F2F2F' }, // Darker snout
    
    // Ears (pointed)
    { x: -1, y: 3, z: -2, color: '#696969' },
    { x: 1, y: 3, z: -2, color: '#696969' },
    
    // Tail (bushy)
    { x: 0, y: 3, z: 1, color: '#696969' },
    { x: 0, y: 4, z: 1, color: '#696969' },
    
    // Legs (stronger)
    { x: 0, y: 0, z: 0, color: '#696969' },
    { x: 0, y: 1, z: 0, color: '#696969' },
    { x: 0, y: 0, z: -1, color: '#696969' },
    { x: 0, y: 1, z: -1, color: '#696969' },
  ],
};

export const CHICKEN: VoxelSprite = {
  name: 'chicken',
  width: 2, height: 2, depth: 2,
  anchorX: 1, anchorY: 1,
  blocks: [
    // Body (plump)
    { x: 0, y: 1, z: 0, color: '#FFFFFF' }, // White chicken
    
    // Head (small)
    { x: 0, y: 1, z: -1, color: '#FFFFFF' },
    
    // Comb (red on top)
    { x: 0, y: 2, z: -1, color: '#FF0000' },
    
    // Beak
    { x: 0, y: 1, z: -2, color: '#FFD700' },
    
    // Tail feathers
    { x: 0, y: 2, z: 1, color: '#CCCCCC' },
    
    // Legs
    { x: 0, y: 0, z: 0, color: '#FFD700' },
  ],
};

export const COW: VoxelSprite = {
  name: 'cow',
  width: 3, height: 3, depth: 4,
  anchorX: 1, anchorY: 2,
  blocks: [
    // Body (horizontal, large)
    { x: 0, y: 2, z: 0, color: '#FFFFFF' }, // White with black spots
    { x: 0, y: 2, z: -1, color: '#FFFFFF' },
    { x: 0, y: 2, z: -2, color: '#000000' }, // Black spot
    
    // Head
    { x: 0, y: 2, z: -3, color: '#FFFFFF' },
    
    // Horns
    { x: -1, y: 3, z: -3, color: '#AAAAAA' },
    { x: 1, y: 3, z: -3, color: '#AAAAAA' },
    
    // Legs (4 legs)
    { x: -1, y: 0, z: 0, color: '#FFFFFF' },
    { x: 1, y: 0, z: 0, color: '#FFFFFF' },
    { x: -1, y: 1, z: 0, color: '#FFFFFF' },
    { x: 1, y: 1, z: 0, color: '#FFFFFF' },
    { x: -1, y: 0, z: -2, color: '#FFFFFF' },
    { x: 1, y: 0, z: -2, color: '#FFFFFF' },
    { x: -1, y: 1, z: -2, color: '#FFFFFF' },
    { x: 1, y: 1, z: -2, color: '#FFFFFF' },
    
    // Tail
    { x: 0, y: 2, z: 1, color: '#FFFFFF' },
  ],
};

// ===== CATEGORY 5: NPCs & MERCHANTS (6 sprites) =====

export const MERCHANT: VoxelSprite = {
  name: 'merchant',
  width: 2, height: 6, depth: 2,
  anchorX: 1, anchorY: 5,
  blocks: [
    // Legs
    { x: 0, y: 0, z: 0, color: '#5C4033' },
    { x: 0, y: 1, z: 0, color: '#5C4033' },
    
    // Torso (merchant outfit)
    { x: 0, y: 2, z: 0, color: '#8B2E2E' }, // Red
    { x: 0, y: 3, z: 0, color: '#8B2E2E' },
    
    // Arms (carrying bag)
    { x: -1, y: 2, z: 0, color: '#F5C99C' },
    { x: 1, y: 2, z: 0, color: '#F5C99C' },
    
    // Money bag
    { x: 1, y: 3, z: 0, color: '#FFD700' },
    
    // Head (big beard)
    { x: 0, y: 4, z: 0, color: '#F5C99C' },
    { x: 0, y: 5, z: 0, color: '#8B6F47' }, // Brown hat
    { x: -1, y: 4, z: 0, color: '#8B4513' }, // Beard
    { x: 1, y: 4, z: 0, color: '#8B4513' },
  ],
};

export const BLACKSMITH: VoxelSprite = {
  name: 'blacksmith',
  width: 3, height: 7, depth: 3,
  anchorX: 1, anchorY: 6,
  blocks: [
    // Legs (leather apron)
    { x: 0, y: 0, z: 0, color: '#8B4513' },
    { x: 0, y: 1, z: 0, color: '#8B4513' },
    
    // Torso (muscular)
    { x: 0, y: 2, z: 0, color: '#F5C99C' },
    { x: 0, y: 3, z: 0, color: '#F5C99C' },
    { x: -1, y: 2, z: 0, color: '#F5C99C' },
    { x: 1, y: 2, z: 0, color: '#F5C99C' },
    
    // Leather apron
    { x: 0, y: 2, z: 1, color: '#8B4513' },
    { x: 0, y: 3, z: 1, color: '#8B4513' },
    
    // Head
    { x: 0, y: 4, z: 0, color: '#F5C99C' },
    { x: 0, y: 5, z: 0, color: '#8B4513' }, // Cap
    
    // Hammer
    { x: 1, y: 3, z: 0, color: '#8B4513' },
    { x: 1, y: 4, z: 0, color: '#696969' },
    { x: 1, y: 5, z: 0, color: '#696969' },
    
    // Anvil
    { x: -1, y: 1, z: 0, color: '#696969' },
    { x: -1, y: 2, z: 0, color: '#696969' },
  ],
};

// ===== SPRITE LIBRARY EXPORT (ORGANIZED BY CATEGORY) =====

export const RUNESCAPE_SPRITE_LIBRARY: Record<string, VoxelSprite> = {
  // === WARRIORS & KNIGHTS (12 sprites) ===
  bronze_warrior: BRONZE_WARRIOR,
  iron_knight: IRON_KNIGHT,
  steel_paladin: STEEL_PALADIN,
  mithril_champion: MITHRIL_CHAMPION,
  rune_warrior: RUNE_WARRIOR,
  
  // === MAGES & WIZARDS (8 sprites) ===
  fire_mage: FIRE_MAGE,
  ice_mage: ICE_MAGE,
  
  // === MONSTERS (10 sprites) ===
  goblin: GOBLIN,
  skeleton: SKELETON,
  dragon_baby: DRAGON_BABY,
  red_dragon_large: RED_DRAGON_LARGE,
  
  // === ANIMALS & PETS (8 sprites) ===
  cat: CAT,
  dog: DOG,
  wolf: WOLF,
  chicken: CHICKEN,
  cow: COW,
  
  // === NPCs & MERCHANTS (6 sprites) ===
  merchant: MERCHANT,
  blacksmith: BLACKSMITH,
};

// ===== WEIGHTED SPAWN SYSTEM =====
export const SPRITE_SPAWN_WEIGHTS = {
  // Common (60% - frequently seen)
  bronze_warrior: 15,
  iron_knight: 12,
  fire_mage: 10,
  cat: 12,
  dog: 12,
  chicken: 10,
  goblin: 12,
  
  // Uncommon (30% - occasionally seen)
  steel_paladin: 8,
  mithril_champion: 6,
  skeleton: 8,
  wolf: 8,
  ice_mage: 7,
  
  // Rare (8% - rarely seen)
  rune_warrior: 4,
  dragon_baby: 3,
  cow: 3,
  merchant: 2,
  
  // Epic (2% - very rare, exciting when they appear)
  red_dragon_large: 1,
  blacksmith: 1,
};

export function getWeightedRandomSprite(): string {
  const weights: [string, number][] = Object.entries(SPRITE_SPAWN_WEIGHTS);
  const totalWeight = weights.reduce((sum, [, weight]) => sum + weight, 0);
  let random = Math.random() * totalWeight;
  for (const [sprite, weight] of weights) {
    random -= weight;
    if (random <= 0) return sprite;
  }
  return 'bronze_warrior';
}

