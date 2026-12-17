import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { LegalPage, type LegalKey } from './legal/LegalPage';

/** Pre-renderizado en la compilación: el HTML llega listo y React lo hidrata. */
export function renderHome(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

export function renderLegal(page: LegalKey): string {
  return renderToString(
    <StrictMode>
      <LegalPage page={page} />
    </StrictMode>,
  );
}
