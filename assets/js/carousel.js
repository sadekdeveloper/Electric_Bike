$(function () {
    var owl = $('.products-con .owl-carousel');
    owl.owlCarousel({
        center: true,
        margin: 30,
        nav: false,
        loop: true,
        dots: true,
        autoplay: true,
        autoplayTimeout: 4500,
        responsive: {
            0: {
                items: 1
            },
            576: {
                items: 1
            },
            768: {
                items: 2
            },
            992: {
                items: 3
            },
            1200: {
                items: 3
            }
        }
    })
})
$(function () {
    var owl = $('.client-reviews-con .owl-carousel');
    owl.owlCarousel({
        margin: 30,
        nav: false,
        loop: true,
        dots: true,
        autoplay: true,
        autoplayTimeout: 4500,
        responsive: {
            0: {
                items: 1
            },
            576: {
                items: 1
            },
            768: {
                items: 2
            },
            992: {
                items: 3
            }
        }
    })
})
$(function () {
    var owl = $('.real-reviews-con .owl-carousel');
    owl.owlCarousel({
        margin: 30,
        nav: false,
        loop: true,
        dots: true,
        autoplay: true,
        autoplayTimeout: 4500,
        responsive: {
            0: {
                items: 1
            },
            576: {
                items: 1
            },
            768: {
                items: 2
            },
            992: {
                items: 2
            }
        }
    })
})
$(function () {
    var owl = $('.safety-first-con3 .owl-carousel');
    owl.owlCarousel({
        margin: 30,
        nav: false,
        loop: true,
        dots: true,
        autoplay: true,
        autoplayTimeout: 4500,
        responsive: {
            0: {
                items: 1
            },
            576: {
                items: 2
            },
            768: {
                items: 3
            },
            992: {
                items: 4
            }
        }
    })
})
$(function () {
    var owl = $('.products-con.powerful-bikes-con .owl-carousel');
    owl.owlCarousel({
        center: true,
        margin: 10,
        nav: false,
        loop: true,
        dots: true,
        autoplay: true,
        autoplayTimeout: 4500,

        responsive: {
            0: {
                items: 1,
                center: false
            },
            576: {
                items: 1,
                center: false,
                margin: 0,
            },
            768: {
                items: 2,
                center: false
            },
            992: {
                items: 3,
                center: true
            },
            1200: {
                items: 3,
                center: true
            }
        }
    });
});


// photo gallery script
$(document).on('click', '[data-target="#lightbox"]', function () {
    var $lightbox = $('#lightbox'),
        $img = $(this).find('img'),
        src = $img.attr('src'),
        alt = $img.attr('alt'),
        css = {
            'maxWidth': $(window).width() - 100,
            'maxHeight': $(window).height() - 100
        };
    $lightbox.find('img').attr('src', src).attr('alt', alt).css(css);
}).on('shown.bs.modal', '#lightbox', function () {
    var $img = $(this).find('img');
    $(this).find('.modal-dialog').css({
        'width': $img.width()
    });
    $(this).find('.close').removeClass('hidden');
});

// photo gallery script
if ($('#popupImage').length) {
    var images = [ /*...*/
            "assets/images/gallery-img1.jpg",
            "assets/images/gallery-img2.jpg",
            "assets/images/gallery-img3.jpg",
            "assets/images/gallery-img4.jpg",
            "assets/images/gallery-img5.jpg",
            "assets/images/gallery-img6.jpg",
            "assets/images/gallery-img7.jpg",
        ],
        currentIndex = 0;

    $(document).on('click', '#popupImage', function () {
        $(this).attr('src', images[currentIndex]);
        currentIndex = (currentIndex + 1) % images.length;
    });
}

// MATCHING FILTER JQUERY
$(function () {
    $("#rangeMiles").on("input", function () {
        $("#rangeVal").text("12-" + $(this).val() + "+");
    });
    $("#torque").on("input", function () {
        $("#torqueVal").text($(this).val() + " NM");
    });
    $("#load").on("input", function () {
        $("#loadVal").text($(this).val() + " LB");
    });
    $("#height").on("input", function () {
        $("#heightVal").text($(this).val() + "\"");
    });
    $(".class-btn").click(function () {
        $(".class-btn").removeClass("active");
        $(this).addClass("active");
    });
    $(".show-btn").click(function () {
        let data = {
            range: $("#rangeMiles").val(),
            torque: $("#torque").val(),
            load: $("#load").val(),
            height: $("#height").val(),
            class: $(".class-btn.active").data("class"),
            battery: $("#battery").is(":checked")
        };
        console.log(data);
        alert("Filters Applied ✔\nCheck console for values");
    });
});

// matching filter js

const sliders = document.querySelectorAll('input[type="range"]');

sliders.forEach(slider => {
    updateSlider(slider);

    slider.addEventListener('input', function () {
        updateSlider(this);
        updateValueText(this);
    });
});

function updateSlider(slider) {
    const min = slider.min;
    const max = slider.max;
    const val = slider.value;

    const percent = ((val - min) / (max - min)) * 100;

    slider.style.background = `linear-gradient(to right,
        #eb7a02 0%,
        #eb7a02 ${percent}%,
        #ededed ${percent}%,
        #ededed 100%)`;
}

function updateValueText(slider) {
    if (slider.id === "rangeMiles") {
        document.getElementById("rangeVal").innerText = `12-${slider.value}+`;
    }
    if (slider.id === "torque") {
        document.getElementById("torqueVal").innerText = `${slider.value} NM`;
    }
    if (slider.id === "load") {
        document.getElementById("loadVal").innerText = `${slider.value} LB`;
    }
    if (slider.id === "height") {
        document.getElementById("heightVal").innerText = `${slider.value.replace('.', "'")}\"`;
    }
}
// range calculator form js
$(function () {

    $('.pill-btn').click(function () {
        $(this).siblings().removeClass('active');
        $(this).addClass('active');
    });

    $('#calculate').click(function () {

        var distance = parseFloat($('#distance').val());
        var weight = parseFloat($('#weight').val());

        var terrain = $('.pill-group[data-group="terrain"] .active').data('value');
        var temp = $('.pill-group[data-group="temp"] .active').data('value');
        var assist = parseFloat($('#assist').val());

        // base formula
        var baseRange = 50;

        var weightFactor = 180 / weight;

        var total = baseRange * terrain * temp * assist * weightFactor;

        total = Math.round(total);

        $('#result').text(total);
    });

});
// Book Free Ride JS
$(function () {

    $('#bookSlot').click(function () {

        var store = $('#store').val();
        var height = $('#height').val();
        var date = $('#date').val();
        var waiver = $('#waiver').is(':checked');

        if (store === '' || height === '' || date === '') {
            alert('Please fill all fields');
            return;
        }

        if (!waiver) {
            alert('Please agree to the waiver');
            return;
        }

        // SUCCESS (Dummy booking)
        $('.success-msg').fadeIn();

        // Optional: clear form
        $('#store').val('');
        $('#height').val('');
        $('#date').val('');
        $('#waiver').prop('checked', false);
    });

});

// financing payment calculator

$(function () {

    function updateCalculator() {
        let price = parseFloat($('#bikePrice').val());

        if (isNaN(price) || price <= 0) {
            $('#monthlyPayment').text('$0.00');
            $('#totalAmount').text('$0.00');
            return;
        }

        let months = 12;
        let monthly = price / months;

        // Formatting
        let monthlyFormatted = '$' + monthly.toFixed(2);
        let totalFormatted = '$' + price.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

        $('#monthlyPayment').text(monthlyFormatted);
        $('#totalAmount').text(totalFormatted);
    }

    // Initial calculation
    updateCalculator();

    // On price change
    $('#bikePrice').on('input', function () {
        updateCalculator();
    });

});
// REGISTER YOUR BIKE JS CODE

$(function () {

    $('#chooseFileBtn').on('click', function () {

        // Create a fresh file input every click (prevents browser lag)
        const tempInput = document.createElement('input');
        tempInput.type = 'file';
        tempInput.style.display = 'none';

        document.body.appendChild(tempInput);

        tempInput.addEventListener('change', function () {
            const fileName = this.files.length ? this.files[0].name : 'No File Chosen';
            $('#file-name').text(fileName);
            document.body.removeChild(tempInput); // cleanup
        });

        tempInput.click(); // direct user-triggered open
    });


    $('#bikeRegisterForm').on('submit', function (e) {
        e.preventDefault();
        alert('Warranty Registered Successfully!');
    });

});
$(function () {

    $('#scheduleRideForm').on('submit', function (e) {
        e.preventDefault();

        if (!$('#waiverCheck').is(':checked')) {
            alert('Please agree to the waiver before booking.');
            return;
        }

        alert('Your test ride has been booked successfully!');
    });

});
// copy and share js
$(function () {
    // Copy Link Function
    $("#copyLink").click(function (e) {
        e.preventDefault();

        var link = window.location.href;

        // Temporary input create
        var tempInput = $("<input>");
        $("body").append(tempInput);
        tempInput.val(link).select();
        document.execCommand("copy");
        tempInput.remove();

        alert("Link copied successfully!");
    });

    // Share Function
    $("#shareLink").click(function (e) {
        e.preventDefault();

        var link = window.location.href;

        if (navigator.share) {
            navigator.share({
                title: document.title,
                url: link
            });
        } else {
            // Fallback (WhatsApp Share Example)
            window.open("https://wa.me/?text=" + encodeURIComponent(link), "_blank");
        }
    });

});
$(function () {

    $("#shareLink2").click(function (e) {
        e.preventDefault();

        var link = window.location.href;

        // If browser supports native share (mostly mobile)
        if (navigator.share) {
            navigator.share({
                title: document.title,
                text: "Check this link:",
                url: link
            }).catch(function (error) {
                console.log("Sharing failed", error);
            });
        } else {
            // Fallback: Open share options (WhatsApp example)
            var shareUrl = "https://wa.me/?text=" + encodeURIComponent(link);
            window.open(shareUrl, "_blank");
        }

    });

});
// heart icon js

$(function () {

    // Wishlist (multiple)
    $(document).on("click", ".wishlistBtn", function (e) {
        e.preventDefault();

        $(this).toggleClass("active");

        if ($(this).hasClass("active")) {
            alert("Added to Wishlist ❤️");
        } else {
            alert("Removed from Wishlist");
        }
    });


    // Compare (multiple)
    $(document).on("click", ".compareBtn", function (e) {
        e.preventDefault();

        alert("Added to Compare 🔄");
    });

});