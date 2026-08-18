// src/routes/index.tsx
import { useRoutes } from 'react-router-dom';
import { appRoutes } from './routes.config';

export function RoutesConfig() {
  const element = useRoutes(appRoutes);
  return element;
}
