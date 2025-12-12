// Home.jsx (Combined with centered hero + hover cards)
import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";


export default function Home() {
return (
<div className="home shell">


{/* HERO SECTION */}
<section className="hero">
<div className="hero-content">
<h1 className="hero-title">
Farm-Fresh Quality, <span className="highlight">Delivered Daily.</span>
</h1>


<p className="hero-sub">
Handpicked seasonal fruits, sourced directly from local farms. Experience premium taste
and nutrition delivered right to your doorstep, skipping the store hassle.
</p>


<ul className="hero-features">
<li>🌱 Small-batch organic quality</li>
<li>🚚 Reliable neighborhood delivery</li>
<li>💚 Handpicked for maximum freshness</li>
</ul>
</div>


<div className="hero-right">
<div className="hero-card">
<img
alt="basket"
src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-UvjWG4lwAiHD4In3Lon_nEUkj4mP8XOBwg&s"
/>
</div>
</div>
</section>


{/* WHY SECTION WITH CARDS */}
<section id="why" className="why shell">
<h2 className="section-title">Why Choose Fruit mStore for Your Kitchen?</h2>


<div className="why-grid">
<div className="why-card hover-card">
<strong>Unmatched Quality Assurance</strong>
<p>We only source seasonal produce from trusted local farms, guaranteeing peak flavor and nutrition.</p>
</div>


<div className="why-card hover-card">
<strong>Sustainable & Eco-Friendly</strong>
<p>Committed to the planet: we use compostable bags and minimal, plastic-free packaging.</p>
</div>


<div className="why-card hover-card">
<strong>Hassle-Free Guarantee</strong>
<p>Not 100% satisfied with your order? We offer quick replacements or a full refund, no questions asked.</p>
</div>
</div>
</section>
</div>
);
}