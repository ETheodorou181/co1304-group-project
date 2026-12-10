//Creates a cookie with a selected value and expiration date
function setCookie(cookieName, cookieValue, expireDays) {
    let date = new Date();
    date.setTime(date.getTime() + (expireDays * 24 * 60 * 60 * 1000));
    let expires = "expires=" + date.toUTCString();
    document.cookie = cookieName + "=" + cookieValue + ";" + expires + ";path=/";
}

//Gets the value of the selected cookie
function getCookie(cookieName) {
    const match = document.cookie.split('; ').find(cookie=>cookie.startsWith(cookieName + '='));
    return match ? match.split('=')[1] : null;
}

//Deletes a selected cookie
function deleteCookie (cookieName) {
    document.cookie = cookieName +  "=;  expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";

}

//Gets the cookie consent elements from the HTML
const consentBox = document.getElementById("consentBox");
const acceptBtn = document.querySelector(".consentButton");
const rejectBtn = document.querySelector(".rejectButton");


//Displays the cookie consent box if consent has not been accepted
if(consentBox && acceptBtn && rejectBtn) {
    if (getCookie("cookiesConsent") !== "accepted") {
        consentBox.style.display = "block";
    }

//Saves the users acceptance of cookies
    acceptBtn.addEventListener("click", function () {
        setCookie("cookiesConsent", "accepted", 365);
        consentBox.style.display = "none";
    });

//Deletes the consent cookie if the user rejects cookies
    rejectBtn.addEventListener("click", function () {
        deleteCookie("cookiesConsent");
        consentBox.style.display = "none";
    });
}




