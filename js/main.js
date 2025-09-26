// Bom ==> Browser object Model
// Window

// var w= window.innerWidth;
// var w= screen.Width;
// var w= screen.availWidth;
// var h= window.innerHeight;
// var h= screen.availHeight;
// var h= screen.Height;

// document.querySelector("#demo").innerHTML= " your width is " +w+ "your height is " +h;


// ---------------------------------------------------------------------------------------
// ---------------------------------------------------------------------------------------
// ---------------------------------------------------------------------------------------


// scrollY


window.addEventListener("scroll", function () {
    var scrollvalue = this.window.scrollY;
    var navbar = this.document.querySelector(".navbar")
    if (scrollvalue > 300) {
        navbar.setAttribute("class", "navbar navbar-expand-lg navbar-dark bg-primary")

    } else {
        navbar.setAttribute("class", "navbar navbar-expand-lg navbar-light bg-danger");
    }

});