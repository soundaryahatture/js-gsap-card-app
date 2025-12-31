const t1 = gsap.timeline()

t1.from ('.container',{
    opacity:0,
    x: 50,
    duration : 0.3,
})
.from('.container h1',{
    opacity:0,
    y:'-150px'
})
.from('.container .Locker a',{
    opacity:0,
    x: '27px',
    stagger: 0.3,
})
.from('.container .Locker button',{
    opacity:0,
    y:'30px',
})
.from('.Homepage img',{
    opacity:0,
    y:'-50px',
})
.from('.Homepage .content h1',{
    opacity:0,
    x:'-90px',
    duration:0.6,
})
.from('.Homepage .content p',{
    opacity:0,
    x:'90px',
    duration:0.6,
})
.from('.aboutus h1',{
    opacity:0,
    y:'50px',
    duration:0.6,
})
.from('.aboutus .text .search',{
    opacity:0,
    y:'50px',
    stagger: 0.6,
})