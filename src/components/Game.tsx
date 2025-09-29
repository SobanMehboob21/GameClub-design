// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, EffectCoverflow } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-coverflow";

import "../stylesheet/game.css";

import logo from "../assest/logo.webp";
import bg from "../assest/b_g.webp";
import pubg from "../assest/pubg.webp";
import pg from "../assest/p_g.webp";
import car from "../assest/car.webp";
import cad from "../assest/cad.webp";
import u_k from "../assest/u_k.webp";
import consl from "../assest/capa_1.webp";
import mp1 from "../assest/mp1.webp";
import left from "../assest/left.webp";
import right from "../assest/right.webp";

const Game = () => {
  return (
    <>
      <section className="header">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="main-header">
                <div className="logo-img">
                  <img className="logo" src={logo} />
                </div>

                <div className="header-items">
                  <ul>
                    <li>
                      <a href="">Games</a>
                    </li>
                    <li>
                      <a href="">Leaderboard</a>
                    </li>
                    <li>
                      <a href="">Tournaments</a>
                    </li>
                    <li>
                      <a href="">spin & win</a>
                    </li>
                  </ul>
                </div>

                <div className="side">
                  <button className="search">
                    <i className="ri-search-line"></i>
                  </button>
                  <button className="t__btn">subscribe</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="hero-panel">
        <div className="hero-panel-content">
          <p className="main__heading">Explore Popular Games </p>
          <p className="main__p">
            Lorem ipsum dolor sit amet consectetur. Quam enim ut rutrum neque
            viverra placerat facilisis. Donec mi morbi in amet gravida euismod
            amet.
          </p>
          <button className="d__btn">Play Game</button>
          <button className="t__btn">Download Game</button>
        </div>
      </section>

      <section className="i__games main_padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="i__games_h">
                <p className="main__heading">Instant Games</p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="i__games_p">
                <p className="main__p">
                  Lorem ipsum dolor sit amet consectetur. Quam enim ut rutrum
                  neque viverra placerat facilisis. Donec mi morbi in amet
                  gravida euismod amet.
                </p>
              </div>
            </div>
            {/* <div className="col-lg-12"> */}
          </div>
        </div>
        <div className="i__games__swipe">
          <Swiper
            slidesPerView={5}
            spaceBetween={30}
            loop={true}
            autoplay={{
              delay: 900,
              disableOnInteraction: false,
            }}
            modules={[Autoplay]}
            className="mySwiper"
          >
            <SwiperSlide>
              <div className="card">
                <img className="card__i" src={pubg} />
                <div className="card__content">
                  <p className="c_h">Space Supremacy</p>
                  <div className="c__p">
                    <img className="c_img" src={consl} />
                    <p className="c__i__p">Action games</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="card">
                <img className="card__i" src={pg} />
                <div className="card__content">
                  <p className="c_h">Space Supremacy</p>
                  <div className="c__p">
                    <img className="c_img" src={consl} />
                    <p className="c__i__p">Action games</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="card">
                <img className="card__i" src={car} />
                <div className="card__content">
                  <p className="c_h">Space Supremacy</p>
                  <div className="c__p">
                    <img className="c_img" src={consl} />
                    <p className="c__i__p">Action games</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="card">
                <img className="card__i" src={cad} />
                <div className="card__content">
                  <p className="c_h">Space Supremacy</p>
                  <div className="c__p">
                    <img className="c_img" src={consl} />
                    <p className="c__i__p">Action games</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="card">
                <img className="card__i" src={u_k} />
                <div className="card__content">
                  <p className="c_h">Space Supremacy</p>
                  <div className="c__p">
                    <img className="c_img" src={consl} />
                    <p className="c__i__p">Action games</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="card">
                <img className="card__i" src={pg} />
                <div className="card__content">
                  <p className="c_h">Space Supremacy</p>
                  <div className="c__p">
                    <img className="c_img" src={consl} />
                    <p className="c__i__p">Action games</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="card">
                <img className="card__i" src={car} />
                <div className="card__content">
                  <p className="c_h">Space Supremacy</p>
                  <div className="c__p">
                    <img className="c_img" src={consl} />
                    <p className="c__i__p">Action games</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>

        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="i__btn">
                <button className="d__btn">Load More</button>
              </div>
            </div>
          </div>
        </div>

        {/* </div> */}
      </section>

      <section className="m__p main_padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="m__p__contant">
                <p className="main__heading">Market Place</p>
                <p className="main__p">
                  Lorem ipsum dolor sit amet consectetur. Quam enim ut rutrum
                  neque viverra placerat facilisis. Donec mi morbi in amet
                  gravida euismod amet.
                </p>
              </div>
            </div>

            <div className="col-lg-12">
              <div className="swiper-container">
                {/* <Swiper
                  // Navigation,
                  modules={[Autoplay, EffectCoverflow]}
                  // navigation
                  autoplay={{ delay: 3000 }}
                  loop={true}
                  speed={800}
                  effect="coverflow"
                  grabCursor={true}
                  centeredSlides={true}
                  slidesPerView={3}
                  coverflowEffect={{
                    rotate: 0,
                    stretch: 80,
                    depth: 200,
                    modifier: 1,
                    slideShadows: false,
                  }}
                  className="mySwiper"
                > */}
                <Swiper
                  modules={[Navigation, Autoplay, EffectCoverflow]}
                  navigation={{
                    nextEl: ".swiper-button-next-custom",
                    prevEl: ".swiper-button-prev-custom",
                  }}
                  // autoplay={{ delay: 3000 }}
                  loop={true}
                  // speed={800}
                  effect="coverflow"
                  grabCursor={true}
                  centeredSlides={true}
                  slidesPerView={3}
                  coverflowEffect={{
                    rotate: 0,
                    stretch: 80,
                    depth: 200,
                    modifier: 1,
                    slideShadows: false,
                  }}
                  className="mySwiper"
                >
                  <SwiperSlide>
                    <div className="card__w">
                      <div className="c_w_img">
                        <img src={mp1} alt="" />
                      </div>
                      <div className="card__c">
                        <p className="card_c_h">BASSASSIN QUEST PACK</p>
                        <p className="title">FORTNITE</p>
                        <div className="card-c-two">
                          <p className="price">
                            Price <span>Rs 1500</span>
                          </p>
                          <p className="more">Per Gift</p>
                        </div>
                      </div>

                      <button className="d__btn">Buy Now</button>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="card__w">
                      <div className="c_w_img">
                        <img src={mp1} alt="" />
                      </div>
                      <div className="card__c">
                        <p className="card_c_h">BASSASSIN QUEST PACK</p>
                        <p className="title">FORTNITE</p>
                        <div className="card-c-two">
                          <p className="price">
                            Price <span>Rs 1500</span>
                          </p>
                          <p className="more">Per Gift</p>
                        </div>
                      </div>

                      <button className="d__btn">Buy Now</button>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="card__w">
                      <div className="c_w_img">
                        <img src={mp1} alt="" />
                      </div>
                      <div className="card__c">
                        <p className="card_c_h">BASSASSIN QUEST PACK</p>
                        <p className="title">FORTNITE</p>
                        <div className="card-c-two">
                          <p className="price">
                            Price <span>Rs 1500</span>
                          </p>
                          <p className="more">Per Gift</p>
                        </div>
                      </div>

                      <button className="d__btn">Buy Now</button>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="card__w">
                      <div className="c_w_img">
                        <img src={mp1} alt="" />
                      </div>
                      <div className="card__c">
                        <p className="card_c_h">BASSASSIN QUEST PACK</p>
                        <p className="title">FORTNITE</p>
                        <div className="card-c-two">
                          <p className="price">
                            Price <span>Rs 1500</span>
                          </p>
                          <p className="more">Per Gift</p>
                        </div>
                      </div>

                      <button className="d__btn">Buy Now</button>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="card__w">
                      <div className="c_w_img">
                        <img src={mp1} alt="" />
                      </div>
                      <div className="card__c">
                        <p className="card_c_h">BASSASSIN QUEST PACK</p>
                        <p className="title">FORTNITE</p>
                        <div className="card-c-two">
                          <p className="price">
                            Price <span>Rs 1500</span>
                          </p>
                          <p className="more">Per Gift</p>
                        </div>
                      </div>

                      <button className="d__btn">Buy Now</button>
                    </div>
                  </SwiperSlide>
                </Swiper>
                <div className="swiper-button-prev-custom">
                  <img src={left} alt="Prev" />
                </div>
                <div className="swiper-button-next-custom">
                  <img src={right} alt="Next" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="download_games main_padding">
        {/* <div className="container">
          <div className="row">
            <div className="col-lg-6"> */}
        <div className="d__left">
          <p className="main__heading">Download Games</p>
          <p className="main__p">
            Lorem ipsum dolor sit amet consectetur. Quis maecenas scelerisque
            ullamcorper nunc sit blandit tincidunt velit. Vestibulum ipsum velit
            eget pellentesque consequat sed lorem. Dui bibendum id diam
            elementum enim mauris. Neque nibh quam sed diam quam suspendisse at
            enim. Id diam scelerisque.
          </p>
          <button className="d__btn">Learn More</button>
        </div>
        {/* </div> */}
        {/* <div className="col-lg-6"> */}
        <div className="d__right">
          <div className="i__games__swipe">
            <Swiper
              slidesPerView={2.2}
              spaceBetween={10}
              loop={true}
              autoplay={{
                delay: 900,
                disableOnInteraction: false,
              }}
              modules={[Autoplay]}
              className="mySwiper"
            >
              <SwiperSlide>
                <div className="card">
                  <img className="card__i" src={pubg} />
                  <div className="card__content">
                    <p className="c_h">Space Supremacy</p>
                    <div className="c__p">
                      <img className="c_img" src={consl} />
                      <p className="c__i__p">Action games</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="card">
                  <img className="card__i" src={pg} />
                  <div className="card__content">
                    <p className="c_h">Space Supremacy</p>
                    <div className="c__p">
                      <img className="c_img" src={consl} />
                      <p className="c__i__p">Action games</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="card">
                  <img className="card__i" src={car} />
                  <div className="card__content">
                    <p className="c_h">Space Supremacy</p>
                    <div className="c__p">
                      <img className="c_img" src={consl} />
                      <p className="c__i__p">Action games</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="card">
                  <img className="card__i" src={cad} />
                  <div className="card__content">
                    <p className="c_h">Space Supremacy</p>
                    <div className="c__p">
                      <img className="c_img" src={consl} />
                      <p className="c__i__p">Action games</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="card">
                  <img className="card__i" src={u_k} />
                  <div className="card__content">
                    <p className="c_h">Space Supremacy</p>
                    <div className="c__p">
                      <img className="c_img" src={consl} />
                      <p className="c__i__p">Action games</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
        {/* </div>
          </div> */}
        {/* </div> */}
      </section>

      <section className="g__c main_padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="g_c_wrapper">
                <div className="g_c_content">
                  <p className="main__heading">GAMES COMPETITIONS</p>
                  <p className="main__p">
                    Compete To Be Top In Leader Board And Win Cash Prizes.
                  </p>
                  <button className="d__btn">Lode More</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="footer main_padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-4">
              <div className="footer__img">
                <a href="">
                  <img className="f__img" src={logo} />
                </a>
              </div>
            </div>
            <div className="col-lg-2">
              <div className="f__one">
                <ul>
                  <li>
                    <a href="">Games</a>
                  </li>
                  <li>
                    <a href="">Leaderboard</a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-2">
              <div className="f__one">
                <ul>
                  <li>
                    <a href="">Spin & Win</a>
                  </li>
                  <li>
                    <a href="">Tournaments</a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="l__f">
                <p className="l_f_p">Follow us on Social media</p>
                <div className="f_icons">
                  <a href="">
                    <i className="ri-facebook-box-fill"></i>
                  </a>
                  <a href="">
                    <i className="ri-twitter-fill"></i>
                  </a>
                  <a href="">
                    <i className="ri-youtube-fill"></i>
                  </a>
                  <a href="">
                    <i className="ri-instagram-fill"></i>
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-12">
              <div className="cp_rgt">
                <p> Copyright © 2023. All rights reserved</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Game;
