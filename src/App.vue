<template>
  <nav>
    <router-link to="/">Home</router-link> |
    <router-link to="/about">About</router-link> |
    <router-link to="/projects">Projects</router-link>
  </nav>

  <router-view />
</template>

<style scoped>

nav {
  background: teal;
  color: white;
  padding: 10px;
  display: flex;
  justify-content: center;
  align-items: center;
}

nav a {
  color: white;
  text-decoration: none;
  margin: 0 5px;
}

/* Active link */
nav a.router-link-active {
  color: yellow;
  font-weight: bold;
}

/* Exact active link (optional) */
nav a.router-link-exact-active {
  text-decoration: underline;
}
</style>