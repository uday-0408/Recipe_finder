# Recipe Finder - Complete Meal Planning & Recipe Discovery App

A comprehensive recipe discovery and meal planning application built with **React** and **Node.js**, powered by the **Spoonacular API**. Find recipes, plan meals, analyze nutrition, discover wine pairings, and much more!

## 🌟 Features

### 🔍 Recipe Discovery
- **Advanced Search**: Search by keywords with filters for cuisine, diet, cooking time, calories, and more
- **Ingredient-Based Search**: Find recipes using ingredients you already have
- **Random Recipe Generator**: Discover new recipes with surprise suggestions
- **Similar Recipes**: Get recommendations based on recipes you like

### 🍽️ Meal Planning
- **Daily/Weekly Meal Plans**: Generate personalized meal plans based on dietary preferences
- **Calorie Targeting**: Set target calories and dietary restrictions
- **Nutrition Tracking**: View detailed nutrition information for every recipe

### 📊 Nutrition & Health
- **Detailed Nutrition Facts**: Calories, macros, vitamins, and minerals
- **Health Scores**: View health ratings for each recipe
- **Dietary Filters**: Support for various diets (Vegan, Keto, Gluten-Free, etc.)
- **Allergy Management**: Exclude specific allergens and ingredients

### 🍷 Wine Pairing
- **Expert Recommendations**: Get professional wine pairing suggestions
- **Price Filtering**: Find wines within your budget
- **Product Suggestions**: View specific wine recommendations with ratings

### 💰 Cost Analysis
- **Price Breakdown**: See cost per serving and total recipe cost
- **Budget-Friendly Options**: Filter recipes by price range

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Spoonacular API key (get it from [spoonacular.com](https://spoonacular.com/food-api))

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd recipe-finder
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```

3. **Create .env file in backend folder**
   ```env
   SPOONACULAR_API_KEY=your_api_key_here
   PORT=5000
   ```

4. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd backend
   npm start
   ```
   Server will run on `http://localhost:5000`

2. **Start the Frontend Development Server**
   ```bash
   cd frontend
   npm run dev
   ```
   Frontend will run on `http://localhost:5173`

## 🛠️ Tech Stack

### Frontend
- **React 18** with Hooks
- **React Router** for navigation
- **Bootstrap 5** for responsive UI components
- **Tailwind CSS** for utility-first styling
- **Axios** for API calls
- **Font Awesome** for icons

### Backend
- **Node.js** with Express.js
- **Spoonacular API** integration
- **CORS** enabled for cross-origin requests
- **Environment variables** for configuration

## 📱 Responsive Design

The application is fully responsive and works great on:
- 📱 Mobile phones
- 📱 Tablets
- 💻 Laptops
- 🖥️ Desktop computers

## 🎨 UI/UX Features

- **Modern Design**: Clean, intuitive interface with smooth animations
- **Loading States**: Skeleton screens and spinners for better UX
- **Error Handling**: Graceful error messages and retry options
- **Accessibility**: WCAG compliant with proper focus management
- **Dark/Light Theme**: Consistent color scheme throughout

## 🔧 API Endpoints

### Recipe Search & Discovery
- `GET /api/recipes/search` - Advanced recipe search with filters
- `GET /api/recipes/random` - Random recipe suggestions
- `GET /api/recipes/find-by-ingredients` - Search by available ingredients
- `GET /api/recipes/videos` - Food preparation videos

### Recipe Details
- `GET /api/recipes/:id` - Get complete recipe information
- `GET /api/recipes/:id/similar` - Find similar recipes
- `GET /api/recipes/:id/nutrition` - Detailed nutrition information
- `GET /api/recipes/:id/price-breakdown` - Cost analysis
- `GET /api/recipes/:id/instructions` - Step-by-step cooking instructions

### Meal Planning
- `GET /api/recipes/meal-plan/generate` - Generate personalized meal plans

### Wine & Food Pairing
- `GET /api/recipes/wine/pairing` - Wine pairing recommendations

### Nutrition Analysis
- `POST /api/recipes/analyze-nutrition` - Analyze custom recipes

## 🔄 Development Workflow

1. **Feature Development**: Create new features in separate branches
2. **Testing**: Test all API endpoints and UI components
3. **Code Review**: Review code for quality and best practices
4. **Deployment**: Deploy to production after thorough testing

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Spoonacular API** for providing comprehensive recipe and nutrition data
- **Bootstrap** for the responsive UI framework
- **React** team for the amazing frontend library
- **Express.js** for the robust backend framework

## 📞 Support

If you have any questions or need help, please:
1. Check the [FAQ section](#)
2. Open an issue on GitHub
3. Contact the development team

---

**Happy Cooking! 👨‍🍳👩‍🍳**