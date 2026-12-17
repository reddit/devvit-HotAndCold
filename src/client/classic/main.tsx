import { render } from 'preact';
import { useEffect, useMemo } from 'preact/hooks';
import '../index.css';
import { createGuessEngine } from '../core/guessEngine';
import { requireChallengeNumber } from '../requireChallengeNumber';
import { Header } from './header';
import { page, initNavigation } from './state/navigation';
import { WinPage } from './WinPage';
import { WinPageLoggedOut } from './WinPageLoggedOut';
import { Progress } from './Progress';
import { PlayPage } from './PlayPage';
import { HowToPlayModal } from './howToPlayModal';
import { ErrorBoundary } from '../shared/error';
import { isLoggedOut } from '../shared/user';
import type { GuessEngine } from '../core/guessEngine';
import { useModeratorStatus } from './moderator/status';
import { useSoundPlayback } from './feedback/controls';

function AppContent({
  engine,
  challengeNumber,
  isModerator,
  queueSize,
}: {
  engine: GuessEngine;
  challengeNumber: number;
  isModerator: boolean;
  queueSize: number | null;
}) {
  return (
    <div className="relative isolate h-[100dvh] min-h-[100dvh] w-full overflow-hidden">
      <div className="mx-auto flex h-full min-h-0 max-w-2xl flex-col overflow-hidden px-4 py-6 md:px-6">
        <Header
          isModerator={isModerator}
          queueSize={queueSize}
          isSubmitting={Boolean(engine.isSubmitting.value)}
          showSoundControl={page.value === 'win'}
        />
        {page.value === 'win' ? (
          isLoggedOut() ? (
            <WinPageLoggedOut engine={engine} />
          ) : (
            <WinPage />
          )
        ) : (
          <PlayPage engine={engine} />
        )}
        {page.value !== 'win' && (
          <div className="relative mx-auto w-full max-w-xl">
            <Progress challengeNumber={Number(challengeNumber)} engine={engine} />
          </div>
        )}
        <HowToPlayModal />
      </div>
    </div>
  );
}

export function App() {
  // Playback survives the input disappearing when the game switches to results.
  useSoundPlayback();
  const { isModerator, queueSize } = useModeratorStatus();
  const challengeNumber = requireChallengeNumber();

  const engine = useMemo(() => {
    return createGuessEngine({ challengeNumber });
  }, [challengeNumber]);

  // Initialize navigation from cached state – non-blocking
  useEffect(() => {
    initNavigation();
  }, []);

  return (
    <AppContent
      key={challengeNumber}
      engine={engine}
      challengeNumber={challengeNumber}
      isModerator={isModerator}
      queueSize={queueSize}
    />
  );
}

render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>,
  document.getElementById('root')!
);
