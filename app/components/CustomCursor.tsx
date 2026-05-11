// "use client";
// import { useState, useEffect } from "react";
// import { motion, useMotionValue, useSpring } from "framer-motion";

// const CustomCursor = () => {
//   const [isVisible, setIsVisible] = useState<boolean>(false);
//   const [isHovering, setIsHovering] = useState<boolean>(false);
//   const cursorX = useMotionValue(-100);
//   const cursorY = useMotionValue(-100);

//   const springConfig = { damping: 20, stiffness: 300 };
//   const cursorXSpring = useSpring(cursorX, springConfig);
//   const cursorYSpring = useSpring(cursorY, springConfig);

//   useEffect(() => {
//     const moveCursor = (e: MouseEvent) => {
//       cursorX.set(e.clientX - 16);
//       cursorY.set(e.clientY - 16);
//       if (!isVisible) setIsVisible(true);
//     };

//     const handleMouseOver = (e: MouseEvent) => {
//       const target = e.target as HTMLElement;

//       if (target.closest("a, button")) {
//         setIsHovering(true);
//       } else {
//         setIsHovering(false);
//       }
//     };

//     window.addEventListener("mousemove", moveCursor);
//     window.addEventListener("mouseover", handleMouseOver);
//     return () => {
//       window.removeEventListener("mousemove", moveCursor);
//       window.removeEventListener("mouseover", handleMouseOver);
//     };
//   }, [isVisible, cursorX, cursorY]);

//   if (typeof window !== "undefined" && window.innerWidth < 768) return null;
//   return (
//     <motion.div
//       className="fixed top-0 left-0 pointer-events-none z-999 mix-blend-difference"
//       style={{
//         translateX: cursorXSpring,
//         translateY: cursorYSpring,
//         opacity: isVisible ? 1 : 0,
//       }}
//     >
//       {/* الدائرة الكبيرة */}
//       <motion.div
//         className="rounded-full border border-main flex items-center justify-center"
//         animate={{
//           width: 16,
//           height: 16,
//           scale: 1,
//         }}
//         transition={{ type: "spring", stiffness: 300, damping: 20 }}
//         style={{
//           boxShadow: isHovering
//             ? "0 0 20px rgba(242, 181, 11, 0.8)"
//             : "0 0 10px rgba(242, 181, 11, 0.4)",
//         }}
//       >
//         {/* النقطة الصغيرة */}
//         <div className="w-2 h-2 bg-main rounded-full" />
//       </motion.div>
//     </motion.div>
//   );
// };

// export default CustomCursor;
