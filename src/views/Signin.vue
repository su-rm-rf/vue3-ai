<script setup lang="ts">
  import { reactive } from 'vue'
  import { useRouter } from 'vue-router'

  import { signin } from '@/api'

  let user = reactive({
    name: '',
    password: '',
  })

  const router = useRouter()
  async function handleSignin() {
    const res: any = await signin({
      name: user.name, 
      password: user.password
    })
    if (!res.data) {
      alert('用户名密码错误')
    } else {
      localStorage.token = user.name
      router.replace('/')
    }
  }
</script>

<template>
  <div class="signin">
    <h2>登录</h2>
    <div class="signin-form">
      <p>
        <label>用户名：</label>
        <input v-model="user.name" />
      </p>
      <p>
        <label>密码：</label>
        <input type="password" v-model="user.password" />
      </p>
    </div>
    <div class="signin-btn">
      <button @click="handleSignin">登录</button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
  .signin {
    width: 80vw;
    margin: 10vh auto;
    text-align: center;

    &-form {
      margin: 20px 0;

      p {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 30vw;
        height: 60px;
        margin: 0 auto;

        label {
          width: 100px;
        }
        input {
          line-height: 30px;
          flex: 1;
          text-indent: 5px;
        }
      }
    }
    &-btn {
      button {
        width: 30vw;
        height: 40px;
        color: #f00;
      }
    }
  }
</style>