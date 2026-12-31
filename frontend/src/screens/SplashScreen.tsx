import { LoaderCircle } from 'lucide-react';
import { Brand } from '../components/Brand';

export function SplashScreen() {
  return (
    <main className="splash-screen">
      <div className="splash-orbit"><div className="splash-mark"><Brand /></div></div>
      <p>THE LAMB AND HIS 144,000</p>
      <span className="splash-reference">REVELATION 14:1–5</span>
      <LoaderCircle className="spinner splash-spinner" size={24} aria-label="Loading" />
    </main>
  );
}
