(function ($) {
    "use strict";


    /* ---------------------------------------------
        Loader Animaion
    --------------------------------------------- */
    window.addEventListener('load', function () {
        $('.loader').fadeOut('slow', function () {
            $(this).remove();
            $('body').fadeIn(1000);
        });
    }, false);


    $(document).ready(function () {

        /* ---------------------------------------------
            Menu - Clickable
        --------------------------------------------- */
        var menuBt = $('.bt-menu'); // toggle menu
        menuBt.on('click', function () {
            $(this).toggleClass('open');
            $(".header-place nav").slideToggle("fast");
        });

        $(function () {
            function doneResizing() {
                var menuLi = $('li'); // open and close submenus
                if (Modernizr.mq('screen and (max-width:768px)')) {
                    menuLi.off('click'); //Remove all previous event listeners
                    menuLi.on('click', function (e) {
                        $(this).toggleClass('li-onclc');
                        $(this).children('.hvr-children').slideToggle(200);
                        $(this).children('li').find('.hvr-children').hide();
                        e.stopPropagation();
                    });
                } else {
                    menuLi.off('click');
                    $('.hvr-children').removeAttr('style'); // Remove Style dropdown on click in Desktop
                    $('.header-place nav').removeAttr('style'); // Remove Style js Menu in Desktop
                }

            }

            var id;
            $(window).resize(function () {
                clearTimeout(id);
                id = setTimeout(doneResizing, 0); // Reset to Default Click Function
            });

            doneResizing();

        });

        /* ---------------------------------------------
            Portfolio Layout And Filters
        --------------------------------------------- */
        var layoutMode = $('#grid-container'); // portfolio/blog container
        layoutMode.cubeportfolio({
            loadMore: '#more-projects',
            filters: '#filters-container',
            search: '#js-search-blog-posts',
            sortToPreventGaps: true,
            layoutMode: (layoutMode.data('layoutmode') == null) ? 'grid' : layoutMode.data('layoutmode'),
            mediaQueries: [{
                width: 1500,
                cols: (layoutMode.data('large-desktop') == null) ? 4 : layoutMode.data('large-desktop')
                    }, {
                width: 1100,
                cols: (layoutMode.data('medium-desktop') == null) ? 3 : layoutMode.data('medium-desktop')
                    }, {
                width: 600,
                cols: (layoutMode.data('tablet') == null) ? 2 : layoutMode.data('tablet')
                    }, {
                width: 480,
                cols: (layoutMode.data('mobile') == null) ? 1 : layoutMode.data('mobile')
                }],
            defaultFilter: '*',
            animationType: layoutMode.data( 'animationtype' ),
            gapHorizontal: (layoutMode.data('gaphorizontal') == null) ? 0 : layoutMode.data('gaphorizontal'),
            gapVertical: (layoutMode.data('gapvertical') == null) ? 0 : layoutMode.data('gapvertical'),
            gridAdjustment: 'responsive',
            displayType: 'default',
            displayTypeSpeed: 100,
            lightboxDelegate: '.cbp-lightbox',
            lightboxGallery: true,
            lightboxTitleSrc: 'data-title',
            lightboxCounter: '<div class="cbp-popup-lightbox-counter">{{current}} of {{total}}</div>',
            plugins: {
                loadMore: {
                    selector: '#more-projects',
                    action: 'click', //Set auto for loadmore on scroll
                    loadItems: 2,
                }
            },
            // singlePage popup
            singlePageDelegate: '.cbp-singlePage',
            singlePageDeeplinking: true,
            singlePageStickyNavigation: true,
            singlePageCounter: '<div class="cbp-popup-singlePage-counter">{{current}} of {{total}}</div>',
            singlePageCallback: function (url, element) {
                var t = this;

                $.ajax({
                        url: url,
                        type: 'GET',
                        dataType: 'html',
                        timeout: 500
                    })
                    .done(function (result) {
                        t.updateSinglePage(result);
                    })
                    .fail(function () {
                        t.updateSinglePage('AJAX Error! Please refresh the page!');
                    });
            },
        });


        /*---------------------------------------
            Owl Carousel
        ---------------------------------------*/
        var owlSld = $('.slider'); // full width slider
        var owlClients = $('.clients-slider'); // clients slider


        /*- Full Slider -*/
        owlSld.owlCarousel({
            animateIn: 'fadeIn',
            animateOut: 'fadeOut',
            items: 3, // set number of items
            loop: true,
            autoWidth: false,
            autoplay: true,
            autoplaySpeed: 2000,
            autoplayTimeout: 5000,
            touchDrag: true,
            mouseDrag: false,
            responsive: {
                0: {
                    items: 1
                },
                600: {
                    items: 1
                },
                1000: {
                    items: 1
                }
            }
        });


        /*- Clients -*/
        owlClients.owlCarousel({
            loop: true,
            center: true,
            margin: 120,
            autoWidth: true,
            autoplay: true,
            autoplaySpeed: 2000,
            autoplayTimeout: 5000,
        });


        /*---------------------------------------
            Services
        ---------------------------------------*/
        var servFdd = $('.services-col'); // services hover active
        servFdd.hover(
            function () {
                $('.services-col.active').removeClass('active');
                $(this).closest('.services-col').addClass('active');
            }
        );
        
        
        /*---------------------------------------
            Contact Js
        ---------------------------------------*/
        $("#submit_btn").on('click', function () {

            var proceed = true;
            //simple validation at client's end
            //loop through each field and we simply change border color to red for invalid fields       
            $("#contact_form input[required=true], #contact_form textarea[required=true]").each(function () {
                $(this).css('border-color', '');
                if (!$.trim($(this).val())) { //if this field is empty 
                    $(this).css('border-color', 'red'); //change border color to red   
                    proceed = false; //set do not proceed flag
                }
                //check invalid email
                var email_reg = /^([\w-\.]+@([\w-]+\.)+[\w-]{2,4})?$/;
                if ($(this).attr("type") == "email" && !email_reg.test($.trim($(this).val()))) {
                    $(this).css('border-color', 'red'); //change border color to red   
                    proceed = false; //set do not proceed flag              
                }
            });

            if (proceed) //everything looks good! proceed...
            {
                //get input field values data to be sent to server
                var post_data = {
                    'user_name': $('input[name=name]').val(),
                    'user_email': $('input[name=email]').val(),
                    'msg': $('textarea[name=message]').val()
                };

                //Ajax post data to server
                $.post('contact.php', post_data, function (response) {
                    if (response.type == 'error') { //load json data from server and output message     
                        var output = '<div class="error">' + response.text + '</div>';
                    } else {
                        var output = '<div class="success">' + response.text + '</div>';
                        //reset values in all input fields
                        $("#contact_form #contact_form textarea").val('');
                        $("#contact_form #contact_body #contact_results"); //hide form after success

                    }
                    $("#contact_form #contact_results").hide().html(output).slideDown(0);
                }, 'json');
            }
        });
        // Touch Animation Activator Mobile or Tablet
        document.addEventListener("touchstart", function () {}, true);
    });

})(jQuery);


/* ---------------------------------------------
                Map Styles
--------------------------------------------- */
function initMap() {
    // Styles a map in night mode.
    map = new google.maps.Map(document.getElementById('map'), {
        center: {
            lat: 40.674,
            lng: -73.945,
        },
        scrollwheel: !1,
        panControl: !1,
        scaleControl: !1,
        zoom: 9,
        styles: [
            {
                elementType: 'geometry',
                stylers: [{
                    color: '#2a2a2a'
                }]
            },
            {
                elementType: 'labels.text.stroke',
                stylers: [{
                    color: '#242f3e'
                }]
            },
            {
                elementType: 'labels.text.fill',
                stylers: [{
                    color: '#dddddd'
                }]
            },
            {
                featureType: 'administrative.locality',
                elementType: 'labels.text.fill',
                stylers: [{
                    color: '#dddddd'
                }]
            },
            {
                featureType: 'poi',
                elementType: 'labels.text.fill',
                stylers: [{
                    color: 'transparent'
                }]
            },
            {
                featureType: 'poi.park',
                elementType: 'geometry',
                stylers: [{
                    color: '#2a2a2a'
                }]
            },
            {
                featureType: "all",
                elementType: "labels.icon",
                stylers: [
                    {
                        color: "#979897"
                    },
                    {
                        lightness: 50
                    },
                    {
                        visibility: "off"
                    }]
              },
            {
                featureType: 'poi.park',
                elementType: 'labels.text.fill',
                stylers: [{
                    color: 'transparent'
                }]
            },
            {
                featureType: 'road',
                elementType: 'geometry',
                stylers: [{
                    color: '#2f2f2f'
                }]
            },
            {
                featureType: 'road',
                elementType: 'geometry.stroke',
                stylers: [{
                    color: 'transparent'
                }]
            },
            {
                featureType: 'road',
                elementType: 'labels.text.fill',
                stylers: [{
                    color: 'transparent'
                }]
            },
            {
                featureType: 'road.highway',
                elementType: 'geometry',
                stylers: [{
                    color: '#2f2f2f'
                }]
            },
            {
                featureType: 'road.highway',
                elementType: 'geometry.stroke',
                stylers: [{
                    color: 'transparent'
                }]
            },
            {
                featureType: 'road.highway',
                elementType: 'labels.text.fill',
                stylers: [{
                    color: 'transparent'
                }]
            },
            {
                featureType: 'transit',
                elementType: 'geometry',
                stylers: [{
                    color: '#2f2f2f'
                }]
            },
            {
                featureType: 'transit.station',
                elementType: 'labels.text.fill',
                stylers: [{
                    color: '#414141'
                }]
            },
            {
                featureType: 'water',
                elementType: 'geometry',
                stylers: [{
                    color: '#1b1b1b'
                }]
            },
            {
                featureType: 'water',
                elementType: 'labels.text.fill',
                stylers: [{
                    color: '#515c6d'
                }]
            },
            {
                featureType: 'water',
                elementType: 'labels.text.stroke',
                stylers: [{
                    color: '#17263c'
                }]
            }
          ]
    });
    var marker = new google.maps.Marker({
        position: {
            lat: 40.674,
            // Set your Latitude and Longtitude Here
            lng: -73.945
        },
        map: map,
        draggable: false
    });
};
