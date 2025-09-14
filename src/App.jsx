// TripPlannerPro.jsx
import React, { useState, useEffect } from 'react';
import './index.css';

const TripPlannerPro = () => {
  // State management
  const [currentPage, setCurrentPage] = useState('login');
  const [user, setUser] = useState(null);
  const [budgetData, setBudgetData] = useState({
    sourceLocation: '',
    destination: '',
    duration: 5,
    accommodation: 2500,
    food: 1500,
    transportation: 1000,
    activities: 1200
  });
  const [weatherData, setWeatherData] = useState(null);
  const [famousPlaces, setFamousPlaces] = useState([]);
  const [feedback, setFeedback] = useState({
    comments: ''
  });
  const [locationAccess, setLocationAccess] = useState(false);

  // Mock authentication
  const handleLogin = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const email = formData.get('email');
    const password = formData.get('password');
    
    // Request location access
    if (!locationAccess) {
      alert('Please allow location access to continue');
      return;
    }
    
    // Mock authentication
    setUser({
      email,
      name: email.split('@')[0],
      preferences: {
        budgetRange: 'mid-range',
        likedCategories: ['nature', 'history']
      }
    });
    setCurrentPage('budget');
  };

  const handleSignup = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const email = formData.get('email');
    const password = formData.get('password');
    const name = formData.get('name');
    
    // Request location access
    if (!locationAccess) {
      alert('Please allow location access to continue');
      return;
    }
    
    // Mock registration
    setUser({
      email,
      name,
      preferences: {
        budgetRange: 'mid-range',
        likedCategories: ['nature', 'history']
      }
    });
    setCurrentPage('budget');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('login');
  };

  // Calculate total budget in INR
  const calculateTotalBudget = () => {
    const { duration, accommodation, food, transportation, activities } = budgetData;
    return duration * (accommodation + food + transportation + activities);
  };

  // Format currency in INR
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  // Request location access
  const requestLocationAccess = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocationAccess(true);
          alert('Location access granted. Thank you!');
        },
        (error) => {
          console.error('Error getting location:', error);
          alert('Unable to access your location. Please enable location services for the best experience.');
        }
      );
    } else {
      alert('Geolocation is not supported by this browser.');
    }
  };

  // Mock API calls
  const fetchWeatherData = () => {
    // Mock weather data
    setWeatherData({
      location: budgetData.destination || 'New Delhi',
      current: {
        temp: 32,
        condition: 'Sunny',
        icon: '☀️'
      },
      hourly: [
        { time: '12 PM', temp: 32, icon: '☀️' },
        { time: '1 PM', temp: 33, icon: '☀️' },
        { time: '2 PM', temp: 34, icon: '☀️' },
        { time: '3 PM', temp: 33, icon: '☀️' },
        { time: '4 PM', temp: 32, icon: '⛅' },
        { time: '5 PM', temp: 31, icon: '⛅' }
      ],
      forecast: [
        { day: 'Mon', high: 34, low: 26, icon: '☀️' },
        { day: 'Tue', high: 35, low: 27, icon: '☀️' },
        { day: 'Wed', high: 36, low: 27, icon: '☀️' },
        { day: 'Thu', high: 34, low: 26, icon: '⛅' },
        { day: 'Fri', high: 33, low: 25, icon: '🌧️' },
        { day: 'Sat', high: 32, low: 24, icon: '🌧️' },
        { day: 'Sun', high: 33, low: 25, icon: '⛅' }
      ]
    });
  };

  const fetchFamousPlaces = () => {
    // Mock famous places data
    setFamousPlaces([
      {
        id: 1,
        name: 'Taj Mahal',
        category: 'Historical',
        distance: '200 km',
        duration: '3-4 hours',
        rating: 4.8,
        image: '🏛️'
      },
      {
        id: 2,
        name: 'Jaipur Palace',
        category: 'Historical',
        distance: '260 km',
        duration: '2-3 hours',
        rating: 4.6,
        image: '🏰'
      },
      {
        id: 3,
        name: 'Rishikesh',
        category: 'Spiritual',
        distance: '220 km',
        duration: 'Full day',
        rating: 4.5,
        image: '🕉️'
      },
      {
        id: 4,
        name: 'Jim Corbett Park',
        category: 'Wildlife',
        distance: '240 km',
        duration: 'Full day',
        rating: 4.4,
        image: '🐅'
      }
    ]);
  };

  // Effects
  useEffect(() => {
    if (currentPage === 'weather' && budgetData.destination) {
      fetchWeatherData();
    }
  }, [currentPage, budgetData.destination]);

  useEffect(() => {
    if (currentPage === 'places' && budgetData.destination) {
      fetchFamousPlaces();
    }
  }, [currentPage, budgetData.destination]);

  // Render functions for each page
  const renderLoginPage = () => (
    <div className="page-container">
      <div className="auth-container">
        <h2>Login to Travel Budget Pro</h2>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email:</label>
            <input type="email" name="email" required />
          </div>
          <div className="form-group">
            <label>Password:</label>
            <input type="password" name="password" required />
          </div>
          
          <div className="location-access">
            <i className="fas fa-location-dot"></i>
            <span>Allow location access for better travel recommendations</span>
            <button type="button" className="btn-secondary" onClick={requestLocationAccess}>
              {locationAccess ? 'Access Granted' : 'Allow Access'}
            </button>
          </div>
          
          <button type="submit" className="btn-primary">Login</button>
        </form>
        <p>Don't have an account? <span className="link" onClick={() => setCurrentPage('signup')}>Sign up</span></p>
      </div>
    </div>
  );

  const renderSignupPage = () => (
    <div className="page-container">
      <div className="auth-container">
        <h2>Create an Account</h2>
        <form onSubmit={handleSignup}>
          <div className="form-group">
            <label>Name:</label>
            <input type="text" name="name" required />
          </div>
          <div className="form-group">
            <label>Email:</label>
            <input type="email" name="email" required />
          </div>
          <div className="form-group">
            <label>Password:</label>
            <input type="password" name="password" required minLength="6" />
          </div>
          
          <div className="location-access">
            <i className="fas fa-location-dot"></i>
            <span>Allow location access for better travel recommendations</span>
            <button type="button" className="btn-secondary" onClick={requestLocationAccess}>
              {locationAccess ? 'Access Granted' : 'Allow Access'}
            </button>
          </div>
          
          <button type="submit" className="btn-primary">Sign Up</button>
        </form>
        <p>Already have an account? <span className="link" onClick={() => setCurrentPage('login')}>Login</span></p>
      </div>
    </div>
  );

  const renderBudgetPage = () => (
    <div className="page-container">
      <h2>Plan Your Trip Budget</h2>
      <div className="budget-form">
        <div className="form-group">
          <label>Source Location:</label>
          <input 
            type="text" 
            value={budgetData.sourceLocation} 
            onChange={(e) => setBudgetData({...budgetData, sourceLocation: e.target.value})} 
            placeholder="Where are you traveling from?" 
          />
        </div>
        
        <div className="form-group">
          <label>Destination:</label>
          <input 
            type="text" 
            value={budgetData.destination} 
            onChange={(e) => setBudgetData({...budgetData, destination: e.target.value})} 
            placeholder="Enter destination" 
          />
        </div>
        
        <div className="form-group">
          <label>Trip Duration (days):</label>
          <input 
            type="number" 
            min="1" 
            max="30" 
            value={budgetData.duration} 
            onChange={(e) => setBudgetData({...budgetData, duration: parseInt(e.target.value)})} 
          />
        </div>
        
        <h3>Daily Expenses (in INR)</h3>
        
        <div className="form-group">
          <label>Accommodation:</label>
          <input 
            type="number" 
            min="500" 
            max="10000" 
            value={budgetData.accommodation} 
            onChange={(e) => setBudgetData({...budgetData, accommodation: parseInt(e.target.value)})} 
          />
        </div>
        
        <div className="form-group">
          <label>Food:</label>
          <input 
            type="number" 
            min="300" 
            max="5000" 
            value={budgetData.food} 
            onChange={(e) => setBudgetData({...budgetData, food: parseInt(e.target.value)})} 
          />
        </div>
        
        <div className="form-group">
          <label>Transportation:</label>
          <input 
            type="number" 
            min="200" 
            max="5000" 
            value={budgetData.transportation} 
            onChange={(e) => setBudgetData({...budgetData, transportation: parseInt(e.target.value)})} 
          />
        </div>
        
        <div className="form-group">
          <label>Activities:</label>
          <input 
            type="number" 
            min="0" 
            max="5000" 
            value={budgetData.activities} 
            onChange={(e) => setBudgetData({...budgetData, activities: parseInt(e.target.value)})} 
          />
        </div>
        
        <div className="budget-summary">
          <h3>Budget Summary</h3>
          <div className="summary-item">
            <span>Accommodation:</span>
            <span className="currency">{formatCurrency(budgetData.accommodation * budgetData.duration)}</span>
          </div>
          <div className="summary-item">
            <span>Food:</span>
            <span className="currency">{formatCurrency(budgetData.food * budgetData.duration)}</span>
          </div>
          <div className="summary-item">
            <span>Transportation:</span>
            <span className="currency">{formatCurrency(budgetData.transportation * budgetData.duration)}</span>
          </div>
          <div className="summary-item">
            <span>Activities:</span>
            <span className="currency">{formatCurrency(budgetData.activities * budgetData.duration)}</span>
          </div>
          <div className="summary-item total">
            <span>Total Budget:</span>
            <span className="currency">{formatCurrency(calculateTotalBudget())}</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderWeatherPage = () => (
    <div className="page-container">
      <h2>Weather Forecast for {budgetData.destination || 'Your Destination'}</h2>
      
      {weatherData ? (
        <div className="weather-container">
          <div className="current-weather">
            <h3>Current Weather</h3>
            <div className="weather-card">
              <div className="weather-icon">{weatherData.current.icon}</div>
              <div className="weather-details">
                <div className="temperature">{weatherData.current.temp}°C</div>
                <div className="condition">{weatherData.current.condition}</div>
              </div>
            </div>
          </div>
          
          <div className="hourly-forecast">
            <h3>Hourly Forecast</h3>
            <div className="scroll-container">
              {weatherData.hourly.map((hour, index) => (
                <div key={index} className="hour-card">
                  <div className="time">{hour.time}</div>
                  <div className="icon">{hour.icon}</div>
                  <div className="temp">{hour.temp}°C</div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="daily-forecast">
            <h3>7-Day Forecast</h3>
            {weatherData.forecast.map((day, index) => (
              <div key={index} className="day-card">
                <div className="day">{day.day}</div>
                <div className="icon">{day.icon}</div>
                <div className="temps">
                  <span className="high">{day.high}°</span>
                  <span className="low">{day.low}°</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <p>Enter a destination in the Budget page to see weather information.</p>
      )}
    </div>
  );

  const renderPlacesPage = () => (
    <div className="page-container">
      <h2>Famous Places in {budgetData.destination || 'Your Destination'}</h2>
      
      {famousPlaces.length > 0 ? (
        <div className="places-container">
          {famousPlaces.map(place => (
            <div key={place.id} className="place-card">
              <div className="place-image">{place.image}</div>
              <div className="place-details">
                <h3>{place.name}</h3>
                <div className="category">{place.category}</div>
                <div className="distance">{place.distance} away</div>
                <div className="duration">Visit duration: {place.duration}</div>
                <div className="rating">Rating: {place.rating} ★</div>
                <button className="btn-secondary">Add to Itinerary</button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p>Enter a destination in the Budget page to see famous places.</p>
      )}
    </div>
  );

  const renderFeedbackPage = () => (
    <div className="page-container">
      <h2>Share Your Experience</h2>
      
      <div className="feedback-form">
        <div className="form-group">
          <label>Your Feedback:</label>
          <textarea 
            value={feedback.comments} 
            onChange={(e) => setFeedback({...feedback, comments: e.target.value})} 
            rows="5"
            placeholder="Please share your feedback about our application. What did you like? What can we improve?"
          ></textarea>
        </div>
        
        <button className="btn-primary">Submit Feedback</button>
      </div>
    </div>
  );

  // Navigation component
  const Navigation = () => (
    <nav className="main-nav">
      <div className="nav-brand">
        <h1>Travel Budget Pro</h1>
      </div>
      <div className="nav-links">
        <button 
          className={currentPage === 'budget' ? 'nav-link active' : 'nav-link'} 
          onClick={() => setCurrentPage('budget')}
        >
          Budget
        </button>
        <button 
          className={currentPage === 'weather' ? 'nav-link active' : 'nav-link'} 
          onClick={() => setCurrentPage('weather')}
        >
          Weather
        </button>
        <button 
          className={currentPage === 'places' ? 'nav-link active' : 'nav-link'} 
          onClick={() => setCurrentPage('places')}
        >
          Places
        </button>
        <button 
          className={currentPage === 'feedback' ? 'nav-link active' : 'nav-link'} 
          onClick={() => setCurrentPage('feedback')}
        >
          Feedback
        </button>
      </div>
      <div className="nav-user">
        {user ? (
          <>
            <span>Welcome, {user.name}</span>
            <button className="btn-logout" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <button className="btn-login" onClick={() => setCurrentPage('login')}>Login</button>
        )}
      </div>
    </nav>
  );

  // Main render
  return (
    <div className="app">
      {user && <Navigation />}
      
      <main className="main-content">
        {!user && currentPage === 'login' && renderLoginPage()}
        {!user && currentPage === 'signup' && renderSignupPage()}
        {user && currentPage === 'budget' && renderBudgetPage()}
        {user && currentPage === 'weather' && renderWeatherPage()}
        {user && currentPage === 'places' && renderPlacesPage()}
        {user && currentPage === 'feedback' && renderFeedbackPage()}
      </main>
    </div>
  );
};

export default TripPlannerPro;
