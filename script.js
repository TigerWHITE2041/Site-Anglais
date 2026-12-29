const height = window.innerHeight;
console.log(height);
if (height < 800) {
    document.querySelectorAll('.text').forEach(text => {
        text.style.fontSize = '1.8rem';
        text.style.marginTop = '7%';
    });
    document.querySelector('.video-container video').style.marginTop = '8%';
    document.querySelector('.fourth-part').style.top = '115%';
    document.querySelector('.fifth-part').style.top = '140%';
    document.querySelector('.sixth-part').style.top = '165%';
    document.querySelector('.seventh-part').style.top = '190%';
    document.querySelector('.eighth-part').style.top = '215%';
}
else {
    document.querySelectorAll('.text').forEach(text => {
        text.style.fontSize = '2.5rem';
        text.style.marginTop = '4%';
    });
    document.querySelector('.video-container video').style.marginTop = '6%';
    document.querySelector('.fourth-part').style.top = '95%';
    document.querySelector('.fifth-part').style.top = '115%';
    document.querySelector('.sixth-part').style.top = '135%';
    document.querySelector('.seventh-part').style.top = '155%';
    document.querySelector('.eighth-part').style.top = '175%';
}