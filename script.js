let progressBar = document.querySelector('#progressBar');
let percent = document.querySelector('#percent');
let dSh2 = document.querySelector('#downloadSection h2');
let count = 0;
let seconds = 3; // Number of seconds it will take to complete 100%

let interval  = setInterval(function(){
    if(count<=99){
        count++;
        progressBar.style.width = `${count}%`;
        console.log(count);
        percent.textContent = `${count}%`;
    }
    else{
        dSh2.textContent = 'Downloaded !';
        clearInterval(interval);
    }
},(seconds*1000)/100); 

// Here (seconds * 1000) / 100

// Ex. seconds = 5 
// * 1000 will convert seconds to milliseconds
// divide by 100 because there are 100 parts i.e. from 0 to 100%