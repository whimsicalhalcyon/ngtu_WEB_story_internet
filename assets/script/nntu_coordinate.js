document.addEventListener('DOMContentLoaded', function() {
    const target = {
        lat: 56.3267,
        lon: 44.0251
    }

    const info_element = document.querySelector('.distance-info')

    navigator.geolocation.getCurrentPosition(
        function(position) {
            const user_lat = position.coords.latitude
            const user_lon = position.coords.longitude

            const distance = haversineDistance(user_lat, user_lon, target.lat, target.lon)

            info_element.textContent = `Расстояние от вас до 1 корпуса НГТУ ${distance.toFixed(2)} км`
        },

        function(error) {
            let message;
            switch (error.code) {
                case error.PERMISSION_DENIED:
                    message = 'Доступ к местоположению запрещен'
                    break
                case error.POSITION_UNAVAILABLE:
                    message = 'Местоположение недоступно'
                    break
                case error.TIMEOUT:
                    message ='Не удалось определить местоположение'
                    break
            }

            info_element.textContent = message
        }
    )

    function haversineDistance(lat1, lon1, lat2, lon2) {
        const R = 6371; // радиус Земли в км
        const toRad = (deg) => deg * Math.PI / 180;

        const dLat = toRad(lat2 - lat1);
        const dLon = toRad(lon2 - lon1);

        const a =
            Math.sin(dLat / 2) ** 2 +
            Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
            Math.sin(dLon / 2) ** 2;

        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }
})