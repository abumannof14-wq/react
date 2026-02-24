import React from 'react'
import man from '../../assets/man.png'

const Sect = () => {
  return (
    <section className="hero">
      <div className="hero-container">

        <div className="hero-left">
          <h1>
            Покупайте фриланс-услуги <br />
            <span>в два клика</span>
          </h1>

          <p>
            Ворк — единица работы продавца, которую <br />
            можно купить как товар в магазине
          </p>

          <div className="search-box">
            <input type="text" placeholder="Что нужно сделать?" />
            <button>Найти</button>
          </div>

          <p className="subtitle">Выберите рубрику, чтобы начать</p>

          <div className="categories">
            <button className="active">Дизайн</button>
            <button>Дизайн сайтов</button>
            <button>Дизайн логотипа</button>
            <button>Дизайн визиток</button>
            <button>Арт и иллюстрации</button>
            <button>Флаера и брошюры</button>
            <button>Баннеры и стенды</button>
            <button>Дизайн презентаций</button>
            <button className="all">Все подкатегории</button>
          </div>
        </div>

        <div className="hero-right">
          <div className="image-bg">
            <img src={man} alt="Freelancer" />
          </div>
        </div>

      </div>
    </section>
  )
}

export default Sect