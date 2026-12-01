import { registerRoot } from 'remotion';
import { AmbientTestRoot } from './AmbientTest';

// Entrada aparte para pruebas técnicas: no toca Root.tsx ni las composiciones de los episodios.
registerRoot(AmbientTestRoot);
