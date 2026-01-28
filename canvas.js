const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

let mouseMoved = false;

// track cursor position
const pointer = {
    x: .5 * window.innerWidth,
    y: .5 * window.innerHeight
}

const params = {
    pointsNumber: 30,
    spring: 0.4,
    friction: .5,
    widthFactor: .3,
    mouseThreshold: .6
}

// create mouse trail
const trail = new Array(params.pointsNumber);
for (let i=0; i<params.pointsNumber; i++){
    trail[i] = {
        x: pointer.x,
        y: pointer.y,
        dx: 0,
        dy: 0
    }
}

window.addEventListener("click", e => {
    updateMousePosition(e.pageX, e.pageY);
})

window.addEventListener("mousemove", e => {
    updateMousePosition(e.pageX, e.pageY);
});

window.addEventListener("touchmove", e=> {
    updateMousePosition(e.targetTouches[0].pageX, e.targetTouches[0].pageY)
});

function updateMousePosition(eX, eY){
  pointer.x = eX;
  pointer.y = eY;  
    mouseMoved = true;
};

setupCanvas();
update(0);
window.addEventListener('resize', setupCanvas);


function update(t){

    //for intro motion
    if(!mouseMoved){
        pointer.x = (.5 + .3 *Math.cos(.002 * t)* (Math.sin(.005 * t))) * window.innerHeight;
        pointer.y = (.5 + .3 *Math.cos(.005 * t) + 0.1* (Math.cos(.01 * t))) * window.innerHeight;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    //draw trail
    trail.forEach((p, pIndex)=> {
        const prev = pIndex === 0 ? pointer : trail[pIndex -1];

        const spring = pIndex === 0? .4 * params.spring : params.spring;

        //spring physics to make it smooth
        p.dx += (prev.x - p.x) * spring;
        p.dy += (prev.y - p.y) * spring;
        
        //add some friction
        p.dx *= params.friction;
        p.dy *= params.friction;
        
        //update position
        p.x += p.dx;
        p.y += p.dy;
    });

    ctx.lineCap = 'round';
    ctx.strokeStyle = '#FFA500';
    ctx.beginPath();
    ctx.moveTo(trail[0].x, trail[0].y);

    for(let i=1; i< trail.length-1; i++){
        const xc = .5 * (trail[i].x + trail[i+1].x);
        const yc = .5 * (trail[i].y + trail[i+1].y);

        ctx.quadraticCurveTo(trail[i].x, trail[i].y, xc, yc);
        ctx.lineWidth = params.widthFactor * (params.pointsNumber - i);
        ctx.stroke();

    }

    ctx.lineTo(trail[trail.length -1].x, trail[trail.length -1].y);
    ctx.stroke();
         window.requestAnimationFrame(update);
    }

    // adding delay
    // const params ={
    //     spring: .3
    // }

    // //copy cursor position
    // // p.x = pointer.x;
    // // p.y = pointer.y;
    // p.x += (pointer.x - p.x) * params.spring;
    // p.y += (pointer.y - p.y) * params.spring;

    //draw a dot

function setupCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}



