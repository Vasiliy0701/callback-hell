Асинхронность

Решил углубиться спустя долгое время в асинхронность. Сделал проект с Callback -

"CALLBACK HELL" (АД КОЛБЭКОВ)

Демонстрация классической проблемы JavaScript - "Callback Hell" 
(глубокая вложенность обратных вызовов) до появления Promises и async/await.

СТРУКТУРА ПРИЛОЖЕНИЯ:
Имитация инициализации веб-приложения с последовательной 
загрузкой данных пользователя.

ПОСЛЕДОВАТЕЛЬНОСТЬ ВЫПОЛНЕНИЯ:
1. authenticateUser() - аутентификация (1.5 сек, 5% ошибок)
2. fetchUserProfile() - профиль пользователя (1.2 сек, 3% ошибок)
3. ПАРАЛЛЕЛЬНО:
   - fetchNotifications() - уведомления (0.8 сек, 0% ошибок)
   - fetchFriends() - список друзей (1.0 сек, 2% ошибок)

ПРОБЛЕМЫ КОДА (CALLBACK HELL):

1. ГЛУБОКАЯ ВЛОЖЕННОСТЬ
   └── authenticateUser()
       └── fetchUserProfile()
           └── fetchNotifications()
               └── fetchFriends()

2. "PYRAMID OF DOOM" (ПИРАМИДА СМЕРТИ)
   Код растет вправо, а не вниз:
   func1(() => {
       func2(() => {
           func3(() => {
               func4(() => { ... })
           })
       })
   })

3. СЛОЖНАЯ ОБРАБОТКА ОШИБОК
   - Каждый колбэк проверяет ошибки отдельно
   - Нет централизованной обработки
   - Повторяющийся код проверки if (error)

4. ТРУДНОСТИ ЧТЕНИЯ И ПОДДЕРЖКИ
   - Запутанный поток выполнения
   - Сложно добавлять новые операции
   - Легко допустить ошибку в цепочке вызовов

ФУНКЦИИ:

1. authenticateUser(userId, callback)
   - Симуляция аутентификации
   - Возвращает JWT-токен
   - Вероятность ошибки: 5%

2. fetchUserProfile(token, callback)
   - Загрузка профиля пользователя
   - Возвращает: имя, email, аватар, настройки
   - Вероятность ошибки: 3%

3. fetchNotifications(userId, callback)
   - Загрузка уведомлений
   - Выполняется параллельно с другими операциями
   - Всегда успешно выполняется

4. fetchFriends(userId, callback)
   - Загрузка списка друзей
   - Вероятность ошибки: 2%

5. initializeAppCallbackHell(userId)
   - Главная функция с "адом колбэков"
   - Демонстрирует проблему глубокой вложенности

КАК УЛУЧШИТЬ (РЕФАКТОРИНГ):

1. ИСПОЛЬЗОВАТЬ PROMISES:
   authenticateUser(userId)
     .then(authData => fetchUserProfile(authData.token))
     .then(profileData => Promise.all([
         fetchNotifications(profileData.userId),
         fetchFriends(profileData.userId)
     ]))
     .catch(error => console.error('Ошибка:', error));

2. ИСПОЛЬЗОВАТЬ ASYNC/AWAIT:
   async function initializeAppAsync(userId) {
     try {
       const authData = await authenticateUser(userId);
       const profileData = await fetchUserProfile(authData.token);
       const [notifications, friends] = await Promise.all([
         fetchNotifications(authData.userId),
         fetchFriends(authData.userId)
       ]);
     } catch (error) {
       console.error('Ошибка:', error);
     }
   }

СТАТИСТИКА ОПЕРАЦИЙ:
• Аутентификация: 1.5 сек, 5% ошибок, не зависит от других операций
• Профиль пользователя: 1.2 сек, 3% ошибок, зависит от токена аутентификации
• Уведомления: 0.8 сек, 0% ошибок, зависит от UserID
• Друзья: 1.0 сек, 2% ошибок, зависит от UserID

ВОЗМОЖНЫЕ ПРОБЛЕМЫ:
• Race conditions (состояния гонки)
• Memory leaks (утечки памяти)
• Uncaught exceptions (непойманные исключения)
• Сложность отладки
• Плохая масштабируемость

ЧТО ДЕМОНСТРИРУЕТ ДАННЫЙ ПРИМЕР:
• Необходимость использования современных подходов (Promises, async/await)
• Важность чистого и поддерживаемого асинхронного кода
• Эволюцию JavaScript от callback к более удобным паттернам
=======
