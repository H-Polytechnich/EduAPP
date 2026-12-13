 // image changing every few seconds function
 var slideIndex = 0;
            showSlides();

            function showSlides() {
                var slides = document.getElementsByClassName("mySlides");

                // Hide all slides
                for (var i = 0; i < slides.length; i++) {
                    slides[i].style.display = "none";
                }

                // Show the current slide
                slideIndex++;
                if (slideIndex > slides.length) {
                    slideIndex = 1;
                }
                slides[slideIndex - 1].style.display = "block";

                // Repeat the slideshow every 3 seconds
                setTimeout(showSlides, 3000);
            }

            function changeParg() {
  document.getElementById("changeBtn").innerHTML = "Lets Start Learning So get Ready";
}