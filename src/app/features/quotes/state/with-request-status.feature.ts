import { patchState, signalStoreFeature, withMethods, withState } from '@ngrx/signals';

export function withRequestStatus() {
  return signalStoreFeature(
    withState({ loading: false, error: null as string | null }),
    withMethods((store) => ({
      setLoading(): void {
        patchState(store, { loading: true, error: null });
      },
      setLoaded(): void {
        patchState(store, { loading: false });
      },
      setError(error: string): void {
        patchState(store, { loading: false, error });
      },
    }))
  );
}
