'use client';

import { useEffect, useState } from 'react';
import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton, useAuth } from '@clerk/nextjs';
import { Calendar, CreditCard, LogIn, MapPin, Phone, Search, Star } from 'lucide-react';
import { getAvailability, registerOrLogin, searchServices, ServiceResult } from '../lib/api';

type SlotDay = { date: string; slotsAvailable: number; slots: string[] };

export function SearchPanel() {
  const clerkEnabled = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

  if (clerkEnabled) {
    return <ClerkSearchPanel />;
  }

  return <LocalDevSearchPanel />;
}

function LocalDevSearchPanel() {
  const [type, setType] = useState('MRI');
  const [location, setLocation] = useState('');
  const [email, setEmail] = useState('patient@example.com');
  const [password, setPassword] = useState('password123');
  const [loggedIn, setLoggedIn] = useState(false);
  const [results, setResults] = useState<ServiceResult[]>([]);
  const [selected, setSelected] = useState<ServiceResult | null>(null);
  const [slots, setSlots] = useState<SlotDay[]>([]);
  const [message, setMessage] = useState('Log in first, then search for a hospital service.');
  const [loading, setLoading] = useState(false);

  useEffect(() => {}, []);

  async function login() {
    setLoading(true);
    try {
      await registerOrLogin(email, password);
      setLoggedIn(true);
      setMessage('You are logged in. Now search for a service near you.');
    } catch {
      setMessage('Login had a problem. Please use a valid email and at least 8 password letters.');
    } finally {
      setLoading(false);
    }
  }

  async function search() {
    if (!loggedIn) {
      setMessage('Please log in before searching.');
      return;
    }

    setLoading(true);
    setSelected(null);
    setSlots([]);
    setMessage('Searching nearby hospitals...');

    try {
      const coords = await getCurrentPosition();
      const items = await searchServices(type, location || 'near me', coords);
      setResults(items);
      setMessage(`Found ${items.length} nearby hospitals with prices, slots, ratings, distance, and phone numbers.`);
    } catch {
      const items = await searchServices(type, location || 'near me');
      setResults(items);
      setMessage(`Found ${items.length} nearby hospitals. I used the backup map search.`);
    } finally {
      setLoading(false);
    }
  }

  async function choose(service: ServiceResult) {
    setSelected(service);
    setSlots(await getAvailability(service.id));
  }

  return (
    <section id="search" className="searchShell">
      <div className="loginBox">
        <h2>Log in</h2>
        <label>
          Email
          <input value={email} onChange={(event) => setEmail(event.target.value)} />
        </label>
        <label>
          Password
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
        </label>
        <button className="primaryButton" onClick={login} disabled={loading || loggedIn}>
          <LogIn size={18} /> {loggedIn ? 'Logged in' : 'Log in'}
        </button>
      </div>

      <div className="filters" aria-label="Search filters">
        <label>
          Search
          <input value={type} onChange={(event) => setType(event.target.value)} placeholder="X-Ray near me, blood test, MRI price" />
        </label>
        <label>
          Your location
          <input value={location} onChange={(event) => setLocation(event.target.value)} placeholder="Enter your city, area, or address" />
        </label>
        <button className="primaryButton searchButton" onClick={search} disabled={loading}>
          <Search size={18} /> {loading ? 'Searching...' : 'Search hospitals'}
        </button>
      </div>

      <p className="statusText">{message}</p>

      <div className="grid">
        <div>
          <h2>Nearest matches</h2>
          <div className="cards">
            {results.map((item) => (
              <button className="serviceCard" key={item.id} onClick={() => choose(item)}>
                <span className="hospitalName">{item.hospital?.name}</span>
                <strong>{item.serviceType}</strong>
                <em>{item.currency} {item.priceNow}</em>
                <small><MapPin size={14} /> {item.distanceKm} km away - {item.hospital?.address}</small>
                <small><Star size={14} /> {item.hospital?.ratings} rating</small>
                <small><Phone size={14} /> {item.hospital?.phone}</small>
                <small><Calendar size={14} /> {item.availableSlots?.[0]?.slotsAvailable ?? 0} slots today</small>
              </button>
            ))}
          </div>
        </div>

        <aside className="bookingBox" aria-live="polite">
          <h2>Booking</h2>
          {selected ? (
            <>
              <p><strong>{selected.serviceType}</strong> at {selected.hospital?.name}</p>
              <p className="price"><CreditCard size={18} /> {selected.currency} {selected.priceNow}</p>
              <p><Phone size={18} /> {selected.hospital?.phone}</p>
              <p><MapPin size={18} /> {selected.distanceKm} km away</p>
              <h3><Calendar size={18} /> Open days</h3>
              <div className="slots">
                {slots.slice(0, 5).map((day) => (
                  <button key={day.date}>{day.date}<span>{day.slotsAvailable} slots</span></button>
                ))}
              </div>
            </>
          ) : (
            <p>Pick a service to see open booking times.</p>
          )}
        </aside>
      </div>
    </section>
  );
}

function ClerkSearchPanel() {
  const { getToken, isSignedIn } = useAuth();
  const [type, setType] = useState('MRI');
  const [location, setLocation] = useState('');
  const [results, setResults] = useState<ServiceResult[]>([]);
  const [selected, setSelected] = useState<ServiceResult | null>(null);
  const [slots, setSlots] = useState<SlotDay[]>([]);
  const [message, setMessage] = useState('Sign up or sign in first. Then search for a hospital service.');
  const [loading, setLoading] = useState(false);

  async function search() {
    if (!isSignedIn) {
      setMessage('Please sign in first.');
      return;
    }

    setLoading(true);
    setSelected(null);
    setSlots([]);
    setMessage('Searching nearby hospitals...');

    try {
      const token = await getToken();
      const coords = await getCurrentPosition();
      const items = await searchServices(type, location || 'near me', coords, token);
      setResults(items);
      setMessage(`Found ${items.length} nearby hospitals with prices, slots, ratings, distance, and phone numbers.`);
    } catch {
      const token = await getToken();
      const items = await searchServices(type, location || 'near me', undefined, token);
      setResults(items);
      setMessage(`Found ${items.length} nearby hospitals. I used the backup map search.`);
    } finally {
      setLoading(false);
    }
  }

  async function choose(service: ServiceResult) {
    setSelected(service);
    setSlots(await getAvailability(service.id));
  }

  return (
    <section id="search" className="searchShell">
      <div className="loginBox authActions">
        <h2>Account</h2>
        <SignedOut>
          <SignUpButton mode="modal">
            <button className="primaryButton">Create account</button>
          </SignUpButton>
          <SignInButton mode="modal">
            <button className="secondaryButton"><LogIn size={18} /> Sign in</button>
          </SignInButton>
        </SignedOut>
        <SignedIn>
          <p>You are signed in.</p>
          <UserButton />
        </SignedIn>
      </div>

      <div className="filters" aria-label="Search filters">
        <label>
          Search
          <input value={type} onChange={(event) => setType(event.target.value)} placeholder="X-Ray near me, blood test, MRI price" />
        </label>
        <label>
          Your location
          <input value={location} onChange={(event) => setLocation(event.target.value)} placeholder="Enter your city, area, or address" />
        </label>
        <button className="primaryButton searchButton" onClick={search} disabled={loading}>
          <Search size={18} /> {loading ? 'Searching...' : 'Search hospitals'}
        </button>
      </div>

      <p className="statusText">{message}</p>
      <ResultsAndBooking results={results} selected={selected} slots={slots} choose={choose} />
    </section>
  );
}

function ResultsAndBooking({
  results,
  selected,
  slots,
  choose
}: {
  results: ServiceResult[];
  selected: ServiceResult | null;
  slots: SlotDay[];
  choose: (service: ServiceResult) => void;
}) {
  return (
    <div className="grid">
      <div>
        <h2>Nearest matches</h2>
        <div className="cards">
          {results.map((item) => (
            <button className="serviceCard" key={item.id} onClick={() => choose(item)}>
              <span className="hospitalName">{item.hospital?.name}</span>
              <strong>{item.serviceType}</strong>
              <em>{item.currency} {item.priceNow}</em>
              <small><MapPin size={14} /> {item.distanceKm} km away - {item.hospital?.address}</small>
              <small><Star size={14} /> {item.hospital?.ratings} rating</small>
              <small><Phone size={14} /> {item.hospital?.phone}</small>
              <small><Calendar size={14} /> {item.availableSlots?.[0]?.slotsAvailable ?? 0} slots today</small>
            </button>
          ))}
        </div>
      </div>

      <aside className="bookingBox" aria-live="polite">
        <h2>Booking</h2>
        {selected ? (
          <>
            <p><strong>{selected.serviceType}</strong> at {selected.hospital?.name}</p>
            <p className="price"><CreditCard size={18} /> {selected.currency} {selected.priceNow}</p>
            <p><Phone size={18} /> {selected.hospital?.phone}</p>
            <p><MapPin size={18} /> {selected.distanceKm} km away</p>
            <h3><Calendar size={18} /> Open days</h3>
            <div className="slots">
              {slots.slice(0, 5).map((day) => (
                <button key={day.date}>{day.date}<span>{day.slotsAvailable} slots</span></button>
              ))}
            </div>
          </>
        ) : (
          <p>Pick a service to see open booking times.</p>
        )}
      </aside>
    </div>
  );
}

function getCurrentPosition(): Promise<{ lat: number; lng: number }> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Location is not available.'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => resolve({ lat: position.coords.latitude, lng: position.coords.longitude }),
      reject,
      { enableHighAccuracy: true, timeout: 7000 }
    );
  });
}
