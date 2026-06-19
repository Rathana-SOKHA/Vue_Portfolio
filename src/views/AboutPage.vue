<template>
  <div class="about-page">
    <!-- HERO -->
    <div class="hero">
      <h1>About Me 👨‍💻</h1>
      <p>
        I am a passionate web developer focused on building modern, responsive,
        and user-friendly web applications using Vue 3 and Laravel.
      </p>
    </div>

    <!-- INFO CARDS -->
    <div class="cards">
      <div class="card">
        <h3>🎯 Mission</h3>
        <p>
          To create clean and efficient web applications that solve real-world problems.
        </p>
      </div>

      <div class="card">
        <h3>💡 Skills</h3>
        <p>Vue 3, Laravel, JavaScript, MySQL, REST API</p>
      </div>

      <div class="card">
        <h3>🚀 Experience</h3>
        <p>
          Building small-to-medium web projects and learning modern frameworks.
        </p>
      </div>
    </div>

    <!-- FOOTER NOTE -->
    <div class="footer-note">
      <p>“Keep learning, keep building.”</p>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
/* PAGE */
.about-page {
  min-height: 100vh;
  padding: 40px 20px;
  background: #f5f7fb;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 40px;
}

/* HERO */
.hero {
  text-align: center;
  max-width: 700px;
}

.hero h1 {
  font-size: 40px;
  color: teal;
  margin-bottom: 10px;
}

.hero p {
  color: #555;
  line-height: 1.6;
}

/* CARDS */
.cards {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  justify-content: center;
}

.card {
  background: white;
  padding: 20px;
  border-radius: 12px;
  width: 250px;

  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
  transition: 0.3s;
  text-align: center;
}

.card:hover {
  transform: translateY(-5px);
}

.card h3 {
  color: teal;
  margin-bottom: 10px;
}

.card p {
  color: #555;
  font-size: 14px;
  line-height: 1.5;
}

/* FOOTER NOTE */
.footer-note {
  margin-top: 10px;
  font-style: italic;
  color: #777;
}
</style>