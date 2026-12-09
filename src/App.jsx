import { useAuthController } from './controllers/useAuthController';
import { useForUsController } from './controllers/useForUsController';
import PasswordGateView from './views/PasswordGateView';
import BirthdayCelebrationView from './views/BirthdayCelebrationView';
import ForUsBlackView from './views/ForUsBlackView';

export default function App() {
  const {
    unlocked,
    duckMood,
    burstTrigger,
    errorMsg,
    verifyPassword,
    clearError,
  } = useAuthController();

  const forUs = useForUsController();

  return (
    <div className="app-shell">
      {!unlocked ? (
        <PasswordGateView
          duckMood={duckMood}
          burstTrigger={burstTrigger}
          errorMsg={errorMsg}
          onVerify={verifyPassword}
          onClearError={clearError}
        />
      ) : forUs.forUsUnlocked ? (
        <ForUsBlackView onBack={forUs.exitForUs} />
      ) : (
        <BirthdayCelebrationView forUs={forUs} />
      )}
    </div>
  );
}
