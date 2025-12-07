console.log('начало работы приложения');

// 1. Симуляция аутентификации пользователя
function authenticateUser(userId, callback) {
    console.log(`начинаем аутентификацию пользователя ${userId}...`);
    setTimeout(() => {

        if (Math.random() < 0.05) { // вероятность ошибки 0.05%
            return callback(new Error('Ошибка аутентификации: неверные учетные данные'));
        }

        const token = `JWT_TOKEN_${userId}_${Date.now()}`;
        console.log(`✅ Аутентификация завершена. Токен: ${token.substring(0, 20)}...`);
        callback(null, { userId, token });
    }, 1500);
}

// 2. Симуляция загрузки профиля пользователя
function fetchUserProfile(token, callback) {
    console.log(`📋 Загружаем профиль пользователя...`);
    setTimeout(() => {

        if (Math.random() < 0.03) { // вероятность ошибки 0.03%
            return callback(new Error('Профиль не найден'));
        }

        const profile = {
            name: "Вася",
            email: "vasya@example.com",
            avatar: "https://api.example.com/avatars/vasya.jpg", 
            settings: { theme: "dark", language: "ru" }
        };
        console.log(`✅ Профиль загружен: ${profile.name}`);
        callback(null, { token, profile })
    }, 1200)
}

// 3. Симуляция загрузки уведомлений (параллельно с другими операциями)
function fetchNotifications(userId, callback) {
    console.log(`🔔 Загружаем уведомления для пользователя ${userId}...`);
    setTimeout(() => {
        const notifications = [
            { id: 1, text: "Новое сообщение", read: false }, 
            { id: 2, text: "Обновление системы", read: true}, 
            { id: 3, text: "Друг онлайн", read: false }, 
        ];
        console.log(`✅ Уведомлений загружено: ${notifications.length}`);
        callback(null, notifications )
    }, 800);
}

// 4. Симуляция загрузки друзей
function fetchFriends(userId, callback) {
    console.log(`👥 Загружаем список друзей...`);
    setTimeout(() => {

        if (Math.random() < 0.02) { // 2% вероятность ошибки
            return callback(new Error('Ошибка аутентификации: неверные учетные данные'));
        }

        const friends = [
            { id: 101, name: "Анна" },
            { id: 102, name: "Петя" },
            { id: 103, name: "Маша" }
        ];
        console.log(`✅ Друзей загружено: ${friends.length} `);
        callback(null, friends );
    }, 1000);
}

// CALLBACK HELL (ад обратных вызовов)
function initializeAppCallbackHell(userId) {
    console.log('\n=== Режим CALLBACK HELL ===');
    authenticateUser(userId, (authError, authData) => {
        if (authError) {
            console.error('Ошибка аутентификации:', authError.message);
            return;
        }

        fetchUserProfile(authData.token, (profileError, profileData) => {
            if (profileError) {
                console.error('Ошибка загрузки профиля:', profileError.message);
                return;
            }

            fetchNotifications(authData.userId, (notifError, notifications) => {
                if (notifError) {
                    console.error('Ошибка загрузки уведомлений:', notifError.message);
                    // Продолжаем, даже если уведомления не загрузились
                }

                fetchFriends(authData.userId, (friendsError, friends) => {
                    if (friendsError) {
                        console.error('Ошибка загрузки друзей:', friendsError.message);
                        // Продолжаем, даже если друзья не загрузились
                    }

                    console.log('\n🎉 Приложение инициализировано!');
                    console.log('📊 Итоговые данные:');
                    console.log('👤 Пользователь:', profileData.profile.name);
                    console.log('💻- Email:', profileData.profile.email);
                    console.log('🔔- Уведомления:', notifications ? notifications.length : 0);
                    console.log('👥- Друзья:', friends ? friends.length : 0);
                });
            });
        });
    });
}

// Запуск callback hell
initializeAppCallbackHell(123);
