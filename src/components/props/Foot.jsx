import React from 'react'

const Foot = () => {
  return (
    <>
      <header class="navbar">
        <div class="container">
          <div className="navv">

         
          <div class="logo">
            <span class="logo-icon">WT</span>
            <span class="logo-text">worktap</span>
          </div>

          <nav class="nav">
            <a href="#">Биржа</a>
            <a href="#">Ворки</a>
            <a href="#">Конкурсы</a>
            <a href="#">Создать ворк</a>
            <a href="#">Создать заказ</a>
          </nav>

          <div class="auth">
            <a href="#" class="register">Регистрация</a>
            <a href="#" class="login">Войти</a>
          </div>
           </div>
        </div>
      </header>
    </>
  )
}

export default Foot