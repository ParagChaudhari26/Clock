// function to display current time
function timing(){
const timer = document.getElementById('root');
const now = new Date();
const IndianTime = now.toLocaleTimeString();
timer.innerHTML = IndianTime;
}

// function to display current date
function displayDate() {
    const dateElement = document.getElementById('date');
    const now = new Date();
    const IndianDate = now.toLocaleDateString();
    dateElement.innerHTML = IndianDate;
}

setInterval(timing,1000);
setInterval(displayDate, 1000);


// APPLYING CSS USING JAVA SCRIPT
// const timer = document.getElementById('root');
// timer.style.fontSize = "200px";
// timer.style.display = "flex";
// timer.style.height = "100vh";
// timer.style.justifyContent = "center";
// timer.style.alignItems = "center";