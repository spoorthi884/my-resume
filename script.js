$(function () {
  // 1. Highlight the current page in the menu
  var page = location.pathname.split("/").pop() || "index.html";
  $(".links a").each(function () {
    if ($(this).attr("href") === page) $(this).addClass("active");
  });

  // 2. Mobile menu
  $("#menuBtn").on("click", function () { $(".links").toggleClass("open"); });

  // 3. Dark / light theme (remembered)
  if (localStorage.getItem("theme") === "light") $("body").addClass("light");
  $("#themeBtn").on("click", function () {
    $("body").toggleClass("light");
    localStorage.setItem("theme", $("body").hasClass("light") ? "light" : "dark");
  });

  // 4. Typing effect with changing roles
  var roles = ["Web Developer", "Problem Solver", "Tech Enthusiast", "Lifelong Learner"];
  var r = 0, c = 0, del = false;
  function type() {
    var word = roles[r];
    $("#typing").text(word.substring(0, c));
    if (!del && c < word.length) { c++; setTimeout(type, 110); }
    else if (!del) { del = true; setTimeout(type, 1200); }
    else if (c > 0) { c--; setTimeout(type, 60); }
    else { del = false; r = (r + 1) % roles.length; setTimeout(type, 300); }
  }
  if ($("#typing").length) type();

  // 5. Reveal on scroll, skill bars and counters
  function onScroll() {
    var top = $(window).scrollTop(), view = top + $(window).height();
    $(".reveal").each(function () {
      if ($(this).offset().top < view - 60) $(this).addClass("show");
    });
    $(".bar span:not(.done)").each(function () {
      if ($(this).offset().top < view - 20) {
        $(this).addClass("done").animate({ width: $(this).data("level") + "%" }, 1200);
      }
    });
    $(".count:not(.done)").each(function () {
      if ($(this).offset().top < view - 20) {
        var el = $(this).addClass("done"), end = +el.data("count");
        $({ n: 0 }).animate({ n: end }, { duration: 1500, step: function () { el.text(Math.floor(this.n)); }, complete: function () { el.text(end); } });
      }
    });
    // 6. Scroll progress bar and back-to-top button
    var h = $(document).height() - $(window).height();
    $("#progress").css("width", (h > 0 ? top / h * 100 : 0) + "%");
    $("#topBtn").toggle(top > 300);
  }
  $(window).on("scroll resize", onScroll);
  onScroll();
  $("#topBtn").on("click", function () { $("html,body").animate({ scrollTop: 0 }, 600); });

  // 7. Print / save resume as PDF
  $("#printBtn").on("click", function () { window.print(); });

  // 8. Contact form validation and output
  function safe(t) { return $("<div>").text(t).html(); }
  $("#contactForm").on("submit", function (e) {
    e.preventDefault();
    var name = $("#name").val().trim(), email = $("#email").val().trim(), msg = $("#message").val().trim();
    var ok = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
    if (!name || !ok || !msg) {
      $("#output").empty();
      $("#msg").css("color", "#ef4444").text("⚠ Please fill all fields with a valid email.");
    } else {
      $("#msg").css("color", "#22c55e").text("✅ Thank you, " + name + "! Your message was submitted.");
      $("#output").hide().html("<h3>Submitted Details</h3><p><b>Name:</b> " + safe(name) +
        "</p><p><b>Email:</b> " + safe(email) + "</p><p><b>Message:</b> " + safe(msg) + "</p>").slideDown(400);
      this.reset();
    }
  });
});
