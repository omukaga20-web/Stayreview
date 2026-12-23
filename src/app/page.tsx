"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";

const hotels = [
  {
    name: "The Azure Palms",
    location: "Miami Beach, Florida",
    rating: "4.9",
    reviews: "2.4k",
    reward: "$25",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Casa Neró",
    location: "Mallorca, Spain",
    rating: "4.8",
    reviews: "1.8k",
    reward: "$20",
    image:
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "The Kyoto House",
    location: "Kyoto, Japan",
    rating: "4.9",
    reviews: "3.1k",
    reward: "$30",
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=85",
  },
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState("");

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(
      query.trim()
        ? `Showing verified stays for “${query.trim()}”`
        : "Showing popular verified stays"
    );
  }

  return (
    <main>
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="brand" href="#" aria-label="StayWorth home">
          <span className="brand-mark">S</span>
          <span>StayWorth</span>
        </a>
        <div className="nav-links">
          <a href="#hotels">Explore stays</a>
          <a href="#how-it-works">How it works</a>
          <a href="#community">Community</a>
        </div>
        <div className="nav-actions">
          <Link className="text-button" href="/admin">Admin console</Link>
          <Link className="primary-button" href="/member">Member dashboard</Link>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />
        <div className="hero-content">
          <p className="eyebrow">TRUSTED TRAVEL REVIEWS</p>
          <h1>Stay honest.<br /><em>Get rewarded.</em></h1>
          <p className="hero-copy">
            Discover exceptional hotels through real, verified guest experiences—
            and earn rewards for sharing your own.
          </p>
          <form className="search-panel" onSubmit={handleSearch}>
            <label>
              <span>Where to?</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="City or hotel"
                aria-label="City or hotel"
              />
            </label>
            <label>
              <span>Check in</span>
              <input type="text" placeholder="Add dates" aria-label="Check in" />
            </label>
            <label>
              <span>Guests</span>
              <select aria-label="Guests" defaultValue="2">
                <option value="1">1 guest</option>
                <option value="2">2 guests</option>
                <option value="3">3 guests</option>
                <option value="4">4+ guests</option>
              </select>
            </label>
            <button className="search-button" type="submit" aria-label="Search stays">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" />
                <path d="m16 16 4 4" />
              </svg>
            </button>
          </form>
          {notice && <p className="search-notice" role="status">{notice}</p>}
        </div>
      </section>

      <section className="hotel-section" id="hotels">
        <div className="section-heading">
          <div>
            <p className="eyebrow dark-eyebrow">HANDPICKED FOR YOU</p>
            <h2>Worth checking in</h2>
          </div>
          <button className="outline-button" type="button">
            View all stays
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <div className="hotel-grid">
          {hotels.map((hotel) => (
            <article className="hotel-card" key={hotel.name}>
              <div className="hotel-image">
                <Image
                  src={hotel.image}
                  alt={hotel.name}
                  fill
                  sizes="(max-width: 850px) 100vw, 33vw"
                  unoptimized
                />
                <span className="reward-badge">Earn {hotel.reward}</span>
              </div>
              <div className="hotel-details">
                <div>
                  <h3>{hotel.name}</h3>
                  <p>{hotel.location}</p>
                </div>
                <div className="rating" aria-label={`${hotel.rating} out of 5`}>
                  <span>★</span>
                  <strong>{hotel.rating}</strong>
                  <small>({hotel.reviews})</small>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="steps-section" id="how-it-works">
        <p className="eyebrow">SIMPLE &amp; VERIFIED</p>
        <h2>From your stay to your wallet</h2>
        <div className="steps">
          <div className="step">
            <span>01</span>
            <h3>Book your stay</h3>
            <p>Choose a verified property and enjoy an exceptional experience.</p>
          </div>
          <div className="step">
            <span>02</span>
            <h3>Share honestly</h3>
            <p>Post a thoughtful, verified review about your real experience.</p>
          </div>
          <div className="step">
            <span>03</span>
            <h3>Earn rewards</h3>
            <p>Receive credits after your review passes a quality check.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
