export const shippingOrigin = 'Dehradun';

const zones = [
  {
    id: 'local',
    label: 'Dehradun local',
    paise: 4900,
    days: '2–3 business days',
    matches: pin => pin.startsWith('248')
  },
  {
    id: 'remote',
    label: 'Northeast, J&K & Islands',
    paise: 9900,
    days: '5–8 business days',
    matches: pin => /^(18|19|78|79|744|68255)/.test(pin)
  },
  {
    id: 'north',
    label: 'North India & NCR',
    paise: 6900,
    days: '3–5 business days',
    matches: pin => /^(1[1-7]|2[0-8]|3[0-4])/.test(pin)
  },
  {
    id: 'national',
    label: 'Rest of India',
    paise: 7900,
    days: '4–6 business days',
    matches: () => true
  }
];

export const shippingRange = {
  mode: 'zone',
  origin: shippingOrigin,
  minPaise: 4900,
  maxPaise: 9900
};

export function validIndiaPin(pin) {
  return typeof pin === 'string' && /^[1-9]\d{5}$/.test(pin.trim());
}

export function shippingForPin(pin, flatPaise = 0) {
  if (Number.isSafeInteger(flatPaise) && flatPaise > 0) {
    return { id: 'flat', label: 'Standard India delivery', paise: flatPaise, days: '5–7 business days' };
  }
  const clean = typeof pin === 'string' ? pin.trim() : '';
  if (!validIndiaPin(clean)) return null;
  const zone = zones.find(entry => entry.matches(clean));
  return { id: zone.id, label: zone.label, paise: zone.paise, days: zone.days };
}
