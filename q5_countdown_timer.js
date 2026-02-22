/**
 * Q5. Build a Countdown Timer
 * function createCountdown(seconds, onTick, onComplete)
 * 
 * Requirements:
 * a. Call onTick every second with remaining time.
 * b. Call onComplete when countdown finishes.
 * c. Provide pause() and resume() methods.
 * d. Maintain state privately.
 * e. Must not drift significantly over time.
 */

function createCountdown(totalSeconds, onTick, onComplete) {
    let remaining = totalSeconds;
    let timerId = null;
    let startTime = null;
    let pausedTime = null;
    let isPaused = false;
    let isFinished = false;

    function update() {
        if (remaining < 0) {
            isFinished = true;
            onComplete();
            return;
        }

        onTick(remaining);

        const now = Date.now();
        const nextTargetTime = startTime + (totalSeconds - remaining + 1) * 1000;
        const delay = Math.max(0, nextTargetTime - now);

        remaining--;

        timerId = setTimeout(update, delay);
    }

    return {
        start() {
            if (startTime !== null || isFinished) return;
            startTime = Date.now();
            update();
        },
        pause() {
            if (!isPaused && !isFinished && startTime !== null) {
                clearTimeout(timerId);
                pausedTime = Date.now();
                isPaused = true;
                console.log("\n[TimerPaused]");
            }
        },
        resume() {
            if (isPaused && !isFinished) {
                startTime += (Date.now() - pausedTime);
                isPaused = false;
                console.log("[TimerResumed]");
                update();
            }
        }
    };
}

console.log("--- Q5: Countdown Timer Tests ---");

const timer = createCountdown(10,
    (timeLeft) => console.log(`Time remaining: ${timeLeft}s`),
    () => console.log("Countdown Complete!")
);

timer.start();


setTimeout(() => {
    timer.pause();

    setTimeout(() => {
        timer.resume();
    }, 3000); 
}, 4000); 
