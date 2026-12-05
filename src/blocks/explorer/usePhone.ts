import { useEffect, useState } from 'react';

/** True below 768px (phones), kept current on resize; false during the server render. */
export function usePhone() {
  const pick = () => typeof window !== 'undefined' && window.innerWidth < 768;
  const [phone, setPhone] = useState(pick);
  useEffect(() => {
    const update = () => setPhone(pick());
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return phone;
}
