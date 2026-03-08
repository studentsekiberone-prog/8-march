document.addEventListener('DOMContentLoaded', function() {
    // Находим кнопку и скрытое сообщение
    const magicButton = document.getElementById('magicBtn');
    const hiddenMessage = document.getElementById('hiddenMessage');

    // Вешаем обработчик события на кнопку
    magicButton.addEventListener('click', function() {
        // Переключаем класс 'show' у скрытого сообщения
        hiddenMessage.classList.toggle('show');

        // Меняем текст кнопки в зависимости от состояния
        if (hiddenMessage.classList.contains('show')) {
            magicButton.textContent = 'Скрыть сюрприз';
            // Можно добавить маленький интерактив - встряхнуть цветы
            document.querySelectorAll('.flower').forEach(flower => {
                flower.style.transform = 'scale(1.2)';
                setTimeout(() => {
                    flower.style.transform = '';
                }, 200);
            });
        } else {
            magicButton.textContent = 'Нажми для сюрприза';
        }
    });

    // Дополнительная маленькая радость: приветствие в консоль для разработчика :)
    console.log('Сайт работает! С 8 Марта! 🌸');
});