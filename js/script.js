$(document).ready(function() {
    // Seleccionamos todas las caras frontales y traseras
    $('.square-flip').each(function() {
        var firstImage = $(this).find('.square');
        var secondImage = $(this).find('.square2');

        var getImage = firstImage.attr('data-image');
        var getImage2 = secondImage.attr('data-image');

        firstImage.css('background-image', 'url(' + getImage + ')');
        secondImage.css('background-image', 'url(' + getImage2 + ')');
    });
});