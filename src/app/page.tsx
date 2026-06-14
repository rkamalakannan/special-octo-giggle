"use client";

import { useState } from "react";

type Traveler = {
  id: string;
  age: number;
};

type PricingData = {
  origin: string;
  destination: string;
  date: string;
  adults: number;
  prices: {
    flight: number;
    dayTrain: number;
    nightTrain: number;
  };
  hotelPerNight: number;
};

const COMMON_ROUTES = [
  { origin: "Vienna", dest: "Amsterdam", distance: "15h" },
  { origin: "Vienna", dest: "Berlin", distance: "8h" },
  { origin: "Vienna", dest: "Munich", distance: "4h" },
  { origin: "Berlin", dest: "Paris", distance: "12h" },
  { origin: "Munich", dest: "Zurich", distance: "5h" },
];

export default function Home() {
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [nightjetPrice, setNightjetPrice] = useState("");
  const [travelers, setTravelers] = useState<Traveler[]>([{ id: "1", age: 30 }]);
  const [pricingData, setPricingData] = useState<PricingData | null>(null);
  const [loading, setLoading] = useState(false);

  const addTraveler = () => {
    setTravelers([...travelers, { id: Date.now().toString(), age: 30 }]);
  };

  const updateTraveler = (id: string, age: number) => {
    setTravelers(
      travelers.map((t) => (t.id === id ? { ...t, age } : t)),
    );
  };

  const removeTraveler = (id: string) => {
    if (travelers.length > 1) {
      setTravelers(travelers.filter((t) => t.id !== id));
    }
  };

  const fetchPricing = async () => {
    if (!origin || !destination || !date) return;
    
    setLoading(true);
    try {
      const res = await fetch(`/api/pricing?origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}&date=${date}&adults=${travelers.length}`);
      const data = await res.json();
      setPricingData(data);
    } catch {
      setPricingData(null);
    }
    setLoading(false);
  };

  const calculateComparison = () => {
    if (!pricingData) return null;
    
    const njPrice = parseFloat(nightjetPrice) || pricingData.prices.nightTrain;
    const hotelPerNight = 120;

    return {
      nightjet: {
        trainPrice: njPrice,
        hotelSaved: -hotelPerNight * travelers.length,
        total: njPrice - hotelPerNight * travelers.length,
      },
      dayTrain: {
        trainPrice: pricingData.prices.dayTrain,
        hotel: hotelPerNight,
        total: pricingData.prices.dayTrain + hotelPerNight,
      },
      flight: {
        flightPrice: pricingData.prices.flight,
        hotel: 0,
        total: pricingData.prices.flight,
      },
    };
  };

  const results = calculateComparison();

  return (
    <main className="min-h-screen bg-neutral-900 text-white p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Train vs Flight Cost Calculator</h1>
        <p className="text-neutral-400 mb-8">
          Compare night trains (saves hotel) vs day trains + hotel vs flights. 
          Nightjet prices require manual entry - check oebb.at or nightjet.com.
        </p>

        <div className="grid gap-6 md:grid-cols-2 mb-8">
          <div className="bg-neutral-800 p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-4">Trip Details</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-1">Origin</label>
                <input
                  type="text"
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  placeholder="e.g. Vienna"
                  className="w-full bg-neutral-700 rounded px-3 py-2"
                  list="origins"
                />
                <datalist id="origins">
                  {[...new Set(COMMON_ROUTES.map(r => r.origin))].map(o => (
                    <option key={o} value={o} />
                  ))}
                </datalist>
              </div>
              
              <div>
                <label className="block text-sm mb-1">Destination</label>
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="e.g. Amsterdam"
                  className="w-full bg-neutral-700 rounded px-3 py-2"
                  list="destinations"
                />
                <datalist id="destinations">
                  {[...new Set(COMMON_ROUTES.map(r => r.dest))].map(d => (
                    <option key={d} value={d} />
                  ))}
                </datalist>
              </div>
              
              <div>
                <label className="block text-sm mb-1">Travel Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-neutral-700 rounded px-3 py-2"
                />
              </div>
            </div>
          </div>

          <div className="bg-neutral-800 p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-4">Travelers</h2>
            
            <div className="space-y-3 mb-4">
              {travelers.map((t, i) => (
                <div key={t.id} className="flex items-center gap-2">
                  <span className="text-sm w-16">Person {i + 1}</span>
                  <input
                    type="number"
                    value={t.age}
                    onChange={(e) => updateTraveler(t.id, parseInt(e.target.value) || 0)}
                    placeholder="Age"
                    className="bg-neutral-700 rounded px-3 py-2 w-24"
                    min="0"
                  />
                  {travelers.length > 1 && (
                    <button
                      onClick={() => removeTraveler(t.id)}
                      className="text-red-400 hover:text-red-300 px-2"
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}
            </div>
            
            <button
              onClick={addTraveler}
              className="text-sm text-blue-400 hover:text-blue-300"
            >
              + Add Traveler
            </button>
          </div>
        </div>

        <div className="bg-neutral-800 p-6 rounded-lg mb-8">
          <h2 className="text-xl font-semibold mb-4">Nightjet Price (Manual Entry)</h2>
          <p className="text-sm text-neutral-400 mb-2">
            Enter the total night train price from oebb.at or nightjet.com
          </p>
          <input
            type="number"
            value={nightjetPrice}
            onChange={(e) => setNightjetPrice(e.target.value)}
            placeholder="Total price in EUR (optional - uses estimate if empty)"
            className="w-full bg-neutral-700 rounded px-3 py-2"
          />
        </div>

        <div className="flex gap-4 mb-8">
          <button
            onClick={fetchPricing}
            disabled={loading || !origin || !destination || !date}
            className="flex-1 bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold disabled:opacity-50"
          >
            {loading ? "Loading..." : "Get Price Estimates"}
          </button>
          
          <button
onClick={() => {
               if (origin && destination && date) {
                 const route = COMMON_ROUTES.find(r => r.origin === origin && r.dest === destination);
                 if (route) {
                   const hours = parseInt(route.distance);
                   const mockNJ = hours > 10 ? travelers.length * 95 : travelers.length * 75;
                   setNightjetPrice(mockNJ.toString());
                 }
                 fetchPricing();
               }
             }}
            disabled={loading}
            className="flex-1 bg-green-600 hover:bg-green-700 py-3 rounded-lg font-semibold disabled:opacity-50"
          >
            Quick Estimate
          </button>
        </div>

        {results && pricingData && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Results for {travelers.length} traveler(s)</h2>
            
            <div className="bg-green-900/30 border border-green-500/30 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-green-400 mb-2">Nightjet (Overnight)</h3>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>Train ticket:</span>
                  <span>€{results.nightjet.trainPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-green-300">
                  <span>Hotel saved (1 night):</span>
                  <span>€{Math.abs(results.nightjet.hotelSaved).toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t border-green-500/30">
                  <span>Total effective cost:</span>
                  <span>€{results.nightjet.total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="bg-neutral-800 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-blue-400 mb-2">Day Train + Hotel</h3>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>Train ticket:</span>
                  <span>€{results.dayTrain.trainPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Hotel (1 night):</span>
                  <span>€{results.dayTrain.hotel.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t border-neutral-600">
                  <span>Total:</span>
                  <span>€{results.dayTrain.total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="bg-neutral-800 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-purple-400 mb-2">Flight</h3>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>Flight ticket:</span>
                  <span>€{results.flight.flightPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Hotel:</span>
                  <span>€{results.flight.hotel.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t border-neutral-600">
                  <span>Total:</span>
                  <span>€{results.flight.total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="bg-yellow-900/30 border border-yellow-500/30 p-4 rounded-lg">
              <p className="text-sm font-semibold text-yellow-300">
                Nightjet saves: €{(results.dayTrain.total - results.nightjet.total).toFixed(2)} vs day train + hotel
              </p>
              <p className="text-sm font-semibold text-yellow-300">
                Nightjet saves: €{(results.flight.total - results.nightjet.total).toFixed(2)} vs flight + hotel
              </p>
            </div>

            <div className="text-xs text-neutral-500">
              <p>Pricing estimates from /api/pricing. Integration points:</p>
              <p>- Flights: Skyscanner, Amadeus, or Google QPX API</p>
              <p>- Day trains: Trainline API or national rail APIs</p>
              <p>- Nightjet: Manual entry (scraping not available)</p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}