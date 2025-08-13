let songindex=0;
let audioelement=new Audio('songs/6.mp3');
let masterplay=document.getElementById('masterplay');
let myprogressbar=document.getElementById('myprogressbar');
let gif=document.getElementById('gif');
let songitem=Array.from(document.getElementsByClassName('songitem'));
let mastersongname=document.getElementById('mastersongname');
let songs=[
    {songname:"Landscape",filepath:"songs/1.mp3",coverpath:"covers/1.jpg"},
    {songname:"Mortals" ,filepath:"songs/2.mp3",coverpath:"covers/2.jpg"},
    {songname:"On & On" ,filepath:"songs/3.mp3",coverpath:"covers/3.jpg"},
    {songname:"Dreams" ,filepath:"songs/4.mp3",coverpath:"covers/4.jpg"},
    {songname:"Fearless" ,filepath:"songs/5.mp3",coverpath:"covers/5.jpg"},
    {songname:"Heros Tonight" ,filepath:"songs/6.mp3",coverpath:"covers/6.jpg"},
]

songitem.forEach((element,i) => {
    element.getElementsByTagName("img")[0].src = songs[i].coverpath;
    element.getElementsByClassName("songname")[0].innerText=songs[i].songname;
});

masterplay.addEventListener('click',()=>{
    if(audioelement.paused || audioelement.currentTime<= 0){
        audioelement.play();
        masterplay.classList.remove('fa-circle-play');
        masterplay.classList.add('fa-circle-pause');
        gif.style.opacity=1;
    }
    else{
        audioelement.pause();
        masterplay.classList.remove('fa-circle-pause');
        masterplay.classList.add('fa-circle-play');
        gif.style.opacity=0;
    }
})
audioelement.addEventListener('timeupdate',()=>{
    console.log('timeupdate');
    progress = parseInt((audioelement.currentTime/audioelement.duration)*100);
    console.log('progress');
    myprogressbar.value=progress;
})

myprogressbar.addEventListener('change',()=>{
    audioelement.currentTime=myprogressbar.value * audioelement.duration/100;
})

const makeallplays  = ()=>{
    Array.from(document.getElementsByClassName('songitemplay')).forEach((element)=>{
        element.classList.remove('fa-circle-pause');
        element.classList.add('fa-circle-play');
    })
}

Array.from(document.getElementsByClassName('songitemplay')).forEach((element)=>{
    element.addEventListener('click',(e)=>{
        makeallplays();
        songindex = parseInt(e.target.id);
        e.target.classList.remove('fa-circle-play');
        e.target.classList.add('fa-circle-pause');
        audioelement.src = songs[songindex].filepath;
        mastersongname.innerText=songs[songindex].songname;
        audioelement.currentTime = 0;
        audioelement.play();
        gif.style.opacity=1;
        masterplay.classList.remove('fa-circle-play');
        masterplay.classList.add('fa-circle-pause');

    })
})

document.getElementById('next').addEventListener('click', ()=>{
    if(songindex>=6){
        songindex = 0;
    }
    else{
        songindex += 1;
    }
    audioelement.src = songs[songindex].filepath;
    audioelement.currentTime = 0;
    mastersongname.innerText = songs[songindex].songname;
    audioelement.play();
    masterplay.classList.remove('fa-circle-play');
    masterplay.classList.add('fa-circle-pause');
})

document.getElementById('previous').addEventListener('click', ()=>{
    if(songindex <= 0){
        songindex = 0;
    }
    else{
        songindex -= 1;
    }
    audioelement.src = songs[songindex].filepath;
    audioelement.currentTime = 0;
    mastersongname.innerText = songs[songindex].songname;
    audioelement.play();
    masterplay.classList.remove('fa-circle-play');
    masterplay.classList.add('fa-circle-pause');
})