import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ShowcasePage } from './ShowcasePage';
import { config } from '../showcases/incident-response/config';

// Base design tokens (always needed for var(--z-*) to resolve)
import '@z/ds/index.css';

// Grayscale wireframe overrides
import '../../storybook/.storybook/wireframe-tokens.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ShowcasePage config={config} />
  </StrictMode>,
);
