let anim3;

function initBounce(total, canvasId){

    cancelAnimationFrame(anim3);

    const canvas = document.getElementById(canvasId);
    const ctx = canvas.getContext("2d");

    const w = canvas.width;
    const h = canvas.height;

    let circles = [];
    let eliminados = 0;
    let nivel = 1;
    let generados = 0;

    const grupo = 10;

    let mouse = { x: 0, y: 0 };

    canvas.addEventListener("mousemove", e => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    });

    // CLICK
    canvas.addEventListener("click", () => {
        circles.forEach(c => {
            let dx = mouse.x - c.x;
            let dy = mouse.y - c.y;
            let dist = Math.sqrt(dx*dx + dy*dy);

            if(dist < c.r){
                c.dying = true;
            }
        });
    });

    // TECLADO (explosión)
    document.addEventListener("keydown", () => {
        circles.forEach(c => {
            let dx = mouse.x - c.x;
            let dy = mouse.y - c.y;
            let dist = Math.sqrt(dx*dx + dy*dy);

            if(dist < 80){
                c.dying = true;
            }
        });
    });

    function randomColor(){
        return `hsl(${Math.random()*360},70%,60%)`;
    }

    function crearGrupo(){
        for(let i=0;i<grupo && generados < total;i++){
            circles.push({
                x: Math.random()*w,
                y: h + Math.random()*100,
                r: 15,
                dx: (Math.random()*2-1),
                dy: -(Math.random()*1 + 0.5),
                base: randomColor(),
                color: "",
                id: generados+1,
                alpha: 1,
                dying: false
            });
            generados++;
        }
    }

    crearGrupo();

    function draw(c){
        ctx.globalAlpha = c.alpha;

        ctx.beginPath();
        ctx.arc(c.x,c.y,c.r,0,Math.PI*2);
        ctx.fillStyle = c.color;
        ctx.fill();

        ctx.fillStyle = "#000";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(c.id,c.x,c.y);

        ctx.globalAlpha = 1;
    }

    function animate(){
        anim3 = requestAnimationFrame(animate);
        ctx.clearRect(0,0,w,h);

        let nuevos = [];

        for(let i=0;i<circles.length;i++){
            let c = circles[i];

            let dx = mouse.x - c.x;
            let dy = mouse.y - c.y;
            let dist = Math.sqrt(dx*dx + dy*dy) || 1;

            // Hover
            c.color = (dist < c.r) ? "red" : c.base;

            // desaparecer
            if(c.dying){
                c.alpha -= 0.03;
                c.r += 0.4;

                if(c.alpha <= 0){
                    eliminados++;
                    continue;
                }
            }

            // movimiento
            c.x += c.dx * (1 + nivel*0.1);
            c.y += c.dy * (1 + nivel*0.1);

            // si salen de pantalla
            if(c.y + c.r < 0){
                eliminados++;
                continue;
            }

            draw(c);
            nuevos.push(c);
        }

        circles = nuevos;

        // niveles
        if(circles.length === 0 && generados < total){
            nivel++;
            crearGrupo();
        }

        // texto
        ctx.fillStyle = "black";
        ctx.font = "14px Arial";

        ctx.fillText(`Eliminados: ${eliminados}`, 80, 20);
        ctx.fillText(`Nivel: ${nivel}`, 200, 20);

        let porcentaje = ((eliminados/total)*100).toFixed(1);
        ctx.fillText(`${porcentaje}%`, 320, 20);
    }

    animate();
}