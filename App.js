
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

export default function App() {
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(30);
  const [playing, setPlaying] = useState(false);
  const [finished, setFinished] = useState(false);
  const [board, setBoard] = useState({ width: 0, height: 0 });
  const [target, setTarget] = useState({ x: 20, y: 20 });

  useEffect(() => {
    if (!playing) return;

    const timer = setInterval(() => {
      setTime((previous) => {
        if (previous <= 1) {
          clearInterval(timer);
          setPlaying(false);
          setFinished(true);
          return 0;
        }
        return previous - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [playing]);

  function moveTarget() {
    const maxX = Math.max(0, board.width - 65);
    const maxY = Math.max(0, board.height - 65);

    setTarget({
      x: Math.random() * maxX,
      y: Math.random() * maxY,
    });
  }

  function startGame() {
    setScore(0);
    setTime(30);
    setFinished(false);
    setTarget({ x: 20, y: 20 });
    setPlaying(true);
  }

  function hitTarget() {
    setScore((previous) => previous + 1);
    moveTarget();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>TAPMASTER</Text>
      <Text style={styles.subtitle}>Test your reflexes!</Text>

      <View style={styles.stats}>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>SCORE</Text>
          <Text style={styles.statNumber}>{score}</Text>
        </View>

        <View style={styles.statBox}>
          <Text style={styles.statLabel}>TIME</Text>
          <Text style={styles.statNumber}>{time}s</Text>
        </View>
      </View>

      <View
        style={styles.board}
        onLayout={(event) => {
          const { width, height } = event.nativeEvent.layout;
          setBoard({ width, height });
        }}
      >
        {playing && (
          <Pressable
            onPress={hitTarget}
            style={[
              styles.target,
              { left: target.x, top: target.y },
            ]}
          >
            <Text style={styles.targetText}>TAP</Text>
          </Pressable>
        )}

        {!playing && (
          <View style={styles.message}>
            <Text style={styles.messageTitle}>
              {finished ? 'GAME OVER!' : 'READY?'}
            </Text>
            <Text style={styles.messageText}>
              {finished
                ? `Your score: ${score}`
                : 'Press start to begin!'}
            </Text>
          </View>
        )}
      </View>

      <Pressable style={styles.startButton} onPress={startGame}>
        <Text style={styles.startText}>
          {playing ? 'RESTART GAME' : 'START GAME'}
        </Text>
      </Pressable>

      <Text style={styles.footer}>TAP FAST. SCORE BIG.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101326',
    alignItems: 'center',
    padding: 25,
    paddingTop: 45,
  },
  logo: {
    color: '#8B7CFF',
    fontSize: 38,
    fontWeight: '900',
    letterSpacing: 3,
  },
  subtitle: {
    color: '#A5A8C5',
    fontSize: 16,
    marginTop: 8,
  },
  stats: {
    flexDirection: 'row',
    gap: 20,
    marginTop: 30,
    marginBottom: 25,
  },
  statBox: {
    backgroundColor: '#202440',
    padding: 20,
    borderRadius: 15,
    width: 130,
    alignItems: 'center',
  },
  statLabel: {
    color: '#A5A8C5',
    fontWeight: 'bold',
  },
  statNumber: {
    color: 'white',
    fontSize: 30,
    fontWeight: 'bold',
    marginTop: 5,
  },
  board: {
    width: '100%',
    maxWidth: 550,
    height: 350,
    backgroundColor: '#202440',
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#494477',
    overflow: 'hidden',
    position: 'relative',
  },
  target: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#8B7CFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#C6BFFF',
  },
  targetText: {
    color: 'white',
    fontWeight: '900',
  },
  message: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  messageTitle: {
    color: 'white',
    fontSize: 30,
    fontWeight: '900',
  },
  messageText: {
    color: '#A5A8C5',
    marginTop: 10,
    fontSize: 17,
  },
  startButton: {
    backgroundColor: '#8B7CFF',
    padding: 18,
    borderRadius: 14,
    marginTop: 25,
    width: 220,
    alignItems: 'center',
  },
  startText: {
    color: 'white',
    fontSize: 17,
    fontWeight: '900',
  },
  footer: {
    color: '#777B9C',
    marginTop: 25,
    letterSpacing: 3,
    fontSize: 12,
  },
});

