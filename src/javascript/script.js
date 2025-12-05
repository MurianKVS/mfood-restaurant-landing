$(document).ready(function(){
    const sections = $('section');
    const navItens = $('.nav-item');

    $(window).on('scroll', function() {
        const header = $('.custom-navbar');
        const scrollPosition = $(window).scrollTop();
        
        if(scrollPosition <= 0){
            header.css('box-shadow', 'none')
        } else {
            header.css('box-shadow', '5px 1px 5px rgba(233, 162, 9, 0.3)')
        };

        let activeSectionIndex = 0;

        sections.each(function(i)  {
            const section = $(this);
            const sectionTop = section.offset().top - header.outerHeight();
            const sectionBottom = sectionTop + section.outerHeight();

            if(scrollPosition >= sectionTop && scrollPosition < sectionBottom){
                activeSectionIndex = i;
                return false;
            }
        });

        navItens.removeClass('active');
        $(navItens[activeSectionIndex]).addClass('active');
    });

    ScrollReveal().reveal('#cta', {
        origin: 'left',
        duration: 1750,
        distance: '20%'
    });

    ScrollReveal().reveal('.dish', {
        origin: 'left',
        duration: 2000,
        distance: '20%'
    });

    ScrollReveal().reveal('#testimonial_chef', {
        origin: 'left',
        duration: 2000,
        distance: '20%'
    });

    ScrollReveal().reveal('.feedback', {
        origin: 'right',
        duration: 2000,
        distance: '20%'
    });
});