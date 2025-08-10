$(function(){
    $('.animate').scrolla({
        moblie: true,
        once:true,
    })
});

$(document).on('click','a[href="#"]', function(e){
    e.preventDefault()
})

$(function(){
    Splitting();
});

$(window).on('load',function(){
    $('.part1 .main .imgPage').slick({
        arrows: false,  //화살표
        dots: true, //인디케이트 해제
        fade: false,
        speed: 800, // 전환 속도
        cssEase: 'ease-in-out',
        autoplay:true, //자동재생
        autoplaySpeed: 4000, //재생시간
        pauseOnHover: false,
        pauseOnFocus: false,   
    });   
});

/*a 클릭시 위로 튕김현상제거*/
$(document).on('click','a[href="#"]', function(e){
    e.preventDefault();
})

$(function(){
    $('header .inner ul li').on('mouseenter focus', function(){
        let gnbIndex = $('header .inner ul li').index($(this));
        //alert(gnbIndex)
        //console.log(gnbIndex);
        $('header .outer ul').removeClass('on');
        $('header .outer ul:eq('+ gnbIndex +')').addClass('on');
    });
    $('header').on('mouseleave blur', function(){
        $('header .outer ul').removeClass('on');
    });
});

$(window).on('scroll resize',function(){
    scrollTop = $(document).scrollTop()
    fixHeader()
    fixTab()
    fixTab2()
    fixTab3()

    function fixHeader(){
        if(scrollTop>80){
            $('header').addClass('on');
        }else{
            $('header').removeClass('on')
        }
    }

    function fixTab(){
        if(scrollTop>30){
            $('.part1 .main .tabBar').addClass('on');
        }
        else{
            $('.part1 .main .tabBar').removeClass('on')
        }
    }

    function fixTab2(){
        if(scrollTop>0){
            $('.part1 .main .tabBar ul li').removeClass('on');
            $('.part1 .main .tabBar ul li:eq(0)').addClass('on');
        }
        if(scrollTop>2000){
            $('.part1 .main .tabBar ul li').removeClass('on');
            $('.part1 .main .tabBar ul li:eq(1)').addClass('on');
        }
        if(scrollTop>3500){
            $('.part1 .main .tabBar ul li').removeClass('on');
            $('.part1 .main .tabBar ul li:eq(2)').addClass('on');
        }
        if(scrollTop>5500){
            $('.part1 .main .tabBar ul li').removeClass('on');
            $('.part1 .main .tabBar ul li:eq(3)').addClass('on');
        }
        if(scrollTop>6000){
            $('.part1 .main .tabBar ul li').removeClass('on');
            $('.part1 .main .tabBar ul li:eq(4)').addClass('on');
        }
    }

    function fixTab3(){
        if(scrollTop>0){
            $('.part1 .main .tabBar ul').addClass('on')
        }
        if(scrollTop>100){
            $('.part1 .main .tabBar ul').removeClass('on')
        }
        if(scrollTop>2000){
            $('.part1 .main .tabBar ul').addClass('on')
        }
        if(scrollTop>3500){
            $('.part1 .main .tabBar ul').removeClass('on')
        }
        if(scrollTop>6500){
            $('.part1 .main .tabBar ul').addClass('on')
        }
    }
})

$(function (){
    $('.gnbBtn').on('click',function(){
        $('nav.gnb').toggleClass('on');
    })
});

$(function () {
    $('header .inner .language_mo').on('click', function () {
        $('.mo').toggleClass('on');
        $(this).toggleClass('on');
        $('header').toggleClass('in');
        $('header .inner').toggleClass('on');
    });
});

$(function () {
    $('.mo .list .innerList1 > li:eq(0)').on('click', function () {
        $('.mo .list .innerList1 > li:eq(0)').toggleClass('on');
        $('.mo .list .innerList1 > li:eq(1)').removeClass('on');
        $('.mo .list .innerList1 > li:eq(2)').removeClass('on');
        $('.mo .list .innerList1 > li:eq(3)').removeClass('on');
    });
    $('.mo .list .innerList1 > li:eq(1)').on('click', function () {
        $('.mo .list .innerList1 > li:eq(0)').removeClass('on');
        $('.mo .list .innerList1 > li:eq(1)').toggleClass('on');
        $('.mo .list .innerList1 > li:eq(2)').removeClass('on');
        $('.mo .list .innerList1 > li:eq(3)').removeClass('on');
    });
    $('.mo .list .innerList1 > li:eq(2)').on('click', function () {
        $('.mo .list .innerList1 > li:eq(0)').removeClass('on');
        $('.mo .list .innerList1 > li:eq(1)').removeClass('on');
        $('.mo .list .innerList1 > li:eq(2)').toggleClass('on');
        $('.mo .list .innerList1 > li:eq(3)').removeClass('on');
    });
    $('.mo .list .innerList1 > li:eq(3)').on('click', function () {
        $('.mo .list .innerList1 > li:eq(0)').removeClass('on');
        $('.mo .list .innerList1 > li:eq(1)').removeClass('on');
        $('.mo .list .innerList1 > li:eq(2)').removeClass('on');
        $('.mo .list .innerList1 > li:eq(3)').toggleClass('on');
    });
});
