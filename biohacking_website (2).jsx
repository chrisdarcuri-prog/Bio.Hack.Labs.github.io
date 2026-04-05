<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>BioHack Lab</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;800&display=swap" rel="stylesheet">

<style>
* {margin:0; padding:0; box-sizing:border-box;}

body {
  font-family:'Inter',sans-serif;
  background:#020202;
  color:#fff;
  overflow-x:hidden;
}

.container {max-width:1200px; margin:auto; padding:20px;}

/* NAV */
nav {
  display:flex; justify-content:space-between; align-items:center;
  padding:20px 0; border-bottom:1px solid #111;
}

nav h2 {font-weight:800; letter-spacing:1px;}

nav a {
  color:#aaa; margin-left:30px; text-decoration:none; font-size:14px;
  transition:0.3s;
}
nav a:hover {color:#fff;}

/* HERO */
.hero {
  text-align:center; padding:140px 20px;
  background:radial-gradient(circle at top, rgba(255,255,255,0.08), transparent 60%);
}

.hero h1 {
  font-size:64px; font-weight:800; letter-spacing:-2px;
  background:linear-gradient(90deg,#fff,#aaa);
  -webkit-background-clip:text;
  -webkit-text-fill-color:transparent;
}

.hero p {
  margin-top:20px; color:#aaa; font-size:20px;
  max-width:650px; margin-left:auto; margin-right:auto;
}

/* BUTTONS */
.btn {
  display:inline-block; margin-top:30px; margin-right:10px;
  padding:16px 32px; border-radius:14px;
  background:linear-gradient(135deg,#ffffff,#bfbfbf);
  color:#000; font-weight:600; text-decoration:none;
  transition:0.3s;
}

.btn:hover {transform:translateY(-3px) scale(1.03);}

.btn-outline {
  background:transparent; border:1px solid #444; color:#fff;
}

/* SECTION */
.section {padding:100px 0;}
.section-title {
  text-align:center; font-size:36px; margin-bottom:50px; font-weight:700;
}

/* GRID */
.grid {display:grid; gap:30px;}
.grid-3 {grid-template-columns:repeat(auto-fit,minmax(260px,1fr));}

/* CARD */
.card {
  background:linear-gradient(145deg,#0a0a0a,#111);
  border:1px solid #1f1f1f;
  padding:30px;
  border-radius:20px;
  transition:0.35s;
  position:relative;
  overflow:hidden;
}

.card::before {
  content:"";
  position:absolute;
  inset:0;
  background:linear-gradient(120deg,transparent,rgba(255,255,255,0.08),transparent);
  opacity:0;
  transition:0.4s;
}

.card:hover::before {opacity:1;}

.card:hover {
  transform:translateY(-10px);
  border-color:#444;
}

.card h3 {margin-bottom:12px; font-size:20px;}
.card p {color:#aaa; font-size:14px;}

.small {font-size:12px; color:#666; margin-top:8px;}

/* GLOW DIVIDER */
.divider {
  height:1px;
  background:linear-gradient(to right,transparent,#333,transparent);
  margin:80px 0;
}

/* CTA */
.cta {
  text-align:center;
  padding:100px 20px;
  background:radial-gradient(circle at center, rgba(255,255,255,0.05), transparent 70%);
}

.cta h2 {font-size:32px; margin-bottom:10px;}
.cta p {color:#aaa; margin-bottom:20px;}

/* FOOTER */
footer {
  border-top:1px solid #111;
  padding:50px 0;
  text-align:center;
  color:#777;
}

</style>
</head>

<body>

<div class="container">

<nav>
  <h2>BioHack Lab</h2>
  <div>
    <a href="#">Products</a>
    <a href="#">Protocols</a>
    <a href="#">Science</a>
  </div>
</nav>

<section class="hero">
  <h1>Upgrade Your Biology</h1>
  <p>Elite biohacking protocols, supplements, and performance systems designed to unlock peak human potential.</p>
  <a class="btn">Shop Stack</a>
  <a class="btn btn-outline">Explore Science</a>
</section>

<div class="divider"></div>

<section class="section">
  <h2 class="section-title">Performance Pillars</h2>
  <div class="grid grid-3">
    <div class="card"><h3>⚡ Energy</h3><p>Maximize mitochondrial output and daily performance capacity.</p></div>
    <div class="card"><h3>🧠 Focus</h3><p>Enhance cognition, clarity, and sustained deep work ability.</p></div>
    <div class="card"><h3>💪 Recovery</h3><p>Accelerate repair, optimize sleep, and increase resilience.</p></div>
  </div>
</section>

<div class="divider"></div>

<section class="section">
  <h2 class="section-title">Top Biohacking Stack</h2>
  <div class="grid grid-3">
    <div class="card"><h3>Methylene Blue</h3><p>Enhances mitochondrial efficiency and cognitive performance.</p><a class="btn">Shop</a></div>
    <div class="card"><h3>Hydrogen Water</h3><p>Reduces oxidative stress and improves recovery.</p><a class="btn">Shop</a></div>
    <div class="card"><h3>BPC-157</h3><p>Supports accelerated healing and tissue repair.</p><a class="btn">Shop</a></div>
  </div>
</section>

<div class="divider"></div>

<section class="section">
  <h2 class="section-title">Evidence-Based Supplements</h2>
  <div class="grid grid-3">
    <div class="card"><h3>Glycine</h3><p>Improves sleep latency and recovery quality.</p><p class="small">Human trials</p></div>
    <div class="card"><h3>Ca-AKG</h3><p>Supports metabolic energy and longevity pathways.</p></div>
    <div class="card"><h3>Fisetin</h3><p>Targets senescent cells linked to aging.</p></div>
    <div class="card"><h3>Magnesium</h3><p>Enhances relaxation and sleep efficiency.</p></div>
    <div class="card"><h3>NMN</h3><p>Boosts NAD+ for cellular energy.</p></div>
    <div class="card"><h3>Pterostilbene</h3><p>Powerful antioxidant with high bioavailability.</p></div>
  </div>
</section>

<div class="divider"></div>

<section class="section">
  <h2 class="section-title">Daily Protocol</h2>
  <div class="grid grid-3">
    <div class="card"><h3>Morning</h3><p>Sunlight, hydration, cold exposure.</p></div>
    <div class="card"><h3>Midday</h3><p>Fuel, focus, supplementation.</p></div>
    <div class="card"><h3>Night</h3><p>Recovery, magnesium, sleep optimization.</p></div>
  </div>
</section>

<section class="cta">
  <h2>Join the Biohacking Movement</h2>
  <p>Get elite protocols, stacks, and performance insights weekly.</p>
  <a class="btn">Join Now</a>
</section>

<footer>
  <p>BioHack Lab — Optimize your biology. Dominate your life.</p>
  <p>Not medical advice. Consult a professional.</p>
</footer>

</div>

</body>
</html>
