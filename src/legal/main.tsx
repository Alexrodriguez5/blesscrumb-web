import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '../styles/tokens.css';
import '../styles/base.css';
import { LegalPage, type LegalKey } from './LegalPage';

const root = document.getElementById('root')!;
const page = (root.dataset.page ?? 'terminos') as LegalKey;
const tree = (
  <StrictMode>
    <LegalPage page={page} />
  </StrictMode>
);
if (root.hasChildNodes()) hydrateRoot(root, tree);
else createRoot(root).render(tree);
