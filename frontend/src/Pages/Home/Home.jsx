import React, { useEffect, useState } from "react";
import "./Home.css";

import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import Loader from "../../Components/Loader/Loader";

import featureImg1 from "../../Assets/Images/feature-img-1.png";
import featureImg2 from "../../Assets/Images/feature-img-2.png";
import featureImg3 from "../../Assets/Images/feature-img-3.png";

import "../../Assets/js/script";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper";

import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { getAllCategoryAction } from "../../Redux/Actions/categoryAction";
import { getAllReviewsAction } from "../../Redux/Actions/reviewsAction";

import axios from "axios";
import { FaStar } from "react-icons/fa";

const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading: userLoading } = useSelector((state) => state.user);

  const { loading: categoryLoading, Categories } = useSelector(
    (state) => state.getAllCategory
  );

  const { reviews, loading: reviewsLoading } = useSelector(
    (state) => state.getAllReviews
  );

  const [recentProductLoading, setRecentLoading] = useState(false);
  const [recentProducts, setRecentProducts] = useState([]);

  const getRecentProducts = async () => {
    try {
      setRecentLoading(true);

      const { data } = await axios.get(
        "/api/product/recent/products"
      );

      setRecentProducts(data.products || []);
      setRecentLoading(false);
    } catch (error) {
      console.log(error);
      setRecentLoading(false);
    }
  };

  useEffect(() => {
    document.title = "Home";

    dispatch(getAllCategoryAction());
    dispatch(getAllReviewsAction());

    getRecentProducts();
  }, [dispatch]);

  const options = {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },
    breakpoints: {
      640: {
        slidesPerView: 2,
      },
      1024: {
        slidesPerView: 3,
      },
    },
    modules: [Autoplay, Navigation],
    className: "mySwiper",
  };

  return (
    <>
      <Header />

      {userLoading ||
      categoryLoading ||
      reviewsLoading ||
      recentProductLoading ? (
        <Loader LoadingName={"Loading Home"} />
      ) : (
        <>
          {/* HERO SECTION */}

          <div className="main-home">
            <section className="home">

              <div className="content">
                <h3>
                  Fresh And <span>Organic</span> Products For You
                </h3>

                <p>
                  We respect your taste and tradition and are proud to be a
                  local company. Get fresh groceries, fruits, vegetables and
                  dairy products delivered directly to your doorstep.
                </p>

                <Link to="/products">
                  <button className="shopNowBtn">
                    Shop Now
                  </button>
                </Link>
              </div>

              {/* PREMIUM DELIVERY CARD */}

              <div className="delivery-animation-card">

                <div className="floating-fruit fruit-1">🍎</div>
                <div className="floating-fruit fruit-2">🍊</div>
                <div className="floating-fruit fruit-3">🍌</div>
                <div className="floating-fruit fruit-4">🥕</div>

                <div className="delivery-header">
                  <h2>Live Grocery Delivery</h2>
                  <span className="live-badge">● LIVE</span>
                </div>

                <div className="route-wrapper">

                  <div className="route-points">

                    <div className="point">
                      <div className="pin">🏪</div>
                      <span>Store</span>
                    </div>

                    <div className="point">
                      <div className="pin">📍</div>
                      <span>On Route</span>
                    </div>

                    <div className="point">
                      <div className="pin">🏠</div>
                      <span>Home</span>
                    </div>

                  </div>

                  <div className="route-line">

                    <div className="route-progress"></div>

                    <div className="delivery-truck">
                      🚚
                    </div>

                  </div>

                </div>

                <div className="order-card">

                  <div className="order-item">
                    <span>🥦</span>
                    <p>Fresh Vegetables</p>
                  </div>

                  <div className="order-item">
                    <span>🍎</span>
                    <p>Organic Fruits</p>
                  </div>

                  <div className="order-item">
                    <span>🥛</span>
                    <p>Dairy Products</p>
                  </div>

                </div>

                <div className="delivery-info">

                  <div className="info-box">
                    <h4>10 Min</h4>
                    <p>Delivery Time</p>
                  </div>

                  <div className="info-box">
                    <h4>12 Items</h4>
                    <p>In Cart</p>
                  </div>

                  <div className="info-box">
                    <h4>₹249</h4>
                    <p>Total Bill</p>
                  </div>

                </div>

              </div>
            </section>
          </div>

          {/* FEATURES */}

          <section className="features" id="features">
            <h1 className="Heading">
              Our <span>Features</span>
            </h1>

            <div className="box-container">
              <div className="box">
                <img src={featureImg1} alt="Organic Products" />
                <h3>Fresh & Organic</h3>
                <p>
                  Premium quality fruits, vegetables and groceries sourced
                  directly from trusted suppliers.
                </p>
              </div>

              <div className="box">
                <img src={featureImg2} alt="Fast Delivery" />
                <h3>Fast Delivery</h3>
                <p>
                  Quick and reliable delivery service ensuring freshness
                  right at your doorstep.
                </p>
              </div>

              <div className="box">
                <img src={featureImg3} alt="Cash On Delivery" />
                <h3>Cash On Delivery</h3>
                <p>
                  Easy and secure payment options including Cash On Delivery
                  across India.
                </p>
              </div>
            </div>
          </section>

          

          {/* PRODUCTS */}

          <section className="top-products">
            <h1 className="Heading">
              New <span>Products</span>
            </h1>

            <div className="product-slider">
              <Swiper {...options}>
                {recentProducts?.map((item) => (
                  <SwiperSlide key={item._id}>
                    <div className="box">
                      <img src={item.url} alt={item.name} />
                      <h1>{item.name}</h1>
                      <div className="price">₹ {item.rate}</div>

                      <button
                        className="shopNowBtn"
                        onClick={() =>
                          navigate(`/products/${item.name}`)
                        }
                      >
                        View Product
                      </button>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </section>

          {/* CATEGORIES */}

          <section className="categories" id="categories">
            <h1 className="Heading">
              Product <span>Categories</span>
            </h1>

            <div className="category-box-container">
              {Categories?.map((category) => (
                <div className="box" key={category._id}>
                  <img
                    src={category.categoryImage}
                    alt={category.categoryName}
                  />

                  <h1>{category.categoryName}</h1>

                  <Link
                    to={`/products?categoryId=${category._id}&categoryName=${category.categoryName}`}
                    className="shopNowBtn"
                  >
                    Shop Now
                  </Link>
                </div>
              ))}
            </div>
          </section>

          {/* REVIEWS */}

          <section className="top-products" id="reviews">
            <h1 className="Heading">
              Customer <span>Reviews</span>
            </h1>

            <div className="product-slider">
              <Swiper {...options}>
                {reviews?.map((review) => (
                  <SwiperSlide key={review._id}>
                    <div className="box reviews-box">
                      <h1>
                        {review?.user?.firstName}{" "}
                        {review?.user?.lastName}
                      </h1>

                      <div className="price">
                        {review.comment}
                      </div>

                      <div className="stars">
                        {[...Array(review.ratings || 5)].map(
                          (_, index) => (
                            <FaStar key={index} />
                          )
                        )}
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </section>
        </>
      )}

      <Footer />
    </>
  );
};

export default Home;