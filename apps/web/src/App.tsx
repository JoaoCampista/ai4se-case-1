import { useEffect, useState } from 'react';
import { getHealth, type Fetcher } from './api';

type State = { kind: 'loading' } | { kind: 'ok'; service: string } | { kind: 'error' };

export function App({ fetcher }: { fetcher?: Fetcher }) {
  const [state, setState] = useState<State>({ kind: 'loading' });

  useEffect(() => {
    let active = true;
    getHealth(fetcher)
      .then((health) => {
        if (active) setState({ kind: 'ok', service: health.service });
      })
      .catch(() => {
        if (active) setState({ kind: 'error' });
      });
    return () => {
      active = false;
    };
  }, [fetcher]);

  return (
    <main>
      <h1>AI4SE · Case 1</h1>
      {state.kind === 'loading' && <p role="status">Conferindo o servidor…</p>}
      {state.kind === 'ok' && <p role="status">Servidor no ar ({state.service}).</p>}
      {state.kind === 'error' && <p role="alert">Não foi possível falar com o servidor.</p>}
    </main>
  );
}
