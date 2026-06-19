import { createWebHistory, createRouter } from "vue-router";
import Homepage from "@/views/Homepage.vue";
import PageNotFound from "@/views/PageNotFound.vue";
import AboutPage from "@/views/AboutPage.vue";
import ProjectPage from "@/views/ProjectPage.vue";
import ProjectDetail from "@/views/ProjectDetail.vue";

const routes = [
  {
    path: "/",
    name: "homepage",
    component: Homepage,
  },
  {
    path: "/about",
    name: "aboutpage",
    component: AboutPage,
  },
  {
    path: "/projects",
    name: "projectpage",
    component: ProjectPage,
  },
  // dynamic route
  { 
    path: "/projects/:id",
    name: "projectdetail", 
    component: ProjectDetail 
  },
  {
    path: "/:pathMatch(.*)*",
    name: "not-found",
    component: PageNotFound,
  },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
});
