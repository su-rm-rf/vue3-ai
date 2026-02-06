<script setup lang="ts">
  import { useRouter } from 'vue-router'

  const username = '已登录用户'

  const router = useRouter()
  const handleExit = () => {
    if (window.confirm('确定要退出吗？')) {
      localStorage.removeItem('token')
      router.replace('/signin')
    }
  }
</script>

<template>
  <div class="dashboard">
    <header class="header">
      <h1><RouterLink to="/">驱除鞑虏</RouterLink></h1>
      <div class="header-user">
        <div>{{ username }}</div>
        <button @click="handleExit">退出</button>
      </div>
    </header>

    <div class="main">
      <aside class="main-menu">
        <ul>
          <li>
            <dl>
              <dt>商品管理</dt>
              <dd><RouterLink to="/category/list">品类</RouterLink></dd>
              <dd><RouterLink to="/product/list">商品</RouterLink></dd>
            </dl>
          </li>
          <li>
            <dl>
              <dt>订单管理</dt>
              <dd><RouterLink to="/order/list">订单</RouterLink></dd>
            </dl>
          </li>
          <li>
            <dl>
              <dt>用户管理</dt>
              <dd><RouterLink to="/user/list">用户</RouterLink></dd>
            </dl>
          </li>
        </ul>
      </aside>
      <section class="main-content">
        <RouterView />
      </section>
    </div>

    <footer>Copyright @2026 All rights reserved.</footer>
  </div>
</template>

<style lang="scss" scoped>
  .dashboard {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 100vh;

   .header {
      width: calc(100vw - 40px);
      height: 10vh;
      border-bottom: $dark-color 1px solid;
      background: #fff;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 20px;

      &-user {
        display: flex;
        align-items: center;

        button {
          margin-left: 20px;
          width: 60px;
          height: 30px;
          color: #f00;
        }
      }
    }

    .main {
      height: 82vh;
      display: flex;

      &-menu {
        width: 20vw;
        border-right: $dark-color 1px solid;
        
        ul {
          li {
            dl {
              dt {
                background: $primary-color;
                line-height: 40px;
                text-indent: 20px;
              }
              dd {
                line-height: 40px;
                text-indent: 20px;

                a {
                  display: block;
                }
              }
            }
          }
        }
      }

      &-content {
        flex: 1;
      }
    }

    footer {
      border-top: $dark-color 1px solid;
      line-height: 8vh;
      text-align: center;
    }
  }
</style>