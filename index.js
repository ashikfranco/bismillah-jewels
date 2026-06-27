/* ==========================================================================
   Bismillah Jewels E-Commerce & Interactive Styling JS Engine
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // State Management
    // ----------------------------------------------------
    let cart = JSON.parse(localStorage.getItem('bismillah_cart')) || [];
    
    // Product data lookup mapping
    const productsData = {
        '1': { name: 'Bismillah Pearl Hand Chain', price: 189, image: 'assets/hand-chain.jpg' },
        '2': { name: 'Opal & Gold Ring Stack', price: 245, image: 'assets/ring-stack.jpg' },
        '3': { name: 'Minimalist Silver Palm Cuff', price: 135, image: 'assets/palm-cuff.jpg' },
        '4': { name: 'Dainty Diamond Bracelet', price: 159, image: 'assets/bracelet.jpg' }
    };

    // ----------------------------------------------------
    // DOM Elements Cache
    // ----------------------------------------------------
    // Mobile Nav
    const mobileNavToggle = document.getElementById('mobile-nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    // Gallery Filter
    const filterTabs = document.querySelectorAll('.filter-tab');
    const productCards = document.querySelectorAll('.product-card');
    
    // Cart Drawer Elements
    const cartToggleBtn = document.getElementById('cart-toggle-btn');
    const cartCloseBtn = document.getElementById('cart-close-btn');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartOverlay = document.getElementById('cart-drawer-overlay');
    const cartItemsList = document.getElementById('cart-items-list');
    const cartEmptyState = document.getElementById('cart-empty-state');
    const cartDrawerFooter = document.getElementById('cart-drawer-footer');
    const cartSubtotal = document.getElementById('cart-subtotal');
    const cartCountBadge = document.getElementById('cart-count');
    const startShoppingBtn = document.getElementById('cart-start-shopping');
    
    // Checkout Modal
    const checkoutBtn = document.getElementById('checkout-btn');
    const successModal = document.getElementById('success-modal');
    const successModalOverlay = document.getElementById('success-modal-overlay');
    const closeSuccessBtn = document.getElementById('close-success-btn');
    
    // Styling Sandbox Elements
    const toggleHandChain = document.getElementById('toggle-hand-chain');
    const toggleRingStack = document.getElementById('toggle-ring-stack');
    const togglePalmCuff = document.getElementById('toggle-palm-cuff');
    const toggleBracelet = document.getElementById('toggle-bracelet');
    
    const layerHandChain = document.getElementById('layer-hand-chain');
    const layerRingStack = document.getElementById('layer-ring-stack');
    const layerPalmCuff = document.getElementById('layer-palm-cuff');
    const layerBracelet = document.getElementById('layer-bracelet');
    
    const activeBadgeContainer = document.getElementById('active-badge-container');
    const addComboBtn = document.getElementById('add-combo-btn');
    const clearStackBtn = document.getElementById('clear-stack-btn');
    
    // Contact Form
    const contactForm = document.getElementById('contact-form');

    // ----------------------------------------------------
    // Mobile Menu Navigation
    // ----------------------------------------------------
    if (mobileNavToggle && navMenu) {
        mobileNavToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileNavToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars';
            }
        });

        // Close menu when clicking nav link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileNavToggle.querySelector('i').className = 'fa-solid fa-bars';
            });
        });
    }

    // ----------------------------------------------------
    // Intersection Observer for Product Scroll Load-in
    // ----------------------------------------------------
    const productObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100); // Stagger load
                productObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    productCards.forEach(card => {
        productObserver.observe(card);
    });

    // ----------------------------------------------------
    // Gallery Filter Tabs
    // ----------------------------------------------------
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            const filterValue = tab.getAttribute('data-filter');
            
            productCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                    // Retrigger micro transition
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(15px)';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // ----------------------------------------------------
    // Shopping Cart Drawer Engine
    // ----------------------------------------------------
    function openCart() {
        cartDrawer.classList.add('active');
        cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock background scroll
    }

    function closeCart() {
        cartDrawer.classList.remove('active');
        cartOverlay.classList.remove('active');
        document.body.style.overflow = 'auto'; // Unlock background scroll
    }

    cartToggleBtn.addEventListener('click', openCart);
    cartCloseBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);
    if (startShoppingBtn) {
        startShoppingBtn.addEventListener('click', (e) => {
            e.preventDefault();
            closeCart();
            document.querySelector('#collections').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Refresh Cart Badge & Totals
    function updateCartUI() {
        // Update badge count
        const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
        cartCountBadge.textContent = totalItems;
        
        // Hide/Show Empty state or items list
        if (cart.length === 0) {
            cartEmptyState.style.display = 'flex';
            cartItemsList.style.display = 'none';
            cartDrawerFooter.style.display = 'none';
        } else {
            cartEmptyState.style.display = 'none';
            cartItemsList.style.display = 'flex';
            cartDrawerFooter.style.display = 'block';
            
            // Re-render items
            cartItemsList.innerHTML = '';
            let subtotal = 0;
            
            cart.forEach(item => {
                const itemTotal = item.price * item.qty;
                subtotal += itemTotal;
                
                const itemHTML = `
                    <div class="cart-item" data-id="${item.id}">
                        <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                        <div class="cart-item-details">
                            <h4 class="cart-item-name">${item.name}</h4>
                            <span class="cart-item-price">$${item.price.toFixed(2)}</span>
                            <div class="cart-item-qty">
                                <button class="qty-btn qty-minus" data-id="${item.id}">-</button>
                                <span class="qty-val">${item.qty}</span>
                                <button class="qty-btn qty-plus" data-id="${item.id}">+</button>
                            </div>
                        </div>
                        <button class="cart-item-remove" data-id="${item.id}" aria-label="Remove item">
                            <i class="fa-solid fa-trash-can"></i>
                        </button>
                    </div>
                `;
                cartItemsList.insertAdjacentHTML('beforeend', itemHTML);
            });
            
            cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
        }
        
        // Save state
        localStorage.setItem('bismillah_cart', JSON.stringify(cart));
    }

    // Cart actions (delegated event listener)
    cartDrawer.addEventListener('click', (e) => {
        const target = e.target;
        
        // Remove Item
        if (target.closest('.cart-item-remove')) {
            const btn = target.closest('.cart-item-remove');
            const id = btn.getAttribute('data-id');
            cart = cart.filter(item => item.id !== id);
            updateCartUI();
        }
        
        // Increase Qty
        if (target.classList.contains('qty-plus')) {
            const id = target.getAttribute('data-id');
            const item = cart.find(item => item.id === id);
            if (item) {
                item.qty += 1;
                updateCartUI();
            }
        }
        
        // Decrease Qty
        if (target.classList.contains('qty-minus')) {
            const id = target.getAttribute('data-id');
            const item = cart.find(item => item.id === id);
            if (item) {
                item.qty -= 1;
                if (item.qty <= 0) {
                    cart = cart.filter(item => item.id !== id);
                }
                updateCartUI();
            }
        }
    });

    // Add to Cart from Product Cards
    document.querySelectorAll('.quick-add-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            const name = btn.getAttribute('data-name');
            const price = parseFloat(btn.getAttribute('data-price'));
            const image = btn.getAttribute('data-image');
            
            addToCart(id, name, price, image);
            openCart();
        });
    });

    function addToCart(id, name, price, image) {
        const existingItem = cart.find(item => item.id === id);
        if (existingItem) {
            existingItem.qty += 1;
        } else {
            cart.push({ id, name, price, image, qty: 1 });
        }
        updateCartUI();
    }

    // ----------------------------------------------------
    // Checkout Success Modal Handler
    // ----------------------------------------------------
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            closeCart();
            // Show premium success modal
            setTimeout(() => {
                successModal.classList.add('active');
                successModalOverlay.classList.add('active');
                
                // Clear cart completely
                cart = [];
                updateCartUI();
            }, 300);
        });
    }

    function closeSuccessModal() {
        successModal.classList.remove('active');
        successModalOverlay.classList.remove('active');
    }

    if (closeSuccessBtn) closeSuccessBtn.addEventListener('click', closeSuccessModal);
    if (successModalOverlay) successModalOverlay.addEventListener('click', closeSuccessModal);

    // ----------------------------------------------------
    // Interactive Styling Sandbox Engine
    // ----------------------------------------------------
    function syncSandboxUI() {
        // Toggle Hand Chain
        if (toggleHandChain.checked) {
            layerHandChain.classList.add('active');
        } else {
            layerHandChain.classList.remove('active');
        }

        // Toggle Ring Stack
        if (toggleRingStack.checked) {
            layerRingStack.classList.add('active');
        } else {
            layerRingStack.classList.remove('active');
        }

        // Toggle Palm Cuff
        if (togglePalmCuff.checked) {
            layerPalmCuff.classList.add('active');
        } else {
            layerPalmCuff.classList.remove('active');
        }

        // Toggle Bracelet
        if (toggleBracelet.checked) {
            layerBracelet.classList.add('active');
        } else {
            layerBracelet.classList.remove('active');
        }

        renderSandboxBadges();
    }

    function renderSandboxBadges() {
        activeBadgeContainer.innerHTML = '';
        
        const toggles = [
            { checkbox: toggleHandChain, name: 'Hand Chain' },
            { checkbox: toggleRingStack, name: 'Ring Stack' },
            { checkbox: togglePalmCuff, name: 'Palm Cuff' },
            { checkbox: toggleBracelet, name: 'Bracelet' }
        ];

        let activeCount = 0;
        toggles.forEach(t => {
            if (t.checkbox.checked) {
                activeCount++;
                const badge = document.createElement('span');
                badge.className = 'sandbox-badge';
                badge.innerHTML = `<i class="fa-solid fa-gem"></i> ${t.name}`;
                activeBadgeContainer.appendChild(badge);
            }
        });

        // Add a "no selection" tip if none are selected
        if (activeCount === 0) {
            const tip = document.createElement('span');
            tip.className = 'sandbox-badge';
            tip.style.borderColor = 'rgba(255,255,255,0.05)';
            tip.style.color = 'var(--text-muted)';
            tip.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i> Select layers to style';
            activeBadgeContainer.appendChild(tip);
        }
    }

    // Attach Toggle Listeners
    [toggleHandChain, toggleRingStack, togglePalmCuff, toggleBracelet].forEach(item => {
        if (item) {
            item.addEventListener('change', syncSandboxUI);
        }
    });

    // Reset Sandbox Styling
    if (clearStackBtn) {
        clearStackBtn.addEventListener('click', () => {
            toggleHandChain.checked = false;
            toggleRingStack.checked = false;
            togglePalmCuff.checked = false;
            toggleBracelet.checked = false;
            syncSandboxUI();
        });
    }

    // Add Stack Combo to Cart
    if (addComboBtn) {
        addComboBtn.addEventListener('click', () => {
            const selectedItems = [];
            
            if (toggleHandChain.checked) selectedItems.push('1');
            if (toggleRingStack.checked) selectedItems.push('2');
            if (togglePalmCuff.checked) selectedItems.push('3');
            if (toggleBracelet.checked) selectedItems.push('4');
            
            if (selectedItems.length === 0) {
                alert('Please select at least one jewelry piece to stack in the Sandbox first.');
                return;
            }
            
            // Add each selected product to the cart
            selectedItems.forEach(id => {
                const prod = productsData[id];
                if (prod) {
                    addToCart(id, prod.name, prod.price, prod.image);
                }
            });
            
            openCart();
        });
    }

    // ----------------------------------------------------
    // Contact Form Handler
    // ----------------------------------------------------
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending Message...';
            
            // Simulate API Request
            setTimeout(() => {
                // Render positive feedback state
                contactForm.reset();
                submitBtn.textContent = 'Message Sent Successfully!';
                submitBtn.style.backgroundColor = '#2e7d32'; // positive green
                submitBtn.style.color = '#ffffff';
                submitBtn.style.borderColor = '#2e7d32';
                
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalText;
                    submitBtn.style.backgroundColor = '';
                    submitBtn.style.color = '';
                    submitBtn.style.borderColor = '';
                }, 3500);
            }, 1200);
        });
    }

    // Initialize UI Elements State
    syncSandboxUI();
    updateCartUI();
});
