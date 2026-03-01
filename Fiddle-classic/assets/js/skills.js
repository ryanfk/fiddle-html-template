(function ($) {
    
    "use strict";
    
    /* ---------------------------------------------
               Skills Animaion
    --------------------------------------------- */

    var skillsDiv = $('#skills');
    var a = 0;
    $(window).on('scroll', function () {
        var winT = $(window).scrollTop(),
            winH = $(window).height(),
            skillsT = skillsDiv.offset().top;
        if (winT + winH > skillsT) {
            if (a == 0) { // Start Animation 
                $('.skillbar').each(function () {
                    $(this).find('.skillbar-bar').animate({
                        width: $(this).attr('data-percent')
                    }, 2000);
                });
                $('.skills-title .count').each(function () {
                    var $this = $(this),
                        countTo = $this.attr('data-percent');
                    $({
                        countNum: $this.text()
                    }).animate({
                            countNum: countTo
                        },

                        {

                            duration: 2000,
                            easing: 'swing',
                            step: function () {
                                $this.text(Math.floor(this.countNum) + '%');
                            },
                            complete: function () {
                                $this.text(this.countNum + '%');
                            }

                        });
                });
            }
            a = 1;
        }
    });
    
})(jQuery);
