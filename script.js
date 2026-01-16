const ratings = document.querySelectorAll(".rating-btn");
const submitBtn = document.querySelector(".btn-submit");
const results = document.getElementById("results");

let selectedRating = null; 

ratings.forEach(rating =>{
    rating.addEventListener("click", ()=>{
    removeRatings();

      rating.classList.add("active");
        //removes warning after selected
      warning.classList.remove("display");

      selectedRating = rating.dataset.value;

    if ( selectedRating == "1")
{ results.innerHTML = "You selected 1 out of 5"};

    if ( selectedRating == "2")
{ results.innerHTML = "You selected 2 out of 5"};

    if ( selectedRating == "3")
{ results.innerHTML = "You selected 3 out of 5"};

    if ( selectedRating == "4")
{ results.innerHTML = "You selected 4 out of 5"};

    if ( selectedRating == "5")
{ results.innerHTML = "You selected 5 out of 5"};


    });
});


function removeRatings() {
    ratings.forEach(rating =>{
    rating.classList.remove("active");
});
}

// Submit Button 
const warning = document.querySelector(".warning");
const popUp = document.querySelector(".popup");

submitBtn.addEventListener("click", ()=>{
    if (!selectedRating) {
        warning.classList.add("display");
        return;
    }
    popUp.classList.add("rise");

});
// Results Message

if ( selectedRating = "1")
{ results.innerHTML = "You selected 1 out of 5"};
if ( selectedRating = "2")
{ results.innerHTML = "You selected 2 out of 5"};
if ( selectedRating = "3")
{ results.innerHTML = "You selected 3 out of 5"};
if ( selectedRating = "4")
{ results.innerHTML = "You selected 4 out of 5"};
if ( selectedRating = "5")
{ results.innerHTML = "You selected 5 out of 5"};