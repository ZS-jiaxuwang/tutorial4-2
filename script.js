// Fetch the userProfiles.json file
fetch('userProfiles.json')
  .then(response => {
    if (!response.ok) {
      throw new Error('Fetch error: ' + response.status);
    }
    return response.json();
  })
  .then(data => {
    const profilesContainer = document.getElementById('profiles');
    profilesContainer.innerHTML = ''; // 清空初始内容

    // 遍历每个用户并生成卡片
    data.users.forEach(user => {
      const card = document.createElement('div');
      card.classList.add('card');

      card.innerHTML = `
        <h2>${user.firstName} ${user.lastName}</h2>
        <p class="info"><strong>Email:</strong> ${user.email}</p>
        <p class="info"><strong>Date of Birth:</strong> ${user.dateOfBirth}</p>

        <div class="section-title">Address</div>
        <p class="info">${user.address.street}, ${user.address.city}, ${user.address.state} ${user.address.zipCode}</p>

        <div class="section-title">Preferences</div>
        <p class="info"><strong>Theme:</strong> ${user.preferences.theme}</p>
        <p class="info"><strong>Language:</strong> ${user.preferences.language}</p>
        <p class="info"><strong>Notifications:</strong> ${user.preferences.notifications ? 'Enabled' : 'Disabled'}</p>
        <p class="info"><strong>Subscribed:</strong> ${user.preferences.subscription ? '✅ Yes' : '❌ No'}</p>
      `;

      profilesContainer.appendChild(card);
    });
  })
  .catch(error => {
    document.getElementById('profiles').innerHTML =
      `<p style="color:red; text-align:center;">Error loading user data: ${error.message}</p>`;
    console.error(error);
  });
