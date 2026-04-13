import { useState, useRef } from 'react';
import type { Screen, GameState } from './types';
import { useLeaderboard } from './hooks/useLeaderboard';
import IntroScreen from './components/IntroScreen';
import NameInput from './components/NameInput';
import StoryBridge from './components/StoryBridge';
import KnowledgeIntro from './components/KnowledgeIntro';
import Stage1 from './components/Stage1';
import Stage2 from './components/Stage2';
import Stage3 from './components/Stage3';
import FinalScreen from './components/FinalScreen';
import { knowledge1, knowledge2, knowledge3 } from './data/knowledgeData';
import { bridge0, bridge1, bridge2 } from './data/storyData';

const initialState: GameState = {
  stage1Score: 0,
  stage2Score: 0,
  stage3Score: 0,
  playerName: '',
};

export default function App() {
  const [screen, setScreen] = useState<Screen>('intro');
  const [game, setGame] = useState<GameState>(initialState);
  const [finalTimeMs, setFinalTimeMs] = useState(0);
  const { entries, addEntry, online, loading } = useLeaderboard();
  const quizStartRef = useRef(0);

  function handleNameConfirm(name: string) {
    setGame((g) => ({ ...g, playerName: name }));
    setScreen('bridge0');
  }

  function handleStage1Complete(score: number) {
    setGame((g) => ({ ...g, stage1Score: score }));
    setScreen('bridge1');
  }

  function handleStage2Complete(score: number) {
    setGame((g) => ({ ...g, stage2Score: score }));
    setScreen('bridge2');
  }

  function handleStage3Complete(score: number) {
    const timeMs = quizStartRef.current ? Date.now() - quizStartRef.current : 0;
    const total = game.stage1Score + game.stage2Score + score;
    const percent = Math.round((total / 150) * 100);
    setGame((g) => ({ ...g, stage3Score: score }));
    setFinalTimeMs(timeMs);
    addEntry(game.playerName, total, percent, timeMs);
    setScreen('final');
  }

  function handleRestart() {
    setGame(initialState);
    setFinalTimeMs(0);
    quizStartRef.current = 0;
    setScreen('intro');
  }


  return (
    <>
      {screen === 'intro'   && <IntroScreen onStart={() => setScreen('name')} entries={entries} online={online} loading={loading} />}
      {screen === 'name'    && <NameInput onConfirm={handleNameConfirm} />}
      {screen === 'bridge0' && <StoryBridge data={bridge0} playerName={game.playerName} onComplete={() => setScreen('learn1')} />}
      {screen === 'learn1'  && <KnowledgeIntro data={knowledge1} playerName={game.playerName} onComplete={() => { quizStartRef.current = Date.now(); setScreen('stage1'); }} />}
      {screen === 'stage1'  && <Stage1 onComplete={handleStage1Complete} />}
      {screen === 'bridge1' && <StoryBridge data={bridge1} playerName={game.playerName} onComplete={() => setScreen('learn2')} />}
      {screen === 'learn2'  && <KnowledgeIntro data={knowledge2} playerName={game.playerName} onComplete={() => setScreen('stage2')} />}
      {screen === 'stage2'  && <Stage2 onComplete={handleStage2Complete} />}
      {screen === 'bridge2' && <StoryBridge data={bridge2} playerName={game.playerName} onComplete={() => setScreen('learn3')} />}
      {screen === 'learn3'  && <KnowledgeIntro data={knowledge3} playerName={game.playerName} onComplete={() => setScreen('stage3')} />}
      {screen === 'stage3'  && <Stage3 onComplete={handleStage3Complete} />}
      {screen === 'final'   && (
        <FinalScreen
          stage1Score={game.stage1Score}
          stage2Score={game.stage2Score}
          stage3Score={game.stage3Score}
          playerName={game.playerName}
          timeMs={finalTimeMs}
          entries={entries}
          onRestart={handleRestart}
        />
      )}
    </>
  );
}
