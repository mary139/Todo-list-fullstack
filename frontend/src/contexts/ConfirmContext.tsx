import React, { createContext, useCallback, useContext, useState } from 'react';

type ConfirmFn = (message: string) => Promise<boolean>;

const ConfirmContext = createContext<ConfirmFn | undefined>(undefined);

export function ConfirmProvider({ children }: { children: React.ReactNode }) {
  const [queue, setQueue] = useState<
    {
      id: string;
      message: string;
      resolve: (v: boolean) => void;
    }[]
  >([]);

  const confirm: ConfirmFn = useCallback((message: string) => {
    return new Promise<boolean>((resolve) => {
      const id = String(Date.now()) + Math.random().toString(36).slice(2, 9);
      setQueue((q) => [...q, { id, message, resolve }]);
    });
  }, []);

  const handleAnswer = (id: string, answer: boolean) => {
    setQueue((q) => {
      const item = q.find((x) => x.id === id);
      if (item) item.resolve(answer);
      return q.filter((x) => x.id !== id);
    });
  };

  return (
    <ConfirmContext.Provider value={confirm}>
      {children}
      {queue.map((qItem) => (
        <div
          key={qItem.id}
          className="fixed inset-0 flex items-center justify-center z-50 bg-black/40"
        >
          <div className="bg-white rounded p-6 max-w-sm w-full">
            <p className="mb-4">{qItem.message}</p>
            <div className="flex gap-2 justify-end">
              <button
                className="btn btn-secondary"
                onClick={() => handleAnswer(qItem.id, false)}
              >
                Cancel
              </button>
              <button
                className="btn btn-primary"
                onClick={() => handleAnswer(qItem.id, true)}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      ))}
    </ConfirmContext.Provider>
  );
}

export function useConfirm() {
  const ctx = useContext(ConfirmContext);
  if (!ctx) throw new Error('useConfirm must be used within ConfirmProvider');
  return ctx;
}

export default ConfirmProvider;
