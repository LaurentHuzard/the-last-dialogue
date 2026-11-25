import { notFound } from 'next/navigation';
import WebGame from '../web-game';

export default function ArchivesDuPresent() {
  if (process.env.NEXT_PUBLIC_ANDROID_BUILD === '1') notFound();
  return <WebGame />;
}
