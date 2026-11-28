
// Set the date we're counting down to
// var countDownDate = new Date("Nov 28, 2026 9:00:00").getTime();
var countDownDate = new Date("Nov 28, 2026 4:00:00").getTime();

// Update the count down every 1 second
var x = setInterval(function() {

    // Get today's date and time
    var now = new Date().getTime();

    // Find the distance between now and the count down date
    var distance = countDownDate - now;
    //   console.log(distance)

    // Time calculations for days, hours, minutes and seconds
    var days = Math.floor(distance / (1000 * 60 * 60 * 24));
    var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    var seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Display the result in the element with id="demo"
    $('#days').html(days);
    $('#hours').html(hours);
    $('#minutes').html(minutes);
    $('#seconds').html(seconds);
    
    // If the count down is finished, write some text
    if (distance < 0) {
        clearInterval(x);
        $('.countdown-period').html('About to Wed');
        showAjax('', 'programme.html', 'our_page');
    }
}, 1000);

function toggleMenu () {
    $('.navbar-collapse').toggle(500);
}

function pageLoader () {
    $('.preloader').hide();
}

function loadImages () {
    var images = 46;
    var thumbnail;

    for(var x= 1; x <= images; x++){
        thumbnail = `
            <a class="example-image-link col-6 px-0" href="/img/story/${x}.jpeg" data-lightbox="example-set"><img class="example-image" src="/img/story/${x}.jpeg" alt=""/></a>
        `;
        $('#picture_frame').append(thumbnail);
    }
}