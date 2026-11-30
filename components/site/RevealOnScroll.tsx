"use client"
import { useEffect } from "react"

// Runs after hydration so server and client HTML match. Content stays visible
// without JS, under Reduce Motion, with ?static, and in print.
export function RevealOnScroll() {
  useEffect(() => {
    if (/[?&]static\b/.test(location.search)) return
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return
    const els = Array.from(document.querySelectorAll<HTMLElement>(".rv"))
    const show = (el: Element) => el.classList.add("in")
    // Anything already in or above the viewport shows at once, in the same frame as js-reveal: no flash.
    els.forEach((el) => { if (el.getBoundingClientRect().top < innerHeight) show(el) })
    document.documentElement.classList.add("js-reveal")
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { show(e.target); io.unobserve(e.target) } })
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 })
    els.forEach((el) => { if (!el.classList.contains("in")) io.observe(el) })
    const all = () => els.forEach(show)
    addEventListener("beforeprint", all)
    return () => { io.disconnect(); removeEventListener("beforeprint", all); document.documentElement.classList.remove("js-reveal") }
  }, [])
  return null
}
