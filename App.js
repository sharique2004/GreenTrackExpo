// GreenTrack - Personal Sustainability Impact Dashboard
import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  FlatList
} from 'react-native';

const { width: screenWidth } = Dimensions.get('window');

// ========== CARBON CALCULATOR ==========
const EMISSION_FACTORS = {
  electricity_kwh: 0.92,
  car_mile: 0.404,
  flight_hour: 225,
  waste_recycled_lb: -0.2
};

function calculateCarbonFootprint(activityData) {
  let totalEmissions = 0;
  if (activityData.electricityKwh)
    totalEmissions += activityData.electricityKwh * EMISSION_FACTORS.electricity_kwh;
  if (activityData.carMiles)
    totalEmissions += activityData.carMiles * EMISSION_FACTORS.car_mile;
  if (activityData.wasteRecycledLbs)
    totalEmissions += activityData.wasteRecycledLbs * EMISSION_FACTORS.waste_recycled_lb;
  return Math.max(0, totalEmissions);
}

// ========== HABIT TRACKER COMPONENT ==========
const defaultHabits = [
  { id: '1', name: 'Used reusable bag', icon: '🛍️', points: 5, completed: false },
  { id: '2', name: 'Took public transit', icon: '🚌', points: 10, completed: false },
  { id: '3', name: 'Ate vegetarian meal', icon: '🥗', points: 8, completed: false },
  { id: '4', name: 'Recycled items', icon: '♻️', points: 5, completed: false },
  { id: '5', name: 'Turned off lights', icon: '💡', points: 3, completed: false },
  { id: '6', name: 'Biked or walked', icon: '🚴', points: 15, completed: false },
  { id: '7', name: 'Shorter shower', icon: '🚿', points: 5, completed: false },
  { id: '8', name: 'Used refillable bottle', icon: '🍶', points: 5, completed: false },
];

function HabitTracker({ habits, onToggle }) {
  const completedCount = habits.filter(h => h.completed).length;
  const totalPoints = habits.filter(h => h.completed).reduce((sum, h) => sum + h.points, 0);
  const percentage = Math.round((completedCount / habits.length) * 100);

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>🌿 Today's Green Habits</Text>
      <Text style={styles.cardSubtitle}>
        {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
      </Text>

      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${percentage}%` }]} />
        </View>
        <Text style={styles.progressText}>{percentage}% Complete</Text>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{totalPoints}</Text>
          <Text style={styles.statLabel}>Points</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{completedCount}</Text>
          <Text style={styles.statLabel}>Done</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{habits.length - completedCount}</Text>
          <Text style={styles.statLabel}>Left</Text>
        </View>
      </View>

      {/* Habits List */}
      {habits.map((habit) => (
        <TouchableOpacity
          key={habit.id}
          style={[styles.habitItem, habit.completed && styles.habitItemCompleted]}
          onPress={() => onToggle(habit.id)}
        >
          <Text style={styles.habitIcon}>{habit.icon}</Text>
          <View style={styles.habitInfo}>
            <Text style={[styles.habitName, habit.completed && styles.habitNameCompleted]}>
              {habit.name}
            </Text>
            <Text style={styles.habitPoints}>+{habit.points} pts</Text>
          </View>
          <View style={[styles.checkbox, habit.completed && styles.checkboxCompleted]}>
            {habit.completed && <Text style={styles.checkmark}>✓</Text>}
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
}

// ========== CHALLENGE CARD COMPONENT ==========
const sampleChallenges = [
  { id: '1', title: 'Reduce Electricity Use', description: 'Use less than 300kWh this week', category: 'energy', difficulty: 'easy', points: 150, participants: 1234 },
  { id: '2', title: 'Walk 10 Miles', description: 'Walk at least 10 miles this week', category: 'transportation', difficulty: 'medium', points: 200, participants: 856 },
  { id: '3', title: 'Zero Waste Week', description: 'Produce zero landfill waste', category: 'waste', difficulty: 'hard', points: 500, participants: 432 },
];

function ChallengeCard({ challenge, onJoin, isJoined }) {
  const getDifficultyColor = (d) => {
    return d === 'easy' ? '#4CAF50' : d === 'medium' ? '#FF9800' : '#F44336';
  };

  return (
    <View style={styles.challengeCard}>
      <View style={styles.challengeHeader}>
        <Text style={styles.challengeCategory}>
          {challenge.category === 'energy' ? '⚡' : challenge.category === 'transportation' ? '🚗' : '♻️'} {challenge.category}
        </Text>
        <View style={[styles.difficultyBadge, { backgroundColor: getDifficultyColor(challenge.difficulty) }]}>
          <Text style={styles.difficultyText}>{challenge.difficulty}</Text>
        </View>
      </View>
      <Text style={styles.challengeTitle}>{challenge.title}</Text>
      <Text style={styles.challengeDescription}>{challenge.description}</Text>
      <View style={styles.challengeDetails}>
        <Text style={styles.challengeDetail}>🎯 {challenge.points} pts</Text>
        <Text style={styles.challengeDetail}>👥 {challenge.participants} joined</Text>
      </View>
      <TouchableOpacity 
        style={[styles.joinButton, isJoined && styles.joinedButton]}
        onPress={() => onJoin(challenge.id)}
      >
        <Text style={styles.joinButtonText}>{isJoined ? '✓ Joined!' : 'Join Challenge'}</Text>
      </TouchableOpacity>
    </View>
  );
}

// ========== LEADERBOARD COMPONENT ==========
const mockLeaderboard = [
  { id: '1', name: 'Alice Green', score: 2450, streak: 15 },
  { id: '2', name: 'Bob Eco', score: 2280, streak: 12 },
  { id: '3', name: 'Charlie Earth', score: 2150, streak: 8 },
  { id: '4', name: 'Diana Solar', score: 1980, streak: 10 },
  { id: '5', name: 'You', score: 1850, streak: 7, isCurrentUser: true },
];

function Leaderboard() {
  const getRankStyle = (rank) => {
    if (rank === 1) return { backgroundColor: '#FFD700' };
    if (rank === 2) return { backgroundColor: '#C0C0C0' };
    if (rank === 3) return { backgroundColor: '#CD7F32' };
    return { backgroundColor: '#E0E0E0' };
  };

  const getRankEmoji = (rank) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return rank;
  };

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>🏆 Community Leaderboard</Text>
      {mockLeaderboard.map((user, index) => (
        <View key={user.id} style={[styles.leaderboardItem, user.isCurrentUser && styles.currentUserItem]}>
          <View style={[styles.rankBadge, getRankStyle(index + 1)]}>
            <Text style={styles.rankText}>{getRankEmoji(index + 1)}</Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{user.name} {user.isCurrentUser && '(You)'}</Text>
            <Text style={styles.streakText}>🔥 {user.streak} day streak</Text>
          </View>
          <View style={styles.scoreContainer}>
            <Text style={styles.scoreValue}>{user.score.toLocaleString()}</Text>
            <Text style={styles.scoreLabel}>pts</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

// ========== MAIN APP ==========
export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [habits, setHabits] = useState(defaultHabits);
  const [joinedChallenges, setJoinedChallenges] = useState({});
  const [todayEmissions, setTodayEmissions] = useState(12.5);

  const toggleHabit = (id) => {
    setHabits(habits.map(h => 
      h.id === id ? { ...h, completed: !h.completed } : h
    ));
  };

  const joinChallenge = (id) => {
    setJoinedChallenges(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const totalPoints = habits.filter(h => h.completed).reduce((sum, h) => sum + h.points, 0);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🌿 GreenTrack</Text>
        <Text style={styles.headerSubtitle}>Personal Sustainability Dashboard</Text>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabBar}>
        {[
          { id: 'home', label: '🏠 Home' },
          { id: 'challenges', label: '🎯 Challenges' },
          { id: 'leaderboard', label: '🏆 Leaderboard' },
        ].map(tab => (
          <TouchableOpacity
            key={tab.id}
            style={[styles.tab, activeTab === tab.id && styles.activeTab]}
            onPress={() => setActiveTab(tab.id)}
          >
            <Text style={[styles.tabText, activeTab === tab.id && styles.activeTabText]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {activeTab === 'home' && (
          <>
            {/* Summary Card */}
            <View style={styles.summaryCard}>
              <View style={styles.summaryHeader}>
                <Text style={styles.summaryTitle}>Today's Impact</Text>
                <Text style={styles.summaryDate}>
                  {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </Text>
              </View>
              <View style={styles.emissionDisplay}>
                <Text style={styles.emissionValue}>{todayEmissions.toFixed(1)}</Text>
                <Text style={styles.emissionUnit}>lbs CO₂</Text>
              </View>
              <View style={styles.comparisonRow}>
                <View style={styles.comparisonItem}>
                  <Text style={styles.comparisonText}>📊 15% below average</Text>
                </View>
                <View style={styles.comparisonItem}>
                  <Text style={styles.comparisonText}>⭐ {totalPoints} pts earned</Text>
                </View>
              </View>
            </View>

            {/* Tips */}
            <View style={styles.tipsCard}>
              <Text style={styles.tipsTitle}>💡 Today's Tips</Text>
              <Text style={styles.tipText}>🚲 Try biking or walking for short trips</Text>
              <Text style={styles.tipText}>💡 Switch to LED light bulbs</Text>
              <Text style={styles.tipText}>🥗 Try having one meatless day per week</Text>
            </View>

            {/* Habit Tracker */}
            <HabitTracker habits={habits} onToggle={toggleHabit} />
          </>
        )}

        {activeTab === 'challenges' && (
          <>
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{Object.values(joinedChallenges).filter(Boolean).length}</Text>
                <Text style={styles.statLabel}>Active</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>3</Text>
                <Text style={styles.statLabel}>Completed</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>850</Text>
                <Text style={styles.statLabel}>Points</Text>
              </View>
            </View>
            {sampleChallenges.map(challenge => (
              <ChallengeCard 
                key={challenge.id}
                challenge={challenge}
                isJoined={joinedChallenges[challenge.id]}
                onJoin={joinChallenge}
              />
            ))}
          </>
        )}

        {activeTab === 'leaderboard' && <Leaderboard />}

        <View style={styles.bottomSpace} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#2E7D32',
    padding: 20,
    paddingTop: 40,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: 'white',
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: '#E8F5E9',
  },
  tabText: {
    fontSize: 14,
    color: '#666',
  },
  activeTabText: {
    color: '#2E7D32',
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 13,
    color: '#888',
    marginBottom: 12,
  },
  summaryCard: {
    backgroundColor: '#2E7D32',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  summaryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.9)',
  },
  summaryDate: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
  },
  emissionDisplay: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 16,
  },
  emissionValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: 'white',
  },
  emissionUnit: {
    fontSize: 18,
    color: 'rgba(255,255,255,0.8)',
    marginLeft: 8,
  },
  comparisonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  comparisonItem: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  comparisonText: {
    fontSize: 12,
    color: 'white',
  },
  progressContainer: {
    marginBottom: 12,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    color: '#888',
    textAlign: 'right',
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  statLabel: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  habitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 8,
    backgroundColor: '#FAFAFA',
    marginBottom: 8,
  },
  habitItemCompleted: {
    backgroundColor: '#E8F5E9',
  },
  habitIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  habitInfo: {
    flex: 1,
  },
  habitName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  habitNameCompleted: {
    textDecorationLine: 'line-through',
    color: '#888',
  },
  habitPoints: {
    fontSize: 12,
    color: '#2E7D32',
    marginTop: 2,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#BDBDBD',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxCompleted: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  checkmark: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  tipsCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  tipText: {
    fontSize: 14,
    color: '#555',
    backgroundColor: '#F5F5F5',
    padding: 10,
    borderRadius: 8,
    marginBottom: 8,
  },
  challengeCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  challengeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  challengeCategory: {
    fontSize: 12,
    color: '#666',
    textTransform: 'capitalize',
  },
  difficultyBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  difficultyText: {
    fontSize: 11,
    color: 'white',
    fontWeight: 'bold',
    textTransform: 'capitalize',
  },
  challengeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  challengeDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  challengeDetails: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  challengeDetail: {
    fontSize: 12,
    color: '#888',
    marginRight: 16,
  },
  joinButton: {
    backgroundColor: '#2E7D32',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  joinedButton: {
    backgroundColor: '#81C784',
  },
  joinButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  leaderboardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  currentUserItem: {
    backgroundColor: '#E8F5E9',
    marginHorizontal: -16,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  rankBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  rankText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
  },
  streakText: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  scoreContainer: {
    alignItems: 'flex-end',
  },
  scoreValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  scoreLabel: {
    fontSize: 10,
    color: '#888',
  },
  bottomSpace: {
    height: 20,
  },
});
