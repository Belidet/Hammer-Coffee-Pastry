document.addEventListener('DOMContentLoaded', function() {
    // Complete menu data - Hot Chocolate and Peanut Tea moved to Hot Tea category
    const menuItems = [
        // Hot Teas (including Hot Chocolate and Peanut Tea)
        { name: "TEA", price: 80, category: "tea" },
        { name: "GREEN TEA", price: 90, category: "tea" },
        { name: "GINGER TEA", price: 90, category: "tea" },
        { name: "GINGER WITH HONEY", price: 120, category: "tea" },
        { name: "SPECIAL TEA", price: 150, category: "tea" },
        { name: "HOT CHOCOLATE", price: 200, category: "tea" },
        { name: "PEANUT TEA", price: 130, category: "tea" },
        
        // Espresso & Coffee
        { name: "ESPRESSO", price: 110, category: "coffee" },
        { name: "DOUBLE ESPRESSO", price: 140, category: "coffee" },
        { name: "SYPHON COFFEE", price: 80, category: "coffee" },
        { name: "TEA ESPRESSO", price: 90, category: "coffee" },
        { name: "MACCHIATO", price: 130, category: "coffee" },
        { name: "DOUBLE MACCHIATO", price: 170, category: "coffee" },
        { name: "FASTING MACCHIATO", price: 250, category: "coffee" },
        { name: "CAFÉ LATTE", price: 150, category: "coffee" },
        { name: "CAPPUCCINO", price: 180, category: "coffee" },
        { name: "PEANUT COFFEE", price: 130, category: "coffee" },
        
        // Cold Drinks
        { name: "ICE LATTE", price: 210, category: "cold" },
        { name: "FASTING ICE LATTE", price: 250, category: "cold" },
        { name: "ICE COFFEE", price: 150, category: "cold" },
        { name: "ICE TEA", price: 130, category: "cold" },
        { name: "WATER", price: 100, category: "cold" }
    ];

    // Get menu containers
    const teaMenu = document.getElementById('tea-menu');
    const coffeeMenu = document.getElementById('coffee-menu');
    const coldMenu = document.getElementById('cold-menu');

    // Clear existing content
    teaMenu.innerHTML = '';
    coffeeMenu.innerHTML = '';
    coldMenu.innerHTML = '';

    // Function to create a menu item element
    function createMenuItem(item) {
        const li = document.createElement('li');
        li.className = 'menu-item';
        
        const nameSpan = document.createElement('span');
        nameSpan.className = 'item-name';
        nameSpan.textContent = item.name;
        
        const dotsSpan = document.createElement('span');
        dotsSpan.className = 'item-dots';
        
        const priceSpan = document.createElement('span');
        priceSpan.className = 'item-price';
        priceSpan.textContent = item.price;
        
        li.appendChild(nameSpan);
        li.appendChild(dotsSpan);
        li.appendChild(priceSpan);
        
        // Add click animation effect
        li.addEventListener('click', function() {
            this.style.backgroundColor = '#f5e2cc';
            this.style.transform = 'scale(1.02)';
            setTimeout(() => {
                this.style.backgroundColor = '';
                this.style.transform = '';
            }, 200);
        });
        
        return li;
    }

    // Populate menu sections
    menuItems.forEach(item => {
        const menuItem = createMenuItem(item);
        
        switch(item.category) {
            case 'tea':
                teaMenu.appendChild(menuItem);
                break;
            case 'coffee':
                coffeeMenu.appendChild(menuItem);
                break;
            case 'cold':
                coldMenu.appendChild(menuItem);
                break;
        }
    });

    // Add animation to drink illustrations
    const drinks = document.querySelectorAll('.drink');
    drinks.forEach((drink, index) => {
        const randomRotate = Math.floor(Math.random() * 20) - 10;
        const randomScale = 0.8 + Math.random() * 0.6;
        
        drink.style.transform += ` rotate(${randomRotate}deg) scale(${randomScale})`;
        
        // Mouse parallax effect (optional)
        document.addEventListener('mousemove', (e) => {
            if (window.innerWidth > 768) {
                const mouseX = e.clientX / window.innerWidth;
                const mouseY = e.clientY / window.innerHeight;
                
                const moveX = (mouseX - 0.5) * 30;
                const moveY = (mouseY - 0.5) * 30;
                
                drink.style.transform = `translate(${moveX}px, ${moveY}px) rotate(${randomRotate}deg) scale(${randomScale})`;
            }
        });
    });

    // Simple welcome message
    console.log('☕ Hammer Coffee & Pastry menu loaded.');
});

// Handle drink visibility on resize
window.addEventListener('resize', function() {
    const drinks = document.querySelectorAll('.drink');
    if (window.innerWidth < 400) {
        drinks.forEach(drink => drink.style.display = 'none');
    } else {
        drinks.forEach(drink => drink.style.display = 'block');
    }
});