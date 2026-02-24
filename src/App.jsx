import React from 'react'
import Use from './components/props/Use'
import Sect from './components/props/Sect'
import Card from './components/props/Card'
import Sectt from './components/props/Sectt'
import Foot from './components/props/Foot'
import './index.css'
import group from './assets/Group.png'
import group23 from './assets/Group 23.png'
import group1 from './assets/Group (1).png'

const App = () => {
  return (
    <>

      <Use />
      <Sect />
      <div className="container">
        <div className="parent">
          <Card
            title="Сделать дизайн интернет-магазина"
            text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam sed leo at hendrerit dictum diam, enim. Dolor in imperdiet ultrices mauris. Est vitae vulputate est nec cras. Turpis nunc ornare nulla neque, interdum. At pharetra consectetur nec est convallis..."
            button="Посмотреть"
          />

          <Card
            title="Верстка landing page"
            text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam sed leo at hendrerit dictum diam, enim. Dolor in imperdiet ultrices mauris. Est vitae vulputate est nec cras. Turpis nunc ornare nulla neque, interdum. At pharetra consectetur nec est convallis..."
            button="Посмотреть"
          />

          <Card
            title="Сделать дизайн сайта-каталога"
            text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam sed leo at hendrerit dictum diam, enim. Dolor in imperdiet ultrices mauris. Est vitae vulputate est nec cras. Turpis nunc ornare nulla neque, interdum. At pharetra consectetur nec est convallis..."
            button="Посмотреть"
          />

          <Card
            title="Продвижение instagram"
            text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam sed leo at hendrerit dictum diam, enim. Dolor in imperdiet ultrices mauris. Est vitae vulputate est nec cras. Turpis nunc ornare nulla neque, interdum. At pharetra consectetur nec est convallis..."
            button="Посмотреть"
          />

          <Card
            title="Срочно! Нужен веб дизайнер!"
            text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam sed leo at hendrerit dictum diam, enim. Dolor in imperdiet ultrices mauris. Est vitae vulputate est nec cras. Turpis nunc ornare nulla neque, interdum. At pharetra consectetur nec est convallis..."
            button="Посмотреть"
          />
        </div>
      </div>
      <div className="container">
        <div className="flex-props">
          <Sectt
            img={group}
            tittle="Выберите услугу"
            des="В супермаркете WorkTap представлен широкий выбор услуг от квалифицированных специалистов."
          />
          <Sectt
            img={group23}
            tittle="Оплатите"
            des="Деньги будут перечислены продавцу после того, как он выполнит работу, и вы её одобрите. "
          />
          <Sectt
            img={group1}
            tittle="Получите результат"
            des="Наш супермаркет гарантирует вам возврат средств в полном объёме в случае невыполнения заказа."
          />
        </div>
      </div>
      <Foot />
    </>
  )
}

export default App