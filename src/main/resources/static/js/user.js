document.addEventListener('DOMContentLoaded', async () => {
    const res = await fetch('/api/user');
    if (!res.ok) return;

    const user = await res.json();
    const roles = user.roles || [];
    const rolesText = roles.map(r => r.name.replace('ROLE_', '')).join(' ');

    // 1. Populate top navbar
    document.getElementById('navbarEmail').textContent = user.email;
    document.getElementById('navbarRoles').textContent = rolesText;

    // 2. Show the "Admin" sidebar link if this user also has ROLE_ADMIN
    const isAdmin = roles.some(r => r.name === 'ROLE_ADMIN');
    if (isAdmin) {
        document.getElementById('adminSidebarItem').classList.remove('d-none');
    }

    // 3. Populate the "About user" table row
    document.getElementById('userTableBody').innerHTML = `
        <tr>
            <td>${user.id}</td>
            <td>${user.firstName}</td>
            <td>${user.lastName}</td>
            <td>${user.age}</td>
            <td>${user.email}</td>
            <td>${rolesText}</td>
        </tr>
    `;
});