document.addEventListener('DOMContentLoaded', function () {
    var slike = document.querySelectorAll('.slika');

    slike.forEach(function (card) {
        card.addEventListener('click', function () {
            this.classList.toggle('active');

            slike.forEach(function (otherCard) {
                if (otherCard !== card) {
                    otherCard.classList.remove('active');
                }
            });
        });
    });
});
