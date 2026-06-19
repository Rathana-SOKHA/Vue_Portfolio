<template>
  <div class="not-found">
    <div class="card">
      <h1>404</h1>

      <h2>Page Not Found</h2>

      <p>
        The page you are looking for doesn’t exist or has been moved.
      </p>

      <router-link to="/" class="btn">
        ← Go Home
      </router-link>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
/* PAGE CENTER */
.not-found {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;

  background: linear-gradient(135deg, #f5f7fb, #eafafa);
}

/* CARD */
.card {
  text-align: center;
  background: white;
  padding: 40px 30px;
  border-radius: 15px;

  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);

  width: 350px;

  animation: fadeIn 0.6s ease-in-out;
}

/* BIG 404 */
.card h1 {
  font-size: 80px;
  color: teal;
  margin-bottom: 10px;
}

/* TITLE */
.card h2 {
  margin-bottom: 10px;
  color: #222;
}

/* TEXT */
.card p {
  color: #666;
  font-size: 14px;
  line-height: 1.6;
  margin-bottom: 20px;
}

/* BUTTON */
.btn {
  display: inline-block;
  padding: 10px 16px;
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

/* ANIMATION */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>