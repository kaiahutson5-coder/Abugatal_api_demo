const itemsContainer = document.getElementById('items-container');
const loadingEl = document.getElementById('loading');
const itemForm = document.getElementById('item-form');
const formTitle = document.getElementById('form-title');
const formSubmitBtn = document.getElementById('form-submit-btn');
const formCancelBtn = document.getElementById('form-cancel-btn');
const itemIdInput = document.getElementById('item-id');
const nameInput = document.getElementById('name');
const descriptionInput = document.getElementById('description');
const priceInput = document.getElementById('price');

let isEditing = false;

async function apiRequest(url, options = {}) {
    const config = {
        headers: { 'Content-Type': 'application/json' },
        ...options,
    };

    if (config.body && typeof config.body === 'object') {
        config.body = JSON.stringify(config.body);
    }

    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Request failed');
    }

    return data;
}

async function fetchItems() {
    loadingEl.style.display = 'block';
    itemsContainer.innerHTML = '';

    try {
        const result = await apiRequest('/api/read.php');
        loadingEl.style.display = 'none';

        if (!result.data || result.data.length === 0) {
            itemsContainer.innerHTML = '<div class="empty-state">No items found. Add one above!</div>';
            return;
        }

        result.data.forEach(item => {
            const card = document.createElement('div');
            card.className = 'item-card';
            card.innerHTML = `
                <div class="item-info">
                    <h3>${escapeHtml(item.name)}</h3>
                    <p>${escapeHtml(item.description || 'No description')}</p>
                    <div class="price">$${parseFloat(item.price).toFixed(2)}</div>
                </div>
                <div class="item-actions">
                    <button class="btn btn-primary btn-sm" onclick="editItem(${item.id})">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteItem(${item.id})">Delete</button>
                </div>
            `;
            itemsContainer.appendChild(card);
        });
    } catch (err) {
        loadingEl.style.display = 'none';
        showAlert('error', 'Failed to load items: ' + err.message);
    }
}

async function createItem(data) {
    return await apiRequest('/api/create.php', {
        method: 'POST',
        body: data,
    });
}

async function updateItem(id, data) {
    data.id = parseInt(id);
    return await apiRequest('/api/update.php', {
        method: 'PUT',
        body: data,
    });
}

async function deleteItem(id) {
    if (!confirm('Are you sure you want to delete this item?')) return;

    try {
        await apiRequest(`/api/delete.php?id=${id}`, { method: 'DELETE' });
        showAlert('success', 'Item deleted successfully!');
        fetchItems();
    } catch (err) {
        showAlert('error', 'Failed to delete item: ' + err.message);
    }
}

async function editItem(id) {
    try {
        const result = await apiRequest(`/api/read.php?id=${id}`);
        const item = result.data;

        itemIdInput.value = item.id;
        nameInput.value = item.name;
        descriptionInput.value = item.description || '';
        priceInput.value = item.price;

        isEditing = true;
        formTitle.textContent = 'Edit Item';
        formSubmitBtn.textContent = 'Update Item';
        formCancelBtn.style.display = 'inline-block';

        nameInput.focus();
    } catch (err) {
        showAlert('error', 'Failed to load item: ' + err.message);
    }
}

function resetForm() {
    itemForm.reset();
    itemIdInput.value = '';
    isEditing = false;
    formTitle.textContent = 'Add New Item';
    formSubmitBtn.textContent = 'Add Item';
    formCancelBtn.style.display = 'none';
}

formCancelBtn.addEventListener('click', resetForm);

itemForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const data = {
        name: nameInput.value.trim(),
        description: descriptionInput.value.trim(),
        price: parseFloat(priceInput.value),
    };

    if (!data.name || isNaN(data.price)) {
        showAlert('error', 'Name and price are required.');
        return;
    }

    try {
        if (isEditing) {
            await updateItem(itemIdInput.value, data);
            showAlert('success', 'Item updated successfully!');
        } else {
            await createItem(data);
            showAlert('success', 'Item created successfully!');
        }

        resetForm();
        fetchItems();
    } catch (err) {
        showAlert('error', 'Operation failed: ' + err.message);
    }
});

function showAlert(type, message) {
    const existing = document.querySelector('.alert');
    if (existing) existing.remove();

    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    itemForm.prepend(alert);

    setTimeout(() => alert.remove(), 3000);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

fetchItems();
