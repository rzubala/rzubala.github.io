$(function() {
    var $menu = $("#sidebar-wrapper");
    var $toggle = $("#menu-toggle");

    function setMenu(open) {
        $menu.toggleClass("active", open);
        $toggle.attr("aria-expanded", String(open));
    }

    $toggle.click(function() {
        setMenu(true);
        $("#menu-close").focus();
    });
    $("#menu-close").click(function() {
        setMenu(false);
        $toggle.focus();
    });
    $menu.find("a").click(function() {
        setMenu(false);
    });
    $(document).keydown(function(e) {
        if (e.which === 27 && $menu.hasClass("active")) {
            setMenu(false);
            $toggle.focus();
        }
    });

    $(window).scroll(function() {
        $("#to-top").toggle($(window).scrollTop() > 250);
    });
});
