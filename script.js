const fetchUsersBtn = document.getElementById('fetch-users-btn');
const userList = document.getElementById('user-list');

// Gradient renkler kartlar için
const gradients = [
    'linear-gradient(135deg, #f093fb, #f5576c)',
    'linear-gradient(135deg, #6a11cb, #2575fc)',
    'linear-gradient(135deg, #43e97b, #38f9d7)',
    'linear-gradient(135deg, #fbc2eb, #a6c1ee)',
    'linear-gradient(135deg, #fad0c4, #ffd1ff)'
];

fetchUsersBtn.addEventListener('click', () => {
    fetch('https://randomuser.me/api/?results=5&nat=tr')
        .then(response => response.json())
        .then(data => {
            userList.innerHTML = ''; // Önceki kullanıcıları temizle
            data.results.forEach((user, index) => {
                const li = document.createElement('li');
                li.className = 'user-item';

                // Rastgele gradient arka plan
                li.style.background = gradients[index % gradients.length];

                li.innerHTML = `
                    <img src="${user.picture.medium}" alt="${user.name.first}">
                    <div class="user-info">
                        <h3>${user.name.first} ${user.name.last}</h3>
                        <p>${user.email}</p>
                    </div>
                `;

                userList.appendChild(li);
            });
        })
        .catch(error => {
            console.error('Kullanıcılar alınamadı:', error);
            userList.innerHTML = '<li>Bir hata oluştu. Tekrar deneyin.</li>';
        });
});
