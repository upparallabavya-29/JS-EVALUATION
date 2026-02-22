/**
 * Q2. Build a Rate Limiter (Closure + Timers)
 * It should:
 * a. Allow only limit calls per interval
 * b. Block extra calls
 * c. Automatically reset after interval
 * d. Maintain internal counter privately
 */

function createRateLimiter(limit, interval) {
    let requestCount = 0;

   
    const intervalId = setInterval(() => {
        requestCount = 0;

    }, interval);

    return {
        throttle(callback) {
            if (requestCount < limit) {
                requestCount++;
                return callback();
            } else {
                console.log("Block extra calls: Rate limit reached.");
                return null;
            }
        },

        stop() {
            clearInterval(intervalId);
        }
    };
}

console.log("--- Q2: Rate Limiter Tests ---");
const limiter = createRateLimiter(3, 2000); 

const task = (id) => console.log(`Task ${id} executed at ${new Date().toLocaleTimeString()}`);


limiter.throttle(() => task(1));
limiter.throttle(() => task(2));
limiter.throttle(() => task(3));


limiter.throttle(() => task(4));

setTimeout(() => {
    console.log("Attempting after reset...");
    limiter.throttle(() => task(5));
    limiter.stop(); 
}, 2500);
