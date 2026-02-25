


let list = document.querySelector("#menulist");
list.style.maxHeight="0px"


function toggleMenu() {
    if (list.style.maxHeight === "0px") {
        list.style.maxHeight = "500px"; // collapse menu
    } else {
        list.style.maxHeight = "0px"; // open menu
    }
}
