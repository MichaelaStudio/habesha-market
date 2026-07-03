<template>
  <section class="hero">
    <div class="hero-card">
      <div class="hero-copy">
        <p class="eyebrow">Authentic Ethiopian Style</p>
        <h1>Discover modern fashion and traditional food in one elegant marketplace.</h1>
        <p class="subtext">Shop curated clothing, handmade pieces, coffee, and timeless Ethiopian flavors with fast delivery and premium presentation.</p>
        <div class="actions">
          <router-link to="/products" class="btn primary">Shop now</router-link>
          <router-link to="/products" class="btn secondary">Explore collections</router-link>
        </div>

        <div class="category-chips">
          <span>👗 Traditional Clothes</span>
          <span>☕ Coffee</span>
          <span>🥘 Food</span>
          <span>🌶️ Spices</span>
          <span>🎁 Gift Sets</span>
        </div>

        <div class="highlights">
          <span>✅ Free delivery over 3000 ETB</span>
          <span>✅ Premium quality</span>
          <span>✅ Fresh traditional foods</span>
        </div>
      </div>
      <div class="hero-visual">
        <div class="visual-card large">
          <img src="../../assets/images/traditional-food.svg" alt="Traditional Ethiopian food" />
        </div>
        <div class="visual-stack">
          <div class="visual-card small">
            <img src="../../assets/images/traditional-cloth.svg" alt="Traditional Ethiopian cloth" />
          </div>
          <div class="visual-card small alt">
            <img src="../../assets/images/shoe1.svg" alt="Modern fashion item" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding: 36px 0 18px;
  background: linear-gradient(135deg, #fff8f0 0%, #fef3c7 45%, #fff7ed 100%);
}

.hero-card {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 24px;
  padding: 28px;
  border-radius: 28px;
  background: rgba(255,255,255,0.9);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.08);
}

.eyebrow {
  text-transform: uppercase;
  color: #b45309;
  font-weight: 800;
  letter-spacing: 0.2em;
  margin-bottom: 10px;
}

h1 {
  font-size: clamp(32px, 4vw, 48px);
  line-height: 1.1;
  margin-bottom: 12px;
}

.subtext {
  color: #6b7280;
  font-size: 16px;
  line-height: 1.6;
  margin-bottom: 18px;
}

.actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 16px;
}

.btn {
  display: inline-block;
  padding: 12px 18px;
  border-radius: 999px;
  font-weight: 700;
}

.btn.primary {
  background: linear-gradient(135deg, #b45309, #92400e);
  color: white;
}

.btn.secondary {
  background: #fff7ed;
  color: #92400e;
  border: 1px solid #fed7aa;
}

.category-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 16px;
}

.category-chips span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 10px 14px;
  background: white;
  border-radius: 999px;
  border: 1px solid rgba(156, 163, 175, 0.25);
  font-weight: 700;
}

.highlights {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  color: #4b5563;
  font-size: 14px;
}

.hero-visual {
  display: grid;
  gap: 14px;
}

.visual-card {
  border-radius: 20px;
  overflow: hidden;
  background: white;
  box-shadow: inset 0 0 0 1px rgba(0,0,0,0.04);
}

.visual-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.large {
  height: 260px;
}

.visual-stack {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.small {
  height: 160px;
}

.alt {
  background: #fef2f2;
}

@media (max-width: 900px) {
  .hero-card {
    grid-template-columns: 1fr;
  }
}
</style>