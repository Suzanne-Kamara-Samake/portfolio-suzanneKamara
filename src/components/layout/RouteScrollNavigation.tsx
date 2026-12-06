"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

const routes = ["/", "/about", "/projects", "/contact"] as const;
const WHEEL_THRESHOLD = 40;
const TOUCH_THRESHOLD = 55;
const BOUNDARY_TOLERANCE = 2;

type TouchGesture = {
    x: number;
    y: number;
    atTop: boolean;
    atBottom: boolean;
    ignored: boolean;
};

function isAtTop() {
    return window.scrollY <= BOUNDARY_TOLERANCE;
}

function isAtBottom() {
    const scrollElement = document.scrollingElement;
    if (!scrollElement) {
        return true;
    }

    return (
        scrollElement.scrollTop + window.innerHeight
        >= scrollElement.scrollHeight - BOUNDARY_TOLERANCE
    );
}

function shouldIgnoreGesture(target: EventTarget | null, direction: -1 | 1) {
    if (!(target instanceof Element)) {
        return false;
    }

    if (target.closest("[data-description-scroller], [data-help-panel]")) {
        return true;
    }

    let element: HTMLElement | null =
        target instanceof HTMLElement ? target : target.parentElement;

    while (element && element !== document.body) {
        const { overflowY } = window.getComputedStyle(element);
        const isScrollable = overflowY === "auto" || overflowY === "scroll";

        if (isScrollable && element.scrollHeight > element.clientHeight + 1) {
            const canScrollDown =
                element.scrollTop + element.clientHeight < element.scrollHeight - 1;
            const canScrollUp = element.scrollTop > 1;

            if ((direction > 0 && canScrollDown) || (direction < 0 && canScrollUp)) {
                return true;
            }
        }

        element = element.parentElement;
    }

    return false;
}

export default function RouteScrollNavigation() {
    const pathname = usePathname();
    const router = useRouter();
    const isNavigating = useRef(false);
    const navigationTimeout = useRef<number | null>(null);
    const wheelAmount = useRef(0);
    const wheelDirection = useRef<-1 | 1 | null>(null);
    const wheelResetTimeout = useRef<number | null>(null);
    const touchGesture = useRef<TouchGesture | null>(null);

    useEffect(() => {
        isNavigating.current = false;
        if (navigationTimeout.current !== null) {
            window.clearTimeout(navigationTimeout.current);
            navigationTimeout.current = null;
        }
    }, [pathname]);

    useEffect(() => {
        const routeIndex = routes.findIndex((route) => route === pathname);

        if (routeIndex === -1) {
            return;
        }

        const navigate = (direction: -1 | 1) => {
            const destination = routes[routeIndex + direction];
            if (!destination || isNavigating.current) {
                return false;
            }

            isNavigating.current = true;
            router.push(destination, { scroll: true });
            navigationTimeout.current = window.setTimeout(() => {
                isNavigating.current = false;
                navigationTimeout.current = null;
            }, 1500);
            return true;
        };

        const resetWheel = () => {
            wheelAmount.current = 0;
            wheelDirection.current = null;
            wheelResetTimeout.current = null;
        };

        const handleWheel = (event: WheelEvent) => {
            if (event.deltaY === 0) {
                return;
            }

            const direction: -1 | 1 = event.deltaY > 0 ? 1 : -1;
            if (shouldIgnoreGesture(event.target, direction)) {
                resetWheel();
                return;
            }

            const atBoundary = direction > 0 ? isAtBottom() : isAtTop();
            const hasDestination = Boolean(routes[routeIndex + direction]);

            if (!atBoundary || !hasDestination) {
                resetWheel();
                return;
            }

            event.preventDefault();
            if (wheelDirection.current !== direction) {
                wheelAmount.current = 0;
                wheelDirection.current = direction;
            }
            wheelAmount.current += Math.abs(event.deltaY);

            if (wheelResetTimeout.current !== null) {
                window.clearTimeout(wheelResetTimeout.current);
            }
            wheelResetTimeout.current = window.setTimeout(resetWheel, 140);

            if (wheelAmount.current >= WHEEL_THRESHOLD) {
                resetWheel();
                navigate(direction);
            }
        };

        const handleTouchStart = (event: TouchEvent) => {
            if (event.touches.length !== 1) {
                touchGesture.current = null;
                return;
            }

            const touch = event.touches[0];
            touchGesture.current = {
                x: touch.clientX,
                y: touch.clientY,
                atTop: isAtTop(),
                atBottom: isAtBottom(),
                ignored: Boolean(
                    event.target instanceof Element
                    && event.target.closest("[data-description-scroller], [data-help-panel]"),
                ),
            };
        };

        const handleTouchMove = (event: TouchEvent) => {
            const start = touchGesture.current;
            if (!start || start.ignored || event.touches.length !== 1) {
                return;
            }

            const touch = event.touches[0];
            const deltaY = touch.clientY - start.y;
            const deltaX = touch.clientX - start.x;
            if (Math.abs(deltaY) < TOUCH_THRESHOLD || Math.abs(deltaY) <= Math.abs(deltaX)) {
                return;
            }

            const direction: -1 | 1 = deltaY < 0 ? 1 : -1;
            const wasAtBoundary = direction > 0 ? start.atBottom : start.atTop;
            const hasDestination = Boolean(routes[routeIndex + direction]);

            if (
                wasAtBoundary
                && hasDestination
                && !shouldIgnoreGesture(event.target, direction)
                && !isNavigating.current
            ) {
                event.preventDefault();
                touchGesture.current = null;
                navigate(direction);
            }
        };

        const clearTouchGesture = () => {
            touchGesture.current = null;
        };

        window.addEventListener("wheel", handleWheel, { passive: false });
        window.addEventListener("touchstart", handleTouchStart, { passive: true });
        window.addEventListener("touchmove", handleTouchMove, { passive: false });
        window.addEventListener("touchend", clearTouchGesture, { passive: true });
        window.addEventListener("touchcancel", clearTouchGesture, { passive: true });

        return () => {
            window.removeEventListener("wheel", handleWheel);
            window.removeEventListener("touchstart", handleTouchStart);
            window.removeEventListener("touchmove", handleTouchMove);
            window.removeEventListener("touchend", clearTouchGesture);
            window.removeEventListener("touchcancel", clearTouchGesture);

            if (wheelResetTimeout.current !== null) {
                window.clearTimeout(wheelResetTimeout.current);
                wheelResetTimeout.current = null;
            }
            if (navigationTimeout.current !== null) {
                window.clearTimeout(navigationTimeout.current);
                navigationTimeout.current = null;
            }
        };
    }, [pathname, router]);

    return null;
}
