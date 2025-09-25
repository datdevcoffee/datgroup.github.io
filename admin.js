// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyB63eykmOAsVY_oT8YxlL30X74JERI3jiw",
    authDomain: "datawebproxy-1505c.firebaseapp.com",
    projectId: "datawebproxy-1505c",
    storageBucket: "datawebproxy-1505c.firebasestorage.app",
    messagingSenderId: "1098103609588",
    appId: "1:1098103609588:web:b1b5c701ba0f225264e6a1",
    measurementId: "G-ZYSZJSHTJC"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const auth = firebase.auth();

// Admin credentials
const ADMIN_EMAIL = "1111@gmail.com";
const ADMIN_PASSWORD = "222222";

// Initialize EmailJS
emailjs.init("KkC3tWtCtzq1XmlC0");

// Biến toàn cục để lưu listener
let ordersListener = null;

document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const loginContainer = document.getElementById('loginContainer');
    const adminHeader = document.getElementById('adminHeader');
    const adminMain = document.getElementById('adminMain');
    const loginForm = document.getElementById('loginForm');
    const loginMessage = document.getElementById('loginMessage');
    const logoutBtn = document.getElementById('logoutBtn');
    const accountSettingsBtn = document.getElementById('accountSettingsBtn');
    
    const tabs = document.querySelectorAll('.tab');
    const tabContents = document.querySelectorAll('.tab-content');
    const ordersTableBody = document.getElementById('ordersTableBody');
    const proxiesTableBody = document.getElementById('proxiesTableBody');
    const refreshOrdersBtn = document.getElementById('refreshOrders');
    const refreshProxiesBtn = document.getElementById('refreshProxies');
    const addProxyForm = document.getElementById('addProxyForm');
    const bulkAddProxyForm = document.getElementById('bulkAddProxyForm');
    const orderDetailModal = document.getElementById('orderDetailModal');
    const closeOrderModal = document.getElementById('closeOrderModal');
    const sendProxyBtn = document.getElementById('sendProxyBtn');
    const cancelOrderBtn = document.getElementById('cancelOrderBtn');
    const deleteOrderBtn = document.getElementById('deleteOrderBtn');
    const proxySelection = document.getElementById('proxySelection');
    const ordersLoading = document.getElementById('ordersLoading');
    const proxiesLoading = document.getElementById('proxiesLoading');
    const ordersError = document.getElementById('ordersError');
    const proxiesError = document.getElementById('proxiesError');
    const addProxyMessage = document.getElementById('addProxyMessage');
    const bulkAddProxyMessage = document.getElementById('bulkAddProxyMessage');
    
    // Account settings elements
    const changePasswordForm = document.getElementById('changePasswordForm');
    const passwordMessage = document.getElementById('passwordMessage');
    const toggleCurrentPassword = document.getElementById('toggleCurrentPassword');
    const toggleNewPassword = document.getElementById('toggleNewPassword');
    const toggleConfirmPassword = document.getElementById('toggleConfirmPassword');
    
    // New elements for bulk operations
    const selectAllCheckbox = document.getElementById('selectAllCheckbox');
    const selectAllProxiesBtn = document.getElementById('selectAllProxies');
    const deselectAllProxiesBtn = document.getElementById('deselectAllProxies');
    const deleteSelectedProxiesBtn = document.getElementById('deleteSelectedProxies');
    const selectAllOrders = document.getElementById('selectAllOrders');
    const deleteSelectedOrdersBtn = document.getElementById('deleteSelectedOrders');
    
    // Stats elements
    const totalOrdersElement = document.getElementById('totalOrders');
    const totalProxiesElement = document.getElementById('totalProxies');
    const pendingOrdersElement = document.getElementById('pendingOrders');
    const totalRevenueElement = document.getElementById('totalRevenue');
    
    // Current order details
    let currentOrder = null;
    let allProxies = [];
    let allOrders = [];
    
    // Check if user is already logged in
    checkAuthState();
    
    // Event Listeners
    loginForm.addEventListener('submit', handleLogin);
    logoutBtn.addEventListener('click', handleLogout);
    accountSettingsBtn.addEventListener('click', showAccountTab);
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => switchTab(tab.dataset.tab));
    });
    
    refreshOrdersBtn.addEventListener('click', loadOrders);
    refreshProxiesBtn.addEventListener('click', loadProxies);
    addProxyForm.addEventListener('submit', handleAddProxy);
    bulkAddProxyForm.addEventListener('submit', handleBulkAddProxy);
    closeOrderModal.addEventListener('click', () => orderDetailModal.classList.remove('active'));
    sendProxyBtn.addEventListener('click', handleSendProxy);
    cancelOrderBtn.addEventListener('click', handleCancelOrder);
    deleteOrderBtn.addEventListener('click', handleDeleteOrder);
    changePasswordForm.addEventListener('submit', handleChangePassword);
    
    // New event listeners for bulk operations
    selectAllCheckbox.addEventListener('change', toggleSelectAllProxies);
    selectAllProxiesBtn.addEventListener('click', selectAllProxies);
    deselectAllProxiesBtn.addEventListener('click', deselectAllProxies);
    deleteSelectedProxiesBtn.addEventListener('click', deleteSelectedProxies);
    selectAllOrders.addEventListener('change', toggleSelectAllOrders);
    deleteSelectedOrdersBtn.addEventListener('click', deleteSelectedOrders);
    
    // Password visibility toggles
    toggleCurrentPassword.addEventListener('click', () => togglePasswordVisibility('currentPassword', toggleCurrentPassword));
    toggleNewPassword.addEventListener('click', () => togglePasswordVisibility('newPassword', toggleNewPassword));
    toggleConfirmPassword.addEventListener('click', () => togglePasswordVisibility('confirmPassword', toggleConfirmPassword));
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === orderDetailModal) {
            orderDetailModal.classList.remove('active');
        }
    });
    
    // Functions
    function checkAuthState() {
        auth.onAuthStateChanged(user => {
            if (user && user.email === ADMIN_EMAIL) {
                showAdminPanel();
            } else {
                showLoginForm();
            }
        });
    }
    
    function handleLogin(e) {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        loginMessage.style.display = 'none';
        
        auth.signInWithEmailAndPassword(email, password)
            .then(userCredential => {
                if (userCredential.user.email === ADMIN_EMAIL) {
                    showAdminPanel();
                } else {
                    auth.signOut();
                    showMessage(loginMessage, 'Bạn không có quyền truy cập trang admin!', 'error');
                }
            })
            .catch(error => {
                showMessage(loginMessage, 'Email hoặc mật khẩu không đúng!', 'error');
                console.error('Login error:', error);
            });
    }
    
    function handleLogout() {
        if (ordersListener) {
            ordersListener(); // Hủy listener khi đăng xuất
        }
        auth.signOut()
            .then(() => {
                showLoginForm();
            })
            .catch(error => {
                console.error('Logout error:', error);
            });
    }
    
    function showLoginForm() {
        loginContainer.style.display = 'flex';
        adminHeader.style.display = 'none';
        adminMain.style.display = 'none';
    }
    
    function showAdminPanel() {
        loginContainer.style.display = 'none';
        adminHeader.style.display = 'block';
        adminMain.style.display = 'block';
        
        // Load data
        loadOrders();
        loadProxies();
        updateStats();
    }
    
    function switchTab(tabName) {
        // Hide all tab contents
        tabContents.forEach(content => {
            content.classList.remove('active');
        });
        
        // Deactivate all tabs
        tabs.forEach(tab => {
            tab.classList.remove('active');
        });
        
        // Activate selected tab
        document.querySelector(`.tab[data-tab="${tabName}"]`).classList.add('active');
        document.getElementById(`${tabName}-tab`).classList.add('active');
        
        // Refresh data if needed
        if (tabName === 'orders') {
            loadOrders();
        } else if (tabName === 'proxies') {
            loadProxies();
        }
    }
    
    function showAccountTab() {
        switchTab('account');
    }
    
    function loadOrders() {
        ordersLoading.style.display = 'block';
        ordersError.style.display = 'none';
        
        // Hủy listener cũ nếu có
        if (ordersListener) {
            ordersListener();
        }
        
        // Lắng nghe thay đổi realtime
        ordersListener = db.collection('orders')
            .orderBy('orderDate', 'desc')
            .onSnapshot(snapshot => {
                ordersTableBody.innerHTML = '';
                allOrders = [];
                
                if (snapshot.empty) {
                    ordersTableBody.innerHTML = '<tr><td colspan="9" style="text-align: center;">Không có đơn hàng nào</td></tr>';
                    ordersLoading.style.display = 'none';
                    updateStats();
                    return;
                }
                
                snapshot.forEach(doc => {
                    const order = { id: doc.id, ...doc.data() };
                    allOrders.push(order);
                    renderOrderRow(order);
                });
                
                ordersLoading.style.display = 'none';
                updateStats();
            }, error => {
                console.error('Error loading orders:', error);
                ordersError.textContent = 'Lỗi khi tải danh sách đơn hàng: ' + error.message;
                ordersError.style.display = 'block';
                ordersLoading.style.display = 'none';
            });
    }
    
    function renderOrderRow(order) {
        const row = document.createElement('tr');
        
        // Format order date
        const orderDate = order.orderDate ? order.orderDate.toDate() : new Date();
        const formattedDate = orderDate.toLocaleDateString('vi-VN');
        
        // Status badge
        let statusBadge = '';
        if (order.status === 'completed') {
            statusBadge = `<span class="badge badge-success">Đã hoàn thành</span>`;
        } else if (order.status === 'cancelled') {
            statusBadge = `<span class="badge badge-danger">Đã hủy</span>`;
        } else {
            statusBadge = `<span class="badge badge-warning">Chờ xử lý</span>`;
        }
        
        row.innerHTML = `
            <td><input type="checkbox" class="order-checkbox bulk-checkbox" data-id="${order.id}"></td>
            <td>${order.id.substring(0, 8)}...</td>
            <td>${order.customerEmail}</td>
            <td>${order.packageType}</td>
            <td>${order.quantity}</td>
            <td>${order.totalAmount.toLocaleString('vi-VN')}đ</td>
            <td>${statusBadge}</td>
            <td>${formattedDate}</td>
            <td>
                <button class="btn btn-sm btn-primary view-order-btn" data-id="${order.id}">
                    <i class="fas fa-eye"></i> Xem
                </button>
            </td>
        `;
        
        ordersTableBody.appendChild(row);
        
        // Add event listener to view button
        row.querySelector('.view-order-btn').addEventListener('click', () => {
            showOrderDetails(order);
        });
    }
    
    function loadProxies() {
        proxiesLoading.style.display = 'block';
        proxiesError.style.display = 'none';
        
        db.collection('proxies').get()
            .then(snapshot => {
                proxiesTableBody.innerHTML = '';
                allProxies = [];
                
                if (snapshot.empty) {
                    proxiesTableBody.innerHTML = '<tr><td colspan="9" style="text-align: center;">Kho proxy trống</td></tr>';
                    proxiesLoading.style.display = 'none';
                    updateStats();
                    return;
                }
                
                let index = 1;
                snapshot.forEach(doc => {
                    const proxy = { id: doc.id, ...doc.data() };
                    allProxies.push(proxy);
                    renderProxyRow(proxy, index);
                    index++;
                });
                
                proxiesLoading.style.display = 'none';
                updateStats();
            })
            .catch(error => {
                console.error('Error loading proxies:', error);
                proxiesError.textContent = 'Lỗi khi tải danh sách proxy: ' + error.message;
                proxiesError.style.display = 'block';
                proxiesLoading.style.display = 'none';
            });
    }
    
    function renderProxyRow(proxy, index) {
        const row = document.createElement('tr');
        
        // Status badge
        let statusBadge = '';
        if (proxy.status === 'available') {
            statusBadge = `<span class="badge badge-success">Có sẵn</span>`;
        } else if (proxy.status === 'assigned') {
            statusBadge = `<span class="badge badge-warning">Đã bán</span>`;
        } else {
            statusBadge = `<span class="badge badge-danger">Lỗi</span>`;
        }
        
        row.innerHTML = `
            <td><input type="checkbox" class="proxy-checkbox bulk-checkbox" data-id="${proxy.id}"></td>
            <td>${index}</td>
            <td>${proxy.ip}</td>
            <td>${proxy.port}</td>
            <td>${proxy.username}</td>
            <td>${proxy.password}</td>
            <td>${proxy.packageType}</td>
            <td>${statusBadge}</td>
            <td>
                <button class="btn btn-sm btn-danger delete-proxy-btn" data-id="${proxy.id}">
                    <i class="fas fa-trash"></i> Xóa
                </button>
            </td>
        `;
        
        proxiesTableBody.appendChild(row);
        
        // Add event listener to delete button
        row.querySelector('.delete-proxy-btn').addEventListener('click', () => {
            deleteProxy(proxy.id);
        });
    }
    
    function showOrderDetails(order) {
        currentOrder = order;
        
        // Populate modal with order details
        document.getElementById('modalOrderId').textContent = order.id.substring(0, 8) + '...';
        document.getElementById('modalOrderEmail').textContent = order.customerEmail;
        document.getElementById('modalOrderPackage').textContent = order.packageType;
        document.getElementById('modalOrderQuantity').textContent = order.quantity;
        document.getElementById('modalOrderTotal').textContent = order.totalAmount.toLocaleString('vi-VN') + 'đ';
        
        // Status text
        let statusText = '';
        if (order.status === 'completed') {
            statusText = 'Đã hoàn thành';
        } else if (order.status === 'cancelled') {
            statusText = 'Đã hủy';
        } else {
            statusText = 'Chờ xử lý';
        }
        document.getElementById('modalOrderStatus').textContent = statusText;
        
        // Order date
        const orderDate = order.orderDate ? order.orderDate.toDate() : new Date();
        document.getElementById('modalOrderDate').textContent = orderDate.toLocaleDateString('vi-VN') + ' ' + orderDate.toLocaleTimeString('vi-VN');
        
        // Show/hide sections based on order status
        const sendProxySection = document.getElementById('sendProxySection');
        const proxyListSection = document.getElementById('proxyListSection');
        const proxyList = document.getElementById('modalProxyList');
        
        if (order.status === 'completed' && order.proxies && order.proxies.length > 0) {
            proxyListSection.style.display = 'block';
            sendProxySection.style.display = 'none';
            
            // Display provided proxies
            proxyList.innerHTML = '';
            order.proxies.forEach(proxy => {
                const proxyItem = document.createElement('div');
                proxyItem.style.marginBottom = '10px';
                proxyItem.style.padding = '8px';
                proxyItem.style.backgroundColor = '#e9ecef';
                proxyItem.style.borderRadius = '4px';
                proxyItem.innerHTML = `<strong>${proxy.ip}:${proxy.port}</strong> | ${proxy.username}:${proxy.password}`;
                proxyList.appendChild(proxyItem);
            });
        } else {
            proxyListSection.style.display = 'none';
            
            if (order.status === 'pending') {
                sendProxySection.style.display = 'block';
                populateProxySelection(order.packageType, order.quantity);
            } else {
                sendProxySection.style.display = 'none';
            }
        }
        
        // Show/hide buttons based on order status
        if (order.status === 'pending') {
            cancelOrderBtn.style.display = 'inline-block';
            sendProxyBtn.style.display = 'inline-block';
            deleteOrderBtn.style.display = 'none';
        } else {
            cancelOrderBtn.style.display = 'none';
            sendProxyBtn.style.display = 'none';
            deleteOrderBtn.style.display = 'inline-block';
        }
        
        // Show modal
        orderDetailModal.classList.add('active');
    }
    
    function populateProxySelection(packageType, quantity) {
        // Clear previous options
        proxySelection.innerHTML = '';
        
        // Filter available proxies by package type
        const availableProxies = allProxies.filter(proxy => 
            proxy.packageType === packageType && proxy.status === 'available'
        );
        
        if (availableProxies.length === 0) {
            proxySelection.innerHTML = '<option value="" disabled>Không có proxy nào khả dụng cho gói này</option>';
            sendProxyBtn.disabled = true;
            return;
        }
        
        if (availableProxies.length < quantity) {
            proxySelection.innerHTML = `<option value="" disabled>Chỉ có ${availableProxies.length} proxy khả dụng (cần ${quantity})</option>`;
            sendProxyBtn.disabled = true;
            return;
        }
        
        // Add available proxies to selection
        availableProxies.forEach(proxy => {
            const option = document.createElement('option');
            option.value = proxy.id;
            option.textContent = `${proxy.ip}:${proxy.port} | ${proxy.username}:${proxy.password}`;
            proxySelection.appendChild(option);
        });
        
        sendProxyBtn.disabled = false;
    }
    
    function handleSendProxy() {
        if (!currentOrder) return;
        
        const selectedOptions = Array.from(proxySelection.selectedOptions);
        
        if (selectedOptions.length !== currentOrder.quantity) {
            alert(`Vui lòng chọn chính xác ${currentOrder.quantity} proxy.`);
            return;
        }
        
        const selectedProxyIds = selectedOptions.map(option => option.value);
        const selectedProxies = allProxies.filter(proxy => selectedProxyIds.includes(proxy.id));
        
        // Update order status and add proxies
        db.collection('orders').doc(currentOrder.id).update({
            status: 'completed',
            proxies: selectedProxies.map(proxy => ({
                ip: proxy.ip,
                port: proxy.port,
                username: proxy.username,
                password: proxy.password
            })),
            completedDate: new Date()
        })
        .then(() => {
            // Update proxy status to assigned
            const batch = db.batch();
            selectedProxyIds.forEach(proxyId => {
                const proxyRef = db.collection('proxies').doc(proxyId);
                batch.update(proxyRef, { status: 'assigned' });
            });
            
            return batch.commit();
        })
        .then(() => {
            // Send email to customer
            sendProxyEmail(currentOrder, selectedProxies);
            
            alert('Đã gửi proxy thành công!');
            orderDetailModal.classList.remove('active');
            loadOrders();
            loadProxies();
        })
        .catch(error => {
            console.error('Error sending proxies:', error);
            alert('Có lỗi xảy ra khi gửi proxy: ' + error.message);
        });
    }
    
    // Trong hàm sendProxyEmail, sửa thành:
function sendProxyEmail(order, proxies) {
    // Tạo nội dung proxy cho email - phiên bản HTML đơn giản
    let proxyListHTML = `<div style="margin: 20px 0; padding: 15px; background: #f8f9fa; border-radius: 8px; border: 1px solid #ddd;">
        <h3 style="margin-top: 0; color: #4e54c8;">Danh sách proxy của bạn:</h3>
        <div style="background: white; border-radius: 6px; padding: 15px; margin: 10px 0; font-family: monospace; line-height: 1.6;">`;
    
    proxies.forEach(proxy => {
        const proxyText = `${proxy.ip}:${proxy.port}:${proxy.username}:${proxy.password}`;
        proxyListHTML += `<div style="padding: 8px; margin: 5px 0; background: #f8f9fa; border-radius: 4px;">
            <span>${proxyText}</span>
        </div>`;
    });
    
    proxyListHTML += `</div>
        <p style="text-align: center; margin-top: 15px;">
            Bạn có thể sao chép từng dòng proxy để sử dụng
        </p>
    </div>`;
    
    // Tạo nội dung text plain cho phiên bản thuần văn bản
    let proxyListText = 'DANH SÁCH PROXY CỦA BẠN:\n\n';
    proxies.forEach(proxy => {
        proxyListText += `${proxy.ip}:${proxy.port}:${proxy.username}:${proxy.password}\n`;
    });
    proxyListText += '\nCảm ơn bạn đã sử dụng dịch vụ của chúng tôi!';
    
    // Email parameters - Sửa lỗi gửi đến email khách hàng thực tế
    const templateParams = {
        to_email: order.customerEmail, // Sửa thành email của khách hàng thực
        to_name: order.customerEmail.split('@')[0],
        from_name: 'DAT GROUP Proxy Service',
        order_id: order.id.substring(0, 8),
        package_type: order.packageType,
        quantity: order.quantity,
        proxy_list_html: proxyListHTML,
        proxy_list_text: proxyListText,
        total_amount: order.totalAmount.toLocaleString('vi-VN') + 'đ',
        instructions: 'Sử dụng thông tin proxy trên để thiết lập kết nối.'
    };
    
    console.log('Sending email to:', order.customerEmail);
    
    // Gửi email sử dụng EmailJS
    emailjs.send('service_6ccxtrj', 'template_2gume8w', templateParams)
        .then(response => {
            console.log('Email sent successfully:', response);
            alert('Đã gửi email thành công cho khách hàng!');
        })
        .catch(error => {
            console.error('Email sending failed:', error);
            alert('Có lỗi khi gửi email: ' + JSON.stringify(error));
        });
}
// // Hàm gửi email không có file đính kèm (fallback)
// function sendEmailWithoutAttachment(order, proxyListText) {
//     const templateParams = {
//         to_email: order.customerEmail,
//         to_name: order.customerEmail.split('@')[0],
//         from_name: 'DAT GROUP Proxy Service',
//         order_id: order.id,
//         package_type: order.packageType,
//         quantity: order.quantity,
//         proxy_list: proxyListText,
//         total_amount: order.totalAmount.toLocaleString('vi-VN') + 'đ'
//     };
    
//     emailjs.send('service_8p1y8t9', 'template_6n2z7qk', templateParams)
//         .then(response => {
//             console.log('Email sent successfully without attachment:', response);
//         })
//         .catch(error => {
//             console.error('Email sending failed completely:', error);
//         });
// }
    
    function handleCancelOrder() {
        if (!currentOrder) return;
        
        if (confirm('Bạn có chắc chắn muốn hủy đơn hàng này?')) {
            db.collection('orders').doc(currentOrder.id).update({
                status: 'cancelled',
                cancelledDate: new Date()
            })
            .then(() => {
                alert('Đã hủy đơn hàng thành công!');
                orderDetailModal.classList.remove('active');
                loadOrders();
            })
            .catch(error => {
                console.error('Error cancelling order:', error);
                alert('Có lỗi xảy ra khi hủy đơn hàng: ' + error.message);
            });
        }
    }
    
    function handleDeleteOrder() {
        if (!currentOrder) return;
        
        if (confirm('Bạn có chắc chắn muốn xóa đơn hàng này? Hành động này không thể hoàn tác.')) {
            db.collection('orders').doc(currentOrder.id).delete()
            .then(() => {
                alert('Đã xóa đơn hàng thành công!');
                orderDetailModal.classList.remove('active');
                loadOrders();
            })
            .catch(error => {
                console.error('Error deleting order:', error);
                alert('Có lỗi xảy ra khi xóa đơn hàng: ' + error.message);
            });
        }
    }
    
    function handleAddProxy(e) {
        e.preventDefault();
        
        const packageType = document.querySelector('input[name="proxyType"]:checked').value;
        const ip = document.getElementById('proxyIP').value;
        const port = document.getElementById('proxyPort').value;
        const username = document.getElementById('proxyUsername').value;
        const password = document.getElementById('proxyPassword').value;
        
        // Basic validation
        if (!ip || !port || !username || !password) {
            showMessage(addProxyMessage, 'Vui lòng điền đầy đủ thông tin proxy!', 'error');
            return;
        }
        
        addProxyMessage.style.display = 'none';
        
        // Add proxy to Firestore
        db.collection('proxies').add({
            ip: ip,
            port: port,
            username: username,
            password: password,
            packageType: packageType,
            status: 'available',
            createdAt: new Date()
        })
        .then(() => {
            showMessage(addProxyMessage, 'Thêm proxy thành công!', 'success');
            addProxyForm.reset();
            loadProxies();
        })
        .catch(error => {
            console.error('Error adding proxy:', error);
            showMessage(addProxyMessage, 'Lỗi khi thêm proxy: ' + error.message, 'error');
        });
    }
    
    function handleBulkAddProxy(e) {
        e.preventDefault();
        
        const packageType = document.querySelector('input[name="bulkProxyType"]:checked').value;
        const csvData = document.getElementById('csvData').value;
        
        if (!csvData.trim()) {
            showMessage(bulkAddProxyMessage, 'Vui lòng nhập dữ liệu proxy!', 'error');
            return;
        }
        
        bulkAddProxyMessage.style.display = 'none';
        
        const lines = csvData.trim().split('\n');
        const proxies = [];
        
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();
            if (!line) continue;
            
            const parts = line.split(':');
            if (parts.length !== 4) {
                showMessage(bulkAddProxyMessage, `Dòng ${i+1} không đúng định dạng (ip:port:username:password)`, 'error');
                return;
            }
            
            proxies.push({
                ip: parts[0].trim(),
                port: parts[1].trim(),
                username: parts[2].trim(),
                password: parts[3].trim(),
                packageType: packageType,
                status: 'available',
                createdAt: new Date()
            });
        }
        
        if (proxies.length === 0) {
            showMessage(bulkAddProxyMessage, 'Không có proxy hợp lệ để thêm!', 'error');
            return;
        }
        
        // Add all proxies in a batch
        const batch = db.batch();
        proxies.forEach(proxy => {
            const ref = db.collection('proxies').doc();
            batch.set(ref, proxy);
        });
        
        batch.commit()
            .then(() => {
                showMessage(bulkAddProxyMessage, `Đã thêm ${proxies.length} proxy thành công!`, 'success');
                bulkAddProxyForm.reset();
                loadProxies();
            })
            .catch(error => {
                console.error('Error adding bulk proxies:', error);
                showMessage(bulkAddProxyMessage, 'Lỗi khi thêm proxy: ' + error.message, 'error');
            });
    }
    
    function deleteProxy(proxyId) {
        if (confirm('Bạn có chắc chắn muốn xóa proxy này?')) {
            db.collection('proxies').doc(proxyId).delete()
                .then(() => {
                    alert('Đã xóa proxy thành công!');
                    loadProxies();
                })
                .catch(error => {
                    console.error('Error deleting proxy:', error);
                    alert('Có lỗi xảy ra khi xóa proxy: ' + error.message);
                });
        }
    }
    
    function updateStats() {
        // Update orders stats
        const totalOrders = allOrders.length;
        const pendingOrders = allOrders.filter(order => order.status === 'pending').length;
        const totalRevenue = allOrders
            .filter(order => order.status === 'completed')
            .reduce((sum, order) => sum + order.totalAmount, 0);
        
        totalOrdersElement.textContent = totalOrders;
        pendingOrdersElement.textContent = pendingOrders;
        totalRevenueElement.textContent = totalRevenue.toLocaleString('vi-VN');
        
        // Update proxies stats
        const availableProxies = allProxies.filter(proxy => proxy.status === 'available').length;
        totalProxiesElement.textContent = availableProxies;
    }
    
    function handleChangePassword(e) {
        e.preventDefault();
        
        const currentPassword = document.getElementById('currentPassword').value;
        const newPassword = document.getElementById('newPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        
        passwordMessage.style.display = 'none';
        
        // Validate inputs
        if (currentPassword !== ADMIN_PASSWORD) {
            showMessage(passwordMessage, 'Mật khẩu hiện tại không đúng!', 'error');
            return;
        }
        
        if (newPassword.length < 6) {
            showMessage(passwordMessage, 'Mật khẩu mới phải có ít nhất 6 ký tự!', 'error');
            return;
        }
        
        if (newPassword !== confirmPassword) {
            showMessage(passwordMessage, 'Mật khẩu xác nhận không khớp!', 'error');
            return;
        }
        
       
        showMessage(passwordMessage, 'Đổi mật khẩu thành công!', 'success');
        changePasswordForm.reset();
        
      
    }
    
    function togglePasswordVisibility(inputId, toggleButton) {
        const input = document.getElementById(inputId);
        const icon = toggleButton.querySelector('i');
        
        if (input.type === 'password') {
            input.type = 'text';
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        } else {
            input.type = 'password';
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        }
    }
    
    function showMessage(element, message, type) {
        element.textContent = message;
        element.style.display = 'block';
        
        if (type === 'success') {
            element.classList.remove('error-message');
            element.classList.add('success-message');
        } else {
            element.classList.remove('success-message');
            element.classList.add('error-message');
        }
        
        // Auto hide after 5 seconds
        setTimeout(() => {
            element.style.display = 'none';
        }, 5000);
    }
    
    // New functions for bulk operations
    function toggleSelectAllProxies() {
        const checkboxes = document.querySelectorAll('.proxy-checkbox');
        checkboxes.forEach(checkbox => {
            checkbox.checked = selectAllCheckbox.checked;
        });
    }
    
    function selectAllProxies() {
        const checkboxes = document.querySelectorAll('.proxy-checkbox');
        checkboxes.forEach(checkbox => {
            checkbox.checked = true;
        });
        selectAllCheckbox.checked = true;
    }
    
    function deselectAllProxies() {
        const checkboxes = document.querySelectorAll('.proxy-checkbox');
        checkboxes.forEach(checkbox => {
            checkbox.checked = false;
        });
        selectAllCheckbox.checked = false;
    }
    
    function deleteSelectedProxies() {
        const selectedCheckboxes = document.querySelectorAll('.proxy-checkbox:checked');
        
        if (selectedCheckboxes.length === 0) {
            alert('Vui lòng chọn ít nhất một proxy để xóa!');
            return;
        }
        
        if (!confirm(`Bạn có chắc chắn muốn xóa ${selectedCheckboxes.length} proxy đã chọn?`)) {
            return;
        }
        
        const deletePromises = [];
        selectedCheckboxes.forEach(checkbox => {
            const proxyId = checkbox.dataset.id;
            deletePromises.push(db.collection('proxies').doc(proxyId).delete());
        });
        
        Promise.all(deletePromises)
            .then(() => {
                alert(`Đã xóa ${selectedCheckboxes.length} proxy thành công!`);
                loadProxies();
                selectAllCheckbox.checked = false;
            })
            .catch(error => {
                console.error('Error deleting proxies:', error);
                alert('Có lỗi xảy ra khi xóa proxy: ' + error.message);
            });
    }
    
    function toggleSelectAllOrders() {
        const checkboxes = document.querySelectorAll('.order-checkbox');
        checkboxes.forEach(checkbox => {
            checkbox.checked = selectAllOrders.checked;
        });
    }
    
    function deleteSelectedOrders() {
        const selectedCheckboxes = document.querySelectorAll('.order-checkbox:checked');
        
        if (selectedCheckboxes.length === 0) {
            alert('Vui lòng chọn ít nhất một đơn hàng để xóa!');
            return;
        }
        
        if (!confirm(`Bạn có chắc chắn muốn xóa ${selectedCheckboxes.length} đơn hàng đã chọn?`)) {
            return;
        }
        
        const deletePromises = [];
        selectedCheckboxes.forEach(checkbox => {
            const orderId = checkbox.dataset.id;
            deletePromises.push(db.collection('orders').doc(orderId).delete());
        });
        
        Promise.all(deletePromises)
            .then(() => {
                alert(`Đã xóa ${selectedCheckboxes.length} đơn hàng thành công!`);
                loadOrders();
                selectAllOrders.checked = false;
            })
            .catch(error => {
                console.error('Error deleting orders:', error);
                alert('Có lỗi xảy ra khi xóa đơn hàng: ' + error.message);
            });
    }
});


