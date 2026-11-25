import type { Metadata } from 'next';
import CouncilGame from '../council-game';

export const metadata: Metadata = {
  title: 'Ce dont les arbres se souviennent | The Last Dialogue',
  description: 'À la Maison des crues, une archive de 2026 rouvre un désaccord vieux de deux siècles. Premier chapitre des Siècles effacés.',
};

export default function Assembly() {
  return <CouncilGame directEntry />;
}
