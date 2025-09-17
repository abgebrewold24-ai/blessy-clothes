
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Blessy Clothes | Luxury Clothing Rentals</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Montserrat:wght@300;400;500&display=swap" rel="stylesheet">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        :root {
            --gold: #D4AF37;
            --dark-charcoal: #484848;
            --light-beige: #F5F1E6;
            --soft-white: #FAF9F6;
            --deep-burgundy: #722F37;
            --ethiopian-green: #078930;
            --ethiopian-yellow: #FCDD09;
            --ethiopian-red: #DA121A;
        }
        
        body {
            font-family: 'Montserrat', sans-serif;
            background-color: var(--soft-white);
            color: var(--dark-charcoal);
            line-height: 1.6;
        }
        
        .container {
            max-width: 1400px;
            margin: 0 auto;
            padding: 0 20px;
        }
        
        /* Header Styles - Made smaller */
        header {
            background: var(--dark-charcoal);
            color: var(--light-beige);
            padding: 10px 0;
            position: sticky;
            top: 0;
            z-index: 100;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.15);
        }
        
        .header-content {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .logo {
            font-family: 'Playfair Display', serif;
            font-size: 26px;
            font-weight: 700;
            display: flex;
            align-items: center;
            letter-spacing: 1px;
        }
        
        .logo i {
            margin-right: 8px;
            color: var(--gold);
            font-size: 22px;
        }
        
        nav ul {
            display: flex;
            list-style: none;
        }
        
        nav ul li {
            margin-left: 20px;
            position: relative;
        }
        
        nav ul li a {
            color: var(--light-beige);
            text-decoration: none;
            font-weight: 500;
            transition: all 0.3s ease;
            font-size: 14px;
            position: relative;
            display: flex;
            align-items: center;
        }
        
        nav ul li a:after {
            content: '';
            position: absolute;
            width: 0;
            height: 2px;
            bottom: -5px;
            left: 0;
            background-color: var(--gold);
            transition: width 0.3s ease;
        }
        
        nav ul li a:hover:after {
            width: 100%;
        }
        
        nav ul li a:hover {
            color: var(--gold);
        }
        
        .dropdown-arrow {
            margin-left: 5px;
            font-size: 10px;
            transition: transform 0.3s ease;
        }
        
        .dropdown-menu {
            position: absolute;
            top: 100%;
            left: 0;
            background: white;
            width: 200px;
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
            border-radius: 6px;
            padding: 12px 0;
            margin-top: 12px;
            opacity: 0;
            visibility: hidden;
            transform: translateY(8px);
            transition: all 0.3s ease;
            z-index: 1000;
        }
        
        .dropdown-menu li {
            margin: 0;
            padding: 0;
        }
        
        .dropdown-menu a {
            color: var(--dark-charcoal) !important;
            padding: 10px 16px;
            display: block;
            font-size: 14px;
        }
        
        .dropdown-menu a:hover {
            background: #ece8e8;
            color: var(--gold) !important;
        }
        
        nav ul li:hover .dropdown-menu {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
        }
        
        nav ul li:hover .dropdown-arrow {
            transform: rotate(180deg);
        }
        
        .header-actions {
            display: flex;
            align-items: center;
            gap: 15px;
        }
        
        .language-selector {
            position: relative;
            cursor: pointer;
        }
        
        .current-language {
            display: flex;
            align-items: center;
            color: var(--light-beige);
            font-weight: 500;
            font-size: 14px;
        }
        
        .language-flag {
            width: 20px;
            height: 20px;
            border-radius: 50%;
            overflow: hidden;
            margin-right: 6px;
            background: #383737;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 12px;
            font-weight: bold;
        }
        
        .language-dropdown {
            position: absolute;
            top: 100%;
            right: 0;
            background: rgb(69, 68, 68);
            width: 130px;
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
            border-radius: 6px;
            padding: 8px 0;
            margin-top: 12px;
            opacity: 0;
            visibility: hidden;
            transform: translateY(8px);
            transition: all 0.3s ease;
            z-index: 1000;
        }
        
        .language-dropdown div {
            padding: 8px 12px;
            display: flex;
            align-items: center;
            cursor: pointer;
            transition: all 0.3s ease;
            font-size: 14px;
        }
        
        .language-dropdown div:hover {
            background: #f5f5f5;
        }
        
        .language-selector:hover .language-dropdown {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
        }
        
        .search-bar {
            position: relative;
        }
        
        .search-bar input {
            padding: 8px 12px;
            padding-right: 35px;
            border: 1px solid #444;
            border-radius: 20px;
            background: rgba(146, 139, 139, 0.174);
            color: var(--light-beige);
            width: 180px;
            transition: all 0.3s ease;
            font-size: 13px;
        }
        
        .search-bar input:focus {
            outline: none;
            border-color: var(--gold);
            background: rgba(255, 255, 255, 0.11);
        }
        
        .search-bar i {
            position: absolute;
            right: 12px;
            top: 50%;
            transform: translateY(-50%);
            color: var(--gold);
            font-size: 14px;
        }
        
        .search-options {
            position: absolute;
            top: 100%;
            right: 0;
            background: rgb(69, 67, 67);
            width: 280px;
            box-shadow: 0 8px 20px rgba(240, 239, 239, 0.15);
            border-radius: 6px;
            padding: 15px;
            margin-top: 8px;
            opacity: 0;
            visibility: hidden;
            transform: translateY(8px);
            transition: all 0.3s ease;
            z-index: 1000;
        }
        
        .search-bar:focus-within .search-options {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
        }
        
        .search-options h4 {
            font-size: 14px;
            margin-bottom: 10px;
            color: var(--dark-charcoal);
        }
        
        .filter-section {
            margin-bottom: 15px;
        }
        
        .filter-section input {
            width: 100%;
            padding: 8px 12px;
            border: 1px solid #ddd;
            border-radius: 4px;
            font-size: 13px;
        }
        
        .color-options {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
            margin-top: 8px;
        }
        
        .color-option {
            width: 20px;
            height: 20px;
            border-radius: 50%;
            cursor: pointer;
            border: 2px solid transparent;
            transition: all 0.3s ease;
        }
        
        .color-option:hover {
            transform: scale(1.1);
        }
        
        .color-option.active {
            border-color: var(--gold);
        }
        
        .cart-icon {
            position: relative;
            font-size: 18px;
            cursor: pointer;
            color: var(--light-beige);
            transition: color 0.3s;
        }
        
        .cart-icon:hover {
            color: var(--gold);
        }
        
        .cart-count {
            position: absolute;
            top: -6px;
            right: -6px;
            background-color: var(--gold);
            color: var(--dark-charcoal);
            border-radius: 50%;
            width: 16px;
            height: 16px;
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 10px;
            font-weight: bold;
        }
        
        /* Hero Section */
        .hero {
            background: linear-gradient(rgba(44, 44, 44, 0.85), rgba(44, 44, 44, 0.85)), url('https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80');
            background-size: cover;
            background-position: center 30%;
            padding: 80px 0;
            text-align: center;
            color: var(--light-beige);
        }
        
        .hero-content {
            max-width: 800px;
            margin: 0 auto;
        }
        
        .hero h1 {
            font-family: 'Playfair Display', serif;
            font-size: 42px;
            margin-bottom: 15px;
            color: var(--gold);
            font-weight: 700;
            letter-spacing: 1px;
        }
        
        .hero p {
            font-size: 16px;
            margin-bottom: 25px;
            color: var(--light-beige);
            line-height: 1.6;
        }
        
        .btn {
            padding: 12px 25px;
            background: var(--gold);
            color: var(--dark-charcoal);
            border: none;
            border-radius: 2px;
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        
        .btn:hover {
            background: #c19d30;
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(212, 175, 55, 0.3);
        }
        
        /* Main Content Layout */
        .main-content {
            padding: 1px 0;
        }
        
        /* Products Section */
        .products-section {
            margin-top: 30px;
        }
        
        .section-title {
            margin-bottom: 20px;
            font-family: 'Playfair Display', serif;
            font-size: 30px;
            color: var(--dark-charcoal);
            position: relative;
            padding-bottom: 12px;
        }
        
        .section-title:after {
            content: '';
            position: absolute;
            left: 0;
            bottom: 0;
            width: 50px;
            height: 2px;
            background: var(--gold);
        }
        
        .products-grid {
            display: flex;
            gap: 18px;
            overflow-x: auto;
            padding: 8px 4px 20px;
            scrollbar-width: thin;
        }
        
        .products-grid::-webkit-scrollbar {
            height: 6px;
        }
        
        .products-grid::-webkit-scrollbar-track {
            background: #f1f1f1;
            border-radius: 8px;
        }
        
        .products-grid::-webkit-scrollbar-thumb {
            background: var(--gold);
            border-radius: 8px;
        }
        
        .product-card {
            flex: 0 0 260px;
            background: white;
            border-radius: 6px;
            overflow: hidden;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
            transition: all 0.3s ease;
        }
        
        .product-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
        }
        
        .product-image {
            height: 280px;
            overflow: hidden;
        }
        
        .product-image img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.4s ease;
        }
        
        .product-card:hover .product-image img {
            transform: scale(1.05);
        }
        
        .product-info {
            padding: 16px;
        }
        
        .product-info h3 {
            font-family: 'Playfair Display', serif;
            margin-bottom: 8px;
            color: var(--dark-charcoal);
            font-size: 18px;
        }
        
        .product-info p {
            color: #666;
            font-size: 13px;
            margin-bottom: 12px;
            line-height: 1.4;
        }
        
        .product-price {
            font-weight: bold;
            color: var(--gold);
            font-size: 20px;
            margin-bottom: 12px;
            display: block;
        }
        
        .product-location {
            font-size: 12px;
            color: #888;
            margin-bottom: 12px;
            display: flex;
            align-items: center;
            gap: 5px;
        }
        
        .product-actions {
            display: flex;
            justify-content: space-between;
        }
        
        .add-to-cart {
            padding: 8px 16px;
            background: var(--dark-charcoal);
            color: var(--gold);
            border: none;
            border-radius: 4px;
            cursor: pointer;
            transition: all 0.3s ease;
            flex-grow: 1;
            margin-right: 8px;
            font-weight: 500;
            font-size: 13px;
        }
        
        .add-to-cart:hover {
            background: var(--gold);
            color: var(--dark-charcoal);
        }
        
        .view-details {
            padding: 8px 12px;
            background: none;
            color: var(--dark-charcoal);
            border: 1px solid #ddd;
            border-radius: 4px;
            cursor: pointer;
            transition: all 0.3s ease;
            font-weight: 500;
            font-size: 13px;
        }
        
        .view-details:hover {
            border-color: var(--gold);
            color: var(--gold);
        }
        
        /* Post Item Section */
        .post-section {
            background: white;
            padding: 30px;
            border-radius: 8px;
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
            margin-top: 40px;
        }
        
        .post-form {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
        }
        
        .form-group {
            margin-bottom: 15px;
        }
        
        .form-group label {
            display: block;
            margin-bottom: 6px;
            font-weight: 500;
            color: var(--dark-charcoal);
            font-size: 14px;
        }
        
        .form-group input,
        .form-group select,
        .form-group textarea {
            width: 100%;
            padding: 10px 12px;
            border: 1px solid #ddd;
            border-radius: 4px;
            font-family: 'Montserrat', sans-serif;
            font-size: 14px;
        }
        
        .form-group textarea {
            min-height: 100px;
            resize: vertical;
        }
        
        .form-group.full-width {
            grid-column: 1 / -1;
        }
        
        .submit-btn {
            grid-column: 1 / -1;
            padding: 12px;
            background: var(--dark-charcoal);
            color: var(--gold);
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 1px;
            transition: all 0.3s ease;
            margin-top: 10px;
        }
        
        .submit-btn:hover {
            background: var(--gold);
            color: var(--dark-charcoal);
        }
        
        .free-approval {
            background: var(--gold);
            color: var(--dark-charcoal);
            padding: 12px 15px;
            border-radius: 4px;
            margin-bottom: 20px;
            text-align: center;
            font-weight: 600;
            box-shadow: 0 4px 10px rgba(212, 175, 55, 0.3);
        }
        
        /* Footer */
        footer {
            background: var(--dark-charcoal);
            color: var(--light-beige);
            padding: 50px 0 25px;
            margin-top: 60px;
        }
        
        .footer-content {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 30px;
            margin-bottom: 30px;
        }
        
        .footer-column h3 {
            font-family: 'Playfair Display', serif;
            color: var(--gold);
            margin-bottom: 15px;
            font-size: 20px;
        }
        
        .footer-column p {
            margin-bottom: 15px;
            line-height: 1.6;
            font-size: 14px;
        }
        
        .footer-column ul {
            list-style: none;
        }
        
        .footer-column ul li {
            margin-bottom: 10px;
        }
        
        .footer-column ul li a {
            color: var(--light-beige);
            text-decoration: none;
            transition: color 0.3s;
            font-size: 14px;
        }
        
        .footer-column ul li a:hover {
            color: var(--gold);
        }
        
        .contact-info {
            margin-top: 15px;
        }
        
        .contact-item {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 10px;
        }
        
        .contact-item i {
            font-size: 16px;
            color: var(--gold);
            min-width: 20px;
        }
        
        .social-icons {
            display: flex;
            gap: 12px;
            margin-top: 15px;
        }
        
        .social-icons a {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 35px;
            height: 35px;
            border-radius: 50%;
            background: #2d2d2d;
            color: var(--gold);
            text-decoration: none;
            transition: all 0.3s ease;
            font-size: 14px;
        }
        
        .social-icons a:hover {
            background: var(--gold);
            color: var(--dark-charcoal);
            transform: translateY(-2px);
        }
        
        .copyright {
            text-align: center;
            padding-top: 25px;
            border-top: 1px solid #2d2d2d;
            font-size: 13px;
            color: var(--light-beige);
        }
        
        /* Responsive Design */
        @media (max-width: 992px) {
            .header-content {
                flex-direction: column;
                text-align: center;
            }
            
            nav ul {
                margin: 15px 0;
            }
            
            .header-actions {
                width: 100%;
                justify-content: center;
            }
            
            .hero h1 {
                font-size: 36px;
            }
            
            .hero {
                padding: 60px 0;
            }
            
            .post-form {
                grid-template-columns: 1fr;
            }
        }
        
        @media (max-width: 768px) {
            nav ul {
                flex-direction: column;
                gap: 12px;
            }
            
            nav ul li {
                margin-left: 0;
            }
            
            .search-bar {
                margin-right: 12px;
                width: 100%;
                max-width: 180px;
            }
            
            .hero h1 {
                font-size: 30px;
            }
            
            .btn {
                padding: 10px 20px;
            }
            
            .section-title {
                font-size: 26px;
            }
        }
    </style>
</head>
<body>
    <!-- Header -->
    <header>
        <div class="container">
            <div class="header-content">
                <div class="logo">
                    <i class="fas fa-crown"></i>
                    <span>Blessy Clothes</span>
                </div>
                
                <nav>
                    <ul>
                        <li><a href="#">Home</a></li>
                        <li>
                            <a href="#">Categories <i class="fas fa-chevron-down dropdown-arrow"></i></a>
                            <ul class="dropdown-menu">
                                <li><a href="#">Evening Gowns</a></li>
                                <li><a href="#">Bridal Dress</a></li>
                                <li><a href="#">Designer Suits</a></li>
                                <li><a href="#">Accessories</a></li>
                                <li><a href="#">Casual Luxury</a></li>
                                <li><a href="#">Jewelry</a></li>
                                <li><a href="#">Footwear</a></li>
                            </ul>
                        </li>
                        <li><a href="#">Designers</a></li>
                        <li><a href="#">Occasions</a></li>
                        <li><a href="#">About Us</a></li>
                    </ul>
                </nav>
                
                <div class="header-actions">
                    <div class="language-selector">
                        <div class="current-language">
                            <div class="language-flag">EN</div>
                            English
                        </div>
                        <div class="language-dropdown">
                            <div data-lang="en">
                                <div class="language-flag">EN</div>
                                English
                            </div>
                            <div data-lang="am">
                                <div class="language-flag">AM</div>
                                Amharic
                            </div>
                        </div>
                    </div>
                    
                    <div class="search-bar">
                        <input type="text" placeholder="Search luxury fashion...">
                        <i class="fas fa-search"></i>
                        <div class="search-options">
                            <div class="filter-section">
                                <h4>Filter by Color:</h4>
                                <div class="color-options">
                                    <div class="color-option active" style="background-color: #000000;" data-color="black"></div>
                                    <div class="color-option" style="background-color: #ffffff; border: 1px solid #eee;" data-color="white"></div>
                                    <div class="color-option" style="background-color: #D4AF37;" data-color="gold"></div>
                                    <div class="color-option" style="background-color: #722F37;" data-color="burgundy"></div>
                                    <div class="color-option" style="background-color: #0000ff;" data-color="blue"></div>
                                    <div class="color-option" style="background-color: #ff0000;" data-color="red"></div>
                                </div>
                            </div>
                            <div class="filter-section">
                                <h4>Filter by Location:</h4>
                                <input type="text" placeholder="Enter location...">
                            </div>
                            <div class="filter-section">
                                <h4>Filter by Price Range:</h4>
                                <input type="text" placeholder="Min price - Max price">
                            </div>
                        </div>
                    </div>
                    
                    <div class="cart-icon">
                        <i class="fas fa-shopping-bag"></i>
                        <span class="cart-count">0</span>
                    </div>
                </div>
            </div>
        </div>
    </header>

    <!-- Hero Section -->
    <section class="hero">
        <div class="container">
            <div class="hero-content">
                <h1>Elevate Your Style with Luxury Rentals</h1>
                <p>Discover our exclusive collection of designer clothing and accessories for your special occasions. Experience luxury fashion without the commitment.</p>
                <button class="btn">Explore Collection</button>
            </div>
        </div>
    </section>

    <!-- Main Content -->
    <div class="container">
        <div class="main-content">
            <!-- Products Section -->
            <div class="products-section">
                <h2 class="section-title">Featured Collection</h2>
                
                <div class="products-grid">
                    <div class="product-card">
                        <div class="product-image">
                            <img src="https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80" alt="Evening Gown">
                        </div>
                        <div class="product-info">
                            <h3>Gold Sequined Gown</h3>
                            <p>Stunning gold sequined evening gown with open back design</p>
                            <span class="product-price">5,400 ETB/4 days</span>
                            <div class="product-location">
                                <i class="fas fa-map-marker-alt"></i> Addis Ababa
                            </div>
                            <div class="product-actions">
                                <button class="add-to-cart">Add to Cart</button>
                                <button class="view-details">Details</button>
                            </div>
                        </div>
                    </div>
                    
                    <div class="product-card">
                        <div class="product-image">
                            <img src="https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=892&q=80" alt="Evening Gown">
                        </div>
                        <div class="product-info">
                            <h3>Black Velvet Dress</h3>
                            <p>Elegant black velvet evening dress with lace details</p>
                            <span class="product-price">4,500 ETB/4 days</span>
                            <div class="product-location">
                                <i class="fas fa-map-marker-alt"></i> Bahir Dar
                            </div>
                            <div class="product-actions">
                                <button class="add-to-cart">Add to Cart</button>
                                <button class="view-details">Details</button>
                            </div>
                        </div>
                    </div>
                    
                    <div class="product-card">
                        <div class="product-image">
                            <img src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1036&q=80" alt="Evening Gown">
                        </div>
                        <div class="product-info">
                            <h3>Red Silk Gown</h3>
                            <p>Bold red silk gown with flowing skirt and delicate straps</p>
                            <span class="product-price">5,800 ETB/4 days</span>
                            <div class="product-location">
                                <i class="fas fa-map-marker-alt"></i> Dire Dawa
                            </div>
                            <div class="product-actions">
                                <button class="add-to-cart">Add to Cart</button>
                                <button class="view-details">Details</button>
                            </div>
                        </div>
                    </div>
                    
                    <div class="product-card">
                        <div class="product-image">
                            <img src="https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80" alt="Evening Gown">
                        </div>
                        <div class="product-info">
                            <h3>Silver Embroidered Dress</h3>
                            <p>Exquisite silver embroidered gown with intricate details</p>
                            <span class="product-price">6,200 ETB/4 days</span>
                            <div class="product-location">
                                <i class="fas fa-map-marker-alt"></i> Hawassa
                            </div>
                            <div class="product-actions">
                                <button class="add-to-cart">Add to Cart</button>
                                <button class="view-details">Details</button>
                            </div>
                        </div>
                    </div>
                </div>
                
                <h2 class="section-title" style="margin-top: 40px;">Designer Suits</h2>
                
                <div class="products-grid">
                    <div class="product-card">
                        <div class="product-image">
                            <img src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1036&q=80" alt="Designer Suit">
                        </div>
                        <div class="product-info">
                            <h3>Classic Black Tuxedo</h3>
                            <p>Timeless black tuxedo with satin lapels for formal events</p>
                            <span class="product-price">5,100 ETB/4 days</span>
                            <div class="product-location">
                                <i class="fas fa-map-marker-alt"></i> Addis Ababa
                            </div>
                            <div class="product-actions">
                                <button class="add-to-cart">Add to Cart</button>
                                <button class="view-details">Details</button>
                            </div>
                        </div>
                    </div>
                    
                    <div class="product-card">
                        <div class="product-image">
                            <img src="https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=892&q=80" alt="Designer Suit">
                        </div>
                        <div class="product-info">
                            <h3>Navy Blue Suit</h3>
                            <p>Elegant navy blue suit perfect for business and weddings</p>
                            <span class="product-price">4,800 ETB/4 days</span>
                            <div class="product-location">
                                <i class="fas fa-map-marker-alt"></i> Jimma
                            </div>
                            <div class="product-actions">
                                <button class="add-to-cart">Add to Cart</button>
                                <button class="view-details">Details</button>
                            </div>
                        </div>
                    </div>
                    
                    <div class="product-card">
                        <div class="product-image">
                            <img src="https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80" alt="Designer Suit">
                        </div>
                        <div class="product-info">
                            <h3>Gray Checkered Suit</h3>
                            <p>Modern gray checkered suit with contemporary cut</p>
                            <span class="product-price">5,400 ETB/4 days</span>
                            <div class="product-location">
                                <i class="fas fa-map-marker-alt"></i> Addis Ababa
                            </div>
                            <div class="product-actions">
                                <button class="add-to-cart">Add to Cart</button>
                                <button class="view-details">Details</button>
                            </div>
                        </div>
                    </div>
                    
                    <div class="product-card">
                        <div class="product-image">
                            <img src="https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=892&q=80" alt="Designer Suit">
                        </div>
                        <div class="product-info">
                            <h3>White Summer Suit</h3>
                            <p>Lightweight white suit perfect for summer weddings</p>
                            <span class="product-price">5,700 ETB/4 days</span>
                            <div class="product-location">
                                <i class="fas fa-map-marker-alt"></i> Bahir Dar
                            </div>
                            <div class="product-actions">
                                <button class="add-to-cart">Add to Cart</button>
                                <button class="view-details">Details</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Post Item Section -->
            <div class="post-section">
                <h2 class="section-title">Post Your Item for Rent</h2>
                <div class="free-approval">
                    <i class="fas fa-check-circle"></i> Item approval is completely FREE! (0 ETB)
                </div>
                <p>Fill out the form below to submit your clothing item for rental. All items will be reviewed by our team before being posted.</p>
                
                <form class="post-form">
                    <div class="form-group">
                        <label for="item-name">Item Name</label>
                        <input type="text" id="item-name" placeholder="e.g., Designer Evening Gown" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="item-category">Category</label>
                        <select id="item-category" required>
                            <option value="">Select a category</option>
                            <option value="casual">Casual Wear</option>
                            <option value="dress">Bridal Dress</option>
                            <option value="dress">Bridesmaid Dress</option>
                            <option value="Coats">Coats</option>
                            <option value="suits">Designer Suits</option>
                            <option value="bags">Bags</option>
                            <option value="accessories">Accessories</option>
                            <option value="jewelry">Jewelry</option>
                            <option value="footwear">Footwear</option>
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label for="item-price">Rental Price (ETB per day)</label>
                        <input type="number" id="item-price" placeholder="e.g., 500" min="1" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="item-size">Size</label>
                        <select id="item-size" required>
                            <option value="">Select size</option>
                            <option value="xs">XS</option>
                            <option value="s">S</option>
                            <option value="m">M</option>
                            <option value="l">L</option>
                            <option value="xl">XL</option>
                            <option value="2xl">2XL</option>
                            <option value="3xl">3XL</option>
                            <option value="4xl">4XL</option>
                            <option value="custom">Custom</option>
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label for="item-location">Location</label>
                        <input type="text" id="item-location" placeholder="e.g., Addis Ababa" required>
                    </div>
                    
                    <div class="form-group full-width">
                        <label for="item-description">Description</label>
                        <textarea id="item-description" placeholder="Describe your item, including condition, brand, and any special features..." required></textarea>
                    </div>
                    
                    <div class="form-group full-width">
                        <label for="item-images">Upload Images (Max 5)</label>
                        <input type="file" id="item-images" accept="image/*" multiple>
                    </div>
                    
                    <div class="form-group">
                        <label for="item-color">Primary Color</label>
                        <input type="text" id="item-color" placeholder="e.g., Navy Blue" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="item-condition">Condition</label>
                        <select id="item-condition" required>
                            <option value="">Select condition</option>
                            <option value="new">New</option>
                            <option value="excellent">Excellent</option>
                            <option value="good">Good</option>
                            <option value="fair">Fair</option>
                        </select>
                    </div>
                    
                    <button type="submit" class="submit-btn">Submit for Approval</button>
                </form>
            </div>
        </div>
    </div>

    <!-- Footer -->
    <footer>
        <div class="container">
            <div class="footer-content">
                <div class="footer-column">
                    <h3>Blessy Clothes</h3>
                    <p>Luxury clothing rentals for your special occasions. Experience designer fashion without the commitment.</p>
                    
                    <div class="contact-info">
                        <div class="contact-item">
                            <i class="fas fa-phone"></i>
                            <span>+251913908479</span>
                        </div>
                        <div class="contact-item">
                            <i class="fas fa-phone"></i>
                            <span>+251911640042</span>
                        </div>
                        <div class="contact-item">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>Bisrate Gebriel Shimeket Building, Ground floor<br>Addis Ababa, Ethiopia</span>
                        </div>
                        <div class="contact-item">
                            <i class="fas fa-tag"></i>
                            <span>Approval Fee: 0 ETB</span>
                        </div>
                    </div>
                    
                    <div class="social-icons">
                        <a href="#"><i class="fab fa-facebook-f"></i></a>
                        <a href="#"><i class="fab fa-instagram"></i></a>
                        <a href="#"><i class="fab fa-pinterest-p"></i></a>
                        <a href="#"><i class="fab fa-twitter"></i></a>
                    </div>
                </div>
                
                <div class="footer-column">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="#">How It Works</a></li>
                        <li><a href="#">Membership</a></li>
                        <li><a href="#">Gift Cards</a></li>
                        <li><a href="#">Size Guide</a></li>
                        <li><a href="#">Care Instructions</a></li>
                    </ul>
                </div>
                
                <div class="footer-column">
                    <h3>Customer Service</h3>
                    <ul>
                        <li><a href="#">Contact Us</a></li>
                        <li><a href="#">tsionbek90@gmail.com</a></li>
                        <li><a href="#">Shipping & Returns</a></li>
                        <li><a href="#">FAQ</a></li>
                        <li><a href="#">Privacy Policy</a></li>
                        <li><a href="#">Terms & Conditions</a></li>
                    </ul>
                </div>
                
                <div class="footer-column">
                    <h3>Newsletter</h3>
                    <p>Subscribe to receive updates on new arrivals and special offers.</p>
                    <form>
                        <input type="email" placeholder="Your email address" style="width: 100%; padding: 10px; margin-bottom: 12px; border: none; border-radius: 4px;">
                        <button class="btn" type="submit" style="width: 100%; padding: 10px;">Subscribe</button>
                    </form>
                </div>
            </div>
            
            <div class="copyright">
                <p>&copy; 2023 Blessy Clothes. All rights reserved.</p>
            </div>
        </div>
    </footer>

    <script>
        // Language switching functionality
        document.addEventListener('DOMContentLoaded', function() {
            const languageOptions = document.querySelectorAll('.language-dropdown div');
            const currentLanguage = document.querySelector('.current-language');
            const languageFlag = currentLanguage.querySelector('.language-flag');
            
            languageOptions.forEach(option => {
                option.addEventListener('click', () => {
                    const lang = option.getAttribute('data-lang');
                    const flag = option.querySelector('.language-flag').textContent;
                    const text = option.textContent.trim();
                    
                    languageFlag.textContent = flag;
                    currentLanguage.innerHTML = `${languageFlag.outerHTML} ${text}`;
                    
                    // In a real app, you would change the language of all text elements
                    if (lang === 'am') {
                        // This would be replaced with actual Amharic translations
                        document.querySelector('.hero h1').textContent = "የእጅ ልብስ ኪራይ �አገልግሎት";
                        document.querySelector('.hero p').textContent = "ለተለያዩ �ልዩ ክስተቶችዎ የዲዛይነር እጅ ልብሶችን እና መለጠፊያዎችን ያግኙ። ያለ ቁርጠት የላብ ፋሽን ተሞክሮ ይኑርዎት።";
                        document.querySelector('.hero .btn').textContent = "አሁን ይጎብኙ";
                    } else {
                        // English translations
                        document.querySelector('.hero h1').textContent = "Elevate Your Style with Luxury Rentals";
                        document.querySelector('.hero p').textContent = "Discover our exclusive collection of designer clothing and accessories for your special occasions. Experience luxury fashion without the commitment.";
                        document.querySelector('.hero .btn').textContent = "Explore Collection";
                    }
                });
            });
            
            // Color selection for search
            const colorOptions = document.querySelectorAll('.color-option');
            colorOptions.forEach(option => {
                option.addEventListener('click', () => {
                    colorOptions.forEach(o => o.classList.remove('active'));
                    option.classList.add('active');
                    
                    // In a real app, you would filter products by the selected color
                    const color = option.getAttribute('data-color');
                    console.log(`Filtering by color: ${color}`);
                });
            });
            
            // Category selection
            const categoryItems = document.querySelectorAll('.dropdown-menu a');
            categoryItems.forEach(item => {
                item.addEventListener('click', (e) => {
                    e.preventDefault();
                    const category = item.textContent;
                    document.querySelectorAll('.section-title')[0].textContent = category;
                    
                    // In a real app, you would filter products by the selected category
                    console.log(`Selected category: ${category}`);
                });
            });
            
            // Add to cart functionality
            const addToCartButtons = document.querySelectorAll('.add-to-cart');
            const cartCount = document.querySelector('.cart-count');
            let count = 0;
            
            addToCartButtons.forEach(button => {
                button.addEventListener('click', () => {
                    count++;
                    cartCount.textContent = count;
                    
                    // Show a quick confirmation
                    const originalText = button.textContent;
                    button.textContent = 'Added!';
                    setTimeout(() => {
                        button.textContent = originalText;
                    }, 1500);
                });
            });
            
            // Form submission
            const postForm = document.querySelector('.post-form');
            postForm.addEventListener('submit', (e) => {
                e.preventDefault();
                alert('Your item has been submitted for approval. It will be reviewed within 24 hours.');
                postForm.reset();
            });
        });
    </document.addEventListener('DOMContentLoaded', function() {
  // Fetch products
  function loadProducts(category) {
    fetch(`/api/products?category=${encodeURIComponent(category)}`)
      .then(res => res.json())
      .then(data => {
        const grid = document.querySelector(category === 'Evening Gown' ? '.products-grid:nth-of-type(1)' : '.products-grid:nth-of-type(2)');
        grid.innerHTML = data.products.map(p => `
          <div class="product-card">
            <div class="product-image">
              <img src="${p.images[0]}" alt="${p.name}">
            </div>
            <div class="product-info">
              <h3>${p.name}</h3>
              <p>${p.description}</p>
              <span class="product-price">${(p.price * 4).toLocaleString('en-ET', { currency: 'ETB' })} ETB/4 days</span>
              <div class="product-location"><i class="fas fa-map-marker-alt"></i> ${p.location}</div>
              <div class="product-actions">
                <button class="add-to-cart" data-id="${p._id}">Add to Cart</button>
                <button class="view-details" onclick="location.href='/details/${p._id}'">Details</button>
              </div>
            </div>
          </div>
        `).join('');
      })
      .catch(err => console.error('Error fetching products:', err));
  }

  // Load initial products
  loadProducts('Evening Gown');
  loadProducts('Designer Suit');

  // Language switching
  const languageOptions = document.querySelectorAll('.language-dropdown div');
  const currentLanguage = document.querySelector('.current-language');
  const languageFlag = currentLanguage.querySelector('.language-flag');
  languageOptions.forEach(option => {
    option.addEventListener('click', () => {
      const lang = option.getAttribute('data-lang');
      const flag = option.querySelector('.language-flag').textContent;
      const text = option.textContent.trim();
      languageFlag.textContent = flag;
      currentLanguage.innerHTML = `${languageFlag.outerHTML} ${text}`;
      fetch(`/api/products?lang=${lang}`)
        .then(res => res.json())
        .then(data => {
          // Update hero section or products if translations are available
          document.querySelector('.hero h1').textContent = lang === 'am' ? 'የእጅ ልብስ ኪራይ አገልግሎት' : 'Elevate Your Style with Luxury Rentals';
          document.querySelector('.hero p').textContent = lang === 'am' ? 'ለተለያዩ ልዩ ክስተቶችዎ የዲዛይነር እጅ ልብሶችን እና መለጠፊያዎችን ያግኙ።' : 'Discover our exclusive collection...';
          document.querySelector('.hero .btn').textContent = lang === 'am' ? 'አሁን ይጎብኙ' : 'Explore Collection';
        });
    });
  });

  // Color filter
  const colorOptions = document.querySelectorAll('.color-option');
  colorOptions.forEach(option => {
    option.addEventListener('click', () => {
      colorOptions.forEach(o => o.classList.remove('active'));
      option.classList.add('active');
      const color = option.getAttribute('data-color');
      loadProducts(color);
    });
  });

  // Category selection
  const categoryItems = document.querySelectorAll('.dropdown-menu a');
  categoryItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const category = item.textContent;
      document.querySelectorAll('.section-title')[0].textContent = category;
      loadProducts(category);
    });
  });

  // Cart functionality
  const cartCount = document.querySelector('.cart-count');
  let count = 0;
  document.addEventListener('click', async (e) => {
    if (e.target.classList.contains('add-to-cart')) {
      const productId = e.target.dataset.id;
      const token = localStorage.getItem('token'); // Assume login stores token
      if (!token) {
        alert('Please log in to add to cart');
        return;
      }
      const res = await fetch('/api/cart/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ productId }),
      });
      if (res.ok) {
        const data = await res.json();
        count = data.cart.items.length;
        cartCount.textContent = count;
        e.target.textContent = 'Added!';
        setTimeout(() => e.target.textContent = 'Add to Cart', 1500);
      }
    }
  });

  // Form submission
  const postForm = document.querySelector('.post-form');
  postForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please log in to post an item');
      return;
    }
    const formData = new FormData(postForm);
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` },
      body: formData,
    });
    const data = await res.json();
    if (res.ok) {
      alert('Item submitted for approval!');
      postForm.reset();
    } else {
      alert(data.error || 'Submission failed');
    }
  });
});>
</body>
</html>
