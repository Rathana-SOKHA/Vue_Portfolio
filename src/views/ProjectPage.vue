<template>
  <div class="projects-page">
    <h1>My Projects 🚀</h1>

    <div class="grid">
      <div class="card" v-for="project in projects" :key="project.id">
        <h4>{{ project.title }}</h4>

        <p class="desc">
          {{ project.description }}
        </p>

        <p class="tech">
          <strong>Tech:</strong> {{ project.tech.join(", ") }}
        </p>

        <router-link :to="`/projects/${project.id}`" class="btn">
          View Details →
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
const projects = [
  {
    id: 1,
    title: "Student Management System",
    description: "Manage student information and grades.",
    tech: ["Vue 3", "Laravel", "MySQL"],
  },
  {
    id: 2,
    title: "Employee Management System",
    description: "Manage employee records and attendance.",
    tech: ["Vue 3", "Laravel", "MySQL"],
  },
  {
    id: 3,
    title: "E-Commerce Website",
    description: "Online store with products and shopping cart.",
    tech: ["Vue 3", "Pinia", "Laravel"],
  },
];
</script>

<style scoped>
/* PAGE */
.projects-page {
  padding: 40px 20px;
  background: #f5f7fb;
  min-height: 100vh;
}

/* TITLE */
h1 {
  text-align: center;
  color: teal;
  margin-bottom: 30px;
  font-size: 32px;
}

/* GRID */
.grid {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: center;
}

/* CARD */
.card {
  width: 300px;
  background: white;
  border-radius: 12px;
  padding: 20px;

  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
  transition: 0.3s;

  display: flex;
  flex-direction: column;
  gap: 10px;
}

.card:hover {
  transform: translateY(-6px);
}

/* TITLE */
.card h4 {
  color: teal;
  font-size: 20px;
}

/* DESCRIPTION */
.desc {
  color: #555;
  line-height: 1.5;
}

/* TECH */
.tech {
  color: #444;
  font-size: 14px;
}

/* BUTTON */
.btn {
  margin-top: auto;
  display: inline-block;
  padding: 10px 12px;
  background: teal;
  color: white;
  border-radius: 8px;
  text-decoration: none;
  text-align: center;
  transition: 0.3s;
}

.btn:hover {
  background: #0f6f6f;
}
</style>