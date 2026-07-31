let reviews = [];
let editIndex = -1;
let selectedRating = 5;
let selectedEmoji = null;
const form = document.getElementById("reviewForm");
const divsContainer = document.getElementById("divsContainer");
const submitBtn = document.getElementById("submitBtn");
const reviewCount = document.getElementById("reviewCount");
const emojiBar = document.getElementById("emojiBar");
const starsContainer = document.getElementById("starInput");
const stars = starsContainer.querySelectorAll(".star");
stars.forEach((star, index) => {
    star.addEventListener("click", () => {
        selectedRating = index + 1;
        updateStarInputUI(selectedRating);
    });
    star.addEventListener("mouseover", () => {
        updateStarInputUI(index + 1);
    });
});
starsContainer.addEventListener("mouseleave", () => {
    updateStarInputUI(selectedRating);
});
function updateStarInputUI(rating) {
    stars.forEach((star, i) => {
        if (i < rating) {
            star.classList.remove("far");
            star.classList.add("fas");
        } else {
            star.classList.remove("fas");
            star.classList.add("far");
        }
    });
}
updateStarInputUI(5);
emojiBar.addEventListener("click", function(e) {
    if (e.target.tagName === 'SPAN' && e.target.dataset.emoji) {
        selectedEmoji = e.target.dataset.emoji;
    }
});
form.addEventListener("submit", function(e) {
    e.preventDefault();
    let name = document.getElementById("userName").value.trim();
    let reviewText = document.getElementById("userReview").value.trim();

    if(name === "" || reviewText === "") {
        alert("All fields are required");
        return;
    }
    let reviewObj = {
        name: name,
        text: reviewText,
        rating: selectedRating,
        reaction: selectedEmoji,
        avatar: `https://i.pravatar.cc/150?u=${Math.random()}`
    };
    if(editIndex === -1) {
        reviews.push(reviewObj);
    } else {
        reviews[editIndex] = reviewObj;
        editIndex = -1;
        submitBtn.textContent = "Write Review";
        submitBtn.classList.replace('btn-success', 'btn-dark');
    }
    selectedEmoji = null;
    selectedRating = 5;
    updateStarInputUI(5);
    showReviews();
    form.reset();
});
function showReviews() {
    divsContainer.innerHTML = "";
    reviewCount.textContent = `${reviews.length} Reviews`;
    reviews.forEach((item, index) => {
        let starsHTML = '';
        for (let i = 1; i <= 5; i++) {
            starsHTML += (i <= item.rating) ? '<i class="fas fa-star me-1"></i>' : '<i class="far fa-star me-1"></i>';
        }
        let reactionHTML = item.reaction ? `<span class="ms-2 fs-6">${item.reaction}</span>` : '';
        divsContainer.innerHTML += `
            <div class="d-flex align-items-start gap-3 py-3 border-bottom">
                <img src="${item.avatar}" alt="${item.name}" class="user-avatar shadow-sm">
                <div class="flex-grow-1">
                    <div class="d-flex justify-content-between align-items-center mb-1">
                        <h6 class="fw-bold mb-0 text-dark">${item.name}</h6>
                        <div>
                            <button class="btn btn-sm btn-link text-warning p-0 me-2 text-decoration-none" onclick="editReview(${index})">Edit</button>
                            <button class="btn btn-sm btn-link text-danger p-0 text-decoration-none" onclick="deleteReview(${index})">Delete</button>
                        </div>
                    </div>
                    <div class="text-dark mb-2" style="font-size: 0.8rem;">
                        ${starsHTML} ${reactionHTML}
                    </div>
                    <p class="text-secondary mb-2" style="line-height: 1.5; font-size: 0.95rem;">
                        ${item.text}
                    </p>
                    <div class="d-flex gap-4">
                        <span class="action-btn">Like</span>
                        <span class="action-btn">Reply</span>
                    </div>
                </div>
            </div>
        `;
    });
}
function deleteReview(index) {
    reviews.splice(index, 1);
    showReviews();
}
function editReview(index) {
    document.getElementById("userName").value = reviews[index].name;
    document.getElementById("userReview").value = reviews[index].text;
    selectedRating = reviews[index].rating;
    updateStarInputUI(selectedRating);
    editIndex = index;
    submitBtn.textContent = "Save Changes";
    submitBtn.classList.replace('btn-dark', 'btn-success');
}