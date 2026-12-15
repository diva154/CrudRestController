const API_ADMIN = '/api/admin';
const API_USER = '/api/user';

let allRoles = [];
let editModal;
let deleteModal;

document.addEventListener('DOMContentLoaded', async () => {
    editModal = new bootstrap.Modal(document.getElementById('editUserModal'));
    deleteModal = new bootstrap.Modal(document.getElementById('deleteUserModal'));

    await loadNavbarUser();
    await loadRoles();
    await loadAllUsers();

    document.getElementById('newUserForm').addEventListener('submit', handleCreateUser);
    document.getElementById('editUserForm').addEventListener('submit', handleUpdateUser);
    document.getElementById('deleteUserForm').addEventListener('submit', handleDeleteUser);
});

function formatRoles(roles) {
    if (!roles || roles.length === 0) return '';
    return roles.map(r => r.name.replace('ROLE_', '')).join(' ');
}

function getSelectedRoleIds(selectId) {
    const select = document.getElementById(selectId);
    return Array.from(select.selectedOptions).map(opt => Number(opt.value));
}

// 1. Load current logged-in admin into the top navbar
async function loadNavbarUser() {
    const res = await fetch(API_USER);
    if (!res.ok) return;
    const user = await res.json();

    document.getElementById('navbarEmail').textContent = user.email;
    document.getElementById('navbarRoles').textContent = formatRoles(user.roles);
}

// 2. Load all roles into New, Edit, and Delete select boxes
async function loadRoles() {
    const res = await fetch(`${API_ADMIN}/roles`);
    if (!res.ok) return;
    allRoles = await res.json();

    ['newRoles', 'editRoles', 'deleteRoles'].forEach(selectId => {
        const select = document.getElementById(selectId);
        select.innerHTML = allRoles.map(role =>
            `<option value="${role.id}">${role.name.replace('ROLE_', '')}</option>`
        ).join('');
    });
}

// 3. Load and render all users in the table
async function loadAllUsers() {
    const res = await fetch(`${API_ADMIN}/users`);
    if (!res.ok) return;
    const users = await res.json();

    const tbody = document.getElementById('usersTableBody');
    tbody.innerHTML = users.map(user => `
        <tr>
            <td>${user.id}</td>
            <td>${user.firstName}</td>
            <td>${user.lastName}</td>
            <td>${user.age}</td>
            <td>${user.email}</td>
            <td>${formatRoles(user.roles)}</td>
            <td>
                <button type="button"
                        class="btn btn-info btn-sm text-white"
                        onclick="openEditModal(${user.id})">
                    Edit
                </button>
            </td>
            <td>
                <button type="button"
                        class="btn btn-danger btn-sm"
                        onclick="openDeleteModal(${user.id})">
                    Delete
                </button>
            </td>
        </tr>
    `).join('');
}

// 4. Create new user without page reload
async function handleCreateUser(e) {
    e.preventDefault();
    const errorBox = document.getElementById('newUserError');
    errorBox.textContent = '';

    const payload = {
        firstName: document.getElementById('newFirstName').value.trim(),
        lastName: document.getElementById('newLastName').value.trim(),
        age: Number(document.getElementById('newAge').value),
        email: document.getElementById('newEmail').value.trim(),
        password: document.getElementById('newPassword').value,
        roleIds: getSelectedRoleIds('newRoles')
    };

    const res = await fetch(`${API_ADMIN}/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    if (res.ok) {
        document.getElementById('newUserForm').reset();
        await loadAllUsers();
        bootstrap.Tab.getOrCreateInstance(document.getElementById('users-tab')).show();
    } else {
        errorBox.textContent = 'Could not create user. Check inputs or duplicate email.';
    }
}

// 5. Fetch user by ID and open the Edit Modal
async function openEditModal(id) {
    document.getElementById('editUserError').textContent = '';
    const res = await fetch(`${API_ADMIN}/users/${id}`);
    if (!res.ok) return;
    const user = await res.json();

    document.getElementById('editId').value = user.id;
    document.getElementById('editFirstName').value = user.firstName;
    document.getElementById('editLastName').value = user.lastName;
    document.getElementById('editAge').value = user.age;
    document.getElementById('editEmail').value = user.email;
    document.getElementById('editPassword').value = '';

    const userRoleIds = (user.roles || []).map(r => r.id);
    Array.from(document.getElementById('editRoles').options).forEach(opt => {
        opt.selected = userRoleIds.includes(Number(opt.value));
    });

    editModal.show();
}

// 6. Update user without page reload
async function handleUpdateUser(e) {
    e.preventDefault();
    const errorBox = document.getElementById('editUserError');
    errorBox.textContent = '';

    const id = document.getElementById('editId').value;
    const payload = {
        firstName: document.getElementById('editFirstName').value.trim(),
        lastName: document.getElementById('editLastName').value.trim(),
        age: Number(document.getElementById('editAge').value),
        email: document.getElementById('editEmail').value.trim(),
        password: document.getElementById('editPassword').value,
        roleIds: getSelectedRoleIds('editRoles')
    };

    const res = await fetch(`${API_ADMIN}/users/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    if (res.ok) {
        editModal.hide();
        await loadAllUsers();
        await loadNavbarUser();
    } else {
        errorBox.textContent = 'Could not update user. Check inputs or duplicate email.';
    }
}

// 7. Fetch user by ID and open the Delete Modal
async function openDeleteModal(id) {
    const res = await fetch(`${API_ADMIN}/users/${id}`);
    if (!res.ok) return;
    const user = await res.json();

    document.getElementById('deleteId').value = user.id;
    document.getElementById('deleteFirstName').value = user.firstName;
    document.getElementById('deleteLastName').value = user.lastName;
    document.getElementById('deleteAge').value = user.age;
    document.getElementById('deleteEmail').value = user.email;
    document.getElementById('deletePassword').value = '';

    const userRoleIds = (user.roles || []).map(r => r.id);
    Array.from(document.getElementById('deleteRoles').options).forEach(opt => {
        opt.selected = userRoleIds.includes(Number(opt.value));
    });

    deleteModal.show();
}

// 8. Delete user without page reload
async function handleDeleteUser(e) {
    e.preventDefault();
    const id = document.getElementById('deleteId').value;

    const res = await fetch(`${API_ADMIN}/users/${id}`, {
        method: 'DELETE'
    });

    if (res.ok) {
        deleteModal.hide();
        await loadAllUsers();
    }
}