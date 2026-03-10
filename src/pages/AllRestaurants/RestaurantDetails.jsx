import React, { useState } from "react";
import {
  FaSearch,
  FaMapMarkerAlt,
  FaStar,
  FaClock,
  FaPhone,
  FaEnvelope,
  FaGlobe,
  FaChevronLeft,
  FaChevronRight,
  FaHeart,
  FaShare,
  FaInfoCircle,
  FaFilter,
  FaUtensils,
  FaLeaf,
  FaFire,
  FaRegClock,
  FaRegStar,
  FaStarHalfAlt,
  FaTag,
  FaPercent,
  FaGift
} from "react-icons/fa";
import { MdDeliveryDining, MdTakeoutDining } from "react-icons/md";
import { BiSolidOffer } from "react-icons/bi";
import "./RestaurantDetails.css";

const RestaurantDetails = () => {
  const [activeTab, setActiveTab] = useState("menu");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isFavorite, setIsFavorite] = useState(false);

  // Mock restaurant data
  const restaurant = {
    id: "R001",
    name: "Burger King",
    rating: 4.5,
    totalReviews: 1250,
    cuisine: "American, Fast Food",
    costForTwo: "₹400 for two",
    address: "123 Main Street, New York, NY 10001",
    phone: "+1 234 567 890",
    email: "contact@burgerking.com",
    website: "www.burgerking.com",
    openingHours: "8:00 AM - 11:00 PM",
    isOpen: true,
    minOrder: "₹50",
    deliveryTime: "30-40 min",
    distance: "1.2 km",
    features: ["Pure Veg", "Family Friendly", "Outdoor Seating", "Parking Available"],
    offers: [
      "50% off on first order",
      "Free delivery on orders above ₹299",
      "Combo offers starting at ₹199"
    ],
    stats: {
      totalOrders: 15234,
      avgRating: 4.5,
      totalDishes: 124,
      activeOffers: 5
    }
  };

  // Mock menu categories
  const categories = [
    { id: "all", name: "All Items", icon: <FaUtensils />, count: 45 },
    { id: "bestseller", name: "Bestseller", icon: <FaFire />, count: 12 },
    { id: "veg", name: "Pure Veg", icon: <FaLeaf />, count: 18 },
    { id: "nonveg", name: "Non-Veg", icon: <FaFire />, count: 15 },
    { id: "combo", name: "Combos", icon: <BiSolidOffer />, count: 8 },
    { id: "beverages", name: "Beverages", icon: <FaTag />, count: 10 },
    { id: "desserts", name: "Desserts", icon: <FaGift />, count: 7 }
  ];

  // Mock menu items
  const menuItems = [
    {
      id: 1,
      name: "Whopper Jr",
      description: "Flame-grilled beef patty with fresh lettuce, tomatoes, onions, pickles, and creamy mayo on a soft sesame seed bun",
      price: 299,
      rating: 4.5,
      totalRatings: 245,
      category: "bestseller",
      isVeg: false,
      isSpicy: true,
      isBestseller: true,
      image: "/api/placeholder/120/120",
      preparationTime: "10-15 min",
      calories: "450 kcal"
    },
    {
      id: 2,
      name: "Veg Whopper",
      description: "Flame-grilled veg patty with fresh lettuce, tomatoes, onions, pickles, and creamy mayo on a soft sesame seed bun",
      price: 249,
      rating: 4.3,
      totalRatings: 189,
      category: "veg",
      isVeg: true,
      isSpicy: false,
      isBestseller: true,
      image: "/api/placeholder/120/120",
      preparationTime: "10-15 min",
      calories: "380 kcal"
    },
    {
      id: 3,
      name: "Chicken Fries",
      description: "Crispy, golden-brown chicken fries seasoned with spices. Perfect for snacking",
      price: 179,
      rating: 4.4,
      totalRatings: 156,
      category: "bestseller",
      isVeg: false,
      isSpicy: true,
      isBestseller: false,
      image: "/api/placeholder/120/120",
      preparationTime: "8-12 min",
      calories: "320 kcal"
    },
    {
      id: 4,
      name: "Classic Fries",
      description: "Crispy golden fries salted to perfection",
      price: 99,
      rating: 4.2,
      totalRatings: 312,
      category: "veg",
      isVeg: true,
      isSpicy: false,
      isBestseller: false,
      image: "/api/placeholder/120/120",
      preparationTime: "5-8 min",
      calories: "280 kcal"
    },
    {
      id: 5,
      name: "Chocolate Thickshake",
      description: "Rich and creamy chocolate shake topped with whipped cream and chocolate syrup",
      price: 149,
      rating: 4.6,
      totalRatings: 98,
      category: "beverages",
      isVeg: true,
      isSpicy: false,
      isBestseller: true,
      image: "/api/placeholder/120/120",
      preparationTime: "5-7 min",
      calories: "420 kcal"
    },
    {
      id: 6,
      name: "Veg Supreme Combo",
      description: "Veg Whopper + Classic Fries + Medium Drink",
      price: 399,
      rating: 4.5,
      totalRatings: 67,
      category: "combo",
      isVeg: true,
      isSpicy: false,
      isBestseller: true,
      image: "/api/placeholder/120/120",
      preparationTime: "15-20 min",
      calories: "780 kcal"
    }
  ];

  // Filter menu items based on search and category
  const filteredItems = menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="restaurant-details-page">
      {/* Header with navigation */}
      <div className="details-header">
        <div className="header-top">
          <button className="back-btn" onClick={() => window.history.back()}>
            <FaChevronLeft /> Back
          </button>
          <div className="header-actions">
            <button 
              className={`favorite-btn ${isFavorite ? 'active' : ''}`}
              onClick={() => setIsFavorite(!isFavorite)}
            >
              <FaHeart />
            </button>
            <button className="share-btn">
              <FaShare />
            </button>
          </div>
        </div>

        {/* Restaurant Cover Image */}
        <div className="cover-image">
          <img src="/api/placeholder/1200/300" alt="Restaurant cover" />
        </div>
      </div>

      {/* Restaurant Info Section */}
      <div className="restaurant-info-section">
        <div className="info-container">
          <div className="restaurant-main-info">
            <h1 className="restaurant-name">{restaurant.name}</h1>
            <div className="rating-badge">
              <FaStar className="star-icon" />
              <span className="rating">{restaurant.rating}</span>
              <span className="total-reviews">({restaurant.totalReviews}+ ratings)</span>
            </div>
          </div>

          <div className="restaurant-meta-info">
            <div className="meta-item">
              <FaUtensils className="meta-icon" />
              <span>{restaurant.cuisine}</span>
            </div>
            <div className="meta-item">
              <FaTag className="meta-icon" />
              <span>{restaurant.costForTwo}</span>
            </div>
            <div className="meta-item">
              <FaClock className="meta-icon" />
              <span>{restaurant.openingHours}</span>
            </div>
          </div>

          <div className="restaurant-address">
            <FaMapMarkerAlt className="address-icon" />
            <span>{restaurant.address}</span>
            <button className="direction-btn">
              Get Directions
            </button>
          </div>

          {/* Quick Stats */}
          <div className="quick-stats">
            <div className="stat-item">
              <div className="stat-value">{restaurant.deliveryTime}</div>
              <div className="stat-label">Delivery Time</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{restaurant.minOrder}</div>
              <div className="stat-label">Min Order</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{restaurant.distance}</div>
              <div className="stat-label">Distance</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{restaurant.stats.totalDishes}</div>
              <div className="stat-label">Dishes</div>
            </div>
          </div>

          {/* Restaurant Features */}
          <div className="restaurant-features">
            {restaurant.features.map((feature, index) => (
              <span key={index} className="feature-tag">{feature}</span>
            ))}
          </div>

          {/* Special Offers Banner */}
          <div className="offers-banner">
            <BiSolidOffer className="offer-icon" />
            <div className="offers-text">
              {restaurant.offers.map((offer, index) => (
                <span key={index} className="offer-item">{offer}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="tabs-container">
        <div className="tabs">
          <button 
            className={`tab ${activeTab === 'menu' ? 'active' : ''}`}
            onClick={() => setActiveTab('menu')}
          >
            Menu
          </button>
          <button 
            className={`tab ${activeTab === 'offers' ? 'active' : ''}`}
            onClick={() => setActiveTab('offers')}
          >
            Offers
          </button>
          <button 
            className={`tab ${activeTab === 'info' ? 'active' : ''}`}
            onClick={() => setActiveTab('info')}
          >
            Info
          </button>
          <button 
            className={`tab ${activeTab === 'reviews' ? 'active' : ''}`}
            onClick={() => setActiveTab('reviews')}
          >
            Reviews
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="content-area">
        {activeTab === 'menu' && (
          <div className="menu-section">
            {/* Search and Filter Bar */}
            <div className="menu-search-bar">
              <div className="search-box">
                <FaSearch className="search-icon" />
                <input
                  type="text"
                  placeholder="Search for dishes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <button className="filter-btn">
                <FaFilter /> Filter
              </button>
            </div>

            {/* Categories */}
            <div className="categories-scroll">
              {categories.map(category => (
                <button
                  key={category.id}
                  className={`category-chip ${selectedCategory === category.id ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category.id)}
                >
                  <span className="category-icon">{category.icon}</span>
                  <span className="category-name">{category.name}</span>
                  <span className="category-count">{category.count}</span>
                </button>
              ))}
            </div>

            {/* Menu Items Grid */}
            <div className="menu-grid">
              {filteredItems.map(item => (
                <div key={item.id} className="menu-card">
                  <div className="menu-card-image">
                    <img src={item.image} alt={item.name} />
                    {item.isBestseller && (
                      <span className="bestseller-badge">
                        <FaFire /> Bestseller
                      </span>
                    )}
                  </div>
                  <div className="menu-card-content">
                    <div className="menu-card-header">
                      <h3 className="dish-name">
                        {item.name}
                        {item.isVeg ? (
                          <span className="veg-badge">🌱</span>
                        ) : (
                          <span className="nonveg-badge">🍖</span>
                        )}
                        {item.isSpicy && <span className="spicy-badge">🌶️</span>}
                      </h3>
                      <div className="dish-rating">
                        <FaStar className="rating-star" />
                        <span>{item.rating}</span>
                        <span className="rating-count">({item.totalRatings})</span>
                      </div>
                    </div>
                    
                    <p className="dish-description">{item.description}</p>
                    
                    <div className="dish-meta">
                      <span className="prep-time">
                        <FaRegClock /> {item.preparationTime}
                      </span>
                      <span className="calories">
                        <FaInfoCircle /> {item.calories}
                      </span>
                    </div>
                    
                    <div className="menu-card-footer">
                      <div className="dish-price">₹{item.price}</div>
                      <div className="dish-actions">
                        <button className="add-to-cart-btn">Add</button>
                        <div className="quantity-selector">
                          <button className="qty-btn">-</button>
                          <span className="qty">1</span>
                          <button className="qty-btn">+</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'offers' && (
          <div className="offers-section">
            <h2 className="section-title">Available Offers</h2>
            <div className="offers-grid">
              {restaurant.offers.map((offer, index) => (
                <div key={index} className="offer-card">
                  <div className="offer-icon">
                    <BiSolidOffer />
                  </div>
                  <div className="offer-content">
                    <h3>Special Offer {index + 1}</h3>
                    <p>{offer}</p>
                    <button className="offer-claim-btn">Claim Offer</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'info' && (
          <div className="info-section">
            <div className="info-card">
              <h3>Contact Information</h3>
              <div className="info-row">
                <FaPhone className="info-icon" />
                <span>{restaurant.phone}</span>
              </div>
              <div className="info-row">
                <FaEnvelope className="info-icon" />
                <span>{restaurant.email}</span>
              </div>
              <div className="info-row">
                <FaGlobe className="info-icon" />
                <span>{restaurant.website}</span>
              </div>
            </div>

            <div className="info-card">
              <h3>Location</h3>
              <div className="info-row">
                <FaMapMarkerAlt className="info-icon" />
                <span>{restaurant.address}</span>
              </div>
              <div className="map-placeholder">
                <img src="/api/placeholder/400/200" alt="Map" />
              </div>
            </div>

            <div className="info-card">
              <h3>Opening Hours</h3>
              <div className="hours-grid">
                <div className="hours-row">
                  <span>Monday - Friday</span>
                  <span>8:00 AM - 11:00 PM</span>
                </div>
                <div className="hours-row">
                  <span>Saturday - Sunday</span>
                  <span>9:00 AM - 12:00 AM</span>
                </div>
              </div>
            </div>

            <div className="info-card">
              <h3>Facilities</h3>
              <div className="facilities-grid">
                {restaurant.features.map((feature, index) => (
                  <span key={index} className="facility-tag">{feature}</span>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="reviews-section">
            <div className="reviews-summary">
              <div className="average-rating">
                <span className="big-rating">{restaurant.rating}</span>
                <div className="rating-stars">
                  {[1, 2, 3, 4, 5].map(star => (
                    <FaStar key={star} className={star <= Math.round(restaurant.rating) ? 'filled' : ''} />
                  ))}
                </div>
                <span className="total-reviews">{restaurant.totalReviews} reviews</span>
              </div>
              
              <div className="rating-breakdown">
                <div className="rating-bar-item">
                  <span>5</span>
                  <FaStar className="small-star" />
                  <div className="rating-bar">
                    <div className="rating-fill" style={{ width: '70%' }}></div>
                  </div>
                  <span>70%</span>
                </div>
                <div className="rating-bar-item">
                  <span>4</span>
                  <FaStar className="small-star" />
                  <div className="rating-bar">
                    <div className="rating-fill" style={{ width: '20%' }}></div>
                  </div>
                  <span>20%</span>
                </div>
                <div className="rating-bar-item">
                  <span>3</span>
                  <FaStar className="small-star" />
                  <div className="rating-bar">
                    <div className="rating-fill" style={{ width: '5%' }}></div>
                  </div>
                  <span>5%</span>
                </div>
                <div className="rating-bar-item">
                  <span>2</span>
                  <FaStar className="small-star" />
                  <div className="rating-bar">
                    <div className="rating-fill" style={{ width: '3%' }}></div>
                  </div>
                  <span>3%</span>
                </div>
                <div className="rating-bar-item">
                  <span>1</span>
                  <FaStar className="small-star" />
                  <div className="rating-bar">
                    <div className="rating-fill" style={{ width: '2%' }}></div>
                  </div>
                  <span>2%</span>
                </div>
              </div>
            </div>

            <button className="write-review-btn">Write a Review</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default RestaurantDetails;