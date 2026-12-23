import { useEffect, useRef } from 'react'
import Selection from './Selection';
import DetailGallery from './DetailGallery';

const MotionCanvas = () => {
    const bgRef = useRef(null);

    useEffect(() => {
        const canvas = bgRef.current;
        if(!canvas) return;

        const ctx = canvas.getContext('2d');
        let animationId;
        let circleArrray = []

        class Circle {
            constructor(x, y, radius, dx, dy) {
                this.radius = radius;
                this.x = x
                this.y = y
                this.color = '#8d8d8d';
                this.dx = dx
                this.dy = dy
            }
            draw() {
                ctx.fillStyle = this.color
                ctx.beginPath()
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
                ctx.fill()
            }
            update() {
                if(this.x + this.radius >= canvas.width || this.x - this.radius <= 0) {
                    this.dx = -this.dx
                }
                if(this.y + this.radius >= canvas.height || this.y - this.radius <= 0) {
                    this.dy = -this.dy
                }

                this.x += this.dx;
                this.y += this.dy;
                this.draw()
            }
        }

        function init() {
            circleArrray = []
            for(let i = 0; i < 2; i++){
                const radius = Math.floor(Math.random() * (250 - 200 + 1)) + 200;
                let x = radius + Math.random() * (window.innerWidth - radius * 2);
                let y = radius + Math.random() * (window.innerHeight - radius * 2);
                let dx = Math.random() < 0.5 ? -1 : 1
                let dy = Math.random() < 0.5 ? -1 : 1
                circleArrray.push(new Circle(x, y, radius, dx, dy))
            }
        }

        function adjustSize() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            init();
        }

        function animate() {
            animationId = requestAnimationFrame(animate)
            ctx.clearRect(0, 0, innerWidth, innerHeight)
            for(let i = 0; i < circleArrray.length; i++){
                circleArrray[i].update()
            }
        }

        adjustSize()
        animate()

        window.addEventListener('resize', adjustSize)

        return() => {
            window.removeEventListener('resize', adjustSize)
            cancelAnimationFrame(animationId);
        }

    }, [])

    return (
        <section id='showcase' style={{position: "fixed", inset: "0", zIndex: "1"}}>
            <Selection />
            <DetailGallery />
            <canvas ref={bgRef} id='canvas-bg'
            style={{position:'absolute', inset:'0', filter: 'blur(100px)',
            WebkitFilter: 'blur(100px)', background: 'var(--clr-200)', zIndex: '-1'}}></canvas>
        </section>
    )
}

export default MotionCanvas