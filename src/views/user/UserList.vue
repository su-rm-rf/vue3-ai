<script setup lang="ts">
  import { onMounted, ref } from 'vue'

  import { findAll } from '@/api'
  import { type User } from '@/api/types'

  let users = ref<User[]>([])
  onMounted(async () => {
    const res: any = await findAll()
    users.value = res.data
  })
</script>

<template>
  <div class="user">
    <h3>用户列表</h3>
    <ul class="table">
      <li class="table-header">
        <span>用户ID</span>
        <span>用户名</span>
        <span>是否活跃</span>
      </li>
      <li v-for="user in users" class="table-content">
        <span>{{ user.id }}</span>
        <span>{{ user.name }}</span>
        <span>{{ user.isActive }}</span>
      </li>
    </ul>
  </div>
</template>

<style lang="scss" scoped>
  .user {
    .table {
      margin: 20px 0;
      line-height: 40px;
      
      &-header {
        display: flex;
        justify-content: space-between;
        
        span {
          flex: 1;
          text-align: center;
        }
      }
      &-content {
        display: flex;
        justify-content: space-between;

        span {
          flex: 1;
          text-align: center;
        }
      }
    }
  }
</style>@/api