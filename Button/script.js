const button = document.getElementById('toggleButton');
const loader = document.getElementById('loader'); 
const image = document.getElementById('photo');
const exit = document.getElementById('exit');


if(Math.random()>0.5){
    button.addEventListener('click', function() {
    button.classList.toggle('active');
    loader.style.display='block';
    setTimeout(function(){
        button.style.display='none';
        loader.style.display='none';
        button.classList.toggle('active');
        
        setTimeout(function(){
        image.style.display='block';
        exit.addEventListener('click', function(){
            location.reload();
        })
    }, 100)
    }, 3000);
});
}
else{
    button.addEventListener('click', function() {
    button.classList.toggle('active');
    loader.style.display='block';
    setTimeout(function(){
        loader.style.display='none';
        button.classList.toggle('active');
        setTimeout(function(){
    alert("nie udalo sie wlaczyc gierki yś");
    location.reload();
    }, 500)
    }, 3000);
});
}