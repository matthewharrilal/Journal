import React, { useState, useEffect } from 'react';

export type DetectedMood = 'happy' | 'sad' | 'angry' | 'excited' | 'calm' | 'neutral';

interface MoodConfig {
  mood: DetectedMood;
  creatures: string[];
  effects: string[];
  colors: string[];
  intensity: 'low' | 'medium' | 'high' | 'very-high';
  description: string;
}

interface MoodDetectorProps {
  text: string;
  children: (mood: DetectedMood, config: MoodConfig) => React.ReactNode;
}

const MoodDetector: React.FC<MoodDetectorProps> = ({ text, children }) => {
  const [currentMood, setCurrentMood] = useState<DetectedMood>('neutral');
  const [currentConfig, setCurrentConfig] = useState<MoodConfig | null>(null);

  // Mood configurations
  const moodConfigs: MoodConfig[] = [
    {
      mood: 'happy',
      creatures: ['pixel-bird', 'tiny-dragon', 'pixel-fairy'],
      effects: ['sparkles', 'rainbow-shimmer'],
      colors: ['#FFFF55', '#55FF55', '#55FFFF'], // Bright colors
      intensity: 'high',
      description: 'Happy - Bright and cheerful animations',
    },
    {
      mood: 'sad',
      creatures: ['pixel-cat', 'skeleton', 'ghost'],
      effects: ['rain', 'slow-drifting-particles'],
      colors: ['#0000AA', '#00AAAA'], // Blue tones
      intensity: 'low',
      description: 'Sad - Gentle, melancholic animations',
    },
    {
      mood: 'angry',
      creatures: ['tiny-dragon', 'skeleton', 'dragon-lord'],
      effects: ['lightning-flash', 'ember-sparks'],
      colors: ['#FF5555', '#AA0000'], // Red tones
      intensity: 'high',
      description: 'Angry - Intense, fiery animations',
    },
    {
      mood: 'excited',
      creatures: ['pixel-bird', 'tiny-wizard', 'pixel-fairy'],
      effects: ['rapid-sparkles', 'comet-trails'],
      colors: ['#FF5555', '#FFFF55', '#55FF55'],
      intensity: 'very-high',
      description: 'Excited - Fast, energetic animations',
    },
    {
      mood: 'calm',
      creatures: ['pixel-cat', 'ghost'],
      effects: ['gentle-drift', 'soft-twinkles'],
      colors: ['#00AA00', '#00AAAA'], // Green/cyan
      intensity: 'low',
      description: 'Calm - Peaceful, slow animations',
    },
    {
      mood: 'neutral',
      creatures: ['pixel-cat', 'tiny-wizard'],
      effects: [],
      colors: ['#AAAAAA'], // Gray
      intensity: 'medium',
      description: 'Neutral - Balanced animations',
    },
  ];

  // Keyword patterns for mood detection
  const moodKeywords = {
    happy: [
      'happy', 'joy', 'excited', 'great', 'wonderful', 'amazing', 'fantastic',
      'love', 'loved', 'loving', 'smile', 'laugh', 'laughing', 'fun', 'funny',
      'awesome', 'brilliant', 'perfect', 'beautiful', 'gorgeous', 'delighted',
      'cheerful', 'bright', 'sunny', 'celebration', 'party', 'success', 'win',
      'achievement', 'accomplish', 'proud', 'grateful', 'thankful', 'blessed'
    ],
    sad: [
      'sad', 'sadness', 'depressed', 'down', 'blue', 'melancholy', 'gloomy',
      'cry', 'crying', 'tears', 'hurt', 'pain', 'suffering', 'struggle',
      'difficult', 'hard', 'tough', 'challenging', 'overwhelming', 'stressed',
      'worried', 'anxious', 'fear', 'afraid', 'scared', 'lonely', 'alone',
      'isolated', 'rejected', 'abandoned', 'lost', 'confused', 'hopeless',
      'disappointed', 'frustrated', 'upset', 'angry', 'mad', 'furious'
    ],
    angry: [
      'angry', 'mad', 'furious', 'rage', 'raging', 'frustrated', 'annoyed',
      'irritated', 'upset', 'pissed', 'fuming', 'livid', 'outraged', 'hate',
      'hated', 'hating', 'disgusted', 'sick', 'tired', 'exhausted', 'drained',
      'betrayed', 'cheated', 'lied', 'deceived', 'manipulated', 'used',
      'abused', 'hurt', 'wounded', 'damaged', 'broken', 'destroyed', 'ruined',
      'wasted', 'stupid', 'idiot', 'moron', 'dumb', 'foolish', 'ridiculous'
    ],
    excited: [
      'excited', 'thrilled', 'pumped', 'hyped', 'energized', 'ecstatic',
      'elated', 'euphoric', 'overjoyed', 'delirious', 'crazy', 'wild',
      'adrenaline', 'rush', 'high', 'buzz', 'electric', 'vibrant', 'alive',
      'unstoppable', 'invincible', 'powerful', 'strong', 'confident', 'bold',
      'daring', 'adventurous', 'explore', 'discover', 'new', 'fresh', 'start',
      'beginning', 'opportunity', 'chance', 'possibility', 'potential', 'future'
    ],
    calm: [
      'calm', 'peaceful', 'serene', 'tranquil', 'quiet', 'still', 'gentle',
      'soft', 'smooth', 'easy', 'relaxed', 'rested', 'refreshed', 'renewed',
      'centered', 'balanced', 'grounded', 'stable', 'secure', 'safe', 'warm',
      'comfortable', 'cozy', 'snug', 'content', 'satisfied', 'fulfilled',
      'complete', 'whole', 'healed', 'recovered', 'restored', 'renewed',
      'meditation', 'mindful', 'present', 'aware', 'conscious', 'awake'
    ]
  };

  // Analyze text for mood
  const analyzeMood = (text: string): DetectedMood => {
    if (!text || text.trim().length === 0) {
      return 'neutral';
    }

    const words = text.toLowerCase()
      .replace(/[^\w\s]/g, ' ') // Remove punctuation
      .split(/\s+/)
      .filter(word => word.length > 2); // Filter out short words

    const moodScores: Record<DetectedMood, number> = {
      happy: 0,
      sad: 0,
      angry: 0,
      excited: 0,
      calm: 0,
      neutral: 0,
    };

    // Score each mood based on keyword matches
    Object.entries(moodKeywords).forEach(([mood, keywords]) => {
      const score = words.reduce((acc, word) => {
        return acc + (keywords.includes(word) ? 1 : 0);
      }, 0);
      moodScores[mood as DetectedMood] = score;
    });

    // Find the mood with the highest score
    const maxScore = Math.max(...Object.values(moodScores));
    
    if (maxScore === 0) {
      return 'neutral';
    }

    const detectedMood = Object.entries(moodScores).find(
      ([_, score]) => score === maxScore
    )?.[0] as DetectedMood;

    return detectedMood || 'neutral';
  };

  // Update mood when text changes
  useEffect(() => {
    const newMood = analyzeMood(text);
    const newConfig = moodConfigs.find(config => config.mood === newMood);
    
    if (newMood !== currentMood) {
      setCurrentMood(newMood);
      setCurrentConfig(newConfig || moodConfigs[5]); // Default to neutral
    }
  }, [text, currentMood]);

  // Initialize with neutral mood
  useEffect(() => {
    if (!currentConfig) {
      setCurrentConfig(moodConfigs[5]); // Neutral
    }
  }, [currentConfig]);

  const config = currentConfig || moodConfigs[5];

  return (
    <>
      {children(currentMood, config)}
    </>
  );
};

export default MoodDetector;
