import { RootState } from '../store.ts';
import { useAppDispatch, useAppSelector } from '../../hooks/reduxHooks.tsx';
import { setActiveQueueId } from '../slices/queueSlice';

// Basic selector
export const selectActiveQueueId = (state: RootState) =>
  state.queue.activeQueueId;

// Custom hook
export const useQueue = () => {
  const activeQueueId = useAppSelector(selectActiveQueueId);
  const dispatch = useAppDispatch();

  const setQueueId = (id: string) => {
    dispatch(setActiveQueueId(id));
  };

  return {
    activeQueueId,
    setActiveQueueId: setQueueId,
  };
};
