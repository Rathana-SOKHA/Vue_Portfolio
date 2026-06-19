<template>
  <div class="home">
    <div class="hero">
      <h1>Hi, I'm a Vue Developer 👋</h1>

      <p>
        I build modern web applications using Vue 3, Laravel, and clean UI design.
        This is my portfolio project showcasing my skills and projects.
      </p>

      <router-link to="/projects" class="btn">
        View My Projects
      </router-link>
    </div>

    <div class="cards">
      <div class="card">
        <h3>Frontend</h3>
        <p>Vue 3, HTML, CSS, JavaScript</p>
      </div>

      <div class="card">
        <h3>Backend</h3>
        <p>Laravel, REST API, MySQL</p>
      </div>

      <div class="card">
        <h3>Tools</h3>
        <p>Git, GitHub, VS Code</p>
      </div>
    </div>
  </div>

</template>

<script setup>
</script>

<style scoped>
/* PAGE */
.home {
  min-height: 100vh;
  padding: 40px 20px;
  background: #f5f7fb;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 40px;
}

/* HERO SECTION */
.hero {
  text-align: center;
  max-width: 700px;
}

.hero h1 {
  font-size: 40px;
  color: teal;
  margin-bottom: 15px;
}

.hero p {
  color: #555;
  line-height: 1.6;
  margin-bottom: 20px;
  font-size: 16px;
}

/* BUTTON */
.btn {
  display: inline-block;
  padding: 12px 20px;
  background: teal;
  color: white;
  border-radius: 8px;
  text-decoration: none;
  transition: 0.3s;
}

.btn:hover {
  background: #0f6f6f;
  transform: translateY(-2px);
}

/* CARDS SECTION */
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
  width: 220px;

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
}
</style>
