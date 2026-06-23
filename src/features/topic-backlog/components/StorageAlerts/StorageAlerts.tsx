import { useTopics } from '../../hooks/useTopics';
import styles from './StorageAlerts.module.css';

export function StorageAlerts() {
  const { storageWarning, storageError, clearStorageWarning, clearStorageError } = useTopics();

  return (
    <>
      {storageWarning && (
        <div className={styles.bannerWarning} role="alert">
          <p>{storageWarning}</p>
          <button type="button" className={styles.bannerDismiss} onClick={clearStorageWarning}>
            Dismiss
          </button>
        </div>
      )}
      {storageError && (
        <div className={styles.bannerError} role="alert">
          <p>{storageError}</p>
          <button type="button" className={styles.bannerDismiss} onClick={clearStorageError}>
            Dismiss
          </button>
        </div>
      )}
    </>
  );
}
