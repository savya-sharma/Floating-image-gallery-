'use client';
import styles from './page.module.scss'
import Image from 'next/image';
import { useRef } from 'react';
import gsap from 'gsap';
import {
  floating1,
  floating2,
  floating3,
  floating4,
  floating5,
  floating6,
  floating7,
  floating8
} from '../data'

export default function Home() {

  const group1 = useRef(null);
  const group2 = useRef(null);
  const group3 = useRef(null);
  let requestAnimationFrameId = null;
  let xForce = 0;
  let yForce = 0;
  const easing = 0.09;
  const speed = 0.04;

  const manageMouseMove = (e) => {
    const { movementX, movementY } = e;
    xForce += movementX * speed;
    yForce += movementY * speed;

    if (requestAnimationFrameId == null) {
      requestAnimationFrameId = requestAnimationFrame(animate);
    }
  }

  const lerp = (start, target, amount) => start * (1 - amount) + target * amount;

  const animate = () => {
    xForce = lerp(xForce, 0, easing);  //  0 target value, easing is the amount
    yForce = lerp(yForce, 0, easing);
    gsap.set(group1.current, { x: `+=${xForce}`, y: `+=${yForce}` })
    gsap.set(group2.current, { x: `+=${xForce * 0.5}`, y: `+=${yForce * 0.5}` })
    gsap.set(group3.current, { x: `+=${xForce * 0.25}`, y: `+=${yForce * 0.25}` })

    if (Math.abs(xForce) < 0.01) xForce = 0;
    if (Math.abs(yForce) < 0.01) yForce = 0;

    if (xForce != 0 || yForce != 0) {
      requestAnimationFrame(animate);
    }
    else {
      cancelAnimationFrame(requestAnimationFrameId)
      requestAnimationFrameId = null;
    }
  }

  return (
    <main onMouseMove={(e) => { manageMouseMove(e) }} className={styles.main}>

      <div ref={group1} className={styles.plane}>
        <Image
          src={floating1}
          alt='image'
          width={300}
        />
        <Image
          src={floating2}
          alt='image'
          width={300}
        />
        <Image
          src={floating7}
          alt='image'
          width={225}
        />
      </div>

      <div ref={group2} className={styles.plane}>
        <Image
          src={floating4}
          alt='image'
          width={250}
        />
        <Image
          src={floating6}
          alt='image'
          width={200}
        />
        <Image
          src={floating8}
          alt='image'
          width={220}
          height={300}
          className='size-full object-cover'
        />
      </div>

      <div ref={group3} className={styles.plane}>
        <Image
          src={floating3}
          alt='image'
          width={170}
          height={220}
        />
        <Image
          src={floating5}
          alt='image'
          width={200}
        />
      </div>
      <section className={styles.title}>
        <h1>Move your mouse!</h1>
        <p>Watch the images float and dance.</p>
      </section>
    </main>
  )
}
