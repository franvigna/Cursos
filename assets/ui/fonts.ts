import {loadFont as loadInter} from '@remotion/google-fonts/Inter';
import {loadFont as loadMono} from '@remotion/google-fonts/JetBrainsMono';

// Tipografías fijas (docs/estilo-visual.md): Inter para todo el texto, JetBrains Mono para terminal y código.
export const sans = loadInter('normal', {weights: ['400', '600', '700'], subsets: ['latin']}).fontFamily;
export const mono = loadMono('normal', {weights: ['400', '600'], subsets: ['latin']}).fontFamily;
