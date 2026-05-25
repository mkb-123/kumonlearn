import { useSyncExternalStore } from 'react';
import { getSaveState, subscribe } from '../lib/storage';

export function useSaveState() {
  return useSyncExternalStore(subscribe, getSaveState, getSaveState);
}
