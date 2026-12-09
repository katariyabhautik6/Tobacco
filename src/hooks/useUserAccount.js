import { useCallback, useEffect, useState } from 'react';
import { CATALOGUE_ITEMS } from '../data/catalogData';

const PROFILE_KEY = 'fl_user_profile_v1';
const WALLET_KEY = 'fl_wallet_balance_v1';
const ORDERS_KEY = 'fl_user_orders_v1';
const ADDRESSES_KEY = 'fl_user_addresses_v1';
const TICKETS_KEY = 'fl_support_tickets_v1';

const DEFAULT_PROFILE = {
  name: 'Alex Carter',
  phone: '+1 (212) 555-0194',
  email: 'alex.carter@flavorandleaf.us',
  dobVerified: true,
  ageLabel: 'Verified US Member'
};

const DEFAULT_ADDRESSES = [
  {
    id: 'addr-nyc',
    label: 'Home',
    recipient: 'Alex Carter',
    street: '350 5th Ave, Suite 14B',
    cityState: 'New York, NY',
    zip: '10001',
    phone: '+1 (212) 555-0194',
    isDefault: true
  },
  {
    id: 'addr-la',
    label: 'Office',
    recipient: 'Alex Carter',
    street: '725 S Figueroa St, Floor 9',
    cityState: 'Los Angeles, CA',
    zip: '90001',
    phone: '+1 (212) 555-0194',
    isDefault: false
  }
];

function buildInitialOrders() {
  const byId = new Map(CATALOGUE_ITEMS.map((item) => [item.id, item]));
  const pick = (id, qty = 1) => {
    const item = byId.get(id);
    if (!item) return null;
    const priceNum = Number.parseFloat(String(item.price || '0').replace(/[^0-9.]/g, '')) || 0;
    return {
      id: item.id,
      name: item.name,
      image: item.image,
      price: item.price,
      qty,
      lineTotal: priceNum * qty
    };
  };

  const cohiba = pick('cigar-cohiba', 1);
  const marlboro = pick('cig-marlboro', 2);
  const zyn = pick('pouch-zyn', 2);
  const vuse = pick('vape-vuse', 1);
  const montecristo = pick('cigar-montecristo', 1);

  return [
    {
      id: 'FL-849201',
      status: 'Order delivered',
      placedAt: '05 Dec 2026, 06:04 pm',
      total: 28.5,
      zip: '10001',
      paymentMethod: 'Flavor & Leaf Express Pay',
      items: [cohiba].filter(Boolean)
    },
    {
      id: 'FL-847512',
      status: 'Order delivered',
      placedAt: '28 Nov 2026, 10:27 am',
      total: 40.28,
      zip: '10001',
      paymentMethod: 'Wallet Cash',
      items: [marlboro, zyn, vuse].filter(Boolean)
    },
    {
      id: 'FL-843904',
      status: 'Order delivered',
      placedAt: '16 Nov 2026, 04:31 pm',
      total: 22.0,
      zip: '90001',
      paymentMethod: 'Card ending • 4242',
      items: [montecristo].filter(Boolean)
    }
  ];
}

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function useUserAccount(showToast, onChangeZip) {
  const [profile, setProfile] = useState(() => readJson(PROFILE_KEY, DEFAULT_PROFILE));
  const [walletBalance, setWalletBalance] = useState(() => {
    const saved = readJson(WALLET_KEY, 25);
    return typeof saved === 'number' && Number.isFinite(saved) ? saved : 25;
  });
  const [orders, setOrders] = useState(() => readJson(ORDERS_KEY, buildInitialOrders()));
  const [addresses, setAddresses] = useState(() => readJson(ADDRESSES_KEY, DEFAULT_ADDRESSES));
  const [tickets, setTickets] = useState(() => readJson(TICKETS_KEY, []));

  useEffect(() => {
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    } catch {}
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(WALLET_KEY, JSON.stringify(walletBalance));
    } catch {}
  }, [walletBalance]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {}
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(ADDRESSES_KEY, JSON.stringify(addresses));
    } catch {}
  }, [addresses]);

  useEffect(() => {
    try {
      localStorage.setItem(TICKETS_KEY, JSON.stringify(tickets));
    } catch {}
  }, [tickets]);

  const addWalletFunds = useCallback(
    (amount, label = 'Wallet Top-Up') => {
      const numeric = Number.parseFloat(amount);
      if (!Number.isFinite(numeric) || numeric <= 0) return false;
      setWalletBalance((prev) => Number((prev + numeric).toFixed(2)));
      showToast(`$${numeric.toFixed(2)} added via ${label}`);
      return true;
    },
    [showToast]
  );

  const redeemGiftCard = useCallback(
    (code) => {
      const cleaned = String(code || '').trim().toUpperCase();
      if (!cleaned || cleaned.length < 4) {
        showToast('Enter a valid gift card code (e.g. LEAF25)');
        return false;
      }
      const credit = cleaned === 'LEAF50' ? 50 : cleaned === 'LEAF10' ? 10 : 25;
      setWalletBalance((prev) => Number((prev + credit).toFixed(2)));
      showToast(`Gift Card ${cleaned} redeemed: +$${credit.toFixed(2)}`);
      return true;
    },
    [showToast]
  );

  const updateProfile = useCallback(
    (nextProfile) => {
      setProfile((prev) => ({
        ...prev,
        ...nextProfile,
        name: String(nextProfile.name || prev.name).trim() || prev.name,
        phone: String(nextProfile.phone || prev.phone).trim() || prev.phone,
        email: String(nextProfile.email || prev.email).trim() || prev.email
      }));
      showToast('Profile details saved');
    },
    [showToast]
  );

  const recordOrder = useCallback(
    (orderId, cartItems, total, zip, paymentMethod = 'Express Card') => {
      const amount = Number(total) || 0;
      if (paymentMethod === 'Flavor & Leaf Wallet') {
        setWalletBalance((prev) => Number(Math.max(0, prev - amount).toFixed(2)));
      }
      const now = new Date();
      const formatted = now.toLocaleString('en-US', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
      const newOrder = {
        id: orderId,
        status: 'Order delivered',
        placedAt: formatted,
        total: amount,
        zip: zip || '10001',
        paymentMethod,
        items: cartItems.map((i) => ({
          id: i.id,
          name: i.name,
          image: i.image,
          price: i.price,
          qty: i.qty,
          lineTotal: i.lineTotal
        }))
      };
      setOrders((prev) => [newOrder, ...prev]);
    },
    []
  );

  const addAddress = useCallback(
    (addr) => {
      const id = `addr-${Date.now()}`;
      const cleanZip = String(addr.zip || '10001').replace(/[^0-9]/g, '').slice(0, 5) || '10001';
      const entry = {
        id,
        label: String(addr.label || 'Other').trim() || 'Home',
        recipient: profile.name,
        street: String(addr.street || '').trim(),
        cityState: String(addr.cityState || '').trim(),
        zip: cleanZip,
        phone: profile.phone,
        isDefault: true
      };
      if (!entry.street || !entry.cityState) return false;
      setAddresses((prev) => [entry, ...prev.map((a) => ({ ...a, isDefault: false }))]);
      onChangeZip?.(cleanZip);
      showToast(`Saved "${entry.label}" & set ZIP ${cleanZip}`);
      return true;
    },
    [onChangeZip, profile.name, profile.phone, showToast]
  );

  const selectDefaultAddress = useCallback(
    (id) => {
      let chosenZip = null;
      setAddresses((prev) =>
        prev.map((a) => {
          if (a.id === id) {
            chosenZip = a.zip;
            return { ...a, isDefault: true };
          }
          return { ...a, isDefault: false };
        })
      );
      if (chosenZip) {
        onChangeZip?.(chosenZip);
        showToast(`Active delivery updated to ZIP ${chosenZip}`);
      }
    },
    [onChangeZip, showToast]
  );

  const removeAddress = useCallback(
    (id) => {
      setAddresses((prev) => {
        const filtered = prev.filter((a) => a.id !== id);
        if (filtered.length > 0 && !filtered.some((a) => a.isDefault)) {
          filtered[0] = { ...filtered[0], isDefault: true };
        }
        return filtered;
      });
      showToast('Address removed');
    },
    [showToast]
  );

  const submitSupportTicket = useCallback(
    ({ topic, orderId, message }) => {
      const cleanMsg = String(message || '').trim();
      if (!cleanMsg) return false;
      const ticket = {
        id: `TKT-${Math.floor(1000 + Math.random() * 9000)}`,
        topic: topic || 'Order Inquiry',
        orderId: orderId || 'General',
        message: cleanMsg,
        status: 'Open • Concierge Assigned',
        createdAt: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      };
      setTickets((prev) => [ticket, ...prev]);
      showToast(`Support ticket ${ticket.id} submitted`);
      return true;
    },
    [showToast]
  );

  const resolveSupportTicket = useCallback((id) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: 'Resolved' } : t))
    );
  }, []);

  const resetDemoAccount = useCallback(() => {
    setProfile(DEFAULT_PROFILE);
    setWalletBalance(25);
    setOrders(buildInitialOrders());
    setAddresses(DEFAULT_ADDRESSES);
    setTickets([]);
    onChangeZip?.('10001');
    showToast('Account restored to default demo state');
  }, [onChangeZip, showToast]);

  return {
    profile,
    walletBalance,
    orders,
    addresses,
    tickets,
    addWalletFunds,
    redeemGiftCard,
    updateProfile,
    recordOrder,
    addAddress,
    selectDefaultAddress,
    removeAddress,
    submitSupportTicket,
    resolveSupportTicket,
    resetDemoAccount
  };
}
