/**
 * Q3. Implement setInterval Using setTimeout
 * function mySetInterval(callback, delay)
 * 
 * Requirements:
 * a. Repeatedly execute callback every delay milliseconds.
 * b. Return an id that can be used to stop execution.
 * c. Implement myClearInterval(id) to stop it.
 * d. Must use setTimeout internally.
 * e. Maintain timer reference privately.
 */

const { mySetInterval, myClearInterval } = (function () {
    
    const timers = new Map();
    let counter = 0;

    function mySetInterval(callback, delay) {
        const intervalId = counter++;

        function scheduleNext() {
            const timeoutId = setTimeout(() => {
                callback();
              
                if (timers.has(intervalId)) {
                    scheduleNext();
                }
            }, delay);

            timers.set(intervalId, timeoutId);
        }

        scheduleNext();
        return intervalId;
    }

    function myClearInterval(id) {
        if (timers.has(id)) {
            clearTimeout(timers.get(id));
            timers.delete(id);
        }
    }

    return { mySetInterval, myClearInterval };
})();


console.log("--- Q3: Custom setInterval Tests ---");

let count = 0;
const id = mySetInterval(() => {
    count++;
    console.log(`Interval tick ${count} at ${new Date().toLocaleTimeString()}`);

    if (count === 5) {
        console.log("Clearing interval after 5 ticks.");
        myClearInterval(id);
    }
}, 1000);


setTimeout(() => {
    if (count > 5) {
        console.error("Error: Interval was not cleared!");
    } else {
        console.log("Verification: Interval stopped correctly.");
    }
}, 7000);
