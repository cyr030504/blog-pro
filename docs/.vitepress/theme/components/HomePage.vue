<template>
  <div class="home-wrapper">
    <div class="hero-section">
      <div class="hero-info">
        <h1 class="author-name">Welcome To My Blog</h1>
        <p class="motto">Stay foolish, Stay hungry.</p>
        <p class="tags">/ 斜杠青年 / 人间清醒 / 工具控 /</p>
      </div>
      <div class="hero-avatar">
        <img src="https://ts3.tc.mm.bing.net/th/id/OIP-C.IqWCdu4Anma0S3NAiE0MoAHaHa?cb=defcachec2&rs=1&pid=ImgDetMain&o=7&rm=3" alt="Avatar" />
      </div>
    </div>
    <div class="card-container">
      <a v-for="card in cards" :key="card.title" :href="card.link" class="card">
        <div class="card-content">
          <h2>{{ card.title }}</h2>
          <p>{{ card.description }}</p>
        </div>
      </a>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const cards = ref([
  { title: '技术文章', description: '基础知识、技术进阶、项目实战', link: '/tech/' },
  { title: '笔面试题目', description: '简历、手撕题、八股文、算法', link: '/interview/' },
  { title: '平时随想', description: '记录日常生活中的思考、感悟与灵感。', link: '/thoughts/' },
  { title: '个人介绍', description: '关于我，一个热爱技术与设计的前端开发者。', link: '/about/' },
]);
</script>
