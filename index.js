/* ==========================================================================
   Bismillah Jewels E-Commerce & Interactive Styling JS Engine
   With Client-Side Inventory Management Admin Panel
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // State Management (Products & Cart)
    // ----------------------------------------------------
    const defaultProducts = [
        { id: '1', name: 'Bismillah Pearl Hand Chain', price: 189, desc: '14k gold chain extending to middle finger, accented with delicate freshwater pearls.', category: 'hand-chain', image: 'assets/hand-chain.jpg' },
        { id: '2', name: 'Opal & Gold Ring Stack', price: 245, desc: 'Set of three minimal gold bands accented with brilliant Australian opals.', category: 'ring', image: 'assets/ring-stack.jpg' },
        { id: '3', name: 'Minimalist Silver Palm Cuff', price: 135, desc: 'Sleek sterling silver cuff wrapping around the palm, engineered for comfort.', category: 'cuff-bracelet', image: 'assets/palm-cuff.jpg' },
        { id: '4', name: 'Dainty Diamond Bracelet', price: 159, desc: 'Delicate gold chain featuring three brilliant cut ethical diamond accents.', category: 'cuff-bracelet', image: 'assets/bracelet.jpg' }
    ];

    let products = JSON.parse(localStorage.getItem('bismillah_products')) || defaultProducts;
    let cart = JSON.parse(localStorage.getItem('bismillah_cart')) || [];
    let isAdmin = sessionStorage.getItem('bismillah_admin') === 'true';

    // ----------------------------------------------------
    // DOM Elements Cache
    // ----------------------------------------------------
    // Navigation & Mobile Nav
    const mobileNavToggle = document.getElementById('mobile-nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    // Gallery Elements
    const filterTabs = document.querySelectorAll('.filter-tab');
    const productsGrid = document.getElementById('products-grid');
    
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
    
    // Checkout Success Modal
    const checkoutBtn = document.getElementById('checkout-btn');
    const successModal = document.getElementById('success-modal');
    const successModalOverlay = document.getElementById('success-modal-overlay');
    const closeSuccessBtn = document.getElementById('close-success-btn');
    
    // Styling Sandbox Core Elements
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

    // Admin UI Elements
    const adminPortalLink = document.getElementById('admin-portal-link');
    const adminLoginTrigger = document.getElementById('admin-login-trigger');
    const adminLoginOverlay = document.getElementById('admin-login-overlay');
    const adminLoginModal = document.getElementById('admin-login-modal');
    const adminLoginClose = document.getElementById('admin-login-close');
    const adminLoginForm = document.getElementById('admin-login-form');
    const adminPasscodeInput = document.getElementById('admin-passcode');
    const loginErrorMsg = document.getElementById('login-error-msg');

    const adminTopBanner = document.getElementById('admin-top-banner');
    const adminBannerDashboardBtn = document.getElementById('admin-banner-dashboard-btn');
    const adminBannerLogoutBtn = document.getElementById('admin-banner-logout-btn');

    const adminDashboardOverlay = document.getElementById('admin-dashboard-overlay');
    const adminDashboardModal = document.getElementById('admin-dashboard-modal');
    const adminDashboardClose = document.getElementById('admin-dashboard-close');
    const adminProductsList = document.getElementById('admin-products-list');
    const adminAddProductBtn = document.getElementById('admin-add-product-btn');

    const adminEditPanel = document.getElementById('admin-edit-panel');
    const adminPanelTitle = document.getElementById('admin-panel-title');
    const adminCancelEditBtn = document.getElementById('admin-cancel-edit-btn');
    const adminProductForm = document.getElementById('admin-product-form');
    const editProductId = document.getElementById('edit-product-id');
    const prodName = document.getElementById('prod-name');
    const prodPrice = document.getElementById('prod-price');
    const prodCategory = document.getElementById('prod-category');
    const prodImage = document.getElementById('prod-image');
    const prodDesc = document.getElementById('prod-desc');

    // ----------------------------------------------------
    // Dynamic Render Engine
    // ----------------------------------------------------
    
    // Render the Main Product Grid
    function renderProductGrid() {
        if (!productsGrid) return;
        productsGrid.innerHTML = '';
        
        products.forEach(item => {
            const cardHTML = `
                <div class="product-card" data-category="${item.category}" style="opacity: 0; transform: translateY(20px);">
                    <div class="product-image-container">
                        <img src="${item.image}" alt="${item.name}" class="product-image">
                        <button class="quick-add-btn" data-id="${item.id}">
                            <i class="fa-solid fa-plus"></i> Add to Bag
                        </button>
                        <div class="admin-card-actions">
                            <button class="admin-card-btn edit-product-trigger" data-id="${item.id}" title="Edit Product">
                                <i class="fa-solid fa-pen"></i>
                            </button>
                            <button class="admin-card-btn delete delete-product-trigger" data-id="${item.id}" title="Delete Product">
                                <i class="fa-solid fa-trash"></i>
                            </button>
                        </div>
                    </div>
                    <div class="product-info">
                        <h3 class="product-name">${item.name}</h3>
                        <p class="product-desc">${item.desc}</p>
                        <span class="product-price">$${parseFloat(item.price).toFixed(2)}</span>
                    </div>
                </div>
            `;
            productsGrid.insertAdjacentHTML('beforeend', cardHTML);
        });

        // Reconnect Intersection Observer for fade-in animations
        const productObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 80);
                    productObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.05 });

        document.querySelectorAll('.product-card').forEach(card => {
            productObserver.observe(card);
        });

        // Rebind click listeners on add to bag triggers
        document.querySelectorAll('.quick-add-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-id');
                const product = products.find(p => p.id === id);
                if (product) {
                    addToCart(product.id, product.name, product.price, product.image);
                    openCart();
                }
            });
        });

        // Rebind click listeners on Admin direct action triggers
        document.querySelectorAll('.edit-product-trigger').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = btn.getAttribute('data-id');
                openEditProductForm(id);
            });
        });

        document.querySelectorAll('.delete-product-trigger').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = btn.getAttribute('data-id');
                if (confirm('Are you sure you want to delete this product?')) {
                    deleteProduct(id);
                }
            });
        });
    }

    // Sync Sizing Sandbox Controls
    function renderSandboxControls() {
        const p1 = products.find(p => p.id === '1');
        const p2 = products.find(p => p.id === '2');
        const p3 = products.find(p => p.id === '3');
        const p4 = products.find(p => p.id === '4');

        updateSandboxControlItem(toggleHandChain, p1);
        updateSandboxControlItem(toggleRingStack, p2);
        updateSandboxControlItem(togglePalmCuff, p3);
        updateSandboxControlItem(toggleBracelet, p4);

        syncSandboxUI();
    }

    function updateSandboxControlItem(toggleElement, product) {
        if (!toggleElement) return;
        const controlItem = toggleElement.closest('.control-item');
        if (!controlItem) return;

        if (product) {
            controlItem.style.display = 'flex';
            const labelTitle = controlItem.querySelector('.control-label h4');
            const labelPrice = controlItem.querySelector('.control-label p');
            if (labelTitle) labelTitle.textContent = product.name;
            if (labelPrice) labelPrice.textContent = `$${parseFloat(product.price).toFixed(2)}`;
        } else {
            // Hide control switch if product is deleted
            controlItem.style.display = 'none';
            toggleElement.checked = false;
        }
    }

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

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileNavToggle.querySelector('i').className = 'fa-solid fa-bars';
            });
        });
    }

    // ----------------------------------------------------
    // Gallery Filter Tabs
    // ----------------------------------------------------
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            const filterValue = tab.getAttribute('data-filter');
            const cards = document.querySelectorAll('.product-card');
            
            cards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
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
        document.body.style.overflow = 'hidden';
    }

    function closeCart() {
        cartDrawer.classList.remove('active');
        cartOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    if (cartToggleBtn) cartToggleBtn.addEventListener('click', openCart);
    if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
    if (startShoppingBtn) {
        startShoppingBtn.addEventListener('click', (e) => {
            e.preventDefault();
            closeCart();
            document.querySelector('#collections').scrollIntoView({ behavior: 'smooth' });
        });
    }

    function updateCartUI() {
        const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
        if (cartCountBadge) cartCountBadge.textContent = totalItems;
        
        if (cart.length === 0) {
            if (cartEmptyState) cartEmptyState.style.display = 'flex';
            if (cartItemsList) cartItemsList.style.display = 'none';
            if (cartDrawerFooter) cartDrawerFooter.style.display = 'none';
        } else {
            if (cartEmptyState) cartEmptyState.style.display = 'none';
            if (cartItemsList) cartItemsList.style.display = 'flex';
            if (cartDrawerFooter) cartDrawerFooter.style.display = 'block';
            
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
                            <span class="cart-item-price">$${parseFloat(item.price).toFixed(2)}</span>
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
            
            if (cartSubtotal) cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
        }
        
        localStorage.setItem('bismillah_cart', JSON.stringify(cart));
    }

    if (cartDrawer) {
        cartDrawer.addEventListener('click', (e) => {
            const target = e.target;
            
            if (target.closest('.cart-item-remove')) {
                const btn = target.closest('.cart-item-remove');
                const id = btn.getAttribute('data-id');
                cart = cart.filter(item => item.id !== id);
                updateCartUI();
            }
            
            if (target.classList.contains('qty-plus')) {
                const id = target.getAttribute('data-id');
                const item = cart.find(item => item.id === id);
                if (item) {
                    item.qty += 1;
                    updateCartUI();
                }
            }
            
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
    }

    function addToCart(id, name, price, image) {
        const existingItem = cart.find(item => item.id === id);
        if (existingItem) {
            existingItem.qty += 1;
        } else {
            cart.push({ id, name, price: parseFloat(price), image, qty: 1 });
        }
        updateCartUI();
    }

    // Checkout Handling
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            closeCart();
            setTimeout(() => {
                if (successModal) successModal.classList.add('active');
                if (successModalOverlay) successModalOverlay.classList.add('active');
                cart = [];
                updateCartUI();
            }, 300);
        });
    }

    function closeSuccessModal() {
        if (successModal) successModal.classList.remove('active');
        if (successModalOverlay) successModalOverlay.classList.remove('active');
    }

    if (closeSuccessBtn) closeSuccessBtn.addEventListener('click', closeSuccessModal);
    if (successModalOverlay) successModalOverlay.addEventListener('click', closeSuccessModal);

    // ----------------------------------------------------
    // Interactive Styling Sandbox Engine
    // ----------------------------------------------------
    function syncSandboxUI() {
        if (toggleHandChain && layerHandChain) {
            if (toggleHandChain.checked && products.some(p => p.id === '1')) {
                layerHandChain.classList.add('active');
            } else {
                layerHandChain.classList.remove('active');
            }
        }

        if (toggleRingStack && layerRingStack) {
            if (toggleRingStack.checked && products.some(p => p.id === '2')) {
                layerRingStack.classList.add('active');
            } else {
                layerRingStack.classList.remove('active');
            }
        }

        if (togglePalmCuff && layerPalmCuff) {
            if (togglePalmCuff.checked && products.some(p => p.id === '3')) {
                layerPalmCuff.classList.add('active');
            } else {
                layerPalmCuff.classList.remove('active');
            }
        }

        if (toggleBracelet && layerBracelet) {
            if (toggleBracelet.checked && products.some(p => p.id === '4')) {
                layerBracelet.classList.add('active');
            } else {
                layerBracelet.classList.remove('active');
            }
        }

        renderSandboxBadges();
    }

    function renderSandboxBadges() {
        if (!activeBadgeContainer) return;
        activeBadgeContainer.innerHTML = '';
        
        const config = [
            { toggle: toggleHandChain, id: '1', defaultName: 'Hand Chain' },
            { toggle: toggleRingStack, id: '2', defaultName: 'Ring Stack' },
            { toggle: togglePalmCuff, id: '3', defaultName: 'Palm Cuff' },
            { toggle: toggleBracelet, id: '4', defaultName: 'Bracelet' }
        ];

        let activeCount = 0;
        config.forEach(c => {
            if (c.toggle && c.toggle.checked) {
                const product = products.find(p => p.id === c.id);
                if (product) {
                    activeCount++;
                    const badge = document.createElement('span');
                    badge.className = 'sandbox-badge';
                    badge.innerHTML = `<i class="fa-solid fa-gem"></i> ${product.name}`;
                    activeBadgeContainer.appendChild(badge);
                }
            }
        });

        if (activeCount === 0) {
            const tip = document.createElement('span');
            tip.className = 'sandbox-badge';
            tip.style.borderColor = 'rgba(255,255,255,0.05)';
            tip.style.color = 'var(--text-muted)';
            tip.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i> Select layers to style';
            activeBadgeContainer.appendChild(tip);
        }
    }

    [toggleHandChain, toggleRingStack, togglePalmCuff, toggleBracelet].forEach(item => {
        if (item) {
            item.addEventListener('change', syncSandboxUI);
        }
    });

    if (clearStackBtn) {
        clearStackBtn.addEventListener('click', () => {
            if (toggleHandChain) toggleHandChain.checked = false;
            if (toggleRingStack) toggleRingStack.checked = false;
            if (togglePalmCuff) togglePalmCuff.checked = false;
            if (toggleBracelet) toggleBracelet.checked = false;
            syncSandboxUI();
        });
    }

    if (addComboBtn) {
        addComboBtn.addEventListener('click', () => {
            const selectedIds = [];
            if (toggleHandChain && toggleHandChain.checked && products.some(p => p.id === '1')) selectedIds.push('1');
            if (toggleRingStack && toggleRingStack.checked && products.some(p => p.id === '2')) selectedIds.push('2');
            if (togglePalmCuff && togglePalmCuff.checked && products.some(p => p.id === '3')) selectedIds.push('3');
            if (toggleBracelet && toggleBracelet.checked && products.some(p => p.id === '4')) selectedIds.push('4');
            
            if (selectedIds.length === 0) {
                alert('Please select at least one jewelry piece to stack in the Sandbox first.');
                return;
            }
            
            selectedIds.forEach(id => {
                const prod = products.find(p => p.id === id);
                if (prod) {
                    addToCart(prod.id, prod.name, prod.price, prod.image);
                }
            });
            openCart();
        });
    }

    // ----------------------------------------------------
    // Admin Module Authentication & Panel Controls
    // ----------------------------------------------------
    
    function toggleAdminMode(enable) {
        isAdmin = enable;
        sessionStorage.setItem('bismillah_admin', enable ? 'true' : 'false');
        
        if (enable) {
            document.body.classList.add('admin-mode');
            if (adminTopBanner) adminTopBanner.style.display = 'flex';
        } else {
            document.body.classList.remove('admin-mode');
            if (adminTopBanner) adminTopBanner.style.display = 'none';
        }
    }

    // Modal Control wrappers
    function openAdminLogin() {
        if (adminLoginOverlay) adminLoginOverlay.classList.add('active');
        if (adminLoginModal) adminLoginModal.classList.add('active');
        if (adminPasscodeInput) {
            adminPasscodeInput.value = '';
            adminPasscodeInput.focus();
        }
        if (loginErrorMsg) loginErrorMsg.style.display = 'none';
    }

    function closeAdminLogin() {
        if (adminLoginOverlay) adminLoginOverlay.classList.remove('active');
        if (adminLoginModal) adminLoginModal.classList.remove('active');
    }

    function openAdminDashboard() {
        closeAdminLogin();
        renderAdminProductsList();
        if (adminDashboardOverlay) adminDashboardOverlay.classList.add('active');
        if (adminDashboardModal) adminDashboardModal.classList.add('active');
        if (adminEditPanel) adminEditPanel.style.display = 'none';
    }

    function closeAdminDashboard() {
        if (adminDashboardOverlay) adminDashboardOverlay.classList.remove('active');
        if (adminDashboardModal) adminDashboardModal.classList.remove('active');
    }

    // Triggers
    if (adminPortalLink) {
        adminPortalLink.addEventListener('click', (e) => {
            e.preventDefault();
            if (isAdmin) openAdminDashboard();
            else openAdminLogin();
        });
    }

    if (adminLoginTrigger) {
        adminLoginTrigger.addEventListener('click', (e) => {
            e.preventDefault();
            if (isAdmin) openAdminDashboard();
            else openAdminLogin();
        });
    }

    if (adminLoginClose) adminLoginClose.addEventListener('click', closeAdminLogin);
    if (adminLoginOverlay) adminLoginOverlay.addEventListener('click', closeAdminLogin);
    if (adminDashboardClose) adminDashboardClose.addEventListener('click', closeAdminDashboard);
    if (adminDashboardOverlay) adminDashboardOverlay.addEventListener('click', closeAdminDashboard);

    // Passcode Login Verification
    if (adminLoginForm) {
        adminLoginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const passcode = adminPasscodeInput.value.trim();
            
            if (passcode === 'Bismillah123') {
                toggleAdminMode(true);
                closeAdminLogin();
                openAdminDashboard();
            } else {
                if (loginErrorMsg) loginErrorMsg.style.display = 'block';
                adminPasscodeInput.select();
            }
        });
    }

    // Logout actions
    if (adminBannerLogoutBtn) {
        adminBannerLogoutBtn.addEventListener('click', () => {
            toggleAdminMode(false);
            closeAdminDashboard();
        });
    }

    if (adminBannerDashboardBtn) {
        adminBannerDashboardBtn.addEventListener('click', openAdminDashboard);
    }

    // ----------------------------------------------------
    // Admin CRUD Operations
    // ----------------------------------------------------
    
    // Render Products Table in Admin Panel
    function renderAdminProductsList() {
        if (!adminProductsList) return;
        adminProductsList.innerHTML = '';

        products.forEach(item => {
            const rowHTML = `
                <tr>
                    <td><img src="${item.image}" alt="${item.name}" class="admin-table-img"></td>
                    <td><strong style="color: #fff;">${item.name}</strong></td>
                    <td style="text-transform: capitalize;">${item.category.replace('-', ' ')}</td>
                    <td style="color: var(--accent-gold); font-weight: 500;">$${parseFloat(item.price).toFixed(2)}</td>
                    <td style="max-width: 250px; text-overflow: ellipsis; overflow: hidden; white-space: nowrap; color: var(--text-secondary);">${item.desc}</td>
                    <td>
                        <div class="admin-actions-cell">
                            <button class="edit-btn" data-id="${item.id}">Edit</button>
                            <button class="delete-btn" data-id="${item.id}">Delete</button>
                        </div>
                    </td>
                </tr>
            `;
            adminProductsList.insertAdjacentHTML('beforeend', rowHTML);
        });

        // Bind table action clicks
        adminProductsList.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-id');
                openEditProductForm(id);
            });
        });

        adminProductsList.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-id');
                if (confirm('Are you sure you want to delete this product?')) {
                    deleteProduct(id);
                }
            });
        });
    }

    // Edit Panel open
    function openEditProductForm(id = '') {
        if (!adminEditPanel) return;
        
        // Ensure Dashboard Modal is Open
        if (adminDashboardModal && !adminDashboardModal.classList.contains('active')) {
            openAdminDashboard();
        }

        adminEditPanel.style.display = 'block';

        if (id) {
            // Edit Mode
            const product = products.find(p => p.id === id);
            if (product) {
                if (adminPanelTitle) adminPanelTitle.textContent = `Edit Product: ${product.name}`;
                if (editProductId) editProductId.value = product.id;
                if (prodName) prodName.value = product.name;
                if (prodPrice) prodPrice.value = product.price;
                if (prodCategory) prodCategory.value = product.category;
                if (prodImage) prodImage.value = product.image;
                if (prodDesc) prodDesc.value = product.desc;
            }
        } else {
            // Add Mode
            if (adminPanelTitle) adminPanelTitle.textContent = 'Add New Product';
            if (adminProductForm) adminProductForm.reset();
            if (editProductId) editProductId.value = '';
        }
        
        adminEditPanel.scrollIntoView({ behavior: 'smooth' });
    }

    // Cancel edit panels
    if (adminCancelEditBtn) {
        adminCancelEditBtn.addEventListener('click', () => {
            if (adminEditPanel) adminEditPanel.style.display = 'none';
        });
    }

    if (adminAddProductBtn) {
        adminAddProductBtn.addEventListener('click', () => {
            openEditProductForm('');
        });
    }

    // Submit Add/Edit Product Form
    if (adminProductForm) {
        adminProductForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const id = editProductId.value;
            const name = prodName.value.trim();
            const price = parseFloat(prodPrice.value);
            const category = prodCategory.value;
            const image = prodImage.value;
            const desc = prodDesc.value.trim();

            if (id) {
                // UPDATE
                const index = products.findIndex(p => p.id === id);
                if (index !== -1) {
                    products[index] = { id, name, price, desc, category, image };
                }
            } else {
                // CREATE
                const newId = String(Date.now());
                products.push({ id: newId, name, price, desc, category, image });
            }

            // Save and Sync
            localStorage.setItem('bismillah_products', JSON.stringify(products));
            renderProductGrid();
            renderSandboxControls();
            renderAdminProductsList();

            // Hide Panel
            adminEditPanel.style.display = 'none';
            alert('Product inventory updated successfully.');
        });
    }

    // Delete Product Action
    function deleteProduct(id) {
        // Remove from inventory
        products = products.filter(p => p.id !== id);
        localStorage.setItem('bismillah_products', JSON.stringify(products));

        // Remove from cart if present
        cart = cart.filter(item => item.id !== id);
        updateCartUI();

        // Refresh layouts
        renderProductGrid();
        renderSandboxControls();
        renderAdminProductsList();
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
            
            setTimeout(() => {
                contactForm.reset();
                submitBtn.textContent = 'Message Sent Successfully!';
                submitBtn.style.backgroundColor = '#2e7d32';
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

    // ----------------------------------------------------
    // Page Initializations
    // ----------------------------------------------------
    toggleAdminMode(isAdmin);
    renderProductGrid();
    renderSandboxControls();
    updateCartUI();
});
